import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import type { IdCarta } from '../../src/baraja/cartas';
import { aleatorio } from '../../src/ia/agente';
import { IAS } from '../../src/ia/ias';
import { iaOmahaBasica, puntosPreflopOmaha } from '../../src/ia/omaha-basica';
import {
  CONFIG_OMAHA_POR_DEFECTO,
  omaha,
  type AccionOmaha,
  type EstadoOmaha,
  type VistaOmaha,
} from '../../src/juegos/omaha';
import { duelo, unoContraTodos } from './duelo';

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

function base(): EstadoOmaha {
  const r = omaha.crear(CONFIG_OMAHA_POR_DEFECTO, 'ia');
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/** El asiento 3, que habla primero antes del flop, con esta mano. */
const conMano = (mano: IdCarta[], parcial: Partial<EstadoOmaha> = {}): EstadoOmaha => {
  const e = base();
  return { ...e, manos: e.manos.map((m, a) => (a === 3 ? mano : m)), ...parcial };
};

const decide = (e: EstadoOmaha) =>
  iaOmahaBasica.decidir(
    omaha.vistaDe(e, e.turno),
    omaha.accionesLegales(e, e.turno),
    crearAzar('x'),
  ).accion;

describe('IA básica del Omaha', () => {
  it('sube antes del flop con dobles ases y palos dobles', () => {
    expect(puntosPreflopOmaha(c('Ap Ac Kp Kc'))).toBeGreaterThan(
      puntosPreflopOmaha(c('9p 7c 4d 2t')),
    );
    expect(decide(conMano(c('Ap Ac Kp Kc'))).tipo).toBe('subir');
  });

  it('no juega como si tuviera un color que no tiene', () => {
    // En el flop: cuatro corazones en la mano y un solo corazón en la mesa; el rival apuesta.
    const e = conMano(c('2c 5c 9c Jc'), {
      fase: 'flop',
      turno: 3,
      comunes: c('Kc 3p 7d'),
      apuestas: [0, 0, 30, 0],
      apuestaMaxima: 30,
      aportado: [2, 2, 32, 2],
      pendientes: [true, true, false, true],
    });
    expect(decide(e)).toEqual({ tipo: 'retirarse' });
  });

  it('nunca sube más de lo que permite el límite del bote', () => {
    const e = conMano(c('Ap Ac Kp Kc'));
    const maximo = Math.max(
      ...omaha.accionesLegales(e, 3).flatMap((a) => (a.tipo === 'subir' ? [a.hasta] : [])),
    );
    const a = decide(e);
    expect(a.tipo === 'subir' ? a.hasta : 0).toBeLessThanOrEqual(maximo);
  });
});

describe('garantías de la IA del Omaha', () => {
  const azar = aleatorio<VistaOmaha, AccionOmaha>();

  it('partidas entre IAs, de 2 a 6, terminan sin acciones ilegales y rápidas', () => {
    let maximo = 0;
    for (const jugadores of [2, 4, 6] as const) {
      const r = duelo(
        omaha,
        { jugadores, limite: 'bote' },
        iaOmahaBasica,
        IAS.omaha.facil,
        20,
        unoContraTodos(jugadores),
        `sim-${jugadores}`,
      );
      expect(r.partidas).toBe(20);
      maximo = Math.max(maximo, r.maxMs);
    }
    expect(maximo).toBeLessThan(500);
  });

  it('gana claramente más de lo que le toca contra el azar', () => {
    const r = duelo(
      omaha,
      CONFIG_OMAHA_POR_DEFECTO,
      iaOmahaBasica,
      azar,
      200,
      unoContraTodos(4),
      'azar',
    );
    expect(r.ganadas, `${r.ganadas} de 200`).toBeGreaterThan(70);
  });

  it('la difícil decide en menos de 500 ms, también con 6, y es reproducible', () => {
    for (const jugadores of [4, 6] as const) {
      const r = duelo(
        omaha,
        { jugadores, limite: 'bote' },
        IAS.omaha.dificil,
        iaOmahaBasica,
        2,
        unoContraTodos(jugadores),
        'tiempo',
      );
      expect(r.maxMs).toBeLessThan(500);
    }
    const e = conMano(c('Jp Jc 4d 8t'));
    const v = omaha.vistaDe(e, 3);
    const l = omaha.accionesLegales(e, 3);
    expect(IAS.omaha.dificil.decidir(v, l, crearAzar('s'))).toEqual(
      IAS.omaha.dificil.decidir(v, l, crearAzar('s')),
    );
  });
});
