/**
 * Mini Ajedrez 5×6 con Reyes en Esquinas Opuestas: la disposición de Gardner llevada
 * al tablero de 5×6 con Negras girada, tal como la muestra el diagrama de MinitChess
 * en la Wikipedia y en Wikibooks, el único de los diagramas de 5×6 con los reyes en
 * esquinas opuestas. Un tablero de cinco columnas —de la a a la e— por seis filas:
 * Blancas lleva en la primera fila, de a1 a e1, torre, caballo, alfil, dama y rey, y
 * cinco peones en la segunda; Negras es el giro de 180° de Blancas, no el espejo
 * vertical: en la sexta fila, de a6 a e6, rey, dama, alfil, caballo y torre, y los
 * cinco peones en la quinta. El rey blanco queda en e1 y el negro en la esquina
 * opuesta, a6; sólo los alfiles se enfrentan. Las filas tercera y cuarta quedan
 * vacías.
 *
 * El catálogo fija peón de una casilla, sin captura al paso y sin enroque, y eso
 * manda; todo eso lo resuelve `mini-ajedrez.js` con sus opciones por defecto. Se toma
 * la posición de MinitChess, no sus reglas propias (sin jaque mate, «alfil malo»,
 * coronación sólo en dama, tablas a las 40 jugadas...): el resto es el ajedrez de
 * siempre, y un peón corona en dama, torre, alfil o caballo. La dama va primera
 * porque es la que elige la CPU.
 */

import {
  coronar, crearVarianteMini, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
} from './mini-ajedrez.js';

const FILA_TRASERA = ['TORRE', 'CABALLO', 'ALFIL', 'DAMA', 'REY'];

const { variante, crearPartida, CORONACIONES } = crearVarianteMini({
  id: 'MINI_AJEDREZ_5X6_REYES_OPUESTOS',
  ancho: 5,
  alto: 6,
  blancas: [
    ...FILA_TRASERA.map((tipo, columna) => [tipo, columna, 0]),
    ...FILA_TRASERA.map((_, columna) => ['PEON', columna, 1]),
  ],
  negras: 'GIRO',
  coronaciones: ['DAMA', 'TORRE', 'ALFIL', 'CABALLO'],
});

export const VARIANTE_MINI_AJEDREZ_5X6_REYES_OPUESTOS = variante;

export {
  CORONACIONES, coronar, crearPartida, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};
