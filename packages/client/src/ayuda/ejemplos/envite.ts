import { valorCarta, type FilasPokerChino, type IdCarta } from '@juegos/engine';
import type { IdJuego } from '../../sesion/juegos';
import { T } from '../../textos';
import type { EjemploCartas, EjemploJugadas, EjemplosJuego } from '../tipos';
import { baza, CUATRO } from './bazas-puntos';

const E = T.ayuda.ejemplos;

/** El ejemplo del Omaha: cuatro corazones en la mano y uno solo en la mesa. */
export const CARTAS_OMAHA_EJEMPLO: readonly IdCarta[] = [
  'corazones-2',
  'corazones-5',
  'corazones-9',
  'corazones-11',
];
export const MESA_OMAHA_EJEMPLO: readonly IdCarta[] = [
  'corazones-13',
  'picas-3',
  'diamantes-7',
  'treboles-8',
  'picas-12',
];

/** Las filas del ejemplo del Póker chino: pareja, doble pareja y escalera. */
export const FILAS_POKER_CHINO_EJEMPLO: FilasPokerChino = {
  arriba: ['picas-5', 'corazones-5', 'diamantes-13'],
  medio: ['picas-9', 'corazones-9', 'diamantes-11', 'treboles-11', 'picas-2'],
  abajo: ['corazones-4', 'diamantes-5', 'treboles-6', 'picas-7', 'corazones-8'],
};
/** Las del rival del ejemplo: carta alta, pareja y doble pareja. */
export const FILAS_POKER_CHINO_RIVAL: FilasPokerChino = {
  arriba: ['picas-1', 'corazones-12', 'diamantes-3'],
  medio: ['picas-10', 'corazones-10', 'diamantes-6', 'treboles-4', 'corazones-2'],
  abajo: ['picas-13', 'corazones-13', 'diamantes-12', 'treboles-12', 'picas-3'],
};

/** Las cartas de mayor a menor, con su puesto debajo. */
const jerarquia = (
  descripcion: string,
  cartas: readonly IdCarta[],
  nota?: string,
): EjemploCartas => ({
  tipo: 'cartas',
  descripcion,
  cartas: cartas.map((id, i) => ({ id, etiqueta: T.ayuda.puesto(i + 1) })),
  ...(nota ? { nota } : {}),
});

/** Las nueve manos del póker, de la mejor a la peor: las enseñan el Hold'em y el de cinco cartas. */
const MANOS_POKER: EjemploJugadas = {
  tipo: 'jugadas',
  descripcion: E.comun.MANOS_POKER.descripcion,
  filas: [
    {
      nombre: T.manosPoker.escaleraColor,
      cartas: ['picas-9', 'picas-10', 'picas-11', 'picas-12', 'picas-13'],
    },
    {
      nombre: T.manosPoker.poker,
      cartas: ['picas-8', 'corazones-8', 'diamantes-8', 'treboles-8', 'corazones-3'],
    },
    {
      nombre: T.manosPoker.full,
      cartas: ['picas-12', 'corazones-12', 'treboles-12', 'diamantes-5', 'treboles-5'],
    },
    {
      nombre: T.manosPoker.color,
      cartas: ['corazones-2', 'corazones-6', 'corazones-9', 'corazones-11', 'corazones-1'],
    },
    {
      nombre: T.manosPoker.escalera,
      cartas: ['diamantes-1', 'picas-2', 'treboles-3', 'corazones-4', 'diamantes-5'],
    },
    {
      nombre: T.manosPoker.trio,
      cartas: ['picas-7', 'diamantes-7', 'treboles-7', 'corazones-13', 'picas-4'],
    },
    {
      nombre: T.manosPoker.doblePareja,
      cartas: ['corazones-10', 'treboles-10', 'picas-6', 'diamantes-6', 'treboles-1'],
    },
    {
      nombre: T.manosPoker.pareja,
      cartas: ['diamantes-1', 'treboles-1', 'picas-9', 'corazones-7', 'diamantes-3'],
    },
    {
      nombre: T.manosPoker.cartaAlta,
      cartas: ['treboles-13', 'diamantes-10', 'picas-8', 'corazones-5', 'treboles-2'],
    },
  ],
  nota: E.comun.MANOS_POKER.nota,
};

