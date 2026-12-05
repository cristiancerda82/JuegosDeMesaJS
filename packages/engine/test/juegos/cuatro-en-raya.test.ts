import { describe, expect, it } from 'vitest';
import {
  casillaCuatro,
  CONFIG_CUATRO_EN_RAYA_POR_DEFECTO,
  cuatroEnRaya,
  type ConfigCuatroEnRaya,
  type EstadoCuatroEnRaya,
} from '../../src/juegos/cuatro-en-raya';
import { aplicar } from '../../src/motor/aplicar';
import { describirContrato } from '../contrato/verificar-contrato';

function nueva(config: Partial<ConfigCuatroEnRaya> = {}, semilla = 'c4'): EstadoCuatroEnRaya {
  const r = cuatroEnRaya.crear({ ...CONFIG_CUATRO_EN_RAYA_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/** Suelta fichas en esas columnas, alternando turnos desde el que toque. */
function jugar(e: EstadoCuatroEnRaya, columnas: readonly number[]): EstadoCuatroEnRaya {
  for (const columna of columnas) {
    const r = aplicar(cuatroEnRaya, e, e.turno, { tipo: 'soltar', columna });
    if (!r.ok) throw new Error(r.error);
    e = r.valor;
  }
  return e;
}

describirContrato(cuatroEnRaya, {
  configs: [
    CONFIG_CUATRO_EN_RAYA_POR_DEFECTO,
    { rondasParaGanar: 3, empieza: 'azar' },
    { rondasParaGanar: 5, empieza: 1 },
  ],
  cartasOcultas: () => [],
  pasosMaximos: 300,
});

describe('Tablero y turnos del 4 en raya', () => {
  it('empieza con 42 casillas vacías y el turno de quien dice la opción', () => {
    const e = nueva({ empieza: 1 });
    expect(e.tablero).toHaveLength(42);
    expect(e.tablero.every((c) => c === null)).toBe(true);
    expect(e.turno).toBe(1);
    expect(cuatroEnRaya.accionesLegales(e, 0)).toEqual([]);
  });

  it('al azar, empieza cada asiento con alguna semilla y siempre igual con la misma', () => {
    const empiezan = new Set(
      Array.from({ length: 20 }, (_, i) => nueva({ empieza: 'azar' }, `s${i}`).turno),
    );
    expect(empiezan).toEqual(new Set([0, 1]));
    expect(nueva({ empieza: 'azar' }, 'x').turno).toBe(nueva({ empieza: 'azar' }, 'x').turno);
  });

  it('rechaza configuraciones que no existen', () => {
    expect(cuatroEnRaya.crear({ rondasParaGanar: 2 as never, empieza: 0 }, 's').ok).toBe(false);
    expect(cuatroEnRaya.crear({ rondasParaGanar: 1, empieza: 2 }, 's').ok).toBe(false);
  });

  it('en la ronda siguiente empieza quien no empezó la anterior', () => {
    // El 0 gana en vertical en la columna 0.
    const e = jugar(nueva({ rondasParaGanar: 3 }), [0, 1, 0, 1, 0, 1, 0]);
    expect(e.rondas).toHaveLength(1);
    expect(e.empezo).toBe(1);
    expect(e.turno).toBe(1);
  });
});

describe('Soltar una ficha en el 4 en raya', () => {
  it('la ficha cae a la casilla libre más baja', () => {
    const e = jugar(nueva(), [3, 3, 3]);
    expect(e.tablero[casillaCuatro(2, 3)]).toBe(0);
    expect(e.ultima).toBe(casillaCuatro(2, 3));
  });

  it('una columna llena no es legal', () => {
    const e = jugar(nueva(), [2, 2, 2, 2, 2, 2]);
    const columnas = cuatroEnRaya.accionesLegales(e, e.turno).map((a) => a.columna);
    expect(columnas).toEqual([0, 1, 3, 4, 5, 6]);
    expect(aplicar(cuatroEnRaya, e, e.turno, { tipo: 'soltar', columna: 2 }).ok).toBe(false);
  });
});

describe('Línea de cuatro y tablas en el 4 en raya', () => {
  it('gana en horizontal y la ronda guarda la línea', () => {
    const e = jugar(nueva({ rondasParaGanar: 3 }), [0, 0, 1, 1, 2, 2, 3]);
    const r = e.rondas[0]!;
    expect(r.ganador).toBe(0);
    expect(r.linea).toEqual([0, 1, 2, 3].map((c) => casillaCuatro(0, c)));
    expect(e.marcador).toEqual([1, 0]);
    expect(e.tablero.every((c) => c === null)).toBe(true);
  });

  it('gana en diagonal', () => {
    // El 0 sube en diagonal de (0,0) a (3,3).
    const e = jugar(nueva(), [0, 1, 1, 2, 2, 3, 2, 3, 3, 6, 3]);
    const r = e.rondas[0]!;
    expect(r.ganador).toBe(0);
    expect(r.linea).toEqual([0, 1, 2, 3].map((k) => casillaCuatro(k, k)));
    expect(cuatroEnRaya.resultado(e)).toEqual({ ganadores: [0], empate: false, puntos: [1, 0] });
  });

  it('gana en la otra diagonal', () => {
    const e = jugar(nueva(), [6, 5, 5, 4, 4, 3, 4, 3, 3, 0, 3]);
    expect(e.rondas[0]!.linea).toEqual(
      [3, 2, 1, 0].map((k) => casillaCuatro(k, 6 - k)).sort((a, b) => a - b),
    );
  });

  it('una línea de cinco marca las cinco casillas', () => {
    // El 0 deja huecos en la columna 2 y la rellena al final: 0 1 _ 3 4.
    const e = jugar(nueva(), [0, 0, 1, 1, 3, 3, 4, 4, 2]);
    expect(e.rondas[0]!.linea).toEqual([0, 1, 2, 3, 4].map((c) => casillaCuatro(0, c)));
  });

  it('con el tablero lleno y sin línea, la ronda es tablas', () => {
    // Columnas por parejas, cambiando de orden cada dos filas: nadie hace cuatro.
    const orden = [0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 2, 3, 2, 3, 3, 2, 3, 2, 2, 3, 2, 3];
    const resto = [4, 5, 4, 5, 5, 4, 5, 4, 4, 5, 4, 5, 6, 6, 6, 6, 6, 6];
    const e = jugar(nueva({ rondasParaGanar: 3 }), [...orden, ...resto]);
    expect(e.rondas).toHaveLength(1);
    expect(e.rondas[0]!.ganador).toBeNull();
    expect(e.rondas[0]!.linea).toEqual([]);
    expect(e.marcador).toEqual([0, 0]);
  });
});

describe('Rondas y fin de la partida del 4 en raya', () => {
  const vertical = (col: number, otra: number) => [col, otra, col, otra, col, otra, col];

  it('a 3 rondas, gana quien gana tres', () => {
    let e = nueva({ rondasParaGanar: 3 });
    // Cada ronda empieza uno distinto; el que empieza gana en vertical.
    for (let i = 0; i < 4; i++) e = jugar(e, vertical(0, 1));
    expect(e.marcador).toEqual([2, 2]);
    expect(cuatroEnRaya.resultado(e)).toBeNull();
    e = jugar(e, vertical(0, 1));
    expect(cuatroEnRaya.resultado(e)).toEqual({ ganadores: [0], empate: false, puntos: [3, 2] });
    expect(cuatroEnRaya.accionesLegales(e, 0)).toEqual([]);
    expect(cuatroEnRaya.accionesLegales(e, 1)).toEqual([]);
    expect(cuatroEnRaya.vistaDe(e, 0).turno).toBeNull();
    expect(cuatroEnRaya.vistaDe(e, 0).ganador).toBe(0);
  });

  it('terminar antes da el marcador; a una ronda no se ofrece', () => {
    expect(cuatroEnRaya.finAnticipado!(nueva())).toBeNull();
    const e = jugar(nueva({ rondasParaGanar: 3 }), vertical(0, 1));
    expect(cuatroEnRaya.finAnticipado!(e)).toEqual({
      ganadores: [0],
      empate: false,
      puntos: [1, 0],
      anticipado: true,
    });
  });
});

describe('Vista del 4 en raya', () => {
  it('es igual para los jugadores y el espectador salvo el asiento', () => {
    const e = jugar(nueva(), [3, 4, 2]);
    const v0 = cuatroEnRaya.vistaDe(e, 0);
    const vn = cuatroEnRaya.vistaDe(e, null);
    expect({ ...v0, asiento: null }).toEqual(vn);
    expect(vn).not.toHaveProperty('azar');
    expect(vn.turno).toBe(1);
    expect(vn.ultima).toBe(casillaCuatro(0, 2));
  });
});
