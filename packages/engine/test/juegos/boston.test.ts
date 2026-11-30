import { describe, expect, it } from 'vitest';
import type { IdCarta } from '../../src/baraja/cartas';
import {
  boston,
  CONFIG_BOSTON_POR_DEFECTO,
  ganadoraBoston,
  type AccionBoston,
  type ConfigBoston,
  type EstadoBoston,
} from '../../src/juegos/boston';
import { aplicar } from '../../src/motor/aplicar';
import { describirContrato } from '../contrato/verificar-contrato';

/** Cartas en notación corta: «13c» es el Rey de corazones; p, c, d y t, picas, corazones… */
function c(texto: string): IdCarta[] {
  if (texto === '') return [];
  const palos: Record<string, string> = {
    p: 'picas',
    c: 'corazones',
    d: 'diamantes',
    t: 'treboles',
  };
  return texto.split(' ').map((t) => `${palos[t.at(-1)!]}-${Number(t.slice(0, -1))}` as IdCarta);
}

function nueva(config: Partial<ConfigBoston> = {}, semilla = 'b'): EstadoBoston {
  const r = boston.crear({ ...CONFIG_BOSTON_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

function hacer(e: EstadoBoston, accion: AccionBoston): EstadoBoston {
  const r = aplicar(boston, e, e.turno, accion);
  if (!r.ok) throw new Error(`${JSON.stringify(accion)} de ${e.turno}: ${r.error}`);
  return r.valor;
}

const decir = (e: EstadoBoston, ...dichos: AccionBoston['tipo'][]) =>
  dichos.reduce((s, d) => hacer(s, { tipo: d } as AccionBoston), e);
const tipos = (e: EstadoBoston) => boston.accionesLegales(e, e.turno).map((a) => a.tipo);

/** Una mano en la fase de bazas con un contrato, a falta de la última baza. */
function ultimaBaza(
  contrato: EstadoBoston['contrato'],
  bazas: number[],
  ultimas: IdCarta[][],
  plato = 20,
): EstadoBoston {
  return {
    ...nueva({ manos: 4 }),
    fase: 'bazas',
    contrato,
    dichos: ['pido', 'paso', 'paso', 'paso'],
    triunfo: 'picas',
    cartaTriunfo: null,
    manos: ultimas,
    mesa: [],
    turno: 0,
    bazas,
    plato,
    saldos: [0, 0, 0, 0],
  };
}

// ── Reparto y el boston ──────────────────────────────────────────────────────

describe('reparto y el boston', () => {
  it('13 cartas a cada uno; la del triunfo es la última del que reparte, y el plato tiene 20', () => {
    const e = nueva();
    expect(e.manos.map((m) => m.length)).toEqual([13, 13, 13, 13]);
    expect(e.repartidor).toBe(3);
    expect(e.manos[3]).toContain(e.cartaTriunfo);
    expect(e.cartaTriunfo!.startsWith(e.triunfo)).toBe(true);
    expect(e.plato).toBe(20);
    expect(e.saldos).toEqual([-4, -4, -4, -8]);
    expect(e.turno).toBe(0);
    expect(tipos(e)).toEqual(['paso', 'pido', 'independencia']);
  });

  it('el boston (la Jota de diamantes) gana a la Reina de triunfo', () => {
    const mesa = [
      { asiento: 0, carta: c('5p')[0]! },
      { asiento: 1, carta: c('7p')[0]! },
      { asiento: 2, carta: c('12p')[0]! },
      { asiento: 3, carta: c('11d')[0]! },
    ];
    expect(ganadoraBoston(mesa, 'picas').asiento).toBe(3);
  });

  it('con triunfo de diamantes, el boston es la Jota de corazones', () => {
    const mesa = [
      { asiento: 0, carta: c('1d')[0]! },
      { asiento: 1, carta: c('11c')[0]! },
    ];
    expect(ganadoraBoston(mesa, 'diamantes').asiento).toBe(1);
    // Y la Jota de diamantes es un triunfo como los demás.
    expect(
      ganadoraBoston(
        [
          { asiento: 0, carta: c('11d')[0]! },
          { asiento: 1, carta: c('12d')[0]! },
        ],
        'diamantes',
      ).asiento,
    ).toBe(1);
  });

  it('el boston se juega como triunfo: sirve para seguir una salida de triunfo', () => {
    const e: EstadoBoston = {
      ...ultimaBaza(
        { tipo: 'pido', declarante: 0, sosten: null },
        [0, 0, 0, 0],
        [c('3t'), c('11d 4p 5c'), c(''), c('')],
      ),
      mesa: [{ asiento: 0, carta: c('2p')[0]! }],
      turno: 1,
    };
    expect(
      boston
        .accionesLegales(e, 1)
        .map((a) => (a as { carta: string }).carta)
        .sort(),
    ).toEqual(c('11d 4p').sort());
  });
});

// ── Hablar ───────────────────────────────────────────────────────────────────

describe('hablar', () => {
  it('sostener un pido forma bando de 8 bazas', () => {
    const e = decir(nueva(), 'pido', 'sostengo');
    expect(e.contrato).toEqual({ tipo: 'pido', declarante: 0, sosten: 1 });
    expect(tipos(e)).toEqual(['paso', 'independencia']);
  });

  it('la independencia anula el pido y los demás solo pueden pasar', () => {
    let e = decir(nueva(), 'pido', 'independencia');
    expect(e.contrato).toEqual({ tipo: 'independencia', declarante: 1 });
    expect(tipos(e)).toEqual(['paso']);
    e = decir(e, 'paso', 'paso');
    expect(e.fase).toBe('bazas');
    expect(e.turno).toBe(0);
  });

  it('si todos pasan, el mismo vuelve a repartir y el plato no cambia', () => {
    const antes = nueva();
    const e = decir(antes, 'paso', 'paso', 'paso', 'paso');
    expect(e.repartidor).toBe(3);
    expect(e.repartos).toBe(1);
    expect(e.fase).toBe('hablar');
    expect(e.plato).toBe(20);
    expect(e.saldos).toEqual(antes.saldos);
    expect(e.manos).not.toEqual(antes.manos);
    expect(e.manosJugadas).toBe(0);
  });
});

// ── Bazas ────────────────────────────────────────────────────────────────────

describe('bazas', () => {
  it('sin el palo de salida se echa cualquier carta, sin obligación de fallar', () => {
    const e: EstadoBoston = {
      ...ultimaBaza(
        { tipo: 'pido', declarante: 0, sosten: null },
        [0, 0, 0, 0],
        [c('3t'), c('4p 5d'), c(''), c('')],
      ),
      mesa: [{ asiento: 0, carta: c('9c')[0]! }],
      turno: 1,
    };
    expect(boston.accionesLegales(e, 1)).toHaveLength(2);
  });

  it('hay que seguir el palo', () => {
    const e: EstadoBoston = {
      ...ultimaBaza(
        { tipo: 'pido', declarante: 0, sosten: null },
        [0, 0, 0, 0],
        [c('3t'), c('4c 5p 1d'), c(''), c('')],
      ),
      mesa: [{ asiento: 0, carta: c('9c')[0]! }],
      turno: 1,
    };
    expect(boston.accionesLegales(e, 1)).toEqual([{ tipo: 'jugar', carta: 'corazones-4' }]);
  });
});

// ── Fichas ───────────────────────────────────────────────────────────────────

/** Juega la última baza: gana el 0 con el As de picas (triunfo). */
const cerrar = (e: EstadoBoston) =>
  [0, 1, 2, 3].reduce((s, a) => hacer(s, { tipo: 'jugar', carta: s.manos[a]![0]! }), e);
const ULTIMAS = [c('1p'), c('2c'), c('3c'), c('4c')];

describe('fichas y plato', () => {
  it('pido con 7 bazas: el plato y 2 de cada uno de los otros tres', () => {
    const tras = cerrar(
      ultimaBaza({ tipo: 'pido', declarante: 0, sosten: null }, [6, 2, 2, 2], ULTIMAS),
    );
    const r = tras.resultadosManos[0]!;
    expect(r).toMatchObject({
      bazasBando: 7,
      pedidas: 5,
      cumple: true,
      platoAntes: 20,
      platoTras: 0,
    });
    expect(r.fichasMano).toEqual([26, -2, -2, -2]);
  });

  it('pido fallado con 3 bazas: dobla el plato y paga 2 a cada uno', () => {
    const tras = cerrar(
      ultimaBaza({ tipo: 'pido', declarante: 0, sosten: null }, [2, 4, 3, 3], ULTIMAS),
    );
    const r = tras.resultadosManos[0]!;
    expect(r).toMatchObject({ bazasBando: 3, cumple: false, platoTras: 40 });
    expect(r.fichasMano).toEqual([-26, 2, 2, 2]);
    // El plato sigue lleno: la mano siguiente no lleva posturas.
    expect(tras.plato).toBe(40);
  });

  it('sostengo: 8 bazas entre los dos, el plato a medias y una por baza de más', () => {
    const tras = cerrar(
      ultimaBaza({ tipo: 'pido', declarante: 0, sosten: 2 }, [5, 1, 3, 3], ULTIMAS),
    );
    const r = tras.resultadosManos[0]!;
    expect(r).toMatchObject({ bando: [0, 2], bazasBando: 9, pedidas: 8, cumple: true });
    expect(r.fichasMano).toEqual([12, -2, 12, -2]);
  });

  it('independencia cumplida: el plato y 10 de cada uno', () => {
    const tras = cerrar(
      ultimaBaza({ tipo: 'independencia', declarante: 0 }, [8, 2, 1, 1], ULTIMAS),
    );
    expect(tras.resultadosManos[0]!.fichasMano).toEqual([50, -10, -10, -10]);
  });

  it('independencia fallada: dobla el plato y paga 10 a cada uno', () => {
    const tras = cerrar(
      ultimaBaza({ tipo: 'independencia', declarante: 0 }, [6, 2, 2, 2], ULTIMAS),
    );
    expect(tras.resultadosManos[0]!.fichasMano).toEqual([-50, 10, 10, 10]);
  });

  it('capote: 16 de cada uno además del plato', () => {
    const tras = cerrar(
      ultimaBaza({ tipo: 'pido', declarante: 0, sosten: null }, [12, 0, 0, 0], ULTIMAS),
    );
    const r = tras.resultadosManos[0]!;
    expect(r.capote).toBe(true);
    expect(r.fichasMano).toEqual([68, -16, -16, -16]);
  });

  it('las fichas no se crean ni se pierden: los saldos y el plato suman cero', () => {
    let e = nueva({ manos: 4 }, 'suma');
    const g = boston;
    for (let i = 0; i < 2000 && g.resultado(e) === null; i++) {
      const acciones = g.accionesLegales(e, e.turno);
      e = g.transicion(e, e.turno, acciones[i % acciones.length]!);
      expect(e.saldos.reduce((s, x) => s + x, 0) + e.plato).toBe(0);
    }
  });
});

// ── Fin y vista ──────────────────────────────────────────────────────────────

describe('fin y vista', () => {
  it('termina tras las manos elegidas y gana quien tiene más fichas', () => {
    const e = {
      ...ultimaBaza({ tipo: 'pido', declarante: 0, sosten: null }, [6, 2, 2, 2], ULTIMAS),
      manosJugadas: 3,
    };
    const tras = cerrar(e);
    expect(tras.manosJugadas).toBe(4);
    expect(boston.resultado(tras)).toMatchObject({ ganadores: [0], empate: false });
    expect(boston.accionesLegales(tras, tras.turno)).toEqual([]);
  });

  it('cada uno ve su mano y la carta del triunfo, y solo cuántas cartas tienen los demás', () => {
    const e = nueva();
    const v = boston.vistaDe(e, 1);
    expect(v.miMano).toEqual(e.manos[1]);
    expect(v.cartaTriunfo).toBe(e.cartaTriunfo);
    expect(v.cartasEnMano).toEqual([13, 13, 13, 13]);
    const ajena = e.manos[0]!.find((x) => x !== e.cartaTriunfo)!;
    expect(JSON.stringify(v)).not.toContain(`"${ajena}"`);
  });
});

describirContrato(boston, {
  configs: [{ manos: 4 }],
  cartasOcultas: (e, asiento) => {
    const vistas = new Set<string>([
      ...(e.cartaTriunfo ? [e.cartaTriunfo] : []),
      ...(e.ultimaBaza?.cartas.map((j) => j.carta) ?? []),
    ]);
    return e.manos.flatMap((m, a) => (a === asiento ? [] : m)).filter((x) => !vistas.has(x));
  },
  pasosMaximos: 400,
});
