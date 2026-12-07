import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { iaContinentalBasica, planContinental } from '../../src/ia/continental-basica';
import { IAS } from '../../src/ia/ias';
import {
  CONFIG_CONTINENTAL_POR_DEFECTO,
  continental,
  type AccionContinental,
  type EstadoContinental,
  type VistaContinental,
} from '../../src/juegos/continental';
import type { CartaRemigio } from '../../src/juegos/remigio-combinaciones';
import { duelo, unoContraTodos } from './duelo';

const PALOS: Record<string, string> = { p: 'picas', c: 'corazones', d: 'diamantes', t: 'treboles' };
function c(texto: string): CartaRemigio[] {
  return texto.split(' ').map((t) => {
    if (t.startsWith('W')) return `comodin-1#${Number(t.slice(1) || 0)}` as CartaRemigio;
    const m = /^(\d+)([pcdt])(\d?)$/.exec(t)!;
    return `${PALOS[m[2]!]}-${m[1]}#${Number(m[3] || 0)}` as CartaRemigio;
  });
}

function con(mano: string, cambios: Partial<EstadoContinental> = {}): EstadoContinental {
  const r = continental.crear({ jugadores: 2, reglas: 'continental' }, 'ia-cont');
  if (!r.ok) throw new Error(r.error);
  return { ...r.valor, manos: [c(mano), r.valor.manos[1]!], turno: 0, ...cambios };
}

const decide = (e: EstadoContinental, asiento = e.turno, ia = iaContinentalBasica) =>
  ia.decidir(
    continental.vistaDe(e, asiento),
    continental.accionesLegales(e, asiento),
    crearAzar('x'),
  ).accion;

describe('IA del Continental', () => {
  it('el plan cuenta lo que le falta para el contrato', () => {
    expect(planContinental(c('7p 7c 7d 9t 9p 9c'), ['T', 'T'], 'continental').faltan).toBe(0);
    expect(planContinental(c('7p 7c 9t 9p 2d'), ['T', 'T'], 'continental').faltan).toBe(2);
    expect(planContinental(c('7p 7c 9t 9p W'), ['T', 'T'], 'continental').faltan).toBe(1);
  });

  it('se baja en cuanto tiene el contrato', () => {
    const e = con('7p 7c 7d 9t 9p 9c 2d 5c', { fase: 'jugar' });
    expect(decide(e).tipo).toBe('bajar');
  });

  it('no compra de contra lo que no le sirve y sí lo que le completa el contrato', () => {
    const r = continental.crear({ jugadores: 3, reglas: 'continental' }, 'contra');
    if (!r.ok) throw new Error(r.error);
    const base = { ...r.valor, turno: 0 };
    const tras = continental.transicion(base, 0, { tipo: 'robarMazo' });
    const con1 = (mano: string, arriba: string) => ({
      ...tras,
      pozo: c(arriba),
      manos: tras.manos.map((m, a) => (a === 1 ? c(mano) : m)),
    });
    expect(decide(con1('7p 7c 9t 9p 2d 5c 11d', '13c'), 1)).toEqual({ tipo: 'pasar' });
    expect(decide(con1('7p 7c 9t 9p 9c 5c 11d', '7d'), 1)).toEqual({ tipo: 'comprar' });
  });

  it('descarta una carta fuera del plan y nunca un comodín', () => {
    const e = con('7p 7c W 9t 9p 13d 2c', { fase: 'jugar' });
    const a = decide(e);
    expect(a).toEqual({ tipo: 'descartar', carta: c('13d')[0] });
  });

  it('la difícil decide rápido en una mano y es reproducible', () => {
    const r = continental.crear(CONFIG_CONTINENTAL_POR_DEFECTO, 'rapida');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    let max = 0;
    for (let i = 0; i < 60 && continental.resultado(e) === null; i++) {
      const asiento = continental.vistaDe(e, 0).turno!;
      const inicio = Date.now();
      const a = decide(e, asiento, IAS.continental.dificil);
      max = Math.max(max, Date.now() - inicio);
      expect(decide(e, asiento, IAS.continental.dificil)).toEqual(a);
      e = continental.transicion(e, asiento, a);
    }
    expect(max).toBeLessThan(500);
  });

  it('gana casi siempre a jugadores aleatorios', { timeout: 300_000 }, () => {
    const r = duelo(
      continental,
      { jugadores: 2, reglas: 'continental' },
      iaContinentalBasica,
      aleatorio<VistaContinental, AccionContinental>(),
      20,
      unoContraTodos(2),
      'azar-cont',
    );
    expect(r.ganadas).toBeGreaterThan(17);
  });
});
