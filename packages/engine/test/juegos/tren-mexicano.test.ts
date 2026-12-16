import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { crearAzar, Generador } from '../../src/baraja/azar';
import type { EnLinea, FichaDomino } from '../../src/juegos/domino';
import {
  CONFIG_TREN_MEXICANO_POR_DEFECTO,
  extremoTren,
  FICHAS_TREN_MEXICANO,
  trenMexicano,
  type ConfigTrenMexicano,
  type EstadoTrenMexicano,
  type ResultadoManoTren,
  type Tren,
} from '../../src/juegos/tren-mexicano';
import { describirContrato } from '../contrato/verificar-contrato';

// Tren mexicano (spec juego-tren-mexicano).

function nueva(config: Partial<ConfigTrenMexicano> = {}, semilla = 'tren'): EstadoTrenMexicano {
  const r = trenMexicano.crear({ ...CONFIG_TREN_MEXICANO_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

const f = (texto: string) => texto.split(' ').filter(Boolean) as FichaDomino[];
const l = (ficha: string, izq: number, der: number): EnLinea => ({
  ficha: ficha as FichaDomino,
  izq,
  der,
});
const tren = (fichas: EnLinea[] = [], abierto = false): Tren => ({ fichas, abierto });

/** Un estado con las manos y el pozo dados, la estación en el 12 y le toca al 0. */
function mesa(
  manos: string[],
  pozo = '',
  extra: Partial<EstadoTrenMexicano> = {},
): EstadoTrenMexicano {
  const e = nueva({ jugadores: manos.length as ConfigTrenMexicano['jugadores'], ...extra.config });
  return {
    ...e,
    manos: manos.map(f),
    pozo: f(pozo),
    trenes: manos.map(() => tren()),
    turno: 0,
    ...extra,
  };
}

const legales = (e: EstadoTrenMexicano) => trenMexicano.accionesLegales(e, e.turno);
const crea = (config: ConfigTrenMexicano) => trenMexicano.crear(config, 's').ok;

describirContrato(trenMexicano, {
  configs: [
    { jugadores: 2, manos: 7 },
    { jugadores: 4, manos: 7 },
    { jugadores: 8, manos: 7 },
  ],
  // Las manos terminadas se enseñan en su resumen: esas fichas ya no son un secreto en la vista.
  cartasOcultas: (e, asiento) => {
    const vistas = new Set(e.resultadosManos.flatMap((r) => r.manos.flat()));
    return [...e.manos.flatMap((m, a) => (a === asiento ? [] : m)), ...e.pozo].filter(
      (x) => !vistas.has(x),
    );
  },
  pasosMaximos: 4000,
});

describe('Fichas y reparto del Tren mexicano', () => {
  it.each([
    [2, 15, 60],
    [4, 15, 30],
    [5, 12, 30],
    [6, 12, 18],
    [8, 10, 10],
  ] as const)('a %i, %i fichas cada uno y %i en el pozo', (jugadores, cada, pozo) => {
    const e = nueva({ jugadores });
    expect(e.manos.map((m) => m.length)).toEqual(new Array(jugadores).fill(cada));
    expect(e.pozo).toHaveLength(pozo);
    expect(e.estacion).toBe(12);
    expect([...e.manos.flat(), ...e.pozo]).not.toContain('12-12');
    expect(new Set([...e.manos.flat(), ...e.pozo]).size).toBe(90);
  });

  it('rechaza 1 o 9 jugadores, otras manos y las parejas', () => {
    expect(crea({ jugadores: 1 as never })).toBe(false);
    expect(crea({ jugadores: 9 as never })).toBe(false);
    expect(crea({ jugadores: 4, manos: 5 as never })).toBe(false);
    expect(crea({ jugadores: 4, parejas: true } as never)).toBe(false);
    expect(crea({ jugadores: 8, manos: 7 })).toBe(true);
  });

  it('las fichas del juego van del 0-0 al 12-12', () => {
    expect(FICHAS_TREN_MEXICANO).toHaveLength(91);
  });
});

describe('La estación y las manos', () => {
  it('la primera mano empieza el asiento 0 con el 12-12; la segunda, el 1 con el 11-11', () => {
    const e = nueva({ jugadores: 2 });
    expect(e.turno).toBe(0);
    // Un cierre: el pozo vacío y los dos pasan.
    let s = mesa(['3-4', '5-6'], '');
    s = trenMexicano.transicion(s, 0, { tipo: 'pasar' });
    s = trenMexicano.transicion(s, 1, { tipo: 'pasar' });
    expect(s.resultadosManos).toHaveLength(1);
    expect(s.estacion).toBe(11);
    expect(s.turno).toBe(1);
    expect([...s.manos.flat(), ...s.pozo]).not.toContain('11-11');
  });
});

describe('Los trenes', () => {
  it('se empieza el propio tren o el mexicano con el número de la estación', () => {
    const e = mesa(['12-5 3-4', '1-1']);
    expect(legales(e)).toEqual([
      { tipo: 'poner', ficha: '12-5', tren: 0 },
      { tipo: 'poner', ficha: '12-5', tren: 'mexicano' },
    ]);
    const tras = trenMexicano.transicion(e, 0, { tipo: 'poner', ficha: '12-5', tren: 0 });
    expect(tras.trenes[0]!.fichas).toEqual([l('12-5', 12, 5)]);
    expect(extremoTren(tras.trenes[0]!, 12)).toBe(5);
    expect(tras.turno).toBe(1);
  });

  it('en un tren ajeno cerrado no se puede poner; abierto, sí', () => {
    const cerrado = mesa(['5-2 0-0', '1-1'], '', {
      trenes: [tren(), tren([l('12-5', 12, 5)])],
    });
    expect(legales(cerrado).some((a) => a.tipo === 'poner' && a.tren === 1)).toBe(false);
    const abierto = { ...cerrado, trenes: [tren(), tren([l('12-5', 12, 5)], true)] };
    expect(legales(abierto)).toContainEqual({ tipo: 'poner', ficha: '5-2', tren: 1 });
  });
});

describe('Robar, pasar y los trenes abiertos', () => {
  it('sin ficha se roba una; si no casa, se pasa y el tren queda abierto', () => {
    let e = mesa(['3-4', '12-1'], '5-6 0-1');
    expect(legales(e)).toEqual([{ tipo: 'robar' }]);
    e = trenMexicano.transicion(e, 0, { tipo: 'robar' });
    expect(e.manos[0]).toEqual(f('3-4 5-6'));
    expect(e.turno).toBe(0);
    expect(legales(e)).toEqual([{ tipo: 'pasar' }]);
    e = trenMexicano.transicion(e, 0, { tipo: 'pasar' });
    expect(e.trenes[0]!.abierto).toBe(true);
    expect(e.noTiene[0]).toEqual([12]);
    expect(e.turno).toBe(1);
    expect(legales(e)).toContainEqual({ tipo: 'poner', ficha: '12-1', tren: 0 });
  });

  it('si la robada casa, se pone', () => {
    let e = mesa(['3-4', '1-1'], '12-6');
    e = trenMexicano.transicion(e, 0, { tipo: 'robar' });
    expect(legales(e)).toContainEqual({ tipo: 'poner', ficha: '12-6', tren: 0 });
    expect(legales(e)).not.toContainEqual({ tipo: 'pasar' });
  });

  it('el dueño cierra su tren al poner en él', () => {
    const e = mesa(['12-3 1-1', '2-2'], '', { trenes: [tren([], true), tren()] });
    const tras = trenMexicano.transicion(e, 0, { tipo: 'poner', ficha: '12-3', tren: 0 });
    expect(tras.trenes[0]!.abierto).toBe(false);
  });

  it('quien pone en un tren ajeno abierto lo deja abierto', () => {
    const e = mesa(['12-3 1-1', '2-2'], '', { trenes: [tren(), tren([], true)] });
    const tras = trenMexicano.transicion(e, 0, { tipo: 'poner', ficha: '12-3', tren: 1 });
    expect(tras.trenes[1]!.abierto).toBe(true);
  });
});

describe('Los dobles por cubrir', () => {
  const conSiete = (manos: string[], pozo = '') =>
    mesa(manos, pozo, { trenes: [tren([l('12-7', 12, 7)]), ...manos.slice(1).map(() => tren())] });

  it('quien pone un doble vuelve a jugar y solo puede cubrirlo', () => {
    const e = conSiete(['7-7 7-2 12-1', '1-1']);
    const tras = trenMexicano.transicion(e, 0, { tipo: 'poner', ficha: '7-7', tren: 0 });
    expect(tras.turno).toBe(0);
    expect(tras.dobleAbierto).toEqual({ tren: 0, numero: 7 });
    expect(legales(tras)).toEqual([{ tipo: 'poner', ficha: '7-2', tren: 0 }]);
    const cubierto = trenMexicano.transicion(tras, 0, { tipo: 'poner', ficha: '7-2', tren: 0 });
    expect(cubierto.dobleAbierto).toBeNull();
    expect(cubierto.turno).toBe(1);
  });

  it('si no lo cubre, roba, pasa, y el siguiente solo puede cubrirlo', () => {
    let e = conSiete(['7-7 1-1', '7-5 12-1'], '3-3 4-4');
    e = trenMexicano.transicion(e, 0, { tipo: 'poner', ficha: '7-7', tren: 0 });
    expect(legales(e)).toEqual([{ tipo: 'robar' }]);
    e = trenMexicano.transicion(e, 0, { tipo: 'robar' });
    e = trenMexicano.transicion(e, 0, { tipo: 'pasar' });
    expect(e.turno).toBe(1);
    expect(e.trenes[0]!.abierto).toBe(true);
    expect(e.dobleAbierto).toEqual({ tren: 0, numero: 7 });
    expect(legales(e)).toEqual([{ tipo: 'poner', ficha: '7-5', tren: 0 }]);
  });

  it('un doble como última ficha termina la mano', () => {
    const e = conSiete(['7-7', '1-1']);
    const tras = trenMexicano.transicion(e, 0, { tipo: 'poner', ficha: '7-7', tren: 0 });
    expect(tras.resultadosManos[0]!.motivo).toBe('domino');
  });
});

describe('Fin de la mano', () => {
  it('dominó: cada uno suma lo que le queda', () => {
    const e = mesa(['12-1', '5-6 6-6', '9-9 8-5 4-6']);
    const tras = trenMexicano.transicion(e, 0, { tipo: 'poner', ficha: '12-1', tren: 0 });
    const r = tras.resultadosManos[0]!;
    expect(r).toMatchObject({ quien: 0, motivo: 'domino', estacion: 12, puntos: [0, 23, 41] });
    expect(tras.marcador).toEqual([0, 23, 41]);
    expect(tras.estacion).toBe(11);
  });

  it('cierre: con el pozo vacío y todos pasando seguidos', () => {
    let e = mesa(['3-4', '5-6']);
    e = trenMexicano.transicion(e, 0, { tipo: 'pasar' });
    expect(e.resultadosManos).toHaveLength(0);
    e = trenMexicano.transicion(e, 1, { tipo: 'pasar' });
    expect(e.resultadosManos[0]).toMatchObject({ motivo: 'cierre', quien: null, puntos: [7, 11] });
  });
});

describe('Partida del Tren mexicano', () => {
  it('tras la séptima mano de la corta gana el de menos puntos', () => {
    const previa = { marcadorTras: [100, 80, 130] } as unknown as ResultadoManoTren;
    const e = mesa(['12-1', '2-3', '4-6'], '', {
      config: { jugadores: 3, manos: 7 },
      resultadosManos: new Array(6).fill(previa),
      marcador: [100, 80, 130],
      estacion: 6,
    });
    const s = { ...e, trenes: [tren(), tren(), tren()], manos: [f('6-1'), f('2-3'), f('4-6')] };
    const tras = trenMexicano.transicion(s, 0, { tipo: 'poner', ficha: '6-1', tren: 0 });
    expect(tras.marcador).toEqual([100, 85, 140]);
    expect(trenMexicano.resultado(tras)).toMatchObject({ ganadores: [1] });
    expect(trenMexicano.accionesLegales(tras, tras.turno)).toEqual([]);
  });

  it('terminar antes da como ganador al de menos puntos', () => {
    const previa = { marcadorTras: [40, 25] } as unknown as ResultadoManoTren;
    const e = { ...nueva({ jugadores: 2 }), resultadosManos: [previa] };
    expect(trenMexicano.finAnticipado!(e)).toMatchObject({ ganadores: [1], anticipado: true });
  });
});

describe('Vista del Tren mexicano', () => {
  it('ve su mano y los trenes, y de los demás solo cuántas fichas tienen', () => {
    const e = nueva({ jugadores: 3 });
    const v = trenMexicano.vistaDe(e, 1);
    expect(v.miMano).toEqual(e.manos[1]);
    expect(v.fichasEnMano).toEqual([15, 15, 15]);
    expect(v.pozo).toBe(45);
    expect(v.estacion).toBe(12);
    expect(JSON.stringify(v)).not.toContain(JSON.stringify(e.manos[0]));
    expect(trenMexicano.vistaDe(e, null).miMano).toBeNull();
  });
});

describe('Propiedades del Tren mexicano', () => {
  it('las fichas se conservan, los trenes casan y la partida termina', () => {
    fc.assert(
      fc.property(fc.integer({ min: 2, max: 8 }), fc.string(), (n, semilla) => {
        const config = { jugadores: n as ConfigTrenMexicano['jugadores'], manos: 7 as const };
        const r = trenMexicano.crear(config, semilla);
        expect(r.ok).toBe(true);
        if (!r.ok) return;
        let e = r.valor;
        const g = new Generador(crearAzar(semilla));
        for (let paso = 0; paso < 20000 && trenMexicano.resultado(e) === null; paso++) {
          const trenes = [...e.trenes, e.mexicano];
          const enTrenes = trenes.reduce((s, t) => s + t.fichas.length, 0);
          expect(e.manos.flat().length + e.pozo.length + enTrenes).toBe(90);
          for (const t of trenes)
            t.fichas.forEach((x, i) =>
              expect(x.izq).toBe(i === 0 ? e.estacion : t.fichas[i - 1]!.der),
            );
          const acciones = trenMexicano.accionesLegales(e, e.turno);
          expect(acciones.length).toBeGreaterThan(0);
          e = trenMexicano.transicion(e, e.turno, acciones[g.enteroHasta(acciones.length)]!);
        }
        expect(trenMexicano.resultado(e)).not.toBeNull();
      }),
      { numRuns: 30 },
    );
  });
});
