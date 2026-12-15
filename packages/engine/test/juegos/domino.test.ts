import { describe, expect, it } from 'vitest';
import {
  CONFIG_DOMINO_POR_DEFECTO,
  domino,
  FICHAS_DOMINO,
  ponerFicha,
  puntosFicha,
  type ConfigDomino,
  type EstadoDomino,
  type FichaDomino,
} from '../../src/juegos/domino';
import { aplicar } from '../../src/motor/aplicar';
import { describirContrato } from '../contrato/verificar-contrato';

function nueva(config: Partial<ConfigDomino> = {}, semilla = 'dom'): EstadoDomino {
  const r = domino.crear({ ...CONFIG_DOMINO_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

const f = (texto: string) => texto.split(' ').filter(Boolean) as FichaDomino[];

/** Una línea a partir de las fichas puestas siempre a la derecha. */
function linea(fichas: string) {
  return f(fichas).reduce(
    (l, ficha) => ponerFicha(l, ficha, 'der'),
    [] as ReturnType<typeof ponerFicha>,
  );
}

describirContrato(domino, {
  configs: [
    CONFIG_DOMINO_POR_DEFECTO,
    { jugadores: 2, parejas: false, puntosPartida: 50 },
    { jugadores: 3, parejas: false, puntosPartida: 50 },
    { jugadores: 4, parejas: false, puntosPartida: 50 },
    // Change opciones-domino: el dominó cubano, los modos de robo y la capicúa.
    { jugadores: 6, parejas: false, puntosPartida: 50, fichas: 9 },
    { jugadores: 2, parejas: false, puntosPartida: 50, fichas: 9, robo: 'una', capicua: true },
    { jugadores: 3, parejas: false, puntosPartida: 50, robo: 'sinRobo', capicua: true },
    { jugadores: 4, parejas: true, puntosPartida: 50, fichas: 9, robo: 'una' },
  ],
  // Las manos terminadas se enseñan en su resumen: esas fichas ya no son un secreto en la vista,
  // aunque en el reparto nuevo vuelvan a estar ocultas.
  cartasOcultas: (e, asiento) => {
    const vistas = new Set(e.resultadosManos.flatMap((r) => r.manos.flat()));
    return [...e.manos.flatMap((m, a) => (a === asiento ? [] : m)), ...e.pozo].filter(
      (x) => !vistas.has(x),
    );
  },
  pasosMaximos: 400,
});

describe('Fichas, reparto y pozo del Dominó', () => {
  it('son las 28 fichas del doble seis', () => {
    expect(FICHAS_DOMINO).toHaveLength(28);
    expect(new Set(FICHAS_DOMINO).size).toBe(28);
    expect(FICHAS_DOMINO.reduce((s, x) => s + puntosFicha(x), 0)).toBe(168);
  });

  it('en parejas, 7 fichas a cada uno y sin pozo', () => {
    const e = nueva();
    expect(e.manos.map((m) => m.length)).toEqual([7, 7, 7, 7]);
    expect(e.pozo).toEqual([]);
    expect(e.linea).toEqual([]);
  });

  it('a 2, quedan 14 en el pozo; a 3, 7', () => {
    expect(nueva({ jugadores: 2, parejas: false }).pozo).toHaveLength(14);
    expect(nueva({ jugadores: 3, parejas: false }).pozo).toHaveLength(7);
  });

  it('rechaza las parejas sin 4 jugadores', () => {
    expect(domino.crear({ jugadores: 3, parejas: true, puntosPartida: 100 }, 's').ok).toBe(false);
    expect(domino.crear({ jugadores: 4, parejas: true, puntosPartida: 70 as never }, 's').ok).toBe(
      false,
    );
  });
});

describe('La salida del Dominó', () => {
  it('con 4, sale quien tiene el doble seis y solo puede ponerlo', () => {
    const e = nueva();
    expect(e.manos[e.turno]).toContain('6-6');
    expect(domino.accionesLegales(e, e.turno)).toEqual([
      { tipo: 'poner', ficha: '6-6', lado: 'izq' },
    ]);
  });

  it('a 2, sale el doble más alto que haya en las manos', () => {
    for (let i = 0; i < 10; i++) {
      const e = nueva({ jugadores: 2, parejas: false }, `s${i}`);
      const dobles = e.manos.flat().filter((x) => x.split('-')[0] === x.split('-')[1]);
      const legales = domino.accionesLegales(e, e.turno);
      expect(legales).toHaveLength(1);
      const ficha = (legales[0] as { ficha: FichaDomino }).ficha;
      if (dobles.length > 0) expect(puntosFicha(ficha)).toBe(Math.max(...dobles.map(puntosFicha)));
    }
  });

  it('en la mano siguiente sale quien dominó, con cualquier ficha', () => {
    const e0 = nueva();
    // El 0 tiene una sola ficha, que casa: domina.
    const e: EstadoDomino = {
      ...e0,
      manos: [f('6-4'), f('0-0 0-1'), f('1-1 1-2'), f('2-2 2-3')],
      linea: linea('6-6'),
      turno: 0,
      salidaObligada: null,
    };
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '6-4', lado: 'der' });
    expect(tras.resultadosManos).toHaveLength(1);
    expect(tras.turno).toBe(0);
    expect(tras.salidaObligada).toBeNull();
    expect(domino.accionesLegales(tras, 0)).toHaveLength(7);
  });
});

describe('Poner, robar y pasar en el Dominó', () => {
  it('una ficha que casa por los dos lados da dos jugadas, y queda bien orientada', () => {
    const e0 = nueva();
    const e: EstadoDomino = {
      ...e0,
      manos: [f('2-5 0-0'), ...e0.manos.slice(1)],
      linea: linea('2-3 3-5'),
      turno: 0,
      salidaObligada: null,
    };
    expect(domino.accionesLegales(e, 0)).toEqual([
      { tipo: 'poner', ficha: '2-5', lado: 'izq' },
      { tipo: 'poner', ficha: '2-5', lado: 'der' },
    ]);
    const izq = domino.transicion(e, 0, { tipo: 'poner', ficha: '2-5', lado: 'izq' });
    expect(izq.linea[0]).toEqual({ ficha: '2-5', izq: 5, der: 2 });
    const der = domino.transicion(e, 0, { tipo: 'poner', ficha: '2-5', lado: 'der' });
    expect(der.linea.at(-1)).toEqual({ ficha: '2-5', izq: 5, der: 2 });
  });

  it('sin ficha que case y con pozo, roba y le sigue tocando', () => {
    const e0 = nueva({ jugadores: 2, parejas: false });
    const e: EstadoDomino = {
      ...e0,
      manos: [f('0-0 0-1'), f('1-1')],
      pozo: f('6-5 4-4'),
      linea: linea('6-6'),
      turno: 0,
      salidaObligada: null,
    };
    expect(domino.accionesLegales(e, 0)).toEqual([{ tipo: 'robar' }]);
    const tras = domino.transicion(e, 0, { tipo: 'robar' });
    expect(tras.turno).toBe(0);
    expect(tras.manos[0]).toContain('6-5');
    expect(tras.noTiene[0]).toEqual([]);
    expect(domino.accionesLegales(tras, 0)).toEqual([{ tipo: 'poner', ficha: '6-5', lado: 'izq' }]);
  });

  it('sin pozo, pasa y se apunta que no tiene los extremos; al poner se olvida', () => {
    const e0 = nueva();
    const e: EstadoDomino = {
      ...e0,
      manos: [f('0-0 0-1'), f('3-1 2-2'), f('4-4 1-1'), f('5-5 0-2')],
      linea: linea('3-6 6-5'),
      turno: 0,
      salidaObligada: null,
    };
    expect(domino.accionesLegales(e, 0)).toEqual([{ tipo: 'pasar' }]);
    const tras = domino.transicion(e, 0, { tipo: 'pasar' });
    expect(tras.turno).toBe(1);
    expect(tras.noTiene[0]).toEqual([3, 5]);
    const r = aplicar(domino, { ...tras, noTiene: [[3, 5], [4], [], []] }, 1, {
      tipo: 'poner',
      ficha: '3-1',
      lado: 'izq',
    });
    if (!r.ok) throw new Error(r.error);
    expect(r.valor.noTiene).toEqual([[3, 5], [], [], []]);
  });
});

describe('Dominó y cierre', () => {
  /** Seis seises en la línea, con un 6 a la izquierda y un 0 a la derecha. */
  const CIERRE = linea('6-5 5-4 4-6 6-3 3-2 2-6 6-6 6-1 1-0');

  it('con dominó en parejas, suma las fichas de los dos rivales', () => {
    const e0 = nueva();
    const e: EstadoDomino = {
      ...e0,
      manos: [f('6-4'), f('6-6'), f('0-0 0-1'), f('1-2')],
      linea: linea('6-5 5-5'),
      turno: 0,
      salidaObligada: null,
    };
    // Rivales (1 y 3): 12 + 3 = 15; el compañero (2) no cuenta.
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '6-4', lado: 'izq' });
    const r = tras.resultadosManos[0]!;
    expect(r).toMatchObject({ ganador: 0, motivo: 'domino', quien: 0, puntos: 15 });
    expect(tras.marcador).toEqual([15, 0]);
    expect(r.manos[1]).toEqual(['6-6']);
  });

  it('con cierre, gana el bando con menos puntos y suma los de los rivales', () => {
    const e0 = nueva();
    // Al poner el 0-6, los extremos son 6 y 6 con los siete seises en la línea: nadie puede.
    const e: EstadoDomino = {
      ...e0,
      manos: [f('0-6 1-1'), f('5-5 4-4'), f('0-2'), f('2-2 3-3')],
      linea: CIERRE,
      turno: 0,
      salidaObligada: null,
    };
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '0-6', lado: 'der' });
    const r = tras.resultadosManos[0]!;
    // Bando 0 (0 y 2): 2 + 2 = 4; bando 1 (1 y 3): 18 + 10 = 28.
    expect(r).toMatchObject({ ganador: 0, motivo: 'cierre', puntos: 28 });
  });

  it('un cierre empatado no da puntos', () => {
    const e0 = nueva({ jugadores: 2, parejas: false });
    const e: EstadoDomino = {
      ...e0,
      manos: [f('0-6 2-2'), f('1-3')],
      pozo: [],
      linea: CIERRE,
      turno: 0,
      salidaObligada: null,
    };
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '0-6', lado: 'der' });
    expect(tras.resultadosManos[0]).toMatchObject({ ganador: null, motivo: 'cierre', puntos: 0 });
    expect(tras.marcador).toEqual([0, 0]);
    // Sale el siguiente al que salió.
    expect(tras.turno).toBe((e.salida + 1) % 2);
  });
});

