/**
 * Cerco: el ajedrez estándar completo —de `ajedrez-estandar.js`, igual que
 * `ajedrez-clasico.js`— con una posición inicial propia: cada bando forma una
 * fortaleza, un muro rectangular hueco de seis columnas por tres filas —las
 * columnas b a g— con la dama y el rey dentro, es decir, un cerco alrededor de
 * ellos. Las columnas a y h quedan vacías.
 *
 * El rectángulo tiene 14 casillas de muro —las dos filas de los extremos
 * completas y las dos casillas de los costados de la fila del medio— y 4 de
 * interior. Las 14 del muro las llenan 14 piezas: seis peones en la fila del
 * frente, un peón en cada costado y, en el fondo, torre, caballo, alfil, alfil,
 * caballo y torre. La dama y el rey ocupan el interior, en sus columnas de
 * siempre —la d y la e—, y quedan dos casillas libres, c y f, dentro del cerco.
 * Negras es el espejo vertical de Blancas, en las mismas columnas: dama contra
 * dama y rey contra rey, no un giro de 180°. Entre las dos fortalezas quedan
 * libres las filas 4 y 5, así que no hay ninguna captura en el primer turno.
 *
 * Sólo cambia la posición inicial. Los peones no se marcan como movidos: los
 * del frente conservan su avance de una y de dos casillas, y los de los
 * costados, que tienen delante a su peón del frente, lo recuperan en cuanto
 * éste se mueve. No hay enroque y no hace falta código para apagarlo:
 * `destinosDeEnroque` sólo busca torres en las esquinas de la fila del rey
 * —columnas a y h—, y aquí las torres están en b y g y el rey en la segunda
 * fila.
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

/** Las seis columnas del muro, de la b a la g. */
const COLUMNAS_DEL_MURO = Object.freeze([1, 2, 3, 4, 5, 6]);
const COLUMNA_DE_LA_DAMA = 3;
const COLUMNA_DEL_REY = 4;
const FONDO = Object.freeze(['TORRE', 'CABALLO', 'ALFIL', 'ALFIL', 'CABALLO', 'TORRE']);

/**
 * Dónde va cada fila de la fortaleza de cada bando. Negras es el espejo vertical de Blancas:
 * el fondo, el medio y el frente, en ese orden desde el borde.
 */
const FILAS = Object.freeze({
  BLANCO: Object.freeze({ fondo: 0, medio: 1, frente: 2 }),
  NEGRO: Object.freeze({ fondo: 7, medio: 6, frente: 5 }),
});

/** Las dieciséis piezas de `bando`: el muro de catorce y la dama y el rey dentro. */
function fortalezaDe(bando) {
  const { fondo, medio, frente } = FILAS[bando];
  const pieza = (tipo, columna, fila) => ({
    tipo, bando, columna, fila, seMovio: false,
  });
  const [primera] = COLUMNAS_DEL_MURO;
  const ultima = COLUMNAS_DEL_MURO[COLUMNAS_DEL_MURO.length - 1];
  return [
    ...COLUMNAS_DEL_MURO.map((columna, indice) => pieza(FONDO[indice], columna, fondo)),
    // La fila del medio: un peón en cada costado del muro y, dentro, la dama y el rey.
    pieza('PEON', primera, medio),
    pieza('DAMA', COLUMNA_DE_LA_DAMA, medio),
    pieza('REY', COLUMNA_DEL_REY, medio),
    pieza('PEON', ultima, medio),
    ...COLUMNAS_DEL_MURO.map((columna) => pieza('PEON', columna, frente)),
  ];
}

const POSICION_INICIAL_CERCO = Object.freeze([...fortalezaDe('BLANCO'), ...fortalezaDe('NEGRO')]);

export const VARIANTE_AJEDREZ_CERCO = Object.freeze({
  id: 'AJEDREZ_CERCO',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_CERCO,
  condicionDeVictoria,
});

/** Arma Cerco en su posición inicial: cada bando en su fortaleza de muro hueco, con la dama y el rey dentro. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_CERCO);
}
