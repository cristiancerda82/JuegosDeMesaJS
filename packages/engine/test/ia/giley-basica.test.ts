import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import type { IdCarta } from '../../src/baraja/cartas';
import { aleatorio } from '../../src/ia/agente';
import { descarteGiley, iaGileyBasica, iaGileyExperta } from '../../src/ia/giley-basica';
import { IAS } from '../../src/ia/ias';
import {
  CONFIG_GILEY_POR_DEFECTO,
  giley,
  type AccionGiley,
  type EstadoGiley,
  type VistaGiley,
} from '../../src/juegos/giley';
import { duelo, unoContraTodos } from './duelo';

/** Cartas en notación corta: «1o» es el As de oros; c, e y b, copas, espadas y bastos. */
function c(texto: string): IdCarta[] {
  const palos: Record<string, string> = { o: 'oros', c: 'copas', e: 'espadas', b: 'bastos' };
  return texto.split(' ').map((t) => `${palos[t.at(-1)!]}-${t.slice(0, -1)}` as IdCarta);
}

function base(): EstadoGiley {
  const r = giley.crear(CONFIG_GILEY_POR_DEFECTO, 'ia');
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/** El asiento 1, que habla primero, con esta mano. */
const conMano = (mano: IdCarta[], parcial: Partial<EstadoGiley> = {}): EstadoGiley => {
  const e = base();
  return { ...e, manos: e.manos.map((m, a) => (a === 1 ? mano : m)), ...parcial };
};

/** Pasando todos, hasta que le toca descartarse al primero. */
function alDescarte(): EstadoGiley {
  let e = base();
  while (e.fase !== 'descarte') e = giley.transicion(e, e.turno, { tipo: 'pasar' });
  return e;
}

const decide = (e: EstadoGiley) =>
  iaGileyBasica.decidir(
    giley.vistaDe(e, e.turno),
    giley.accionesLegales(e, e.turno),
    crearAzar('x'),
  ).accion;

describe('envites de la IA básica', () => {
  it('envida con dos del mismo palo', () => {
    expect(decide(conMano(c('12o 7o'))).tipo).toBe('subir');
  });

  it('con un As acepta un envite barato', () => {
    const e = conMano(c('1o 7c'), { apuestaMaxima: 2, apuestas: [2, 0, 0, 0] });
    expect(decide(e)).toEqual({ tipo: 'igualar' });
  });

  it('sin nada ante un envite, no quiere', () => {
    const e = conMano(c('12o 7c'), { apuestaMaxima: 4, apuestas: [4, 0, 0, 0] });
    expect(decide(e)).toEqual({ tipo: 'retirarse' });
  });

  it('en el envite final juega por sus puntos', () => {
    const final = (mano: string) => conMano(c(mano), { fase: 'envite3' });
    expect(decide(final('1o 12o 3o 2o')).tipo).toBe('subir');
    expect(decide(final('12o 11o 3o 7b'))).toEqual({ tipo: 'pasar' });
    const envidado = (mano: string) =>
      conMano(c(mano), { fase: 'envite3', apuestaMaxima: 4, apuestas: [4, 0, 0, 0] });
    expect(decide(envidado('12o 11o 3o 7b'))).toEqual({ tipo: 'igualar' });
    expect(decide(envidado('12o 11o 7c 7b'))).toEqual({ tipo: 'retirarse' });
  });
});

describe('descarte de la IA básica', () => {
  it('se descarta de lo que no es de su palo', () => {
    expect(descarteGiley(c('1e 12e 3e 2c'))).toEqual(c('2c'));
  });

  it('con cuatro palos distintos se queda con el As', () => {
    expect(descarteGiley(c('7o 2c 12e 1b'))).toEqual(c('7o 2c 12e').sort());
  });

  it('servido con un giley', () => {
    expect(descarteGiley(c('1o 12o 3o 2o'))).toEqual([]);
  });

  it('su descarte siempre es legal', () => {
    const e = alDescarte();
    expect(giley.accionesLegales(e, e.turno)).toContainEqual(decide(e));
  });
});

describe('IA experta', () => {
  it('se descarta como la normal', () => {
    const e = alDescarte();
    const v = giley.vistaDe(e, e.turno);
    const acciones = giley.accionesLegales(e, e.turno);
    expect(iaGileyExperta.decidir(v, acciones, crearAzar('s')).accion).toEqual(decide(e));
  });

  it('misma vista y misma semilla, misma decisión', () => {
    const e = conMano(c('1o 7o'));
    const v = giley.vistaDe(e, 1);
    const acciones = giley.accionesLegales(e, 1);
    const a = IAS.giley.dificil.decidir(v, acciones, crearAzar('s'));
    const b = IAS.giley.dificil.decidir(v, acciones, crearAzar('s'));
    expect(a).toEqual(b);
  });
});

describe('garantías de la IA del Giley', () => {
  const azar = aleatorio<VistaGiley, AccionGiley>();

  it('partidas entre IAs, de 2 a 5, terminan sin acciones ilegales y rápidas', () => {
    let maximo = 0;
    for (const jugadores of [2, 3, 4, 5] as const) {
      const r = duelo(
        giley,
        { jugadores },
        iaGileyBasica,
        IAS.giley.facil,
        40,
        unoContraTodos(jugadores),
        `sim-${jugadores}`,
      );
      expect(r.partidas).toBe(40);
      maximo = Math.max(maximo, r.maxMs);
    }
    expect(maximo).toBeLessThan(500);
  });

  it('gana claramente al azar', () => {
    const r = duelo(
      giley,
      CONFIG_GILEY_POR_DEFECTO,
      iaGileyBasica,
      azar,
      100,
      unoContraTodos(4),
      'azar',
    );
    expect(r.ganadas, `${r.ganadas} de 100`).toBeGreaterThan(40);
  });

  it('la difícil decide en menos de 500 ms, también con 5', () => {
    for (const jugadores of [4, 5] as const) {
      const r = duelo(
        giley,
        { jugadores },
        IAS.giley.dificil,
        iaGileyBasica,
        2,
        unoContraTodos(jugadores),
        'tiempo',
      );
      expect(r.maxMs).toBeLessThan(500);
    }
  });
});
