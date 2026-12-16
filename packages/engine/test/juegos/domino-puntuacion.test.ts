import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { crearAzar, Generador } from '../../src/baraja/azar';
import {
  CONFIG_DOMINO_POR_DEFECTO,
  domino,
  esDoble,
  fichasDomino,
  numerosFicha,
  PUNTOS_PARTIDA_DOMINO,
  ponerFicha,
  puntosFicha,
  puntosJugadaDomino,
  valorExtremos,
  type ConfigDomino,
  type EstadoDomino,
  type FichaDomino,
  type PuntuacionDomino,
} from '../../src/juegos/domino';

// Change puntuacion-domino: Siempre cinco, Treses y cincos y Bergen (spec juego-domino).

function nueva(config: Partial<ConfigDomino> = {}, semilla = 'dom'): EstadoDomino {
  const r = domino.crear({ ...CONFIG_DOMINO_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

const f = (texto: string) => texto.split(' ').filter(Boolean) as FichaDomino[];

/** La línea con las fichas puestas a la derecha, una tras otra. */
function linea(fichas: string) {
  return f(fichas).reduce(
    (l, ficha) => ponerFicha(l, ficha, 'der'),
    [] as ReturnType<typeof ponerFicha>,
  );
}

const crea = (config: ConfigDomino) => domino.crear(config, 's').ok;

/** Un estado a 2 (o a `n`) con las manos, la línea y el turno dados. */
function mesa(
  puntuacion: PuntuacionDomino,
  manos: string[],
  lineaTexto: string,
  extra: Partial<EstadoDomino> = {},
): EstadoDomino {
  const jugadores = manos.length as ConfigDomino['jugadores'];
  const e = nueva({
    jugadores,
    parejas: false,
    puntuacion,
    puntosPartida: PUNTOS_PARTIDA_DOMINO[puntuacion].at(-1)!,
  });
  return {
    ...e,
    manos: manos.map(f),
    pozo: [],
    linea: linea(lineaTexto),
    turno: 0,
    salidaObligada: null,
    ...extra,
  };
}

describe('Valor de los extremos', () => {
  it('cada extremo vale su número, o el doble si es un doble; una ficha sola, entera', () => {
    expect(valorExtremos([])).toBe(0);
    expect(valorExtremos(linea('5-5'))).toBe(10);
    expect(valorExtremos(linea('2-3'))).toBe(5);
    expect(valorExtremos(linea('4-4 4-6 6-2'))).toBe(10);
    expect(valorExtremos(linea('3-4 4-6 6-6'))).toBe(15);
  });

  it('la clásica no puntúa jugadas', () => {
    expect(puntosJugadaDomino('clasica', linea('5-5'))).toBe(0);
  });
});

describe('Siempre cinco', () => {
  it('con un doble 4 en un extremo, el 6-2 que deja un 2 hace 10', () => {
    const e = mesa('cinco', ['6-2 0-1', '3-3 1-1'], '4-4 4-6', { pozo: f('5-5') });
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '6-2', lado: 'der' });
    expect(tras.marcador).toEqual([10, 0]);
    expect(tras.tantos).toEqual([10, 0]);
    expect(tras.ultimaAccion).toMatchObject({ asiento: 0, puntos: 10 });
    const vista = domino.vistaDe(tras, 1);
    expect(vista.ultimaAccion?.puntos).toBe(10);
    expect(vista.tantos).toEqual([10, 0]);
    expect(vista.marcador).toEqual([10, 0]);
  });

  it('sin múltiplo de 5 nadie suma y la jugada no lleva puntos', () => {
    const e = mesa('cinco', ['6-4 0-1', '3-3 1-1'], '5-2 2-6', { pozo: f('5-5') });
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '6-4', lado: 'der' });
    expect(tras.marcador).toEqual([0, 0]);
    expect(tras.ultimaAccion?.puntos).toBeUndefined();
  });

  it('la salida con el doble cinco hace 10', () => {
    const e = mesa('cinco', ['5-5 0-1', '3-3 1-1'], '', { pozo: f('2-2') });
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '5-5', lado: 'izq' });
    expect(tras.marcador).toEqual([10, 0]);
  });

  it('con dominó, lo de cada rival redondeado a 5: 11 y 8 dan 20', () => {
    const e = mesa('cinco', ['6-1', '5-6', '4-4'], '6-6');
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '6-1', lado: 'der' });
    expect(tras.resultadosManos[0]).toMatchObject({ motivo: 'domino', ganador: 0, puntos: 20 });
  });

  it('con cierre, la diferencia redondeada: 6 contra 19 da 15', () => {
    const e = mesa('cinco', ['1-5', '4-5 3-3 2-2'], '6-6');
    expect(domino.accionesLegales(e, 0)).toEqual([{ tipo: 'pasar' }]);
    const tras = domino.transicion(e, 0, { tipo: 'pasar' });
    expect(tras.resultadosManos[0]).toMatchObject({ motivo: 'cierre', ganador: 0, puntos: 15 });
  });

  it('el resultado de la mano apunta los puntos hechos durante la mano', () => {
    const e = mesa('cinco', ['6-4', '3-3 1-1'], '5-0 0-6', { tantos: [5, 0], marcador: [5, 0] });
    // 5 + 4 = 9: la última ficha no puntúa; el rival tiene 8, que redondeado da 10.
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '6-4', lado: 'der' });
    expect(tras.resultadosManos[0]).toMatchObject({ tantos: [5, 0], puntos: 10 });
    expect(tras.resultadosManos[0]!.marcadorTras).toEqual([15, 0]);
    // La mano siguiente empieza sin puntos de la mano.
    expect(tras.tantos).toEqual([0, 0]);
  });
});

