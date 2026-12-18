/**
 * Triángulos: el ajedrez estándar completo —de `ajedrez-estandar.js`, igual que
 * `ajedrez-clasico.js`— con una posición inicial propia: cada bando forma una
 * pirámide, un triángulo de 16 piezas en filas de 7, 5, 3 y 1, con la base
 * contra su propio borde, el vértice hacia el rival y el eje en la columna e,
 * la del rey. La columna a queda vacía.
 *
 * La base lleva, de la columna b a la h, peón, torre, caballo, rey, caballo,
 * torre y peón; la segunda fila, de la c a la g, peón, alfil, alfil, dama y
 * peón; la tercera, tres peones en d, e y f; y el vértice, un peón en e.
 * Los peones ocupan el vértice y los extremos de cada fila, que sobresalen
 * respecto de la fila de arriba y tienen una casilla libre por delante; el
 * octavo va en el medio de la fila de tres, detrás del vértice. El rey queda
 * en el centro de la base y la dama dentro de la segunda fila. Los alfiles van
 * juntos en d y e para quedar uno en cada color: con la dama en el medio (d y
 * f) los dos caían en casillas oscuras —se cambió en la revisión de las
 * jugadas, en diciembre de 2026—. Negras es el espejo vertical de Blancas, en las mismas columnas:
 * dama contra dama, rey contra rey y vértice contra vértice, no un giro de
 * 180°. Los dos vértices —e4 y e5— quedan frente a frente.
 *
 * Sólo cambia la posición inicial. Los peones no se marcan como movidos, así
 * que conservan su avance de una y de dos casillas, y el del medio de la fila de
 * tres lo recupera cuando el vértice se va. Hay peones en la primera fila —b1 y
 * h1— y el motor no lo impide: el movimiento del peón no mira desde qué fila
 * sale. No hay enroque y no hace falta código para apagarlo: `destinosDeEnroque`
 * sólo busca torres en las esquinas de la fila del rey —columnas a y h—, y aquí
 * la de la columna a está vacía, en la de la h hay un peón y las torres están
 * en c y g.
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

/** La columna de la primera casilla de la base: la b. Cada fila de arriba empieza una columna más adentro. */
const COLUMNA_DE_LA_BASE = 1;

/** Las filas de la pirámide de un bando, de la base al vértice. */
const FILAS_DE_LA_PIRAMIDE = Object.freeze([
  Object.freeze(['PEON', 'TORRE', 'CABALLO', 'REY', 'CABALLO', 'TORRE', 'PEON']),
  // Los dos alfiles juntos (d y e), uno en cada color; la dama a su lado, en f.
  Object.freeze(['PEON', 'ALFIL', 'ALFIL', 'DAMA', 'PEON']),
  Object.freeze(['PEON', 'PEON', 'PEON']),
  Object.freeze(['PEON']),
]);

/** La fila de la base de cada bando y hacia dónde suben las demás: Negras es el espejo vertical de Blancas. */
const BASE = Object.freeze({
  BLANCO: Object.freeze({ fila: 0, paso: 1 }),
  NEGRO: Object.freeze({ fila: 7, paso: -1 }),
});

/** Las dieciséis piezas de `bando`, en su pirámide. */
function piramideDe(bando) {
  const { fila: filaDeLaBase, paso } = BASE[bando];
  return FILAS_DE_LA_PIRAMIDE.flatMap((tipos, indiceDeFila) => tipos.map((tipo, indice) => ({
    tipo,
    bando,
    columna: COLUMNA_DE_LA_BASE + indiceDeFila + indice,
    fila: filaDeLaBase + paso * indiceDeFila,
    seMovio: false,
  })));
}

const POSICION_INICIAL_TRIANGULOS = Object.freeze([...piramideDe('BLANCO'), ...piramideDe('NEGRO')]);

export const VARIANTE_AJEDREZ_TRIANGULOS = Object.freeze({
  id: 'AJEDREZ_A_TRIANGULOS',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_TRIANGULOS,
  condicionDeVictoria,
});

/** Arma Triángulos en su posición inicial: cada bando en su pirámide de filas de 7, 5, 3 y 1, con los vértices enfrentados. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_TRIANGULOS);
}
