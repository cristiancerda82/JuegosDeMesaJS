import type { IdCarta, magia } from '@juegos/engine';
import { normalizar } from '../menu/catalogo';
import { T } from '../textos';
import { ES } from '../textos/es';

/**
 * Los trucos de magia (change trucos-magia, design, decisión 1). No son juegos: tienen su propio
 * registro y nada de lo que recorre los juegos (estadísticas, red, guardado, anuncios) los ve.
 * Sus textos están en `T.magia.trucos[id]`; el componente de cada uno, en `PantallaTruco`.
 */

export type IdTruco =
  | 'afinidad'
  | 'piano'
  | 'simpaticas'
  | 'frase'
  | 'tresPaquetes'
  | 'siemprePosible'
  | 'hazLoMismo'
  | 'transmision';

/** Lo que recibe el componente de «Hazme magia» de cada truco. */
export interface PropsTruco {
  readonly baraja: magia.BarajaMagia;
  /** Empieza el truco de nuevo, con otra baraja. */
  readonly otraVez: () => void;
}

export interface EntradaTruco {
  readonly id: IdTruco;
  /** Las tres cartas del abanico de su tarjeta. */
  readonly muestra: readonly [IdCarta, IdCarta, IdCarta];
}

/** Los trucos en el orden del menú (spec menu-juegos, «Familia «Magia»»). */
export const TRUCOS: readonly EntradaTruco[] = [
  { id: 'afinidad', muestra: ['oros-4', 'copas-8', 'espadas-3'] },
  { id: 'piano', muestra: ['picas-7', 'corazones-7', 'treboles-2'] },
  { id: 'simpaticas', muestra: ['corazones-12', 'corazones-13', 'picas-1'] },
  { id: 'frase', muestra: ['bastos-1', 'copas-11', 'oros-12'] },
  { id: 'tresPaquetes', muestra: ['diamantes-5', 'treboles-9', 'corazones-1'] },
  { id: 'siemprePosible', muestra: ['espadas-1', 'bastos-10', 'copas-5'] },
  { id: 'hazLoMismo', muestra: ['picas-12', 'diamantes-12', 'treboles-12'] },
  { id: 'transmision', muestra: ['oros-7', 'espadas-12', 'copas-1'] },
];

export const ID_TRUCOS: readonly IdTruco[] = TRUCOS.map((t) => t.id);

/** El nombre de un truco en el idioma activo. */
export const nombreTruco = (id: IdTruco): string => T.magia.trucos[id].nombre;

/**
 * ¿Encuentra la búsqueda (ya normalizada) el truco? Por su nombre en el idioma activo o en
 * español, y por el nombre de la familia («magia») a partir de tres letras.
 */
export function coincideTruco(id: IdTruco, busqueda: string): boolean {
  if (busqueda === '') return false;
  if (normalizar(nombreTruco(id)).includes(busqueda)) return true;
  if (normalizar(ES.magia.trucos[id].nombre).includes(busqueda)) return true;
  return (
    busqueda.length >= 3 &&
    [T.menu.familias.magia, ES.menu.familias.magia].some((f) => normalizar(f).startsWith(busqueda))
  );
}
