/**
 * Ajedrez Wild: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`— con una posición inicial distinta: el rey,
 * la dama, las torres, los alfiles y los caballos de cada bando arrancan en
 * su fila de siempre, pero los ocho peones de cada bando arrancan un paso
 * más cerca del centro del tablero —la tercera fila para Blancas, la sexta
 * para Negras—, calculada a partir de `FILA_INICIAL_PEON` y `AVANCE` en vez
 * de hardcodeada.
 *
 * Sólo cambia la posición inicial: el rey y las torres de cada bando quedan
 * en sus casillas de siempre, así que el enroque sigue disponible sin ningún
 * cambio de código —`destinosDeEnroque` sólo mira al rey, la torre y las
 * casillas entre ambos, nunca la fila de los peones—. El doble avance del
 * peón tampoco necesita ningún cambio: `movimientoDePeon` lo decide por
 * `!pieza.seMovio`, no por la fila en la que arranca.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  AVANCE, CORONACIONES, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque,
  FILA_INICIAL_PEON, jugadasLegalesDe, jugar, piezaEn, POSICION_INICIAL_ESTANDAR, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, condicionDeVictoria, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

/** Un paso más cerca del centro que la fila de siempre de los peones de `bando`. */
function filaDePeonWild(bando) {
  return FILA_INICIAL_PEON[bando] + AVANCE[bando];
}

const POSICION_INICIAL_WILD = Object.freeze(
  POSICION_INICIAL_ESTANDAR.map((datos) => {
    if (datos.tipo !== 'PEON') return datos;
    return { ...datos, fila: filaDePeonWild(datos.bando) };
  }),
);

export const VARIANTE_AJEDREZ_WILD = Object.freeze({
  id: 'AJEDREZ_WILD',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_WILD,
  condicionDeVictoria,
});

/** Arma Ajedrez Wild en su posición inicial: piezas mayores de siempre, peones un paso más adelantados. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_WILD);
}
