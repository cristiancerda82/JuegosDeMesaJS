import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import type { IdCarta } from '../../src/baraja/cartas';
import { aleatorio } from '../../src/ia/agente';
import { iaBostonBasica } from '../../src/ia/boston-basica';
import { IAS } from '../../src/ia/ias';
import {
  boston,
  type AccionBoston,
  type EstadoBoston,
  type VistaBoston,
} from '../../src/juegos/boston';
import { duelo, unoContraTodos } from './duelo';

/** Cartas en notación corta: «13c» es el Rey de corazones; p, c, d y t, picas, corazones… */
function c(texto: string): IdCarta[] {
  const palos: Record<string, string> = {
    p: 'picas',
    c: 'corazones',
    d: 'diamantes',
    t: 'treboles',
  };
  return texto.split(' ').map((t) => `${palos[t.at(-1)!]}-${Number(t.slice(0, -1))}` as IdCarta);
}

function base(parcial: Partial<EstadoBoston>): EstadoBoston {
  const r = boston.crear({ manos: 4 }, 'ia');
  if (!r.ok) throw new Error(r.error);
  return { ...r.valor, triunfo: 'picas', cartaTriunfo: null, ...parcial };
}

const decide = (e: EstadoBoston) =>
  iaBostonBasica.decidir(
    boston.vistaDe(e, e.turno),
    boston.accionesLegales(e, e.turno),
    crearAzar('x'),
  ).accion;

describe('IA básica del Boston', () => {
  it('pide con el boston, el As y el Rey de triunfo, dos triunfos más y dos Ases', () => {
    const mano = c('11d 1p 13p 7p 4p 1c 1t 3c 5c 6t 8d 9d 2t');
    expect(decide(base({ manos: [mano, [], [], []], turno: 0 }))).toEqual({ tipo: 'pido' });
  });

  it('pasa con cartas bajas y sin triunfos altos', () => {
    const mano = c('2p 3c 4c 5c 6t 7t 8d 9d 2t 3t 4d 5d 6c');
    expect(decide(base({ manos: [mano, [], [], []], turno: 0 }))).toEqual({ tipo: 'paso' });
  });

  it('declara independencia con una mano muy fuerte', () => {
    const mano = c('11d 1p 13p 12p 10p 9p 8p 1c 1t 1d 13c 13t 2d');
    expect(decide(base({ manos: [mano, [], [], []], turno: 0 }))).toEqual({
      tipo: 'independencia',
    });
  });

  it('no le quita la baza a su sostén', () => {
    const e = base({
      fase: 'bazas',
      contrato: { tipo: 'pido', declarante: 0, sosten: 2 },
      manos: [[], [], c('1c 3c'), []],
      mesa: [
        { asiento: 0, carta: c('13c')[0]! },
        { asiento: 1, carta: c('5c')[0]! },
      ],
      turno: 2,
    });
    expect(decide(e)).toEqual({ tipo: 'jugar', carta: 'corazones-3' });
  });

  it('decide lo mismo con la misma vista', () => {
    const r = boston.crear({ manos: 4 }, 'repro');
    if (!r.ok) throw new Error(r.error);
    const v = boston.vistaDe(r.valor, 0);
    const acciones = boston.accionesLegales(r.valor, 0);
    const a = iaBostonBasica.decidir(v, acciones, crearAzar('s'));
    const b = iaBostonBasica.decidir(
      JSON.parse(JSON.stringify(v)) as VistaBoston,
      acciones,
      crearAzar('s'),
    );
    expect(a.accion).toEqual(b.accion);
  });
});

describe('IA del Boston en partidas', () => {
  const azar = aleatorio<VistaBoston, AccionBoston>();

  it('partidas entre IAs terminan sin acciones ilegales y rápidas', () => {
    const r = duelo(
      boston,
      { manos: 4 },
      iaBostonBasica,
      IAS.boston.facil,
      20,
      unoContraTodos(4),
      'sim',
    );
    expect(r.partidas).toBe(20);
    expect(r.maxMs).toBeLessThan(500);
  });

  it('gana más partidas de las que le tocarían contra el azar', () => {
    const r = duelo(boston, { manos: 4 }, iaBostonBasica, azar, 100, unoContraTodos(4), 'azar');
    expect(r.ganadas).toBeGreaterThan(40);
  });

  it('la difícil decide en menos de 500 ms', () => {
    const r = duelo(
      boston,
      { manos: 4 },
      IAS.boston.dificil,
      iaBostonBasica,
      1,
      unoContraTodos(4),
      'tiempo',
    );
    expect(r.maxMs).toBeLessThan(500);
  });
});
