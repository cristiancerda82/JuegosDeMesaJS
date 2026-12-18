/**
 * Ajedrez Arriba-Abajo: el ajedrez estándar completo —de
 * `ajedrez-estandar.js`, igual que `ajedrez-clasico.js`— con los dos
 * ejércitos invertidos, como en el Upside-Down Chess: Blancas arranca con sus
 * piezas en la octava fila y sus peones en la séptima; Negras, con sus piezas
 * en la primera y sus peones en la segunda. Cada pieza conserva su columna de
 * siempre (la dama en d, el rey en e).
 *
 * Los peones siguen avanzando hacia el lado de siempre, así que arrancan a un
 * paso de coronar —lo que dice el catálogo—, pero con su propia fila de
 * piezas delante: no pueden avanzar hasta que esa pieza se mueva, y tampoco
 * tienen nada que capturar en diagonal. Las piezas tienen que abrirles paso
 * primero; los caballos son los únicos que juegan desde el principio.
 *
 * Antes los peones iban delante de las piezas del rival (Blancas en la
 * séptima, frente a la fila de Negras), y los dos reyes arrancaban en jaque de
 * peón: Blancas tenía tres jugadas, todas capturas. Se cambió en la revisión
 * de las jugadas, en diciembre de 2026.
 *
 * El enroque sigue igual: el rey y las torres están en la misma fila, en sus
 * columnas de siempre, y `destinosDeEnroque` sólo mira esa fila.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque,
  jugadasLegalesDe, jugar, piezaEn, POSICION_INICIAL_ESTANDAR, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

/** La posición de siempre, espejada de arriba abajo: cada bando arranca en las filas del otro. */
const POSICION_INICIAL_ARRIBA_ABAJO = Object.freeze(
  POSICION_INICIAL_ESTANDAR.map((datos) => ({ ...datos, fila: 7 - datos.fila })),
);

export const VARIANTE_AJEDREZ_ARRIBA_ABAJO = Object.freeze({
  id: 'AJEDREZ_ARRIBA_ABAJO',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_ARRIBA_ABAJO,
  condicionDeVictoria,
});

/** Arma Ajedrez Arriba-Abajo: cada ejército en las filas del otro, los peones a un paso de coronar. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_ARRIBA_ABAJO);
}
