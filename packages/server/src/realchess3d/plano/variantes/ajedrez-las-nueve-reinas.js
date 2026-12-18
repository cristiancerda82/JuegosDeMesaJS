/**
 * Ajedrez de las Nueve Reinas: el ajedrez estándar completo —de
 * `ajedrez-estandar.js`, igual que `ajedrez-clasico.js`— con una posición
 * inicial distinta sólo en los peones: cada uno se reemplaza por una dama,
 * en la misma casilla. Cada bando queda con nueve damas —la de siempre más
 * las ocho nuevas—, de ahí el nombre.
 *
 * Ninguna regla de movimiento, jaque, jaque mate, ahogado, enroque o
 * captura al paso cambia: con el mismo rey, torres, alfiles y caballos que
 * Ajedrez Clásico, es exactamente Ajedrez Clásico. Sin ningún peón en el
 * tablero, la coronación nunca se activa —no hace falta ninguna regla para
 * desactivarla—.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque, jugadasLegalesDe,
  jugar, piezaEn, POSICION_INICIAL_ESTANDAR, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

function damaEnLugarDePeon(bando, columna, fila) {
  return {
    tipo: 'DAMA', bando, columna, fila, seMovio: false,
  };
}

const POSICION_INICIAL_NUEVE_REINAS = Object.freeze([
  ...POSICION_INICIAL_ESTANDAR.filter((datos) => datos.tipo !== 'PEON'),
  ...Array.from({ length: 8 }, (_, columna) => damaEnLugarDePeon('BLANCO', columna, 1)),
  ...Array.from({ length: 8 }, (_, columna) => damaEnLugarDePeon('NEGRO', columna, 6)),
]);

export const VARIANTE_AJEDREZ_LAS_NUEVE_REINAS = Object.freeze({
  id: 'AJEDREZ_LAS_NUEVE_REINAS',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_NUEVE_REINAS,
  condicionDeVictoria,
});

/** Arma Ajedrez de las Nueve Reinas en su posición inicial, con damas en vez de peones. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_LAS_NUEVE_REINAS);
}
