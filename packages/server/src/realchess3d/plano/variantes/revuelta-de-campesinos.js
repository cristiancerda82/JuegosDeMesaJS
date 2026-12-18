/**
 * Revuelta de Campesinos: el ajedrez estándar completo —de
 * `ajedrez-estandar.js`, igual que `ajedrez-clasico.js`— con una posición
 * inicial asimétrica en vez de la de siempre: un bando con su rey y sus ocho
 * peones —los campesinos que dan nombre a la variante—, el otro con su rey,
 * un peón y cuatro caballos.
 *
 * Ninguna regla cambia: es jaque, jaque mate y ahogado exactamente como en
 * Ajedrez Clásico. Como ningún bando tiene torres, el enroque nunca está
 * disponible acá, pero no hace falta ningún código para eso —`destinosDeEnroque`
 * ya devuelve una lista vacía en cuanto no encuentra una torre propia sin
 * mover en la esquina—.
 *
 * La disposición exacta del bando de los caballos —rey en `e8`, un peón en
 * `e7`, los cuatro caballos flanqueándolos en `b8`, `c8`, `f8` y `g8`— es una
 * decisión de este change, no un dato relevado: ver el `design.md` de
 * `revuelta-de-campesinos` por qué se eligió así.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque, jugadasLegalesDe,
  jugar, piezaEn, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

function pieza(tipo, bando, columna, fila) {
  return { tipo, bando, columna, fila, seMovio: false };
}

const POSICION_INICIAL_REVUELTA = Object.freeze([
  // Los campesinos: rey y ocho peones, las mismas casillas que en Ajedrez Clásico.
  pieza('REY', 'BLANCO', 4, 0),
  ...Array.from({ length: 8 }, (_, columna) => pieza('PEON', 'BLANCO', columna, 1)),
  // La nobleza: rey, un peón y cuatro caballos flanqueándolos.
  pieza('REY', 'NEGRO', 4, 7),
  pieza('PEON', 'NEGRO', 4, 6),
  pieza('CABALLO', 'NEGRO', 1, 7),
  pieza('CABALLO', 'NEGRO', 2, 7),
  pieza('CABALLO', 'NEGRO', 5, 7),
  pieza('CABALLO', 'NEGRO', 6, 7),
]);

export const VARIANTE_REVUELTA_DE_CAMPESINOS = Object.freeze({
  id: 'REVUELTA_DE_CAMPESINOS',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_REVUELTA,
  condicionDeVictoria,
});

/** Arma Revuelta de Campesinos en su posición inicial asimétrica. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_REVUELTA_DE_CAMPESINOS);
}
