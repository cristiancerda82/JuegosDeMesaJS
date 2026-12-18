/**
 * Mini Ajedrez Silverman 4×5: la extensión que David Silverman propuso de su
 * ajedrez de 4×4 de 1981, insertando una fila entre los peones. Un tablero de
 * cuatro columnas —de la a a la d— por cinco filas: Blancas lleva en la primera
 * fila, de a1 a d1, torre, dama, rey y torre, y cuatro peones en la segunda;
 * Negras es el espejo vertical, en las mismas columnas —dama contra dama, rey
 * contra rey—, en la quinta y la cuarta fila. La tercera fila queda vacía. No hay
 * alfiles ni caballos.
 *
 * Históricamente el peón tenía doble avance en su primera jugada; el catálogo
 * fija una sola casilla, y eso manda. Un peón corona en dama o torre, y la dama
 * va primera porque es la que elige la CPU.
 *
 * No hay enroque, y es una decisión de este change: con el rey en c1, pegado a
 * la torre de d1 en un tablero de sólo cuatro columnas, un enroque no tiene
 * sentido. Ojo con esto: `destinosDeEnroque` no comprueba que el destino del rey
 * esté dentro del tablero, y con el enroque activado ofrecería a este rey una
 * casilla en la columna 4. Se evita porque `sinEnroque` queda en su valor por
 * defecto, `true`, con lo que el rey sale marcado como ya movido.
 */

import {
  coronar, crearVarianteMini, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
} from './mini-ajedrez.js';

const FILA_TRASERA = ['TORRE', 'DAMA', 'REY', 'TORRE'];

const { variante, crearPartida, CORONACIONES } = crearVarianteMini({
  id: 'MINI_AJEDREZ_SILVERMAN_4X5',
  ancho: 4,
  alto: 5,
  blancas: [
    ...FILA_TRASERA.map((tipo, columna) => [tipo, columna, 0]),
    ...FILA_TRASERA.map((_, columna) => ['PEON', columna, 1]),
  ],
  negras: 'ESPEJO',
  coronaciones: ['DAMA', 'TORRE'],
});

export const VARIANTE_MINI_AJEDREZ_SILVERMAN_4X5 = variante;

export {
  CORONACIONES, coronar, crearPartida, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};
