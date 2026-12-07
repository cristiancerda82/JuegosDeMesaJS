import { CONTRATOS, puntosCartaContinental, type CartaRemigio } from '@juegos/engine';
import type { IdJuego } from '../../sesion/juegos';
import type { EjemplosJuego } from '../tipos';
import { valores } from './bazas-puntos';
import { T } from '../../textos';

const E = T.ayuda.ejemplos;

/** Ejemplos de las guías de los juegos de combinaciones. */
/** Las cartas del ejemplo de los puntos del Continental: comodín, As, figura y un 7. */
export const CARTAS_PUNTOS_CONTINENTAL: readonly CartaRemigio[] = [
  'comodin-1#0',
  'picas-1#0',
  'corazones-12#0',
  'treboles-7#0',
];

export const COMBINACIONES: Partial<Record<IdJuego, EjemplosJuego>> = {
  continental: {
    contratos: {
      tipo: 'tabla',
      descripcion: E.continental.contratos.descripcion,
      titulo: E.continental.contratos.titulo,
      filas: CONTRATOS.continental.map((m, i) => [
        `${i + 1}. ${T.continental.contrato(m.contrato.join(''))}`,
        E.continental.contratos.cartas(m.cartas),
      ]),
    },
    puntos: {
      tipo: 'tabla',
      descripcion: E.continental.puntos.descripcion,
      titulo: E.continental.puntos.titulo,
      filas: CARTAS_PUNTOS_CONTINENTAL.map((c, i) => [
        E.continental.puntos.etiquetas[i]!,
        T.ayuda.puntos(puntosCartaContinental(c, 'continental')),
      ]),
    },
  },
  chinchon: {
    combinaciones: {
      tipo: 'jugadas',
      descripcion: E.chinchon.combinaciones.descripcion,
      filas: [
        {
          nombre: E.chinchon.combinaciones.filas[0].nombre,
          cartas: ['copas-6', 'copas-7', 'copas-10', 'copas-11'],
        },
        {
          nombre: E.chinchon.combinaciones.filas[1].nombre,
          cartas: ['oros-4', 'bastos-4', 'comodin-1'],
        },
        {
          nombre: E.chinchon.combinaciones.filas[2].nombre,
          cartas: ['oros-12', 'copas-12', 'espadas-12', 'bastos-12'],
        },
      ],
      nota: E.chinchon.combinaciones.nota,
    },
    cerrar: {
      tipo: 'jugadas',
      descripcion: E.chinchon.cerrar.descripcion,
      filas: [
        { nombre: E.chinchon.cerrar.filas[0].nombre, cartas: ['oros-3', 'oros-4', 'oros-5'] },
        { nombre: E.chinchon.cerrar.filas[1].nombre, cartas: ['copas-7', 'espadas-7', 'bastos-7'] },
        { nombre: E.chinchon.cerrar.filas[2].nombre, cartas: ['bastos-2'] },
      ],
      nota: E.chinchon.cerrar.nota,
    },
    puntos: valores(E.chinchon.puntos.descripcion, [
      ['oros-1', 1],
      ['oros-6', 6],
      ['oros-11', 10],
      ['comodin-1', 25],
    ]),
    colocar: {
      tipo: 'antesDespues',
      descripcion: E.chinchon.colocar.descripcion,
      antes: [
        { nombre: E.chinchon.colocar.antes[0].nombre, cartas: ['copas-4', 'copas-5', 'copas-6'] },
        { nombre: E.chinchon.colocar.antes[1].nombre, cartas: ['copas-7', 'bastos-2'] },
      ],
      despues: [
        {
          nombre: E.chinchon.colocar.despues[0].nombre,
          cartas: ['copas-4', 'copas-5', 'copas-6', 'copas-7'],
        },
        { nombre: E.chinchon.colocar.despues[1].nombre, cartas: ['bastos-2'] },
      ],
      resaltadas: ['copas-7'],
      explicacion: E.chinchon.colocar.explicacion,
    },
  },

  remigio: {
    combinaciones: {
      tipo: 'jugadas',
      descripcion: E.remigio.combinaciones.descripcion,
      filas: [
        {
          nombre: E.remigio.combinaciones.filas[0].nombre,
          cartas: ['copas-7', 'copas-10', 'copas-11'],
        },
        {
          nombre: E.remigio.combinaciones.filas[1].nombre,
          cartas: ['oros-5', 'espadas-5', 'comodin-1'],
        },
        {
          nombre: E.remigio.combinaciones.filas[2].nombre,
          cartas: ['oros-4', 'oros-4', 'copas-4'],
        },
      ],
      nota: E.remigio.combinaciones.nota,
    },
  },

  ginRummy: {
    combinaciones: {
      tipo: 'jugadas',
      descripcion: E.ginRummy.combinaciones.descripcion,
      filas: [
        {
          nombre: E.ginRummy.combinaciones.filas[0].nombre,
          cartas: ['picas-7', 'corazones-7', 'treboles-7'],
        },
        {
          nombre: E.ginRummy.combinaciones.filas[1].nombre,
          cartas: ['corazones-1', 'corazones-2', 'corazones-3'],
        },
        {
          nombre: E.ginRummy.combinaciones.filas[2].nombre,
          cartas: ['picas-12', 'picas-13', 'picas-1'],
        },
      ],
    },
    cerrar: {
      tipo: 'jugadas',
      descripcion: E.ginRummy.cerrar.descripcion,
      filas: [
        {
          nombre: E.ginRummy.cerrar.filas[0].nombre,
          cartas: ['diamantes-4', 'diamantes-5', 'diamantes-6', 'diamantes-7', 'diamantes-8'],
        },
        {
          nombre: E.ginRummy.cerrar.filas[1].nombre,
          cartas: ['picas-9', 'corazones-9', 'treboles-9'],
        },
        { nombre: E.ginRummy.cerrar.filas[2].nombre, cartas: ['picas-2', 'treboles-3'] },
      ],
      nota: E.ginRummy.cerrar.nota,
    },
  },

  rummy500: {
    combinaciones: {
      tipo: 'jugadas',
      descripcion: E.rummy500.combinaciones.descripcion,
      filas: [
        {
          nombre: E.rummy500.combinaciones.filas[0].nombre,
          cartas: ['corazones-12', 'corazones-13', 'corazones-1'],
        },
        {
          nombre: E.rummy500.combinaciones.filas[1].nombre,
          cartas: ['picas-1', 'picas-2', 'picas-3'],
        },
        {
          nombre: E.rummy500.combinaciones.filas[2].nombre,
          cartas: ['diamantes-13', 'diamantes-1', 'diamantes-2'],
        },
      ],
    },
    descarte: {
      tipo: 'antesDespues',
      descripcion: E.rummy500.descarte.descripcion,
      antes: [
        {
          nombre: E.rummy500.descarte.antes[0].nombre,
          cartas: ['treboles-5', 'corazones-9', 'picas-2'],
        },
        {
          nombre: E.rummy500.descarte.antes[1].nombre,
          cartas: ['treboles-6', 'treboles-7', 'diamantes-12'],
        },
      ],
      despues: [
        { nombre: E.rummy500.descarte.despues[0].nombre, cartas: [] },
        {
          nombre: E.rummy500.descarte.despues[1].nombre,
          cartas: ['treboles-5', 'treboles-6', 'treboles-7'],
        },
        {
          nombre: E.rummy500.descarte.despues[2].nombre,
          cartas: ['diamantes-12', 'corazones-9', 'picas-2'],
        },
      ],
      resaltadas: ['treboles-5', 'corazones-9', 'picas-2'],
      explicacion: E.rummy500.descarte.explicacion,
    },
  },

  canasta: {
    combinaciones: {
      tipo: 'jugadas',
      descripcion: E.canasta.combinaciones.descripcion,
      filas: [
        {
          nombre: E.canasta.combinaciones.filas[0].nombre,
          cartas: [
            'diamantes-7',
            'corazones-7',
            'picas-7',
            'treboles-7',
            'diamantes-7',
            'corazones-7',
            'picas-7',
          ],
        },
        {
          nombre: E.canasta.combinaciones.filas[1].nombre,
          cartas: [
            'picas-13',
            'corazones-13',
            'diamantes-13',
            'treboles-13',
            'picas-13',
            'comodin-1',
            'corazones-2',
          ],
        },
        {
          nombre: E.canasta.combinaciones.filas[2].nombre,
          cartas: ['picas-9', 'corazones-9', 'treboles-2'],
        },
        {
          nombre: E.canasta.combinaciones.filas[3].nombre,
          cartas: ['treboles-5', 'comodin-2', 'picas-2'],
        },
      ],
    },
    pozo: {
      tipo: 'antesDespues',
      descripcion: E.canasta.pozo.descripcion,
      antes: [
        {
          nombre: E.canasta.pozo.antes[0].nombre,
          cartas: ['picas-4', 'diamantes-9', 'corazones-6', 'treboles-8'],
        },
        {
          nombre: E.canasta.pozo.antes[1].nombre,
          cartas: ['picas-8', 'diamantes-8', 'corazones-5'],
        },
      ],
      despues: [
        { nombre: E.canasta.pozo.despues[0].nombre, cartas: [] },
        {
          nombre: E.canasta.pozo.despues[1].nombre,
          cartas: ['treboles-8', 'picas-8', 'diamantes-8'],
        },
        {
          nombre: E.canasta.pozo.despues[2].nombre,
          cartas: ['corazones-5', 'picas-4', 'diamantes-9', 'corazones-6'],
        },
      ],
      resaltadas: ['treboles-8', 'picas-4', 'diamantes-9', 'corazones-6'],
      explicacion: E.canasta.pozo.explicacion,
    },
  },

  handAndFoot: {
    libros: {
      tipo: 'jugadas',
      descripcion: E.handAndFoot.libros.descripcion,
      filas: [
        {
          nombre: E.handAndFoot.libros.filas[0].nombre,
          cartas: [
            'picas-9',
            'corazones-9',
            'diamantes-9',
            'treboles-9',
            'picas-9',
            'corazones-9',
            'diamantes-9',
          ],
        },
        {
          nombre: E.handAndFoot.libros.filas[1].nombre,
          cartas: [
            'picas-12',
            'corazones-12',
            'diamantes-12',
            'treboles-12',
            'picas-12',
            'picas-2',
            'comodin-1',
          ],
        },
        {
          nombre: E.handAndFoot.libros.filas[2].nombre,
          cartas: [
            'comodin-1',
            'comodin-2',
            'picas-2',
            'corazones-2',
            'diamantes-2',
            'treboles-2',
            'comodin-2',
          ],
        },
        {
          nombre: E.handAndFoot.libros.filas[3].nombre,
          cartas: [
            'picas-11',
            'corazones-11',
            'diamantes-11',
            'comodin-1',
            'comodin-2',
            'picas-2',
            'corazones-2',
          ],
        },
      ],
    },
    descarte: {
      tipo: 'antesDespues',
      descripcion: E.handAndFoot.descarte.descripcion,
      antes: [
        {
          nombre: E.handAndFoot.descarte.antes[0].nombre,
          cartas: [
            'treboles-4',
            'picas-6',
            'diamantes-13',
            'corazones-5',
            'treboles-1',
            'picas-8',
            'diamantes-4',
            'corazones-10',
          ],
        },
        {
          nombre: E.handAndFoot.descarte.antes[1].nombre,
          cartas: ['picas-10', 'diamantes-10', 'treboles-7'],
        },
      ],
      despues: [
        { nombre: E.handAndFoot.descarte.despues[0].nombre, cartas: ['treboles-4'] },
        {
          nombre: E.handAndFoot.descarte.despues[1].nombre,
          cartas: ['corazones-10', 'picas-10', 'diamantes-10'],
        },
        {
          nombre: E.handAndFoot.descarte.despues[2].nombre,
          cartas: [
            'treboles-7',
            'picas-6',
            'diamantes-13',
            'corazones-5',
            'treboles-1',
            'picas-8',
            'diamantes-4',
          ],
        },
      ],
      resaltadas: [
        'corazones-10',
        'picas-6',
        'diamantes-13',
        'corazones-5',
        'treboles-1',
        'picas-8',
        'diamantes-4',
      ],
      explicacion: E.handAndFoot.descarte.explicacion,
    },
  },

  conquian: {
    combinaciones: {
      tipo: 'jugadas',
      descripcion: E.conquian.combinaciones.descripcion,
      filas: [
        {
          nombre: E.conquian.combinaciones.filas[0].nombre,
          cartas: ['oros-6', 'oros-7', 'oros-10'],
        },
        {
          nombre: E.conquian.combinaciones.filas[1].nombre,
          cartas: ['copas-12', 'espadas-12', 'bastos-12'],
        },
        {
          nombre: E.conquian.combinaciones.filas[2].nombre,
          cartas: ['bastos-11', 'bastos-12', 'bastos-1'],
        },
      ],
    },
    descubierta: {
      tipo: 'antesDespues',
      descripcion: E.conquian.descubierta.descripcion,
      antes: [
        { nombre: E.conquian.descubierta.antes[0].nombre, cartas: ['copas-5'] },
        {
          nombre: E.conquian.descubierta.antes[1].nombre,
          cartas: ['copas-3', 'copas-4', 'oros-11'],
        },
      ],
      despues: [
        { nombre: E.conquian.descubierta.despues[0].nombre, cartas: [] },
        {
          nombre: E.conquian.descubierta.despues[1].nombre,
          cartas: ['copas-3', 'copas-4', 'copas-5'],
        },
        { nombre: E.conquian.descubierta.despues[2].nombre, cartas: ['oros-11'] },
      ],
      resaltadas: ['copas-5'],
      explicacion: E.conquian.descubierta.explicacion,
    },
  },

  pinacle: {
    valores: valores(E.pinacle.valores.descripcion, [
      ['comodin-1', 30],
      ['picas-2', 20],
      ['picas-1', 15],
      ['picas-13', 10],
      ['picas-8', 10],
      ['picas-5', 5],
    ]),
    combinaciones: {
      tipo: 'jugadas',
      descripcion: E.pinacle.combinaciones.descripcion,
      filas: [
        {
          nombre: E.pinacle.combinaciones.filas[0].nombre,
          cartas: ['corazones-9', 'picas-9', 'treboles-9'],
        },
        {
          nombre: E.pinacle.combinaciones.filas[1].nombre,
          cartas: ['diamantes-5', 'picas-2', 'diamantes-7'],
        },
        {
          nombre: E.pinacle.combinaciones.filas[2].nombre,
          cartas: ['picas-10', 'comodin-1', 'corazones-2'],
        },
      ],
      nota: E.pinacle.combinaciones.nota,
    },
  },

  escaleraCuarenta: {
    escaleras: {
      tipo: 'jugadas',
      descripcion: E.escaleraCuarenta.escaleras.descripcion,
      filas: [
        {
          nombre: E.escaleraCuarenta.escaleras.filas[0].nombre,
          cartas: ['corazones-12', 'corazones-13', 'corazones-1'],
        },
        {
          nombre: E.escaleraCuarenta.escaleras.filas[1].nombre,
          cartas: ['picas-1', 'picas-2', 'picas-3'],
        },
        {
          nombre: E.escaleraCuarenta.escaleras.filas[2].nombre,
          cartas: ['treboles-7', 'comodin-1', 'treboles-9'],
        },
        {
          nombre: E.escaleraCuarenta.escaleras.filas[3].nombre,
          cartas: ['diamantes-13', 'diamantes-1', 'diamantes-2'],
        },
      ],
      nota: E.escaleraCuarenta.escaleras.nota,
    },
    tirar: {
      tipo: 'jugadas',
      descripcion: E.escaleraCuarenta.tirar.descripcion,
      filas: [
        {
          nombre: E.escaleraCuarenta.tirar.filas[0].nombre,
          cartas: ['picas-5', 'corazones-5', 'diamantes-5'],
        },
        {
          nombre: E.escaleraCuarenta.tirar.filas[1].nombre,
          cartas: ['picas-11', 'corazones-11', 'diamantes-11'],
        },
      ],
      nota: E.escaleraCuarenta.tirar.nota,
    },
    puntos: valores(E.escaleraCuarenta.puntos.descripcion, [
      ['picas-1', 11],
      ['picas-13', 10],
      ['picas-7', 7],
      ['comodin-1', 25],
    ]),
  },

  cribbage: {
    jugar: {
      tipo: 'cartas',
      descripcion: E.cribbage.jugar.descripcion,
      cartas: [
        { id: 'corazones-4', etiqueta: E.cribbage.jugar.cartas[0].etiqueta },
        { id: 'picas-6', etiqueta: E.cribbage.jugar.cartas[1].etiqueta },
        { id: 'diamantes-5', etiqueta: E.cribbage.jugar.cartas[2].etiqueta },
      ],
      resultado: E.cribbage.jugar.resultado,
      nota: E.cribbage.jugar.nota,
    },
    recuento: {
      tipo: 'cartas',
      descripcion: E.cribbage.recuento.descripcion,
      cartas: [
        { id: 'picas-5' },
        { id: 'corazones-5' },
        { id: 'diamantes-10' },
        { id: 'treboles-11' },
        { id: 'treboles-4', etiqueta: E.cribbage.recuento.cartas[4].etiqueta },
      ],
      resultado: E.cribbage.recuento.resultado,
      nota: E.cribbage.recuento.nota,
    },
  },
};
