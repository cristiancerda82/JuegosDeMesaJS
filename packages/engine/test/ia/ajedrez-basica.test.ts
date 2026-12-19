import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import {
  iaAjedrezBasica,
  iaAjedrezDificil,
  legalesBusquedaAjedrez,
} from '../../src/ia/ajedrez-basica';
import {
  ajedrez,
  CONFIG_AJEDREZ_POR_DEFECTO,
  legalesAjedrez,
  posicionDe,
  posicionFen,
  type AccionAjedrez,
  type EstadoAjedrez,
  type VistaAjedrez,
} from '../../src/juegos/ajedrez';
import { duelo, unoContraTodos } from './duelo';

function fen(texto: string): EstadoAjedrez {
  const r = ajedrez.crear(CONFIG_AJEDREZ_POR_DEFECTO, 'ia-aj');
  if (!r.ok) throw new Error(r.error);
  return { ...r.valor, ...posicionFen(texto), posiciones: [] };
}

const c = (n: string) => (Number(n[1]) - 1) * 8 + n.charCodeAt(0) - 97;

const decide = (e: EstadoAjedrez, ia = iaAjedrezBasica, asiento = e.turno) =>
  ia.decidir(ajedrez.vistaDe(e, asiento), ajedrez.accionesLegales(e, asiento), crearAzar('a'))
    .accion;

