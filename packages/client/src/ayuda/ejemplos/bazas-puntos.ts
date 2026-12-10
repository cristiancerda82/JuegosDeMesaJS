import type { IdCarta } from '@juegos/engine';
import type { IdJuego } from '../../sesion/juegos';
import { T } from '../../textos';
import type { EjemploBaza, EjemploCartas, EjemplosJuego } from '../tipos';

const E = T.ayuda.ejemplos;

/** Una fila de cartas con lo que vale cada una. */
export const valores = (
  descripcion: string,
  cartas: readonly (readonly [IdCarta, number])[],
  nota?: string,
): EjemploCartas => ({
  tipo: 'cartas',
  descripcion,
  cartas: cartas.map(([id, n]) => ({ id, etiqueta: T.ayuda.puntos(n) })),
  ...(nota ? { nota } : {}),
});

/**
 * El capote del ejemplo del Tute habanero: tus 8 cartas al acabarse el mazo, con triunfo de oros.
 * El rival tiene CAPOTE_RIVAL_TUTE: ni oros ni copas.
 */
export const CAPOTE_TUTE: readonly IdCarta[] = [
  'oros-2',
  'oros-4',
  'oros-5',
  'oros-6',
  'oros-7',
  'copas-2',
  'copas-4',
  'copas-5',
];
export const CAPOTE_RIVAL_TUTE: readonly IdCarta[] = [
  'espadas-1',
  'espadas-3',
  'espadas-12',
  'espadas-11',
  'bastos-1',
  'bastos-3',
  'bastos-12',
  'bastos-11',
];

/** Los asientos, por orden de juego desde el tuyo. */
export const DOS = T.ayuda.asientos.dos;
export const TRES = T.ayuda.asientos.tres;
export const PAREJAS = T.ayuda.asientos.parejas;
export const CUATRO = T.ayuda.asientos.cuatro;

/** Una baza: quién juega cada carta, por orden, y qué carta la gana. */
export const baza = (
  descripcion: string,
  quienes: readonly string[],
  cartas: readonly IdCarta[],
  triunfo: EjemploBaza['triunfo'],
  gana: number,
  porque: string,
  textoTriunfo?: string,
): EjemploBaza => ({
  tipo: 'baza',
  descripcion,
  jugadas: cartas.map((id, i) => ({ quien: quienes[i]!, id })),
  ...(triunfo ? { triunfo } : {}),
  ...(textoTriunfo ? { textoTriunfo } : {}),
  gana,
  porque,
});

