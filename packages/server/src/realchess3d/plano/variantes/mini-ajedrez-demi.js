/**
 * Mini Ajedrez Demi: el Demi-chess que Peter Krystufek inventó en 1986, la mitad del
 * tablero del ajedrez —el lado del rey—. Un tablero de cuatro columnas —de la a a la
 * d— por ocho filas y sin damas: Blancas lleva en la primera fila, de a1 a d1, rey,
 * alfil, caballo y torre, y cuatro peones en la segunda; Negras es el espejo vertical,
 * en las mismas columnas, en la octava y la séptima fila. Las filas de la tercera a la
 * sexta quedan vacías.
 *
 * A diferencia de las demás mini, el peón es el del ajedrez —una o dos casillas en su
 * primera jugada, y captura al paso: ninguna fuente ni el catálogo dicen otra cosa— y
 * hay enroque, como dice la Wikipedia: el rey de a1 salta a c1 y la torre de d1 pasa a
 * b1. Por eso es la única que pasa `pasoSimple: false` y `sinEnroque: false`. No hace
 * falta un guard en `destinosDeEnroque` para que el destino del rey quede dentro del
 * tablero: sólo enroca un rey sin mover, en su casilla de salida —la columna 0—, y
 * enroca a la columna 2.
 *
 * Un peón corona en torre, alfil o caballo, nunca en dama, como dice el catálogo (las
 * fuentes discrepan). La torre va primera porque es la que elige la CPU.
 */

import {
  coronar, crearVarianteMini, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
} from './mini-ajedrez.js';

const FILA_TRASERA = ['REY', 'ALFIL', 'CABALLO', 'TORRE'];

const { variante, crearPartida, CORONACIONES } = crearVarianteMini({
  id: 'MINI_AJEDREZ_DEMI',
  ancho: 4,
  alto: 8,
  blancas: [
    ...FILA_TRASERA.map((tipo, columna) => [tipo, columna, 0]),
    ...FILA_TRASERA.map((_, columna) => ['PEON', columna, 1]),
  ],
  negras: 'ESPEJO',
  coronaciones: ['TORRE', 'ALFIL', 'CABALLO'],
  pasoSimple: false,
  sinEnroque: false,
});

export const VARIANTE_MINI_AJEDREZ_DEMI = variante;

export {
  CORONACIONES, coronar, crearPartida, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};
