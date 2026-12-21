import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { iaFevgaBasica, iaFevgaDificil } from '../../src/ia/fevga-basica';
import {
  CONFIG_FEVGA_POR_DEFECTO,
  fevga,
  puntoDelOtroFevga,
  type AccionFevga,
  type EstadoFevga,
  type VistaFevga,
} from '../../src/juegos/fevga';
import { duelo, unoContraTodos } from './duelo';

/** Como en los tests del motor: cada lado en su numeración; el resto, fuera. */
function con(
  propias: Record<number, number>,
  rival: Record<number, number>,
  cambios: Partial<EstadoFevga> = {},
): EstadoFevga {
  const r = fevga.crear(CONFIG_FEVGA_POR_DEFECTO, 'ia-fv');
  if (!r.ok) throw new Error(r.error);
  const puntos = new Array<number>(24).fill(0);
  const cuenta = [0, 0];
  for (const [lado, fichas] of [propias, rival].entries()) {
    for (const [p, n] of Object.entries(fichas)) {
      cuenta[lado]! += n;
      puntos[(lado === 0 ? Number(p) : puntoDelOtroFevga(Number(p))) - 1] = lado === 0 ? n : -n;
    }
  }
  return {
    ...r.valor,
    puntos,
    fuera: [15 - cuenta[0]!, 15 - cuenta[1]!],
    turno: 0,
    fase: 'mover',
    ...cambios,
  };
}

const decide = (e: EstadoFevga, ia = iaFevgaBasica) =>
  ia.decidir(fevga.vistaDe(e, e.turno), fevga.accionesLegales(e, e.turno), crearAzar('f')).accion;

const NIVELES = [
  ['normal', iaFevgaBasica],
  ['difícil', iaFevgaDificil],
] as const;

describe('IA del Fevga', () => {
  it.each(NIVELES)('%s: cierra el camino del rival', (_n, ia) => {
    // Las fichas del rival en su 20 están en el 8 propio: los puntos 7 a 2 están delante de ellas.
    const e = con({ 13: 14, 10: 1 }, { 20: 15 }, { dados: [4, 1] });
    const tras = fevga.transicion(e, 0, decide(e, ia));
    const delante = [2, 3, 4, 5, 6, 7].filter((p) => tras.puntos[p - 1]! > 0);
    expect(delante.length).toBeGreaterThan(0);
  });

  it('la difícil decide rápido en toda una partida, también con dobles, y es reproducible', () => {
    const r = fevga.crear({ puntos: 1 }, 'rapida');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    let max = 0;
    for (let i = 0; i < 400 && fevga.resultado(e) === null; i++) {
      const vista = fevga.vistaDe(e, e.turno);
      const acciones = fevga.accionesLegales(e, e.turno);
      const inicio = Date.now();
      const a = iaFevgaDificil.decidir(vista, acciones, crearAzar(`r${i}`)).accion;
      max = Math.max(max, Date.now() - inicio);
      expect(iaFevgaDificil.decidir(vista, acciones, crearAzar(`r${i}`)).accion).toEqual(a);
      e = fevga.transicion(e, e.turno, a);
    }
    expect(max).toBeLessThan(500);
  });

  it('gana casi siempre a la aleatoria', () => {
    const r = duelo(
      fevga,
      { puntos: 1 },
      iaFevgaBasica,
      aleatorio<VistaFevga, AccionFevga>(),
      200,
      unoContraTodos(2),
      'azar-fv',
    );
    expect(r.ganadas).toBeGreaterThan(170);
  });
});
