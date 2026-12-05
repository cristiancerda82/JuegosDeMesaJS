import type { IdJuego } from '../../sesion/juegos';
import { T } from '../../textos';
import type { EjemplosJuego } from '../tipos';

const E = T.ayuda.ejemplos;

/** Ejemplos de las guías de los juegos de tablero. */
export const TABLERO: Partial<Record<IdJuego, EjemplosJuego>> = {
  cuatroEnRaya: {
    // Las rojas tienen las columnas 2, 3 y 4 de la fila de abajo; ganan en la 5.
    linea: {
      tipo: 'tablero',
      descripcion: E.cuatroEnRaya.linea.descripcion,
      juego: 'cuatroEnRaya',
      jugadas: [3, 3, 2, 2, 1, 1],
      marcada: 4,
      efecto: 'gana',
      explicacion: E.cuatroEnRaya.linea.explicacion,
    },
    // Las amarillas tienen tres en la columna 7; las rojas no ganan en el acto y la tapan.
    bloquear: {
      tipo: 'tablero',
      descripcion: E.cuatroEnRaya.bloquear.descripcion,
      juego: 'cuatroEnRaya',
      jugadas: [0, 6, 2, 6, 4, 6],
      marcada: 6,
      efecto: 'bloquea',
      explicacion: E.cuatroEnRaya.bloquear.explicacion,
    },
  },
};
