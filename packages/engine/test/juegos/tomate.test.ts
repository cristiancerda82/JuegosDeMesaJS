import { describe, expect, it } from 'vitest';
import type { IdCarta } from '../../src/baraja/cartas';
import {
  CONFIG_TOMATE_POR_DEFECTO,
  tomate,
  type AccionTomate,
  type ConfigTomate,
  type EstadoTomate,
} from '../../src/juegos/tomate';
import { aplicar } from '../../src/motor/aplicar';
import { describirContrato } from '../contrato/verificar-contrato';

// ── Utilidades ───────────────────────────────────────────────────────────────

function nueva(config: Partial<ConfigTomate> = {}, semilla = 't'): EstadoTomate {
  const r = tomate.crear({ ...CONFIG_TOMATE_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

function hacer(e: EstadoTomate, accion: AccionTomate): EstadoTomate {
  const r = aplicar(tomate, e, e.turno, accion);
  if (!r.ok) throw new Error(`${JSON.stringify(accion)} de ${e.turno}: ${r.error}`);
  return r.valor;
}

const tipos = (e: EstadoTomate) => tomate.accionesLegales(e, e.turno).map((a) => a.tipo);

/** Quien da mira sus cartas y cada uno decide, desde la mano. */
function decidir(e: EstadoTomate, ...decisiones: boolean[]): EstadoTomate {
  e = hacer(e, { tipo: 'mirar' });
  for (const juega of decisiones) e = hacer(e, { tipo: juega ? 'jugar' : 'pasar' });
  return e;
}

/** Juega la primera carta legal hasta que termina la mano. */
function hastaFinDeMano(e: EstadoTomate): EstadoTomate {
  const manos = e.resultadosManos.length;
  while (e.resultadosManos.length === manos) e = hacer(e, tomate.accionesLegales(e, e.turno)[0]!);
  return e;
}

/** Bazas armadas a mano con 3 jugadores (da el 2): juegan los asientos con mano, triunfo oros. */
function enJuego(manos: IdCarta[][], parcial: Partial<EstadoTomate> = {}): EstadoTomate {
  const e = nueva({ jugadores: 3 });
  return {
    ...e,
    fase: 'jugar',
    turno: 0,
    manos,
    triunfo: 'oros',
    juega: manos.map((m) => m.length > 0),
    ...parcial,
  };
}

// ── Reparto y muestra ────────────────────────────────────────────────────────

describe('reparto y muestra', () => {
  it('con 5: 3 cartas cada uno, la muestra a la vista, 24 en el mazo y 3 en el plato', () => {
    const e = nueva();
    expect(e.manos.map((m) => m.length)).toEqual([3, 3, 3, 3, 3]);
    expect(e.muestra).not.toBeNull();
    expect(e.triunfo).toBe(e.muestra!.split('-')[0]);
    expect(e.mazo).toHaveLength(24);
    expect(e.plato).toBe(3);
    expect(e.repartidor).toBe(4);
    expect(e.fichas[4]).toBe(27);
    expect(e.fase).toBe('muestra');
    expect(tipos(e)).toEqual(['tomarMuestra', 'mirar']);
  });

  it('quien da no ve sus cartas hasta decidir si toma la muestra', () => {
    const e = nueva();
    expect(tomate.vistaDe(e, 4).miMano).toEqual([]);
    expect(tomate.vistaDe(hacer(e, { tipo: 'mirar' }), 4).miMano).toEqual(e.manos[4]);
  });

  it('tomar la muestra: 4 cartas, se descarta de una y juega por obligación', () => {
    let e = nueva();
    const muestra = e.muestra!;
    e = hacer(e, { tipo: 'tomarMuestra' });
    expect(e.manos[4]).toHaveLength(4);
    expect(e.manos[4]).toContain(muestra);
    expect(e.muestra).toBeNull();
    expect(e.juega[4]).toBe(true);
    expect(tipos(e)).toEqual(['descartar', 'descartar', 'descartar', 'descartar']);
    const tira = e.manos[4]![0]!;
    e = hacer(e, { tipo: 'descartar', carta: tira });
    expect(e.manos[4]).toHaveLength(3);
    expect(e.fase).toBe('decidir');
    expect(e.turno).toBe(0);
    // Deciden los demás y quien da ya no decide.
    for (let i = 0; i < 4; i++) e = hacer(e, { tipo: 'pasar' });
    expect(e.fase).toBe('baceta');
    expect(JSON.stringify(tomate.vistaDe(e, 0))).not.toContain(tira);
  });

  it('rechaza configuraciones fuera de rango', () => {
    expect(tomate.crear({ ...CONFIG_TOMATE_POR_DEFECTO, jugadores: 7 } as never, 'x').ok).toBe(
      false,
    );
    expect(tomate.crear({ ...CONFIG_TOMATE_POR_DEFECTO, manos: 10 } as never, 'x').ok).toBe(false);
  });
});

// ── Jugar o pasar y la baceta ────────────────────────────────────────────────

describe('jugar o pasar', () => {
  it('nadie juega: el plato pasa entero a la mano siguiente', () => {
    let e = decidir(nueva(), false, false, false, false, false);
    const r = e.resultadosManos[0]!;
    expect(r.fin).toBe('nadie');
    expect(r.cobrado).toEqual([0, 0, 0, 0, 0]);
    expect(e.plato).toBe(6);
    expect(e.repartidor).toBe(0);
    e = hacer(e, { tipo: 'mirar' });
    expect(e.turno).toBe(1);
  });

  it('juegan dos o más: a las bazas, sale el primero que juega desde la mano', () => {
    const e = decidir(nueva(), false, true, false, true, false);
    expect(e.fase).toBe('jugar');
    expect(e.turno).toBe(1);
  });
});

describe('la baceta', () => {
  it('juega uno solo: pregunta a los que pasaron, desde la mano', () => {
    let e = decidir(nueva(), false, false, true, false, false);
    expect(e.fase).toBe('baceta');
    expect(e.turno).toBe(0);
    e = hacer(e, { tipo: 'dejarBaceta' });
    expect(e.turno).toBe(1);
  });

  it('nadie toma la baceta: el que juega cobra el plato entero', () => {
    let e = decidir(nueva(), false, false, true, false, false);
    for (let i = 0; i < 4; i++) e = hacer(e, { tipo: 'dejarBaceta' });
    const r = e.resultadosManos[0]!;
    expect(r.fin).toBe('sinBaceta');
    expect(r.cobrado[2]).toBe(3);
    expect(e.fichas[2]).toBe(33);
  });

  it('tomar la baceta: juega con las 3 de arriba del mazo', () => {
    let e = decidir(nueva(), false, false, true, false, false);
    const baceta = e.mazo.slice(0, 3);
    e = hacer(e, { tipo: 'dejarBaceta' });
    e = hacer(e, { tipo: 'tomarBaceta' });
    expect(e.baceta).toBe(1);
    expect(e.manos[1]).toEqual(baceta);
    expect(e.juega[1]).toBe(true);
    expect(e.fase).toBe('jugar');
    expect(e.turno).toBe(1);
  });

  it('para la mesa: quien la toma no cobra y su parte queda en el plato', () => {
    // Juega el 0 solo y el 1 toma la baceta; el 0 hace 1 baza y la baceta 2.
    let e = enJuego([['oros-1', 'copas-2', 'copas-4'], ['oros-3', 'copas-1', 'copas-3'], []], {
      baceta: 1,
      plato: 3,
      platoMano: 3,
    });
    e = hastaFinDeMano(e);
    const r = e.resultadosManos.at(-1)!;
    expect(r.bazas).toEqual([1, 2, 0]);
    expect(r.cobrado).toEqual([1, 0, 0]);
    expect(r.tomate).toEqual([0, 0, 0]);
    expect(e.plato).toBe(2 + 3);
  });

  it('para sí: quien la toma cobra y paga como uno más', () => {
    let e = enJuego([['oros-1', 'oros-3', 'oros-12'], ['copas-1', 'copas-3', 'copas-12'], []], {
      config: { ...CONFIG_TOMATE_POR_DEFECTO, jugadores: 3, baceta: 'propia' },
      baceta: 1,
      plato: 3,
      platoMano: 3,
    });
    e = hastaFinDeMano(e);
    const r = e.resultadosManos.at(-1)!;
    expect(r.bazas).toEqual([3, 0, 0]);
    expect(r.cobrado[0]).toBe(3);
    expect(r.tomate[1]).toBe(3);
  });
});

// ── Bazas y cobro ────────────────────────────────────────────────────────────

describe('bazas, cobro y tomate', () => {
  it('sin el palo, hay que fallar con triunfo', () => {
    const e = enJuego([
      ['copas-7', 'bastos-2', 'bastos-4'],
      ['oros-2', 'espadas-4', 'espadas-5'],
      [],
    ]);
    const tras = hacer(e, { tipo: 'carta', carta: 'copas-7' });
    expect(tomate.accionesLegales(tras, 1)).toEqual([{ tipo: 'carta', carta: 'oros-2' }]);
  });

  it('con un plato de 9: 2, 1 y 0 bazas cobran 6, 3 y 0, y el tercero paga 9', () => {
    // Sale el 0 con el As de oros, luego el 3 de oros, y el 1 gana la última.
    let e = enJuego(
      [
        ['oros-1', 'oros-3', 'copas-2'],
        ['oros-2', 'oros-4', 'copas-1'],
        ['oros-5', 'oros-6', 'copas-4'],
      ],
      { plato: 9, platoMano: 9 },
    );
    e = hastaFinDeMano(e);
    const r = e.resultadosManos.at(-1)!;
    expect(r.bazas).toEqual([2, 1, 0]);
    expect(r.cobrado).toEqual([6, 3, 0]);
    expect(r.tomate).toEqual([0, 0, 9]);
    expect(e.plato).toBe(9 + 3);
  });

  it('quien tomó la muestra necesita 2 bazas', () => {
    let e = enJuego([['oros-1', 'copas-2', 'copas-4'], [], ['oros-3', 'copas-1', 'copas-3']], {
      tomoMuestra: true,
      plato: 3,
      platoMano: 3,
    });
    e = hastaFinDeMano(e);
    const r = e.resultadosManos.at(-1)!;
    expect(r.bazas[2]).toBe(2);
    expect(r.tomate[2]).toBe(0);

    let otra = enJuego([['oros-3', 'copas-1', 'copas-3'], [], ['oros-1', 'copas-2', 'copas-4']], {
      tomoMuestra: true,
      plato: 3,
      platoMano: 3,
    });
    otra = hastaFinDeMano(otra);
    const r2 = otra.resultadosManos.at(-1)!;
    expect(r2.bazas[2]).toBe(1);
    expect(r2.cobrado[2]).toBe(1);
    expect(r2.tomate[2]).toBe(3);
  });

  it('partidas completas de 3 a 6 terminan, y las fichas y el plato suman lo de siempre', () => {
    for (const jugadores of [3, 4, 5, 6] as const) {
      let e = nueva({ jugadores, manos: 20 }, `completa-${jugadores}`);
      for (let i = 0; tomate.resultado(e) === null && i < 5_000; i++) {
        const l = tomate.accionesLegales(e, e.turno);
        e = hacer(e, l[i % l.length]!);
      }
      expect(tomate.resultado(e)).not.toBeNull();
      expect(e.fichas.reduce((s, f) => s + f, 0) + e.plato).toBe(30 * jugadores);
    }
  });
});

describirContrato(tomate, {
  configs: [
    CONFIG_TOMATE_POR_DEFECTO,
    { jugadores: 3, manos: 6, baceta: 'mesa' },
    { jugadores: 4, manos: 6, baceta: 'propia' },
    { jugadores: 6, manos: 6, baceta: 'mesa' },
  ],
  // La muestra está a la vista y las cartas de la última baza ya se vieron.
  cartasOcultas: (e, asiento) => {
    const vistas = new Set<string>([
      ...(e.muestra === null ? [] : [e.muestra]),
      ...(e.muestraTomada === null ? [] : [e.muestraTomada]),
      ...(e.ultimaBaza?.cartas.map((j) => j.carta) ?? []),
    ]);
    return [
      ...e.mazo,
      ...e.descartes,
      ...e.manos.flatMap((m, a) => (a === asiento ? [] : m)),
    ].filter((c) => !vistas.has(c));
  },
  pasosMaximos: 400,
  ejecuciones: 30,
});