describe('IA del Ajedrez', () => {
  it.each([
    ['normal', iaAjedrezBasica],
    ['difícil', iaAjedrezDificil],
  ] as const)('%s: captura la pieza que el rival no defiende', (_n, ia) => {
    expect(decide(fen('k7/8/8/3r4/8/8/8/K2Q4 w - - 0 1'), ia)).toEqual({
      tipo: 'mover',
      desde: c('d1'),
      hasta: c('d5'),
    });
  });

  it.each([
    ['normal', iaAjedrezBasica],
    ['difícil', iaAjedrezDificil],
  ] as const)('%s: da mate en una', (_n, ia) => {
    const e = fen('k7/8/1K6/8/8/8/7Q/8 w - - 0 1');
    const tras = ajedrez.transicion(e, 0, decide(e, ia));
    expect(tras.fin).toEqual({ motivo: 'mate', ganador: 0 });
  });

  it('rechaza tablas ganando y las acepta perdiendo', () => {
    const ofrecer = (texto: string) => ajedrez.transicion(fen(texto), 0, { tipo: 'ofrecerTablas' });
    expect(decide(ofrecer('k7/8/8/8/8/8/8/K6q w - - 0 1'), iaAjedrezBasica, 1)).toEqual({
      tipo: 'rechazarTablas',
    });
    expect(decide(ofrecer('k7/8/8/8/8/8/8/K6Q w - - 0 1'), iaAjedrezBasica, 1)).toEqual({
      tipo: 'aceptarTablas',
    });
  });

  it('con reloj, al contestar unas tablas no dice que se le acabó el tiempo', () => {
    const r = ajedrez.crear({ blancas: 0, reloj: 5 }, 'tablas-reloj');
    if (!r.ok) throw new Error(r.error);
    const e = ajedrez.transicion(r.valor, 0, { tipo: 'ofrecerTablas' });
    expect(ajedrez.accionesLegales(e, 1)).toContainEqual({ tipo: 'sinTiempo' });
    for (const ia of [iaAjedrezBasica, iaAjedrezDificil]) {
      expect(['aceptarTablas', 'rechazarTablas']).toContain(decide(e, ia, 1).tipo);
    }
  });

  it('nunca se rinde, ni ofrece tablas, ni dice que se le acabó el tiempo', () => {
    const r = ajedrez.crear({ blancas: 0, reloj: 5 }, 'nunca');
    if (!r.ok) throw new Error(r.error);
    const a = decide(r.valor);
    expect(a.tipo).toBe('mover');
  });

  it('la difícil decide rápido en toda una partida y es reproducible', () => {
    const r = ajedrez.crear(CONFIG_AJEDREZ_POR_DEFECTO, 'rapida');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    let max = 0;
    for (let i = 0; i < 80 && ajedrez.resultado(e) === null; i++) {
      const inicio = Date.now();
      const a = decide(e, iaAjedrezDificil);
      max = Math.max(max, Date.now() - inicio);
      expect(decide(e, iaAjedrezDificil)).toEqual(a);
      e = ajedrez.transicion(e, e.turno, a);
    }
    expect(max).toBeLessThan(500);
  });

  it('no pierde nunca contra la aleatoria y gana casi siempre', () => {
    const r = duelo(
      ajedrez,
      CONFIG_AJEDREZ_POR_DEFECTO,
      iaAjedrezBasica,
      aleatorio<VistaAjedrez, AccionAjedrez>(),
      100,
      unoContraTodos(2),
      'azar-aj',
    );
    expect(r.ganadas).toBeGreaterThan(95);
  });

  it('960: las jugadas de la búsqueda son las del motor, enroques incluidos', () => {
    let conEnroque = 0;
    fc.assert(
      fc.property(fc.string(), fc.array(fc.nat(), { maxLength: 40 }), (semilla, elecciones) => {
        const r = ajedrez.crear({ ...CONFIG_AJEDREZ_POR_DEFECTO, variante: '960' }, semilla);
        if (!r.ok) throw new Error(r.error);
        let e = r.valor;
        for (const k of elecciones) {
          if (e.fin) break;
          const p = posicionDe(e);
          const motor = legalesAjedrez(p);
          const { jugadas, restaurado } = legalesBusquedaAjedrez(p);
          expect([...jugadas].sort()).toEqual([...motor].sort());
          expect(restaurado).toBe(true);
          if (motor.some((m) => e.tablero[(m >> 6) & 63] === (e.tablero[m & 63]! > 0 ? 4 : -4)))
            conEnroque++;
          const movs = ajedrez.accionesLegales(e, e.turno).filter((a) => a.tipo === 'mover');
          e = ajedrez.transicion(e, e.turno, movs[k % movs.length]!);
        }
      }),
      { numRuns: 80 },
    );
    expect(conEnroque).toBeGreaterThan(0);
  });

  it('960: con un enroque posible, elige una jugada legal', () => {
    const r = ajedrez.crear({ ...CONFIG_AJEDREZ_POR_DEFECTO, variante: '960' }, 'ia-960');
    if (!r.ok) throw new Error(r.error);
    const e: EstadoAjedrez = {
      ...r.valor,
      ...posicionFen('6k1/pppppppp/8/8/8/8/PPPPPPPP/1R4KR w KQ - 0 1'),
      torres: [1, 7],
      columnaRey: 6,
      inicio: 0,
      posiciones: [],
    };
    const legales = ajedrez.accionesLegales(e, 0);
    expect(legales).toContainEqual({ tipo: 'mover', desde: c('g1'), hasta: c('h1') });
    for (const ia of [iaAjedrezBasica, iaAjedrezDificil])
      expect(legales).toContainEqual(decide(e, ia));
  });

  it('960: la difícil decide rápido en toda una partida', () => {
    const r = ajedrez.crear({ ...CONFIG_AJEDREZ_POR_DEFECTO, variante: '960' }, 'rapida-960');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    let max = 0;
    for (let i = 0; i < 60 && ajedrez.resultado(e) === null; i++) {
      const inicio = Date.now();
      const a = decide(e, iaAjedrezDificil);
      max = Math.max(max, Date.now() - inicio);
      e = ajedrez.transicion(e, e.turno, a);
    }
    expect(max).toBeLessThan(500);
  });

  it('960: no pierde nunca contra la aleatoria y gana casi siempre', () => {
    const r = duelo(
      ajedrez,
      { ...CONFIG_AJEDREZ_POR_DEFECTO, variante: '960' },
      iaAjedrezBasica,
      aleatorio<VistaAjedrez, AccionAjedrez>(),
      100,
      unoContraTodos(2),
      'azar-960',
    );
    expect(r.ganadas).toBeGreaterThan(95);
  });
});
