import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { aplicar } from '../../src/motor/aplicar';
import {
  apuestaLegalDudo,
  CONFIG_DUDO_POR_DEFECTO,
  contarDudo,
  dudo,
  type AccionDudo,
  type ApuestaDudo,
  type ConfigDudo,
  type EstadoDudo,
} from '../../src/juegos/dudo';
import { describirContrato } from '../contrato/verificar-contrato';

// Dudo (spec juego-dudo).

function nueva(config: Partial<ConfigDudo> = {}, semilla = 'dudo'): EstadoDudo {
  const r = dudo.crear({ ...CONFIG_DUDO_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

const jugar = (e: EstadoDudo, accion: AccionDudo) => dudo.transicion(e, e.turno, accion);
const apostar = (e: EstadoDudo, cantidad: number, cara: number) =>
  jugar(e, { tipo: 'apostar', cantidad, cara });
const dudar = (e: EstadoDudo) => jugar(e, { tipo: 'dudar' });
const calzar = (e: EstadoDudo) => jugar(e, { tipo: 'calzar' });

/** La ronda en curso con esos dados: «44411 23456». */
const conDados = (e: EstadoDudo, ...dados: string[]): EstadoDudo => ({
  ...e,
  dados: dados.map((t) => [...t].map(Number)),
});

const normal = (total: number) => ({ palafico: false, total });
const ap = (cantidad: number, cara: number): ApuestaDudo => ({ cantidad, cara });
const legal = (anterior: ApuestaDudo | null, nueva: ApuestaDudo, palafico = false) =>
  apuestaLegalDudo(anterior, nueva, { palafico, total: 20 });

describirContrato(dudo, {
  configs: [{ jugadores: 2 }, { jugadores: 3, calzar: true }, { jugadores: 6 }],
  cartasOcultas: () => [],
  pasosMaximos: 400,
});

describe('Dados y jugadores del Dudo', () => {
  it('es de 2 a 6 jugadores, con cinco dados cada uno', () => {
    expect(dudo.crear({ jugadores: 7 as 6 }, 's').ok).toBe(false);
    expect(dudo.crear({ jugadores: 1 as 2 }, 's').ok).toBe(false);
    const e = nueva({ jugadores: 6 });
    expect(e.dados.map((d) => d.length)).toEqual([5, 5, 5, 5, 5, 5]);
    expect(e.dados.flat().every((d) => d >= 1 && d <= 6)).toBe(true);
  });

  it('valida calzar', () => {
    expect(dudo.crear({ jugadores: 4, calzar: 'si' as unknown as boolean }, 's').ok).toBe(false);
  });

  it('misma semilla, mismos dados', () => {
    const a = dudar(apostar(nueva({}, 'x'), 3, 4));
    const b = dudar(apostar(nueva({}, 'x'), 3, 4));
    expect(a.dados).toEqual(b.dados);
    expect(nueva({}, 'y').dados).not.toEqual(nueva({}, 'x').dados);
  });
});

describe('La ronda del Dudo', () => {
  it('quien abre solo puede apostar, y no a ases', () => {
    const e = nueva();
    const acciones = dudo.accionesLegales(e, 0);
    expect(acciones.every((a) => a.tipo === 'apostar')).toBe(true);
    expect(acciones.some((a) => a.tipo === 'apostar' && a.cara === 1)).toBe(false);
    expect(dudo.accionesLegales(e, 1)).toEqual([]);
  });

  it('el turno pasa al siguiente', () => {
    const e = apostar(nueva(), 2, 3);
    expect(e.turno).toBe(1);
    expect(dudo.accionesLegales(e, 1).some((a) => a.tipo === 'dudar')).toBe(true);
    expect(dudo.accionesLegales(e, 1).some((a) => a.tipo === 'calzar')).toBe(false);
  });
});

describe('Apuestas del Dudo', () => {
  it('subir el número', () => {
    expect(legal(ap(4, 5), ap(4, 6))).toBe(true);
    expect(legal(ap(4, 5), ap(5, 3))).toBe(true);
    expect(legal(ap(4, 5), ap(4, 3))).toBe(false);
    expect(legal(ap(4, 5), ap(4, 5))).toBe(false);
  });

  it('pasar a ases', () => {
    expect(legal(ap(5, 4), ap(3, 1))).toBe(true);
    expect(legal(ap(5, 4), ap(2, 1))).toBe(false);
    expect(legal(ap(4, 4), ap(2, 1))).toBe(true);
  });

  it('volver de ases y de ases a ases', () => {
    expect(legal(ap(3, 1), ap(7, 2))).toBe(true);
    expect(legal(ap(3, 1), ap(6, 6))).toBe(false);
    expect(legal(ap(3, 1), ap(4, 1))).toBe(true);
    expect(legal(ap(3, 1), ap(3, 1))).toBe(false);
  });

  it('la cantidad no pasa del total', () => {
    expect(apuestaLegalDudo(null, ap(21, 5), normal(20))).toBe(false);
    expect(apuestaLegalDudo(null, ap(20, 5), normal(20))).toBe(true);
    expect(apuestaLegalDudo(null, ap(0, 5), normal(20))).toBe(false);
  });

  it('nunca deja bajar', () => {
    // Si una apuesta sube a otra, la otra no sube a la una.
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 20 }),
        fc.integer({ min: 1, max: 6 }),
        fc.integer({ min: 1, max: 20 }),
        fc.integer({ min: 1, max: 6 }),
        (q1, c1, q2, c2) => {
          if (legal(ap(q1, c1), ap(q2, c2))) {
            expect(legal(ap(q2, c2), ap(q1, c1))).toBe(false);
          }
        },
      ),
    );
  });
});

