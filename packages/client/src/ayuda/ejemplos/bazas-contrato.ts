import type { IdJuego } from '../../sesion/juegos';
import { T } from '../../textos';
import type { EjemplosJuego } from '../tipos';
import { baza, CUATRO, PAREJAS, TRES, valores } from './bazas-puntos';

const E = T.ayuda.ejemplos;

/** Ejemplos de las guías de los juegos de bazas con contrato o subasta. */
export const BAZAS_CONTRATO: Partial<Record<IdJuego, EjemplosJuego>> = {
  bridge: {
    baza: baza(
      E.bridge.baza.descripcion,
      PAREJAS,
      ['corazones-13', 'corazones-1', 'picas-2', 'corazones-3'],
      undefined,
      1,
      E.bridge.baza.porque,
    ),
    puntos: {
      tipo: 'tabla',
      descripcion: E.bridge.puntos.descripcion,
      titulo: E.bridge.puntos.titulo,
      filas: [
        [E.bridge.puntos.filas[0][0], E.bridge.puntos.filas[0][1]],
        [E.bridge.puntos.filas[1][0], E.bridge.puntos.filas[1][1]],
        [E.bridge.puntos.filas[2][0], E.bridge.puntos.filas[2][1]],
        [E.bridge.puntos.filas[3][0], E.bridge.puntos.filas[3][1]],
      ],
    },
  },

  whist: {
    baza: baza(
      E.whist.baza.descripcion,
      PAREJAS,
      ['treboles-12', 'treboles-1', 'diamantes-2', 'treboles-5'],
      'diamantes',
      2,
      E.whist.baza.porque,
    ),
  },

  boston: {
    baza: baza(
      E.boston.baza.descripcion,
      CUATRO,
      ['picas-5', 'picas-7', 'picas-12', 'diamantes-11'],
      'picas',
      3,
      E.boston.baza.porque,
    ),
    fichas: {
      tipo: 'tabla',
      descripcion: E.boston.fichas.descripcion,
      titulo: E.boston.fichas.titulo,
      filas: [
        [E.boston.fichas.filas[0][0], E.boston.fichas.filas[0][1]],
        [E.boston.fichas.filas[1][0], E.boston.fichas.filas[1][1]],
        [E.boston.fichas.filas[2][0], E.boston.fichas.filas[2][1]],
      ],
    },
  },

  picas: {
    baza: baza(
      E.picas.baza.descripcion,
      PAREJAS,
      ['corazones-1', 'corazones-13', 'picas-2', 'corazones-10'],
      'picas',
      2,
      E.picas.baza.porque,
    ),
    puntos: {
      tipo: 'tabla',
      descripcion: E.picas.puntos.descripcion,
      titulo: E.picas.puntos.titulo,
      filas: [
        [E.picas.puntos.filas[0][0], E.picas.puntos.filas[0][1]],
        [E.picas.puntos.filas[1][0], E.picas.puntos.filas[1][1]],
        [E.picas.puntos.filas[2][0], E.picas.puntos.filas[2][1]],
      ],
    },
  },

  ohHell: {
    baza: baza(
      E.ohHell.baza.descripcion,
      TRES,
      ['corazones-10', 'corazones-11', 'treboles-3'],
      'treboles',
      2,
      E.ohHell.baza.porque,
    ),
  },

  pocha: {
    baza: baza(
      E.pocha.baza.descripcion,
      CUATRO,
      ['oros-3', 'oros-1', 'copas-2', 'oros-12'],
      'copas',
      2,
      E.pocha.baza.porque,
    ),
    puntosPocha: {
      tipo: 'tabla',
      descripcion: E.pocha.puntosPocha.descripcion,
      titulo: T.pocha.ejemplo,
      filas: [
        [E.pocha.puntosPocha.filas[0][0], T.pocha.puntos(20)],
        [E.pocha.puntosPocha.filas[1][0], T.pocha.puntos(10)],
        [E.pocha.puntosPocha.filas[2][0], T.pocha.puntos(-10)],
      ],
    },
  },

  fiveHundred: {
    triunfos: {
      tipo: 'cartas',
      descripcion: E.fiveHundred.triunfos.descripcion,
      cartas: [
        { id: 'comodin-1', etiqueta: E.fiveHundred.triunfos.cartas[0].etiqueta },
        { id: 'corazones-11', etiqueta: E.fiveHundred.triunfos.cartas[1].etiqueta },
        { id: 'diamantes-11', etiqueta: E.fiveHundred.triunfos.cartas[2].etiqueta },
        { id: 'corazones-1', etiqueta: E.fiveHundred.triunfos.cartas[3].etiqueta },
        { id: 'corazones-13', etiqueta: E.fiveHundred.triunfos.cartas[4].etiqueta },
        { id: 'corazones-12', etiqueta: E.fiveHundred.triunfos.cartas[5].etiqueta },
      ],
      nota: E.fiveHundred.triunfos.nota,
    },
    pujas: {
      tipo: 'tabla',
      descripcion: E.fiveHundred.pujas.descripcion,
      titulo: E.fiveHundred.pujas.titulo,
      filas: [
        [E.fiveHundred.pujas.filas[0][0], E.fiveHundred.pujas.filas[0][1]],
        [E.fiveHundred.pujas.filas[1][0], E.fiveHundred.pujas.filas[1][1]],
        [E.fiveHundred.pujas.filas[2][0], E.fiveHundred.pujas.filas[2][1]],
        [E.fiveHundred.pujas.filas[3][0], E.fiveHundred.pujas.filas[3][1]],
        [E.fiveHundred.pujas.filas[4][0], E.fiveHundred.pujas.filas[4][1]],
      ],
    },
  },

  tresillo: {
    matadores: {
      tipo: 'cartas',
      descripcion: E.tresillo.matadores.descripcion,
      cartas: [
        { id: 'espadas-1', etiqueta: T.ayuda.matadores[0] },
        { id: 'oros-7', etiqueta: T.ayuda.matadores[1] },
        { id: 'bastos-1', etiqueta: T.ayuda.matadores[2] },
        { id: 'oros-1', etiqueta: T.ayuda.matadores[3] },
      ],
      nota: E.tresillo.matadores.nota,
    },
    baza: baza(
      E.tresillo.baza.descripcion,
      TRES,
      ['oros-12', 'oros-11', 'bastos-1'],
      'copas',
      2,
      E.tresillo.baza.porque,
    ),
  },

  twentyNine: {
    orden: valores(E.twentyNine.orden.descripcion, [
      ['picas-11', 3],
      ['picas-9', 2],
      ['picas-1', 1],
      ['picas-10', 1],
      ['picas-13', 0],
      ['picas-12', 0],
    ]),
    baza: baza(
      E.twentyNine.baza.descripcion,
      PAREJAS,
      ['diamantes-1', 'diamantes-11', 'diamantes-9', 'picas-7'],
      'picas',
      3,
      E.twentyNine.baza.porque,
    ),
  },

  briscolaChiamata: {
    valores: valores(E.briscolaChiamata.valores.descripcion, [
      ['copas-1', 11],
      ['copas-3', 10],
      ['copas-12', 4],
      ['copas-11', 3],
      ['copas-10', 2],
    ]),
    baza: baza(
      E.briscolaChiamata.baza.descripcion,
      T.ayuda.asientos.cinco,
      ['copas-3', 'copas-1', 'oros-2', 'copas-12', 'oros-7'],
      'oros',
      4,
      E.briscolaChiamata.baza.porque,
    ),
  },

  preference: {
    baza: baza(
      E.preference.baza.descripcion,
      TRES,
      ['corazones-1', 'corazones-7', 'picas-7'],
      'picas',
      2,
      E.preference.baza.porque,
    ),
    contratos: {
      tipo: 'tabla',
      descripcion: E.preference.contratos.descripcion,
      titulo: E.preference.contratos.titulo,
      filas: [
        [E.preference.contratos.filas[0][0], E.preference.contratos.filas[0][1]],
        [E.preference.contratos.filas[1][0], E.preference.contratos.filas[1][1]],
        [E.preference.contratos.filas[2][0], E.preference.contratos.filas[2][1]],
        [E.preference.contratos.filas[3][0], E.preference.contratos.filas[3][1]],
        [E.preference.contratos.filas[4][0], E.preference.contratos.filas[4][1]],
        [E.preference.contratos.filas[5][0], E.preference.contratos.filas[5][1]],
      ],
    },
  },

  tuteSubastado: {
    valores: valores(E.tuteSubastado.valores.descripcion, [
      ['oros-1', 11],
      ['oros-3', 10],
      ['oros-12', 4],
      ['oros-11', 3],
      ['oros-10', 2],
    ]),
    cante: {
      tipo: 'cartas',
      descripcion: E.tuteSubastado.cante.descripcion,
      cartas: [{ id: 'copas-12' }, { id: 'copas-11' }],
      resultado: E.tuteSubastado.cante.resultado,
    },
    baza: baza(
      E.tuteSubastado.baza.descripcion,
      CUATRO,
      ['copas-12', 'copas-1', 'copas-3', 'copas-11'],
      'oros',
      1,
      E.tuteSubastado.baza.porque,
    ),
  },

  cuatrola: {
    matadores: {
      tipo: 'cartas',
      descripcion: E.cuatrola.matadores.descripcion,
      cartas: [
        { id: 'espadas-1', etiqueta: T.ayuda.matadores[0] },
        { id: 'oros-7', etiqueta: T.ayuda.matadores[1] },
        { id: 'bastos-1', etiqueta: T.ayuda.matadores[2] },
        { id: 'oros-1', etiqueta: T.ayuda.matadores[3] },
      ],
      nota: E.cuatrola.matadores.nota,
    },
    baza: baza(
      E.cuatrola.baza.descripcion,
      CUATRO,
      ['copas-12', 'copas-2', 'bastos-1', 'copas-1'],
      'oros',
      2,
      E.cuatrola.baza.porque,
    ),
  },

  tomate: {
    baza: baza(
      E.tomate.baza.descripcion,
      TRES,
      ['copas-12', 'bastos-4', 'copas-1'],
      'bastos',
      1,
      E.tomate.baza.porque,
    ),
    cobro: {
      tipo: 'tabla',
      descripcion: E.tomate.cobro.descripcion,
      titulo: E.tomate.cobro.titulo,
      filas: [
        [E.tomate.cobro.filas[0][0], E.tomate.cobro.filas[0][1]],
        [E.tomate.cobro.filas[1][0], E.tomate.cobro.filas[1][1]],
        [E.tomate.cobro.filas[2][0], E.tomate.cobro.filas[2][1]],
      ],
    },
  },

  julepe: {
    baza: baza(
      E.julepe.baza.descripcion,
      CUATRO,
      ['oros-12', 'oros-1', 'espadas-2', 'oros-3'],
      'espadas',
      2,
      E.julepe.baza.porque,
    ),
  },

  euchre: {
    jotas: {
      tipo: 'cartas',
      descripcion: E.euchre.jotas.descripcion,
      cartas: [
        { id: 'corazones-11', etiqueta: E.euchre.jotas.cartas[0].etiqueta },
        { id: 'diamantes-11', etiqueta: E.euchre.jotas.cartas[1].etiqueta },
        { id: 'corazones-1', etiqueta: E.euchre.jotas.cartas[2].etiqueta },
        { id: 'corazones-13', etiqueta: E.euchre.jotas.cartas[3].etiqueta },
        { id: 'corazones-12', etiqueta: E.euchre.jotas.cartas[4].etiqueta },
        { id: 'corazones-10', etiqueta: E.euchre.jotas.cartas[5].etiqueta },
        { id: 'corazones-9', etiqueta: E.euchre.jotas.cartas[6].etiqueta },
      ],
    },
    baza: baza(
      E.euchre.baza.descripcion,
      PAREJAS,
      ['diamantes-1', 'diamantes-13', 'diamantes-11', 'diamantes-9'],
      'corazones',
      2,
      E.euchre.baza.porque,
    ),
  },

  bourre: {
    baza: baza(
      E.bourre.baza.descripcion,
      T.ayuda.asientos.cinco,
      ['treboles-13', 'treboles-1', 'picas-2', 'treboles-5', 'picas-10'],
      'picas',
      4,
      E.bourre.baza.porque,
    ),
  },

  tarot: {
    puntos: {
      tipo: 'cartas',
      descripcion: E.tarot.puntos.descripcion,
      cartas: [
        { id: 'triunfo-21', etiqueta: E.tarot.puntos.cartas[0].etiqueta },
        { id: 'triunfo-1', etiqueta: E.tarot.puntos.cartas[1].etiqueta },
        { id: 'excusa', etiqueta: E.tarot.puntos.cartas[2].etiqueta },
        { id: 'corazones-13', etiqueta: E.tarot.puntos.cartas[3].etiqueta },
        { id: 'corazones-12', etiqueta: E.tarot.puntos.cartas[4].etiqueta },
        { id: 'corazones-14', etiqueta: E.tarot.puntos.cartas[5].etiqueta },
        { id: 'corazones-11', etiqueta: E.tarot.puntos.cartas[6].etiqueta },
        { id: 'corazones-7', etiqueta: E.tarot.puntos.cartas[7].etiqueta },
      ],
    },
    baza: {
      ...baza(
        E.tarot.baza.descripcion,
        CUATRO,
        ['corazones-5', 'corazones-13', 'triunfo-2', 'triunfo-15'],
        undefined,
        3,
        E.tarot.baza.porque,
      ),
      textoTriunfo: E.tarot.baza.textoTriunfo,
    },
  },
};
