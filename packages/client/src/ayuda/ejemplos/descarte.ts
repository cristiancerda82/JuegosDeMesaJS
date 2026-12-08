import {
  poderTamalou,
  puntuarRondaTamalou,
  REGLAS_SENCILLAS_ELEUSIS,
  reglasPosiblesEleusis,
  type IdCarta,
  type PosicionEleusis,
} from '@juegos/engine';
import type { IdJuego } from '../../sesion/juegos';
import type { EjemplosJuego } from '../tipos';
import { baza, CUATRO, valores } from './bazas-puntos';
import { T } from '../../textos';

const E = T.ayuda.ejemplos;

/** Ejemplos de las guías de los juegos de descarte. */
/** Las cartas del ejemplo de los poderes del Tamalou: una de cada poder y la K, sin poder. */
export const CARTAS_PODERES_TAMALOU: readonly IdCarta[] = [
  'picas-7',
  'corazones-9',
  'treboles-11',
  'diamantes-13',
];
/** Las sumas del ejemplo de la puntuación del Tamalou: canta el primero y otro tiene menos. */
export const SUMAS_TAMALOU: readonly number[] = [8, 5, 8, 15];

/** El ejemplo del Eleusis: la anterior, una correcta y una rechazada con «Alternar rojo y negro». */
export const CARTAS_ELEUSIS: readonly IdCarta[] = ['picas-4', 'corazones-7', 'treboles-9'];
/** La fila del ejemplo de deducir: el 9 de tréboles se rechazó tras el 4 de picas. */
export const FILA_ELEUSIS: readonly PosicionEleusis[] = [
  { carta: 'picas-4', rechazadas: ['treboles-9'] },
  { carta: 'corazones-7', rechazadas: [] },
];

