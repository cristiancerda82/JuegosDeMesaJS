/**
 * Central: el ajedrez estándar completo —de `ajedrez-estandar.js`, igual que
 * `ajedrez-clasico.js`— con una posición inicial propia: las 32 piezas quedan
 * concentradas en las cuatro columnas centrales —c, d, e y f—, que en las ocho
 * filas dan exactamente 32 casillas, y las columnas a, b, g y h quedan
 * vacías. Cada bando ocupa su mitad de cuatro filas por cuatro columnas:
 *
 *   - la fila trasera, torre-dama-rey-torre;
 *   - la siguiente, caballo-alfil-alfil-caballo;
 *   - y delante, los ocho peones en dos filas de cuatro.
 *
 * Los peones de la fila de contacto —la cuarta de Blancas y la quinta de
 * Negras— quedan de frente contra los del rival, que es el «contacto directo
 * desde el inicio» del catálogo. Negras es el espejo vertical de Blancas, en
 * las mismas columnas —dama contra dama, rey contra rey—, no un giro de 180°.
 *
 * Se distingue de `ajedrez-pecho-a-pecho.js`, que acerca al centro el
 * ejército de siempre pero a todo lo ancho del tablero: aquí la concentración
 * también es en las columnas.
 *
 * Sólo cambia la posición inicial. Los peones no se marcan como movidos. No hay
 * enroque y no hace falta código para apagarlo: `destinosDeEnroque` sólo busca
 * torres en las esquinas de la fila del rey —columnas a y h—, y aquí las torres
 * están en c y f.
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

/** La columna donde empieza el bloque: c. */
const COLUMNA_INICIAL = 2;

const FILA_TRASERA = Object.freeze(['TORRE', 'DAMA', 'REY', 'TORRE']);
const FILA_DELANTERA = Object.freeze(['CABALLO', 'ALFIL', 'ALFIL', 'CABALLO']);
/** Las cuatro columnas del bloque: c, d, e y f. */
const ANCHO_DEL_BLOQUE = FILA_TRASERA.length;

/**
 * Dónde va cada fila del bloque de cada bando. Negras es el espejo vertical de Blancas:
 * la fila trasera, la delantera y las dos de peones, en ese orden desde el borde.
 */
const FILAS = Object.freeze({
  BLANCO: Object.freeze({ trasera: 0, delantera: 1, peones: Object.freeze([2, 3]) }),
  NEGRO: Object.freeze({ trasera: 7, delantera: 6, peones: Object.freeze([5, 4]) }),
});

/** Las dieciséis piezas de `bando`, en su mitad de las cuatro columnas centrales. */
function bloqueDe(bando) {
  const { trasera, delantera, peones } = FILAS[bando];
  const pieza = (tipo, indice, fila) => ({
    tipo, bando, columna: COLUMNA_INICIAL + indice, fila, seMovio: false,
  });
  return [
    ...FILA_TRASERA.map((tipo, indice) => pieza(tipo, indice, trasera)),
    ...FILA_DELANTERA.map((tipo, indice) => pieza(tipo, indice, delantera)),
    ...peones.flatMap((fila) => Array.from({ length: ANCHO_DEL_BLOQUE }, (_, indice) => pieza('PEON', indice, fila))),
  ];
}

const POSICION_INICIAL_CENTRAL = Object.freeze([...bloqueDe('BLANCO'), ...bloqueDe('NEGRO')]);

export const VARIANTE_AJEDREZ_CENTRAL = Object.freeze({
  id: 'AJEDREZ_CENTRAL',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_CENTRAL,
  condicionDeVictoria,
});

/** Arma Central en su posición inicial: las 32 piezas en las cuatro columnas centrales. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_CENTRAL);
}
