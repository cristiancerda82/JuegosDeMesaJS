import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { crearAzar, Generador } from '../../src/baraja/azar';
import {
  esDoble,
  fichasDomino,
  numerosFicha,
  puntosFicha,
  type EnLinea,
  type FichaDomino,
} from '../../src/juegos/domino';
import {
  CONFIG_MATADOR_POR_DEFECTO,
  esMatadora,
  matador,
  type ConfigMatador,
  type EstadoMatador,
} from '../../src/juegos/matador';
import { describirContrato } from '../contrato/verificar-contrato';

// Matador (spec juego-matador).

function nueva(config: Partial<ConfigMatador> = {}, semilla = 'mat'): EstadoMatador {
  const r = matador.crear({ ...CONFIG_MATADOR_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

const f = (texto: string) => texto.split(' ').filter(Boolean) as FichaDomino[];
const l = (ficha: string, izq: number, der: number): EnLinea => ({
  ficha: ficha as FichaDomino,
  izq,
  der,
});

/** Un estado con las manos, la línea, el pozo y el turno dados. */
function mesa(
  manos: string[],
  linea: EnLinea[],
  pozo = '',
  extra: Partial<EstadoMatador> = {},
): EstadoMatador {
  const e = nueva({ jugadores: manos.length as ConfigMatador['jugadores'], ...extra.config });
  return {
    ...e,
    manos: manos.map(f),
    linea,
    pozo: f(pozo),
    turno: 0,
    salidaObligada: null,
    ...extra,
  };
}

const crea = (config: ConfigMatador) => matador.crear(config, 's').ok;
const poner = (e: EstadoMatador) =>
  matador.accionesLegales(e, e.turno).filter((a) => a.tipo === 'poner');

describirContrato(matador, {
  configs: [
    CONFIG_MATADOR_POR_DEFECTO,
    { jugadores: 3, puntosPartida: 50 },
    { jugadores: 4, puntosPartida: 50 },
    { jugadores: 2, puntosPartida: 50, fichas: 9 },
    { jugadores: 6, puntosPartida: 50, fichas: 9 },
  ],
  // Las manos terminadas se enseñan en su resumen: esas fichas ya no son un secreto en la vista.
  cartasOcultas: (e, asiento) => {
    const vistas = new Set(e.resultadosManos.flatMap((r) => r.manos.flat()));
    return [...e.manos.flatMap((m, a) => (a === asiento ? [] : m)), ...e.pozo].filter(
      (x) => !vistas.has(x),
    );
  },
  pasosMaximos: 400,
});

describe('Fichas y reparto del Matador', () => {
  it.each([
    [2, 6, 7, 14],
    [3, 6, 5, 13],
    [4, 6, 5, 8],
    [2, 9, 7, 41],
    [6, 9, 7, 13],
  ] as const)('a %i con doble %i: %i fichas y %i en el pozo', (n, fichas, porMano, pozo) => {
    const e = nueva({ jugadores: n, fichas });
    expect(e.manos.map((m) => m.length)).toEqual(new Array<number>(n).fill(porMano));
    expect(e.pozo).toHaveLength(pozo);
  });

  it('rechaza los jugadores de más, las parejas, los puntos y las fichas desconocidos', () => {
    expect(crea({ jugadores: 5, puntosPartida: 100 })).toBe(false);
    expect(crea({ jugadores: 7 as never, puntosPartida: 100, fichas: 9 })).toBe(false);
    expect(crea({ jugadores: 1 as never, puntosPartida: 100 })).toBe(false);
    expect(crea({ jugadores: 4, puntosPartida: 100, parejas: true } as ConfigMatador)).toBe(false);
    expect(crea({ jugadores: 2, puntosPartida: 70 as never })).toBe(false);
    expect(crea({ jugadores: 2, puntosPartida: 100, fichas: 8 as never })).toBe(false);
    expect(crea({ jugadores: 6, puntosPartida: 200, fichas: 9 })).toBe(true);
  });
});

describe('La salida del Matador', () => {
  it('sale el doble más alto (o la ficha de más puntos), y deja sus dos números', () => {
    for (let i = 0; i < 40; i++) {
      const e = nueva({ jugadores: (2 + (i % 3)) as 2 | 3 | 4 }, `salida-${i}`);
      const todas = e.manos.flat();
      const dobles = todas.filter(esDoble).sort((a, b) => puntosFicha(b) - puntosFicha(a));
      const esperada =
        dobles[0] ??
        [...todas].sort(
          (a, b) => puntosFicha(b) - puntosFicha(a) || numerosFicha(b)[1] - numerosFicha(a)[1],
        )[0]!;
      expect(e.salidaObligada).toBe(esperada);
      expect(matador.accionesLegales(e, e.turno)).toEqual([
        { tipo: 'poner', ficha: esperada, lado: 'izq' },
      ]);
      const tras = matador.transicion(e, e.turno, { tipo: 'poner', ficha: esperada, lado: 'izq' });
      const [a, b] = numerosFicha(esperada);
      expect([tras.linea[0]!.izq, tras.linea[0]!.der]).toEqual([a, b]);
    }
  });

  it('en la mano siguiente sale quien ganó, con la ficha que quiera', () => {
    const e = mesa(['6-2', '5-5 3-3'], [l('2-5', 2, 5)], '0-0 1-1');
    const tras = matador.transicion(e, 0, { tipo: 'poner', ficha: '6-2', lado: 'der' });
    expect(tras.resultadosManos).toHaveLength(1);
    expect(tras.turno).toBe(0);
    expect(tras.salidaObligada).toBeNull();
    expect(poner(tras)).toHaveLength(7);
  });
});

describe('Poner en el Matador', () => {
  it('suma siete: el 1-4 en el 6 deja un 4', () => {
    const e = mesa(['1-4 0-0', '6-6'], [l('2-6', 2, 6)], '3-3 2-2 1-1');
    expect(poner(e).filter((a) => a.ficha === '1-4')).toEqual([
      { tipo: 'poner', ficha: '1-4', lado: 'der' },
    ]);
    const tras = matador.transicion(e, 0, { tipo: 'poner', ficha: '1-4', lado: 'der' });
    expect(tras.linea.at(-1)).toEqual({ ficha: '1-4', izq: 1, der: 4 });
  });

  it('a la izquierda, el número que suma queda junto al extremo', () => {
    const e = mesa(['5-6 0-0', '6-6'], [l('2-6', 2, 6)], '3-3 2-2 1-1');
    const tras = matador.transicion(e, 0, { tipo: 'poner', ficha: '5-6', lado: 'izq' });
    expect(tras.linea[0]).toEqual({ ficha: '5-6', izq: 6, der: 5 });
  });

  it('un doble va en línea: el 3-3 en el 4 deja un 3', () => {
    const e = mesa(['3-3 0-0', '6-6'], [l('5-4', 5, 4)], '2-2 1-1 0-1');
    const tras = matador.transicion(e, 0, { tipo: 'poner', ficha: '3-3', lado: 'der' });
    expect(tras.linea.at(-1)).toEqual({ ficha: '3-3', izq: 3, der: 3 });
  });

  it('si no suma siete no se puede poner', () => {
    const e = mesa(['6-6 2-4', '1-1'], [l('6-2', 6, 2)], '3-3 0-1 5-5');
    expect(poner(e)).toEqual([]);
    expect(matador.accionesLegales(e, 0)).toEqual([{ tipo: 'robar' }]);
  });

  it('un extremo en blanco solo acepta matadoras', () => {
    const e = mesa(['4-0 6-1 2-2', '5-5'], [l('0-3', 0, 3)], '3-3 1-1 6-6');
    const izq = poner(e).filter((a) => a.tipo === 'poner' && a.lado === 'izq');
    expect(izq.map((a) => a.tipo === 'poner' && a.ficha)).toEqual(['6-1', '6-1']);
    expect(poner(e)).toContainEqual({ tipo: 'poner', ficha: '4-0', lado: 'der' });
  });
});

describe('Las matadoras', () => {
  it('son el 6-1, el 5-2, el 4-3 y el doble blanco con doble 6', () => {
    expect(fichasDomino(6).filter((x) => esMatadora(x, 6))).toEqual(['0-0', '1-6', '2-5', '3-4']);
  });

  it('con doble 9: el 5-5, el 6-4, el 7-3, el 8-2, el 9-1 y el doble blanco', () => {
    expect(fichasDomino(9).filter((x) => esMatadora(x, 9))).toEqual([
      '0-0',
      '1-9',
      '2-8',
      '3-7',
      '4-6',
      '5-5',
    ]);
    expect(esMatadora('1-6', 9)).toBe(false);
  });

  it('se pone en cualquier extremo y quien la pone elige qué número queda abierto', () => {
    const e = mesa(['1-6 3-3', '5-5'], [l('2-0', 2, 0)], '4-4 1-1 2-2');
    expect(poner(e)).toEqual([
      { tipo: 'poner', ficha: '1-6', lado: 'izq', abierto: 1 },
      { tipo: 'poner', ficha: '1-6', lado: 'izq', abierto: 6 },
      { tipo: 'poner', ficha: '1-6', lado: 'der', abierto: 1 },
      { tipo: 'poner', ficha: '1-6', lado: 'der', abierto: 6 },
    ]);
    const tras = matador.transicion(e, 0, { tipo: 'poner', ficha: '1-6', lado: 'der', abierto: 6 });
    expect(tras.linea.at(-1)).toEqual({ ficha: '1-6', izq: 6, der: 6, cruzada: true });
    expect([tras.linea[0]!.izq, tras.linea.at(-1)!.der]).toEqual([2, 6]);
  });

  it('el doble blanco deja un 0', () => {
    const e = mesa(['0-0 3-3', '5-5'], [l('4-5', 4, 5)], '4-4 1-1 2-2');
    const der = poner(e).filter((a) => a.tipo === 'poner' && a.lado === 'der');
    expect(der).toEqual([{ tipo: 'poner', ficha: '0-0', lado: 'der', abierto: 0 }]);
    const tras = matador.transicion(e, 0, der[0]!);
    expect(tras.linea.at(-1)!.der).toBe(0);
  });

  it('con doble 9 se suma 10: el 3-8 en el 2 y en el 7, y el 6-1 no es matadora', () => {
    const e = mesa(['3-8 1-6', '5-5'], [l('2-7', 2, 7)], '4-4 1-1 2-2', {
      config: { jugadores: 2, puntosPartida: 200, fichas: 9 },
    });
    expect(poner(e)).toEqual([
      { tipo: 'poner', ficha: '3-8', lado: 'izq' },
      { tipo: 'poner', ficha: '3-8', lado: 'der' },
    ]);
  });
});

describe('Robar y pasar', () => {
  it('se puede robar pudiendo poner, y le sigue tocando', () => {
    const e = mesa(['1-4 0-1', '6-6'], [l('2-6', 2, 6)], '3-3 2-2 1-1 5-5 4-4');
    const legales = matador.accionesLegales(e, 0);
    expect(legales).toContainEqual({ tipo: 'poner', ficha: '1-4', lado: 'der' });
    expect(legales).toContainEqual({ tipo: 'robar' });
    const tras = matador.transicion(e, 0, { tipo: 'robar' });
    expect(tras.turno).toBe(0);
    expect(tras.manos[0]).toHaveLength(3);
    expect(tras.pozo).toHaveLength(4);
  });

  it('las dos últimas no se roban: sin ficha que poner, pasa y se apunta', () => {
    const e = mesa(['6-6', '1-1 2-2'], [l('3-5', 3, 5)], '0-1 0-2');
    expect(matador.accionesLegales(e, 0)).toEqual([{ tipo: 'pasar' }]);
    const tras = matador.transicion(e, 0, { tipo: 'pasar' });
    expect(tras.noTiene[0]).toEqual([2, 4]);
    expect(tras.sinMatadoras[0]).toBe(true);
    expect(matador.vistaDe(tras, 1).sinMatadoras[0]).toBe(true);
    // Al poner, lo apuntado se olvida.
    const vuelve = { ...tras, turno: 0, manos: [f('4-4 6-6'), f('1-1 2-2')] };
    const puesta = matador.transicion(vuelve, 0, { tipo: 'poner', ficha: '4-4', lado: 'izq' });
    expect(puesta.noTiene[0]).toEqual([]);
    expect(puesta.sinMatadoras[0]).toBe(false);
  });
});

describe('Dominó y cierre', () => {
  it('con dominó suma lo de todos los demás: 12 y 9 dan 21', () => {
    const e = mesa(['6-2', '6-6', '4-5'], [l('2-5', 2, 5)], '0-0 1-1 3-3');
    const tras = matador.transicion(e, 0, { tipo: 'poner', ficha: '6-2', lado: 'der' });
    expect(tras.resultadosManos[0]).toMatchObject({ motivo: 'domino', ganador: 0, puntos: 21 });
    expect(tras.marcador).toEqual([21, 0, 0]);
  });

  it('con cierre gana el de menos y suma la diferencia: 15, 19 y 22 dan 11', () => {
    const e = mesa(['6-6 3-0', '5-5 6-3', '6-5 6-4 1-0'], [l('0-0', 0, 0)], '2-2 1-1');
    expect(matador.accionesLegales(e, 0)).toEqual([{ tipo: 'pasar' }]);
    const tras = matador.transicion(e, 0, { tipo: 'pasar' });
    expect(tras.resultadosManos[0]).toMatchObject({ motivo: 'cierre', ganador: 0, puntos: 11 });
  });

  it('con el mínimo empatado nadie suma, y sale el siguiente al que salió', () => {
    const e = mesa(['6-6', '5-5 1-1'], [l('0-0', 0, 0)], '2-2 3-3', { salida: 1 });
    const tras = matador.transicion(e, 0, { tipo: 'pasar' });
    expect(tras.resultadosManos[0]).toMatchObject({ motivo: 'cierre', ganador: null, puntos: 0 });
    expect(tras.salida).toBe(0);
  });
});

describe('La partida del Matador', () => {
  it('termina al llegar a los puntos al acabar la mano', () => {
    const e = mesa(['6-2', '6-6'], [l('2-5', 2, 5)], '0-0 1-1 3-3', {
      config: { jugadores: 2, puntosPartida: 50 },
      marcador: [41, 0],
    });
    const tras = matador.transicion(e, 0, { tipo: 'poner', ficha: '6-2', lado: 'der' });
    expect(tras.marcador).toEqual([53, 0]);
    expect(matador.resultado(tras)).toMatchObject({ ganadores: [0], empate: false });
    expect(matador.accionesLegales(tras, tras.turno)).toEqual([]);
  });

  it('sin manos terminadas, el fin anticipado es empate', () => {
    expect(matador.finAnticipado!(nueva())).toMatchObject({ empate: true });
  });

  it('la vista no enseña las fichas ajenas ni el pozo', () => {
    const e = nueva({ jugadores: 3 });
    const vista = matador.vistaDe(e, 1);
    expect(vista.miMano).toEqual(e.manos[1]);
    expect(vista.fichasEnMano).toEqual([5, 5, 5]);
    expect(vista.pozo).toBe(13);
    expect(JSON.stringify(vista)).not.toContain(JSON.stringify(e.manos[0]));
    expect(matador.vistaDe(e, null).miMano).toBeNull();
  });
});

describe('Propiedades del Matador', () => {
  const configArb = fc
    .record({ fichas: fc.constantFrom(6, 9), n: fc.integer({ min: 2, max: 6 }) })
    .map(({ fichas, n }): ConfigMatador => ({
      jugadores: (fichas === 6 ? Math.min(n, 4) : n) as ConfigMatador['jugadores'],
      puntosPartida: 50,
      fichas,
    }));

  it('las fichas se conservan, las jugadas casan y la partida termina', () => {
    fc.assert(
      fc.property(configArb, fc.string(), (config, semilla) => {
        const r = matador.crear(config, semilla);
        expect(r.ok).toBe(true);
        if (!r.ok) return;
        let e = r.valor;
        const fichas = config.fichas ?? 6;
        const total = fichasDomino(fichas).length;
        const g = new Generador(crearAzar(semilla));
        for (let paso = 0; paso < 6000 && matador.resultado(e) === null; paso++) {
          expect(e.manos.flat().length + e.pozo.length + e.linea.length).toBe(total);
          // Cada ficha que no es matadora suma el objetivo con su vecina.
          for (let i = 1; i < e.linea.length; i++) {
            const [antes, ahora] = [e.linea[i - 1]!, e.linea[i]!];
            if (!antes.cruzada && !ahora.cruzada) expect(antes.der + ahora.izq).toBe(fichas + 1);
          }
          const acciones = matador.accionesLegales(e, e.turno);
          expect(acciones.length).toBeGreaterThan(0);
          e = matador.transicion(e, e.turno, acciones[g.enteroHasta(acciones.length)]!);
        }
        expect(matador.resultado(e)).not.toBeNull();
      }),
      { numRuns: 80 },
    );
  });
});
