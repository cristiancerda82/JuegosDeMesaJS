import type { IdJuego } from '../../sesion/juegos';
import { T } from '../../textos';
import type { EjemplosJuego } from '../tipos';
import { baza, CUATRO, TRES } from './bazas-puntos';

const E = T.ayuda.ejemplos;

/** Ejemplos de las guías de los juegos de bazas para evitar. */
export const BAZAS_EVITAR: Partial<Record<IdJuego, EjemplosJuego>> = {
  corazones: {
    puntosCorazones: {
      tipo: 'cartas',
      descripcion: E.corazones.puntosCorazones.descripcion,
      cartas: [
        { id: 'corazones-1', etiqueta: T.ayuda.puntos(1) },
        { id: 'corazones-7', etiqueta: T.ayuda.puntos(1) },
        { id: 'picas-12', etiqueta: T.ayuda.puntos(13) },
      ],
    },
    baza: baza(
      E.corazones.baza.descripcion,
      CUATRO,
      ['treboles-10', 'treboles-13', 'picas-12', 'treboles-4'],
      undefined,
      1,
      E.corazones.baza.porque,
    ),
  },

  barbu: {
    baza: baza(
      E.barbu.baza.descripcion,
      CUATRO,
      ['diamantes-12', 'diamantes-1', 'corazones-12', 'diamantes-5'],
      undefined,
      1,
      E.barbu.baza.porque,
    ),
    domino: {
      tipo: 'antesDespues',
      descripcion: E.barbu.domino.descripcion,
      antes: [
        { nombre: E.barbu.domino.antes[0].nombre, cartas: ['picas-10', 'picas-11', 'picas-12'] },
        { nombre: E.barbu.domino.antes[1].nombre, cartas: ['picas-9', 'corazones-4'] },
      ],
      despues: [
        {
          nombre: E.barbu.domino.despues[0].nombre,
          cartas: ['picas-9', 'picas-10', 'picas-11', 'picas-12'],
        },
        { nombre: E.barbu.domino.despues[1].nombre, cartas: ['corazones-4'] },
      ],
      resaltadas: ['picas-9'],
      explicacion: E.barbu.domino.explicacion,
    },
  },

  rentz: {
    baza: baza(
      E.rentz.baza.descripcion,
      CUATRO,
      ['corazones-8', 'corazones-1', 'corazones-13', 'picas-7'],
      undefined,
      1,
      E.rentz.baza.porque,
    ),
    domino: {
      tipo: 'antesDespues',
      descripcion: E.rentz.domino.descripcion,
      antes: [
        { nombre: E.rentz.domino.antes[0].nombre, cartas: ['diamantes-11', 'diamantes-12'] },
        { nombre: E.rentz.domino.antes[1].nombre, cartas: ['diamantes-13', 'treboles-8'] },
      ],
      despues: [
        {
          nombre: E.rentz.domino.despues[0].nombre,
          cartas: ['diamantes-11', 'diamantes-12', 'diamantes-13'],
        },
        { nombre: E.rentz.domino.despues[1].nombre, cartas: ['treboles-8'] },
      ],
      resaltadas: ['diamantes-13'],
      explicacion: E.rentz.domino.explicacion,
    },
  },

  polignac: {
    baza: baza(
      E.polignac.baza.descripcion,
      CUATRO,
      ['diamantes-10', 'diamantes-11', 'diamantes-1', 'picas-11'],
      undefined,
      2,
      E.polignac.baza.porque,
    ),
    sotas: {
      tipo: 'cartas',
      descripcion: E.polignac.sotas.descripcion,
      cartas: [
        { id: 'picas-11', etiqueta: E.polignac.sotas.cartas[0].etiqueta },
        { id: 'corazones-11', etiqueta: E.polignac.sotas.cartas[1].etiqueta },
        { id: 'diamantes-11', etiqueta: E.polignac.sotas.cartas[2].etiqueta },
        { id: 'treboles-11', etiqueta: E.polignac.sotas.cartas[3].etiqueta },
      ],
      resultado: E.polignac.sotas.resultado,
      nota: E.polignac.sotas.nota,
    },
  },

  tuteGanaPierde: {
    cuarenta: baza(
      E.tuteGanaPierde.cuarenta.descripcion,
      TRES,
      ['espadas-12', 'espadas-11', 'espadas-1'],
      undefined,
      2,
      E.tuteGanaPierde.cuarenta.porque,
    ),
    penalizacion: {
      tipo: 'tabla',
      descripcion: E.tuteGanaPierde.penalizacion.descripcion,
      titulo: E.tuteGanaPierde.penalizacion.titulo,
      filas: [
        [E.tuteGanaPierde.penalizacion.filas[0][0], E.tuteGanaPierde.penalizacion.filas[0][1]],
        [E.tuteGanaPierde.penalizacion.filas[1][0], E.tuteGanaPierde.penalizacion.filas[1][1]],
        [E.tuteGanaPierde.penalizacion.filas[2][0], E.tuteGanaPierde.penalizacion.filas[2][1]],
        [E.tuteGanaPierde.penalizacion.filas[3][0], E.tuteGanaPierde.penalizacion.filas[3][1]],
      ],
    },
    cabron: {
      tipo: 'tabla',
      descripcion: E.tuteGanaPierde.cabron.descripcion,
      titulo: E.tuteGanaPierde.cabron.titulo,
      filas: [
        [E.tuteGanaPierde.cabron.filas[0][0], E.tuteGanaPierde.cabron.filas[0][1]],
        [E.tuteGanaPierde.cabron.filas[1][0], E.tuteGanaPierde.cabron.filas[1][1]],
        [E.tuteGanaPierde.cabron.filas[2][0], E.tuteGanaPierde.cabron.filas[2][1]],
        [E.tuteGanaPierde.cabron.filas[3][0], E.tuteGanaPierde.cabron.filas[3][1]],
      ],
    },
  },
};
