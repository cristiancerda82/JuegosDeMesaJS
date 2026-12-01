import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { iaCrapetteBasica } from '../../src/ia/crapette-basica';
import { IAS } from '../../src/ia/ias';
import {
  crapette,
  type AccionCrapette,
  type CartaCrapette,
  type EstadoCrapette,
  type VistaCrapette,
} from '../../src/juegos/crapette';
import { duelo, unoContraTodos } from './duelo';

const PALOS: Record<string, string> = { p: 'picas', c: 'corazones', d: 'diamantes', t: 'treboles' };

/** Cartas en notación corta: «13c» es el Rey de corazones del jugador 0; «13c1», del 1. */
function c(texto: string): CartaCrapette[] {
  if (texto === '') return [];
  return texto.split(' ').map((t) => {
    const m = /^(\d+)([pcdt])(\d?)$/.exec(t)!;
    return `${PALOS[m[2]!]}-${Number(m[1])}#${Number(m[3] || 0)}` as CartaCrapette;
  });
}

const vacias = (n: number) => Array.from({ length: n }, () => [] as CartaCrapette[]);

function mesa(parcial: Partial<EstadoCrapette>): EstadoCrapette {
  const r = crapette.crear({ jugadores: 2 }, 'ia');
  if (!r.ok) throw new Error(r.error);
  return {
    ...r.valor,
    crapettes: [c('2t'), c('2t1')],
    mazos: [c('3t 4t'), c('3t1')],
    pozos: [[], []],
    vuelta: null,
    casillas: vacias(8),
    bases: vacias(8),
    turno: 0,
    movimientos: 0,
    ...parcial,
  };
}

const decide = (e: EstadoCrapette) =>
  iaCrapetteBasica.decidir(
    crapette.vistaDe(e, e.turno),
    crapette.accionesLegales(e, e.turno),
    crearAzar('x'),
  ).accion;

describe('IA básica del Crapette', () => {
  it('sube un As a una base', () => {
    const e = mesa({ casillas: [c('1d'), ...vacias(7)] });
    expect(decide(e)).toMatchObject({ tipo: 'mover', hacia: { tipo: 'base' } });
  });

  it('carga al rival con la carta de su crapette', () => {
    const e = mesa({
      crapettes: [c('9c'), c('8c1')],
      casillas: [
        c('10t'),
        c('13c'),
        c('13d'),
        c('13p'),
        c('13c1'),
        c('13p1'),
        c('13d1'),
        c('13t1'),
      ],
    });
    expect(decide(e)).toEqual({
      tipo: 'mover',
      desde: { tipo: 'crapette' },
      hacia: { tipo: 'crapetteRival' },
    });
  });

  it('sin nada que mover, vuelve una carta, y si no la coloca, al pozo', () => {
    const llenas = [
      c('13c'),
      c('13p'),
      c('13d'),
      c('13t'),
      c('13c1'),
      c('13p1'),
      c('13d1'),
      c('13t1'),
    ];
    let e = mesa({ casillas: llenas });
    expect(decide(e)).toEqual({ tipo: 'volver' });
    e = crapette.transicion(e, 0, { tipo: 'volver' });
    expect(decide(e)).toEqual({ tipo: 'alPozo' });
  });

  it('decide lo mismo con la misma vista', () => {
    const r = crapette.crear({ jugadores: 2 }, 'repro');
    if (!r.ok) throw new Error(r.error);
    const e = r.valor;
    const v = crapette.vistaDe(e, e.turno);
    const acciones = crapette.accionesLegales(e, e.turno);
    const a = iaCrapetteBasica.decidir(v, acciones, crearAzar('s'));
    const b = iaCrapetteBasica.decidir(
      JSON.parse(JSON.stringify(v)) as VistaCrapette,
      acciones,
      crearAzar('s'),
    );
    expect(a.accion).toEqual(b.accion);
  });
});

describe('IA del Crapette en partidas', () => {
  const azar = aleatorio<VistaCrapette, AccionCrapette>();

  it('partidas entre IAs terminan sin acciones ilegales y rápidas', () => {
    const r = duelo(
      crapette,
      { jugadores: 2 },
      iaCrapetteBasica,
      IAS.crapette.facil,
      10,
      unoContraTodos(2),
      'sim',
    );
    expect(r.partidas).toBe(10);
    expect(r.maxMs).toBeLessThan(500);
  });

  it('gana más partidas de las que le tocarían contra el azar', () => {
    const r = duelo(
      crapette,
      { jugadores: 2 },
      iaCrapetteBasica,
      azar,
      30,
      unoContraTodos(2),
      'azar',
    );
    expect(r.ganadas).toBeGreaterThan(20);
  });

  it('la difícil decide en menos de 500 ms', () => {
    const r = duelo(
      crapette,
      { jugadores: 2 },
      IAS.crapette.dificil,
      iaCrapetteBasica,
      1,
      unoContraTodos(2),
      'tiempo',
    );
    expect(r.maxMs).toBeLessThan(500);
  });
});
