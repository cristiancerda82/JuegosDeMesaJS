/**
 * Ajedrez Jubilado: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`— con una posición inicial reducida: cada
 * bando arranca sólo con su rey y sus ocho peones, en las mismas casillas
 * que ocupan esas piezas en Ajedrez Clásico, sin dama, torres, alfiles ni
 * caballos. Un peón, al coronar, sólo puede convertirse en torre.
 *
 * Ninguna regla de movimiento, jaque, jaque mate o ahogado cambia: con rey
 * en los dos bandos, es exactamente Ajedrez Clásico. Como ningún bando tiene
 * torres, el enroque nunca está disponible acá, pero no hace falta ningún
 * código para eso —`destinosDeEnroque` ya devuelve una lista vacía en cuanto
 * no encuentra una torre propia sin mover en la esquina—, y una torre recién
 * coronada tampoco lo reabre: siempre tiene `seMovio: true`.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  PIEZAS, coronarPieza as coronar, condicionDeVictoria, crearPartidaEstandar, enJaque, jugadasLegalesDe, jugar,
  piezaEn, sePuede,
} from './ajedrez-estandar.js';

export {
  coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

/** En qué puede coronar un peón acá: sólo torre, como pide el catálogo. */
export const CORONACIONES = Object.freeze(['TORRE']);

function pieza(tipo, bando, columna, fila) {
  return {
    tipo, bando, columna, fila, seMovio: false,
  };
}

const POSICION_INICIAL_JUBILADO = Object.freeze([
  pieza('REY', 'BLANCO', 4, 0),
  ...Array.from({ length: 8 }, (_, columna) => pieza('PEON', 'BLANCO', columna, 1)),
  pieza('REY', 'NEGRO', 4, 7),
  ...Array.from({ length: 8 }, (_, columna) => pieza('PEON', 'NEGRO', columna, 6)),
]);

export const VARIANTE_AJEDREZ_JUBILADO = Object.freeze({
  id: 'AJEDREZ_JUBILADO',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_JUBILADO,
  condicionDeVictoria,
});

/** Arma Ajedrez Jubilado en su posición inicial de sólo rey y peones. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_JUBILADO);
}
