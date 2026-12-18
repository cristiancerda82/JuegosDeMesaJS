/**
 * Speed Chess (Mini Ajedrez): el ajedrez en miniatura que el Sr. den Oude inventó en
 * 1988, comercializado como «Chess - the Speed Game». Un tablero de cinco columnas
 * —de la a a la e— por seis filas: Blancas lleva en la primera fila, de a1 a e1,
 * torre, caballo, alfil, rey y dama, y cinco peones en la segunda; Negras es el giro
 * de 180° de Blancas, no el espejo vertical: en la sexta fila, de a6 a e6, dama, rey,
 * alfil, caballo y torre, y los cinco peones en la quinta. La dama negra queda sobre
 * la columna de la torre blanca y la torre negra sobre la de la dama blanca; el rey
 * negro frente al caballo blanco y el caballo negro frente al rey blanco; sólo los
 * alfiles se enfrentan. Las filas tercera y cuarta quedan vacías.
 *
 * Las reglas originales no se pudieron leer —chessvariants.com y .org responden 403
 * con un desafío de Cloudflare— y las demás fuentes sólo dan el año, el inventor y la
 * posición. Se usan las opciones por defecto de `mini-ajedrez.js`, las mismas que el
 * catálogo dice de las otras mini 5×6, Petty y la de reyes en esquinas opuestas: el
 * peón avanza una sola casilla, sin captura al paso, y no hay enroque (con doble
 * avance y enroque serían `pasoSimple: false` y `sinEnroque: false`). Un peón corona
 * en dama, torre, alfil o caballo, a elección; que sólo corone en piezas capturadas
 * es de QuickChess, no de Speed Chess. La dama va primera porque es la que elige la
 * CPU.
 *
 * Ojo con esta posición: el rey de d1 está rodeado de piezas propias, así que
 * `d2-d3 d6-c4 b1-d2? c4-e3#` es un jaque mate en cuatro plies. Es el juego.
 */

import {
  coronar, crearVarianteMini, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
} from './mini-ajedrez.js';

const FILA_TRASERA = ['TORRE', 'CABALLO', 'ALFIL', 'REY', 'DAMA'];

const { variante, crearPartida, CORONACIONES } = crearVarianteMini({
  id: 'SPEED_CHESS',
  ancho: 5,
  alto: 6,
  blancas: [
    ...FILA_TRASERA.map((tipo, columna) => [tipo, columna, 0]),
    ...FILA_TRASERA.map((_, columna) => ['PEON', columna, 1]),
  ],
  negras: 'GIRO',
  coronaciones: ['DAMA', 'TORRE', 'ALFIL', 'CABALLO'],
});

export const VARIANTE_SPEED_CHESS = variante;

export {
  CORONACIONES, coronar, crearPartida, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};
