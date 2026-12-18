/**
 * Miniajedrez 4×5 con un Único Peón: el Microchess que Glimne inventó en 1997. Un
 * tablero de cuatro columnas —de la a a la d— por cinco filas, con sólo cinco
 * piezas por bando y sin damas: Blancas lleva en la primera fila, de a1 a d1,
 * torre, alfil, caballo y rey, y un único peón en d2; Negras es el giro de 180° de
 * Blancas, no el espejo vertical: en la quinta fila, de a5 a d5, rey, caballo,
 * alfil y torre, y su único peón en a4. La torre negra queda sobre la columna del
 * rey blanco y el rey negro sobre la de la torre blanca.
 *
 * Las fuentes se contradicen en el peón y en el enroque —la Wikipedia dice que el
 * enroque está permitido; Green Chess, que no hay enroque ni doble avance— y el
 * catálogo no dice nada; el usuario eligió las reglas de Green Chess: el peón
 * avanza una sola casilla, sin captura al paso, y no hay enroque. Todo eso lo
 * resuelve `mini-ajedrez.js` con sus opciones por defecto (con las de la
 * Wikipedia serían `pasoSimple: false` y `sinEnroque: false`). Un peón corona en
 * torre, alfil o caballo —nunca en dama: es un juego sin damas, decidido con el usuario en
 * la revisión de las jugadas, diciembre de 2026—, y la torre va primera porque es la que elige la CPU.
 *
 * Ojo con esta posición: el rey de d1 sólo tiene la salida de c2 y el peón de d2
 * está clavado por la torre de d5, así que `Bb1-c2? Nb5-c3#` es un jaque mate en
 * dos jugadas. Es el juego.
 */

import {
  coronar, crearVarianteMini, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
} from './mini-ajedrez.js';

const { variante, crearPartida, CORONACIONES } = crearVarianteMini({
  id: 'MINI_AJEDREZ_4X5_UN_PEON',
  ancho: 4,
  alto: 5,
  blancas: [
    ['TORRE', 0, 0],
    ['ALFIL', 1, 0],
    ['CABALLO', 2, 0],
    ['REY', 3, 0],
    ['PEON', 3, 1],
  ],
  negras: 'GIRO',
  coronaciones: ['TORRE', 'ALFIL', 'CABALLO'],
});

export const VARIANTE_MINI_AJEDREZ_4X5_UN_PEON = variante;

export {
  CORONACIONES, coronar, crearPartida, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};
