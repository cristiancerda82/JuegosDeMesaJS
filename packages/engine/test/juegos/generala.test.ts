import { describe, expect, it } from 'vitest';
import {
  CONFIG_GENERALA_POR_DEFECTO,
  generala,
  hojaVaciaGenerala,
  puntosGenerala,
  type EstadoGenerala,
  type HojaGenerala,
} from '../../src/juegos/generala';
import { aplicar } from '../../src/motor/aplicar';
import { describirContrato } from '../contrato/verificar-contrato';

function nueva(semilla = 'gen', config = CONFIG_GENERALA_POR_DEFECTO): EstadoGenerala {
  const r = generala.crear(config, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/** Un estado tras tirar, con los dados y las tiradas dados. */
const tirado = (dados: number[], tiradas = 2, cambios: Partial<EstadoGenerala> = {}) => ({
  ...nueva(),
  dados,
  tiradas,
  ...cambios,
});

describirContrato(generala, {
  configs: [
    CONFIG_GENERALA_POR_DEFECTO,
    { jugadores: 3, servidaGana: false },
    { jugadores: 4, servidaGana: true },
  ],
  cartasOcultas: () => [],
  pasosMaximos: 400,
});

describe('Tiradas y dados guardados en la Generala', () => {
  it('el turno empieza tirando los cinco dados', () => {
    const e = nueva();
    expect(generala.accionesLegales(e, 0)).toEqual([{ tipo: 'tirar', guardar: [] }]);
    const r = aplicar(generala, e, 0, { tipo: 'tirar', guardar: [] });
    if (!r.ok) throw new Error(r.error);
    expect(r.valor.tiradas).toBe(1);
    expect(r.valor.dados.every((d) => d >= 1 && d <= 6)).toBe(true);
  });

  it('los dados guardados conservan su valor', () => {
    let e = generala.transicion(nueva(), 0, { tipo: 'tirar', guardar: [] });
    const antes = e.dados;
    for (let i = 0; i < 5; i++) {
      e = { ...e, tiradas: 1 };
      const tras = generala.transicion(e, 0, { tipo: 'tirar', guardar: [0, 2] });
      expect(tras.dados[0]).toBe(antes[0]);
      expect(tras.dados[2]).toBe(antes[2]);
      expect(tras.guardados).toEqual([0, 2]);
    }
  });

  it('tras tres tiradas solo se puede apuntar', () => {
    const acciones = generala.accionesLegales(tirado([1, 2, 3, 4, 6], 3), 0);
    expect(acciones.every((a) => a.tipo === 'anotar')).toBe(true);
    expect(acciones).toHaveLength(11);
    expect(generala.accionesLegales(tirado([1, 2, 3, 4, 6], 2), 0)).toHaveLength(11 + 31);
  });
});

describe('Casillas y puntos de la Generala', () => {
  const hoja = hojaVaciaGenerala();
  it.each([
    [[4, 4, 4, 2, 6], 'n4', 12],
    [[1, 2, 3, 4, 5], 'escalera', 20],
    [[6, 3, 4, 5, 2], 'escalera', 20],
    [[3, 3, 5, 5, 5], 'full', 30],
    [[2, 2, 2, 2, 6], 'poker', 40],
    [[6, 6, 6, 6, 6], 'poker', 40],
    [[6, 6, 6, 6, 6], 'generala', 50],
    [[3, 3, 5, 5, 6], 'full', 0],
    [[5, 5, 5, 5, 5], 'full', 0],
  ] as const)('%j en %s vale %i', (dados, cat, puntos) => {
    expect(puntosGenerala(dados, cat, false, hoja)).toBe(puntos);
  });

  it('apuntar termina el turno y pasa al siguiente', () => {
    const tras = generala.transicion(tirado([4, 4, 4, 2, 6]), 0, {
      tipo: 'anotar',
      categoria: 'n4',
    });
    expect(tras.hojas[0]!.n4).toBe(12);
    expect(tras.turno).toBe(1);
    expect(tras.tiradas).toBe(0);
  });

  it('tachar apunta 0', () => {
    const tras = generala.transicion(tirado([3, 3, 5, 5, 6]), 0, {
      tipo: 'anotar',
      categoria: 'full',
    });
    expect(tras.hojas[0]!.full).toBe(0);
  });

  it('la doble generala vale 100 solo con la generala apuntada con 50', () => {
    const con: HojaGenerala = { ...hoja, generala: 50 };
    const tachada: HojaGenerala = { ...hoja, generala: 0 };
    expect(puntosGenerala([2, 2, 2, 2, 2], 'dobleGenerala', false, con)).toBe(100);
    expect(puntosGenerala([2, 2, 2, 2, 2], 'dobleGenerala', false, tachada)).toBe(0);
  });
});

describe('Jugadas servidas en la Generala', () => {
  it('un full servido vale 35', () => {
    const tras = generala.transicion(tirado([3, 3, 5, 5, 5], 1), 0, {
      tipo: 'anotar',
      categoria: 'full',
    });
    expect(tras.hojas[0]!.full).toBe(35);
  });

  it('una generala servida gana la partida con la opción', () => {
    const tras = generala.transicion(tirado([4, 4, 4, 4, 4], 1), 0, {
      tipo: 'anotar',
      categoria: 'generala',
    });
    expect(tras.servida).toBe(0);
    expect(generala.resultado(tras)).toMatchObject({ ganadores: [0], empate: false });
    expect(generala.accionesLegales(tras, 1)).toEqual([]);
  });

  it('sin la opción, una generala servida vale 50', () => {
    const e = tirado([4, 4, 4, 4, 4], 1, { config: { jugadores: 2, servidaGana: false } });
    const tras = generala.transicion(e, 0, { tipo: 'anotar', categoria: 'generala' });
    expect(tras.servida).toBeNull();
    expect(tras.hojas[0]!.generala).toBe(50);
  });
});

describe('Fin de la partida de Generala', () => {
  it('termina con las hojas llenas y gana el que más suma', () => {
    const llena = (n: number): HojaGenerala => ({
      ...hojaVaciaGenerala(),
      n1: 0,
      n2: 0,
      n3: 0,
      n4: 0,
      n5: 0,
      n6: n,
      escalera: 0,
      full: 0,
      poker: 0,
      generala: 0,
      dobleGenerala: 0,
    });
    const e = { ...nueva(), hojas: [llena(24), llena(18)] };
    expect(generala.resultado(e)).toEqual({ ganadores: [0], empate: false, puntos: [24, 18] });
    expect(generala.vistaDe(e, 0).turno).toBeNull();
    const empate = { ...nueva(), hojas: [llena(18), llena(18)] };
    expect(generala.resultado(empate)).toMatchObject({ empate: true });
  });
});

describe('Vista de la Generala', () => {
  it('es la misma para todos y no tiene el azar', () => {
    const e = generala.transicion(nueva(), 0, { tipo: 'tirar', guardar: [] });
    const v = generala.vistaDe(e, 1);
    expect(v).not.toHaveProperty('azar');
    expect({ ...generala.vistaDe(e, 0), asiento: 1 }).toEqual(v);
    expect(v.dados).toEqual(e.dados);
  });
});
