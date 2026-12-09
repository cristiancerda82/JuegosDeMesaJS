import { describe, expect, it } from 'vitest';
import { crearAzar, Generador } from '../../src/baraja/azar';
import { cartaDeId, crearBaraja, type IdCarta } from '../../src/baraja/cartas';
import { aleatorio, type Agente } from '../../src/ia/agente';
import { IAS } from '../../src/ia/ias';
import {
  colocacionesPokerChino,
  iaPokerChinoBasica,
  planBasicoPokerChino,
  valorCincoRapido,
} from '../../src/ia/poker-chino-basica';
import { rangoPoker, valorMano5 } from '../../src/juegos/holdem-manos';
import {
  CONFIG_POKER_CHINO_POR_DEFECTO,
  esFaltaPokerChino,
  pokerChino,
  type AccionPokerChino,
  type EstadoPokerChino,
  type VistaPokerChino,
} from '../../src/juegos/poker-chino';
import { duelo, unoContraTodos } from './duelo';

function c(texto: string): IdCarta[] {
  const palos: Record<string, string> = {
    p: 'picas',
    c: 'corazones',
    d: 'diamantes',
    t: 'treboles',
  };
  const valores: Record<string, number> = { A: 1, J: 11, Q: 12, K: 13 };
  return texto.split(' ').map((t) => {
    const v = t.slice(0, -1);
    return `${palos[t.at(-1)!]}-${valores[v] ?? Number(v)}` as IdCarta;
  });
}

const PALOS: Record<string, number> = { picas: 0, corazones: 1, diamantes: 2, treboles: 3 };

function nueva(): EstadoPokerChino {
  const r = pokerChino.crear(CONFIG_POKER_CHINO_POR_DEFECTO, 'ia');
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/** Juega con la IA básica todas las decisiones del asiento hasta confirmar. */
function colocarConIA(e: EstadoPokerChino, asiento: number): EstadoPokerChino {
  for (let i = 0; i < 40 && !e.confirmado[asiento]; i++) {
    const accion = iaPokerChinoBasica.decidir(
      pokerChino.vistaDe(e, asiento),
      pokerChino.accionesLegales(e, asiento),
      crearAzar('x'),
    ).accion;
    expect(pokerChino.accionesLegales(e, asiento)).toContainEqual(accion);
    e = pokerChino.transicion(e, asiento, accion);
  }
  return e;
}

describe('valor rápido de cinco cartas', () => {
  it('da el mismo valor que el del Hold’em', () => {
    const g = new Generador(crearAzar('rapido'));
    const baraja = crearBaraja('francesa52');
    for (let i = 0; i < 20_000; i++) {
      const resto = [...baraja];
      const cinco = Array.from(
        { length: 5 },
        () => resto.splice(g.enteroHasta(resto.length), 1)[0]!,
      );
      expect(
        valorCincoRapido(
          cinco.map(rangoPoker),
          cinco.map((x) => PALOS[cartaDeId(x)!.palo]!),
        ),
      ).toBe(valorMano5(cinco).valor);
    }
  });
});

describe('IA básica del Póker chino', () => {
  it('nunca hace falta en 100 manos al azar', () => {
    const g = new Generador(crearAzar('faltas'));
    const baraja = crearBaraja('francesa52');
    for (let i = 0; i < 100; i++) {
      const resto = [...baraja];
      const mano = Array.from(
        { length: 13 },
        () => resto.splice(g.enteroHasta(resto.length), 1)[0]!,
      );
      expect(esFaltaPokerChino(planBasicoPokerChino(mano, false))).toBe(false);
    }
  });

  it('pone el póker abajo', () => {
    const f = planBasicoPokerChino(c('Kp Kc Kd Kt 2p 4c 6d 8t 9p Jc 3d 5t 7c'), false);
    expect(f.abajo.filter((x) => x.endsWith('-13'))).toHaveLength(4);
  });

  it('con los naturales, busca los tres colores', () => {
    const mano = c('2p 8p Kp 2c 8c 9c Jc Kc 3d 5d 9d Qd Ad');
    expect(colocacionesPokerChino(mano, true, 1)[0]!.natural).toBe('tresColores');
  });

  it('coloca carta a carta y confirma, siempre con acciones legales', () => {
    let e = nueva();
    e = colocarConIA(e, 2);
    expect(e.confirmado[2]).toBe(true);
    expect(esFaltaPokerChino(e.filas[2]!)).toBe(false);
  });

  it('si una carta está mal puesta, la quita', () => {
    let e = nueva();
    const objetivo = planBasicoPokerChino(e.manos[0]!, true);
    const mal = objetivo.abajo[0]!;
    e = pokerChino.transicion(e, 0, { tipo: 'poner', carta: mal, fila: 'arriba' });
    const accion = iaPokerChinoBasica.decidir(
      pokerChino.vistaDe(e, 0),
      pokerChino.accionesLegales(e, 0),
      crearAzar('x'),
    ).accion;
    expect(accion).toEqual({ tipo: 'quitar', carta: mal });
  });
});

describe('garantías de la IA del Póker chino', () => {
  /** Coloca sus cartas al azar y confirma: quien pone y quita al azar no termina nunca. */
  const azar: Agente<VistaPokerChino, AccionPokerChino> = {
    id: 'azar-colocando',
    decidir(vista, acciones, a) {
      const confirmar = acciones.find((x) => x.tipo === 'confirmar');
      if (confirmar) return { accion: confirmar, azar: a };
      const poner = acciones.filter((x) => x.tipo === 'poner');
      return aleatorio<VistaPokerChino, AccionPokerChino>().decidir(vista, poner, a);
    },
  };

  it('partidas entre niveles de 2 a 4 terminan sin acciones ilegales y rápidas', () => {
    for (const jugadores of [2, 3, 4] as const) {
      const r = duelo(
        pokerChino,
        { jugadores, manos: 4, naturales: true },
        IAS.pokerChino.dificil,
        IAS.pokerChino.facil,
        4,
        unoContraTodos(jugadores),
        `sim-${jugadores}`,
      );
      expect(r.partidas).toBe(4);
      expect(r.maxMs).toBeLessThan(500);
    }
  });

  it('gana claramente más de lo que le toca contra el azar', () => {
    const r = duelo(
      pokerChino,
      { ...CONFIG_POKER_CHINO_POR_DEFECTO, manos: 4 },
      iaPokerChinoBasica,
      azar,
      40,
      unoContraTodos(4),
      'azar',
    );
    expect(r.ganadas, `${r.ganadas} de 40`).toBeGreaterThan(25);
  });

  it('misma vista y misma semilla, misma decisión', () => {
    const e = nueva();
    const v = pokerChino.vistaDe(e, 1);
    const l = pokerChino.accionesLegales(e, 1);
    expect(IAS.pokerChino.dificil.decidir(v, l, crearAzar('s'))).toEqual(
      IAS.pokerChino.dificil.decidir(v, l, crearAzar('s')),
    );
  });
});
