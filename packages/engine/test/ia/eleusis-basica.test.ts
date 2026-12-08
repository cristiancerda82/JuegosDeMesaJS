import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import type { IdCarta } from '../../src/baraja/cartas';
import { aleatorio } from '../../src/ia/agente';
import {
  iaEleusisBasica,
  iaEleusisDificil,
  reglasPosiblesEleusis,
} from '../../src/ia/eleusis-basica';
import {
  CONFIG_ELEUSIS_POR_DEFECTO,
  eleusis,
  IDS_REGLAS_ELEUSIS,
  type AccionEleusis,
  type EstadoEleusis,
  type IdReglaEleusis,
  type VistaEleusis,
} from '../../src/juegos/eleusis';
import { duelo, unoContraTodos } from './duelo';

const PALOS: Record<string, string> = { p: 'picas', c: 'corazones', d: 'diamantes', t: 'treboles' };
const c = (texto: string): IdCarta[] =>
  texto.split(' ').map((t) => `${PALOS[t.at(-1)!]}-${t.slice(0, -1)}` as IdCarta);

function con(fila: string, mano: string, cambios: Partial<EstadoEleusis> = {}): EstadoEleusis {
  const r = eleusis.crear({ jugadores: 2, reglas: 'todas' }, 'ia-eleusis');
  if (!r.ok) throw new Error(r.error);
  return {
    ...r.valor,
    regla: 'alternarColor',
    fila: c(fila).map((carta) => ({ carta, rechazadas: [] })),
    manos: [c(mano), r.valor.manos[1]!],
    turno: 0,
    ...cambios,
  };
}

const decide = (e: EstadoEleusis, ia = iaEleusisBasica) =>
  ia.decidir(eleusis.vistaDe(e, 0), eleusis.accionesLegales(e, 0), crearAzar('x')).accion;

describe('IA del Eleusis', () => {
  it('las reglas posibles son las que explican la fila y las rechazadas', () => {
    const fila = [
      { carta: c('4p')[0]!, rechazadas: c('9t') },
      { carta: c('7c')[0]!, rechazadas: [] },
    ];
    const posibles = reglasPosiblesEleusis(fila, IDS_REGLAS_ELEUSIS, []);
    // Del 4 de picas al 7 de corazones: otro color, otra paridad, sube 3…; pero el 9 de tréboles,
    // impar tras el 4, fue rechazado: alternar par e impar no puede ser.
    expect(posibles).toContain('alternarColor');
    expect(posibles).not.toContain('alternarParidad');
    expect(posibles).not.toContain('mismoColor');
    expect(reglasPosiblesEleusis(fila, IDS_REGLAS_ELEUSIS, ['alternarColor'])).not.toContain(
      'alternarColor',
    );
  });

  it('adivina cuando solo queda una regla posible', () => {
    const descartadas = IDS_REGLAS_ELEUSIS.filter((r) => r !== 'alternarColor');
    const e = con('4p', '7c 8c', { descartadas });
    expect(decide(e)).toEqual({ tipo: 'adivinar', regla: 'alternarColor' });
  });

  it('juega la carta que cumplen más reglas posibles', () => {
    const quedan: IdReglaEleusis[] = ['alternarColor', 'alternarParidad'];
    const descartadas = IDS_REGLAS_ELEUSIS.filter((r) => !quedan.includes(r));
    // Con dos posibles, la básica no adivina; el 7 de corazones cumple las dos.
    const e = con('4p', '8c 7c', { descartadas });
    expect(decide(e)).toEqual({ tipo: 'jugar', carta: c('7c')[0] });
  });

  it('dice «No tengo jugada» si ninguna carta cumple ninguna regla posible', () => {
    const descartadas = IDS_REGLAS_ELEUSIS.filter(
      (r) => r !== 'mismoPalo' && r !== 'siguientePalo',
    );
    const e = con('4p', '8d 7d', { descartadas });
    expect(decide(e)).toEqual({ tipo: 'sinJugada' });
  });

  it('la difícil se arriesga a adivinar con pocas reglas posibles', () => {
    const quedan: IdReglaEleusis[] = ['alternarColor', 'alternarParidad'];
    const descartadas = IDS_REGLAS_ELEUSIS.filter((r) => !quedan.includes(r));
    const e = con('4p', '8c 7c', { descartadas });
    expect(decide(e, iaEleusisDificil).tipo).toBe('adivinar');
  });

  it('las dos son reproducibles y rápidas', () => {
    const r = eleusis.crear({ jugadores: 3, reglas: 'todas' }, 'rapida');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    let max = 0;
    for (let i = 0; i < 150 && eleusis.resultado(e) === null; i++) {
      const ia = i % 2 === 0 ? iaEleusisBasica : iaEleusisDificil;
      const inicio = Date.now();
      const v = eleusis.vistaDe(e, e.turno);
      const acciones = eleusis.accionesLegales(e, e.turno);
      const a = ia.decidir(v, acciones, crearAzar('x')).accion;
      max = Math.max(max, Date.now() - inicio);
      expect(ia.decidir(v, acciones, crearAzar('x')).accion).toEqual(a);
      e = eleusis.transicion(e, e.turno, a);
    }
    expect(max).toBeLessThan(100);
  });

  it('gana casi siempre a jugadores aleatorios', () => {
    const r = duelo(
      eleusis,
      CONFIG_ELEUSIS_POR_DEFECTO,
      iaEleusisBasica,
      aleatorio<VistaEleusis, AccionEleusis>(),
      100,
      unoContraTodos(3),
      'azar-eleusis',
    );
    expect(r.ganadas).toBeGreaterThan(85);
  });
});
