import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { iaGeneralaBasica } from '../../src/ia/generala-basica';
import { IAS } from '../../src/ia/ias';
import {
  CONFIG_GENERALA_POR_DEFECTO,
  generala,
  type AccionGenerala,
  type EstadoGenerala,
  type VistaGenerala,
} from '../../src/juegos/generala';
import { duelo, unoContraTodos } from './duelo';

function tirado(dados: number[], tiradas: number): EstadoGenerala {
  const r = generala.crear(CONFIG_GENERALA_POR_DEFECTO, 'ia-gen');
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
