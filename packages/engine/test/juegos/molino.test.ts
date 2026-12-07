import { describe, expect, it } from 'vitest';
import {
  CONFIG_MOLINO_POR_DEFECTO,
  LINEAS_MOLINO,
  molino,
  VECINOS_MOLINO,
  type EstadoMolino,
} from '../../src/juegos/molino';
import { aplicar } from '../../src/motor/aplicar';
import { describirContrato } from '../contrato/verificar-contrato';

function nueva(config = CONFIG_MOLINO_POR_DEFECTO, semilla = 'mol'): EstadoMolino {
  const r = molino.crear(config, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/** Un estado con las fichas dadas y todo puesto (fase de mover). */
function conFichas(propias: number[], rivales: number[], cambios: Partial<EstadoMolino> = {}) {
  const puntos = new Array<number | null>(24).fill(null);
  for (const p of propias) puntos[p] = 0;
  for (const p of rivales) puntos[p] = 1;
  return { ...nueva(), puntos, porPoner: [0, 0], ...cambios };
}

describirContrato(molino, {
  configs: [
    CONFIG_MOLINO_POR_DEFECTO,
    { empieza: 1, volar: false },
    { empieza: 'azar', volar: true },
  ],
  cartasOcultas: () => [],
  pasosMaximos: 400,
});

describe('Tablero y fichas del Molino', () => {
  it('24 puntos, 16 líneas y vecinos simétricos', () => {
    expect(LINEAS_MOLINO).toHaveLength(16);
    expect(VECINOS_MOLINO).toHaveLength(24);
    VECINOS_MOLINO.forEach((vs, p) => vs.forEach((q) => expect(VECINOS_MOLINO[q]).toContain(p)));
    // Las esquinas tienen 2 vecinos; los medios del cuadrado del medio, 4.
    expect(VECINOS_MOLINO[0]).toHaveLength(2);
    expect(VECINOS_MOLINO[9]).toHaveLength(4);
  });

  it('empieza vacío con 9 fichas por poner cada uno', () => {
    const e = nueva();
    expect(e.puntos.every((d) => d === null)).toBe(true);
    expect(e.porPoner).toEqual([9, 9]);
    expect(molino.accionesLegales(e, 0)).toHaveLength(24);
    expect(nueva({ empieza: 1, volar: true }).turno).toBe(1);
  });
});

describe('Poner, mover y volar en el Molino', () => {
  it('poner gasta una ficha y pasa el turno', () => {
    const r = aplicar(molino, nueva(), 0, { tipo: 'poner', punto: 5 });
    if (!r.ok) throw new Error(r.error);
    expect(r.valor.puntos[5]).toBe(0);
    expect(r.valor.porPoner).toEqual([8, 9]);
    expect(r.valor.turno).toBe(1);
  });

  it('en la fase de mover solo se va a un vecino libre', () => {
    const e = conFichas([0, 2, 4, 6], [16, 18, 20, 22]);
    const movs = molino.accionesLegales(e, 0);
    expect(movs).toContainEqual({ tipo: 'mover', desde: 0, hasta: 1 });
    expect(movs).not.toContainEqual({ tipo: 'mover', desde: 0, hasta: 12 });
    expect(
      movs.every((a) => a.tipo === 'mover' && VECINOS_MOLINO[a.desde]!.includes(a.hasta)),
    ).toBe(true);
  });

  it('con 3 fichas y la opción, vuela a cualquier punto libre', () => {
    const e = conFichas([0, 2, 4], [16, 18, 20, 22]);
    expect(molino.accionesLegales(e, 0)).toContainEqual({ tipo: 'mover', desde: 0, hasta: 12 });
    const sin = { ...e, config: { empieza: 0 as const, volar: false } };
    expect(molino.accionesLegales(sin, 0)).not.toContainEqual({
      tipo: 'mover',
      desde: 0,
      hasta: 12,
    });
  });
});

describe('Molino y quitar en el Molino', () => {
  it('formar un molino obliga a quitar una ficha que no esté en molino', () => {
    // El 0 tiene 0 y 1; al poner en 2 forma el molino del lado de arriba del cuadrado exterior.
    const e: EstadoMolino = {
      ...conFichas([0, 1], [8, 9, 10, 20], { porPoner: [5, 5] }),
      turno: 0,
    };
    const tras = molino.transicion(e, 0, { tipo: 'poner', punto: 2 });
    expect(tras.quitando).toBe(0);
    expect(tras.turno).toBe(0);
    // 8, 9 y 10 forman molino: solo se puede quitar la 20.
    expect(molino.accionesLegales(tras, 0)).toEqual([{ tipo: 'quitar', punto: 20 }]);
    const quitada = molino.transicion(tras, 0, { tipo: 'quitar', punto: 20 });
    expect(quitada.puntos[20]).toBeNull();
    expect(quitada.quitadas).toEqual([0, 1]);
    expect(quitada.turno).toBe(1);
  });

  it('si todas las del rival están en molino, se puede quitar cualquiera', () => {
    const e: EstadoMolino = { ...conFichas([0, 1], [8, 9, 10], { porPoner: [5, 5] }), turno: 0 };
    const tras = molino.transicion(e, 0, { tipo: 'poner', punto: 2 });
    expect(molino.accionesLegales(tras, 0)).toHaveLength(3);
  });
});

describe('Fin y tablas del Molino', () => {
  it('pierde quien se queda con 2 fichas', () => {
    const e: EstadoMolino = { ...conFichas([0, 1, 3], [16, 18, 20]), turno: 0 };
    const tras = molino.transicion(e, 0, { tipo: 'mover', desde: 3, hasta: 2 });
    const fin = molino.transicion(tras, 0, { tipo: 'quitar', punto: 16 });
    expect(molino.resultado(fin)).toEqual({ ganadores: [0], empate: false, puntos: [3, 2] });
  });

  it('pierde quien no puede mover', () => {
    // El 1 tiene sus fichas en las esquinas del cuadrado exterior, rodeadas por las del 0.
    const e: EstadoMolino = {
      ...conFichas([1, 3, 5, 7], [0, 2, 4, 6]),
      turno: 1,
    };
    expect(molino.accionesLegales(e, 1)).toEqual([]);
    expect(molino.resultado(e)).toMatchObject({ ganadores: [0], empate: false });
  });

  it('50 jugadas de mover sin molino son tablas', () => {
    const e = { ...conFichas([0, 2, 4, 6], [16, 18, 20, 22]), sinMolino: 50 };
    expect(molino.resultado(e)).toMatchObject({ empate: true });
  });
});

describe('Vista del Molino', () => {
  it('dice quién quita tras un molino y no tiene el azar', () => {
    const e: EstadoMolino = { ...conFichas([0, 1], [8, 20], { porPoner: [5, 5] }), turno: 0 };
    const tras = molino.transicion(e, 0, { tipo: 'poner', punto: 2 });
    const v = molino.vistaDe(tras, 1);
    expect(v.quitando).toBe(0);
    expect(v.ultima).toMatchObject({ molino: true });
    expect(v).not.toHaveProperty('azar');
  });
});
