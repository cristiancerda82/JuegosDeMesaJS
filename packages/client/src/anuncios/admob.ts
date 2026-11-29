import {
  AdMob,
  AdmobConsentDebugGeography,
  AdmobConsentStatus,
  InterstitialAdPluginEvents,
  RewardAdPluginEvents,
  type AdmobConsentInfo,
  type AdmobConsentRequestOptions,
} from '@capacitor-community/admob';
import type { PluginListenerHandle } from '@capacitor/core';
import { MS_ESPERA_ANUNCIO } from './reglas';
import { conTiempoMaximo, type ProveedorAnuncios, type ResultadoRecompensa } from './proveedor';

/**
 * Anuncios de AdMob en la app Android (change anuncios, design, decisiones 4 y 7), con el
 * consentimiento de Google (UMP). Sin los identificadores reales (`VITE_ADMOB_*`, que pone el
 * build de publicación) usa los bloques de prueba de Google, que nunca cobran ni penalizan.
 */

// Bloques de prueba oficiales de Google para Android.
const PRUEBA_INTERSTICIAL = 'ca-app-pub-3940256099942544/1033173712';
const PRUEBA_RECOMPENSADO = 'ca-app-pub-3940256099942544/5224354917';

const env = import.meta.env as Record<string, string | undefined>;
const INTERSTICIAL = env.VITE_ADMOB_INTERSTICIAL || PRUEBA_INTERSTICIAL;
const RECOMPENSADO = env.VITE_ADMOB_RECOMPENSADO || PRUEBA_RECOMPENSADO;
const PRUEBA = INTERSTICIAL === PRUEBA_INTERSTICIAL || RECOMPENSADO === PRUEBA_RECOMPENSADO;
/** Para probar el formulario de consentimiento fuera de Europa: `VITE_ADMOB_GEOGRAFIA=eea`. */
const CONSENTIMIENTO: AdmobConsentRequestOptions =
  env.VITE_ADMOB_GEOGRAFIA === 'eea' ? { debugGeography: AdmobConsentDebugGeography.EEA } : {};

export class ProveedorAdMob implements ProveedorAnuncios {
  #iniciado: Promise<void> | null = null;
  #puedePedir = false;
  #opcionesPrivacidad = false;
  #consentimientoPedido = false;
  #intersticialListo = false;
  #cargandoIntersticial = false;
  #recompensadoListo: Promise<boolean> | null = null;

  iniciar(): Promise<void> {
    this.#iniciado ??= (async () => {
      try {
        await AdMob.initialize({});
        this.#anotar(await AdMob.requestConsentInfo(CONSENTIMIENTO));
      } catch {
        // Sin conexión o sin servicios de Google: no habrá anuncios en esta visita.
      }
    })();
    return this.#iniciado;
  }

  #anotar(info: AdmobConsentInfo) {
    this.#puedePedir = info.canRequestAds;
    this.#opcionesPrivacidad = info.privacyOptionsRequirementStatus === 'REQUIRED';
    if (this.#puedePedir) this.#precargar();
  }

  async consentir(): Promise<void> {
    await this.iniciar();
    if (this.#consentimientoPedido) return;
    this.#consentimientoPedido = true;
    try {
      let info = await AdMob.requestConsentInfo(CONSENTIMIENTO);
      if (info.isConsentFormAvailable && info.status === AdmobConsentStatus.REQUIRED) {
        info = await AdMob.showConsentForm();
      }
      this.#anotar(info);
    } catch {
      // Se vuelve a intentar en la siguiente ocasión.
      this.#consentimientoPedido = false;
    }
  }

  necesitaOpcionesPrivacidad(): boolean {
    return this.#opcionesPrivacidad;
  }

  async abrirOpcionesPrivacidad(): Promise<void> {
    try {
      await AdMob.showPrivacyOptionsForm();
      this.#anotar(await AdMob.requestConsentInfo(CONSENTIMIENTO));
    } catch {
      // Nada que hacer: el formulario no está disponible.
    }
  }

  #precargar() {
    this.#precargarIntersticial();
    this.#recompensadoListo ??= this.#cargarRecompensado();
  }

  #precargarIntersticial() {
    if (!this.#puedePedir || this.#intersticialListo || this.#cargandoIntersticial) return;
    this.#cargandoIntersticial = true;
    AdMob.prepareInterstitial({ adId: INTERSTICIAL, isTesting: PRUEBA }).then(
      () => {
        this.#intersticialListo = true;
        this.#cargandoIntersticial = false;
      },
      () => {
        this.#cargandoIntersticial = false;
      },
    );
  }

  #cargarRecompensado(): Promise<boolean> {
    const carga = AdMob.prepareRewardVideoAd({ adId: RECOMPENSADO, isTesting: PRUEBA }).then(
      () => true,
      () => false,
    );
    // Si falla, se olvida para volver a intentarlo la próxima vez.
    void carga.then((ok) => {
      if (!ok && this.#recompensadoListo === carga) this.#recompensadoListo = null;
    });
    return carga;
  }

  async intersticial(): Promise<boolean> {
    if (!this.#puedePedir) return false;
    if (!this.#intersticialListo) {
      this.#precargarIntersticial();
      return false;
    }
    this.#intersticialListo = false;
    const mostrado = await esperarCierre(
      [InterstitialAdPluginEvents.Dismissed, InterstitialAdPluginEvents.FailedToShow],
      () => AdMob.showInterstitial(),
    );
    this.#precargarIntersticial();
    return mostrado === InterstitialAdPluginEvents.Dismissed;
  }

  async recompensado(): Promise<ResultadoRecompensa> {
    if (!this.#puedePedir) return 'sin-anuncio';
    this.#recompensadoListo ??= this.#cargarRecompensado();
    const listo = await conTiempoMaximo(this.#recompensadoListo, MS_ESPERA_ANUNCIO, false);
    if (!listo) return 'sin-anuncio';
    this.#recompensadoListo = null;
    let ganado = false;
    const marca = await AdMob.addListener(RewardAdPluginEvents.Rewarded, () => {
      ganado = true;
    });
    const fin = await esperarCierre(
      [RewardAdPluginEvents.Dismissed, RewardAdPluginEvents.FailedToShow],
      () => AdMob.showRewardVideoAd(),
    );
    void marca.remove();
    this.#recompensadoListo = this.#cargarRecompensado();
    if (fin === RewardAdPluginEvents.FailedToShow || fin === null)
      return ganado ? 'visto' : 'sin-anuncio';
    return ganado ? 'visto' : 'cancelado';
  }
}

/**
 * Muestra un anuncio a pantalla completa y espera al primero de los eventos dados (cerrado o
 * fallo al mostrarse). `show` del plugin no espera al cierre: en el intersticial se resuelve al
 * aparecer y en el recompensado solo si se gana la recompensa. Devuelve `null` si `show` falla.
 */
async function esperarCierre(
  eventos: readonly string[],
  mostrar: () => Promise<unknown>,
): Promise<string | null> {
  const marcas: PluginListenerHandle[] = [];
  try {
    return await new Promise<string | null>((resolver) => {
      void (async () => {
        for (const evento of eventos) {
          // Los eventos del plugin están tipados uno a uno; aquí basta con saber cuál llega.
          const escuchar = AdMob.addListener as (
            e: string,
            f: () => void,
          ) => Promise<PluginListenerHandle>;
          marcas.push(await escuchar(evento, () => resolver(evento)));
        }
        mostrar().catch(() => resolver(null));
      })();
    });
  } finally {
    for (const m of marcas) void m.remove();
  }
}
