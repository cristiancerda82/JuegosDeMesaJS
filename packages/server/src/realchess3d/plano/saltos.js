/**
 * Saltos del tablero plano: el movimiento de una pieza que no se desliza —el
 * caballo, el rey— y llega directo a un destino sin que le importe lo que haya
 * entre medio.
 */

import { dentroDelTablero } from './tablero.js';

/** Los ocho saltos del caballo. */
export const SALTOS_DE_CABALLO = Object.freeze([
  Object.freeze([1, 2]), Object.freeze([2, 1]), Object.freeze([2, -1]), Object.freeze([1, -2]),
  Object.freeze([-1, -2]), Object.freeze([-2, -1]), Object.freeze([-2, 1]), Object.freeze([-1, 2]),
]);

/** Los ocho pasos del rey: un paso en cualquier dirección. */
export const PASOS_DE_REY = Object.freeze([
  Object.freeze([1, 0]), Object.freeze([-1, 0]), Object.freeze([0, 1]), Object.freeze([0, -1]),
  Object.freeze([1, 1]), Object.freeze([1, -1]), Object.freeze([-1, 1]), Object.freeze([-1, -1]),
]);

/**
 * Las casillas que alcanza un salto desde `origen`, una por cada desplazamiento.
 *
 * Ninguna pieza intermedia lo detiene: sólo importa si el destino cae dentro
 * del tablero y no lo ocupa una pieza propia.
 *
 * @param {{ancho: number, alto: number}} tablero
 * @param {(columna: number, fila: number) => ({bando: string} | null)} piezaEn
 * @param {{columna: number, fila: number}} origen
 * @param {ReadonlyArray<readonly [number, number]>} desplazamientos
 * @param {string} bando
 * @returns {Array<{columna: number, fila: number}>}
 */
export function casillasDeSalto(tablero, piezaEn, origen, desplazamientos, bando) {
  const resultado = [];
  for (const [dc, df] of desplazamientos) {
    const columna = origen.columna + dc;
    const fila = origen.fila + df;
    if (!dentroDelTablero(tablero, columna, fila)) continue;
    const ocupante = piezaEn(columna, fila);
    if (ocupante === null || ocupante.bando !== bando) resultado.push({ columna, fila });
  }
  return resultado;
}
