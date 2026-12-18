/**
 * Ajedrez Lateral: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`— con una posición inicial distinta: los dos
 * ejércitos arrancan pegados a los laterales izquierdo y derecho del
 * tablero, en vez de a las dos filas de siempre. El movimiento de cada
 * pieza —incluido el del peón, que sigue avanzando en la dirección de
 * siempre— no cambia: no es un tablero girado 90°, confirmado con el usuario
 * durante el propose de este change.
 *
 * Cada bando ocupa tres columnas: su fila trasera de siempre —torre,
 * caballo, alfil, dama, rey, alfil, caballo, torre— pegada a la columna del
 * borde (a para Blancas, h para Negras), una pieza por fila; siete de sus
 * ocho peones en la columna siguiente, uno por fila, evitando la fila de
 * coronación propia (un peón no puede arrancar ya coronado); y el octavo
 * peón, dos columnas más hacia el centro, ya a un paso de coronar —el peón
 * "cerca de coronar" que describe el catálogo—.
 *
 * `ORDEN_PRIMERA_FILA` de `ajedrez-estandar.js` no está exportado —es un
 * detalle interno de cómo arma la posición estándar—, así que esta variante
 * define su propio orden y arma la fila trasera con él, mismo patrón ya
 * usado en Ajedrez Mongredian.
 *
 * El enroque queda inhabilitado en la práctica sin ningún código nuevo: el
 * rey de cada bando está en la fila 5 de su columna de borde, y sus torres en
 * las filas 1 y 8 de esa misma columna. `destinosDeEnroque` busca una torre
 * propia en la fila del rey, en la columna 0 o `ancho - 1`; ninguna de esas
 * dos casillas tiene una torre propia (la del borde propio la ocupa el rey
 * mismo; la del borde rival, en esa fila, es el rey rival), así que la lista
 * sale vacía sin tocar nada, mismo razonamiento ya aceptado en Ajedrez con
 * Torres en las Esquinas.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque, jugadasLegalesDe,
  jugar, piezaEn, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, condicionDeVictoria, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

const ORDEN_PRIMERA_FILA_LATERAL = Object.freeze(['TORRE', 'CABALLO', 'ALFIL', 'DAMA', 'REY', 'ALFIL', 'CABALLO', 'TORRE']);

const COLUMNA_BORDE = Object.freeze({ BLANCO: 0, NEGRO: 7 });
const COLUMNA_BLOQUE = Object.freeze({ BLANCO: 1, NEGRO: 6 });
const COLUMNA_ADELANTADA = Object.freeze({ BLANCO: 2, NEGRO: 5 });
const FILA_ADELANTADA = Object.freeze({ BLANCO: 6, NEGRO: 1 });

function pieza(tipo, bando, columna, fila) {
  return {
    tipo, bando, columna, fila, seMovio: false,
  };
}

/** La fila trasera de `bando`, pegada a su columna de borde: una pieza por fila. */
function filaTraseraDe(bando) {
  const columna = COLUMNA_BORDE[bando];
  return ORDEN_PRIMERA_FILA_LATERAL.map((tipo, fila) => pieza(tipo, bando, columna, fila));
}

/** Siete peones de `bando` en la columna de bloque, evitando la fila de coronación propia. */
function peonesDeBloqueDe(bando) {
  const columna = COLUMNA_BLOQUE[bando];
  const filas = bando === 'BLANCO'
    ? [0, 1, 2, 3, 4, 5, 6] // evita la fila 7: coronación de Blancas
    : [1, 2, 3, 4, 5, 6, 7]; // evita la fila 0: coronación de Negras
  return filas.map((fila) => pieza('PEON', bando, columna, fila));
}

/** El octavo peón de `bando`, adelantado hacia el centro, a un paso de coronar. */
function peonAdelantadoDe(bando) {
  return pieza('PEON', bando, COLUMNA_ADELANTADA[bando], FILA_ADELANTADA[bando]);
}

const POSICION_INICIAL_LATERAL = Object.freeze([
  ...filaTraseraDe('BLANCO'), ...peonesDeBloqueDe('BLANCO'), peonAdelantadoDe('BLANCO'),
  ...filaTraseraDe('NEGRO'), ...peonesDeBloqueDe('NEGRO'), peonAdelantadoDe('NEGRO'),
]);

export const VARIANTE_AJEDREZ_LATERAL = Object.freeze({
  id: 'AJEDREZ_LATERAL',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_LATERAL,
  condicionDeVictoria,
});

/** Arma Ajedrez Lateral en su posición inicial: los dos ejércitos pegados a los laterales del tablero. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_LATERAL);
}
