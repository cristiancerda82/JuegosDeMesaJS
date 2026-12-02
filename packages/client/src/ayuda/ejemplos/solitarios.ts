import type { IdJuego } from '../../sesion/juegos';
import type { EjemplosJuego } from '../tipos';
import { T } from '../../textos';

const E = T.ayuda.ejemplos;

/** Ejemplos de las guías de los solitarios. */
export const SOLITARIOS: Partial<Record<IdJuego, EjemplosJuego>> = {
  klondike: {
    escalera: {
      tipo: 'antesDespues',
      descripcion: E.klondike.escalera.descripcion,
      antes: [
        {
          nombre: E.klondike.escalera.antes[0].nombre,
          cartas: ['corazones-13', 'picas-12', 'diamantes-11'],
          forma: 'columna',
        },
        {
          nombre: E.klondike.escalera.antes[1].nombre,
          cartas: [null, 'treboles-10'],
          forma: 'columna',
        },
      ],
      despues: [
        {
          nombre: E.klondike.escalera.despues[0].nombre,
          cartas: ['corazones-13', 'picas-12', 'diamantes-11', 'treboles-10'],
          forma: 'columna',
        },
        {
          nombre: E.klondike.escalera.despues[1].nombre,
          cartas: ['corazones-4'],
          forma: 'columna',
        },
      ],
      resaltadas: ['treboles-10'],
      explicacion: E.klondike.escalera.explicacion,
    },
  },

  freecell: {
    escalera: {
      tipo: 'antesDespues',
      descripcion: E.freecell.escalera.descripcion,
      antes: [
        {
          nombre: E.freecell.escalera.antes[0].nombre,
          cartas: ['treboles-4', 'corazones-10'],
          forma: 'columna',
        },
        {
          nombre: E.freecell.escalera.antes[1].nombre,
          cartas: ['diamantes-12', 'picas-9'],
          forma: 'columna',
        },
      ],
      despues: [
        {
          nombre: E.freecell.escalera.despues[0].nombre,
          cartas: ['treboles-4', 'corazones-10', 'picas-9'],
          forma: 'columna',
        },
        {
          nombre: E.freecell.escalera.despues[1].nombre,
          cartas: ['diamantes-12'],
          forma: 'columna',
        },
      ],
      resaltadas: ['picas-9'],
      explicacion: E.freecell.escalera.explicacion,
    },
  },

  spider: {
    escaleraSpider: {
      tipo: 'antesDespues',
      descripcion: E.spider.escaleraSpider.descripcion,
      antes: [
        {
          nombre: E.spider.escaleraSpider.antes[0].nombre,
          cartas: [null, 'corazones-9'],
          forma: 'columna',
        },
        {
          nombre: E.spider.escaleraSpider.antes[1].nombre,
          cartas: [null, 'picas-8', 'picas-7', 'picas-6'],
          forma: 'columna',
        },
      ],
      despues: [
        {
          nombre: E.spider.escaleraSpider.despues[0].nombre,
          cartas: [null, 'corazones-9', 'picas-8', 'picas-7', 'picas-6'],
          forma: 'columna',
        },
        {
          nombre: E.spider.escaleraSpider.despues[1].nombre,
          cartas: ['diamantes-3'],
          forma: 'columna',
        },
      ],
      resaltadas: ['picas-8', 'picas-7', 'picas-6'],
      explicacion: E.spider.escaleraSpider.explicacion,
    },
  },

  belleLucie: {
    mover: {
      tipo: 'antesDespues',
      descripcion: E.belleLucie.mover.descripcion,
      antes: [
        {
          nombre: E.belleLucie.mover.antes[0].nombre,
          cartas: ['diamantes-2', 'treboles-13', 'picas-7'],
        },
        {
          nombre: E.belleLucie.mover.antes[1].nombre,
          cartas: ['corazones-12', 'treboles-4', 'picas-6'],
        },
      ],
      despues: [
        {
          nombre: E.belleLucie.mover.despues[0].nombre,
          cartas: ['diamantes-2', 'treboles-13', 'picas-7', 'picas-6'],
        },
        { nombre: E.belleLucie.mover.despues[1].nombre, cartas: ['corazones-12', 'treboles-4'] },
      ],
      resaltadas: ['picas-6'],
      explicacion: E.belleLucie.mover.explicacion,
    },
  },

  scorpion: {
    mover: {
      tipo: 'antesDespues',
      descripcion: E.scorpion.mover.descripcion,
      antes: [
        {
          nombre: E.scorpion.mover.antes[0].nombre,
          cartas: ['diamantes-9', 'picas-7'],
          forma: 'columna',
        },
        {
          nombre: E.scorpion.mover.antes[1].nombre,
          cartas: ['corazones-3', 'picas-6', 'corazones-11', 'treboles-2'],
          forma: 'columna',
        },
      ],
      despues: [
        {
          nombre: E.scorpion.mover.despues[0].nombre,
          cartas: ['diamantes-9', 'picas-7', 'picas-6', 'corazones-11', 'treboles-2'],
          forma: 'columna',
        },
        { nombre: E.scorpion.mover.despues[1].nombre, cartas: ['corazones-3'], forma: 'columna' },
      ],
      resaltadas: ['picas-6', 'corazones-11', 'treboles-2'],
      explicacion: E.scorpion.mover.explicacion,
    },
  },

  cuarentaLadrones: {
    mover: {
      tipo: 'antesDespues',
      descripcion: E.cuarentaLadrones.mover.descripcion,
      antes: [
        {
          nombre: E.cuarentaLadrones.mover.antes[0].nombre,
          cartas: ['corazones-12', 'picas-8'],
          forma: 'columna',
        },
        {
          nombre: E.cuarentaLadrones.mover.antes[1].nombre,
          cartas: ['diamantes-5', 'picas-7'],
          forma: 'columna',
        },
      ],
      despues: [
        {
          nombre: E.cuarentaLadrones.mover.despues[0].nombre,
          cartas: ['corazones-12', 'picas-8', 'picas-7'],
          forma: 'columna',
        },
        {
          nombre: E.cuarentaLadrones.mover.despues[1].nombre,
          cartas: ['diamantes-5'],
          forma: 'columna',
        },
      ],
      resaltadas: ['picas-7'],
      explicacion: E.cuarentaLadrones.mover.explicacion,
    },
  },

  canfield: {
    fundacion: {
      tipo: 'cartas',
      descripcion: E.canfield.fundacion.descripcion,
      cartas: [
        { id: 'diamantes-7', etiqueta: E.canfield.fundacion.cartas[0].etiqueta },
        { id: 'diamantes-8' },
        { id: 'diamantes-12' },
        { id: 'diamantes-13' },
        { id: 'diamantes-1' },
        { id: 'diamantes-2' },
      ],
      nota: E.canfield.fundacion.nota,
    },
    vuelta: {
      tipo: 'antesDespues',
      descripcion: E.canfield.vuelta.descripcion,
      antes: [
        {
          nombre: E.canfield.vuelta.antes[0].nombre,
          cartas: ['treboles-2', 'corazones-1'],
          forma: 'columna',
        },
        { nombre: E.canfield.vuelta.antes[1].nombre, cartas: ['picas-13'] },
      ],
      despues: [
        {
          nombre: E.canfield.vuelta.despues[0].nombre,
          cartas: ['treboles-2', 'corazones-1', 'picas-13'],
          forma: 'columna',
        },
        { nombre: E.canfield.vuelta.despues[1].nombre, cartas: [] },
      ],
      resaltadas: ['picas-13'],
      explicacion: E.canfield.vuelta.explicacion,
    },
  },

  yukon: {
    mover: {
      tipo: 'antesDespues',
      descripcion: E.yukon.mover.descripcion,
      antes: [
        { nombre: E.yukon.mover.antes[0].nombre, cartas: [null, 'corazones-10'], forma: 'columna' },
        {
          nombre: E.yukon.mover.antes[1].nombre,
          cartas: [null, 'treboles-9', 'diamantes-4', 'picas-12'],
          forma: 'columna',
        },
      ],
      despues: [
        {
          nombre: E.yukon.mover.despues[0].nombre,
          cartas: [null, 'corazones-10', 'treboles-9', 'diamantes-4', 'picas-12'],
          forma: 'columna',
        },
        { nombre: E.yukon.mover.despues[1].nombre, cartas: ['corazones-6'], forma: 'columna' },
      ],
      resaltadas: ['treboles-9', 'diamantes-4', 'picas-12'],
      explicacion: E.yukon.mover.explicacion,
    },
  },

  tripeaks: {
    racha: {
      tipo: 'cartas',
      descripcion: E.tripeaks.racha.descripcion,
      cartas: [
        { id: 'picas-8', etiqueta: E.tripeaks.racha.cartas[0].etiqueta },
        { id: 'diamantes-9', etiqueta: E.tripeaks.racha.cartas[1].etiqueta },
        { id: 'treboles-10', etiqueta: E.tripeaks.racha.cartas[2].etiqueta },
        { id: 'corazones-9', etiqueta: E.tripeaks.racha.cartas[3].etiqueta },
      ],
      resultado: E.tripeaks.racha.resultado,
      nota: E.tripeaks.racha.nota,
    },
  },

  golf: {
    mover: {
      tipo: 'antesDespues',
      descripcion: E.golf.mover.descripcion,
      antes: [
        {
          nombre: E.golf.mover.antes[0].nombre,
          cartas: ['picas-12', 'diamantes-2', 'corazones-6'],
          forma: 'columna',
        },
        { nombre: E.golf.mover.antes[1].nombre, cartas: ['treboles-7'] },
      ],
      despues: [
        {
          nombre: E.golf.mover.despues[0].nombre,
          cartas: ['picas-12', 'diamantes-2'],
          forma: 'columna',
        },
        { nombre: E.golf.mover.despues[1].nombre, cartas: ['treboles-7', 'corazones-6'] },
      ],
      resaltadas: ['corazones-6'],
      explicacion: E.golf.mover.explicacion,
    },
  },

  piramide: {
    parejas: {
      tipo: 'jugadas',
      descripcion: E.piramide.parejas.descripcion,
      filas: [
        { nombre: E.piramide.parejas.filas[0].nombre, cartas: ['treboles-8', 'diamantes-5'] },
        { nombre: E.piramide.parejas.filas[1].nombre, cartas: ['corazones-12', 'picas-1'] },
        { nombre: E.piramide.parejas.filas[2].nombre, cartas: ['treboles-13'] },
      ],
    },
  },
};