export const DESCARTE: Partial<Record<IdJuego, EjemplosJuego>> = {
  eleusis: {
    jugar: {
      tipo: 'cartas',
      descripcion: E.eleusis.jugar.descripcion,
      cartas: CARTAS_ELEUSIS.map((id, i) => ({ id, etiqueta: E.eleusis.jugar.etiquetas[i]! })),
    },
    deducir: {
      tipo: 'tabla',
      descripcion: E.eleusis.deducir.descripcion,
      titulo: E.eleusis.deducir.titulo,
      filas: REGLAS_SENCILLAS_ELEUSIS.map((r) => [
        T.eleusis.reglas[r],
        reglasPosiblesEleusis(FILA_ELEUSIS, REGLAS_SENCILLAS_ELEUSIS, []).includes(r)
          ? E.eleusis.deducir.posible
          : E.eleusis.deducir.descartada,
      ]),
    },
  },

  tamalou: {
    poderes: {
      tipo: 'cartas',
      descripcion: E.tamalou.poderes.descripcion,
      cartas: CARTAS_PODERES_TAMALOU.map((id) => ({
        id,
        etiqueta: E.tamalou.poderes.poder[poderTamalou(id) ?? 'ninguno'],
      })),
    },
    puntos: {
      tipo: 'tabla',
      descripcion: E.tamalou.puntos.descripcion,
      titulo: E.tamalou.puntos.titulo,
      filas: puntuarRondaTamalou(SUMAS_TAMALOU, 0).map((p, i) => [
        E.tamalou.puntos.fila(E.tamalou.puntos.jugadores[i]!, SUMAS_TAMALOU[i]!),
        T.ayuda.puntos(p),
      ]),
    },
  },

  ochoLoco: {
    jugar: {
      tipo: 'cartas',
      descripcion: E.ochoLoco.jugar.descripcion,
      cartas: [
        { id: 'corazones-9', etiqueta: E.ochoLoco.jugar.cartas[0].etiqueta },
        { id: 'corazones-2', etiqueta: E.ochoLoco.jugar.cartas[1].etiqueta },
        { id: 'picas-9', etiqueta: E.ochoLoco.jugar.cartas[2].etiqueta },
        { id: 'treboles-8', etiqueta: E.ochoLoco.jugar.cartas[3].etiqueta },
        { id: 'picas-5', etiqueta: E.ochoLoco.jugar.cartas[4].etiqueta },
      ],
    },
    puntos: valores(E.ochoLoco.puntos.descripcion, [
      ['treboles-8', 50],
      ['picas-13', 10],
      ['corazones-6', 6],
      ['diamantes-1', 1],
    ]),
  },

  culo: {
    orden: {
      tipo: 'cartas',
      descripcion: E.culo.orden.descripcion,
      cartas: [
        { id: 'oros-3' },
        { id: 'copas-7' },
        { id: 'espadas-10' },
        { id: 'bastos-12' },
        { id: 'oros-1' },
        { id: 'copas-2' },
      ],
      nota: E.culo.orden.nota,
    },
    ronda: {
      tipo: 'antesDespues',
      descripcion: E.culo.ronda.descripcion,
      antes: [
        { nombre: E.culo.ronda.antes[0].nombre, cartas: ['oros-5', 'copas-5'] },
        { nombre: E.culo.ronda.antes[1].nombre, cartas: ['espadas-11', 'bastos-11', 'oros-3'] },
      ],
      despues: [
        { nombre: E.culo.ronda.despues[0].nombre, cartas: ['espadas-11', 'bastos-11'] },
        { nombre: E.culo.ronda.despues[1].nombre, cartas: ['oros-3'] },
      ],
      resaltadas: ['espadas-11', 'bastos-11'],
      explicacion: E.culo.ronda.explicacion,
    },
  },

  bigTwo: {
    orden: {
      tipo: 'cartas',
      descripcion: E.bigTwo.orden.descripcion,
      cartas: [
        { id: 'diamantes-3' },
        { id: 'treboles-13' },
        { id: 'corazones-1' },
        { id: 'diamantes-2' },
        { id: 'picas-2' },
      ],
      nota: E.bigTwo.orden.nota,
    },
    jugadas: {
      tipo: 'jugadas',
      descripcion: E.bigTwo.jugadas.descripcion,
      filas: [
        {
          nombre: E.bigTwo.jugadas.filas[0].nombre,
          cartas: ['corazones-5', 'corazones-6', 'corazones-7', 'corazones-8', 'corazones-9'],
        },
        {
          nombre: E.bigTwo.jugadas.filas[1].nombre,
          cartas: ['picas-4', 'corazones-4', 'diamantes-4', 'treboles-4', 'picas-9'],
        },
        {
          nombre: E.bigTwo.jugadas.filas[2].nombre,
          cartas: ['picas-10', 'corazones-10', 'diamantes-10', 'picas-6', 'treboles-6'],
        },
        {
          nombre: E.bigTwo.jugadas.filas[3].nombre,
          cartas: ['treboles-3', 'treboles-7', 'treboles-9', 'treboles-11', 'treboles-13'],
        },
        {
          nombre: E.bigTwo.jugadas.filas[4].nombre,
          cartas: ['diamantes-8', 'picas-9', 'diamantes-10', 'treboles-11', 'corazones-12'],
        },
      ],
    },
  },

  durak: {
    defensa: {
      tipo: 'baza',
      descripcion: E.durak.defensa.descripcion,
      jugadas: [
        { quien: E.durak.defensa.jugadas[0].quien, id: 'diamantes-10' },
        { quien: E.durak.defensa.jugadas[1].quien, id: 'diamantes-1' },
      ],
      triunfo: 'picas',
      gana: 1,
      porque: E.durak.defensa.porque,
    },
    triunfo: {
      tipo: 'baza',
      descripcion: E.durak.triunfo.descripcion,
      jugadas: [
        { quien: E.durak.triunfo.jugadas[0].quien, id: 'corazones-1' },
        { quien: E.durak.triunfo.jugadas[1].quien, id: 'picas-6' },
      ],
      triunfo: 'picas',
      gana: 1,
      porque: E.durak.triunfo.porque,
    },
  },

  cinquillo: {
    escalera: {
      tipo: 'antesDespues',
      descripcion: E.cinquillo.escalera.descripcion,
      antes: [
        {
          nombre: E.cinquillo.escalera.antes[0].nombre,
          cartas: ['copas-4', 'copas-5', 'copas-6', 'copas-7'],
        },
        {
          nombre: E.cinquillo.escalera.antes[1].nombre,
          cartas: ['copas-10', 'copas-2', 'oros-11'],
        },
      ],
      despues: [
        {
          nombre: E.cinquillo.escalera.despues[0].nombre,
          cartas: ['copas-4', 'copas-5', 'copas-6', 'copas-7', 'copas-10'],
        },
        { nombre: E.cinquillo.escalera.despues[1].nombre, cartas: ['copas-2', 'oros-11'] },
      ],
      resaltadas: ['copas-10'],
      explicacion: E.cinquillo.escalera.explicacion,
    },
  },

  cuatroSeises: {
    escalera: {
      tipo: 'antesDespues',
      descripcion: E.cuatroSeises.escalera.descripcion,
      antes: [
        { nombre: E.cuatroSeises.escalera.antes[0].nombre, cartas: ['oros-5', 'oros-6', 'oros-7'] },
        {
          nombre: E.cuatroSeises.escalera.antes[1].nombre,
          cartas: ['oros-8', 'oros-10', 'copas-3'],
        },
      ],
      despues: [
        {
          nombre: E.cuatroSeises.escalera.despues[0].nombre,
          cartas: ['oros-5', 'oros-6', 'oros-7', 'oros-8'],
        },
        { nombre: E.cuatroSeises.escalera.despues[1].nombre, cartas: ['oros-10', 'copas-3'] },
      ],
      resaltadas: ['oros-8'],
      explicacion: E.cuatroSeises.escalera.explicacion,
    },
    fondo: {
      tipo: 'tabla',
      descripcion: E.cuatroSeises.fondo.descripcion,
      titulo: E.cuatroSeises.fondo.titulo,
      filas: [
        [E.cuatroSeises.fondo.filas[0][0], E.cuatroSeises.fondo.filas[0][1]],
        [E.cuatroSeises.fondo.filas[1][0], E.cuatroSeises.fondo.filas[1][1]],
        [E.cuatroSeises.fondo.filas[2][0], E.cuatroSeises.fondo.filas[2][1]],
        [E.cuatroSeises.fondo.filas[3][0], E.cuatroSeises.fondo.filas[3][1]],
      ],
    },
  },

  sevens: {
    escalera: {
      tipo: 'antesDespues',
      descripcion: E.sevens.escalera.descripcion,
      antes: [
        {
          nombre: E.sevens.escalera.antes[0].nombre,
          cartas: ['corazones-6', 'corazones-7', 'corazones-8'],
        },
        {
          nombre: E.sevens.escalera.antes[1].nombre,
          cartas: ['corazones-9', 'corazones-4', 'picas-5'],
        },
      ],
      despues: [
        {
          nombre: E.sevens.escalera.despues[0].nombre,
          cartas: ['corazones-6', 'corazones-7', 'corazones-8', 'corazones-9'],
        },
        { nombre: E.sevens.escalera.despues[1].nombre, cartas: ['corazones-4', 'picas-5'] },
      ],
      resaltadas: ['corazones-9'],
      explicacion: E.sevens.escalera.explicacion,
    },
  },

  mentiroso: {
    bajar: {
      tipo: 'cartas',
      descripcion: E.mentiroso.bajar.descripcion,
      cartas: [
        { id: 'picas-13', etiqueta: E.mentiroso.bajar.cartas[0].etiqueta },
        { id: 'corazones-13', etiqueta: E.mentiroso.bajar.cartas[1].etiqueta },
        { id: 'diamantes-4', etiqueta: E.mentiroso.bajar.cartas[2].etiqueta },
      ],
      nota: E.mentiroso.bajar.nota,
    },
  },

  burro: {
    pasar: {
      tipo: 'antesDespues',
      descripcion: E.burro.pasar.descripcion,
      antes: [
        {
          nombre: E.burro.pasar.antes[0].nombre,
          cartas: ['oros-7', 'copas-7', 'espadas-7', 'bastos-2'],
        },
        { nombre: E.burro.pasar.antes[1].nombre, cartas: ['bastos-7'] },
      ],
      despues: [
        {
          nombre: E.burro.pasar.despues[0].nombre,
          cartas: ['oros-7', 'copas-7', 'espadas-7', 'bastos-7'],
        },
        { nombre: E.burro.pasar.despues[1].nombre, cartas: ['bastos-2'] },
      ],
      resaltadas: ['bastos-7'],
      explicacion: E.burro.pasar.explicacion,
    },
  },

  burroBazas: {
    baza: baza(
      E.burroBazas.baza.descripcion,
      CUATRO,
      ['copas-9', 'copas-1', 'copas-12', 'copas-4'],
      undefined,
      2,
      E.burroBazas.baza.porque,
    ),
    robar: {
      tipo: 'antesDespues',
      descripcion: E.burroBazas.robar.descripcion,
      antes: [
        { nombre: E.burroBazas.robar.antes[0].nombre, cartas: ['oros-5'] },
        { nombre: E.burroBazas.robar.antes[1].nombre, cartas: ['copas-3', 'espadas-7'] },
        { nombre: E.burroBazas.robar.antes[2].nombre, cartas: ['bastos-2', 'copas-10', 'oros-11'] },
      ],
      despues: [
        { nombre: E.burroBazas.robar.despues[0].nombre, cartas: ['oros-5', 'oros-11'] },
        {
          nombre: E.burroBazas.robar.despues[1].nombre,
          cartas: ['copas-3', 'espadas-7', 'bastos-2', 'copas-10'],
        },
        { nombre: E.burroBazas.robar.despues[2].nombre, cartas: [] },
      ],
      resaltadas: ['bastos-2', 'copas-10', 'oros-11'],
      explicacion: E.burroBazas.robar.explicacion,
    },
  },

  kingsCorner: {
    pilas: {
      tipo: 'antesDespues',
      descripcion: E.kingsCorner.pilas.descripcion,
      antes: [
        {
          nombre: E.kingsCorner.pilas.antes[0].nombre,
          cartas: ['picas-8', 'corazones-7'],
          forma: 'columna',
        },
        { nombre: E.kingsCorner.pilas.antes[1].nombre, cartas: [] },
        {
          nombre: E.kingsCorner.pilas.antes[2].nombre,
          cartas: ['treboles-6', 'diamantes-6', 'picas-13'],
        },
      ],
      despues: [
        {
          nombre: E.kingsCorner.pilas.despues[0].nombre,
          cartas: ['picas-8', 'corazones-7', 'treboles-6'],
          forma: 'columna',
        },
        { nombre: E.kingsCorner.pilas.despues[1].nombre, cartas: ['picas-13'] },
        { nombre: E.kingsCorner.pilas.despues[2].nombre, cartas: ['diamantes-6'] },
      ],
      resaltadas: ['treboles-6', 'picas-13'],
      explicacion: E.kingsCorner.pilas.explicacion,
    },
  },

  crapette: {
    casillas: {
      tipo: 'antesDespues',
      descripcion: E.crapette.casillas.descripcion,
      antes: [
        { nombre: E.crapette.casillas.antes[0].nombre, cartas: ['picas-9'] },
        { nombre: E.crapette.casillas.antes[1].nombre, cartas: ['corazones-8'] },
      ],
      despues: [
        { nombre: E.crapette.casillas.despues[0].nombre, cartas: ['picas-9', 'corazones-8'] },
        { nombre: E.crapette.casillas.despues[1].nombre, cartas: [null] },
      ],
      resaltadas: ['corazones-8'],
      explicacion: E.crapette.casillas.explicacion,
    },
    cargar: {
      tipo: 'antesDespues',
      descripcion: E.crapette.cargar.descripcion,
      antes: [
        { nombre: E.crapette.cargar.antes[0].nombre, cartas: ['diamantes-8'] },
        { nombre: E.crapette.cargar.antes[1].nombre, cartas: ['diamantes-9'] },
      ],
      despues: [
        { nombre: E.crapette.cargar.despues[0].nombre, cartas: ['diamantes-8', 'diamantes-9'] },
        { nombre: E.crapette.cargar.despues[1].nombre, cartas: [] },
      ],
      resaltadas: ['diamantes-9'],
      explicacion: E.crapette.cargar.explicacion,
    },
  },

  spiteMalice: {
    escaleras: {
      tipo: 'antesDespues',
      descripcion: E.spiteMalice.escaleras.descripcion,
      antes: [
        {
          nombre: E.spiteMalice.escaleras.antes[0].nombre,
          cartas: ['corazones-1', 'picas-2', 'diamantes-3'],
        },
        { nombre: E.spiteMalice.escaleras.antes[1].nombre, cartas: ['picas-13', 'corazones-9'] },
        { nombre: E.spiteMalice.escaleras.antes[2].nombre, cartas: ['diamantes-5'] },
      ],
      despues: [
        {
          nombre: E.spiteMalice.escaleras.despues[0].nombre,
          cartas: ['corazones-1', 'picas-2', 'diamantes-3', 'picas-13', 'diamantes-5'],
        },
        { nombre: E.spiteMalice.escaleras.despues[1].nombre, cartas: ['corazones-9'] },
        { nombre: E.spiteMalice.escaleras.despues[2].nombre, cartas: ['treboles-10'] },
      ],
      resaltadas: ['picas-13', 'diamantes-5'],
      explicacion: E.spiteMalice.escaleras.explicacion,
    },
  },
};
