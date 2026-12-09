import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import type { IdCarta } from '../../src/baraja/cartas';
import { aleatorio } from '../../src/ia/agente';
import { IAS } from '../../src/ia/ias';
import { iaTuteGanaPierdeBasica, objetivoGanaPierde } from '../../src/ia/tute-gana-pierde-basica';
import {
  CONFIG_TUTE_GANA_PIERDE_POR_DEFECTO,
  tuteGanaPierde,
  type AccionTuteGanaPierde,
  type EstadoTuteGanaPierde,
  type VistaTuteGanaPierde,
} from '../../src/juegos/tute-gana-pierde';
import { duelo, unoContraTodos } from './duelo';

/** Cartas en notación corta: «12o» es el Rey de oros; c, e y b, copas, espadas y bastos. */
function c(texto: string): IdCarta[] {
  if (texto === '') return [];
  const palos: Record<string, string> = { o: 'oros', c: 'copas', e: 'espadas', b: 'bastos' };
  return texto.split(' ').map((t) => `${palos[t.at(-1)!]}-${Number(t.slice(0, -1))}` as IdCarta);
}
const una = (t: string) => c(t)[0]!;

function base(): EstadoTuteGanaPierde {
  const r = tuteGanaPierde.crear(CONFIG_TUTE_GANA_PIERDE_POR_DEFECTO, 'ia');
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

const decide = (e: EstadoTuteGanaPierde) =>
  iaTuteGanaPierdeBasica.decidir(
    tuteGanaPierde.vistaDe(e, e.turno),
    tuteGanaPierde.accionesLegales(e, e.turno),
    crearAzar('x'),
  ).accion;

describe('IA básica del Tute gana-pierde', () => {
  it('a por el mínimo, carga el Tres sin ganar la baza', () => {
    const e: EstadoTuteGanaPierde = {
      ...base(),
      turno: 2,
      mesa: [
        { asiento: 0, carta: una('12c') },
        { asiento: 1, carta: una('1c') },
      ],
      manos: [c('4b'), c('5b'), c('3c 4c 6b')],
    };
    expect(objetivoGanaPierde(tuteGanaPierde.vistaDe(e, 2))).toBe('minimo');
    expect(decide(e)).toEqual({ tipo: 'jugar', carta: una('3c') });
  });

  it('a por el mínimo, no sale con un Rey', () => {
    const e: EstadoTuteGanaPierde = { ...base(), turno: 0, manos: [c('12o 5b'), c('4b'), c('6b')] };
    expect(decide(e)).toEqual({ tipo: 'jugar', carta: una('5b') });
  });

  it('obligado a ganar la baza siendo el último, no completa el Rey y el Caballo', () => {
    const e: EstadoTuteGanaPierde = {
      ...base(),
      turno: 2,
      mesa: [
        { asiento: 0, carta: una('12e') },
        { asiento: 1, carta: una('4e') },
      ],
      manos: [c('4b'), c('5b'), c('11e 3e')],
    };
    // Con el Caballo serían 40 de las cuarenta; con el Tres, solo sus 10.
    expect(decide(e)).toEqual({ tipo: 'jugar', carta: una('3e') });
  });

  it('con muchos más tantos que los demás va a por el máximo y gana la baza', () => {
    const e: EstadoTuteGanaPierde = {
      ...base(),
      turno: 2,
      tantos: [5, 0, 70],
      mesa: [
        { asiento: 0, carta: una('12c') },
        { asiento: 1, carta: una('4c') },
      ],
      manos: [c('4b'), c('5b'), c('1c 5c')],
    };
    expect(objetivoGanaPierde(tuteGanaPierde.vistaDe(e, 2))).toBe('maximo');
    expect(decide(e)).toEqual({ tipo: 'jugar', carta: una('1c') });
  });
});

describe('IA básica con las reglas del Tute cabrón', () => {
  const cabron = (n: 3 | 4 = 3): EstadoTuteGanaPierde => {
    const r = tuteGanaPierde.crear({ limite: 6, reglas: 'cabron', jugadores: n }, 'ia-cabron');
    if (!r.ok) throw new Error(r.error);
    return r.valor;
  };

  it('a por el mínimo y sin bazas, gana una baza barata con la carta más alta', () => {
    const e: EstadoTuteGanaPierde = {
      ...cabron(),
      turno: 2,
      tantos: [20, 30, 0],
      bazas: [2, 3, 0],
      mesa: [
        { asiento: 0, carta: una('4c') },
        { asiento: 1, carta: una('5c') },
      ],
      manos: [c('4b'), c('5b'), c('7c 6c 1o')],
    };
    expect(objetivoGanaPierde(tuteGanaPierde.vistaDe(e, 2))).toBe('minimo');
    expect(decide(e)).toEqual({ tipo: 'jugar', carta: una('7c') });
    // Con las reglas de Núñez gana con la que menos aporta y menos fuerza tiene.
    expect(decide({ ...e, config: { limite: 6 } })).toEqual({ tipo: 'jugar', carta: una('6c') });
  });

  it('a por el mínimo, sin bazas y con pocas cartas, sale con la más fuerte', () => {
    const e: EstadoTuteGanaPierde = {
      ...cabron(),
      turno: 2,
      tantos: [20, 30, 0],
      bazas: [3, 3, 0],
      manos: [c('4o 5o 6o'), c('4c 5c 6c'), c('1c 4b 5e')],
    };
    expect(decide(e)).toEqual({ tipo: 'jugar', carta: una('1c') });
  });

  it('con 4, a por el máximo cerca de 100, sale con una carta baja', () => {
    const e: EstadoTuteGanaPierde = {
      ...cabron(4),
      turno: 3,
      tantos: [10, 5, 0, 90],
      bazas: [2, 2, 1, 5],
      manos: [c('4o 5o'), c('4c 6c'), c('4e 6e'), c('1c 5b')],
    };
    expect(objetivoGanaPierde(tuteGanaPierde.vistaDe(e, 3))).toBe('maximo');
    expect(decide(e)).toEqual({ tipo: 'jugar', carta: una('5b') });
  });

  it('con 3, una vez empezada la mano, va siempre a por el mínimo', () => {
    const e: EstadoTuteGanaPierde = {
      ...cabron(),
      turno: 2,
      tantos: [10, 5, 60],
      bazas: [2, 2, 5],
      manos: [c('4o 5o'), c('4c 6c'), c('1c 5b')],
    };
    expect(objetivoGanaPierde(tuteGanaPierde.vistaDe(e, 2))).toBe('minimo');
    expect(objetivoGanaPierde(tuteGanaPierde.vistaDe({ ...e, config: { limite: 6 } }, 2))).toBe(
      'maximo',
    );
  });

  it('partidas del cabrón de 3 y de 4 entre IAs terminan sin acciones ilegales', () => {
    for (const jugadores of [3, 4] as const) {
      const r = duelo(
        tuteGanaPierde,
        { limite: 3, reglas: 'cabron', jugadores },
        iaTuteGanaPierdeBasica,
        IAS.tuteGanaPierde.facil,
        20,
        unoContraTodos(jugadores),
        `cabron-${jugadores}`,
      );
      expect(r.partidas).toBe(20);
      expect(r.maxMs).toBeLessThan(500);
    }
  });

  it.each([3, 4] as const)('con %i se lleva menos penalizaciones que el azar', (n) => {
    const azar = aleatorio<VistaTuteGanaPierde, AccionTuteGanaPierde>();
    let mias = 0;
    let suyas = 0;
    for (let i = 0; i < 400; i++) {
      const r = tuteGanaPierde.crear({ limite: 3, reglas: 'cabron', jugadores: n }, `c${n}-${i}`);
      if (!r.ok) throw new Error(r.error);
      let e = r.valor;
      let az = crearAzar(`a${i}`);
      while (tuteGanaPierde.resultado(e) === null) {
        const s = e.turno;
        const d = (s === i % n ? iaTuteGanaPierdeBasica : azar).decidir(
          tuteGanaPierde.vistaDe(e, s),
          tuteGanaPierde.accionesLegales(e, s),
          az,
        );
        az = d.azar;
        e = tuteGanaPierde.transicion(e, s, d.accion);
      }
      mias += e.penalizaciones[i % n]!;
      suyas += e.penalizaciones.reduce((x, p) => x + p, 0) - e.penalizaciones[i % n]!;
    }
    expect(mias).toBeLessThan((suyas / (n - 1)) * 0.9);
  });

  it('la difícil del cabrón de 4 decide en menos de 500 ms', () => {
    const r = duelo(
      tuteGanaPierde,
      { limite: 3, reglas: 'cabron', jugadores: 4 },
      IAS.tuteGanaPierde.dificil,
      iaTuteGanaPierdeBasica,
      1,
      unoContraTodos(4),
      'tiempo-4',
    );
    expect(r.maxMs).toBeLessThan(500);
  });
});

describe('IA del Tute gana-pierde en partidas', () => {
  const azar = aleatorio<VistaTuteGanaPierde, AccionTuteGanaPierde>();

  it('partidas entre IAs terminan sin acciones ilegales y rápidas', () => {
    const r = duelo(
      tuteGanaPierde,
      CONFIG_TUTE_GANA_PIERDE_POR_DEFECTO,
      iaTuteGanaPierdeBasica,
      IAS.tuteGanaPierde.facil,
      30,
      unoContraTodos(3),
      'sim',
    );
    expect(r.partidas).toBe(30);
    expect(r.maxMs).toBeLessThan(500);
  });

  it('se queda en medio menos que el azar', () => {
    let mias = 0;
    let suyas = 0;
    for (let i = 0; i < 60; i++) {
      const r = tuteGanaPierde.crear({ limite: 3 }, `azar-${i}`);
      if (!r.ok) throw new Error(r.error);
      let e = r.valor;
      let az = crearAzar(`a${i}`);
      while (tuteGanaPierde.resultado(e) === null) {
        const s = e.turno;
        const acciones = tuteGanaPierde.accionesLegales(e, s);
        const d = (s === i % 3 ? iaTuteGanaPierdeBasica : azar).decidir(
          tuteGanaPierde.vistaDe(e, s),
          acciones,
          az,
        );
        az = d.azar;
        e = tuteGanaPierde.transicion(e, s, d.accion);
      }
      mias += e.penalizaciones[i % 3]!;
      suyas += e.penalizaciones.reduce((x, p) => x + p, 0) - e.penalizaciones[i % 3]!;
    }
    // Por cada rival al azar, la IA se lleva claramente menos penalizaciones.
    expect(mias).toBeLessThan((suyas / 2) * 0.8);
  });

  it('la difícil decide en menos de 500 ms', () => {
    const r = duelo(
      tuteGanaPierde,
      { limite: 3 },
      IAS.tuteGanaPierde.dificil,
      iaTuteGanaPierdeBasica,
      1,
      unoContraTodos(3),
      'tiempo',
    );
    expect(r.maxMs).toBeLessThan(500);
  });
});
