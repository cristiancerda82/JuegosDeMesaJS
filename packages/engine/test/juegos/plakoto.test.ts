import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { Generador, crearAzar } from '../../src/baraja/azar';
import {
  CONFIG_PLAKOTO_POR_DEFECTO,
  moverPlakoto,
  pipsPlakoto,
  plakoto,
  relativaPlakoto,
  tieneMadre,
  turnosPlakoto,
  type AccionPlakoto,
  type ConfigPlakoto,
  type EstadoPlakoto,
  type PasoPlakoto,
} from '../../src/juegos/plakoto';
import type { Asiento } from '../../src/motor/contrato';
import { describirContrato } from '../contrato/verificar-contrato';

function nueva(config: Partial<ConfigPlakoto> = {}, semilla = 'pk'): EstadoPlakoto {
  const r = plakoto.crear({ ...CONFIG_PLAKOTO_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/**
 * Un estado con solo las fichas dadas, cada lado en su numeración (`propias` del asiento 0 y
 * `rival` del asiento 1), contando solo las libres. `atrapadas` son las fichas atrapadas: de qué
 * lado son y su punto en la numeración de ese lado (la que la atrapa tiene que estar en las libres
 * del otro). Las que faltan hasta 15 están fuera. Le toca al asiento 0.
 */
function con(
  propias: Record<number, number>,
  rival: Record<number, number>,
  atrapadas: readonly { lado: Asiento; punto: number }[] = [],
  cambios: Partial<EstadoPlakoto> = {},
): EstadoPlakoto {
  const puntos = new Array<number>(24).fill(0);
  const marcas = new Array<Asiento | null>(24).fill(null);
  const cuenta = [0, 0];
  for (const [lado, fichas] of [propias, rival].entries()) {
    for (const [p, n] of Object.entries(fichas)) {
      cuenta[lado]! += n;
      if (lado === 0) puntos[Number(p) - 1] = n;
      else puntos[24 - Number(p)] = -n;
    }
  }
  for (const { lado, punto } of atrapadas) {
    cuenta[lado]!++;
    marcas[lado === 0 ? punto - 1 : 24 - punto] = lado;
  }
  return {
    ...nueva(),
    puntos,
    atrapadas: marcas,
    fuera: [15 - cuenta[0]!, 15 - cuenta[1]!],
    turno: 0,
    fase: 'mover',
    ...cambios,
  };
}

const movimientos = (e: EstadoPlakoto) =>
  plakoto.accionesLegales(e, e.turno).flatMap((a) => (a.tipo === 'mover' ? [a.pasos] : []));

const mover = (e: EstadoPlakoto, pasos: readonly PasoPlakoto[]) =>
  plakoto.transicion(e, e.turno, { tipo: 'mover', pasos });

const jugar = (e: EstadoPlakoto, accion: AccionPlakoto) => plakoto.transicion(e, e.turno, accion);

/** Las fichas de un asiento: libres, atrapadas y fuera. */
function fichasDe(e: EstadoPlakoto, a: Asiento): number {
  let n = e.fuera[a]!;
  e.puntos.forEach((v, i) => {
    if (a === 0 ? v > 0 : v < 0) n += Math.abs(v);
    if (e.atrapadas[i] === a) n++;
  });
  return n;
}

describirContrato(plakoto, {
  configs: [CONFIG_PLAKOTO_POR_DEFECTO, { puntos: 1 }, { puntos: 3 }],
  cartasOcultas: () => [],
  pasosMaximos: 300,
  // Muchas formas de jugar los dobles: «accion-ilegal» prueba cada una con los dos asientos.
  ejecuciones: 30,
});

describe('Tablero y salida del Plakoto', () => {
  it('posición inicial: las 15 fichas de cada uno en su punto 24', () => {
    const e = nueva();
    expect(e.puntos[23]).toBe(15);
    expect(e.puntos[0]).toBe(-15);
    expect(e.puntos.filter((v) => v !== 0)).toHaveLength(2);
    expect(e.atrapadas.every((a) => a === null)).toBe(true);
    expect(e.fuera).toEqual([0, 0]);
    for (const a of [0, 1]) expect(pipsPlakoto(e, a)).toBe(360);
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

  it('la madre es la última ficha sola en el punto 24', () => {
    expect(tieneMadre(nueva(), 0)).toBe(false);
    expect(tieneMadre(con({ 24: 1, 6: 14 }, { 6: 15 }), 0)).toBe(true);
    expect(tieneMadre(con({ 6: 15 }, { 24: 1, 6: 14 }), 1)).toBe(true);
  });

  it('el match es a 1, 3, 5 o 7 puntos', () => {
    expect(plakoto.crear({ puntos: 2 as 1 }, 'x').ok).toBe(false);
  });
});

describe('Mover y atrapar en el Plakoto', () => {
  it('caer sobre una ficha sola del rival la atrapa y no se puede mover', () => {
    // La ficha rival de su punto 18 está en el 7 propio.
    const e = con({ 10: 1, 6: 14 }, { 18: 1, 1: 14 }, [], { dados: [3, 1] });
    const tras = mover(e, [
      { desde: 10, hasta: 7 },
      { desde: 7, hasta: 6 },
    ]);
    // Al irse la ficha del 7, la del rival queda libre: no se atrapó al final.
    expect(tras.atrapadas[6]).toBeNull();
    expect(tras.puntos[6]).toBe(-1);
    expect(tras.ultima).toMatchObject({ atrapo: [7], solto: [7] });
    const atrapa = mover(e, [
      { desde: 6, hasta: 5 },
      { desde: 10, hasta: 7 },
    ]);
    expect(atrapa.puntos[6]).toBe(1);
    expect(atrapa.atrapadas[6]).toBe(1);
    expect(atrapa.ultima).toMatchObject({ atrapo: [7], solto: [] });
    // El rival no puede mover la ficha atrapada (su punto 18).
    const rival = { ...atrapa, fase: 'mover' as const, turno: 1 as Asiento, dados: [6, 5] };
    for (const pasos of plakoto.accionesLegales(rival, 1)) {
      if (pasos.tipo === 'mover') expect(pasos.pasos.some((p) => p.desde === 18)).toBe(false);
    }
  });

  it('cuando se va la última ficha que atrapa, la atrapada queda libre', () => {
    const e = con({ 7: 1, 6: 14 }, { 1: 14 }, [{ lado: 1, punto: 18 }], { dados: [3, 1] });
    const tras = mover(e, [
      { desde: 7, hasta: 4 },
      { desde: 4, hasta: 3 },
    ]);
    expect(tras.puntos[6]).toBe(-1);
    expect(tras.atrapadas[6]).toBeNull();
    expect(tras.ultima).toMatchObject({ solto: [7] });
  });

  it('se pueden poner más fichas encima de la que atrapa', () => {
    const e = con({ 7: 1, 9: 1, 6: 13 }, { 1: 14 }, [{ lado: 1, punto: 18 }], { dados: [2, 1] });
    const tras = mover(e, [
      { desde: 9, hasta: 7 },
      { desde: 6, hasta: 5 },
    ]);
    expect(tras.puntos[6]).toBe(2);
    expect(tras.atrapadas[6]).toBe(1);
  });

  it('no se cae en un punto con dos fichas rivales ni en uno que el rival tiene atrapando', () => {
    const dos = con({ 10: 1, 6: 14 }, { 18: 2, 1: 13 }, [], { dados: [3, 5] });
    for (const pasos of movimientos(dos)) expect(pasos.some((p) => p.hasta === 7)).toBe(false);
    // Una ficha del rival en su 18 (el 7 propio) atrapa una propia.
    const atrapando = con({ 10: 1, 6: 13 }, { 18: 1, 1: 14 }, [{ lado: 0, punto: 7 }], {
      dados: [3, 5],
    });
    for (const pasos of movimientos(atrapando)) {
      expect(pasos.some((p) => p.hasta === 7 || p.desde === 7)).toBe(false);
    }
  });

  it('se usan los dos dados si se puede, y con dobles los cuatro', () => {
    const e = con({ 13: 2, 6: 13 }, { 6: 15 }, [], { dados: [3, 3] });
    for (const pasos of movimientos(e)) expect(pasos).toHaveLength(4);
  });

  it('si solo se puede usar un dado, el mayor', () => {
    const e = con({ 10: 1 }, { 22: 2, 5: 13 }, [], { dados: [6, 1] });
    expect(movimientos(e)).toEqual([[{ desde: 10, hasta: 4 }]]);
  });

  it('sin jugada, se pierde el turno', () => {
    // La única ficha propia, en el 7, no tiene adónde ir: el rival tiene los puntos 1 a 6 propios.
    const casa = { 19: 2, 20: 2, 21: 2, 22: 2, 23: 2, 24: 2 };
    const e = con({ 7: 1 }, casa, [], { fase: 'tirar', dados: [] });
    const tras = jugar(e, { tipo: 'tirar' });
    expect(tras.ultima!.dados).toHaveLength(2);
    expect(tras.turno).toBe(1);
    expect(tras.fase).toBe('tirar');
    expect(tras.ultima).toMatchObject({ asiento: 0, pasos: [] });
  });

  it('dos formas de jugar que dejan la misma posición cuentan como una', () => {
    const e = con({ 13: 1, 6: 14 }, { 6: 15 }, [], { dados: [2, 1] });
    const claves = movimientos(e).map((p) => JSON.stringify(mover(e, p).puntos));
    expect(new Set(claves).size).toBe(claves.length);
  });
});

describe('Sacar fichas en el Plakoto', () => {
  it('con todas en casa se saca con el dado exacto', () => {
    const e = con({ 4: 2, 2: 3 }, { 6: 15 }, [], { dados: [4, 2] });
    expect(movimientos(e)).toContainEqual([
      { desde: 4, hasta: 0 },
      { desde: 2, hasta: 0 },
    ]);
  });

  it('con un dado mayor se saca la del punto más alto', () => {
    const e = con({ 3: 2, 1: 3 }, { 6: 15 }, [], { dados: [6, 5] });
    expect(movimientos(e)).toEqual([
      [
        { desde: 3, hasta: 0 },
        { desde: 3, hasta: 0 },
      ],
    ]);
  });

  it('una ficha atrapada fuera de casa impide sacar', () => {
    const e = con({ 3: 7, 2: 7 }, { 15: 1, 6: 14 }, [{ lado: 0, punto: 10 }], { dados: [3, 2] });
    for (const pasos of movimientos(e)) for (const p of pasos) expect(p.hasta).not.toBe(0);
  });

  it('una atrapada en casa cuenta como en casa y como ficha más alta', () => {
    const e = con({ 3: 7, 2: 7 }, { 20: 1, 6: 14 }, [{ lado: 0, punto: 5 }], { dados: [3, 6] });
    const todas = movimientos(e);
    expect(todas.some((pasos) => pasos.some((p) => p.desde === 3 && p.hasta === 0))).toBe(true);
    // Con el 6 no se saca del 3: la atrapada del 5 está más alta.
    for (const pasos of todas) expect(pasos.filter((p) => p.hasta === 0)).toHaveLength(1);
  });
});

describe('Valor de la partida del Plakoto', () => {
  it('simple si el rival sacó alguna y doble si no', () => {
    const fin = (rival: Record<number, number>) =>
      mover(con({ 1: 1 }, rival, [], { dados: [2, 1] }), [{ desde: 1, hasta: 0 }]).partidas[0]!;
    expect(fin({ 6: 14 })).toMatchObject({ tipo: 'simple', puntos: 1 });
    expect(fin({ 6: 15 })).toMatchObject({ tipo: 'doble', puntos: 2 });
  });

  it('atrapar la madre gana 2 puntos en el acto, aunque queden dados', () => {
    const e = con({ 3: 1, 13: 14 }, { 24: 1, 6: 14 }, [], { dados: [2, 5] });
    const madre = movimientos(e).find((p) => p.length === 1);
    expect(madre).toEqual([{ desde: 3, hasta: 1 }]);
    const tras = mover(e, madre!);
    expect(tras.partidas[0]).toMatchObject({ ganador: 0, tipo: 'madre', puntos: 2 });
    expect(tras.partidas[0]!.posicion.atrapadas[0]).toBe(1);
    expect(tras.marcador).toEqual([2, 0]);
    // Empieza la partida siguiente.
    expect(tras.puntos[23]).toBe(15);
    expect(tras.fase).toBe('mover');
  });

  it('con la madre acompañada no se puede caer en su punto', () => {
    const e = con({ 3: 1, 13: 14 }, { 24: 2, 6: 13 }, [], { dados: [2, 5] });
    for (const pasos of movimientos(e)) expect(pasos.some((p) => p.hasta === 1)).toBe(false);
  });
});

describe('Match del Plakoto', () => {
  it('ganar el match a 3 con la madre desde 1', () => {
    const e = con({ 3: 1, 13: 14 }, { 24: 1, 6: 14 }, [], {
      dados: [2, 5],
      config: { puntos: 3 },
      marcador: [1, 0],
    });
    const tras = mover(e, [{ desde: 3, hasta: 1 }]);
    expect(tras.marcador).toEqual([3, 0]);
    expect(plakoto.resultado(tras)).toEqual({ ganadores: [0], empate: false, puntos: [3, 0] });
    expect(plakoto.vistaDe(tras, 0).turno).toBeNull();
    expect(plakoto.accionesLegales(tras, 0)).toEqual([]);
  });

  it('terminar antes da el marcador del match, salvo a un punto', () => {
    const e = { ...nueva(), marcador: [2, 1] };
    expect(plakoto.finAnticipado!(e)).toMatchObject({ ganadores: [0], anticipado: true });
    expect(plakoto.finAnticipado!(nueva({ puntos: 1 }))).toBeNull();
  });
});

describe('Vista del Plakoto', () => {
  it('no enseña el azar y antes de tirar no hay dados', () => {
    const e = con({ 6: 15 }, { 6: 15 }, [], { fase: 'tirar', dados: [] });
    const v = plakoto.vistaDe(e, 1);
    expect(v).not.toHaveProperty('azar');
    expect(v.dados).toEqual([]);
    expect(v.turno).toBe(0);
    expect(plakoto.vistaDe(e, null)).toEqual({ ...v, asiento: null });
  });

  it('la ficha atrapada está a la vista de todos', () => {
    const e = con({ 7: 1, 6: 14 }, { 1: 14 }, [{ lado: 1, punto: 18 }]);
    for (const a of [0, 1, null] as const) expect(plakoto.vistaDe(e, a).atrapadas[6]).toBe(1);
  });
});

describe('Propiedades del Plakoto', () => {
  /** Juega una partida al azar y comprueba las invariantes en cada paso. */
  function partidaAlAzar(semilla: string, comprobar: (e: EstadoPlakoto) => void) {
    let e = nueva({ puntos: 1 }, semilla);
    const g = new Generador(crearAzar(`${semilla}-elige`));
    for (let i = 0; i < 2000 && plakoto.resultado(e) === null; i++) {
      comprobar(e);
      const acciones = plakoto.accionesLegales(e, e.turno);
      e = jugar(e, acciones[g.enteroHasta(acciones.length)]!);
    }
    expect(plakoto.resultado(e)).not.toBeNull();
  }

  it('siempre 15 fichas por jugador, las atrapadas bajo fichas del otro y ninguna se mueve', () => {
    fc.assert(
      fc.property(fc.string({ minLength: 1, maxLength: 8 }), (semilla) => {
        partidaAlAzar(semilla, (e) => {
          for (const a of [0, 1] as const) expect(fichasDe(e, a)).toBe(15);
          e.atrapadas.forEach((a, i) => {
            if (a !== null) expect(Math.sign(e.puntos[i]!)).toBe(a === 0 ? -1 : 1);
          });
          if (e.fase === 'mover') {
            const r = relativaPlakoto(e, e.turno);
            for (const t of turnosPlakoto(r, e.dados, true)) {
              // Cada paso mueve una ficha libre: las atrapadas no cuentan en los puntos.
              const pos = r.slice();
              for (const p of t.pasos) {
                expect(pos[p.desde]!).toBeGreaterThan(0);
                moverPlakoto(pos, p.desde, p.hasta);
              }
            }
          }
        });
      }),
      { numRuns: 15 },
    );
  });

  it('las jugadas sin repetir dan las mismas posiciones que todos los órdenes', () => {
    fc.assert(
      fc.property(fc.string({ minLength: 1, maxLength: 8 }), (semilla) => {
        partidaAlAzar(semilla, (e) => {
          if (e.fase !== 'mover') return;
          const r = relativaPlakoto(e, e.turno);
          const claves = (repetidas: boolean) =>
            new Set(turnosPlakoto(r, e.dados, repetidas).map((t) => t.posicion.join(',')));
          expect(claves(false)).toEqual(claves(true));
        });
      }),
      { numRuns: 15 },
    );
  });
});