describe('Ases comodín en el Dudo', () => {
  it('los ases cuentan para el número, salvo a ases o en palafico', () => {
    const dados = [4, 4, 4, 1, 1, 2];
    expect(contarDudo(dados, 4, true)).toBe(5);
    expect(contarDudo(dados, 1, true)).toBe(2);
    expect(contarDudo(dados, 4, false)).toBe(3);
  });
});

describe('Dudar en el Dudo', () => {
  it('la apuesta era buena: pierde quien duda y abre él', () => {
    let e = conDados(nueva(), '44411', '44235', '66666', '22222');
    e = apostar(e, 5, 4);
    e = dudar(e);
    const r = e.resultadosRondas.at(-1)!;
    expect(r.hay).toBe(7);
    expect(r.pierde).toBe(1);
    expect(e.dados.map((d) => d.length)).toEqual([5, 4, 5, 5]);
    expect(e.abre).toBe(1);
    expect(e.turno).toBe(1);
    expect(e.apuestas).toEqual([]);
  });

  it('la apuesta era falsa: pierde quien apostó', () => {
    let e = conDados(nueva(), '44322', '42235', '66666', '22223');
    e = dudar(apostar(e, 5, 4));
    expect(e.resultadosRondas.at(-1)!.hay).toBe(3);
    expect(e.resultadosRondas.at(-1)!.pierde).toBe(0);
    expect(e.abre).toBe(0);
  });
});

describe('Calzar en el Dudo', () => {
  it('calza y acierta: recupera un dado', () => {
    let e = conDados(nueva({ calzar: true }), '44322', '423', '61666', '22223');
    e = calzar(apostar(e, 4, 4));
    const r = e.resultadosRondas.at(-1)!;
    expect(r.hay).toBe(4);
    expect(r.gana).toBe(1);
    expect(r.pierde).toBe(null);
    expect(e.dados.map((d) => d.length)).toEqual([5, 4, 5, 5]);
    expect(e.abre).toBe(1);
  });

  it('nunca pasa de cinco dados', () => {
    let e = conDados(nueva({ calzar: true }), '44322', '42345', '61666', '22223');
    e = calzar(apostar(e, 5, 4));
    expect(e.dados[1]!.length).toBe(5);
  });

  it('calza y falla: pierde uno y abre', () => {
    let e = conDados(nueva({ calzar: true }), '44322', '42345', '61666', '22223');
    e = calzar(apostar(e, 4, 4));
    expect(e.resultadosRondas.at(-1)!.pierde).toBe(1);
    expect(e.dados[1]!.length).toBe(4);
    expect(e.abre).toBe(1);
  });

  it('sin la opción nunca es legal', () => {
    fc.assert(
      fc.property(fc.array(fc.nat(), { maxLength: 60 }), (elecciones) => {
        let e = nueva({ jugadores: 3 });
        for (const n of elecciones) {
          const acciones = dudo.accionesLegales(e, e.turno);
          if (acciones.length === 0) break;
          expect(acciones.some((a) => a.tipo === 'calzar')).toBe(false);
          e = jugar(e, acciones[n % acciones.length]!);
        }
      }),
      { numRuns: 30 },
    );
  });
});

