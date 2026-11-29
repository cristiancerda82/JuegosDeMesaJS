import { guardarClave, leerClave } from '../menu/preferencias';
import { proveedorDeAnuncios, tiendaDeCompras } from './elegir';
import type { ProveedorAnuncios, TiendaCompras } from './proveedor';
import {
  debeIntersticial,
  pistaNecesitaAnuncio,
  VISITA_NUEVA,
  type Continuacion,
  type EstadoVisita,
} from './reglas';

/** Clave de la compra «Quitar anuncios» en este dispositivo (en la app manda Google Play). */
export const CLAVE_SIN_ANUNCIOS = 'juegos-de-mesa/sin-anuncios';

export type AvisoCompra = 'pendiente' | 'error' | 'sin-compra';

/**
 * Estado de los anuncios en la visita (change anuncios, design, decisiones 1, 2, 5 y 7): las
 * partidas terminadas, el último intersticial, la compra y el proveedor de la plataforma.
 */
export class Anuncios {
  /** Se compró «Quitar anuncios». */
  sinAnuncios = $state(false);
  /** Hay un proveedor de anuncios (en la web sin AdSense, no). */
  hayAnuncios = $state(false);
  /** Se puede comprar «Quitar anuncios» (solo en la app). */
  hayTienda = $state(false);
  precio: string | null = $state(null);
  /** Mostrar «Privacidad de los anuncios» en el menú. */
  opcionesPrivacidad = $state(false);
  /** Hay un anuncio, el consentimiento o una compra en marcha. */
  ocupado = $state(false);
  avisoCompra: AvisoCompra | null = $state(null);

  readonly #cargarProveedor: () => Promise<ProveedorAnuncios | null>;
  readonly #cargarTienda: () => Promise<TiendaCompras | null>;
  readonly #ahora: () => number;
  #proveedor: ProveedorAnuncios | null = null;
  #tienda: TiendaCompras | null = null;
  #visita: EstadoVisita = VISITA_NUEVA;
  #iniciado: Promise<void> | null = null;

  constructor(
    cargarProveedor: () => Promise<ProveedorAnuncios | null>,
    cargarTienda: () => Promise<TiendaCompras | null>,
    ahora: () => number = Date.now,
  ) {
    this.#cargarProveedor = cargarProveedor;
    this.#cargarTienda = cargarTienda;
    this.#ahora = ahora;
    this.sinAnuncios = leerClave(CLAVE_SIN_ANUNCIOS) === 'si';
  }

  /** Carga el proveedor y la tienda, y comprueba la compra con la tienda en segundo plano. */
  iniciar(): Promise<void> {
    this.#iniciado ??= (async () => {
      const [proveedor, tienda] = await Promise.all([
        this.#cargarProveedor().catch(() => null),
        this.#cargarTienda().catch(() => null),
      ]);
      this.#proveedor = proveedor;
      this.#tienda = tienda;
      this.hayAnuncios = proveedor !== null;
      this.hayTienda = tienda !== null;
      if (tienda) {
        void tienda.precio().then((p) => (this.precio = p));
        void tienda.comprobar().then((r) => {
          if (r !== null) this.#ponerSinAnuncios(r);
        });
      }
      // Con la compra hecha no hace falta ni arrancar el SDK de anuncios.
      if (proveedor && !this.sinAnuncios) {
        await proveedor.iniciar();
        this.opcionesPrivacidad = proveedor.necesitaOpcionesPrivacidad();
      }
    })();
    return this.#iniciado;
  }

  #ponerSinAnuncios(valor: boolean) {
    this.sinAnuncios = valor;
    guardarClave(CLAVE_SIN_ANUNCIOS, valor ? 'si' : 'no');
  }

  /** Una partida (local o en red) acaba de terminar. */
  partidaTerminada(): void {
    this.#visita = { ...this.#visita, partidasTerminadas: this.#visita.partidasTerminadas + 1 };
  }

  /**
   * Antes de la revancha o de volver al menú desde el fin: el intersticial, si toca (spec
   * anuncios, «Intersticial entre partidas»). Siempre termina; si no hay anuncio, al momento.
   */
  async antesDeContinuar(continuacion: Continuacion, enRed: boolean): Promise<void> {
    const proveedor = this.#proveedor;
    if (proveedor === null || this.ocupado) return;
    const contexto = { continuacion, enRed, sinAnuncios: this.sinAnuncios, ahora: this.#ahora() };
    if (!debeIntersticial(this.#visita, contexto)) return;
    this.ocupado = true;
    try {
      await proveedor.consentir();
      this.opcionesPrivacidad = proveedor.necesitaOpcionesPrivacidad();
      if (await proveedor.intersticial()) {
        this.#visita = { ...this.#visita, ultimoIntersticial: this.#ahora() };
      }
    } finally {
      this.ocupado = false;
    }
  }

  /** ¿La siguiente pista pide anuncio, con `pistas` ya dadas en la partida? */
  pistaNecesitaAnuncio(pistas: number): boolean {
    return pistaNecesitaAnuncio(pistas, this.sinAnuncios, this.hayAnuncios);
  }

  /** Enseña el recompensado de una pista. `true` si hay que dar la pista (visto o sin anuncio). */
  async verAnuncioParaPista(): Promise<boolean> {
    const proveedor = this.#proveedor;
    if (proveedor === null) return true;
    this.ocupado = true;
    try {
      await proveedor.consentir();
      this.opcionesPrivacidad = proveedor.necesitaOpcionesPrivacidad();
      return (await proveedor.recompensado()) !== 'cancelado';
    } finally {
      this.ocupado = false;
    }
  }

  async abrirOpcionesPrivacidad(): Promise<void> {
    const proveedor = this.#proveedor;
    if (proveedor === null) return;
    await proveedor.abrirOpcionesPrivacidad();
    this.opcionesPrivacidad = proveedor.necesitaOpcionesPrivacidad();
  }

  async comprar(): Promise<void> {
    const tienda = this.#tienda;
    if (tienda === null || this.ocupado) return;
    this.ocupado = true;
    this.avisoCompra = null;
    try {
      const resultado = await tienda.comprar();
      if (resultado === 'comprado') this.#ponerSinAnuncios(true);
      else if (resultado === 'pendiente' || resultado === 'error') this.avisoCompra = resultado;
    } finally {
      this.ocupado = false;
    }
  }

  async restaurar(): Promise<void> {
    const tienda = this.#tienda;
    if (tienda === null || this.ocupado) return;
    this.ocupado = true;
    this.avisoCompra = null;
    try {
      const comprado = await tienda.restaurar();
      if (comprado === null) {
        this.avisoCompra = 'error';
      } else {
        this.#ponerSinAnuncios(comprado);
        if (!comprado) this.avisoCompra = 'sin-compra';
      }
    } finally {
      this.ocupado = false;
    }
  }
}

export const anuncios = new Anuncios(proveedorDeAnuncios, tiendaDeCompras);