describe('Treses y cincos', () => {
  it.each([
    ['3-4 4-6 6-6', 15, 8],
    ['4-2 2-6', 10, 2],
    ['3-1 1-6', 9, 3],
    ['3-1 1-1', 5, 1],
    ['3-1 1-4', 7, 0],
  ])('la línea %s suma %i y vale %i', (texto, suma, puntos) => {
    const l = linea(texto);
    expect(valorExtremos(l)).toBe(suma);
    expect(puntosJugadaDomino('tresCinco', l)).toBe(puntos);
  });

  it('con dominó, el rival con 13 da 3 (13 redondeado a 15, entre 5)', () => {
    const e = mesa('tresCinco', ['6-1', '6-5 1-1'], '6-6');
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '6-1', lado: 'der' });
    expect(tras.resultadosManos[0]).toMatchObject({ motivo: 'domino', puntos: 3 });
  });
});

describe('Bergen', () => {
  it('dejar los dos extremos iguales vale 2', () => {
    const e = mesa('bergen', ['5-3 0-0', '6-6 1-1'], '3-1 1-5', { pozo: f('2-2') });
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '5-3', lado: 'der' });
    expect(tras.marcador).toEqual([2, 0]);
  });

  it('con un doble en un extremo, 3', () => {
    const e = mesa('bergen', ['2-4 0-0', '6-6 1-1'], '4-4 4-2', { pozo: f('5-5') });
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '2-4', lado: 'der' });
    expect(tras.marcador).toEqual([3, 0]);
  });

  it('salir con un doble vale 2, y con otra ficha nada', () => {
    expect(puntosJugadaDomino('bergen', linea('3-3'))).toBe(2);
    expect(puntosJugadaDomino('bergen', linea('3-4'))).toBe(0);
  });

  it('la mano con dominó vale 1', () => {
    const e = mesa('bergen', ['6-1', '6-5 4-4'], '6-6');
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '6-1', lado: 'der' });
    expect(tras.resultadosManos[0]).toMatchObject({ motivo: 'domino', ganador: 0, puntos: 1 });
  });

  it('el cierre lo gana quien tiene menos dobles y, a igualdad, menos puntos', () => {
    // El primero tiene un doble (2 puntos); los otros, ninguno, con 9 y 14.
    const e = mesa('bergen', ['1-1', '4-5', '6-5 1-2'], '0-0');
    const tras = domino.transicion(e, 0, { tipo: 'pasar' });
    expect(tras.resultadosManos[0]).toMatchObject({ motivo: 'cierre', ganador: 1, puntos: 1 });
  });

  it('el cierre empatado en dobles y puntos no lo gana nadie', () => {
    const e = mesa('bergen', ['1-2', '0-3'], '6-6');
    const tras = domino.transicion(e, 0, { tipo: 'pasar' });
    expect(tras.resultadosManos[0]).toMatchObject({ motivo: 'cierre', ganador: null, puntos: 0 });
  });

  it('en la primera mano sale el doble más bajo (o la ficha de menos puntos) y puntúa', () => {
    for (let i = 0; i < 60; i++) {
      const e = nueva(
        { jugadores: 3, parejas: false, puntuacion: 'bergen', puntosPartida: 15 },
        `bergen-${i}`,
      );
      const todas = e.manos.flat();
      const dobles = todas.filter(esDoble).sort((a, b) => puntosFicha(a) - puntosFicha(b));
      const esperada =
        dobles[0] ??
        [...todas].sort(
          (a, b) => puntosFicha(a) - puntosFicha(b) || numerosFicha(a)[0] - numerosFicha(b)[0],
        )[0]!;
      expect(e.salidaObligada).toBe(esperada);
      expect(e.manos[e.turno]).toContain(esperada);
      const tras = domino.transicion(e, e.turno, { tipo: 'poner', ficha: esperada, lado: 'izq' });
      expect(tras.marcador[e.turno]).toBe(esDoble(esperada) ? 2 : 0);
    }
  });
});

