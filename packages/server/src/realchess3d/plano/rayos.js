/**
 * Rayos del tablero plano: lo que ve una pieza que se desliza en línea recta o
 * diagonal, en un tablero de una sola superficie.
 *
 * A diferencia de `board/rays.js` —el del cubo—, aquí un rayo nunca se
 * bifurca: no hay vértices. Simplemente avanza hasta el borde del tablero o
 * hasta la primera pieza que encuentra, y esa primera pieza sólo entra como
 * destino si es rival.
 */

import { dentroDelTablero } from './tablero.js';

/** Las cuatro rectas: este, oeste, norte, sur. */
export const RECTAS = Object.freeze([
  Object.freeze([1, 0]),
  Object.freeze([-1, 0]),
  Object.freeze([0, 1]),
  Object.freeze([0, -1]),
]);

/** Las cuatro diagonales. */
export const DIAGONALES = Object.freeze([
  Object.freeze([1, 1]),
  Object.freeze([1, -1]),
  Object.freeze([-1, 1]),
  Object.freeze([-1, -1]),
]);

/** Rectas y diagonales juntas: el movimiento de la dama. */
export const RECTAS_Y_DIAGONALES = Object.freeze([...RECTAS, ...DIAGONALES]);

/**
 * Las casillas que alcanza un rayo desde `origen`, una por cada dirección de
 * `direcciones`.
 *
 * @param {{ancho: number, alto: number}} tablero
 * @param {(columna: number, fila: number) => ({bando: string} | null)} piezaEn qué pieza hay en una casilla, o null
 * @param {{columna: number, fila: number}} origen
 * @param {ReadonlyArray<readonly [number, number]>} direcciones
 * @param {string} bando el bando de la pieza que se mueve, para saber si lo que tropieza es rival
 * @returns {Array<{columna: number, fila: number}>}
 */
export function casillasDeRayo(tablero, piezaEn, origen, direcciones, bando) {
  const resultado = [];
  for (const [dc, df] of direcciones) {
    let columna = origen.columna + dc;
    let fila = origen.fila + df;
    while (dentroDelTablero(tablero, columna, fila)) {
      const ocupante = piezaEn(columna, fila);
      if (ocupante === null) {
        resultado.push({ columna, fila });
      } else {
        if (ocupante.bando !== bando) resultado.push({ columna, fila });
        break;
      }
      columna += dc;
      fila += df;
    }
  }
  return resultado;
}
