import { JUEGOS_EN_RED, type JuegoEnRed } from '@juegos/engine';
import type { IdApp } from './protocolo';
import { CUBO_EN_RED } from './realchess3d/cubo';
import { PLANO_EN_RED } from './realchess3d/plano';

/**
 * Los juegos en red de cada app (change salas-de-realchess3d, decisión 1). Viven en el servidor
 * y no en el motor compartido, para que el cliente de esta suite no cargue los de otras apps.
 */
export const CATALOGOS: Readonly<Record<IdApp, Readonly<Record<string, JuegoEnRed>>>> = {
  'juegos-de-mesa': JUEGOS_EN_RED,
  realchess3d: { cubo: CUBO_EN_RED, plano: PLANO_EN_RED },
};

/** El juego `juego` del catálogo de `app`, o `null` si esa app no lo tiene. */
export function juegoDeApp(app: IdApp, juego: string): JuegoEnRed | null {
  const catalogo = CATALOGOS[app];
  return Object.hasOwn(catalogo, juego) ? catalogo[juego]! : null;
}
