/**
 * Proveedores de anuncios y de la compra «Quitar anuncios» (change anuncios, design, decisiones
 * 1, 3 y 5). Cada plataforma tiene el suyo: AdMob en la app, H5 Games Ads en la web y uno falso
 * para los E2E. Ningún método rechaza: si algo falla, la partida sigue como si nada.
 */

export type ResultadoRecompensa = 'visto' | 'cancelado' | 'sin-anuncio';

export interface ProveedorAnuncios {
  /** Prepara el SDK sin enseñar nada. Si ya hay consentimiento de otra vez, precarga los anuncios. */
  iniciar(): Promise<void>;
  /** Pide el consentimiento si la región lo exige y aún no se ha dado (la primera vez que hace falta). */
  consentir(): Promise<void>;
  /** ¿Hay que ofrecer «Privacidad de los anuncios» en el menú? Se sabe después de `iniciar`. */
  necesitaOpcionesPrivacidad(): boolean;
  abrirOpcionesPrivacidad(): Promise<void>;
  /** Muestra un intersticial si hay uno preparado, sin esperar a cargarlo. `true` si se mostró. */
  intersticial(): Promise<boolean>;
  /** Muestra un anuncio recompensado, esperando como mucho `MS_ESPERA_ANUNCIO` a que cargue. */
  recompensado(): Promise<ResultadoRecompensa>;
}

export type ResultadoCompra = 'comprado' | 'pendiente' | 'cancelado' | 'error';

export interface TiendaCompras {
  /** Precio de «Quitar anuncios» en la moneda del jugador, o `null` si no se puede saber. */
  precio(): Promise<string | null>;
  comprar(): Promise<ResultadoCompra>;
  /** ¿Tiene comprado «Quitar anuncios»? `null` si no se ha podido comprobar con la tienda. */
  comprobar(): Promise<boolean | null>;
  /** Pide a la tienda las compras de la cuenta y comprueba de nuevo. */
  restaurar(): Promise<boolean | null>;
}

/** Espera a una promesa como mucho `ms`; si no llega a tiempo, devuelve `porDefecto`. */
export function conTiempoMaximo<T>(promesa: Promise<T>, ms: number, porDefecto: T): Promise<T> {
  return new Promise((resolver) => {
    const temporizador = setTimeout(() => resolver(porDefecto), ms);
    promesa.then(
      (valor) => {
        clearTimeout(temporizador);
        resolver(valor);
      },
      () => {
        clearTimeout(temporizador);
        resolver(porDefecto);
      },
    );
  });
}