/** Ejemplos de las guías de los juegos de bazas por puntos. */
export const BAZAS_PUNTOS: Partial<Record<IdJuego, EjemplosJuego>> = {
  brisca: {
    valores: valores(E.brisca.valores.descripcion, [
      ['oros-1', 11],
      ['oros-3', 10],
      ['oros-12', 4],
      ['oros-11', 3],
      ['oros-10', 2],
    ]),
    baza: baza(
      E.brisca.baza.descripcion,
      DOS,
      ['oros-1', 'copas-2'],
      'copas-4',
      1,
      E.brisca.baza.porque,
    ),
    alReves: baza(
      E.brisca.alReves.descripcion,
      [DOS[1]!, DOS[0]!],
      ['oros-3', 'espadas-4'],
      'copas-4',
      0,
      E.brisca.alReves.porque,
    ),
  },

  tute: {
    valores: valores(E.tute.valores.descripcion, [
      ['oros-1', 11],
      ['oros-3', 10],
      ['oros-12', 4],
      ['oros-11', 3],
      ['oros-10', 2],
    ]),
    baza: baza(
      E.tute.baza.descripcion,
      PAREJAS,
      ['espadas-3', 'espadas-12', 'espadas-1', 'oros-7'],
      'bastos',
      2,
      E.tute.baza.porque,
    ),
    cante: {
      tipo: 'cartas',
      descripcion: E.tute.cante.descripcion,
      cartas: [{ id: 'copas-12' }, { id: 'copas-11' }],
      resultado: E.tute.cante.resultado,
    },
    capote: {
      tipo: 'cartas',
      descripcion: E.tute.capote.descripcion,
      cartas: CAPOTE_TUTE.map((id) => ({ id })),
      resultado: E.tute.capote.resultado,
    },
  },

  guinote: {
    valoresGuinote: valores(E.guinote.valoresGuinote.descripcion, [
      ['oros-1', 11],
      ['oros-3', 10],
      ['oros-12', 4],
      ['oros-10', 3],
      ['oros-11', 2],
    ]),
    baza: baza(
      E.guinote.baza.descripcion,
      DOS,
      ['oros-10', 'oros-11'],
      'bastos-5',
      0,
      E.guinote.baza.porque,
    ),
    arrastrado: baza(
      E.guinote.arrastrado.descripcion,
      TRES,
      ['espadas-1', 'oros-2', 'oros-4'],
      'oros-6',
      2,
      E.guinote.arrastrado.porque,
    ),
    canteGuinote: {
      tipo: 'cartas',
      descripcion: E.guinote.canteGuinote.descripcion,
      cartas: [{ id: 'copas-12' }, { id: 'copas-10' }],
      resultado: E.guinote.canteGuinote.resultado,
    },
  },

  tressette: {
    orden: {
      tipo: 'cartas',
      descripcion: E.tressette.orden.descripcion,
      cartas: [
        { id: 'oros-3', etiqueta: E.tressette.orden.cartas[0].etiqueta },
        { id: 'oros-2', etiqueta: E.tressette.orden.cartas[1].etiqueta },
        { id: 'oros-1', etiqueta: E.tressette.orden.cartas[2].etiqueta },
        { id: 'oros-12', etiqueta: E.tressette.orden.cartas[3].etiqueta },
        { id: 'oros-11', etiqueta: E.tressette.orden.cartas[4].etiqueta },
        { id: 'oros-10', etiqueta: E.tressette.orden.cartas[5].etiqueta },
        { id: 'oros-7', etiqueta: E.tressette.orden.cartas[6].etiqueta },
      ],
      nota: E.tressette.orden.nota,
    },
    baza: baza(
      E.tressette.baza.descripcion,
      PAREJAS,
      ['copas-1', 'copas-3', 'copas-12', 'oros-3'],
      undefined,
      1,
      E.tressette.baza.porque,
    ),
  },

  schnapsen: {
    valores: valores(E.schnapsen.valores.descripcion, [
      ['corazones-1', 11],
      ['corazones-10', 10],
      ['corazones-13', 4],
      ['corazones-12', 3],
      ['corazones-11', 2],
    ]),
    baza: baza(
      E.schnapsen.baza.descripcion,
      DOS,
      ['corazones-10', 'corazones-1'],
      'picas',
      1,
      E.schnapsen.baza.porque,
    ),
    cante: {
      tipo: 'cartas',
      descripcion: E.schnapsen.cante.descripcion,
      cartas: [{ id: 'diamantes-13' }, { id: 'diamantes-12' }],
      resultado: E.schnapsen.cante.resultado,
    },
  },

  sixtySix: {
    valores: valores(E.sixtySix.valores.descripcion, [
      ['corazones-1', 11],
      ['corazones-10', 10],
      ['corazones-13', 4],
      ['corazones-12', 3],
      ['corazones-11', 2],
      ['corazones-9', 0],
    ]),
    baza: baza(
      E.sixtySix.baza.descripcion,
      [...DOS].reverse(),
      ['diamantes-13', 'treboles-9'],
      'treboles',
      1,
      E.sixtySix.baza.porque,
    ),
  },

  belote: {
    triunfo: valores(
      E.belote.triunfo.descripcion,
      [
        ['corazones-11', 20],
        ['corazones-9', 14],
        ['corazones-1', 11],
        ['corazones-10', 10],
        ['corazones-13', 4],
        ['corazones-12', 3],
        ['corazones-8', 0],
      ],
      E.belote.triunfo.nota,
    ),
    baza: baza(
      E.belote.baza.descripcion,
      PAREJAS,
      ['picas-1', 'picas-10', 'picas-13', 'corazones-7'],
      'corazones',
      3,
      E.belote.baza.porque,
    ),
    belote: {
      tipo: 'cartas',
      descripcion: E.belote.belote.descripcion,
      cartas: [{ id: 'corazones-13' }, { id: 'corazones-12' }],
      resultado: E.belote.belote.resultado,
    },
  },

  klaverjas: {
    baza: baza(
      E.klaverjas.baza.descripcion,
      PAREJAS,
      ['treboles-1', 'treboles-10', 'picas-9', 'picas-11'],
      'picas',
      3,
      E.klaverjas.baza.porque,
    ),
    roem: {
      tipo: 'jugadas',
      descripcion: E.klaverjas.roem.descripcion,
      filas: [
        { nombre: E.klaverjas.roem.filas[0].nombre, cartas: ['picas-7', 'picas-8', 'picas-9'] },
        {
          nombre: E.klaverjas.roem.filas[1].nombre,
          cartas: ['diamantes-10', 'diamantes-11', 'diamantes-12', 'diamantes-13'],
        },
        { nombre: E.klaverjas.roem.filas[2].nombre, cartas: ['corazones-13', 'corazones-12'] },
        {
          nombre: E.klaverjas.roem.filas[3].nombre,
          cartas: ['picas-13', 'corazones-13', 'diamantes-13', 'treboles-13'],
        },
      ],
      nota: E.klaverjas.roem.nota,
    },
  },

  jass: {
    triunfo: valores(
      E.jass.triunfo.descripcion,
      [
        ['corazones-11', 20],
        ['corazones-9', 14],
        ['corazones-1', 11],
        ['corazones-13', 4],
        ['corazones-12', 3],
        ['corazones-10', 10],
      ],
      E.jass.triunfo.nota,
    ),
    baza: baza(
      E.jass.baza.descripcion,
      PAREJAS,
      ['diamantes-13', 'diamantes-1', 'diamantes-6', 'picas-1'],
      undefined,
      1,
      E.jass.baza.porque,
    ),
    weis: {
      tipo: 'jugadas',
      descripcion: E.jass.weis.descripcion,
      filas: [
        { nombre: E.jass.weis.filas[0].nombre, cartas: ['treboles-6', 'treboles-7', 'treboles-8'] },
        {
          nombre: E.jass.weis.filas[1].nombre,
          cartas: ['picas-10', 'picas-11', 'picas-12', 'picas-13'],
        },
        {
          nombre: E.jass.weis.filas[2].nombre,
          cartas: ['picas-9', 'corazones-9', 'diamantes-9', 'treboles-9'],
        },
        {
          nombre: E.jass.weis.filas[3].nombre,
          cartas: ['picas-11', 'corazones-11', 'diamantes-11', 'treboles-11'],
        },
      ],
    },
  },

  sueca: {
    valores: valores(E.sueca.valores.descripcion, [
      ['corazones-1', 11],
      ['corazones-7', 10],
      ['corazones-13', 4],
      ['corazones-11', 3],
      ['corazones-12', 2],
    ]),
    baza: baza(
      E.sueca.baza.descripcion,
      PAREJAS,
      ['picas-13', 'picas-7', 'picas-12', 'picas-2'],
      'diamantes',
      1,
      E.sueca.baza.porque,
    ),
  },

  bezique: {
    cantes: {
      tipo: 'jugadas',
      descripcion: E.bezique.cantes.descripcion,
      filas: [
        { nombre: E.bezique.cantes.filas[0].nombre, cartas: ['corazones-13', 'corazones-12'] },
        { nombre: E.bezique.cantes.filas[1].nombre, cartas: ['picas-12', 'diamantes-11'] },
        {
          nombre: E.bezique.cantes.filas[2].nombre,
          cartas: ['picas-1', 'corazones-1', 'diamantes-1', 'treboles-1'],
        },
        {
          nombre: E.bezique.cantes.filas[3].nombre,
          cartas: ['picas-1', 'picas-10', 'picas-13', 'picas-12', 'picas-11'],
        },
      ],
      nota: E.bezique.cantes.nota,
    },
    baza: baza(
      E.bezique.baza.descripcion,
      [...DOS].reverse(),
      ['treboles-10', 'treboles-10'],
      'diamantes',
      0,
      E.bezique.baza.porque,
    ),
  },

  skat: {
    jotas: {
      tipo: 'cartas',
      descripcion: E.skat.jotas.descripcion,
      cartas: [
        { id: 'treboles-11', etiqueta: E.skat.jotas.cartas[0].etiqueta },
        { id: 'picas-11', etiqueta: E.skat.jotas.cartas[1].etiqueta },
        { id: 'corazones-11', etiqueta: E.skat.jotas.cartas[2].etiqueta },
        { id: 'diamantes-11', etiqueta: E.skat.jotas.cartas[3].etiqueta },
        { id: 'corazones-1', etiqueta: E.skat.jotas.cartas[4].etiqueta },
        { id: 'corazones-10', etiqueta: E.skat.jotas.cartas[5].etiqueta },
      ],
    },
    baza: baza(
      E.skat.baza.descripcion,
      TRES,
      ['corazones-1', 'corazones-10', 'diamantes-11'],
      'treboles',
      2,
      E.skat.baza.porque,
      E.skat.baza.textoTriunfo,
    ),
  },

  doppelkopf: {
    triunfos: {
      tipo: 'jugadas',
      descripcion: E.doppelkopf.triunfos.descripcion,
      filas: [
        { nombre: E.doppelkopf.triunfos.filas[0].nombre, cartas: ['corazones-10'] },
        {
          nombre: E.doppelkopf.triunfos.filas[1].nombre,
          cartas: ['treboles-12', 'picas-12', 'corazones-12', 'diamantes-12'],
        },
        {
          nombre: E.doppelkopf.triunfos.filas[2].nombre,
          cartas: ['treboles-11', 'picas-11', 'corazones-11', 'diamantes-11'],
        },
        {
          nombre: E.doppelkopf.triunfos.filas[3].nombre,
          cartas: ['diamantes-1', 'diamantes-10', 'diamantes-13', 'diamantes-9'],
        },
      ],
    },
    baza: baza(
      E.doppelkopf.baza.descripcion,
      CUATRO,
      ['diamantes-11', 'treboles-12', 'diamantes-9', 'treboles-12'],
      undefined,
      1,
      E.doppelkopf.baza.porque,
      E.doppelkopf.baza.textoTriunfo,
    ),
  },

  schafkopf: {
    triunfos: {
      tipo: 'jugadas',
      descripcion: E.schafkopf.triunfos.descripcion,
      filas: [
        {
          nombre: E.schafkopf.triunfos.filas[0].nombre,
          cartas: ['treboles-12', 'picas-12', 'corazones-12', 'diamantes-12'],
        },
        {
          nombre: E.schafkopf.triunfos.filas[1].nombre,
          cartas: ['treboles-11', 'picas-11', 'corazones-11', 'diamantes-11'],
        },
        {
          nombre: E.schafkopf.triunfos.filas[2].nombre,
          cartas: [
            'corazones-1',
            'corazones-10',
            'corazones-13',
            'corazones-9',
            'corazones-8',
            'corazones-7',
          ],
        },
      ],
    },
    baza: baza(
      E.schafkopf.baza.descripcion,
      CUATRO,
      ['picas-1', 'picas-13', 'corazones-7', 'picas-10'],
      'corazones',
      2,
      E.schafkopf.baza.porque,
      E.schafkopf.baza.textoTriunfo,
    ),
  },

  sheepshead: {
    triunfos: {
      tipo: 'jugadas',
      descripcion: E.sheepshead.triunfos.descripcion,
      filas: [
        {
          nombre: E.sheepshead.triunfos.filas[0].nombre,
          cartas: ['treboles-12', 'picas-12', 'corazones-12', 'diamantes-12'],
        },
        {
          nombre: E.sheepshead.triunfos.filas[1].nombre,
          cartas: ['treboles-11', 'picas-11', 'corazones-11', 'diamantes-11'],
        },
        {
          nombre: E.sheepshead.triunfos.filas[2].nombre,
          cartas: [
            'diamantes-1',
            'diamantes-10',
            'diamantes-13',
            'diamantes-9',
            'diamantes-8',
            'diamantes-7',
          ],
        },
      ],
    },
    baza: baza(
      E.sheepshead.baza.descripcion,
      T.ayuda.asientos.cinco,
      ['treboles-1', 'treboles-10', 'diamantes-7', 'treboles-13', 'picas-11'],
      'diamantes',
      4,
      E.sheepshead.baza.porque,
      E.sheepshead.baza.textoTriunfo,
    ),
  },

  tysiacha: {
    valores: valores(E.tysiacha.valores.descripcion, [
      ['picas-1', 11],
      ['picas-10', 10],
      ['picas-13', 4],
      ['picas-12', 3],
      ['picas-11', 2],
      ['picas-9', 0],
    ]),
    matrimonios: {
      tipo: 'jugadas',
      descripcion: E.tysiacha.matrimonios.descripcion,
      filas: [
        {
          nombre: E.tysiacha.matrimonios.filas[0].nombre,
          cartas: ['corazones-13', 'corazones-12'],
        },
        {
          nombre: E.tysiacha.matrimonios.filas[1].nombre,
          cartas: ['diamantes-13', 'diamantes-12'],
        },
        { nombre: E.tysiacha.matrimonios.filas[2].nombre, cartas: ['treboles-13', 'treboles-12'] },
        { nombre: E.tysiacha.matrimonios.filas[3].nombre, cartas: ['picas-13', 'picas-12'] },
      ],
      nota: E.tysiacha.matrimonios.nota,
    },
    baza: baza(
      E.tysiacha.baza.descripcion,
      TRES,
      ['picas-10', 'picas-1', 'corazones-1'],
      undefined,
      1,
      E.tysiacha.baza.porque,
    ),
  },

  piquet: {
    declaraciones: {
      tipo: 'jugadas',
      descripcion: E.piquet.declaraciones.descripcion,
      filas: [
        {
          nombre: E.piquet.declaraciones.filas[0].nombre,
          cartas: ['corazones-1', 'corazones-13', 'corazones-11', 'corazones-9', 'corazones-7'],
        },
        {
          nombre: E.piquet.declaraciones.filas[1].nombre,
          cartas: ['picas-9', 'picas-10', 'picas-11', 'picas-12', 'picas-13'],
        },
        {
          nombre: E.piquet.declaraciones.filas[2].nombre,
          cartas: ['picas-12', 'corazones-12', 'diamantes-12', 'treboles-12'],
        },
        {
          nombre: E.piquet.declaraciones.filas[3].nombre,
          cartas: ['picas-1', 'corazones-1', 'diamantes-1'],
        },
      ],
    },
    baza: baza(
      E.piquet.baza.descripcion,
      DOS,
      ['diamantes-13', 'diamantes-1'],
      undefined,
      1,
      E.piquet.baza.porque,
    ),
  },

  ecarte: {
    orden: {
      tipo: 'cartas',
      descripcion: E.ecarte.orden.descripcion,
      cartas: [
        { id: 'picas-13', etiqueta: E.ecarte.orden.cartas[0].etiqueta },
        { id: 'picas-12', etiqueta: E.ecarte.orden.cartas[1].etiqueta },
        { id: 'picas-11', etiqueta: E.ecarte.orden.cartas[2].etiqueta },
        { id: 'picas-1', etiqueta: E.ecarte.orden.cartas[3].etiqueta },
        { id: 'picas-10', etiqueta: E.ecarte.orden.cartas[4].etiqueta },
        { id: 'picas-9', etiqueta: E.ecarte.orden.cartas[5].etiqueta },
      ],
    },
    baza: baza(
      E.ecarte.baza.descripcion,
      DOS,
      ['corazones-1', 'corazones-11'],
      'treboles',
      1,
      E.ecarte.baza.porque,
    ),
  },

  butifarra: {
    valoresButifarra: valores(E.butifarra.valoresButifarra.descripcion, [
      ['oros-9', 5],
      ['oros-1', 4],
      ['oros-12', 3],
      ['oros-11', 2],
      ['oros-10', 1],
    ]),
    baza: baza(
      E.butifarra.baza.descripcion,
      PAREJAS,
      ['bastos-1', 'bastos-9', 'bastos-12', 'bastos-2'],
      'espadas',
      1,
      E.butifarra.baza.porque,
    ),
  },

  manilla: {
    valoresManilla: valores(E.manilla.valoresManilla.descripcion, [
      ['copas-9', 5],
      ['copas-1', 4],
      ['copas-12', 3],
      ['copas-11', 2],
      ['copas-10', 1],
    ]),
    baza: baza(
      E.manilla.baza.descripcion,
      PAREJAS,
      ['oros-1', 'oros-9', 'copas-2', 'oros-3'],
      'copas-4',
      2,
      E.manilla.baza.porque,
    ),
    puntuacion: {
      tipo: 'tabla',
      descripcion: E.manilla.puntuacion.descripcion,
      titulo: E.manilla.puntuacion.titulo,
      filas: [
        [E.manilla.puntuacion.filas[0][0], E.manilla.puntuacion.filas[0][1]],
        [E.manilla.puntuacion.filas[1][0], E.manilla.puntuacion.filas[1][1]],
        [E.manilla.puntuacion.filas[2][0], E.manilla.puntuacion.filas[2][1]],
        [E.manilla.puntuacion.filas[3][0], E.manilla.puntuacion.filas[3][1]],
      ],
    },
  },
  cuarentaYTres: {
    baza: baza(
      E.cuarentaYTres.baza.descripcion,
      TRES,
      ['copas-1', 'espadas-2', 'copas-3'],
      'espadas-4',
      1,
      E.cuarentaYTres.baza.porque,
    ),
    cambio: {
      tipo: 'tabla',
      descripcion: E.cuarentaYTres.cambio.descripcion,
      titulo: E.cuarentaYTres.cambio.titulo,
      filas: [
        [E.cuarentaYTres.cambio.filas[0][0], E.cuarentaYTres.cambio.filas[0][1]],
        [E.cuarentaYTres.cambio.filas[1][0], E.cuarentaYTres.cambio.filas[1][1]],
        [E.cuarentaYTres.cambio.filas[2][0], E.cuarentaYTres.cambio.filas[2][1]],
        [E.cuarentaYTres.cambio.filas[3][0], E.cuarentaYTres.cambio.filas[3][1]],
        [E.cuarentaYTres.cambio.filas[4][0], E.cuarentaYTres.cambio.filas[4][1]],
      ],
    },
    liquidacion: {
      tipo: 'tabla',
      descripcion: E.cuarentaYTres.liquidacion.descripcion,
      titulo: E.cuarentaYTres.liquidacion.titulo,
      filas: [
        [E.cuarentaYTres.liquidacion.filas[0][0], E.cuarentaYTres.liquidacion.filas[0][1]],
        [E.cuarentaYTres.liquidacion.filas[1][0], E.cuarentaYTres.liquidacion.filas[1][1]],
      ],
    },
  },
};