describe('Reparto', () => {
  it.each([
    ['cinco', 4, true, 5, 8],
    ['cinco', 3, false, 5, 13],
    ['cinco', 2, false, 7, 14],
    ['tresCinco', 4, false, 5, 8],
    ['bergen', 3, false, 6, 10],
    ['bergen', 4, true, 6, 4],
    ['bergen', 2, false, 6, 16],
    ['clasica', 2, false, 7, 14],
  ] as const)('%s a %i: %i fichas y %i en el pozo', (puntuacion, n, parejas, porMano, pozo) => {
    const e = nueva({
      jugadores: n,
      parejas,
      puntuacion,
      puntosPartida: PUNTOS_PARTIDA_DOMINO[puntuacion][0]!,
    });
    expect(e.manos.map((m) => m.length)).toEqual(new Array<number>(n).fill(porMano));
    expect(e.pozo).toHaveLength(pozo);
  });

  it('con doble 9 no cambia', () => {
    const e = nueva({
      jugadores: 6,
      parejas: false,
      fichas: 9,
      puntuacion: 'bergen',
      puntosPartida: 21,
    });
    expect(e.manos.map((m) => m.length)).toEqual([9, 9, 9, 9, 9, 9]);
  });
});

describe('La partida', () => {
  const a100 = (e: EstadoDomino): Partial<EstadoDomino> => ({
    config: { ...e.config, puntosPartida: 100 },
    marcador: [95, 0],
  });

  it('pasar los puntos en mitad de la mano no la termina', () => {
    const base = mesa('cinco', ['6-2 0-1', '3-3 1-1'], '4-4 4-6', { pozo: f('5-5') });
    const e = { ...base, ...a100(base) };
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '6-2', lado: 'der' });
    expect(tras.marcador).toEqual([105, 0]);
    expect(domino.resultado(tras)).toBeNull();
    expect(domino.vistaDe(tras, 1).turno).toBe(1);
    expect(domino.accionesLegales(tras, 1).length).toBeGreaterThan(0);
  });

  it('se decide al terminar la mano', () => {
    const base = mesa('cinco', ['6-1', '5-6'], '6-6');
    const e = { ...base, ...a100(base) };
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '6-1', lado: 'der' });
    expect(tras.resultadosManos[0]!.marcadorTras).toEqual([105, 0]);
    expect(domino.resultado(tras)).toMatchObject({ ganadores: [0] });
  });

  it('rechaza puntos que no son de su puntuación, la capicúa fuera de la clásica y lo desconocido', () => {
    const base = { jugadores: 2, parejas: false } as const;
    expect(crea({ ...base, puntuacion: 'bergen', puntosPartida: 100 })).toBe(false);
    expect(crea({ ...base, puntuacion: 'clasica', puntosPartida: 61 })).toBe(false);
    expect(crea({ ...base, puntosPartida: 15 })).toBe(false);
    expect(crea({ ...base, puntuacion: 'cinco', puntosPartida: 100, capicua: true })).toBe(false);
    expect(crea({ ...base, puntuacion: 'muggins' as never, puntosPartida: 100 })).toBe(false);
    expect(crea({ ...base, puntuacion: 'cinco', puntosPartida: 150 })).toBe(true);
    expect(crea({ ...base, puntuacion: 'tresCinco', puntosPartida: 121 })).toBe(true);
    expect(crea({ ...base, puntuacion: 'bergen', puntosPartida: 10 })).toBe(true);
    expect(crea({ ...base, puntuacion: 'clasica', puntosPartida: 50, capicua: true })).toBe(true);
    expect(crea({ jugadores: 4, parejas: true, puntuacion: 'cinco', puntosPartida: 200 })).toBe(
      true,
    );
  });

  it('sin la opción, la partida es la clásica de antes', () => {
    const config = { jugadores: 3, parejas: false, puntosPartida: 50 } as const;
    let sin = nueva(config, 'igual');
    let con = nueva({ ...config, puntuacion: 'clasica' }, 'igual');
    const g = new Generador(crearAzar('igual'));
    for (let paso = 0; paso < 3000 && domino.resultado(sin) === null; paso++) {
      const acciones = domino.accionesLegales(sin, sin.turno);
      expect(domino.accionesLegales(con, con.turno)).toEqual(acciones);
      const a = acciones[g.enteroHasta(acciones.length)]!;
      sin = domino.transicion(sin, sin.turno, a);
      con = domino.transicion(con, con.turno, a);
      expect(sin.ultimaAccion?.puntos).toBeUndefined();
      expect(con.marcador).toEqual(sin.marcador);
    }
    expect(domino.resultado(con)).toEqual(domino.resultado(sin));
    expect(sin.resultadosManos.every((r) => r.tantos === undefined)).toBe(true);
  });

  it('un estado guardado sin puntos de la mano se lee con ceros', () => {
    const { tantos: _, ...antiguo } = nueva({ jugadores: 2, parejas: false });
    expect(domino.vistaDe(antiguo as EstadoDomino, 0).tantos).toEqual([0, 0]);
  });
});

