import type { IdJuego } from '../../sesion/juegos';
import type { EjemplosJuego } from '../tipos';
import { T } from '../../textos';

const E = T.ayuda.ejemplos;

/** Ejemplos de las guías de los juegos de captura. */
export const CAPTURA: Partial<Record<IdJuego, EjemplosJuego>> = {
  escoba: {
    sumas: {
      tipo: 'cartas',
      descripcion: E.escoba.sumas.descripcion,
      cartas: [
        { id: 'bastos-1', etiqueta: E.escoba.sumas.cartas[0].etiqueta },
        { id: 'bastos-5', etiqueta: E.escoba.sumas.cartas[1].etiqueta },
        { id: 'bastos-7', etiqueta: E.escoba.sumas.cartas[2].etiqueta },
        { id: 'bastos-10', etiqueta: E.escoba.sumas.cartas[3].etiqueta },
        { id: 'bastos-11', etiqueta: E.escoba.sumas.cartas[4].etiqueta },
        { id: 'bastos-12', etiqueta: E.escoba.sumas.cartas[5].etiqueta },
      ],
    },
    captura: {
      tipo: 'antesDespues',
      descripcion: E.escoba.captura.descripcion,
      antes: [
        { nombre: E.escoba.captura.antes[0].nombre, cartas: ['oros-11'] },
        { nombre: E.escoba.captura.antes[1].nombre, cartas: ['copas-6', 'espadas-3', 'bastos-2'] },
      ],
      despues: [
        { nombre: E.escoba.captura.despues[0].nombre, cartas: ['espadas-3', 'bastos-2'] },
        { nombre: E.escoba.captura.despues[1].nombre, cartas: ['oros-11', 'copas-6'] },
      ],
      resaltadas: ['oros-11', 'copas-6'],
      explicacion: E.escoba.captura.explicacion,
    },
    escoba: {
      tipo: 'antesDespues',
      descripcion: E.escoba.escoba.descripcion,
      antes: [
        { nombre: E.escoba.escoba.antes[0].nombre, cartas: ['copas-7'] },
        { nombre: E.escoba.escoba.antes[1].nombre, cartas: ['oros-5', 'bastos-3'] },
      ],
      despues: [
        { nombre: E.escoba.escoba.despues[0].nombre, cartas: [] },
        { nombre: E.escoba.escoba.despues[1].nombre, cartas: ['copas-7', 'oros-5', 'bastos-3'] },
      ],
      resaltadas: ['copas-7', 'oros-5', 'bastos-3'],
      explicacion: E.escoba.escoba.explicacion,
    },
    premios: {
      tipo: 'tabla',
      descripcion: E.escoba.premios.descripcion,
      titulo: E.escoba.premios.titulo,
      filas: [
        [E.escoba.premios.filas[0][0], E.escoba.premios.filas[0][1]],
        [E.escoba.premios.filas[1][0], E.escoba.premios.filas[1][1]],
        [E.escoba.premios.filas[2][0], E.escoba.premios.filas[2][1]],
        [E.escoba.premios.filas[3][0], E.escoba.premios.filas[3][1]],
      ],
    },
  },

  scopa: {
    captura: {
      tipo: 'antesDespues',
      descripcion: E.scopa.captura.descripcion,
      antes: [
        { nombre: E.scopa.captura.antes[0].nombre, cartas: ['oros-7'] },
        { nombre: E.scopa.captura.antes[1].nombre, cartas: ['copas-7', 'espadas-3', 'bastos-4'] },
      ],
      despues: [
        { nombre: E.scopa.captura.despues[0].nombre, cartas: ['espadas-3', 'bastos-4'] },
        { nombre: E.scopa.captura.despues[1].nombre, cartas: ['oros-7', 'copas-7'] },
      ],
      resaltadas: ['oros-7', 'copas-7'],
      explicacion: E.scopa.captura.explicacion,
    },
  },

  cirulla: {
    quince: {
      tipo: 'antesDespues',
      descripcion: E.cirulla.quince.descripcion,
      antes: [
        { nombre: E.cirulla.quince.antes[0].nombre, cartas: ['espadas-11'] },
        { nombre: E.cirulla.quince.antes[1].nombre, cartas: ['copas-6', 'bastos-5', 'oros-12'] },
      ],
      despues: [
        { nombre: E.cirulla.quince.despues[0].nombre, cartas: ['bastos-5', 'oros-12'] },
        { nombre: E.cirulla.quince.despues[1].nombre, cartas: ['espadas-11', 'copas-6'] },
      ],
      resaltadas: ['espadas-11', 'copas-6'],
      explicacion: E.cirulla.quince.explicacion,
    },
    as: {
      tipo: 'antesDespues',
      descripcion: E.cirulla.as.descripcion,
      antes: [
        { nombre: E.cirulla.as.antes[0].nombre, cartas: ['bastos-1'] },
        { nombre: E.cirulla.as.antes[1].nombre, cartas: ['oros-12', 'copas-5', 'espadas-2'] },
      ],
      despues: [
        { nombre: E.cirulla.as.despues[0].nombre, cartas: [] },
        {
          nombre: E.cirulla.as.despues[1].nombre,
          cartas: ['bastos-1', 'oros-12', 'copas-5', 'espadas-2'],
        },
      ],
      resaltadas: ['bastos-1', 'oros-12', 'copas-5', 'espadas-2'],
      explicacion: E.cirulla.as.explicacion,
    },
    acuses: {
      tipo: 'tabla',
      descripcion: E.cirulla.acuses.descripcion,
      titulo: E.cirulla.acuses.titulo,
      filas: [
        [E.cirulla.acuses.filas[0][0], E.cirulla.acuses.filas[0][1]],
        [E.cirulla.acuses.filas[1][0], E.cirulla.acuses.filas[1][1]],
        [E.cirulla.acuses.filas[2][0], E.cirulla.acuses.filas[2][1]],
        [E.cirulla.acuses.filas[3][0], E.cirulla.acuses.filas[3][1]],
        [E.cirulla.acuses.filas[4][0], E.cirulla.acuses.filas[4][1]],
      ],
    },
    pequena: {
      tipo: 'tabla',
      descripcion: E.cirulla.pequena.descripcion,
      titulo: E.cirulla.pequena.titulo,
      filas: [
        [E.cirulla.pequena.filas[0][0], E.cirulla.pequena.filas[0][1]],
        [E.cirulla.pequena.filas[1][0], E.cirulla.pequena.filas[1][1]],
        [E.cirulla.pequena.filas[2][0], E.cirulla.pequena.filas[2][1]],
        [E.cirulla.pequena.filas[3][0], E.cirulla.pequena.filas[3][1]],
      ],
    },
  },

  casino: {
    captura: {
      tipo: 'antesDespues',
      descripcion: E.casino.captura.descripcion,
      antes: [
        { nombre: E.casino.captura.antes[0].nombre, cartas: ['treboles-8'] },
        {
          nombre: E.casino.captura.antes[1].nombre,
          cartas: ['corazones-5', 'picas-3', 'diamantes-12'],
        },
      ],
      despues: [
        { nombre: E.casino.captura.despues[0].nombre, cartas: ['diamantes-12'] },
        {
          nombre: E.casino.captura.despues[1].nombre,
          cartas: ['treboles-8', 'corazones-5', 'picas-3'],
        },
      ],
      resaltadas: ['treboles-8', 'corazones-5', 'picas-3'],
      explicacion: E.casino.captura.explicacion,
    },
  },

  cuarenta: {
    captura: {
      tipo: 'antesDespues',
      descripcion: E.cuarenta.captura.descripcion,
      antes: [
        { nombre: E.cuarenta.captura.antes[0].nombre, cartas: ['picas-5'] },
        {
          nombre: E.cuarenta.captura.antes[1].nombre,
          cartas: ['corazones-5', 'diamantes-6', 'treboles-7', 'picas-11'],
        },
      ],
      despues: [
        { nombre: E.cuarenta.captura.despues[0].nombre, cartas: [] },
        {
          nombre: E.cuarenta.captura.despues[1].nombre,
          cartas: ['picas-5', 'corazones-5', 'diamantes-6', 'treboles-7', 'picas-11'],
        },
      ],
      resaltadas: ['corazones-5', 'diamantes-6', 'treboles-7', 'picas-11'],
      explicacion: E.cuarenta.captura.explicacion,
    },
  },

  pishti: {
    pishti: {
      tipo: 'antesDespues',
      descripcion: E.pishti.pishti.descripcion,
      antes: [
        { nombre: E.pishti.pishti.antes[0].nombre, cartas: ['picas-7'] },
        { nombre: E.pishti.pishti.antes[1].nombre, cartas: ['corazones-7'] },
      ],
      despues: [
        { nombre: E.pishti.pishti.despues[0].nombre, cartas: [] },
        { nombre: E.pishti.pishti.despues[1].nombre, cartas: ['picas-7', 'corazones-7'] },
      ],
      resaltadas: ['picas-7', 'corazones-7'],
      explicacion: E.pishti.pishti.explicacion,
    },
  },

  casitaRobada: {
    captura: {
      tipo: 'antesDespues',
      descripcion: E.casitaRobada.captura.descripcion,
      antes: [
        { nombre: E.casitaRobada.captura.antes[0].nombre, cartas: ['espadas-5'] },
        {
          nombre: E.casitaRobada.captura.antes[1].nombre,
          cartas: ['oros-5', 'copas-5', 'bastos-7'],
        },
      ],
      despues: [
        { nombre: E.casitaRobada.captura.despues[0].nombre, cartas: ['bastos-7'] },
        {
          nombre: E.casitaRobada.captura.despues[1].nombre,
          cartas: ['oros-5', 'copas-5', 'espadas-5'],
        },
      ],
      resaltadas: ['oros-5', 'copas-5', 'espadas-5'],
      explicacion: E.casitaRobada.captura.explicacion,
    },
    robo: {
      tipo: 'antesDespues',
      descripcion: E.casitaRobada.robo.descripcion,
      antes: [
        { nombre: E.casitaRobada.robo.antes[0].nombre, cartas: ['oros-12'] },
        {
          nombre: E.casitaRobada.robo.antes[1].nombre,
          cartas: ['bastos-3', 'espadas-3', 'copas-12'],
        },
        { nombre: E.casitaRobada.robo.antes[2].nombre, cartas: ['oros-6'] },
      ],
      despues: [
        { nombre: E.casitaRobada.robo.despues[0].nombre, cartas: [] },
        {
          nombre: E.casitaRobada.robo.despues[1].nombre,
          cartas: ['oros-6', 'bastos-3', 'espadas-3', 'copas-12', 'oros-12'],
        },
      ],
      resaltadas: ['bastos-3', 'espadas-3', 'copas-12', 'oros-12'],
      explicacion: E.casitaRobada.robo.explicacion,
    },
  },

  pesca: {
    pedir: {
      tipo: 'antesDespues',
      descripcion: E.pesca.pedir.descripcion,
      antes: [
        { nombre: E.pesca.pedir.antes[0].nombre, cartas: ['corazones-8', 'picas-8', 'treboles-3'] },
        {
          nombre: E.pesca.pedir.antes[1].nombre,
          cartas: ['diamantes-8', 'treboles-8', 'corazones-2'],
        },
      ],
      despues: [
        { nombre: E.pesca.pedir.despues[0].nombre, cartas: ['treboles-3'] },
        { nombre: E.pesca.pedir.despues[1].nombre, cartas: ['corazones-2'] },
        {
          nombre: E.pesca.pedir.despues[2].nombre,
          cartas: ['corazones-8', 'picas-8', 'diamantes-8', 'treboles-8'],
        },
      ],
      resaltadas: ['diamantes-8', 'treboles-8'],
      explicacion: E.pesca.pedir.explicacion,
    },
  },
};
