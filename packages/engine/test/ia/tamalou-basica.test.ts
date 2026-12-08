import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import type { IdCarta } from '../../src/baraja/cartas';
import { aleatorio } from '../../src/ia/agente';
import { IAS } from '../../src/ia/ias';
import { reconstruirTamalou } from '../../src/ia/reconstruir/tamalou';
import { iaTamalouBasica } from '../../src/ia/tamalou-basica';
import {
  CONFIG_TAMALOU_POR_DEFECTO,
  tamalou,
  type AccionTamalou,
  type EstadoTamalou,
  type VistaTamalou,
} from '../../src/juegos/tamalou';
import type { Asiento } from '../../src/motor/contrato';
import { describirReconstruccion } from '../contrato/verificar-reconstruccion';
import { duelo, unoContraTodos } from './duelo';

const PALOS: Record<string, string> = { p: 'picas', c: 'corazones', d: 'diamantes', t: 'treboles' };
/** Cartas abreviadas: `13p` = K de picas. */
const c = (texto: string): IdCarta[] =>
  texto.split(' ').map((t) => `${PALOS[t.at(-1)!]}-${t.slice(0, -1)}` as IdCarta);

/** Un estado de 2 jugadores: el 0 conoce los puestos de `conoce`. */
function con(
  fila: string,
  conoce: readonly number[],
  cambios: Partial<EstadoTamalou> = {},
): EstadoTamalou {
  const r = tamalou.crear({ jugadores: 2, igualar: true, recordar: false }, 'ia-tamalou');
  if (!r.ok) throw new Error(r.error);
  return {
    ...r.valor,
    filas: [
      c(fila).map((carta, i) => ({ carta, arriba: false, conocen: [conoce.includes(i), false] })),
      r.valor.filas[1]!,
    ],
    turno: 0,
    ...cambios,
  };
}

const decide = (e: EstadoTamalou, asiento: Asiento, ia = iaTamalouBasica) =>
  ia.decidir(tamalou.vistaDe(e, asiento), tamalou.accionesLegales(e, asiento), crearAzar('x'))
    .accion;

describe('IA del Tamalou', () => {
  it('cambia la carta alta que conoce por una robada baja', () => {
    const e = con('13p 5c 6c 7c', [0, 1, 2], { fase: 'robada', robada: c('2d')[0]! });
    expect(decide(e, 0)).toEqual({ tipo: 'cambiar', puesto: 0 });
  });

  it('descarta una robada alta y usa el poder para mirar una carta que no conoce', () => {
    const e = con('3p 5c 6c 7c', [0, 1, 2], { fase: 'robada', robada: c('8d')[0]! });
    // El 8 no mejora ningún puesto conocido, y el 7 desconocido vale de media más o menos lo mismo.
    expect(decide(e, 0)).toEqual({ tipo: 'descartar' });
    const s = tamalou.transicion(e, 0, { tipo: 'descartar' });
    expect(s.fase).toBe('poder');
    expect(decide(s, 0)).toEqual({ tipo: 'mirar', puesto: 3 });
  });

  it('coge del pozo una carta baja que mejora su peor puesto', () => {
    const e = con('13p 5c 6c 7c', [0, 1, 2, 3], { pozo: c('1d') });
    expect(decide(e, 0)).toEqual({ tipo: 'cogerPozo', puesto: 0 });
  });

  it('no iguala a ciegas, e iguala con una carta que conoce', () => {
    const base = con('13p 6c 2c 7c', [1], { pozo: c('6d') });
    const ciega = { ...base, fase: 'igualar' as const, pendientes: [0, 1] };
    expect(
      decide({ ...ciega, filas: [con('13p 9c 2c 7c', [1]).filas[0]!, base.filas[1]!] }, 0),
    ).toEqual({
      tipo: 'pasar',
    });
    expect(decide(ciega, 0)).toEqual({ tipo: 'igualar', puesto: 1 });
  });

  it('canta con una suma baja que conoce entera', () => {
    const e = con('1p 2c 1c 3d', [0, 1, 2, 3]);
    expect(decide(e, 0)).toEqual({ tipo: 'cantar' });
    const alta = con('13p 2c 1c 3d', [0, 1, 2, 3]);
    expect(decide(alta, 0)).not.toEqual({ tipo: 'cantar' });
  });

  it('la difícil decide rápido y es reproducible', () => {
    const r = tamalou.crear(CONFIG_TAMALOU_POR_DEFECTO, 'rapida');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    let max = 0;
    for (let i = 0; i < 80 && tamalou.resultado(e) === null; i++) {
      const asiento = tamalou.vistaDe(e, 0).turno!;
      const inicio = Date.now();
      const a = decide(e, asiento, IAS.tamalou.dificil);
      max = Math.max(max, Date.now() - inicio);
      expect(decide(e, asiento, IAS.tamalou.dificil)).toEqual(a);
      e = tamalou.transicion(e, asiento, a);
    }
    expect(max).toBeLessThan(500);
  });

  it('gana casi siempre a jugadores aleatorios', { timeout: 120_000 }, () => {
    const r = duelo(
      tamalou,
      { jugadores: 2, igualar: true, recordar: false },
      iaTamalouBasica,
      aleatorio<VistaTamalou, AccionTamalou>(),
      100,
      unoContraTodos(2),
      'azar-tamalou',
    );
    expect(r.ganadas).toBeGreaterThan(85);
  });
});

describirReconstruccion(tamalou, reconstruirTamalou, {
  configs: [CONFIG_TAMALOU_POR_DEFECTO, { jugadores: 2, igualar: false, recordar: false }],
  base: iaTamalouBasica,
});
