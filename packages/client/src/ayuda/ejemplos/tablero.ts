import { puntosFicha, puntosMano, type FichaDomino } from '@juegos/engine';
import type { IdJuego } from '../../sesion/juegos';
import { T } from '../../textos';
import type { EjemplosJuego } from '../tipos';

const E = T.ayuda.ejemplos;

/** Fichas del ejemplo de los puntos del Dominó. */
export const FICHAS_PUNTOS: readonly FichaDomino[] = ['6-6', '3-5', '0-4', '0-0'];
/** Las manos del ejemplo del cierre: las de nuestra pareja y las de la otra. */
export const CIERRE_NOSOTROS: readonly FichaDomino[] = ['1-1', '0-2'];
export const CIERRE_ELLOS: readonly FichaDomino[] = ['5-5', '4-4', '2-2', '3-3'];

/** Ejemplos de las guías de los juegos de tablero. */
export const TABLERO: Partial<Record<IdJuego, EjemplosJuego>> = {
  domino: {
    puntos: {
      tipo: 'tabla',
      descripcion: E.domino.puntos.descripcion,
      titulo: E.domino.puntos.titulo,
      filas: FICHAS_PUNTOS.map((f) => [f, T.ayuda.puntos(puntosFicha(f))]),
    },
    cierre: {
      tipo: 'tabla',
      descripcion: E.domino.cierre.descripcion,
      titulo: E.domino.cierre.titulo,
      filas: [
        [E.domino.cierre.nosotros, T.ayuda.puntos(puntosMano(CIERRE_NOSOTROS))],
        [E.domino.cierre.ellos, T.ayuda.puntos(puntosMano(CIERRE_ELLOS))],
        [E.domino.cierre.ganan, E.domino.cierre.nosotrosSuman(puntosMano(CIERRE_ELLOS))],
      ],
    },
  },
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
