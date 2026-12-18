/**
 * Ajedrez Salvaje: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`— con una posición inicial distinta: el rey,
 * la dama, las torres, los alfiles y los caballos de cada bando arrancan en
 * su fila de siempre, pero los ocho peones de cada bando arrancan en las dos
 * filas centrales del tablero —la cuarta para Blancas, la quinta para
 * Negras—, tocándose entre sí.
 *
 * Sólo cambia la posición inicial. El bloqueo del avance de frente y la
 * captura diagonal disponible desde el arranque no necesitan ningún código
 * nuevo: `movimientoDePeon` ya sólo ofrece el avance si la casilla de
 * adelante está libre, y la captura diagonal si hay una pieza rival ahí. El
 * rey y las torres de cada bando quedan en sus casillas de siempre, así que
 * el enroque sigue disponible sin ningún cambio de código.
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

const FILA_PEON_SALVAJE = Object.freeze({ BLANCO: 3, NEGRO: 4 });

const POSICION_INICIAL_SALVAJE = Object.freeze(
  POSICION_INICIAL_ESTANDAR.map((datos) => {
    if (datos.tipo !== 'PEON') return datos;
    return { ...datos, fila: FILA_PEON_SALVAJE[datos.bando] };
  }),
);

export const VARIANTE_AJEDREZ_SALVAJE = Object.freeze({
  id: 'AJEDREZ_SALVAJE',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_SALVAJE,
  condicionDeVictoria,
});

/** Arma Ajedrez Salvaje en su posición inicial: piezas mayores de siempre, peones agrupados en el centro. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_SALVAJE);
}
