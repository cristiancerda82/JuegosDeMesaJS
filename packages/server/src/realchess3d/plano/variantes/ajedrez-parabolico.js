/**
 * Ajedrez Parabólico: ajedrez clásico completo —el ejército de siempre, sin
 * ninguna pieza nueva— sobre un tablero de 8×10 recortado en forma de
 * parábola: las dos filas traseras y las dos de peones, una por bando, tienen
 * las ocho columnas completas; a partir de ahí el ancho se angosta de a dos
 * columnas por fila —una de cada lado— hasta dos columnas centrales, y vuelve
 * a abrirse en espejo hacia el otro bando. El catálogo ("el tablero toma
 * forma parabólica; se mantienen las reglas básicas, sin enroque ni captura
 * al paso") es la única fuente que hace falta: no existe ningún juego
 * histórico detrás de este nombre.
 *
 * Sin enroque ni captura al paso, de manera permanente —no sólo en la
 * posición inicial—: mismo truco ya usado por Mini Ajedrez Gardner y Mini
 * Ajedrez 5×6 con Reyes en Esquinas Opuestas vía `mini-ajedrez.js` (que esta
 * variante no importa, porque no es un mini ajedrez: el tablero es más
 * grande que el estándar, no más chico), aplicado acá a mano en la posición
 * inicial: el rey y los ocho peones de cada bando arrancan con
 * `seMovio: true`. Sin doble paso no hay captura al paso —`jugar`, en
 * `ajedrez-estandar.js`, sólo fija `alPaso` cuando un peón avanza dos
 * filas—, y sin un rey que nunca figure "sin mover" no hay enroque
 * —`destinosDeEnroque` no ofrece nada si `rey.seMovio`—. `ajedrez-estandar.js`
 * no necesita ningún cambio.
 *
 * El recorte del tablero es sólo un dato (`esAgujero`, ya genérico en
 * `plano/tablero.js`), igual que ya probó Ajedrez Circunferencial: ninguna
 * regla de movimiento, jaque o jaque mate necesita saber que el tablero no es
 * un rectángulo completo. Como consecuencia directa de esa forma, no de
 * ninguna regla especial, los peones de las columnas 0 y 7 pierden su casilla
 * de avance recto ya en la fila siguiente a la suya —su columna sale del
 * tablero ahí mismo—, los de las columnas 1 y 6 la pierden una fila después,
 * y así hacia el centro; todos conservan la captura en diagonal mientras la
 * columna vecina exista.
 *
 * Como `plano/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque, jugadasLegalesDe,
  jugar, piezaEn, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

const ANCHO = 8;
const ALTO = 10;

/** Cuántas columnas se recortan de cada lado, por fila: ancho completo en las filas 0, 1, 8 y 9; angosta hacia el centro. */
const RECORTE = Object.freeze([0, 0, 1, 2, 3, 3, 2, 1, 0, 0]);

/** El tablero existe salvo en las columnas recortadas de cada fila: la forma de parábola. */
function esAgujero(columna, fila) {
  const recorte = RECORTE[fila];
  return columna < recorte || columna > ANCHO - 1 - recorte;
}

const ORDEN_PRIMERA_FILA = Object.freeze(['TORRE', 'CABALLO', 'ALFIL', 'DAMA', 'REY', 'ALFIL', 'CABALLO', 'TORRE']);
const FILA_BASE = Object.freeze({ BLANCO: 0, NEGRO: 9 });
const FILA_PEON = Object.freeze({ BLANCO: 1, NEGRO: 8 });

function filaBaseDe(bando) {
  return ORDEN_PRIMERA_FILA.map((tipo, columna) => ({
    tipo, bando, columna, fila: FILA_BASE[bando], seMovio: tipo === 'REY',
  }));
}
function filaDePeonesDe(bando) {
  return Array.from({ length: ANCHO }, (_, columna) => ({
    tipo: 'PEON', bando, columna, fila: FILA_PEON[bando], seMovio: true,
  }));
}

/** La posición inicial: 32 piezas, el ejército de ajedrez clásico de siempre, con el rey y los peones ya marcados como movidos. */
export const POSICION_INICIAL = Object.freeze([
  ...filaBaseDe('BLANCO'), ...filaDePeonesDe('BLANCO'),
  ...filaDePeonesDe('NEGRO'), ...filaBaseDe('NEGRO'),
]);

export const VARIANTE_AJEDREZ_PARABOLICO = Object.freeze({
  id: 'AJEDREZ_PARABOLICO',
  ancho: ANCHO,
  alto: ALTO,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  esAgujero,
  condicionDeVictoria,
});

/** Arma Ajedrez Parabólico en su posición inicial. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_PARABOLICO);
}
