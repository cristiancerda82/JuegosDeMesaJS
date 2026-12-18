/**
 * Ajedrez Mongredian: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`— con una posición inicial distinta: el rey,
 * la dama, las torres y los ocho peones de cada bando arrancan en su casilla
 * de siempre, pero los alfiles y los caballos se intercambian —confirmado
 * con el usuario durante el propose de este change, ante la ambigüedad del
 * catálogo—.
 *
 * `ORDEN_PRIMERA_FILA` de `ajedrez-estandar.js` no está exportado —es un
 * detalle interno de cómo arma la posición estándar—, así que esta variante
 * define su propio orden de fila trasera y arma la posición con él, mismo
 * patrón ya usado en `ajedrez-debil.js` para su fila de rey y caballos.
 *
 * Como las torres no se mueven de su esquina, el enroque sigue funcionando
 * igual que siempre, sin ningún cambio: sólo cambia qué pieza ocupa las
 * casillas intermedias antes de que se abran.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque, jugadasLegalesDe,
  jugar, piezaEn, POSICION_INICIAL_ESTANDAR, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, condicionDeVictoria, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

const ORDEN_PRIMERA_FILA_MONGREDIAN = Object.freeze(['TORRE', 'ALFIL', 'CABALLO', 'DAMA', 'REY', 'CABALLO', 'ALFIL', 'TORRE']);

function filaTraseraDe(bando) {
  const fila = bando === 'BLANCO' ? 0 : 7;
  return ORDEN_PRIMERA_FILA_MONGREDIAN.map((tipo, columna) => ({
    tipo, bando, columna, fila, seMovio: false,
  }));
}

const POSICION_INICIAL_MONGREDIAN = Object.freeze([
  ...filaTraseraDe('BLANCO'),
  ...filaTraseraDe('NEGRO'),
  ...POSICION_INICIAL_ESTANDAR.filter((datos) => datos.tipo === 'PEON'),
]);

export const VARIANTE_AJEDREZ_MONGREDIAN = Object.freeze({
  id: 'AJEDREZ_MONGREDIAN',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_MONGREDIAN,
  condicionDeVictoria,
});

/** Arma Ajedrez Mongredian en su posición inicial: alfiles y caballos intercambiados. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_MONGREDIAN);
}
