import { MS_ESPERA_ANUNCIO, MS_ENTRE_INTERSTICIALES } from './reglas';
import type { ProveedorAnuncios, ResultadoRecompensa } from './proveedor';

/**
 * Anuncios en la web con Google H5 Games Ads (API de `adBreak`; change anuncios, design,
 * decisión 3). Solo se usa si el build lleva `VITE_ADSENSE_CLIENTE` (`ca-pub-…`), cuando haya
 * dominio propio y cuenta de AdSense aprobada. El consentimiento lo gestiona el mensaje de
 * privacidad de AdSense, que el propio script muestra en las regiones que lo exigen.
 */

interface Pausa {
  type: 'next' | 'reward';
  name: string;
  beforeAd?: () => void;
  afterAd?: () => void;
  beforeReward?: (mostrar: () => void) => void;
  adDismissed?: () => void;
  adViewed?: () => void;
  adBreakDone?: (info: { breakStatus: string }) => void;
}

type Cola = Array<Record<string, unknown>>;

export class ProveedorWeb implements ProveedorAnuncios {
  readonly #cliente: string;
  #cargado = false;

  constructor(cliente: string) {
    this.#cliente = cliente;
  }

  #empujar(datos: Record<string, unknown>) {
    const w = globalThis as { adsbygoogle?: Cola };
    (w.adsbygoogle ??= []).push(datos);
  }

  async iniciar(): Promise<void> {
    if (this.#cargado || typeof document === 'undefined') return;
    this.#cargado = true;
    const script = document.createElement('script');
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(this.#cliente)}`;
    script.dataset.adFrequencyHint = `${MS_ENTRE_INTERSTICIALES / 1000}s`;
    document.head.append(script);
    this.#empujar({ preloadAdBreaks: 'on', sound: 'on' });
  }

  async consentir(): Promise<void> {}

  necesitaOpcionesPrivacidad(): boolean {
    return false;
  }

  async abrirOpcionesPrivacidad(): Promise<void> {}

  /**
   * Lanza una pausa publicitaria. Si en `MS_ESPERA_ANUNCIO` no empieza ningún anuncio (bloqueador,
   * sin conexión o el script sin cargar), se da por terminada sin anuncio.
   */
  #pausa(pausa: Omit<Pausa, 'adBreakDone'>, alTerminar: (estado: string) => void) {
    let empezado = false;
    let terminado = false;
    const terminar = (estado: string) => {
      if (terminado) return;
      terminado = true;
      alTerminar(estado);
    };
    const espera = setTimeout(() => {
      if (!empezado) terminar('timeout');
    }, MS_ESPERA_ANUNCIO);
    this.#empujar({
      ...pausa,
      beforeAd: () => {
        empezado = true;
        pausa.beforeAd?.();
      },
      beforeReward: pausa.beforeReward
        ? (mostrar: () => void) => {
            empezado = true;
            pausa.beforeReward?.(mostrar);
          }
        : undefined,
      adBreakDone: ({ breakStatus }: { breakStatus: string }) => {
        clearTimeout(espera);
        terminar(breakStatus);
      },
    });
  }

  intersticial(): Promise<boolean> {
    return new Promise((resolver) => {
      this.#pausa({ type: 'next', name: 'fin-de-partida' }, (estado) =>
        resolver(estado === 'viewed'),
      );
    });
  }

  recompensado(): Promise<ResultadoRecompensa> {
    return new Promise((resolver) => {
      let resultado: ResultadoRecompensa = 'sin-anuncio';
      this.#pausa(
        {
          type: 'reward',
          name: 'pista',
          // El jugador ya aceptó en nuestro panel: se muestra sin más preguntas.
          beforeReward: (mostrar) => mostrar(),
          adViewed: () => (resultado = 'visto'),
          adDismissed: () => (resultado = 'cancelado'),
        },
        () => resolver(resultado),
      );
    });
  }
}
