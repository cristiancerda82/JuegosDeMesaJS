import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { IAS } from '../../src/ia/ias';
import { iaReversiBasica, iaReversiDificil } from '../../src/ia/reversi-basica';
import {
  casillaReversi,
  CONFIG_REVERSI_POR_DEFECTO,
  reversi,
  type AccionReversi,
  type EstadoReversi,
  type VistaReversi,
} from '../../src/juegos/reversi';
import { duelo, unoContraTodos } from './duelo';

const c = (nombre: string) => casillaReversi(Number(nombre[1]) - 1, nombre.charCodeAt(0) - 97);

function nueva(): EstadoReversi {
  const r = reversi.crear(CONFIG_REVERSI_POR_DEFECTO, 'ia-rev');
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

const decide = (e: EstadoReversi, ia = iaReversiBasica) =>
  ia.decidir(reversi.vistaDe(e, e.turno), reversi.accionesLegales(e, e.turno), crearAzar('r'))
    .accion;

describe('IA del Reversi', () => {
  it('toma la esquina', () => {
    const ia = iaReversiBasica;
    // Las negras (0) pueden poner en a1 encerrando b2.
    const t = new Array<number | null>(64).fill(null);
    t[c('b2')] = 1;
    t[c('c3')] = 0;
    t[c('d4')] = 1;
    t[c('e5')] = 0;
    t[c('d5')] = 1;
    t[c('d6')] = 0;
    const e: EstadoReversi = { ...nueva(), tablero: t, turno: 0 };
    expect(decide(e, ia)).toEqual({ tipo: 'poner', casilla: c('a1') });
  });

  it('pasa cuando no tiene jugadas', () => {
    const t = new Array<number | null>(64).fill(null);
    t[c('a1')] = 0;
    t[c('b1')] = 1;
    expect(decide({ ...nueva(), tablero: t, turno: 1 })).toEqual({ tipo: 'pasar' });
  });

  it('la difícil decide rápido en toda una partida y es reproducible', () => {
    let e = nueva();
    let max = 0;
    for (let i = 0; i < 70 && reversi.resultado(e) === null; i++) {
      const inicio = Date.now();
      const a = decide(e, iaReversiDificil);
      max = Math.max(max, Date.now() - inicio);
      expect(decide(e, iaReversiDificil)).toEqual(a);
      e = reversi.transicion(e, e.turno, a);
    }
    expect(max).toBeLessThan(500);
  });

  it('gana casi siempre a la aleatoria', () => {
    const r = duelo(
      reversi,
      CONFIG_REVERSI_POR_DEFECTO,
      IAS.reversi.normal,
      aleatorio<VistaReversi, AccionReversi>(),
      100,
      unoContraTodos(2),
      'azar-rev',
    );
    expect(r.ganadas).toBeGreaterThan(85);
  });
});
