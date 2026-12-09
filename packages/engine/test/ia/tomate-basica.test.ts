import { describe, expect, it } from 'vitest';
import { crearAzar, Generador } from '../../src/baraja/azar';
import type { IdCarta } from '../../src/baraja/cartas';
import { aleatorio } from '../../src/ia/agente';
import { IAS } from '../../src/ia/ias';
import { reconstruirTomate } from '../../src/ia/reconstruir/tomate';
import { iaTomateBasica } from '../../src/ia/tomate-basica';
import {
  CONFIG_TOMATE_POR_DEFECTO,
  tomate,
  type AccionTomate,
  type EstadoTomate,
  type VistaTomate,
} from '../../src/juegos/tomate';
import { describirReconstruccion } from '../contrato/verificar-reconstruccion';
import { duelo, unoContraTodos } from './duelo';

const azarDe = aleatorio<VistaTomate, AccionTomate>();

function nueva(): EstadoTomate {
  const r = tomate.crear(CONFIG_TOMATE_POR_DEFECTO, 'ia');
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/** Le toca decidir al asiento 0, con esta mano y triunfo de oros. */
function conMano(mano: IdCarta[]): EstadoTomate {
  const e = nueva();
  return {
    ...e,
    fase: 'decidir',
    turno: 0,
    triunfo: 'oros',
    muestra: 'oros-7',
    manos: e.manos.map((m, a) => (a === 0 ? mano : m)),
  };
}

const decide = (e: EstadoTomate) =>
  iaTomateBasica.decidir(
    tomate.vistaDe(e, e.turno),
    tomate.accionesLegales(e, e.turno),
    crearAzar('x'),
  ).accion;

describe('IA básica del Tomate', () => {
  it('juega con el As del triunfo', () => {
    expect(decide(conMano(['oros-1', 'copas-4', 'bastos-5']))).toEqual({ tipo: 'jugar' });
  });

  it('pasa sin nada', () => {
    expect(decide(conMano(['copas-2', 'espadas-4', 'bastos-5']))).toEqual({ tipo: 'pasar' });
  });

  it('toma la muestra si es un As o un Tres', () => {
    const e = nueva();
    expect(decide({ ...e, muestra: 'copas-1', triunfo: 'copas' })).toEqual({
      tipo: 'tomarMuestra',
    });
    expect(decide({ ...e, muestra: 'copas-12', triunfo: 'copas' })).toEqual({ tipo: 'mirar' });
  });

  it('al tomar la muestra, se descarta de su carta más floja', () => {
    const e: EstadoTomate = {
      ...nueva(),
      fase: 'descartar',
      turno: 4,
      triunfo: 'oros',
      manos: nueva().manos.map((m, a) =>
        a === 4 ? ['oros-2', 'copas-1', 'bastos-4', 'oros-1'] : m,
      ),
    };
    expect(decide(e)).toEqual({ tipo: 'descartar', carta: 'bastos-4' });
  });

  it('toma la baceta para la mesa', () => {
    const e: EstadoTomate = {
      ...nueva(),
      fase: 'baceta',
      turno: 0,
      juega: [false, false, true, false, false],
    };
    expect(decide(e)).toEqual({ tipo: 'tomarBaceta' });
  });

  it('para sí, solo con fichas de sobra', () => {
    const base: EstadoTomate = {
      ...nueva(),
      config: { ...CONFIG_TOMATE_POR_DEFECTO, baceta: 'propia' },
      fase: 'baceta',
      turno: 0,
      juega: [false, false, true, false, false],
      platoMano: 9,
    };
    expect(decide(base)).toEqual({ tipo: 'tomarBaceta' });
    expect(decide({ ...base, fichas: [20, 30, 30, 30, 27] })).toEqual({ tipo: 'dejarBaceta' });
  });
});

describe('garantías de la IA del Tomate', () => {
  it('partidas entre IAs de 3 a 6 terminan sin acciones ilegales y rápidas', () => {
    for (const jugadores of [3, 4, 5, 6] as const) {
      for (const baceta of ['mesa', 'propia'] as const) {
        const r = duelo(
          tomate,
          { jugadores, manos: 6, baceta },
          iaTomateBasica,
          IAS.tomate.facil,
          20,
          unoContraTodos(jugadores),
          `sim-${jugadores}-${baceta}`,
        );
        expect(r.partidas).toBe(20);
        expect(r.maxMs).toBeLessThan(500);
      }
    }
  });

  it('gana claramente más de lo que le toca contra el azar', () => {
    const r = duelo(
      tomate,
      CONFIG_TOMATE_POR_DEFECTO,
      iaTomateBasica,
      azarDe,
      100,
      unoContraTodos(5),
      'azar',
    );
    expect(r.ganadas, `${r.ganadas} de 100`).toBeGreaterThan(35);
  });

  it('la difícil decide en menos de 500 ms y es reproducible', () => {
    const r = duelo(
      tomate,
      { ...CONFIG_TOMATE_POR_DEFECTO, manos: 6 },
      IAS.tomate.dificil,
      iaTomateBasica,
      2,
      unoContraTodos(5),
      'tiempo',
    );
    expect(r.maxMs).toBeLessThan(500);
    const e = conMano(['oros-1', 'copas-4', 'bastos-5']);
    const v = tomate.vistaDe(e, 0);
    const l = tomate.accionesLegales(e, 0);
    expect(IAS.tomate.dificil.decidir(v, l, crearAzar('s'))).toEqual(
      IAS.tomate.dificil.decidir(v, l, crearAzar('s')),
    );
  });
});

describe('reconstrucción del Tomate', () => {
  it('quien da a ciegas y la muestra tomada: la vista reconstruida es la misma', () => {
    for (let i = 0; i < 10; i++) {
      const creado = tomate.crear(CONFIG_TOMATE_POR_DEFECTO, `rec-${i}`);
      if (!creado.ok) throw new Error(creado.error);
      let e = creado.valor;
      const g = new Generador(crearAzar(`rec-${i}/g`));
      // A ciegas, desde quien da.
      const ciega = tomate.vistaDe(e, 4);
      expect(tomate.vistaDe(reconstruirTomate(ciega, crearAzar(`a-${i}`)), 4)).toEqual(ciega);
      // Toma la muestra y se juega un poco al azar.
      e = tomate.transicion(e, 4, { tipo: 'tomarMuestra' });
      for (let k = 0; k < 6 + i && tomate.resultado(e) === null; k++) {
        const l = tomate.accionesLegales(e, e.turno);
        if (e.resultadosManos.length > 0) break;
        e = tomate.transicion(e, e.turno, l[g.enteroHasta(l.length)]!);
      }
      for (const asiento of [0, 2, 4]) {
        const vista = tomate.vistaDe(e, asiento);
        const r = reconstruirTomate(vista, crearAzar(`r-${i}-${asiento}`));
        expect(tomate.vistaDe(r, asiento)).toEqual(vista);
      }
    }
  });
});

describirReconstruccion(tomate, reconstruirTomate, {
  configs: [
    CONFIG_TOMATE_POR_DEFECTO,
    { jugadores: 3, manos: 6, baceta: 'propia' },
    { jugadores: 6, manos: 6, baceta: 'mesa' },
  ],
  base: iaTomateBasica,
  partidas: 4,
});
