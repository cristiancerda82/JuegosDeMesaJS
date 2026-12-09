import { describe, expect, it } from 'vitest';
import type { IdCarta } from '../../src/baraja/cartas';
import {
  CONFIG_POKER_CHINO_POR_DEFECTO,
  categoriaFila,
  compararPokerChino,
  esFaltaPokerChino,
  natural13PokerChino,
  naturalFilasPokerChino,
  pokerChino,
  valorFila,
  type AccionPokerChino,
  type ConfigPokerChino,
  type EstadoPokerChino,
  type FilasPokerChino,
} from '../../src/juegos/poker-chino';
import { aplicar } from '../../src/motor/aplicar';
import { describirContrato } from '../contrato/verificar-contrato';

/** Cartas en notación corta: «7p» es el 7 de picas; c, d y t, corazones, diamantes y tréboles. */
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

const filas = (arriba: string, medio: string, abajo: string): FilasPokerChino => ({
  arriba: c(arriba),
  medio: c(medio),
  abajo: c(abajo),
});

function nueva(config: Partial<ConfigPokerChino> = {}, semilla = 'chino'): EstadoPokerChino {
  const r = pokerChino.crear({ ...CONFIG_POKER_CHINO_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

function hacer(e: EstadoPokerChino, asiento: number, accion: AccionPokerChino): EstadoPokerChino {
  const r = aplicar(pokerChino, e, asiento, accion);
  if (!r.ok) throw new Error(`${JSON.stringify(accion)} de ${asiento}: ${r.error}`);
  return r.valor;
}

/** Coloca las cartas de un asiento por orden (3 arriba, 5 en medio, 5 abajo) y confirma. */
function colocarEnOrden(e: EstadoPokerChino, asiento: number): EstadoPokerChino {
  const cartas = [...e.manos[asiento]!];
  cartas.forEach((carta, i) => {
    e = hacer(e, asiento, {
      tipo: 'poner',
      carta,
      fila: i < 3 ? 'arriba' : i < 8 ? 'medio' : 'abajo',
    });
  });
  return hacer(e, asiento, { tipo: 'confirmar' });
}

describe('reparto', () => {
  it('con 4: 13 cartas cada uno, sin colocar y sin confirmar', () => {
    const e = nueva({ naturales: false });
    expect(e.manos.map((m) => m.length)).toEqual([13, 13, 13, 13]);
    expect(new Set(e.manos.flat()).size).toBe(52);
    expect(e.confirmado).toEqual([false, false, false, false]);
  });

  it('rechaza 1 o 5 jugadores y otras duraciones', () => {
    expect(
      pokerChino.crear({ ...CONFIG_POKER_CHINO_POR_DEFECTO, jugadores: 5 } as never, 'x').ok,
    ).toBe(false);
    expect(pokerChino.crear({ ...CONFIG_POKER_CHINO_POR_DEFECTO, manos: 6 } as never, 'x').ok).toBe(
      false,
    );
  });
});

describe('colocar y confirmar', () => {
  it('todos pueden poner cartas a la vez', () => {
    const e = nueva({ naturales: false });
    for (let a = 0; a < 4; a++) expect(pokerChino.accionesLegales(e, a).length).toBe(13 * 3);
  });

  it('poner y quitar', () => {
    let e = nueva({ naturales: false });
    const carta = e.manos[0]![0]!;
    e = hacer(e, 0, { tipo: 'poner', carta, fila: 'arriba' });
    expect(e.filas[0]!.arriba).toEqual([carta]);
    expect(e.manos[0]).not.toContain(carta);
    e = hacer(e, 0, { tipo: 'quitar', carta });
    expect(e.filas[0]!.arriba).toEqual([]);
    expect(e.manos[0]).toContain(carta);
  });

  it('una fila llena no admite más cartas', () => {
    let e = nueva({ naturales: false });
    for (const carta of e.manos[0]!.slice(0, 3))
      e = hacer(e, 0, { tipo: 'poner', carta, fila: 'arriba' });
    expect(
      pokerChino.accionesLegales(e, 0).some((a) => a.tipo === 'poner' && a.fila === 'arriba'),
    ).toBe(false);
  });

  it('con 12 colocadas todavía no se puede confirmar', () => {
    let e = nueva({ naturales: false });
    const cartas = [...e.manos[0]!];
    cartas.slice(0, 12).forEach((carta, i) => {
      e = hacer(e, 0, { tipo: 'poner', carta, fila: i < 3 ? 'arriba' : i < 8 ? 'medio' : 'abajo' });
    });
    expect(pokerChino.accionesLegales(e, 0).some((a) => a.tipo === 'confirmar')).toBe(false);
  });

  it('tras confirmar ya no hay acciones, y cuando confirman todos se comparan', () => {
    let e = nueva({ jugadores: 2, naturales: false });
    e = colocarEnOrden(e, 0);
    expect(pokerChino.accionesLegales(e, 0)).toEqual([]);
    expect(e.resultadosManos).toHaveLength(0);
    e = colocarEnOrden(e, 1);
    expect(e.resultadosManos).toHaveLength(1);
    expect(e.numeroMano).toBe(1);
    expect(e.manos.map((m) => m.length)).toEqual([13, 13]);
  });
});

describe('valor de las filas y falta', () => {
  it('una pareja de reyes arriba y una de cincos en medio es falta', () => {
    expect(esFaltaPokerChino(filas('Kp Kc 2d', '5p 5c 9d Jt 3p', 'Ap Ac Ad 4t 6p'))).toBe(true);
  });

  it('el mismo valor arriba y en medio no es falta', () => {
    const f = filas('Kp Kc 2d', 'Kd Kt 2c 0p 0c'.replace(/0/g, '3'), 'Ap Ac Ad 4t 6p');
    expect(valorFila(f.medio)).toBeGreaterThan(valorFila(f.arriba));
    expect(esFaltaPokerChino(f)).toBe(false);
  });

  it('tres seguidas del mismo palo arriba son carta alta', () => {
    expect(categoriaFila(c('5c 6c 7c'))).toBe('cartaAlta');
    expect(valorFila(c('5c 6c 7c'))).toBeLessThan(valorFila(c('2p 2c 3d')));
  });
});

describe('comparación y puntos', () => {
  const A = filas('Ap Kc 2d', '9p 9c 4d 5t 6p', 'Jp Jc Jd 3t 7p');
  const B = filas('Qp Jc 3d', '10p 10c 4c 5c 6c', 'Kp Kc Kd 2t 8p');

  it('gana dos filas de tres: +1', () => {
    // A gana arriba; B gana en medio y abajo.
    expect(compararPokerChino(A, B, false, false, null, null)).toBe(-1);
    expect(compararPokerChino(B, A, false, false, null, null)).toBe(1);
  });

  it('scoop: +6', () => {
    const C = filas('2p 3c 4d', '7p 7c 4t 5d 6d', '8p 8c 8t 3c 9p');
    expect(compararPokerChino(B, C, false, false, null, null)).toBe(6);
  });

  it('la falta paga 6, y entre dos faltas no se paga nada', () => {
    expect(compararPokerChino(A, B, true, false, null, null)).toBe(-6);
    expect(compararPokerChino(A, B, true, true, null, null)).toBe(0);
  });

  it('en una partida los puntos de cada mano suman cero', () => {
    let e = nueva({ jugadores: 3, naturales: true }, 'suma');
    for (let a = 0; a < 3; a++) e = colocarEnOrden(e, a);
    const r = e.resultadosManos[0]!;
    expect(r.puntosMano.reduce((s, x) => s + x, 0)).toBe(0);
    expect(r.entre[0]![1]).toBe(-r.entre[1]![0]!);
  });
});

describe('naturales', () => {
  it('dragón y seis parejas, con las 13 cartas', () => {
    expect(natural13PokerChino(c('2p 3c 4d 5t 6p 7c 8d 9t 10p Jc Qd Kt Ap'))).toBe('dragon');
    expect(natural13PokerChino(c('2p 2c 4d 4t 6p 6c 8d 8t 10p 10c Qd Qt Ap'))).toBe('seisParejas');
    expect(natural13PokerChino(c('2p 2c 2d 2t 6p 6c 8d 8t 10p 10c Qd Qt Ap'))).toBe('seisParejas');
    expect(natural13PokerChino(c('2p 2c 4d 4t 6p 6c 8d 8t 10p Jc Qd Kt Ap'))).toBeNull();
  });

  it('tres escaleras y tres colores, en las filas', () => {
    expect(naturalFilasPokerChino(filas('Ap 2c 3d', '4p 5c 6d 7t 8p', '9p 10c Jd Qt Kp'))).toBe(
      'tresEscaleras',
    );
    expect(naturalFilasPokerChino(filas('2p 5p 9p', '3c 6c 8c 10c Qc', '4d 7d Jd Kd Ad'))).toBe(
      'tresColores',
    );
  });

  it('el natural cobra sin comparar, y el mayor gana al menor', () => {
    const f = filas('2p 5p 9p', '3c 6c 8c 10c Qc', '4d 7d Jd Kd Ad');
    expect(compararPokerChino(f, f, false, false, 'dragon', null)).toBe(13);
    expect(compararPokerChino(f, f, false, false, 'tresColores', 'seisParejas')).toBe(-6);
    expect(compararPokerChino(f, f, false, false, 'tresColores', 'tresColores')).toBe(0);
  });

  it('quien tiene un natural de 13 cartas solo confirma, y cobra de cada rival', () => {
    let e = nueva({ jugadores: 2 });
    e = {
      ...e,
      manos: [c('2p 3c 4d 5t 6p 7c 8d 9t 10p Jc Qd Kt Ap'), e.manos[1]!],
      natural13: ['dragon', null],
    };
    expect(pokerChino.accionesLegales(e, 0)).toEqual([{ tipo: 'confirmar' }]);
    e = hacer(e, 0, { tipo: 'confirmar' });
    e = colocarEnOrden(e, 1);
    expect(e.resultadosManos[0]!.entre[0]![1]).toBe(13);
  });

  it('sin la opción, seis parejas se colocan como cualquier mano', () => {
    let e = nueva({ jugadores: 2, naturales: false });
    e = { ...e, manos: [c('2p 2c 4d 4t 6p 6c 8d 8t 10p 10c Qd Qt Ap'), e.manos[1]!] };
    expect(e.natural13).toEqual([null, null]);
    expect(pokerChino.accionesLegales(e, 0).length).toBe(39);
  });
});

describe('partida y vista', () => {
  it('termina tras las manos configuradas', () => {
    let e = nueva({ jugadores: 2, manos: 4, naturales: false });
    while (pokerChino.resultado(e) === null) {
      for (let a = 0; a < 2; a++) e = colocarEnOrden(e, a);
    }
    expect(e.resultadosManos).toHaveLength(4);
    expect(e.puntos.reduce((s, x) => s + x, 0)).toBe(0);
  });

  it('la vista no enseña las cartas de los rivales antes de comparar', () => {
    let e = nueva({ jugadores: 3, naturales: false });
    e = colocarEnOrden(e, 1);
    const v = pokerChino.vistaDe(e, 0);
    expect(v.confirmado).toEqual([false, true, false]);
    const texto = JSON.stringify(v);
    for (const carta of [...e.filas[1]!.arriba, ...e.filas[1]!.medio, ...e.manos[2]!]) {
      expect(texto).not.toContain(`"${carta}"`);
    }
  });

  it('la vista avisa de la falta propia', () => {
    let e = nueva({ jugadores: 2, naturales: false });
    e = {
      ...e,
      manos: [[], e.manos[1]!],
      filas: [filas('Kp Kc 2d', '5p 5c 9d Jt 3p', 'Ap Ac Ad 4t 6p'), e.filas[1]!],
    };
    expect(pokerChino.vistaDe(e, 0).falta).toBe(true);
  });
});

describirContrato(pokerChino, {
  configs: [
    CONFIG_POKER_CHINO_POR_DEFECTO,
    { jugadores: 2, manos: 4, naturales: false },
    { jugadores: 3, manos: 4, naturales: true },
  ],
  // Las filas de todos se enseñan al comparar; cada mano se baraja entera.
  cartasOcultas: (e, asiento) =>
    e.manos
      .flatMap((m, a) =>
        a === asiento
          ? []
          : [...m, ...e.filas[a]!.arriba, ...e.filas[a]!.medio, ...e.filas[a]!.abajo],
      )
      .filter((carta) => !e.resultadosManos.some((r) => r.cartas.some((cs) => cs.includes(carta)))),
  pasosMaximos: 2000,
  ejecuciones: 10,
});
