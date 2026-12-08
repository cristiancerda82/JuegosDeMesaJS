import { describe, expect, it } from 'vitest';
import type { IdCarta } from '../../src/baraja/cartas';
import {
  CONFIG_TAMALOU_POR_DEFECTO,
  puntuarRondaTamalou,
  tamalou,
  type AccionTamalou,
  type ConfigTamalou,
  type EstadoTamalou,
  type PuestoTamalou,
} from '../../src/juegos/tamalou';
import type { Asiento } from '../../src/motor/contrato';
import { describirContrato } from '../contrato/verificar-contrato';

const crear = (config: Partial<ConfigTamalou> = {}, semilla = 'tamalou') => {
  const r = tamalou.crear({ ...CONFIG_TAMALOU_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
};

const jugar = (e: EstadoTamalou, asiento: Asiento, a: AccionTamalou) => {
  expect(tamalou.accionesLegales(e, asiento)).toContainEqual(a);
  return tamalou.transicion(e, asiento, a);
};

/** Un puesto boca abajo que solo conoce su dueño (si `conoce`). */
const puesto = (
  carta: IdCarta,
  duenio: Asiento,
  n: number,
  conoce = false,
  arriba = false,
): PuestoTamalou => ({
  carta,
  arriba,
  conocen: Array.from({ length: n }, (_, a) => arriba || (conoce && a === duenio)),
});

/** Un estado de 2 jugadores con filas, mazo y pozo a medida. */
function estado(
  filas: readonly (readonly IdCarta[])[],
  mazo: readonly IdCarta[],
  pozo: readonly IdCarta[],
  config: Partial<ConfigTamalou> = {},
): EstadoTamalou {
  const n = filas.length;
  return {
    ...crear({ jugadores: n as 2, ...config }),
    filas: filas.map((f, a) => f.map((c) => puesto(c, a, n))),
    mazo,
    pozo,
  };
}

describirContrato(tamalou, {
  configs: [
    CONFIG_TAMALOU_POR_DEFECTO,
    { jugadores: 2, igualar: true, recordar: false },
    { jugadores: 6, igualar: false, recordar: true },
  ],
  // Lo boca arriba, el pozo y las filas destapadas al acabar las ven todos; la última acción
  // nombra la carta que fue al pozo o quedó boca arriba.
  cartasOcultas: (e, asiento) => {
    const vistas = new Set<string>(e.resultadosRondas.flatMap((r) => r.filas.flat()));
    if (e.ultimaAccion?.carta) vistas.add(e.ultimaAccion.carta);
    if (e.pozo.length > 0) vistas.add(e.pozo.at(-1)!);
    const ocultas: IdCarta[] = [...e.mazo, ...e.pozo.slice(0, -1)];
    for (const f of e.filas) {
      for (const p of f) {
        if (p && !p.arriba && !(asiento !== null && p.conocen[asiento])) ocultas.push(p.carta);
      }
    }
    if (e.robada && asiento !== e.turno) ocultas.push(e.robada);
    return ocultas.filter((c) => !vistas.has(c));
  },
  pasosMaximos: 300,
});

describe('Cartas y reparto del Tamalou', () => {
  it('a 4, cada uno tiene 4 cartas, conoce las 2 del centro, hay pozo y 35 en el mazo', () => {
    const e = crear();
    expect(e.filas.map((f) => f.length)).toEqual([4, 4, 4, 4]);
    expect(e.pozo).toHaveLength(1);
    expect(e.mazo).toHaveLength(35);
    const vista = tamalou.vistaDe(e, 0);
    expect(vista.filas[0]!.map((p) => p.estado === 'oculta' && p.carta !== null)).toEqual([
      false,
      true,
      true,
      false,
    ]);
    // No ve ninguna carta de los rivales.
    for (const f of vista.filas.slice(1)) {
      expect(f.every((p) => p.estado === 'oculta' && p.carta === null)).toBe(true);
    }
    expect(e.turno).toBe(0);
  });

  it('el reparto pasa al siguiente en cada ronda', () => {
    const e = crear({ jugadores: 2 });
    const tras = jugar(e, 0, { tipo: 'cantar' });
    const cerrada = jugar(tras, 1, { tipo: 'robarMazo' });
    const fin = jugar(cerrada, 1, { tipo: 'descartar' });
    // Puede que haya poder o igualar: se resuelve pasando.
    let s = fin;
    while (s.resultadosRondas.length === 0) {
      const a = tamalou.accionesLegales(s, s.fase === 'igualar' ? s.pendientes[0]! : s.turno);
      const accion = a.find((x) => x.tipo === 'pasar' || x.tipo === 'sinPoder') ?? a[0]!;
      s = tamalou.transicion(s, s.fase === 'igualar' ? s.pendientes[0]! : s.turno, accion);
    }
    expect(s.repartidor).toBe(0);
    expect(s.turno).toBe(1);
  });
});

describe('El turno del Tamalou', () => {
  it('cambiar la carta robada', () => {
    const e = estado(
      [['13p', '5c', '6c', '7c'].map(id), ['1p', '2p', '3p', '4p'].map(id)],
      [id('2c'), id('9d')],
      [id('10t')],
      { igualar: false },
    );
    let s = jugar(e, 0, { tipo: 'robarMazo' });
    expect(tamalou.vistaDe(s, 0).robada).toBe(id('2c'));
    expect(tamalou.vistaDe(s, 1).robada).toBeNull();
    s = jugar(s, 0, { tipo: 'cambiar', puesto: 0 });
    expect(s.pozo.at(-1)).toBe(id('13p'));
    expect(tamalou.vistaDe(s, 0).filas[0]![0]).toEqual({ estado: 'oculta', carta: id('2c') });
    expect(tamalou.vistaDe(s, 1).filas[0]![0]).toEqual({ estado: 'oculta', carta: null });
    expect(s.turno).toBe(1);
  });

  it('coger del pozo deja la carta boca arriba', () => {
    const e = estado(
      [['13p', '5c', '6c', '7c'].map(id), ['1p', '2p', '3p', '4p'].map(id)],
      [id('2c'), id('9d')],
      [id('3d')],
      { igualar: false },
    );
    const s = jugar(e, 0, { tipo: 'cogerPozo', puesto: 2 });
    expect(tamalou.vistaDe(s, 1).filas[0]![2]).toEqual({ estado: 'arriba', carta: id('3d') });
    expect(s.pozo.at(-1)).toBe(id('6c'));
  });

  it('solo se canta una vez por ronda', () => {
    const e = crear({ jugadores: 3 });
    const s = jugar(e, 0, { tipo: 'cantar' });
    expect(s.cantor).toBe(0);
    expect(tamalou.accionesLegales(s, 1)).not.toContainEqual({ tipo: 'cantar' });
  });
});

describe('Los poderes del Tamalou', () => {
  const filas = [['13p', '5c', '6c', '7c'].map(id), ['1p', '2p', '3p', '4p'].map(id)];

  it('mirar con un 7: lo conoce solo él, y todos saben qué puesto miró', () => {
    const e = estado(filas, [id('7d'), id('9d')], [id('10t')], { igualar: false });
    let s = jugar(e, 0, { tipo: 'robarMazo' });
    s = jugar(s, 0, { tipo: 'descartar' });
    expect(s.fase).toBe('poder');
    expect(s.poder).toBe('mirar');
    s = jugar(s, 0, { tipo: 'mirar', puesto: 0 });
    expect(tamalou.vistaDe(s, 0).filas[0]![0]).toEqual({ estado: 'oculta', carta: id('13p') });
    expect(tamalou.vistaDe(s, 1).filas[0]![0]).toEqual({ estado: 'oculta', carta: null });
    expect(s.ultimaAccion).toMatchObject({ asiento: 0, tipo: 'mirar', puesto: 0, carta: null });
  });

  it('espiar con un 9', () => {
    const e = estado(filas, [id('9d'), id('8d')], [id('10t')], { igualar: false });
    let s = jugar(e, 0, { tipo: 'robarMazo' });
    s = jugar(s, 0, { tipo: 'descartar' });
    s = jugar(s, 0, { tipo: 'espiar', jugador: 1, puesto: 3 });
    expect(tamalou.vistaDe(s, 0).filas[1]![3]).toEqual({ estado: 'oculta', carta: id('4p') });
    expect(tamalou.vistaDe(s, 1).filas[1]![3]).toEqual({ estado: 'oculta', carta: null });
  });

  it('cambiar con una J: las cartas cambian de fila y lo que se sabe va con ellas', () => {
    const e = estado(filas, [id('11d'), id('8d')], [id('10t')], { igualar: false });
    // El jugador 1 conoce su segundo puesto (el 2).
    const conocido: EstadoTamalou = {
      ...e,
      filas: [e.filas[0]!, e.filas[1]!.map((p, i) => (i === 1 ? puesto(p!.carta, 1, 2, true) : p))],
    };
    let s = jugar(conocido, 0, { tipo: 'robarMazo' });
    s = jugar(s, 0, { tipo: 'descartar' });
    s = jugar(s, 0, { tipo: 'intercambiar', puesto: 3, jugador: 1, suyo: 1 });
    expect(s.filas[0]![3]!.carta).toBe(id('2p'));
    expect(s.filas[1]![1]!.carta).toBe(id('7c'));
    // El jugador 1 sigue sabiendo dónde está su 2; el 0 no lo ha visto.
    expect(tamalou.vistaDe(s, 1).filas[0]![3]).toEqual({ estado: 'oculta', carta: id('2p') });
    expect(tamalou.vistaDe(s, 0).filas[0]![3]).toEqual({ estado: 'oculta', carta: null });
  });

  it('el pozo no da poder, ni una carta descartada tras cambiarla', () => {
    const e = estado(filas, [id('2d'), id('8d')], [id('9t')], { igualar: false });
    const s = jugar(e, 0, { tipo: 'cogerPozo', puesto: 0 });
    expect(s.fase).toBe('turno');
    expect(s.turno).toBe(1);
    const t = jugar(
      jugar(estado(filas, [id('2d'), id('8d')], [id('5t')], { igualar: false }), 0, {
        tipo: 'robarMazo',
      }),
      0,
      { tipo: 'cambiar', puesto: 3 },
    );
    expect(t.fase).toBe('turno');
  });

  it('la K no tiene poder', () => {
    const e = estado(filas, [id('13d'), id('8d')], [id('9t')], { igualar: false });
    const s = jugar(jugar(e, 0, { tipo: 'robarMazo' }), 0, { tipo: 'descartar' });
    expect(s.fase).toBe('turno');
  });
});

describe('Igualar en el Tamalou', () => {
  it('con acierto la carta sale de la fila y puede seguir igualando', () => {
    const e = estado(
      [['13p', '5c', '6c', '7c'].map(id), ['1p', '5p', '5d', '4p'].map(id)],
      [id('2d'), id('8d'), id('9d')],
      [id('9t')],
    );
    let s = jugar(e, 0, { tipo: 'robarMazo' });
    s = jugar(s, 0, { tipo: 'cambiar', puesto: 1 });
    // Va al pozo el 5 de corazones; iguala primero quien descartó.
    expect(s.fase).toBe('igualar');
    expect(s.pendientes).toEqual([0, 1]);
    s = jugar(s, 0, { tipo: 'pasar' });
    s = jugar(s, 1, { tipo: 'igualar', puesto: 1 });
    expect(s.filas[1]![1]).toBeNull();
    expect(tamalou.vistaDe(s, 0).filas[1]![1]).toEqual({ estado: 'vacio' });
    expect(s.pendientes).toEqual([1]);
    s = jugar(s, 1, { tipo: 'igualar', puesto: 2 });
    expect(s.filas[1]![2]).toBeNull();
    expect(s.pozo.at(-1)).toBe(id('5d'));
  });

  it('con error la carta queda boca arriba y recibe una de castigo que no conoce', () => {
    const e = estado(
      [['13p', '5c', '6c', '7c'].map(id), ['1p', '8p', '3d', '4p'].map(id)],
      [id('2d'), id('8d'), id('9d')],
      [id('9t')],
    );
    let s = jugar(e, 0, { tipo: 'robarMazo' });
    s = jugar(s, 0, { tipo: 'cambiar', puesto: 1 });
    s = jugar(s, 0, { tipo: 'pasar' });
    s = jugar(s, 1, { tipo: 'igualar', puesto: 1 });
    expect(tamalou.vistaDe(s, 0).filas[1]![1]).toEqual({ estado: 'arriba', carta: id('8p') });
    expect(s.filas[1]).toHaveLength(5);
    expect(s.filas[1]![4]!.carta).toBe(id('8d'));
    expect(tamalou.vistaDe(s, 1).filas[1]![4]).toEqual({ estado: 'oculta', carta: null });
    expect(s.fase).toBe('turno');
    expect(s.turno).toBe(1);
  });

  it('sin la opción no hay ronda de igualar', () => {
    const e = estado(
      [['13p', '5c', '6c', '7c'].map(id), ['1p', '5p', '5d', '4p'].map(id)],
      [id('2d'), id('8d')],
      [id('9t')],
      { igualar: false },
    );
    const s = jugar(jugar(e, 0, { tipo: 'robarMazo' }), 0, { tipo: 'cambiar', puesto: 1 });
    expect(s.fase).toBe('turno');
  });
});

describe('Fin de ronda y puntuación del Tamalou', () => {
  it('canta y tiene menos que todos', () => {
    expect(puntuarRondaTamalou([6, 12, 9, 20], 0)).toEqual([0, 12, 9, 20]);
  });

  it('canta y otro tiene menos', () => {
    expect(puntuarRondaTamalou([8, 5, 8, 15], 0)).toEqual([18, 0, 8, 15]);
  });

  it('canta y otro empata con él', () => {
    expect(puntuarRondaTamalou([8, 8, 12], 0)).toEqual([0, 0, 12]);
  });

  it('sin cantar, cada uno su suma', () => {
    expect(puntuarRondaTamalou([8, 5, 8], null)).toEqual([8, 5, 8]);
  });

  it('tras cantar, los demás juegan un turno y se puntúa', () => {
    const e = estado(
      [['1p', '2p', '1c', '2c'].map(id), ['13p', '12p', '11p', '10p'].map(id)],
      [id('13d'), id('12d'), id('11d')],
      [id('9t')],
      { igualar: false },
    );
    let s = jugar(e, 0, { tipo: 'cantar' });
    expect(s.resultadosRondas).toHaveLength(0);
    s = jugar(s, 1, { tipo: 'robarMazo' });
    s = jugar(s, 1, { tipo: 'descartar' });
    expect(s.resultadosRondas).toHaveLength(1);
    const r = s.resultadosRondas[0]!;
    expect(r.cantor).toBe(0);
    expect(r.sumas).toEqual([6, 46]);
    expect(r.puntosRonda).toEqual([0, 46]);
    expect(r.filas[0]).toEqual(['1p', '2p', '1c', '2c'].map(id));
  });

  it('se acaba el mazo: cada uno su suma', () => {
    const e = estado(
      [['1p', '2p', '1c', '2c'].map(id), ['13p', '12p', '11p', '10p'].map(id)],
      [id('13d')],
      [id('9t')],
      { igualar: false },
    );
    const s = jugar(jugar(e, 0, { tipo: 'robarMazo' }), 0, { tipo: 'descartar' });
    expect(s.resultadosRondas[0]!.puntosRonda).toEqual([6, 46]);
  });

  it('la partida tiene tantas rondas como jugadores y gana quien tiene menos', () => {
    let e = crear({ jugadores: 2, igualar: false }, 'partida');
    for (let paso = 0; tamalou.resultado(e) === null && paso < 2000; paso++) {
      const a = e.fase === 'igualar' ? e.pendientes[0]! : e.turno;
      const acciones = tamalou.accionesLegales(e, a);
      e = tamalou.transicion(
        e,
        a,
        acciones.find((x) => x.tipo === 'cantar') ??
          acciones.find((x) => x.tipo === 'descartar' || x.tipo === 'sinPoder') ??
          acciones[0]!,
      );
    }
    expect(e.resultadosRondas).toHaveLength(2);
    const fin = tamalou.resultado(e)!;
    const minimo = Math.min(...e.puntos);
    expect(fin.ganadores).toEqual(e.puntos.flatMap((p, i) => (p === minimo ? [i] : [])));
    expect(tamalou.accionesLegales(e, 0)).toEqual([]);
  });
});

describe('Vista del Tamalou', () => {
  it('el espectador no ve ninguna carta boca abajo', () => {
    const vista = tamalou.vistaDe(crear(), null);
    expect(vista.filas.flat().every((p) => p.estado === 'oculta' && p.carta === null)).toBe(true);
    expect(vista.robada).toBeNull();
  });
});

/** Carta francesa abreviada: `13p` = K de picas (p, c, d, t). */
function id(corto: string): IdCarta {
  const palos: Record<string, string> = {
    p: 'picas',
    c: 'corazones',
    d: 'diamantes',
    t: 'treboles',
  };
  return `${palos[corto.at(-1)!]}-${corto.slice(0, -1)}` as IdCarta;
}
