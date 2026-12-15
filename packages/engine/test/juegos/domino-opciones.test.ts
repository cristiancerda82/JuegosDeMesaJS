import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import {
  CONFIG_DOMINO_POR_DEFECTO,
  domino,
  fichasDomino,
  ponerFicha,
  puntosFicha,
  type ConfigDomino,
  type EstadoDomino,
  type FichaDomino,
} from '../../src/juegos/domino';
import { Generador } from '../../src/baraja/azar';

// Change opciones-domino: doble 9, modos de robo y capicúa (spec juego-domino).

function nueva(config: Partial<ConfigDomino> = {}, semilla = 'dom'): EstadoDomino {
  const r = domino.crear({ ...CONFIG_DOMINO_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

const f = (texto: string) => texto.split(' ').filter(Boolean) as FichaDomino[];

function linea(fichas: string) {
  return f(fichas).reduce(
    (l, ficha) => ponerFicha(l, ficha, 'der'),
    [] as ReturnType<typeof ponerFicha>,
  );
}

const crea = (config: ConfigDomino) => domino.crear(config, 's').ok;

describe('Doble 9', () => {
  it('son las 55 fichas del 0 al 9', () => {
    const fichas = fichasDomino(9);
    expect(fichas).toHaveLength(55);
    expect(new Set(fichas).size).toBe(55);
    expect(fichas.reduce((s, x) => s + puntosFicha(x), 0)).toBe(495);
  });

  it.each([
    [2, 10, 35],
    [3, 10, 25],
    [4, 10, 15],
    [5, 10, 5],
    [6, 9, 1],
  ] as const)('con %i jugadores, %i fichas a cada uno y %i en el pozo', (n, porMano, pozo) => {
    const e = nueva({ jugadores: n, parejas: false, fichas: 9 });
    expect(e.manos.map((m) => m.length)).toEqual(new Array<number>(n).fill(porMano));
    expect(e.pozo).toHaveLength(pozo);
  });

  it('con 4 se juega también en parejas', () => {
    expect(nueva({ fichas: 9 }).manos.map((m) => m.length)).toEqual([10, 10, 10, 10]);
  });

  it('rechaza más de 4 con doble 6, más de 6 con doble 9 y las parejas sin 4', () => {
    const base = { parejas: false, puntosPartida: 100 } as const;
    expect(crea({ ...base, jugadores: 5 })).toBe(false);
    expect(crea({ ...base, jugadores: 6, fichas: 6 })).toBe(false);
    expect(crea({ ...base, jugadores: 7 as never, fichas: 9 })).toBe(false);
    expect(crea({ ...base, jugadores: 6, fichas: 9, parejas: true })).toBe(false);
    expect(crea({ ...base, jugadores: 4, fichas: 8 as never })).toBe(false);
    expect(crea({ ...base, jugadores: 4, robo: 'nunca' as never })).toBe(false);
    expect(crea({ ...base, jugadores: 6, fichas: 9 })).toBe(true);
  });

  it('sin las opciones nuevas, la partida es igual que antes', () => {
    const antes = nueva({ jugadores: 2, parejas: false }, 'igual');
    const con = nueva({ jugadores: 2, parejas: false, fichas: 6, robo: 'hastaPoder' }, 'igual');
    expect(con.manos).toEqual(antes.manos);
    expect(con.pozo).toEqual(antes.pozo);
  });
});

describe('Modos de robo', () => {
  const base = (robo?: NonNullable<ConfigDomino['robo']>): EstadoDomino => ({
    ...nueva({ jugadores: 2, parejas: false, ...(robo ? { robo } : {}) }),
    manos: [f('0-0 0-1'), f('1-1')],
    pozo: f('6-5 4-4'),
    linea: linea('6-6'),
    turno: 0,
    salidaObligada: null,
  });

  it('robar una que casa: es la única que se puede poner', () => {
    const e = base('una');
    expect(domino.accionesLegales(e, 0)).toEqual([{ tipo: 'robar' }]);
    const tras = domino.transicion(e, 0, { tipo: 'robar' });
    expect(tras.turno).toBe(0);
    expect(tras.robada).toBe('6-5');
    expect(domino.vistaDe(tras, 0).robada).toBe('6-5');
    expect(domino.vistaDe(tras, 1).robada).toBeNull();
    expect(domino.accionesLegales(tras, 0)).toEqual([{ tipo: 'poner', ficha: '6-5', lado: 'izq' }]);
    const puesta = domino.transicion(tras, 0, { tipo: 'poner', ficha: '6-5', lado: 'izq' });
    expect(puesta.robada).toBeNull();
    expect(puesta.turno).toBe(1);
  });

  it('robar una que no casa: se la queda, se apuntan los extremos y pasa el turno', () => {
    const e = { ...base('una'), pozo: f('4-4 6-5') };
    const tras = domino.transicion(e, 0, { tipo: 'robar' });
    expect(tras.turno).toBe(1);
    expect(tras.manos[0]).toContain('4-4');
    expect(tras.robada ?? null).toBeNull();
    expect(tras.noTiene[0]).toEqual([6]);
    // Al robar otra vez, lo apuntado se olvida: la ficha nueva puede tener cualquier número.
    const vuelve = { ...tras, turno: 0 };
    expect(domino.transicion(vuelve, 0, { tipo: 'robar' }).noTiene[0]).toEqual([]);
  });

  it('sin robar: con pozo, pasa y se apunta', () => {
    const e = { ...base('sinRobo'), manos: [f('0-0 0-1'), f('1-1 6-2')] };
    expect(domino.accionesLegales(e, 0)).toEqual([{ tipo: 'pasar' }]);
    const tras = domino.transicion(e, 0, { tipo: 'pasar' });
    expect(tras.pozo).toHaveLength(2);
    expect(tras.noTiene[0]).toEqual([6]);
  });

  it('sin robar: si nadie puede poner, la mano se cierra aunque quede pozo', () => {
    const e = { ...base('sinRobo'), manos: [f('0-0 0-1'), f('1-1 2-3')] };
    const tras = domino.transicion(e, 0, { tipo: 'pasar' });
    expect(tras.resultadosManos).toHaveLength(1);
    expect(tras.resultadosManos[0]).toMatchObject({ motivo: 'cierre', ganador: 0, puntos: 7 });
  });

  it('robar hasta poder sigue igual: roba y le sigue tocando', () => {
    const tras = domino.transicion({ ...base(), pozo: f('4-4 6-5') }, 0, {
      tipo: 'robar',
    });
    expect(tras.turno).toBe(0);
    expect(domino.accionesLegales(tras, 0)).toEqual([{ tipo: 'robar' }]);
  });
});

describe('Capicúa', () => {
  const final = (capicua: boolean, lineaTexto: string, ultima: FichaDomino): EstadoDomino => ({
    ...nueva({ jugadores: 2, parejas: false, capicua }),
    manos: [[ultima], f('6-6 4-4')],
    pozo: [],
    linea: linea(lineaTexto),
    turno: 0,
    salidaObligada: null,
  });

  it('dominar con una ficha que casa en los dos extremos distintos vale doble', () => {
    // Línea 3 … 5; los rivales tienen 20 puntos.
    const e = final(true, '3-1 1-5', '3-5');
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '3-5', lado: 'izq' });
    expect(tras.resultadosManos[0]).toMatchObject({ motivo: 'domino', puntos: 40, capicua: true });
    expect(tras.marcador).toEqual([40, 0]);
  });

  it('con los dos extremos iguales no hay capicúa', () => {
    const e = final(true, '4-1 1-4', '4-6');
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '4-6', lado: 'izq' });
    expect(tras.resultadosManos[0]!.puntos).toBe(20);
    expect(tras.resultadosManos[0]!.capicua).toBeUndefined();
  });

  it('sin la opción, la misma jugada vale lo normal', () => {
    const tras = domino.transicion(final(false, '3-1 1-5', '3-5'), 0, {
      tipo: 'poner',
      ficha: '3-5',
      lado: 'izq',
    });
    expect(tras.resultadosManos[0]!.puntos).toBe(20);
  });
});

