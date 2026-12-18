/**
 * Mini Ajedrez Gardner: el minichess de Martin Gardner (1969), sobre un tablero
 * de 5×5. Blancas lleva en la primera fila, de a1 a e1, torre, caballo, alfil,
 * dama y rey, y cinco peones en la segunda; Negras es el espejo vertical, en las
 * mismas columnas —dama contra dama, rey contra rey—, en la quinta y la cuarta
 * fila. La tercera fila queda vacía.
 *
 * Históricamente se jugaba con doble avance, captura al paso y enroque, y
 * después se abandonaron; el catálogo fija peón de una casilla, sin captura al
 * paso y sin enroque, y eso manda. Todo eso lo resuelve `mini-ajedrez.js`. La
 * coronación es la de siempre, en dama, torre, alfil o caballo.
 */

import {
  coronar, crearVarianteMini, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
} from './mini-ajedrez.js';

const FILA_TRASERA = ['TORRE', 'CABALLO', 'ALFIL', 'DAMA', 'REY'];

const { variante, crearPartida, CORONACIONES } = crearVarianteMini({
  id: 'MINI_AJEDREZ_GARDNER',
  ancho: 5,
  alto: 5,
  blancas: [
    ...FILA_TRASERA.map((tipo, columna) => [tipo, columna, 0]),
    ...FILA_TRASERA.map((_, columna) => ['PEON', columna, 1]),
  ],
  negras: 'ESPEJO',
  coronaciones: ['DAMA', 'TORRE', 'ALFIL', 'CABALLO'],
});

export const VARIANTE_MINI_AJEDREZ_GARDNER = variante;

export {
  CORONACIONES, coronar, crearPartida, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};
