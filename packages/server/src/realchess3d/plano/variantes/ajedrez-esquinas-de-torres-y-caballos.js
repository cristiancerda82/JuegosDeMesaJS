/**
 * Ajedrez Esquinas de Torres y Caballos: el ajedrez estándar completo —de
 * `ajedrez-estandar.js`, igual que `ajedrez-clasico.js`— con una posición
 * inicial propia. Cada bando arranca con quince piezas —un rey, tres torres,
 * seis caballos y cinco peones, sin dama ni alfil— compactadas en un bloque de
 * 3 filas × 5 columnas en su propia esquina, y los dos bloques quedan en
 * esquinas opuestas: Blancas en las filas 1 a 3 y las columnas a-e, Negras en
 * las filas 8 a 6 y las columnas d-h. Los rangos de columnas se pisan (d y e),
 * pero no los de filas, así que ninguna casilla se repite.
 *
 * El catálogo da la composición del ejército y no las casillas: llenar el
 * bloque fila por fila, desde la esquina propia hacia el centro, en el orden
 * rey, torres, caballos y peones, es una decisión de este change para tener
 * una disposición concreta y reproducible. El bloque de Negras es el de
 * Blancas girado 180°: sale de recorrer las mismas quince posiciones con los
 * dos pasos invertidos.
 *
 * Sólo cambia la posición inicial. El rey queda en la esquina de su bloque —a1
 * y h8— y `destinosDeEnroque` sólo mira las torres de las esquinas de la fila
 * del rey, sin moverse: con el rey ocupando una de esas dos esquinas y ninguna
 * torre en la otra, no encuentra nunca con quién enrocar, y una torre que se
 * mueva pierde ese derecho. Así ningún bando tiene enroque, ni al arrancar ni
 * más adelante, sin ningún código nuevo. Tampoco cambian la captura al paso ni
 * la coronación.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque,
  jugadasLegalesDe, jugar, piezaEn, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, condicionDeVictoria, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

const ANCHO_DEL_BLOQUE = 5;

/** Las quince piezas de cada bando, en el orden en que llenan su bloque. */
const ORDEN_DEL_BLOQUE = Object.freeze([
  'REY',
  ...Array(3).fill('TORRE'),
  ...Array(6).fill('CABALLO'),
  ...Array(5).fill('PEON'),
]);

/** La esquina de cada bando y hacia dónde llena su bloque (+1 hacia arriba y la derecha, -1 hacia abajo y la izquierda). */
const ESQUINA = Object.freeze({
  BLANCO: Object.freeze({ columna: 0, fila: 0, paso: 1 }),
  NEGRO: Object.freeze({ columna: 7, fila: 7, paso: -1 }),
});

/** Las quince piezas de `bando`, llenando su bloque de 3×5 fila por fila desde su propia esquina. */
function bloqueDe(bando) {
  const { columna: columnaEsquina, fila: filaEsquina, paso } = ESQUINA[bando];
  return ORDEN_DEL_BLOQUE.map((tipo, indice) => ({
    tipo,
    bando,
    columna: columnaEsquina + paso * (indice % ANCHO_DEL_BLOQUE),
    fila: filaEsquina + paso * Math.floor(indice / ANCHO_DEL_BLOQUE),
    seMovio: false,
  }));
}

const POSICION_INICIAL_ESQUINAS_DE_TORRES_Y_CABALLOS = Object.freeze([...bloqueDe('BLANCO'), ...bloqueDe('NEGRO')]);

export const VARIANTE_AJEDREZ_ESQUINAS_DE_TORRES_Y_CABALLOS = Object.freeze({
  id: 'AJEDREZ_ESQUINAS_DE_TORRES_Y_CABALLOS',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_ESQUINAS_DE_TORRES_Y_CABALLOS,
  condicionDeVictoria,
});

/** Arma Esquinas de Torres y Caballos en su posición inicial: cada bando compactado en su esquina, sin enroque. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_ESQUINAS_DE_TORRES_Y_CABALLOS);
}