describe('Propiedades con todas las opciones', () => {
  const configArb = fc
    .record({
      fichas: fc.constantFrom(6, 9),
      robo: fc.constantFrom('hastaPoder', 'una', 'sinRobo'),
      capicua: fc.boolean(),
      n: fc.integer({ min: 2, max: 6 }),
      parejas: fc.boolean(),
    })
    .map(({ fichas, robo, capicua, n, parejas }): ConfigDomino => {
      const jugadores = (fichas === 6 ? Math.min(n, 4) : n) as ConfigDomino['jugadores'];
      return {
        jugadores,
        parejas: parejas && jugadores === 4,
        puntosPartida: 50,
        fichas,
        robo,
        capicua,
      };
    });

  it('las fichas se conservan y la partida termina con jugadas legales', () => {
    fc.assert(
      fc.property(configArb, fc.string(), (config, semilla) => {
        const r = domino.crear(config, semilla);
        expect(r.ok).toBe(true);
        if (!r.ok) return;
        let e = r.valor;
        const total = fichasDomino(config.fichas ?? 6).length;
        const g = new Generador(crearAzar(semilla));
        for (let paso = 0; paso < 4000 && domino.resultado(e) === null; paso++) {
          const manoAntes = e.resultadosManos.length;
          const enJuego = e.manos.flat().length + e.pozo.length + e.linea.length;
          expect(enJuego).toBe(total);
          const acciones = domino.accionesLegales(e, e.turno);
          expect(acciones.length).toBeGreaterThan(0);
          e = domino.transicion(e, e.turno, acciones[g.enteroHasta(acciones.length)]!);
          if (e.resultadosManos.length === manoAntes) {
            expect(e.manos.flat().length + e.pozo.length + e.linea.length).toBe(total);
          }
        }
        expect(domino.resultado(e)).not.toBeNull();
      }),
      { numRuns: 60 },
    );
  });
});