describe('Propiedades con todas las puntuaciones', () => {
  const configArb = fc
    .record({
      puntuacion: fc.constantFrom<PuntuacionDomino>('clasica', 'cinco', 'tresCinco', 'bergen'),
      fichas: fc.constantFrom(6, 9),
      robo: fc.constantFrom('hastaPoder', 'una', 'sinRobo'),
      capicua: fc.boolean(),
      n: fc.integer({ min: 2, max: 6 }),
      parejas: fc.boolean(),
    })
    .map(({ puntuacion, fichas, robo, capicua, n, parejas }): ConfigDomino => {
      const jugadores = (fichas === 6 ? Math.min(n, 4) : n) as ConfigDomino['jugadores'];
      return {
        jugadores,
        parejas: parejas && jugadores === 4,
        puntosPartida: PUNTOS_PARTIDA_DOMINO[puntuacion][0]!,
        fichas,
        robo,
        capicua: capicua && puntuacion === 'clasica',
        puntuacion,
      };
    });

  it('el marcador es lo de las jugadas más lo de los finales, y la partida termina', () => {
    fc.assert(
      fc.property(configArb, fc.string(), (config, semilla) => {
        const r = domino.crear(config, semilla);
        expect(r.ok).toBe(true);
        if (!r.ok) return;
        let e = r.valor;
        const total = fichasDomino(config.fichas ?? 6).length;
        const g = new Generador(crearAzar(semilla));
        const suma = (v: readonly number[]) => v.reduce((s, x) => s + x, 0);
        for (let paso = 0; paso < 6000 && domino.resultado(e) === null; paso++) {
          expect(e.manos.flat().length + e.pozo.length + e.linea.length).toBe(total);
          const acciones = domino.accionesLegales(e, e.turno);
          expect(acciones.length).toBeGreaterThan(0);
          const manos = e.resultadosManos.length;
          const tantosAntes = e.tantos ?? [];
          e = domino.transicion(e, e.turno, acciones[g.enteroHasta(acciones.length)]!);
          if (e.resultadosManos.length === manos) {
            // Lo que suma la jugada va a los puntos de la mano de su bando.
            expect(suma(e.tantos!) - suma(tantosAntes)).toBe(e.ultimaAccion?.puntos ?? 0);
          }
          const finales = e.resultadosManos.reduce(
            (s, m) => s + m.puntos + suma(m.tantos ?? []),
            0,
          );
          const enCurso = domino.resultado(e) === null ? suma(e.tantos!) : 0;
          expect(suma(e.marcador)).toBe(finales + enCurso);
        }
        expect(domino.resultado(e)).not.toBeNull();
      }),
      { numRuns: 80 },
    );
  });
});
