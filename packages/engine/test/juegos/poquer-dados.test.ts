import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { crearAzar, Generador } from '../../src/baraja/azar';
import {
  compararJugadasPoquer,
  CONFIG_POQUER_DADOS_POR_DEFECTO,
  poquerDados,
  turnoPoquer,
  valorJugadaPoquer,
  type AccionPoquerDados,
  type ConfigPoquerDados,
  type EstadoPoquerDados,
} from '../../src/juegos/poquer-dados';
import { describirContrato } from '../contrato/verificar-contrato';

// Póquer de dados (spec juego-poquer-dados).

const FIGURAS: Record<string, number> = { '9': 1, '10': 2, J: 3, Q: 4, K: 5, A: 6 };
/** Los dados escritos con sus figuras: «K K K A 9». */
const d = (texto: string) => texto.split(' ').map((x) => FIGURAS[x]!);

function nueva(config: Partial<ConfigPoquerDados> = {}, semilla = 'poquer'): EstadoPoquerDados {
  const r = poquerDados.crear({ ...CONFIG_POQUER_DADOS_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

const jugar = (e: EstadoPoquerDados, accion: AccionPoquerDados) =>
  poquerDados.transicion(e, turnoPoquer(e), accion);
const tirar = (e: EstadoPoquerDados, guardar: number[] = []) =>
  jugar(e, { tipo: 'tirar', guardar });
const plantarse = (e: EstadoPoquerDados) => jugar(e, { tipo: 'plantarse' });

/** El turno en curso con esos dados tras `tiradas` tiradas. */
const conDados = (e: EstadoPoquerDados, dados: number[], tiradas = 1): EstadoPoquerDados => ({
  ...e,
  dados,
  tiradas,
});

const jugada = (texto: string, comodin = false) => valorJugadaPoquer(d(texto), comodin).jugada;

describirContrato(poquerDados, {
  configs: [
    { jugadores: 2, rondas: 2 },
    { jugadores: 3, rondas: 2, comodin: true },
    { jugadores: 6, rondas: 2 },
  ],
  cartasOcultas: () => [],
  pasosMaximos: 2000,
});

describe('Dados y jugadores del Póquer de dados', () => {
  it('es de 2 a 6 jugadores', () => {
    expect(poquerDados.crear({ jugadores: 7 as 6, rondas: 3 }, 's').ok).toBe(false);
    expect(poquerDados.crear({ jugadores: 1 as 2, rondas: 3 }, 's').ok).toBe(false);
    expect(poquerDados.crear({ jugadores: 6, rondas: 3 }, 's').ok).toBe(true);
  });

  it('valida las rondas y el comodín', () => {
    expect(poquerDados.crear({ jugadores: 2, rondas: 4 as 3 }, 's').ok).toBe(false);
    expect(
      poquerDados.crear({ jugadores: 2, rondas: 3, comodin: 'si' as unknown as boolean }, 's').ok,
    ).toBe(false);
  });

  it('misma semilla, mismos dados', () => {
    const a = tirar(tirar(nueva(), []), [0]);
    const b = tirar(tirar(nueva(), []), [0]);
    expect(a.dados).toEqual(b.dados);
    expect(a.dados.every((x) => x >= 1 && x <= 6)).toBe(true);
  });
});

describe('La ronda del Póquer de dados', () => {
  it('el turno empieza tirando los cinco dados', () => {
    const e = nueva();
    expect(poquerDados.accionesLegales(e, 0)).toEqual([{ tipo: 'tirar', guardar: [] }]);
    expect(poquerDados.accionesLegales(e, 1)).toEqual([]);
  });

  it('quien abre rota', () => {
    let e = nueva({ jugadores: 2 });
    e = plantarse(conDados(e, d('A A A A A')));
    e = tirar(e);
    expect(e.resultadosRondas).toHaveLength(1);
    expect(e.resultadosRondas[0]!.abre).toBe(0);
    expect(e.abre).toBe(1);
    expect(turnoPoquer(e)).toBe(1);
  });
});

describe('Tiradas en el Póquer de dados', () => {
  it('volver a tirar un dado guardado', () => {
    const e = conDados(nueva(), d('K K Q J 9'), 1);
    const tras = tirar(e, [2]);
    // Solo el 3.º conserva su figura; los guardados antes (1 y 2) se tiran también.
    expect(tras.dados[2]).toBe(FIGURAS.Q);
    expect(tras.guardados).toEqual([2]);
    expect(tras.tiradas).toBe(2);
  });

  it('tras tirar se puede guardar cualquier combinación o plantarse', () => {
    const e = tirar(nueva());
    const legales = poquerDados.accionesLegales(e, 0);
    expect(legales).toHaveLength(32);
    expect(legales).toContainEqual({ tipo: 'plantarse' });
  });

  it('si quien abre se planta en la primera, los demás tienen una sola tirada', () => {
    let e = tirar(nueva());
    e = plantarse(e);
    expect(e.limite).toBe(1);
    expect(turnoPoquer(e)).toBe(1);
    e = tirar(e);
    // Su turno termina al tirar.
    expect(turnoPoquer(e)).toBe(2);
    expect(e.jugadas[1]).toHaveLength(5);
  });

  it('quien abre tiene tres tiradas como mucho', () => {
    let e = tirar(tirar(tirar(nueva()), [0]), [0]);
    expect(turnoPoquer(e)).toBe(1);
    expect(e.limite).toBe(3);
    expect(e.jugadas[0]).toHaveLength(5);
    e = tirar(tirar(e));
    expect(poquerDados.accionesLegales(e, 1)).toContainEqual({ tipo: 'plantarse' });
  });

  it('las tiradas de quien abre ponen el límite', () => {
    let e = tirar(tirar(nueva()));
    e = plantarse(e);
    expect(e.limite).toBe(2);
    e = tirar(tirar(e));
    expect(turnoPoquer(e)).toBe(2);
  });
});

describe('Jugadas del Póquer de dados', () => {
  it('reconoce cada jugada', () => {
    expect(jugada('A Q J 10 9')).toBe('nada');
    expect(jugada('A A Q J 9')).toBe('pareja');
    expect(jugada('A A Q Q 9')).toBe('doblePareja');
    expect(jugada('K K K Q 9')).toBe('trio');
    expect(jugada('K K K Q Q')).toBe('full');
    expect(jugada('A K Q J 10')).toBe('escalera');
    expect(jugada('K Q J 10 9')).toBe('escalera');
    expect(jugada('J J J J 9')).toBe('poker');
    expect(jugada('9 9 9 9 9')).toBe('repoker');
  });

  it('la escalera gana al full', () => {
    expect(compararJugadasPoquer(d('K Q J 10 9'), d('A A A K K'), false)).toBeGreaterThan(0);
  });

  it('el orden de las jugadas', () => {
    const orden = [
      'A K Q J 9',
      '9 9 10 J Q',
      '9 9 10 10 J',
      '9 9 9 10 J',
      '9 9 9 10 10',
      'K Q J 10 9',
      '9 9 9 9 10',
      '9 9 9 9 9',
    ];
    for (let i = 1; i < orden.length; i++) {
      expect(compararJugadasPoquer(d(orden[i]!), d(orden[i - 1]!), false)).toBeGreaterThan(0);
    }
  });
});

describe('Desempate por figuras en el Póquer de dados', () => {
  it('trío de reyes contra trío de damas', () => {
    expect(compararJugadasPoquer(d('K K K 9 10'), d('Q Q Q A J'), false)).toBeGreaterThan(0);
  });

  it('deciden los dados sueltos', () => {
    expect(compararJugadasPoquer(d('A A K Q 9'), d('A A K J 10'), false)).toBeGreaterThan(0);
  });

  it('la segunda figura: en el full, la pareja; en la doble pareja, la menor', () => {
    expect(compararJugadasPoquer(d('K K K A A'), d('K K K Q Q'), false)).toBeGreaterThan(0);
    expect(compararJugadasPoquer(d('A A Q Q 9'), d('A A J J K'), false)).toBeGreaterThan(0);
  });

  it('la escalera alta gana a la baja', () => {
    expect(compararJugadasPoquer(d('A K Q J 10'), d('K Q J 10 9'), false)).toBeGreaterThan(0);
  });

  it('iguales en todo empatan', () => {
    expect(compararJugadasPoquer(d('A A K Q 9'), d('Q A 9 K A'), false)).toBe(0);
  });
});

describe('Tirada de desempate en el Póquer de dados', () => {
  it('solo los empatados tiran, una vez cada uno', () => {
    let e = nueva({ jugadores: 3 });
    e = plantarse(conDados(e, d('A A K Q 9')));
    e = plantarse(conDados(e, d('J J 9 10 Q')));
    e = plantarse(conDados(e, d('A A K Q 9')));
    expect(e.desempate).toBe(true);
    expect(e.orden).toEqual([0, 2]);
    expect(e.limite).toBe(1);
    expect(e.resultadosRondas).toHaveLength(0);
    expect(e.vueltasRonda).toHaveLength(1);
    // Cada uno tira una vez y su turno termina.
    e = tirar(e);
    expect(turnoPoquer(e)).toBe(2);
    expect(e.jugadas[1]).toBeNull();
  });

  it('gana el mejor del desempate', () => {
    let e = nueva({ jugadores: 3 });
    e = plantarse(conDados(e, d('A A K Q 9')));
    e = plantarse(conDados(e, d('J J 9 10 Q')));
    e = plantarse(conDados(e, d('A A K Q 9')));
    e = plantarse(conDados(e, d('9 9 9 9 9'), 0));
    e = plantarse(conDados(e, d('K Q J 10 A'), 0));
    expect(e.resultadosRondas).toHaveLength(1);
    const r = e.resultadosRondas[0]!;
    expect(r.ganador).toBe(0);
    expect(r.vueltas.map((v) => v.desempate)).toEqual([false, true]);
    expect(e.rondasGanadas).toEqual([1, 0, 0]);
  });

  it('si vuelven a empatar, repiten', () => {
    let e = nueva({ jugadores: 2 });
    e = plantarse(conDados(e, d('A A K Q 9')));
    e = plantarse(conDados(e, d('A A K Q 9')));
    e = plantarse(conDados(e, d('K K 9 10 Q'), 0));
    e = plantarse(conDados(e, d('K K 9 10 Q'), 0));
    expect(e.desempate).toBe(true);
    expect(e.vueltasRonda).toHaveLength(2);
    expect(e.resultadosRondas).toHaveLength(0);
  });
});

describe('Ases comodín en el Póquer de dados', () => {
  it('póquer con un as', () => {
    const v = valorJugadaPoquer(d('K K K A 9'), true);
    expect(v.jugada).toBe('poker');
    expect(v.clave.slice(0, 2)).toEqual([6, FIGURAS.K]);
  });

  it('escalera con un as', () => {
    expect(jugada('K Q A 10 9', true)).toBe('escalera');
  });

  it('full con un as', () => {
    expect(jugada('K K Q Q A', true)).toBe('full');
  });

  it('sin la opción, el as es solo un as', () => {
    expect(jugada('K K K A 9')).toBe('trio');
  });

  it('la ronda se decide con el comodín', () => {
    let e = nueva({ jugadores: 2, comodin: true });
    e = plantarse(conDados(e, d('K K K A 9')));
    e = plantarse(conDados(e, d('Q Q Q Q 9')));
    expect(e.resultadosRondas[0]!.ganador).toBe(0);
  });
});

describe('Fin de la ronda y de la partida del Póquer de dados', () => {
  it('gana la partida quien llega a las rondas', () => {
    let e: EstadoPoquerDados = { ...nueva({ jugadores: 2, rondas: 3 }), rondasGanadas: [2, 1] };
    expect(poquerDados.resultado(e)).toBeNull();
    e = plantarse(conDados(e, d('A A A A A')));
    e = plantarse(conDados(e, d('9 9 10 J Q')));
    const fin = poquerDados.resultado(e);
    expect(fin).toEqual({ ganadores: [0], empate: false, puntos: [3, 1] });
    expect(poquerDados.accionesLegales(e, 0)).toEqual([]);
    expect(poquerDados.accionesLegales(e, 1)).toEqual([]);
    expect(poquerDados.vistaDe(e, 0).turno).toBeNull();
    expect(poquerDados.finAnticipado!(e)).toBeNull();
  });

  it('terminar antes da la partida a quien lleva más rondas', () => {
    const e: EstadoPoquerDados = {
      ...nueva({ jugadores: 2 }),
      resultadosRondas: [{ abre: 0, vueltas: [], ganador: 1, rondasTras: [0, 1] }],
      rondasGanadas: [0, 1],
    };
    expect(poquerDados.finAnticipado!(e)?.ganadores).toEqual([1]);
  });
});

describe('Vista del Póquer de dados', () => {
  it('todos ven los dados y la jugada de quien ya terminó', () => {
    let e = nueva({ jugadores: 3 });
    e = plantarse(conDados(e, d('A A K Q 9')));
    for (const a of [null, 0, 1, 2]) {
      const v = poquerDados.vistaDe(e, a);
      expect(v.jugadas[0]).toEqual(d('A A K Q 9'));
      expect(v.turno).toBe(1);
      expect('azar' in v).toBe(false);
    }
  });
});

describe('Propiedades del Póquer de dados', () => {
  const dado = fc.integer({ min: 1, max: 6 });
  const dados = fc.array(dado, { minLength: 5, maxLength: 5 });

  it('comparar es un orden total', () => {
    fc.assert(
      fc.property(dados, dados, dados, fc.boolean(), (a, b, c, comodin) => {
        const ab = Math.sign(compararJugadasPoquer(a, b, comodin));
        expect(Math.sign(compararJugadasPoquer(b, a, comodin))).toBe(-ab || 0);
        if (ab >= 0 && compararJugadasPoquer(b, c, comodin) >= 0) {
          expect(compararJugadasPoquer(a, c, comodin)).toBeGreaterThanOrEqual(0);
        }
      }),
    );
  });

  it('el orden de los dados no importa', () => {
    fc.assert(
      fc.property(dados, fc.boolean(), (a, comodin) => {
        expect(compararJugadasPoquer(a, [...a].reverse(), comodin)).toBe(0);
      }),
    );
  });

  it('el comodín nunca empeora la jugada', () => {
    fc.assert(
      fc.property(dados, (a) => {
        const con = valorJugadaPoquer(a, true).clave;
        const sin = valorJugadaPoquer(a, false).clave;
        const d = con.findIndex((x, i) => x !== sin[i]);
        expect(d === -1 || con[d]! > sin[d]!).toBe(true);
      }),
    );
  });

  it('las partidas aleatorias terminan con un ganador', () => {
    fc.assert(
      fc.property(
        fc.string(),
        fc.constantFrom<ConfigPoquerDados['jugadores']>(2, 3, 6),
        fc.boolean(),
        (semilla, jugadores, comodin) => {
          let e = nueva({ jugadores, rondas: 2, comodin }, semilla);
          const g = new Generador(crearAzar(`azar-${semilla}`));
          for (let paso = 0; paso < 3000 && poquerDados.resultado(e) === null; paso++) {
            const legales = poquerDados.accionesLegales(e, turnoPoquer(e));
            e = jugar(e, legales[g.enteroHasta(legales.length)]!);
          }
          const fin = poquerDados.resultado(e);
          expect(fin?.ganadores).toHaveLength(1);
          expect(Math.max(...e.rondasGanadas)).toBe(2);
        },
      ),
      { numRuns: 60 },
    );
  });
});