describe('Partida del Dominó', () => {
  it('termina al llegar a los puntos y gana ese bando', () => {
    const e0 = nueva();
    const e: EstadoDomino = {
      ...e0,
      marcador: [88, 40],
      manos: [f('6-4'), f('6-6'), f('0-0'), f('1-2')],
      linea: linea('6-5 5-5'),
      turno: 0,
      salidaObligada: null,
    };
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '6-4', lado: 'izq' });
    expect(tras.marcador).toEqual([103, 40]);
    expect(domino.resultado(tras)).toEqual({
      ganadores: [0, 2],
      empate: false,
      puntos: [103, 40, 103, 40],
    });
    expect(domino.accionesLegales(tras, tras.turno)).toEqual([]);
    expect(domino.vistaDe(tras, 0).turno).toBeNull();
  });

  it('se puede terminar antes con el marcador', () => {
    const e0 = nueva();
    expect(domino.finAnticipado!(e0)).toMatchObject({ empate: true });
  });
});

describe('Vista del Dominó', () => {
  it('ve sus fichas y cuántas tienen los demás, no cuáles', () => {
    const e = nueva({ jugadores: 2, parejas: false });
    const v = domino.vistaDe(e, 0);
    expect(v.miMano).toEqual(e.manos[0]);
    expect(v.fichasEnMano).toEqual([7, 7]);
    expect(v.pozo).toBe(14);
    expect(JSON.stringify(v)).not.toContain(JSON.stringify(e.manos[1]));
    expect(domino.vistaDe(e, null).miMano).toBeNull();
  });
});
