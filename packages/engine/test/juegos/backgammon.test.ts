import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import {
  backgammon,
  CONFIG_BACKGAMMON_POR_DEFECTO,
  pipsBackgammon,
  posicionInicialBackgammon,
  SALIDAS_BACKGAMMON,
  type AccionBackgammon,
  type ConfigBackgammon,
  type EstadoBackgammon,
  type PasoBackgammon,
} from '../../src/juegos/backgammon';
import { describirContrato } from '../contrato/verificar-contrato';

function nueva(config: Partial<ConfigBackgammon> = {}, semilla = 'bg'): EstadoBackgammon {
  const r = backgammon.crear({ ...CONFIG_BACKGAMMON_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/**
 * Un estado con solo las fichas dadas, cada lado en su numeración (`propias` del asiento 0 y
 * `rival` del asiento 1); las que faltan hasta 15 están fuera. Le toca al asiento 0.
 */
function con(
  propias: Record<number, number>,
  rival: Record<number, number>,
  cambios: Partial<EstadoBackgammon> = {},
): EstadoBackgammon {
  const puntos = new Array<number>(24).fill(0);
  const barra = [0, 0];
  const cuenta = [0, 0];
  for (const [lado, fichas] of [propias, rival].entries()) {
    for (const [p, n] of Object.entries(fichas)) {
      cuenta[lado]! += n;
      if (Number(p) === 25) barra[lado] = n;
      else if (lado === 0) puntos[Number(p) - 1] = n;
      else puntos[24 - Number(p)] = -n;
    }
  }
  return {
    ...nueva(),
    puntos,
    barra,
    fuera: [15 - cuenta[0]!, 15 - cuenta[1]!],
    turno: 0,
    fase: 'mover',
    ...cambios,
  };
}

const movimientos = (e: EstadoBackgammon) =>
  backgammon.accionesLegales(e, e.turno).flatMap((a) => (a.tipo === 'mover' ? [a.pasos] : []));

const mover = (e: EstadoBackgammon, pasos: readonly PasoBackgammon[]) =>
  backgammon.transicion(e, e.turno, { tipo: 'mover', pasos });

const jugar = (e: EstadoBackgammon, accion: AccionBackgammon) =>
  backgammon.transicion(e, e.turno, accion);

describirContrato(backgammon, {
  configs: [
    CONFIG_BACKGAMMON_POR_DEFECTO,
    { puntos: 1, cubo: false },
    { puntos: 3, cubo: true },
    { puntos: 3, cubo: true, salida: 'nackgammon' },
  ],
  cartasOcultas: () => [],
  pasosMaximos: 300,
});

describe('Tablero y salida del Backgammon', () => {
  it('posición inicial clásica para los dos', () => {
    const e = nueva();
    for (const a of [0, 1]) expect(pipsBackgammon(e, a)).toBe(167);
    expect(e.puntos[23]).toBe(2);
    expect(e.puntos[12]).toBe(5);
    expect(e.puntos[7]).toBe(3);
    expect(e.puntos[5]).toBe(5);
    expect(e.puntos[0]).toBe(-2);
    expect(e.barra).toEqual([0, 0]);
    expect(e.fuera).toEqual([0, 0]);
  });

  it('empieza quien saca más en la salida y juega esos dos dados', () => {
    for (let i = 0; i < 20; i++) {
      const e = nueva({}, `salida-${i}`);
      const [d0, d1] = e.salida as [number, number];
      expect(d0).not.toBe(d1);
      const empieza = d0 > d1 ? 0 : 1;
      expect(e.turno).toBe(empieza);
      expect(e.fase).toBe('mover');
      expect(e.dados).toEqual([e.salida[empieza], e.salida[1 - empieza]]);
    }
  });
});

describe('Mover en el Backgammon', () => {
  it('comer una ficha la manda a la barra', () => {
    const e = con({ 10: 2, 6: 13 }, { 18: 1, 1: 14 }, { dados: [3, 1] });
    const tras = mover(e, [
      { desde: 10, hasta: 7 },
      { desde: 7, hasta: 6 },
    ]);
    expect(tras.barra[1]).toBe(1);
    expect(tras.ultima).toMatchObject({ tipo: 'mover', comidas: [7] });
    const directo = mover(e, [
      { desde: 10, hasta: 9 },
      { desde: 9, hasta: 6 },
    ]);
    expect(directo.barra[1]).toBe(0);
  });

  it('no se cae en un punto con dos fichas rivales', () => {
    const e = con({ 10: 1, 6: 14 }, { 18: 2, 1: 13 }, { dados: [3, 5] });
    for (const pasos of movimientos(e)) expect(pasos.some((p) => p.hasta === 7)).toBe(false);
  });

  it('con una ficha en la barra, todas las jugadas empiezan entrándola', () => {
    const e = con({ 25: 1, 6: 14 }, { 6: 15 }, { dados: [4, 2] });
    const todas = movimientos(e);
    expect(todas.length).toBeGreaterThan(0);
    for (const pasos of todas) expect(pasos[0]!.desde).toBe(25);
    // Con un 4 entra en el punto 21 (25 − 4).
    expect(todas.some((p) => p[0]!.hasta === 21)).toBe(true);
  });

  it('se usan los dos dados si se puede, y con dobles los cuatro', () => {
    const e = con({ 13: 2, 6: 13 }, { 6: 15 }, { dados: [3, 3] });
    for (const pasos of movimientos(e)) expect(pasos).toHaveLength(4);
  });

  it('si solo se puede usar un dado, el mayor', () => {
    const e = con({ 10: 1 }, { 22: 2, 5: 13 }, { dados: [6, 1] });
    expect(movimientos(e)).toEqual([[{ desde: 10, hasta: 4 }]]);
  });

  it('sin jugada, se pierde el turno', () => {
    const casa = { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 5 };
    const e = con({ 25: 1, 6: 14 }, casa, { fase: 'tirar', dados: [] });
    const tras = jugar(e, { tipo: 'tirar' });
    expect(tras.turno).toBe(1);
    expect(tras.fase).toBe('tirar');
    expect(tras.ultima).toMatchObject({ asiento: 0, tipo: 'mover', pasos: [] });
  });

  it('dos formas de jugar que dejan la misma posición cuentan como una', () => {
    const e = con({ 13: 1, 6: 14 }, { 6: 15 }, { dados: [2, 1] });
    const claves = movimientos(e).map((p) => JSON.stringify(mover(e, p).puntos));
    expect(new Set(claves).size).toBe(claves.length);
  });
});

describe('Sacar fichas en el Backgammon', () => {
  it('con todas en casa se saca con el dado exacto', () => {
    const e = con({ 4: 2, 2: 3 }, { 6: 15 }, { dados: [4, 2] });
    expect(movimientos(e)).toContainEqual([
      { desde: 4, hasta: 0 },
      { desde: 2, hasta: 0 },
    ]);
  });

  it('con un dado mayor se saca la del punto más alto', () => {
    const e = con({ 3: 2, 1: 3 }, { 6: 15 }, { dados: [6, 5] });
    expect(movimientos(e)).toEqual([
      [
        { desde: 3, hasta: 0 },
        { desde: 3, hasta: 0 },
      ],
    ]);
  });

  it('con una ficha fuera de casa no se puede sacar', () => {
    const e = con({ 8: 1, 3: 2 }, { 6: 15 }, { dados: [3, 1] });
    for (const pasos of movimientos(e)) expect(pasos[0]!.hasta).not.toBe(0);
  });
});

describe('Valor de la partida y cubo', () => {
  it('simple, gammon y backgammon', () => {
    const fin = (rival: Record<number, number>) =>
      mover(con({ 1: 1 }, rival, { dados: [2, 1] }), [{ desde: 1, hasta: 0 }]).partidas[0]!;
    expect(fin({ 6: 14 })).toMatchObject({ tipo: 'simple', puntos: 1 });
    expect(fin({ 6: 15 })).toMatchObject({ tipo: 'gammon', puntos: 2 });
    // Una ficha del rival en la casa del ganador (su punto 24).
    expect(fin({ 6: 14, 24: 1 })).toMatchObject({ tipo: 'backgammon', puntos: 3 });
    expect(fin({ 6: 14, 25: 1 })).toMatchObject({ tipo: 'backgammon', puntos: 3 });
  });

  it('el cubo multiplica el valor', () => {
    const e = con({ 1: 1 }, { 6: 15 }, { dados: [2, 1], cubo: { valor: 2, duenio: 1 } });
    const tras = mover(e, [{ desde: 1, hasta: 0 }]);
    expect(tras.marcador).toEqual([4, 0]);
  });

  it('aceptar el doble: el cubo vale 2, es del rival y el que dobló tira', () => {
    const e = con({ 6: 15 }, { 6: 15 }, { fase: 'tirar', dados: [] });
    expect(backgammon.accionesLegales(e, 0)).toEqual([{ tipo: 'tirar' }, { tipo: 'doblar' }]);
    const doble = jugar(e, { tipo: 'doblar' });
    expect(doble.fase).toBe('doble');
    expect(backgammon.accionesLegales(doble, 1)).toEqual([
      { tipo: 'aceptar' },
      { tipo: 'rechazar' },
    ]);
    const aceptado = jugar(doble, { tipo: 'aceptar' });
    expect(aceptado.cubo).toEqual({ valor: 2, duenio: 1 });
    expect(aceptado.turno).toBe(0);
    expect(backgammon.accionesLegales(aceptado, 0)).toEqual([{ tipo: 'tirar' }]);
  });

  it('rechazar el doble pierde la partida por el valor que tenía el cubo', () => {
    const e = con(
      { 6: 15 },
      { 6: 15 },
      { fase: 'tirar', dados: [], cubo: { valor: 2, duenio: 0 } },
    );
    const tras = jugar(jugar(e, { tipo: 'doblar' }), { tipo: 'rechazar' });
    expect(tras.marcador).toEqual([2, 0]);
    expect(tras.partidas[0]).toMatchObject({ ganador: 0, tipo: 'rechazo', puntos: 2 });
    // Empieza la partida siguiente con la salida y el cubo en el centro.
    expect(tras.cubo).toEqual({ valor: 1, duenio: null });
    expect(tras.fase).toBe('mover');
  });

  it('sin cubo no se puede doblar', () => {
    const e = con({ 6: 15 }, { 6: 15 }, { fase: 'tirar', dados: [] });
    const sin = { ...e, config: { puntos: 5, cubo: false } } as const;
    expect(backgammon.accionesLegales(sin, 0)).toEqual([{ tipo: 'tirar' }]);
  });

  it('no se dobla si el valor del cubo ya basta para ganar el match', () => {
    const e = con({ 6: 15 }, { 6: 15 }, { fase: 'tirar', dados: [], marcador: [4, 0] });
    expect(backgammon.accionesLegales({ ...e, crawfordJugada: true }, 0)).toEqual([
      { tipo: 'tirar' },
    ]);
  });
});

describe('Match del Backgammon', () => {
  it('ganar el match a 3 con un gammon desde 1', () => {
    const e = con({ 1: 1 }, { 6: 15 }, { dados: [2, 1], config: { puntos: 3, cubo: true } });
    const tras = mover({ ...e, marcador: [1, 0] }, [{ desde: 1, hasta: 0 }]);
    expect(tras.marcador).toEqual([3, 0]);
    expect(backgammon.resultado(tras)).toEqual({ ganadores: [0], empate: false, puntos: [3, 0] });
    expect(backgammon.vistaDe(tras, 0).turno).toBeNull();
    expect(backgammon.accionesLegales(tras, 0)).toEqual([]);
  });

  it('regla Crawford: en la partida siguiente a quedarse a un punto no se dobla', () => {
    const e = con({ 1: 1 }, { 6: 14 }, { dados: [2, 1], marcador: [3, 0] });
    const crawford = mover(e, [{ desde: 1, hasta: 0 }]);
    expect(crawford.marcador).toEqual([4, 0]);
    expect(crawford.crawford).toBe(true);
    const tirar = { ...crawford, fase: 'tirar' as const, dados: [] };
    for (const a of [0, 1]) {
      expect(backgammon.accionesLegales({ ...tirar, turno: a }, a)).toEqual([{ tipo: 'tirar' }]);
    }
    // En la siguiente, el rival ya puede doblar.
    const fin = mover(
      {
        ...con({ 6: 15 }, { 1: 1 }, { dados: [2, 1] }),
        ...{ marcador: [4, 0], crawford: true, crawfordJugada: true },
        turno: 1,
      },
      [{ desde: 1, hasta: 0 }],
    );
    expect(fin.crawford).toBe(false);
    const siguiente = { ...fin, fase: 'tirar' as const, dados: [], turno: 1 };
    expect(backgammon.accionesLegales(siguiente, 1)).toContainEqual({ tipo: 'doblar' });
  });

  it('terminar antes da el marcador del match, salvo a un punto', () => {
    const e = { ...nueva(), marcador: [2, 1] };
    expect(backgammon.finAnticipado!(e)).toMatchObject({ ganadores: [0], anticipado: true });
    expect(backgammon.finAnticipado!(nueva({ puntos: 1 }))).toBeNull();
  });
});

describe('Vista del Backgammon', () => {
  it('no enseña el azar y antes de tirar no hay dados', () => {
    const e = con({ 6: 15 }, { 6: 15 }, { fase: 'tirar', dados: [] });
    const v = backgammon.vistaDe(e, 1);
    expect(v).not.toHaveProperty('azar');
    expect(v.dados).toEqual([]);
    expect(v.turno).toBe(0);
    expect(backgammon.vistaDe(e, null)).toEqual({ ...v, asiento: null });
  });
});

describe('Salida del Nackgammon', () => {
  /** Las fichas del jugador 0 en su numeración (punto → fichas) y las del 1 en la suya. */
  const fichas = (e: Pick<EstadoBackgammon, 'puntos'>) => {
    const propias: Record<number, number> = {};
    const rivales: Record<number, number> = {};
    e.puntos.forEach((n, i) => {
      if (n > 0) propias[i + 1] = n;
      if (n < 0) rivales[24 - i] = -n;
    });
    return { propias, rivales };
  };

  it('sin la opción, la salida clásica y la misma partida que antes', () => {
    const e = nueva({}, 'misma');
    expect(fichas(e).propias).toEqual({ 24: 2, 13: 5, 8: 3, 6: 5 });
    expect(nueva({ salida: 'clasica' }, 'misma')).toEqual({
      ...e,
      config: { ...e.config, salida: 'clasica' },
    });
  });

  it('cada jugador con 2 en el 24, 2 en el 23, 4 en el 13, 3 en el 8 y 4 en el 6', () => {
    const e = nueva({ salida: 'nackgammon' });
    const { propias, rivales } = fichas(e);
    expect(propias).toEqual({ 24: 2, 23: 2, 13: 4, 8: 3, 6: 4 });
    expect(rivales).toEqual(propias);
    expect(e.barra).toEqual([0, 0]);
    expect(e.fuera).toEqual([0, 0]);
    expect(backgammon.vistaDe(e, null).config.salida).toBe('nackgammon');
  });

  it('las dos salidas tienen 15 fichas por jugador y son simétricas', () => {
    for (const salida of Object.keys(SALIDAS_BACKGAMMON) as (keyof typeof SALIDAS_BACKGAMMON)[]) {
      const p = posicionInicialBackgammon(salida);
      expect(p.puntos.filter((n) => n > 0).reduce((a, b) => a + b, 0)).toBe(15);
      expect(p.puntos.map((_, i) => 0 - p.puntos[23 - i]! || 0)).toEqual(p.puntos);
    }
  });

  it('la misma semilla da los mismos dados de salida con las dos salidas', () => {
    expect(nueva({ salida: 'nackgammon' }, 's').salida).toEqual(nueva({}, 's').salida);
  });

  it('rechaza otra salida', () => {
    const r = backgammon.crear({ ...CONFIG_BACKGAMMON_POR_DEFECTO, salida: 'x' as never }, 's');
    expect(r.ok).toBe(false);
  });

  it('en un match de Nackgammon, cada partida empieza con su salida', () => {
    fc.assert(
      fc.property(fc.string(), (semilla) => {
        let e = nueva({ salida: 'nackgammon', puntos: 7 }, semilla);
        // Se dobla y se rechaza para pasar a la partida siguiente.
        for (let k = 0; k < 3; k++) {
          while (!backgammon.accionesLegales(e, e.turno).some((a) => a.tipo === 'doblar')) {
            const a = backgammon.accionesLegales(e, e.turno)[0]!;
            e = backgammon.transicion(e, e.turno, a);
            if (backgammon.resultado(e)) return;
          }
          e = backgammon.transicion(e, e.turno, { tipo: 'doblar' });
          e = backgammon.transicion(e, e.turno, { tipo: 'rechazar' });
          if (backgammon.resultado(e)) return;
          expect(e.partidas).toHaveLength(k + 1);
          expect(fichas(e).propias).toEqual({ 24: 2, 23: 2, 13: 4, 8: 3, 6: 4 });
        }
      }),
      { numRuns: 20 },
    );
  });
});