describe('Ronda palafico del Dudo', () => {
  /** El asiento 1 con dos dados pierde uno dudando de una apuesta buena. */
  const aPalafico = (e0: EstadoDudo) => {
    let e = conDados(e0, '33333', '45', '66666', '22222');
    e = apostar(e, 5, 3);
    return dudar(e);
  };

  it('la abre quien se queda con un dado, que puede empezar con ases', () => {
    const e = aPalafico(nueva());
    expect(e.palafico).toBe(1);
    expect(e.abre).toBe(1);
    expect(e.palaficoHecho[1]).toBe(true);
    const acciones = dudo.accionesLegales(e, 1);
    expect(acciones.some((a) => a.tipo === 'apostar' && a.cara === 1)).toBe(true);
  });

  it('el número queda fijo y los ases no son comodín', () => {
    let e = conDados(aPalafico(nueva()), '33311', '3', '66666', '22222');
    e = apostar(e, 2, 3);
    const subidas = dudo.accionesLegales(e, e.turno).filter((a) => a.tipo === 'apostar');
    expect(subidas.every((a) => a.tipo === 'apostar' && a.cara === 3 && a.cantidad >= 3)).toBe(
      true,
    );
    e = dudar(apostar(e, 5, 3));
    // Cuatro treses: los ases no cuentan, así que la apuesta de cinco era falsa.
    expect(e.resultadosRondas.at(-1)!.hay).toBe(4);
    expect(e.resultadosRondas.at(-1)!.palafico).toBe(true);
    expect(e.palafico).toBe(null);
  });

  it('solo una vez por jugador', () => {
    let e = aPalafico(nueva({ calzar: true }));
    // Recupera un dado calzando y vuelve a quedarse con uno.
    e = { ...conDados(e, '22222', '4', '66666', '55555'), turno: 0, abre: 0, palafico: null };
    e = calzar(apostar(e, 5, 2));
    expect(e.dados[1]!.length).toBe(2);
    expect(e.palaficoHecho[1]).toBe(true);
    e = { ...conDados(e, '22222', '44', '66666', '55555'), turno: 0, abre: 0 };
    e = dudar(apostar(e, 5, 2));
    expect(e.dados[1]!.length).toBe(1);
    expect(e.palafico).toBe(null);
  });
});

