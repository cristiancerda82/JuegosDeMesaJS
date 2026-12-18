/**
 * Mini Ajedrez Los Álamos: el ajedrez sin alfiles que Paul Stein y Mark Wells
 * programaron en 1956 para la MANIAC I del Laboratorio Científico de Los Álamos,
 * el primer juego tipo ajedrez que jugó un programa de computadora. Un tablero de
 * seis columnas —de la a a la f— por seis filas: Blancas lleva en la primera fila,
 * de a1 a f1, torre, caballo, dama, rey, caballo y torre, y seis peones en la
 * segunda; Negras es el espejo vertical, en las mismas columnas —dama contra dama,
 * rey contra rey—, en la sexta y la quinta fila. Las filas tercera y cuarta quedan
 * vacías, y no hay alfiles.
 *
 * Las reglas son las del ajedrez salvo que no hay avance doble del peón ni captura
 * al paso, que no hay enroque y que un peón no corona en alfil: corona en dama,
 * torre o caballo, y la dama va primera porque es la que elige la CPU. Todo eso lo
 * resuelve `mini-ajedrez.js` con sus opciones por defecto.
 *
 * El catálogo describía esta variante con alfiles y un solo peón por bando, lo que
 * no corresponde al juego; se implementó el histórico y se corrigió la descripción.
 */

import {
  coronar, crearVarianteMini, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
} from './mini-ajedrez.js';

const FILA_TRASERA = ['TORRE', 'CABALLO', 'DAMA', 'REY', 'CABALLO', 'TORRE'];

const { variante, crearPartida, CORONACIONES } = crearVarianteMini({
  id: 'MINI_AJEDREZ_LOS_ALAMOS',
  ancho: 6,
  alto: 6,
  blancas: [
    ...FILA_TRASERA.map((tipo, columna) => [tipo, columna, 0]),
    ...FILA_TRASERA.map((_, columna) => ['PEON', columna, 1]),
  ],
  negras: 'ESPEJO',
  coronaciones: ['DAMA', 'TORRE', 'CABALLO'],
});

export const VARIANTE_MINI_AJEDREZ_LOS_ALAMOS = variante;

export {
  CORONACIONES, coronar, crearPartida, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};
