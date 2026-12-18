/**
 * Ajedrez Circunferencial: el ajedrez estándar completo —de
 * `ajedrez-estandar.js`, igual que `ajedrez-clasico.js`—, con la misma
 * posición inicial de siempre, jugado sobre un tablero con forma de anillo en
 * vez de un rectángulo completo: un bloque de 4×4 casillas en el centro no
 * existe.
 *
 * Ninguna regla cambia: es jaque, jaque mate, ahogado, enroque, captura al
 * paso y coronación exactamente como en Ajedrez Clásico. El agujero central
 * es sólo un dato de esta variante (`esAgujero`) que `dentroDelTablero`, en
 * `plano/tablero.js`, respeta automáticamente —ver el `design.md` de este
 * change—; nada acá necesita reimplementar el movimiento de ninguna pieza.
 *
 * Como consecuencia directa de esa forma, no de ninguna regla especial, los
 * cuatro peones centrales de cada bando (columnas 2 a 5) tienen su casilla de
 * avance dentro del agujero y nunca tienen ninguna jugada legal.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, POSICION_INICIAL_ESTANDAR, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar,
  enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

/** El bloque central de 4×4 que no forma parte del tablero: columnas y filas 2 a 5. */
function esAgujero(columna, fila) {
  return columna >= 2 && columna <= 5 && fila >= 2 && fila <= 5;
}

export const VARIANTE_AJEDREZ_CIRCUNFERENCIAL = Object.freeze({
  id: 'AJEDREZ_CIRCUNFERENCIAL',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_ESTANDAR,
  esAgujero,
  condicionDeVictoria,
});

/** Arma Ajedrez Circunferencial en su posición inicial, sobre el tablero en forma de anillo. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_CIRCUNFERENCIAL);
}
