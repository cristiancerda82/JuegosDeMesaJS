import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { iaBackgammonBasica, iaBackgammonDificil } from '../../src/ia/backgammon-basica';
import {
  backgammon,
  CONFIG_BACKGAMMON_POR_DEFECTO,
  type AccionBackgammon,
  type EstadoBackgammon,
  type VistaBackgammon,
} from '../../src/juegos/backgammon';
import { duelo, unoContraTodos } from './duelo';

/** Como en los tests del motor: cada lado en su numeración, 25 es la barra, el resto fuera. */
function con(
  propias: Record<number, number>,
  rival: Record<number, number>,
  cambios: Partial<EstadoBackgammon> = {},
): EstadoBackgammon {
  const r = backgammon.crear(CONFIG_BACKGAMMON_POR_DEFECTO, 'ia-bg');
  if (!r.ok) throw new Error(r.error);
  const puntos = new Array<number>(24).fill(0);
  const barra = [0, 0];
  const cuenta = [0, 0];
  for (const [lado, fichas] of [propias, rival].entries()) {
    for (const [p, n] of Object.entries(fichas)) {
      cuenta[lado]! += n;
      if (Number(p) === 25) barra[lado] = n;
      else if (lado === 0) puntos[Number(p) - 1] = n;
      else puntos[24 - Number(p)] = -n;
    }
  }
  return {
    ...r.valor,
    puntos,
    barra,
    fuera: [15 - cuenta[0]!, 15 - cuenta[1]!],
    turno: 0,
    fase: 'mover',
    ...cambios,
  };
}

const decide = (e: EstadoBackgammon, ia = iaBackgammonBasica) =>
  ia.decidir(backgammon.vistaDe(e, e.turno), backgammon.accionesLegales(e, e.turno), crearAzar('b'))
    .accion;

describe('IA del Backgammon', () => {
  it.each([
    ['normal', iaBackgammonBasica],
    ['difícil', iaBackgammonDificil],
  ] as const)('%s: come y hace punto cuando puede', (_n, ia) => {
    const e = con(
      { 13: 5, 8: 3, 6: 5, 24: 2 },
      { 16: 1, 13: 4, 8: 3, 6: 5, 24: 2 },
      { dados: [4, 4] },
    );
    const accion = decide(e, ia);
    const tras = backgammon.transicion(e, 0, accion);
    expect(tras.barra[1]).toBe(1);
    // Sin dejar ninguna ficha sola.
    expect(tras.puntos.filter((n) => n === 1)).toEqual([]);
  });

  it('rechaza un doble en una carrera muy perdida y acepta una igualada', () => {
    const perdida = con(
      { 1: 3, 2: 3, 3: 3 },
      { 6: 9, 8: 6 },
      { fase: 'doble', turno: 1, dados: [] },
    );
    expect(decide(perdida)).toEqual({ tipo: 'rechazar' });
    const igualada = con(
      { 6: 5, 5: 5, 4: 5 },
      { 6: 5, 5: 5, 4: 4, 3: 1 },
      {
        fase: 'doble',
        turno: 1,
        dados: [],
      },
    );
    expect(decide(igualada)).toEqual({ tipo: 'aceptar' });
  });

  it('dobla con ventaja clara en la carrera y no con la carrera igualada', () => {
    const delante = con({ 6: 5, 5: 5, 4: 5 }, { 8: 5, 7: 5, 6: 5 }, { fase: 'tirar', dados: [] });
    expect(decide(delante)).toEqual({ tipo: 'doblar' });
    const igual = con({ 6: 5, 5: 5, 4: 5 }, { 6: 5, 5: 5, 4: 5 }, { fase: 'tirar', dados: [] });
    expect(decide(igual)).toEqual({ tipo: 'tirar' });
  });

  it('acepta siempre si rechazar pierde el match', () => {
    const e = con(
      { 1: 3, 2: 3, 3: 3 },
      { 6: 9, 8: 6 },
      {
        fase: 'doble',
        turno: 1,
        dados: [],
        marcador: [4, 0],
        crawfordJugada: true,
      },
    );
    expect(decide(e)).toEqual({ tipo: 'aceptar' });
  });

  it('la difícil decide rápido en todo un match, también con dobles, y es reproducible', () => {
    const r = backgammon.crear({ puntos: 3, cubo: true }, 'rapida');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    let max = 0;
    for (let i = 0; i < 400 && backgammon.resultado(e) === null; i++) {
      const inicio = Date.now();
      const a = decide(e, iaBackgammonDificil);
      max = Math.max(max, Date.now() - inicio);
      expect(decide(e, iaBackgammonDificil)).toEqual(a);
      e = backgammon.transicion(e, e.turno, a);
    }
    expect(max).toBeLessThan(500);
  });

  it('gana casi siempre a la aleatoria', () => {
    const r = duelo(
      backgammon,
      { puntos: 1, cubo: false },
      iaBackgammonBasica,
      aleatorio<VistaBackgammon, AccionBackgammon>(),
      100,
      unoContraTodos(2),
      'azar-bg',
    );
    expect(r.ganadas).toBeGreaterThan(85);
  });

  it('Nackgammon: gana casi siempre a la aleatoria', () => {
    const r = duelo(
      backgammon,
      { puntos: 1, cubo: false, salida: 'nackgammon' },
      iaBackgammonBasica,
      aleatorio<VistaBackgammon, AccionBackgammon>(),
      200,
      unoContraTodos(2),
      'azar-nack',
    );
    expect(r.ganadas).toBeGreaterThan(170);
  });
});
