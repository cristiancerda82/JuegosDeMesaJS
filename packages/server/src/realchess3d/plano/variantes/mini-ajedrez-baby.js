/**
 * Mini Ajedrez Baby: la disposición que Martin Gardner propuso en 1989 para su
 * minichess de 5×5 de 1969, y que llamó Baby chess. Un tablero de cinco columnas
 * —de la a a la e— por cinco filas: Blancas lleva en la primera fila, de a1 a e1,
 * torre, caballo, alfil, dama y rey, y cinco peones en la segunda, igual que en
 * Gardner; y Negras es el giro de 180° de Blancas, no el espejo vertical: en la
 * quinta fila, de a5 a e5, rey, dama, alfil, caballo y torre, con los cinco peones
 * en la cuarta. La torre negra queda frente al rey blanco y el rey negro frente a
 * la torre blanca; la tercera fila queda vacía.
 *
 * Históricamente el minichess de 1969 se jugaba con doble avance, captura al paso
 * y enroque, y después se abandonaron; el catálogo fija peón de una casilla, sin
 * captura al paso y sin enroque, y eso manda. Todo eso lo resuelve
 * `mini-ajedrez.js`, con sus opciones por defecto. La coronación es la de siempre,
 * en dama, torre, alfil o caballo.
 */

import {
  coronar, crearVarianteMini, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
} from './mini-ajedrez.js';

const FILA_TRASERA = ['TORRE', 'CABALLO', 'ALFIL', 'DAMA', 'REY'];

const { variante, crearPartida, CORONACIONES } = crearVarianteMini({
  id: 'MINI_AJEDREZ_BABY',
  ancho: 5,
  alto: 5,
  blancas: [
    ...FILA_TRASERA.map((tipo, columna) => [tipo, columna, 0]),
    ...FILA_TRASERA.map((_, columna) => ['PEON', columna, 1]),
  ],
  negras: 'GIRO',
  coronaciones: ['DAMA', 'TORRE', 'ALFIL', 'CABALLO'],
});

export const VARIANTE_MINI_AJEDREZ_BABY = variante;

export {
  CORONACIONES, coronar, crearPartida, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};
