import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { CONFIG_GUINOTE_POR_DEFECTO, guinote, type ConfigGuinote } from '../../src/juegos/guinote';
import {
  guinoteArrastrado,
  MANOS_MAXIMAS_ARRASTRADO,
  type AccionGuinoteArrastrado,
  type EstadoGuinoteArrastrado,
} from '../../src/juegos/guinote-arrastrado';
import { aplicar } from '../../src/motor/aplicar';
import { paloDe } from '../../src/motor/bazas';
import { describirContrato } from '../contrato/verificar-contrato';

const ARRASTRADO: ConfigGuinote = {
  ...CONFIG_GUINOTE_POR_DEFECTO,
  modalidad: 'arrastrado',
  jugadores: 3,
};

function nueva(jugadores: 3 | 4 | 5 = 3, semilla = 'ga'): EstadoGuinoteArrastrado {
  const r = guinoteArrastrado.crear({ ...ARRASTRADO, jugadores }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/** Estado armado a mano, de 3, con el pinte de copas y triunfo en copas salvo que se indique. */
function mesa(parcial: Partial<EstadoGuinoteArrastrado> = {}): EstadoGuinoteArrastrado {
  const config = parcial.config ?? { ...ARRASTRADO, sobrefalloLibre: false };
  const n = config.jugadores;
  return {
    azar: crearAzar('mesa'),
    repartidor: n - 1,
    pinte: 'copas-4',
    cartaTriunfo: null,
    triunfo: 'copas',
    manos: Array.from({ length: n }, () => []),
    mesa: [],
    turno: 0,
    puntos: new Array<number>(n).fill(0),
    bazas: new Array<number>(n).fill(0),
    bazasJugadas: [],
    ultimaBaza: null,
    cantes: [],
    puedeCantar: null,
    resultadosManos: [],
    totales: new Array<number>(n).fill(0),
    ...parcial,
    config,
  };
}

function jugar(e: EstadoGuinoteArrastrado, asiento: number, accion: AccionGuinoteArrastrado) {
  const r = aplicar(guinoteArrastrado, e, asiento, accion);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

const cartasLegales = (e: EstadoGuinoteArrastrado, a: number) =>
  guinoteArrastrado
    .accionesLegales(e, a)
    .flatMap((x) => (x.tipo === 'jugar' ? [x.carta] : []))
    .sort();
const cantes = (e: EstadoGuinoteArrastrado, a: number) =>
  guinoteArrastrado.accionesLegales(e, a).filter((x) => x.tipo !== 'jugar');

describe('Guiñote arrastrado: configuración y reparto', () => {
  it('con 3, 13 cartas a cada uno y el pinte, que marca el triunfo y no se juega', () => {
    const e = nueva(3);
    expect(e.manos.map((m) => m.length)).toEqual([13, 13, 13]);
    expect(e.pinte).toBeDefined();
    expect(e.triunfo).toBe(paloDe(e.pinte!));
    expect(e.manos.flat()).not.toContain(e.pinte);
    expect(e.cartaTriunfo).toBeNull();
    expect(e.turno).toBe(0);
  });

  it.each([
    [4, 10],
    [5, 8],
  ] as const)(
    'con %i, %i cartas a cada uno y la última del que reparte marca el triunfo',
    (n, c) => {
      const e = nueva(n);
      expect(e.manos.map((m) => m.length)).toEqual(new Array(n).fill(c));
      expect(e.pinte).toBeUndefined();
      expect(e.manos[e.repartidor]).toContain(e.cartaTriunfo);
      expect(e.triunfo).toBe(paloDe(e.cartaTriunfo!));
      // La carta del que reparte está a la vista de todos.
      expect(guinoteArrastrado.vistaDe(e, 0).cartaTriunfo).toBe(e.cartaTriunfo);
    },
  );

  it('el arrastrado solo con 3, 4 o 5, y el clásico solo con 2 o 4', () => {
    expect(guinote.crear({ ...ARRASTRADO, jugadores: 2 }, 'x').ok).toBe(false);
    expect(guinote.crear({ ...CONFIG_GUINOTE_POR_DEFECTO, jugadores: 3 }, 'x').ok).toBe(false);
    expect(guinote.crear({ ...CONFIG_GUINOTE_POR_DEFECTO, jugadores: 5 }, 'x').ok).toBe(false);
    for (const jugadores of [3, 4, 5] as const) {
      expect(guinote.crear({ ...ARRASTRADO, jugadores }, 'x').ok).toBe(true);
    }
  });

  it('sin modalidad, el Guiñote clásico de siempre', () => {
    const r = guinote.crear(CONFIG_GUINOTE_POR_DEFECTO, 'clasico');
    if (!r.ok) throw new Error(r.error);
    expect(r.valor.config.modalidad).toBeUndefined();
    expect(r.valor.manos.map((m) => m.length)).toEqual([6, 6]);
    expect('mazo' in r.valor).toBe(true);
  });
});

describe('Guiñote arrastrado: cantes, pinte y obligaciones', () => {
  it('la Sota canta con el Rey; el Caballo, no', () => {
    const e = mesa({
      puedeCantar: 0,
      manos: [['oros-12', 'oros-10', 'bastos-12', 'bastos-11'], ['espadas-2'], ['espadas-4']],
    });
    expect(cantes(e, 0)).toEqual([{ tipo: 'cantar', palo: 'oros' }]);
    const tras = jugar(e, 0, { tipo: 'cantar', palo: 'oros' });
    expect(tras.cantes).toEqual([{ asiento: 0, palo: 'oros', puntos: 20 }]);
    // Un cante por baza ganada.
    expect(cantes(tras, 0)).toEqual([]);
  });

  it('las cuarenta antes que las veinte', () => {
    const e = mesa({
      puedeCantar: 0,
      manos: [['copas-12', 'copas-10', 'oros-12', 'oros-10'], ['espadas-2'], ['espadas-4']],
    });
    expect(cantes(e, 0)).toEqual([{ tipo: 'cantar', palo: 'copas' }]);
  });

  it('el tute de Sotas cierra la mano y gana la partida', () => {
    const e = mesa({
      puedeCantar: 1,
      turno: 1,
      manos: [['oros-2'], ['oros-10', 'copas-10', 'espadas-10', 'bastos-10'], ['oros-4']],
    });
    expect(cantes(e, 1)).toContainEqual({ tipo: 'cantarTute' });
    const fin = jugar(e, 1, { tipo: 'cantarTute' });
    expect(fin.resultadosManos.at(-1)!.tute).toBe(1);
    expect(guinoteArrastrado.resultado(fin)).toMatchObject({ ganadores: [1], empate: false });
  });

  it('el pinte se cambia por el 7 en la primera baza, antes de echar carta', () => {
    const e = mesa({ pinte: 'copas-1', manos: [['copas-7', 'oros-2'], ['oros-3'], ['oros-4']] });
    expect(cantes(e, 0)).toEqual([{ tipo: 'cambiarSiete' }]);
    const tras = jugar(e, 0, { tipo: 'cambiarSiete' });
    expect(tras.pinte).toBe('copas-7');
    expect(tras.manos[0]).toContain('copas-1');
    // Tras una baza ya no se cambia.
    expect(cantes({ ...e, bazas: [1, 0, 0] }, 0)).toEqual([]);
  });

  it('con un pinte de 7 o menos, el cambio es con el 2', () => {
    const e = mesa({ pinte: 'copas-6', manos: [['copas-2', 'copas-7'], ['oros-3'], ['oros-4']] });
    const tras = jugar(e, 0, { tipo: 'cambiarSiete' });
    expect(tras.pinte).toBe('copas-2');
  });

  it('pisar el fallo; con el contrafallo, sin poder pisarlo, cualquier carta', () => {
    const e = mesa({
      turno: 2,
      mesa: [
        { asiento: 0, carta: 'oros-5' },
        { asiento: 1, carta: 'copas-10' },
      ],
      manos: [[], [], ['copas-12', 'copas-4', 'espadas-1']],
    });
    // La Sota de triunfo: hay que pisarla con el Rey.
    expect(cartasLegales(e, 2)).toEqual(['copas-12']);
    const sinRey = mesa({ ...e, manos: [[], [], ['copas-4', 'espadas-1']] });
    expect(cartasLegales(sinRey, 2)).toEqual(['copas-4']);
    const contrafallo = { ...sinRey, config: { ...sinRey.config, sobrefalloLibre: true } };
    expect(cartasLegales(contrafallo, 2)).toEqual(['copas-4', 'espadas-1']);
  });

  it('la última baza suma los 10 de últimas y los tantos se acumulan', () => {
    const e = mesa({
      turno: 2,
      puntos: [30, 20, 10],
      totales: [10, 10, 10],
      cantes: [{ asiento: 1, palo: 'oros', puntos: 20 }],
      mesa: [
        { asiento: 0, carta: 'oros-5' },
        { asiento: 1, carta: 'oros-1' },
      ],
      manos: [[], [], ['oros-4']],
    });
    const tras = jugar(e, 2, { tipo: 'jugar', carta: 'oros-4' });
    const r = tras.resultadosManos.at(-1)!;
    expect(r.bazas).toEqual([30, 31, 10]);
    expect(r.ultimas).toBe(1);
    expect(r.puntos).toEqual([30, 61, 10]);
    expect(r.totalesTras).toEqual([40, 71, 20]);
  });
});

describe('Guiñote arrastrado: fin de la partida', () => {
  const cierre = (totales: number[], puntos: number[]) =>
    jugar(
      mesa({
        turno: 2,
        totales: totales.map((t, a) => t - puntos[a]!),
        puntos: puntos.map((p, a) => (a === 2 ? p - 10 : p)),
        mesa: [
          { asiento: 0, carta: 'oros-4' },
          { asiento: 1, carta: 'oros-5' },
        ],
        manos: [[], [], ['oros-6']],
      }),
      2,
      { tipo: 'jugar', carta: 'oros-6' },
    );

  it('termina al alcanzar la meta y gana el de más tantos', () => {
    const fin = cierre([105, 90, 40], [60, 50, 20]);
    expect(guinoteArrastrado.resultado(fin)).toMatchObject({ ganadores: [0], empate: false });
  });

  it('con empate en lo más alto se juega otra mano', () => {
    const sigue = cierre([110, 110, 60], [60, 60, 10]);
    expect(guinoteArrastrado.resultado(sigue)).toBeNull();
    expect(sigue.resultadosManos).toHaveLength(1);
    expect(sigue.manos.map((m) => m.length)).toEqual([13, 13, 13]);
    expect(sigue.repartidor).toBe(0);
  });

  it(`tras ${MANOS_MAXIMAS_ARRASTRADO} manos con empate arriba, la partida es empate`, () => {
    const previas = Array.from({ length: MANOS_MAXIMAS_ARRASTRADO - 1 }, () => ({
      bazas: [0, 0, 0],
      cantes: [0, 0, 0],
      ultimas: 0,
      puntos: [0, 0, 0],
      totalesTras: [0, 0, 0],
    }));
    const e = mesa({
      turno: 2,
      resultadosManos: previas,
      totales: [50, 50, 0],
      // El 1 gana la última baza (el 5 de oros) y sus 10: 120 y 120.
      puntos: [70, 60, 0],
      mesa: [
        { asiento: 0, carta: 'oros-4' },
        { asiento: 1, carta: 'oros-5' },
      ],
      manos: [[], [], ['bastos-6']],
    });
    const fin = jugar(e, 2, { tipo: 'jugar', carta: 'bastos-6' });
    expect(fin.totales).toEqual([120, 120, 0]);
    expect(guinoteArrastrado.resultado(fin)).toMatchObject({ ganadores: [], empate: true });
  });
});

describe('Guiñote arrastrado: vista', () => {
  it('no enseña las manos ajenas y sí las bazas jugadas', () => {
    let e = nueva(4, 'vista');
    const v = guinoteArrastrado.vistaDe(e, 0);
    expect(v.miMano).toEqual(e.manos[0]);
    expect(JSON.stringify(v)).not.toContain(JSON.stringify(e.manos[1]));
    for (let i = 0; i < 4; i++) {
      const a = e.turno;
      const accion = guinoteArrastrado.accionesLegales(e, a).find((x) => x.tipo === 'jugar')!;
      e = jugar(e, a, accion);
    }
    const tras = guinoteArrastrado.vistaDe(e, 0);
    expect(tras.bazasJugadas).toHaveLength(1);
    expect(tras.jugadas).toHaveLength(4);
  });
});

describirContrato(guinote, {
  configs: [
    CONFIG_GUINOTE_POR_DEFECTO,
    { ...ARRASTRADO, jugadores: 3 },
    { ...ARRASTRADO, jugadores: 4, meta: 51 },
    { ...ARRASTRADO, jugadores: 5, sobrefalloLibre: true },
  ],
  // Las manos ajenas, salvo la carta del que reparte que marcó el triunfo (está a la vista).
  cartasOcultas: (e, asiento) => [
    ...('mazo' in e ? e.mazo : []),
    ...e.manos.flatMap((m, a) =>
      a === asiento ? [] : m.filter((c) => !('cartaTriunfo' in e) || c !== e.cartaTriunfo),
    ),
  ],
  pasosMaximos: 300,
  ejecuciones: 30,
});
