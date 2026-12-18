/**
 * Ajedrez Guerrero: ajedrez clásico completo en un tablero de 9×8, con una
 * pieza nueva —el Guerrero— sumada a la fila base de cada bando.
 *
 * El Guerrero se mueve exactamente como el "Fusilier" de la lista de piezas
 * de fantasía de Wikipedia, de *Jeu de la Guerre* (Praga, 1770): "moves one
 * square orthogonally in all four directions, and captures diagonally in all
 * four directions" —un paso sin capturar a cualquiera de sus cuatro casillas
 * ortogonalmente adyacentes, y captura dando un paso a cualquiera de sus
 * cuatro diagonales—. Esa es la única parte de esta variante con una fuente
 * real: el juego de 1770 no tiene ningún artículo de Wikipedia ni ninguna
 * página accesible con su tablero o su ejército completo, así que el resto
 * —tablero de 9×8, dónde se ubica el Guerrero, valor de CPU— es una
 * asunción propia, documentada en el `design.md` de este change, no una
 * reconstrucción de ese juego histórico.
 *
 * El tablero se ensancha a 9 columnas —mismo criterio que ya usó Ajedrez de
 * Capablanca para sumar sus dos piezas nuevas— para que el Guerrero se sume
 * a la fila base sin sacar ninguna pieza de siempre. Todo lo demás —jaque,
 * jaque mate, ahogado, enroque, captura al paso, coronación— es el ajedrez
 * estándar de siempre, heredado entero de `ajedrez-estandar.js`: su enroque
 * ya calcula todo a partir de `partida.variante.ancho` y de la columna real
 * del rey, así que el tablero más ancho y la pieza nueva no necesitan ningún
 * ajuste ahí: el Guerrero arranca en g1, en el camino del enroque corto, y lo
 * bloquea hasta que sale —una consecuencia de la posición, no una regla aparte—.
 *
 * Como `plano/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { dentroDelTablero } from '../tablero.js';
import {
  CORONACIONES, FILA_INICIAL_PEON, PIEZAS as PIEZAS_ESTANDAR,
  condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque, jugadasLegalesDe, jugar, piezaEn,
  sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

const PASOS_ORTOGONALES = Object.freeze([
  Object.freeze([1, 0]), Object.freeze([-1, 0]), Object.freeze([0, 1]), Object.freeze([0, -1]),
]);
const PASOS_DIAGONALES = Object.freeze([
  Object.freeze([1, 1]), Object.freeze([1, -1]), Object.freeze([-1, 1]), Object.freeze([-1, -1]),
]);

/** El Guerrero: un paso sin capturar en cualquiera de las cuatro ortogonales; captura dando un paso en cualquiera de las cuatro diagonales. */
function guerrero(c) {
  const resultado = [];
  for (const [dc, df] of PASOS_ORTOGONALES) {
    const columna = c.origen.columna + dc;
    const fila = c.origen.fila + df;
    if (dentroDelTablero(c.tablero, columna, fila) && c.piezaEn(columna, fila) === null) resultado.push({ columna, fila });
  }
  for (const [dc, df] of PASOS_DIAGONALES) {
    const columna = c.origen.columna + dc;
    const fila = c.origen.fila + df;
    if (!dentroDelTablero(c.tablero, columna, fila)) continue;
    const ocupante = c.piezaEn(columna, fila);
    if (ocupante !== null && ocupante.bando !== c.bando) resultado.push({ columna, fila });
  }
  return resultado;
}

export const PIEZAS = Object.freeze({
  ...PIEZAS_ESTANDAR,
  GUERRERO: guerrero,
});

const FILA_BASE = Object.freeze({ BLANCO: 0, NEGRO: 7 });
const ANCHO = 9;
const ALTO = 8;

/** La fila base: Torre, Caballo, Alfil, Dama, Guerrero, Rey, Alfil, Caballo, Torre —la dama a la izquierda del rey, con el Guerrero de por medio—. */
// La pieza nueva va en la g, entre el alfil y el caballo del rey: así los alfiles quedan en c y f, uno en cada
// color, y el rey en e con los dos enroques libres (antes iba en e, y los dos alfiles caían en casillas oscuras).
const ORDEN_PRIMERA_FILA = Object.freeze(['TORRE', 'CABALLO', 'ALFIL', 'DAMA', 'REY', 'ALFIL', 'GUERRERO', 'CABALLO', 'TORRE']);

function filaBaseDe(bando) {
  return ORDEN_PRIMERA_FILA.map((tipo, columna) => ({ tipo, bando, columna, fila: FILA_BASE[bando], seMovio: false }));
}
function filaDePeonesDe(bando) {
  return Array.from({ length: ANCHO }, (_, columna) => (
    { tipo: 'PEON', bando, columna, fila: FILA_INICIAL_PEON[bando], seMovio: false }
  ));
}

/** La posición inicial: 36 piezas, dieciocho por bando. */
export const POSICION_INICIAL = Object.freeze([
  ...filaBaseDe('BLANCO'), ...filaDePeonesDe('BLANCO'),
  ...filaDePeonesDe('NEGRO'), ...filaBaseDe('NEGRO'),
]);

export const VARIANTE_AJEDREZ_GUERRERO = Object.freeze({
  id: 'AJEDREZ_GUERRERO',
  ancho: ANCHO,
  alto: ALTO,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria,
});

/** Arma Ajedrez Guerrero en su posición inicial. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_GUERRERO);
}
