import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { iaDamasBasica, iaDamasDificil } from '../../src/ia/damas-basica';
import {
  CONFIG_DAMAS_POR_DEFECTO,
  damas,
  type AccionDamas,
  type EstadoDamas,
  type PiezaDamas,
  type VistaDamas,
} from '../../src/juegos/damas';
import { duelo, unoContraTodos } from './duelo';

const c = (nombre: string) => (Number(nombre.slice(1)) - 1) * 8 + nombre.charCodeAt(0) - 97;

function con(piezas: Record<string, PiezaDamas>): EstadoDamas {
  const r = damas.crear(CONFIG_DAMAS_POR_DEFECTO, 'ia-dam');
  if (!r.ok) throw new Error(r.error);
  const tablero = new Array<PiezaDamas | null>(64).fill(null);
  for (const [nombre, p] of Object.entries(piezas)) tablero[c(nombre)] = p;
  return { ...r.valor, tablero, turno: 0 };
}

const decide = (e: EstadoDamas, ia = iaDamasBasica) =>
  ia.decidir(damas.vistaDe(e, e.turno), damas.accionesLegales(e, e.turno), crearAzar('d')).accion;

describe('IA de las Damas', () => {
  it.each([
    ['normal', iaDamasBasica],
    ['difícil', iaDamasDificil],
  ] as const)('%s: corona cuando puede sin perder la pieza', (_n, ia) => {
    const e = con({
      c7: { duenio: 0, dama: false },
      a1: { duenio: 0, dama: false },
      h4: { duenio: 1, dama: false },
    });
    expect(decide(e, ia).camino.at(-1)).toBeOneOf([c('b8'), c('d8')]);
  });

  it('la difícil decide rápido en toda una partida y es reproducible', () => {
    const r = damas.crear(CONFIG_DAMAS_POR_DEFECTO, 'rapida');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    let max = 0;
    for (let i = 0; i < 150 && damas.resultado(e) === null; i++) {
      const inicio = Date.now();
      const a = decide(e, iaDamasDificil);
      max = Math.max(max, Date.now() - inicio);
      expect(decide(e, iaDamasDificil)).toEqual(a);
      e = damas.transicion(e, e.turno, a);
    }
    expect(max).toBeLessThan(500);
  });

  it('gana casi siempre a la aleatoria', () => {
    const r = duelo(
      damas,
      CONFIG_DAMAS_POR_DEFECTO,
      iaDamasBasica,
      aleatorio<VistaDamas, AccionDamas>(),
      100,
      unoContraTodos(2),
      'azar-dam',
    );
    expect(r.ganadas).toBeGreaterThan(85);
  });

  it.each(['brasilena', 'rusa'] as const)(
    'en las %s gana casi siempre a la aleatoria',
    (variante) => {
      const r = duelo(
        damas,
        { variante, blancas: 0 },
        iaDamasBasica,
        aleatorio<VistaDamas, AccionDamas>(),
        200,
        unoContraTodos(2),
        `azar-dam-${variante}`,
      );
      expect(r.ganadas).toBeGreaterThan(170);
    },
  );

  it('en las rusas la difícil decide rápido en toda una partida', () => {
    const r = damas.crear({ variante: 'rusa', blancas: 0 }, 'rapida-rusa');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    let max = 0;
    for (let i = 0; i < 150 && damas.resultado(e) === null; i++) {
      const inicio = Date.now();
      const a = decide(e, iaDamasDificil);
      max = Math.max(max, Date.now() - inicio);
      e = damas.transicion(e, e.turno, a);
    }
    expect(max).toBeLessThan(500);
  });
});