/** Ejemplos de las guías de los juegos de envite. */
export const ENVITE: Partial<Record<IdJuego, EjemplosJuego>> = {
  mus: {
    ochoReyes: {
      tipo: 'cartas',
      descripcion: E.mus.ochoReyes.descripcion,
      cartas: [
        { id: 'bastos-12', etiqueta: E.mus.ochoReyes.cartas[0].etiqueta },
        { id: 'oros-3', etiqueta: E.mus.ochoReyes.cartas[1].etiqueta },
        { id: 'copas-1', etiqueta: E.mus.ochoReyes.cartas[2].etiqueta },
        { id: 'espadas-2', etiqueta: E.mus.ochoReyes.cartas[3].etiqueta },
      ],
    },
    jugadas: {
      tipo: 'jugadas',
      descripcion: E.mus.jugadas.descripcion,
      filas: [
        {
          nombre: E.mus.jugadas.filas[0].nombre,
          cartas: ['oros-12', 'copas-11', 'espadas-10', 'bastos-1'],
        },
        {
          nombre: E.mus.jugadas.filas[1].nombre,
          cartas: ['oros-12', 'copas-3', 'espadas-5', 'bastos-5'],
        },
        {
          nombre: E.mus.jugadas.filas[2].nombre,
          cartas: ['oros-7', 'copas-7', 'espadas-7', 'bastos-4'],
        },
        {
          nombre: E.mus.jugadas.filas[3].nombre,
          cartas: ['oros-11', 'copas-11', 'espadas-6', 'bastos-4'],
        },
      ],
    },
    tresJugadores: {
      tipo: 'jugadas',
      descripcion: E.mus.tresJugadores.descripcion,
      filas: [
        {
          nombre: E.mus.tresJugadores.filas[0].nombre,
          cartas: ['copas-11', 'copas-7', 'copas-6', 'copas-1'],
        },
        {
          nombre: E.mus.tresJugadores.filas[1].nombre,
          cartas: ['espadas-10', 'espadas-6', 'espadas-5', 'espadas-1'],
        },
        {
          nombre: E.mus.tresJugadores.filas[2].nombre,
          cartas: ['oros-12', 'oros-7', 'oros-5', 'oros-4'],
        },
      ],
      nota: E.mus.tresJugadores.nota,
    },
  },

  truco: {
    jerarquia: jerarquia(
      E.truco.jerarquia.descripcion,
      ['espadas-1', 'bastos-1', 'espadas-7', 'oros-7', 'copas-3'],
      E.truco.jerarquia.nota,
    ),
    envido: {
      tipo: 'cartas',
      descripcion: E.truco.envido.descripcion,
      cartas: [{ id: 'copas-7' }, { id: 'copas-5' }, { id: 'oros-12' }],
      resultado: E.truco.envido.resultado,
      nota: E.truco.envido.nota,
    },
  },

  truc: {
    jerarquia: jerarquia(E.truc.jerarquia.descripcion, [
      'espadas-1',
      'bastos-1',
      'espadas-7',
      'oros-7',
    ]),
    envit: {
      tipo: 'cartas',
      descripcion: E.truc.envit.descripcion,
      cartas: [{ id: 'copas-7' }, { id: 'copas-6' }, { id: 'oros-12' }],
      resultado: E.truc.envit.resultado,
      nota: E.truc.envit.nota,
    },
  },

  holdem: { manos: MANOS_POKER },

  omaha: {
    color: {
      tipo: 'jugadas',
      descripcion: E.omaha.color.descripcion,
      filas: [
        { nombre: E.omaha.color.filas[0], cartas: CARTAS_OMAHA_EJEMPLO },
        { nombre: E.omaha.color.filas[1], cartas: MESA_OMAHA_EJEMPLO },
      ],
      nota: E.omaha.color.nota,
    },
    limite: {
      tipo: 'tabla',
      descripcion: E.omaha.limite.descripcion,
      titulo: E.omaha.limite.titulo,
      filas: E.omaha.limite.filas.map(([a, b]) => [a, b] as const),
    },
  },

  pokerChino: {
    filas: {
      tipo: 'jugadas',
      descripcion: E.pokerChino.filas.descripcion,
      filas: [
        { nombre: E.pokerChino.filas.filas[0], cartas: FILAS_POKER_CHINO_EJEMPLO.arriba },
        { nombre: E.pokerChino.filas.filas[1], cartas: FILAS_POKER_CHINO_EJEMPLO.medio },
        { nombre: E.pokerChino.filas.filas[2], cartas: FILAS_POKER_CHINO_EJEMPLO.abajo },
      ],
      nota: E.pokerChino.filas.nota,
    },
    puntos: {
      tipo: 'tabla',
      descripcion: E.pokerChino.puntos.descripcion,
      titulo: E.pokerChino.puntos.titulo,
      filas: E.pokerChino.puntos.filas.map(([a, b]) => [a, b] as const),
    },
  },

  giley: {
    puntos: {
      tipo: 'jugadas',
      descripcion: E.giley.puntos.descripcion,
      filas: [
        { nombre: E.giley.puntos.filas[0], cartas: ['oros-1', 'oros-12', 'oros-3', 'oros-2'] },
        {
          nombre: E.giley.puntos.filas[1],
          cartas: ['copas-12', 'copas-11', 'copas-10', 'copas-3'],
        },
        {
          nombre: E.giley.puntos.filas[2],
          cartas: ['espadas-1', 'espadas-12', 'espadas-3', 'espadas-7'],
        },
        {
          nombre: E.giley.puntos.filas[3],
          cartas: ['bastos-12', 'bastos-11', 'bastos-2', 'bastos-7'],
        },
        { nombre: E.giley.puntos.filas[4], cartas: ['oros-1', 'oros-11', 'oros-10', 'copas-7'] },
        {
          nombre: E.giley.puntos.filas[5],
          cartas: ['copas-1', 'copas-10', 'copas-7', 'espadas-12'],
        },
      ],
      nota: E.giley.puntos.nota,
    },
    desempate: {
      tipo: 'jugadas',
      descripcion: E.giley.desempate.descripcion,
      filas: [
        { nombre: E.giley.desempate.filas[0], cartas: ['oros-12', 'oros-11', 'oros-10', 'oros-3'] },
        {
          nombre: E.giley.desempate.filas[1],
          cartas: ['copas-12', 'copas-11', 'copas-10', 'copas-2'],
        },
      ],
      nota: E.giley.desempate.nota,
    },
  },

  pokerCinco: {
    manos: MANOS_POKER,
    descarte: {
      tipo: 'antesDespues',
      descripcion: E.pokerCinco.descarte.descripcion,
      antes: [
        {
          nombre: E.pokerCinco.descarte.antes[0].nombre,
          cartas: ['picas-8', 'corazones-8', 'diamantes-13', 'treboles-4', 'picas-2'],
        },
      ],
      despues: [
        {
          nombre: E.pokerCinco.descarte.despues[0].nombre,
          cartas: ['picas-8', 'corazones-8', 'diamantes-8', 'treboles-12', 'corazones-5'],
        },
      ],
      resaltadas: ['diamantes-8', 'treboles-12', 'corazones-5'],
      explicacion: E.pokerCinco.descarte.explicacion,
    },
  },

  blackjack: {
    valores: {
      tipo: 'cartas',
      descripcion: E.blackjack.valores.descripcion,
      cartas: [
        { id: 'picas-1', etiqueta: E.blackjack.valores.cartas[0].etiqueta },
        { id: 'corazones-13', etiqueta: E.blackjack.valores.cartas[1].etiqueta },
        { id: 'diamantes-10', etiqueta: E.blackjack.valores.cartas[2].etiqueta },
        { id: 'treboles-7', etiqueta: E.blackjack.valores.cartas[3].etiqueta },
      ],
    },
    blackjack: {
      tipo: 'cartas',
      descripcion: E.blackjack.blackjack.descripcion,
      cartas: [{ id: 'picas-1' }, { id: 'corazones-12' }],
      resultado: E.blackjack.blackjack.resultado,
      nota: E.blackjack.blackjack.nota,
    },
    blanda: {
      tipo: 'cartas',
      descripcion: E.blackjack.blanda.descripcion,
      cartas: [{ id: 'diamantes-1' }, { id: 'picas-6' }, { id: 'corazones-9' }],
      resultado: E.blackjack.blanda.resultado,
      nota: E.blackjack.blanda.nota,
    },
  },

  sieteYMedia: {
    valores: {
      tipo: 'cartas',
      descripcion: E.sieteYMedia.valores.descripcion,
      cartas: (['espadas-1', 'espadas-4', 'espadas-7', 'espadas-10', 'espadas-12'] as const).map(
        (id) => ({ id, etiqueta: T.sieteYMedia.valor(valorCarta(id)) }),
      ),
    },
    natural: {
      tipo: 'cartas',
      descripcion: E.sieteYMedia.natural.descripcion,
      cartas: [{ id: 'oros-7' }, { id: 'copas-11' }],
      resultado: E.sieteYMedia.natural.resultado,
      nota: E.sieteYMedia.natural.nota,
    },
  },

  treintaYUno: {
    manos: {
      tipo: 'jugadas',
      descripcion: E.treintaYUno.manos.descripcion,
      filas: [
        {
          nombre: E.treintaYUno.manos.filas[0].nombre,
          cartas: ['corazones-1', 'corazones-13', 'corazones-10'],
        },
        {
          nombre: E.treintaYUno.manos.filas[1].nombre,
          cartas: ['picas-7', 'diamantes-7', 'treboles-7'],
        },
        {
          nombre: E.treintaYUno.manos.filas[2].nombre,
          cartas: ['picas-1', 'picas-9', 'diamantes-13'],
        },
      ],
      nota: E.treintaYUno.manos.nota,
    },
    viuda: {
      tipo: 'antesDespues',
      descripcion: E.treintaYUno.viuda.descripcion,
      antes: [
        {
          nombre: E.treintaYUno.viuda.antes[0].nombre,
          cartas: ['corazones-13', 'corazones-9', 'picas-2'],
        },
        {
          nombre: E.treintaYUno.viuda.antes[1].nombre,
          cartas: ['corazones-1', 'treboles-4', 'diamantes-6'],
        },
      ],
      despues: [
        {
          nombre: E.treintaYUno.viuda.despues[0].nombre,
          cartas: ['corazones-13', 'corazones-9', 'corazones-1'],
        },
        {
          nombre: E.treintaYUno.viuda.despues[1].nombre,
          cartas: ['picas-2', 'treboles-4', 'diamantes-6'],
        },
      ],
      resaltadas: ['corazones-1', 'picas-2'],
      explicacion: E.treintaYUno.viuda.explicacion,
    },
  },
  rams: {
    baza: baza(
      E.rams.baza.descripcion,
      CUATRO,
      ['corazones-11', 'picas-13', 'picas-8', 'corazones-12'],
      'picas-9',
      1,
      E.rams.baza.porque,
    ),
    fichas: {
      tipo: 'tabla',
      descripcion: E.rams.fichas.descripcion,
      titulo: E.rams.fichas.titulo,
      filas: [
        [E.rams.fichas.filas[0][0], E.rams.fichas.filas[0][1]],
        [E.rams.fichas.filas[1][0], E.rams.fichas.filas[1][1]],
        [E.rams.fichas.filas[2][0], E.rams.fichas.filas[2][1]],
        [E.rams.fichas.filas[3][0], E.rams.fichas.filas[3][1]],
      ],
    },
  },
};
