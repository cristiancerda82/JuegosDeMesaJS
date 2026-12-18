/**
 * Ajedrez los diez caballos: el ajedrez estándar completo —de
 * `ajedrez-estandar.js`, igual que `ajedrez-clasico.js`— con una posición
 * inicial distinta: el rey, la dama, las torres, los alfiles y los dos
 * caballos de siempre de cada bando quedan en su casilla de siempre, pero sus
 * ocho peones se reemplazan por ocho caballos, en la misma fila y columna.
 * Cada bando arranca con diez caballos y ningún peón.
 *
 * Sólo cambia el `tipo` de ocho piezas en la posición inicial. Sin peones no
 * hay captura al paso ni coronación, y no hace falta código para eso: las dos
 * se disparan por un peón —`esCapturaAlPaso` y `alPaso` miran
 * `pieza.tipo === 'PEON'`— y aquí no hay ninguno. El rey y las torres quedan
 * en sus casillas de siempre, así que el enroque sigue disponible sin ningún
 * cambio de código.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque,
  jugadasLegalesDe, jugar, piezaEn, POSICION_INICIAL_ESTANDAR, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, condicionDeVictoria, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

const POSICION_INICIAL_LOS_DIEZ_CABALLOS = Object.freeze(
  POSICION_INICIAL_ESTANDAR.map((datos) => (datos.tipo === 'PEON' ? { ...datos, tipo: 'CABALLO' } : datos)),
);

export const VARIANTE_AJEDREZ_LOS_DIEZ_CABALLOS = Object.freeze({
  id: 'AJEDREZ_LOS_DIEZ_CABALLOS',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_LOS_DIEZ_CABALLOS,
  condicionDeVictoria,
});

/** Arma Ajedrez los diez caballos en su posición inicial: los ocho peones de cada bando, cambiados por caballos. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_LOS_DIEZ_CABALLOS);
}
