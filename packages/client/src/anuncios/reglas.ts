/**
 * Cuándo se pide un anuncio (spec anuncios y mesa-cliente; change anuncios, design, decisión 1).
 * Funciones puras, con la hora pasada desde fuera, para poder probarlas sin navegador.
 */

/** Partidas terminadas en la visita sin ningún intersticial. */
export const PARTIDAS_DE_GRACIA = 2;

/** Tiempo mínimo entre dos intersticiales. */
export const MS_ENTRE_INTERSTICIALES = 3 * 60_000;

/** Pistas de cada partida que no piden anuncio. */
export const PISTAS_GRATIS = 3;

/** Tiempo máximo esperando a que cargue un anuncio que el jugador ha pedido. */
export const MS_ESPERA_ANUNCIO = 5_000;

/** Lo que se recuerda de la visita (no se guarda: empieza de cero en cada visita). */
export interface EstadoVisita {
  readonly partidasTerminadas: number;
  /** Hora del último intersticial mostrado, o `null` si aún no se ha mostrado ninguno. */
  readonly ultimoIntersticial: number | null;
}

export const VISITA_NUEVA: EstadoVisita = { partidasTerminadas: 0, ultimoIntersticial: null };

/** Botón pulsado en la pantalla de fin. */
export type Continuacion = 'revancha' | 'menu';

export interface ContextoIntersticial {
  readonly continuacion: Continuacion;
  readonly enRed: boolean;
  readonly sinAnuncios: boolean;
  readonly ahora: number;
}

/** ¿Hay que pedir un intersticial al pulsar ese botón en la pantalla de fin? */
export function debeIntersticial(visita: EstadoVisita, c: ContextoIntersticial): boolean {
  if (c.sinAnuncios) return false;
  if (c.enRed && c.continuacion === 'revancha') return false;
  if (visita.partidasTerminadas <= PARTIDAS_DE_GRACIA) return false;
  return (
    visita.ultimoIntersticial === null ||
    c.ahora - visita.ultimoIntersticial >= MS_ENTRE_INTERSTICIALES
  );
}

/** ¿La siguiente pista pide ver un anuncio? `pistasUsadas` son las ya dadas en la partida. */
export function pistaNecesitaAnuncio(
  pistasUsadas: number,
  sinAnuncios: boolean,
  hayAnuncios: boolean,
): boolean {
  return hayAnuncios && !sinAnuncios && pistasUsadas >= PISTAS_GRATIS;
}
