import { describe, expect, it } from 'vitest';
import type { IdCarta } from '../../src/baraja/cartas';
import { mejorManoOmaha } from '../../src/juegos/holdem-manos';
import {
  CONFIG_OMAHA_POR_DEFECTO,
  omaha,
  type AccionOmaha,
  type ConfigOmaha,
  type EstadoOmaha,
} from '../../src/juegos/omaha';
import { aplicar } from '../../src/motor/aplicar';
import { describirContrato } from '../contrato/verificar-contrato';

/** Cartas en notación corta: «7p» es el 7 de picas; c, d y t, corazones, diamantes y tréboles. */
function c(texto: string): IdCarta[] {
  const palos: Record<string, string> = {
    p: 'picas',
    c: 'corazones',
    d: 'diamantes',
    t: 'treboles',
  };
  const valores: Record<string, number> = { A: 1, J: 11, Q: 12, K: 13 };
  return texto.split(' ').map((t) => {
    const v = t.slice(0, -1);
    return `${palos[t.at(-1)!]}-${valores[v] ?? Number(v)}` as IdCarta;
  });
}

function nueva(config: Partial<ConfigOmaha> = {}, semilla = 'omaha'): EstadoOmaha {
  const r = omaha.crear({ ...CONFIG_OMAHA_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

function hacer(e: EstadoOmaha, accion: AccionOmaha): EstadoOmaha {
  const r = aplicar(omaha, e, e.turno, accion);
  if (!r.ok) throw new Error(`${JSON.stringify(accion)} de ${e.turno}: ${r.error}`);
  return r.valor;
}

const legales = (e: EstadoOmaha) => omaha.accionesLegales(e, e.turno);
const subidas = (e: EstadoOmaha) =>
  legales(e).flatMap((a) => (a.tipo === 'subir' ? [a.hasta] : []));

/** Igualan o pasan todos hasta el flop. */
function hastaElFlop(e: EstadoOmaha): EstadoOmaha {
  while (e.fase === 'preflop') {
    e = hacer(
      e,
      legales(e).find((a) => a.tipo === 'igualar' || a.tipo === 'pasar')!,
    );
  }
  return e;
}

describe('torneo y reparto', () => {
  it('con 4: cuatro cartas cada uno, ciegas de 1 y 2, y habla el asiento 3', () => {
    const e = nueva();
    expect(e.manos.map((m) => m.length)).toEqual([4, 4, 4, 4]);
    expect(e.apuestas).toEqual([0, 1, 2, 0]);
    expect(e.turno).toBe(3);
  });

  it('rechaza 7 jugadores y un límite desconocido', () => {
    expect(omaha.crear({ jugadores: 7, limite: 'bote' } as never, 'x').ok).toBe(false);
    expect(omaha.crear({ jugadores: 4, limite: 'fijo' } as never, 'x').ok).toBe(false);
  });
});

describe('la jugada: dos propias y tres comunes', () => {
  it('cuatro corazones en la mano y uno en la mesa no son color', () => {
    const m = mejorManoOmaha(c('2c 5c 9c Jc'), c('Kc 3p 7d 8t Qp'));
    expect(m.categoria).not.toBe('color');
  });

  it('con cuatro reyes en la mesa, la jugada usa dos propias: full de reyes con sietes', () => {
    const m = mejorManoOmaha(c('Ap Qp 7c 7d'), c('Kp Kc Kd Kt 2p'));
    expect(m.categoria).toBe('full');
    expect(m.cartas.filter((x) => x.endsWith('-7'))).toHaveLength(2);
  });

  it('siempre dos propias y tres comunes', () => {
    const propias = c('Ap Ac 9d 8t');
    const comunes = c('Ad 2p 3c 4d 5t');
    const m = mejorManoOmaha(propias, comunes);
    expect(m.cartas.filter((x) => propias.includes(x))).toHaveLength(2);
    expect(m.cartas.filter((x) => comunes.includes(x))).toHaveLength(3);
  });

  it('gana la escalera al trío en el showdown', () => {
    let e = nueva({ jugadores: 2 });
    e = hastaElFlop(e);
    e = {
      ...e,
      manos: [c('9p 10c 2d 2t'), c('Kp Kc 3d 4t')],
      comunes: c('Jd Qt Kd'),
      mazo: [
        ...c('5p 6c'),
        ...e.mazo.filter((x) => !c('9p 10c 2d 2t Kp Kc 3d 4t Jd Qt Kd 5p 6c').includes(x)),
      ],
    };
    while (e.resultadosManos.length === 0) e = hacer(e, { tipo: 'pasar' });
    const r = e.resultadosManos[0]!;
    expect(r.botes[0]!.ganadores).toEqual([0]);
    expect(r.ensenadas.find((m) => m.asiento === 0)!.categoria).toBe('escalera');
  });
});

describe('límite del bote', () => {
  it('antes del flop, el primero puede subir hasta 7 con ciegas de 1 y 2', () => {
    expect(Math.max(...subidas(nueva()))).toBe(7);
  });

  it('con un bote de 100 y nadie apostado, se apuesta como mucho 100', () => {
    let e = hastaElFlop(nueva({ jugadores: 2 }));
    e = { ...e, aportado: [50, 50], fichas: [500, 500] };
    expect(Math.max(...subidas(e))).toBe(100);
  });

  it('tras apostar 100 con un bote de 100, el siguiente sube como mucho hasta 400', () => {
    let e = hastaElFlop(nueva({ jugadores: 2 }));
    e = { ...e, aportado: [50, 50], fichas: [500, 500] };
    e = hacer(e, { tipo: 'subir', hasta: 100 });
    expect(Math.max(...subidas(e))).toBe(400);
  });

  it('sin límite, todas las fichas', () => {
    const e = nueva({ limite: 'sin' });
    expect(Math.max(...subidas(e))).toBe(100);
  });
});

describe('partidas y vista', () => {
  it('partidas completas de 2 a 6 terminan con un ganador', () => {
    for (const jugadores of [2, 3, 4, 5, 6] as const) {
      let e = nueva({ jugadores }, `completa-${jugadores}`);
      for (let i = 0; omaha.resultado(e) === null && i < 20_000; i++)
        e = hacer(e, legales(e).at(-1)!);
      expect(omaha.resultado(e)!.ganadores).toHaveLength(1);
      expect(e.fichas.reduce((s, f) => s + f, 0)).toBe(100 * jugadores);
    }
  });

  it('la vista enseña las cuatro cartas propias y no las ajenas', () => {
    const e = nueva();
    const v = omaha.vistaDe(e, 0);
    expect(v.miMano).toHaveLength(4);
    expect(v.cartasEnMano).toEqual([4, 4, 4, 4]);
    const texto = JSON.stringify(v);
    for (const x of e.manos[1]!) expect(texto).not.toContain(`"${x}"`);
  });
});

describirContrato(omaha, {
  configs: [
    CONFIG_OMAHA_POR_DEFECTO,
    { jugadores: 2, limite: 'sin' },
    { jugadores: 6, limite: 'bote' },
  ],
  // Cada mano se baraja entera: lo enseñado en manos anteriores vuelve al mazo.
  cartasOcultas: (e, asiento) => {
    const vistas = new Set<string>(
      e.resultadosManos.flatMap((r) => [...r.comunes, ...r.ensenadas.flatMap((m) => m.cartas)]),
    );
    const ocultas = [...e.mazo, ...e.manos.flatMap((m, a) => (a === asiento ? [] : m))];
    return ocultas.filter((x) => !vistas.has(x) && !e.comunes.includes(x));
  },
  pasosMaximos: 300,
  ejecuciones: 30,
});
