/**
 * Mini Ajedrez Petty: el Petty chess que B. Walker Watson inventó en 1930, la más
 * antigua de las variantes publicadas de 5×6. Un tablero de cinco columnas —de la a
 * a la e— por seis filas: Blancas lleva en la primera fila, de a1 a e1, dama, rey,
 * alfil, caballo y torre, y cinco peones en la segunda; Negras es el espejo vertical,
 * en las mismas columnas —dama contra dama, rey contra rey—, en la sexta y la quinta
 * fila. A diferencia de Speed Chess, no es un giro de 180°. Las filas tercera y
 * cuarta quedan vacías.
 *
 * El catálogo fija peón de una casilla, sin captura al paso y sin enroque, y eso
 * manda; todo eso lo resuelve `mini-ajedrez.js` con sus opciones por defecto. La
 * coronación es la de siempre, en dama, torre, alfil o caballo, y la dama va primera
 * porque es la que elige la CPU.
 *
 * Ojo con esta posición: el rey de b1 está rodeado de piezas propias, así que
 * `b2-b3 d6-c4 d1-b2? c4-a3#` es un jaque mate en cuatro plies. Es el juego.
 */

import {
  coronar, crearVarianteMini, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
} from './mini-ajedrez.js';

const FILA_TRASERA = ['DAMA', 'REY', 'ALFIL', 'CABALLO', 'TORRE'];

const { variante, crearPartida, CORONACIONES } = crearVarianteMini({
  id: 'MINI_AJEDREZ_PETTY',
  ancho: 5,
  alto: 6,
  blancas: [
    ...FILA_TRASERA.map((tipo, columna) => [tipo, columna, 0]),
    ...FILA_TRASERA.map((_, columna) => ['PEON', columna, 1]),
  ],
  negras: 'ESPEJO',
  coronaciones: ['DAMA', 'TORRE', 'ALFIL', 'CABALLO'],
});

export const VARIANTE_MINI_AJEDREZ_PETTY = variante;

export {
  CORONACIONES, coronar, crearPartida, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};
