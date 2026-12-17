import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { iaGeneralaBasica } from '../../src/ia/generala-basica';
import { IAS } from '../../src/ia/ias';
import {
  CONFIG_GENERALA_POR_DEFECTO,
  generala,
  type ConfigGenerala,
  type AccionGenerala,
  type EstadoGenerala,
  type VistaGenerala,
} from '../../src/juegos/generala';
import { duelo, unoContraTodos } from './duelo';

const YACHT: ConfigGenerala = { jugadores: 2, servidaGana: true, reglas: 'yacht' };

function tirado(
  dados: number[],
  tiradas: number,
  config: ConfigGenerala = CONFIG_GENERALA_POR_DEFECTO,
): EstadoGenerala {
  const r = generala.crear(config, 'ia-gen');
  if (!r.ok) throw new Error(r.error);
  return { ...r.valor, dados, tiradas };
}

const decide = (e: EstadoGenerala, ia = iaGeneralaBasica) =>
  ia.decidir(generala.vistaDe(e, 0), generala.accionesLegales(e, 0), crearAzar('g')).accion;

describe('IA de la Generala', () => {
  it('apunta la generala', () => {
    expect(decide(tirado([3, 3, 3, 3, 3], 2))).toEqual({ tipo: 'anotar', categoria: 'generala' });
  });

  it('con la generala servida, la apunta también la difícil', () => {
    expect(decide(tirado([6, 6, 6, 6, 6], 1), IAS.generala.dificil)).toEqual({
      tipo: 'anotar',
      categoria: 'generala',
    });
  });

  it('guarda los repetidos', () => {
    expect(decide(tirado([5, 2, 5, 1, 5], 1))).toEqual({ tipo: 'tirar', guardar: [0, 2, 4] });
  });

  it('tras la tercera tirada apunta', () => {
    expect(decide(tirado([1, 2, 4, 4, 6], 3)).tipo).toBe('anotar');
  });

  it('gana casi siempre a la aleatoria', () => {
    const r = duelo(
      generala,
      CONFIG_GENERALA_POR_DEFECTO,
      IAS.generala.normal,
      aleatorio<VistaGenerala, AccionGenerala>(),
      200,
      unoContraTodos(2),
      'azar-gen',
    );
    expect(r.ganadas).toBeGreaterThan(180);
  });
});

describe('IA del Yacht', () => {
  it('apunta la escalera mayor', () => {
    expect(decide(tirado([2, 3, 4, 5, 6], 1, YACHT))).toEqual({
      tipo: 'anotar',
      categoria: 'escaleraMayor',
    });
  });

  it('apunta el Yacht, también la difícil', () => {
    for (const ia of [iaGeneralaBasica, IAS.generala.dificil]) {
      expect(decide(tirado([4, 4, 4, 4, 4], 2, YACHT), ia)).toEqual({
        tipo: 'anotar',
        categoria: 'yacht',
      });
    }
  });

  it('guarda una escalera casi hecha', () => {
    expect(decide(tirado([1, 2, 3, 4, 6], 1, YACHT))).toEqual({
      tipo: 'tirar',
      guardar: [0, 1, 2, 3],
    });
  });

  it('gana casi siempre a la aleatoria', () => {
    const r = duelo(
      generala,
      YACHT,
      IAS.generala.normal,
      aleatorio<VistaGenerala, AccionGenerala>(),
      200,
      unoContraTodos(2),
      'azar-yacht',
    );
    expect(r.ganadas).toBeGreaterThan(180);
  });

  it.each<[string, ConfigGenerala]>([
    ['a 2', YACHT],
    ['a 4', { jugadores: 4, servidaGana: false, reglas: 'yacht' }],
  ])('las partidas terminan %s con todos los niveles', (_, config) => {
    for (const ia of [IAS.generala.facil, IAS.generala.normal, IAS.generala.dificil]) {
      const r = duelo(
        generala,
        config,
        ia,
        IAS.generala.normal,
        1,
        unoContraTodos(config.jugadores),
        `fin-yacht-${config.jugadores}`,
      );
      expect(r.partidas).toBe(1);
    }
  });
});
