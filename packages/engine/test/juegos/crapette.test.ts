import { describe, expect, it } from 'vitest';
import {
  crapette,
  LIMITE_MOVIMIENTOS,
  type AccionCrapette,
  type CartaCrapette,
  type EstadoCrapette,
} from '../../src/juegos/crapette';
import { aplicar } from '../../src/motor/aplicar';
import { describirContrato } from '../contrato/verificar-contrato';

const PALOS: Record<string, string> = { p: 'picas', c: 'corazones', d: 'diamantes', t: 'treboles' };

/** Cartas en notación corta: «13c» es el Rey de corazones del jugador 0; «13c1», del 1. */
function c(texto: string): CartaCrapette[] {
  if (texto === '') return [];
  return texto.split(' ').map((t) => {
    const m = /^(\d+)([pcdt])(\d?)$/.exec(t)!;
    return `${PALOS[m[2]!]}-${Number(m[1])}#${Number(m[3] || 0)}` as CartaCrapette;
  });
}

function nueva(semilla = 'c'): EstadoCrapette {
  const r = crapette.crear({ jugadores: 2 }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

function hacer(e: EstadoCrapette, accion: AccionCrapette): EstadoCrapette {
  const r = aplicar(crapette, e, e.turno, accion);
  if (!r.ok) throw new Error(`${JSON.stringify(accion)} de ${e.turno}: ${r.error}`);
  return r.valor;
}

const vacias = (n: number) => Array.from({ length: n }, () => [] as CartaCrapette[]);

/** Una mesa a mano: turno del 0, sin nada más que lo que se dé. */
function mesa(parcial: Partial<EstadoCrapette>): EstadoCrapette {
  return {
    ...nueva(),
    crapettes: [c('2t'), c('2t1')],
    mazos: [c('3t 4t'), c('3t1')],
    pozos: [[], []],
    vuelta: null,
    casillas: vacias(8),
    bases: vacias(8),
    turno: 0,
    movimientos: 0,
    vueltasSinBase: 0,
    ...parcial,
  };
}

const legales = (e: EstadoCrapette) => crapette.accionesLegales(e, e.turno);
const tipos = (e: EstadoCrapette) => new Set(legales(e).map((a) => a.tipo));
const destinos = (e: EstadoCrapette) =>
  legales(e).flatMap((a) => (a.tipo === 'mover' ? [`${a.desde.tipo}>${a.hacia.tipo}`] : []));

describe('reparto', () => {
  it('11 en cada crapette, 37 en cada mazo, ocho casillas con una carta y ocho bases vacías', () => {
    const e = nueva();
    expect(e.crapettes.map((x) => x.length)).toEqual([11, 11]);
    expect(e.mazos.map((x) => x.length)).toEqual([37, 37]);
    expect(e.casillas.map((x) => x.length)).toEqual([1, 1, 1, 1, 1, 1, 1, 1]);
    expect(e.bases.every((b) => b.length === 0)).toBe(true);
    // Cada jugador juega con su baraja: sus casillas son de su baraja.
    expect(
      e.casillas
        .slice(0, 4)
        .flat()
        .every((x) => x.endsWith('#0')),
    ).toBe(true);
    expect(
      e.casillas
        .slice(4)
        .flat()
        .every((x) => x.endsWith('#1')),
    ).toBe(true);
  });

  it('empieza quien tiene arriba de la crapette la carta más alta', () => {
    for (const s of ['a', 'b', 'c', 'd', 'e']) {
      const e = nueva(s);
      const v = e.crapettes.map((x) => Number(x.at(-1)!.split('-')[1]!.split('#')[0]));
      expect(e.turno).toBe(v[1]! > v[0]! ? 1 : 0);
    }
  });
});

describe('bases y casillas', () => {
  it('el 5 de corazones sube sobre el 4 de corazones', () => {
    const e = mesa({ crapettes: [c('5c'), c('2t1')], bases: [c('1c 2c 3c 4c'), ...vacias(7)] });
    expect(legales(e)).toEqual([
      { tipo: 'mover', desde: { tipo: 'crapette' }, hacia: { tipo: 'base', i: 0 } },
    ]);
  });

  it('sobre el 9 de picas bajan los 8 rojos, no el de tréboles', () => {
    const casillas = [c('9p'), c('8c'), c('8d'), c('8t'), ...vacias(4)];
    const e = mesa({ casillas, crapettes: [c('12p'), c('2t1')], mazos: [[], []] });
    const sobre0 = legales(e).flatMap((a) =>
      a.tipo === 'mover' &&
      a.hacia.tipo === 'casilla' &&
      a.hacia.i === 0 &&
      a.desde.tipo === 'casilla'
        ? [a.desde.i]
        : [],
    );
    expect(sobre0.sort()).toEqual([1, 2]);
  });
});

describe('cargar al rival', () => {
  it('el 9 de corazones va sobre el 8 de corazones de la crapette del rival', () => {
    const e = mesa({
      crapettes: [c('9c'), c('8c1')],
      casillas: [c('10t'), c('10p'), ...vacias(6)].map((x, i) => (i < 2 ? x : [])),
    });
    expect(destinos(e)).toContain('crapette>crapetteRival');
  });

  it('un pozo vacío no se carga', () => {
    const e = mesa({ crapettes: [c('9c'), c('2t1')] });
    expect(destinos(e).some((d) => d.endsWith('pozoRival'))).toBe(false);
  });
});

describe('turno, mazo y pozo', () => {
  it('volver una carta y dejarla en el pozo pasa el turno', () => {
    // La crapette (el 2 de tréboles) no puede ir a ningún sitio: hay que volver.
    let e = mesa({
      casillas: [c('5c'), c('6p'), c('9d'), c('12t'), c('13c1'), c('11p1'), c('3t1'), c('7d1')],
    });
    expect(tipos(e)).toEqual(new Set(['mover', 'volver']));
    e = hacer(e, { tipo: 'volver' });
    expect(e.vuelta).toBe(c('4t')[0]);
    expect(tipos(e).has('volver')).toBe(false);
    e = hacer(e, { tipo: 'alPozo' });
    expect(e.turno).toBe(1);
    expect(e.pozos[0]).toEqual(c('4t'));
    expect(e.movimientos).toBe(0);
  });

  it('con el mazo vacío, el pozo se da la vuelta y se vuelve su primera carta', () => {
    let e = mesa({
      mazos: [[], c('3t1')],
      pozos: [c('5d 6d 7d'), []],
      casillas: [
        c('13c'),
        c('13p'),
        c('13d'),
        c('13t'),
        c('13c1'),
        c('13p1'),
        c('13d1'),
        c('13t1'),
      ],
    });
    e = hacer(e, { tipo: 'volver' });
    expect(e.vuelta).toBe(c('5d')[0]);
    expect(e.mazos[0]).toEqual(c('7d 6d'));
    expect(e.pozos[0]).toEqual([]);
    expect(e.vueltasSinBase).toBe(1);
  });
});

describe('el orden de las jugadas', () => {
  it('si algo puede subir a una base, solo se sube', () => {
    const e = mesa({ casillas: [c('1d'), c('9p'), ...vacias(6)], crapettes: [c('8c'), c('2t1')] });
    expect(legales(e)).toEqual([
      { tipo: 'mover', desde: { tipo: 'casilla', i: 0 }, hacia: { tipo: 'base', i: 0 } },
    ]);
  });

  it('la crapette primero, si también puede subir', () => {
    const e = mesa({ casillas: [c('1d'), ...vacias(7)], crapettes: [c('1c'), c('2t1')] });
    expect(legales(e)).toEqual([
      { tipo: 'mover', desde: { tipo: 'crapette' }, hacia: { tipo: 'base', i: 0 } },
    ]);
  });

  it('no se vuelve del mazo mientras la crapette se pueda colocar', () => {
    const e = mesa({
      casillas: [c('9p'), c('13c'), c('13d'), c('13t'), c('13c1'), c('13p1'), c('13d1'), c('13t1')],
      crapettes: [c('8c'), c('2t1')],
    });
    expect(tipos(e).has('volver')).toBe(false);
  });

  it('pasado el límite de movimientos, solo bases, volver y pozo', () => {
    const e = mesa({
      casillas: [c('9p'), c('13c'), ...vacias(6)],
      crapettes: [c('8c'), c('2t1')],
      movimientos: LIMITE_MOVIMIENTOS,
    });
    expect(tipos(e)).toEqual(new Set(['volver']));
  });
});

describe('fin', () => {
  it('gana quien se queda sin cartas, y suma las del rival', () => {
    const e = mesa({
      crapettes: [c('2c'), c('5t1 6t1')],
      mazos: [[], c('3t1')],
      pozos: [[], c('9d1')],
      bases: [c('1c'), ...vacias(7)],
    });
    const tras = hacer(e, legales(e)[0]!);
    expect(tras.ganador).toBe(0);
    expect(crapette.resultado(tras)).toEqual({ ganadores: [0], empate: false, puntos: [-0, -4] });
  });

  it('6 vueltas sin subir nada a las bases bloquean la partida: gana quien tiene menos', () => {
    const e = mesa({
      mazos: [[], c('3t1')],
      pozos: [c('5d'), []],
      crapettes: [c('2t'), c('2t1 4t1 5t1')],
      casillas: [
        c('13c'),
        c('13p'),
        c('13d'),
        c('13t'),
        c('13c1'),
        c('13p1'),
        c('13d1'),
        c('13t1'),
      ],
      vueltasSinBase: 5,
    });
    const tras = hacer(e, { tipo: 'volver' });
    expect(tras.bloqueada).toBe(true);
    expect(tras.ganador).toBe(0);
  });
});

describe('vista', () => {
  it('se ve la de arriba de cada crapette, pero no las tapadas ni los mazos', () => {
    const e = nueva();
    const v = crapette.vistaDe(e, 0);
    expect(v.crapettes.map((p) => p.cartas)).toEqual([11, 11]);
    expect(v.crapettes[1]!.arriba).toBe(e.crapettes[1]!.at(-1));
    expect(v.mazos).toEqual([37, 37]);
    const texto = JSON.stringify(v);
    expect(texto).not.toContain(`"${e.crapettes[0]![0]!}"`);
    expect(texto).not.toContain(`"${e.mazos[1]![0]!}"`);
  });
});

describirContrato(crapette, {
  configs: [{ jugadores: 2 }],
  cartasOcultas: (e) => [0, 1].flatMap((a) => [...e.crapettes[a]!.slice(0, -1), ...e.mazos[a]!]),
  pasosMaximos: 600,
});
