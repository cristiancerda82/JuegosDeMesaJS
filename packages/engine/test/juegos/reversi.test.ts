import { describe, expect, it } from 'vitest';
import {
  casillaReversi,
  CONFIG_REVERSI_POR_DEFECTO,
  reversi,
  type EstadoReversi,
} from '../../src/juegos/reversi';
import { aplicar } from '../../src/motor/aplicar';
import { describirContrato } from '../contrato/verificar-contrato';

function nueva(config = CONFIG_REVERSI_POR_DEFECTO, semilla = 'rev'): EstadoReversi {
  const r = reversi.crear(config, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/** Casilla por su nombre: «d3» es la columna d y la fila 3. */
const c = (nombre: string) => casillaReversi(Number(nombre[1]) - 1, nombre.charCodeAt(0) - 97);

describirContrato(reversi, {
  configs: [CONFIG_REVERSI_POR_DEFECTO, { negras: 1 }, { negras: 'azar' }],
  cartasOcultas: () => [],
  pasosMaximos: 200,
});

describe('Tablero inicial del Reversi', () => {
  it('cuatro fichas en el centro y empiezan las negras con cuatro jugadas', () => {
    const e = nueva();
    expect(e.tablero[c('d4')]).toBe(1);
    expect(e.tablero[c('e5')]).toBe(1);
    expect(e.tablero[c('d5')]).toBe(0);
    expect(e.tablero[c('e4')]).toBe(0);
    expect(e.turno).toBe(0);
    const casillas = reversi
      .accionesLegales(e, 0)
      .map((a) => (a.tipo === 'poner' ? a.casilla : -1))
      .sort((x, y) => x - y);
    expect(casillas).toEqual([c('d3'), c('c4'), c('f5'), c('e6')].sort((x, y) => x - y));
  });

  it('con las negras en el segundo asiento, empieza el segundo', () => {
    const e = nueva({ negras: 1 });
    expect(e.turno).toBe(1);
    expect(e.tablero[c('d5')]).toBe(1);
  });
});

describe('Poner y voltear en el Reversi', () => {
  it('poner en d3 voltea d4', () => {
    const r = aplicar(reversi, nueva(), 0, { tipo: 'poner', casilla: c('d3') });
    if (!r.ok) throw new Error(r.error);
    expect(r.valor.tablero[c('d4')]).toBe(0);
    expect(reversi.vistaDe(r.valor, null).fichas).toEqual([4, 1]);
    expect(r.valor.ultima?.volteadas).toEqual([c('d4')]);
  });

  it('una casilla que no encierra nada no es jugable', () => {
    expect(aplicar(reversi, nueva(), 0, { tipo: 'poner', casilla: c('a1') }).ok).toBe(false);
  });

  it('voltea en varias direcciones a la vez', () => {
    // Desde a1 se encierran b1 (hacia la derecha), a2 (hacia arriba) y b2 (en diagonal).
    const t = new Array<number | null>(64).fill(null);
    t[c('b1')] = 1;
    t[c('c1')] = 0;
    t[c('a2')] = 1;
    t[c('a3')] = 0;
    t[c('b2')] = 1;
    t[c('c3')] = 0;
    const e: EstadoReversi = { ...nueva(), tablero: t, turno: 0 };
    const tras = reversi.transicion(e, 0, { tipo: 'poner', casilla: c('a1') });
    expect([c('b1'), c('a2'), c('b2')].map((i) => tras.tablero[i])).toEqual([0, 0, 0]);
  });
});

describe('Pasar en el Reversi', () => {
  it('sin jugadas, la única es pasar, y vuelve a jugar el rival', () => {
    const t = new Array<number | null>(64).fill(null);
    t[c('a1')] = 0;
    t[c('b1')] = 1;
    const e: EstadoReversi = { ...nueva(), tablero: t, turno: 1 };
    expect(reversi.accionesLegales(e, 1)).toEqual([{ tipo: 'pasar' }]);
    const tras = reversi.transicion(e, 1, { tipo: 'pasar' });
    expect(tras.turno).toBe(0);
    expect(reversi.accionesLegales(tras, 0)).toEqual([{ tipo: 'poner', casilla: c('c1') }]);
  });
});

describe('Fin y recuento del Reversi', () => {
  it('con el tablero lleno gana quien tiene más fichas', () => {
    const t = Array.from({ length: 64 }, (_, i) => (i < 40 ? 0 : 1));
    const e: EstadoReversi = { ...nueva(), tablero: t };
    expect(reversi.resultado(e)).toEqual({ ganadores: [0], empate: false, puntos: [40, 24] });
    expect(reversi.accionesLegales(e, e.turno)).toEqual([]);
    expect(reversi.vistaDe(e, 0).turno).toBeNull();
  });

  it('con las mismas fichas es empate', () => {
    const t = Array.from({ length: 64 }, (_, i) => (i < 32 ? 0 : 1));
    expect(reversi.resultado({ ...nueva(), tablero: t })).toMatchObject({ empate: true });
  });
});

describe('Vista del Reversi', () => {
  it('es la misma para todos salvo el asiento', () => {
    const e = nueva();
    expect({ ...reversi.vistaDe(e, 0), asiento: null }).toEqual(reversi.vistaDe(e, null));
    expect(reversi.vistaDe(e, 1)).not.toHaveProperty('azar');
  });
});
