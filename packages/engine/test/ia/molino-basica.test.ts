import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { IAS } from '../../src/ia/ias';
import { iaMolinoBasica, iaMolinoDificil } from '../../src/ia/molino-basica';
import {
  CONFIG_MOLINO_POR_DEFECTO,
  molino,
  type AccionMolino,
  type EstadoMolino,
  type VistaMolino,
} from '../../src/juegos/molino';
import { duelo, unoContraTodos } from './duelo';

function estado(propias: number[], rivales: number[], porPoner: [number, number]): EstadoMolino {
  const r = molino.crear(CONFIG_MOLINO_POR_DEFECTO, 'ia-mol');
  if (!r.ok) throw new Error(r.error);
  const puntos = new Array<number | null>(24).fill(null);
  for (const p of propias) puntos[p] = 0;
  for (const p of rivales) puntos[p] = 1;
  return { ...r.valor, puntos, porPoner, turno: 0 };
}

const decide = (e: EstadoMolino, ia = iaMolinoBasica) =>
  ia.decidir(molino.vistaDe(e, e.turno), molino.accionesLegales(e, e.turno), crearAzar('m')).accion;

describe('IA del Molino', () => {
  it('cierra el molino al poner', () => {
    expect(decide(estado([0, 1], [8, 20], [6, 7]))).toEqual({ tipo: 'poner', punto: 2 });
  });

  it('la difícil prefiere la doble amenaza: pone en 9 y amenaza en 2 y en 17', () => {
    expect(decide(estado([0, 1], [8, 20], [6, 7]), iaMolinoDificil)).toEqual({
      tipo: 'poner',
      punto: 9,
    });
  });

  it('cierra el molino al mover', () => {
    expect(decide(estado([0, 1, 3, 13], [8, 12, 18, 23], [0, 0]))).toEqual({
      tipo: 'mover',
      desde: 3,
      hasta: 2,
    });
  });

  it('la difícil decide rápido en toda una partida y es reproducible', () => {
    const r = molino.crear(CONFIG_MOLINO_POR_DEFECTO, 'rapida');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    let max = 0;
    for (let i = 0; i < 120 && molino.resultado(e) === null; i++) {
      const inicio = Date.now();
      const a = decide(e, iaMolinoDificil);
      max = Math.max(max, Date.now() - inicio);
      expect(decide(e, iaMolinoDificil)).toEqual(a);
      e = molino.transicion(e, e.turno, a);
    }
    expect(max).toBeLessThan(500);
  });

  it('gana casi siempre a la aleatoria', () => {
    const r = duelo(
      molino,
      CONFIG_MOLINO_POR_DEFECTO,
      IAS.molino.normal,
      aleatorio<VistaMolino, AccionMolino>(),
      100,
      unoContraTodos(2),
      'azar-mol',
    );
    expect(r.ganadas).toBeGreaterThan(85);
  });
});