describe('Eliminación y fin de la partida del Dudo', () => {
  it('quien pierde el último dado queda fuera y abre el siguiente', () => {
    let e: EstadoDudo = {
      ...conDados(nueva(), '33333', '4', '66666', '22222'),
      palaficoHecho: [false, true, false, false],
    };
    e = { ...e, turno: 1, abre: 1 };
    e = dudar(apostar(e, 2, 4));
    expect(e.eliminados).toEqual([1]);
    expect(e.dados[1]).toEqual([]);
    expect(e.abre).toBe(2);
    expect(e.palafico).toBe(null);
    // Los eliminados no juegan.
    e = apostar(e, 2, 2);
    e = apostar(e, 2, 3);
    expect(e.turno).toBe(0);
    e = apostar(e, 2, 4);
    expect(e.turno).toBe(2);
  });

  it('gana el último', () => {
    let e = conDados(nueva({ jugadores: 2 }), '33333', '4');
    e = { ...e, palaficoHecho: [false, true] };
    e = dudar(apostar(e, 1, 4));
    expect(dudo.resultado(e)).toEqual({ ganadores: [0], empate: false, puntos: [1, 0] });
    expect(dudo.accionesLegales(e, 0)).toEqual([]);
    expect(dudo.vistaDe(e, 0).turno).toBe(null);
  });

  it('la clasificación es por orden de eliminación', () => {
    let e = conDados(nueva({ jugadores: 3 }), '33333', '4', '5');
    e = { ...e, palaficoHecho: [false, true, true], turno: 1, abre: 1 };
    e = dudar(apostar(e, 2, 4));
    e = conDados(e, '33333', '', '5');
    e = dudar(apostar(e, 2, 5));
    expect(dudo.resultado(e)?.puntos).toEqual([2, 0, 1]);
  });

  it('las partidas aleatorias terminan y el total nunca sube', () => {
    fc.assert(
      fc.property(fc.string(), fc.boolean(), (semilla, calza) => {
        let e = nueva({ jugadores: 3, calzar: calza }, semilla);
        let antes = 15;
        for (let paso = 0; paso < 5000 && dudo.resultado(e) === null; paso++) {
          const acciones = dudo.accionesLegales(e, e.turno);
          // Dudar a menudo, para que las rondas sean cortas.
          const accion =
            acciones.find((a) => a.tipo !== 'apostar' && paso % 3 !== 0) ??
            acciones[paso % acciones.length]!;
          const r = aplicar(dudo, e, e.turno, accion);
          if (!r.ok) throw new Error(r.error);
          e = r.valor;
          const total = e.dados.reduce((s, d) => s + d.length, 0);
          expect(e.dados.every((d) => d.length <= 5)).toBe(true);
          if (!calza) expect(total).toBeLessThanOrEqual(antes);
          antes = total;
        }
        expect(dudo.resultado(e)).not.toBe(null);
      }),
      { numRuns: 30 },
    );
  });
});

describe('Vista del Dudo', () => {
  it('cada uno ve solo sus dados', () => {
    const e = conDados(nueva(), '11111', '22222', '33333', '44444');
    const v = dudo.vistaDe(e, 1);
    expect(v.misDados).toEqual([2, 2, 2, 2, 2]);
    expect(v.cuantos).toEqual([5, 5, 5, 5]);
    expect(JSON.stringify(v)).not.toContain('"dados"');
    expect(dudo.vistaDe(e, null).misDados).toBe(null);
  });

  it('ninguna vista lleva los dados ajenos de la ronda en curso', () => {
    fc.assert(
      fc.property(fc.string(), fc.array(fc.nat(), { maxLength: 80 }), (semilla, elecciones) => {
        let e = nueva({ jugadores: 3, calzar: true }, semilla);
        for (const n of elecciones) {
          for (const asiento of [0, 1, 2, null]) {
            const v = dudo.vistaDe(e, asiento);
            const texto = JSON.stringify({ ...v, resultadosRondas: [], misDados: null });
            // Sin los resultados ni los dados propios, no queda ningún dado de la ronda.
            expect(texto).not.toContain('"dados"');
            expect(v.misDados).toEqual(asiento === null ? null : e.dados[asiento]);
          }
          const acciones = dudo.accionesLegales(e, e.turno);
          if (acciones.length === 0) break;
          e = jugar(e, acciones[n % acciones.length]!);
        }
      }),
      { numRuns: 40 },
    );
  });

  it('se descubren al dudar', () => {
    let e = conDados(nueva(), '11111', '22222', '33333', '44444');
    e = dudar(apostar(e, 3, 4));
    const r = dudo.vistaDe(e, 2).resultadosRondas.at(-1)!;
    expect(r.dados).toEqual([
      [1, 1, 1, 1, 1],
      [2, 2, 2, 2, 2],
      [3, 3, 3, 3, 3],
      [4, 4, 4, 4, 4],
    ]);
    expect(r.apuesta).toEqual({ asiento: 0, cantidad: 3, cara: 4 });
    expect(r.hay).toBe(10);
    expect(r.pierde).toBe(1);
  });
});
