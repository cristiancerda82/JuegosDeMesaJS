import { crearAzar, NIVELES_IA, type EstadoAzar } from '@juegos/engine';
import { describe, expect, it } from 'vitest';
import {
  agenteCubo,
  CUBO_EN_RED,
  cubo,
  type AccionCubo,
  type ConfigCubo,
  type EstadoCubo,
} from '../src/realchess3d/cubo';
import {
  bandosDe,
  colocacionDe,
  coronar,
  crearPartida,
  jugar,
  opcionesDePartida,
  piezaEn,
  type Partida,
} from '../src/realchess3d/motor.js';

// ── Utilidades ───────────────────────────────────────────────────────────────

function crear(config: ConfigCubo = {}): EstadoCubo {
  const r = cubo.crear(config, 'semilla');
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/** El asiento con acciones legales (en el Cubo, uno solo a la vez). */
function quienActua(e: EstadoCubo): number {
  return [...Array(cubo.asientos(e)).keys()].find((a) => cubo.accionesLegales(e, a).length > 0)!;
}

/**
 * Juega con la CPU en todos los asientos, con el azar de la semilla como lo hace la sala, hasta
 * el final, hasta `parar` o hasta `limite` acciones. Devuelve las acciones y el estado al que llega.
 */
function jugarConIAs(
  config: ConfigCubo,
  semilla: string,
  { limite = 2000, parar = (_: EstadoCubo): boolean => false } = {},
) {
  let e = crear(config);
  const azares: EstadoAzar[] = [0, 1, 2, 3].map((a) => crearAzar(`${semilla}/ia${a}`));
  const jugadas: { asiento: number; accion: AccionCubo }[] = [];
  while (cubo.resultado(e) === null && jugadas.length < limite && !parar(e)) {
    const a = quienActua(e);
    const d = agenteCubo.decidir(cubo.vistaDe(e, a), cubo.accionesLegales(e, a), azares[a]!);
    azares[a] = d.azar;
    jugadas.push({ asiento: a, accion: d.accion });
    e = cubo.transicion(e, a, d.accion);
  }
  return { jugadas, estado: e };
}

/** Lo que cuenta de una posición: las piezas, el turno y cómo está la partida. */
const posicion = (p: Partida) =>
  JSON.stringify({
    piezas: [...p.piezas].map((x) => JSON.stringify(x)).sort(),
    turno: p.turno,
    acabada: p.acabada,
    coronando: p.coronando,
    retirados: p.retirados,
    relevos: p.relevos,
    equipoGanador: p.equipoGanador,
  });

/** Una partida de último rey en la que la CPU corona (comprobado con esta semilla). */
const CON_CORONACION = { final: 'ULTIMO_REY', sucesion: 'REY_PUESTO' } as const;
const SEMILLA_CORONACION = 's0';

// ── Configuración y asientos ─────────────────────────────────────────────────

describe('Cubo: configuración y asientos', () => {
  it('sin opciones usa las reglas de siempre del menú local', () => {
    expect(crear().reglas).toEqual({
      reparto: 'TODOS',
      final: 'PRIMER_REY',
      caida: 'REY_MUERTO',
      sucesion: 'ELIMINACION_TOTAL',
    });
  });

  it.each([
    ['TODOS', ['HUESO', 'CAFE', 'BLANCO', 'NEGRO']],
    ['DOS_CONTRA_DOS', ['HUESO', 'CAFE', 'BLANCO', 'NEGRO']],
    ['TRES_JUGADORES', ['HUESO', 'CAFE', 'NEGRO']],
  ])('el reparto %s da sus asientos en el orden de la rueda', (reparto, bandos) => {
    const e = crear({ reparto });
    expect(cubo.asientos(e)).toBe(bandos.length);
    expect(bandosDe(reparto)).toEqual(bandos);
  });

  it('en dos contra dos, Hueso y Blanco van contra Café y Negro', () => {
    const { equipos } = crear({ reparto: 'DOS_CONTRA_DOS' }).partida;
    expect(equipos.HUESO).toBe(equipos.BLANCO);
    expect(equipos.CAFE).toBe(equipos.NEGRO);
    expect(equipos.HUESO).not.toBe(equipos.CAFE);
  });

  it.each([{ reparto: 'CINCO' }, { final: 'NUNCA' }, { caida: 'TROPIEZO' }, { sucesion: 3 }])(
    'rechaza una opción que no existe: %j',
    (config) => {
      expect(cubo.crear(config as ConfigCubo, 'semilla').ok).toBe(false);
    },
  );
});

// ── Acciones ─────────────────────────────────────────────────────────────────

describe('Cubo: acciones legales y transición', () => {
  it('fuera de turno no hay acciones; Hueso empieza con sus jugadas', () => {
    const e = crear();
    expect(cubo.accionesLegales(e, 0).length).toBeGreaterThan(0);
    for (const a of [1, 2, 3]) expect(cubo.accionesLegales(e, a)).toEqual([]);
    expect(cubo.accionesLegales(e, 0).every((x) => x.tipo === 'mover')).toBe(true);
  });

  it('una jugada legal cambia el turno igual que jugar() del motor', () => {
    const e = crear();
    const accion = cubo.accionesLegales(e, 0)[0]!;
    if (accion.tipo !== 'mover') throw new Error('se esperaba mover');
    const directa = jugar(e.partida, piezaEn(e.partida, accion.desde)!, accion.hasta).partida;
    const despues = cubo.transicion(e, 0, accion);
    expect(despues.partida.turno).toBe('CAFE');
    expect(posicion(despues.partida)).toBe(posicion(directa));
    expect(despues.n).toBe(1);
    expect(despues.ultima).toEqual(accion);
    expect(cubo.accionesLegales(despues, 0)).toEqual([]);
    expect(cubo.accionesLegales(despues, 1).length).toBeGreaterThan(0);
  });

  it('transicion no modifica el estado anterior', () => {
    const e = crear();
    const antes = posicion(e.partida);
    cubo.transicion(e, 0, cubo.accionesLegales(e, 0)[0]!);
    expect(posicion(e.partida)).toBe(antes);
    expect(e.n).toBe(0);
  });

  it('mientras alguien corona solo hay coronaciones, y solo para su asiento', () => {
    const { estado } = jugarConIAs(CON_CORONACION, SEMILLA_CORONACION, {
      parar: (e) => e.partida.coronando !== null,
    });
    expect(estado.partida.coronando).not.toBeNull();
    const asiento = bandosDe('TODOS').indexOf(estado.partida.turno);
    expect(cubo.accionesLegales(estado, asiento)).toEqual(
      ['REINA', 'TORRE', 'ALFIL', 'CABALLO', 'PEON'].map((pieza) => ({ tipo: 'coronar', pieza })),
    );
    for (const otro of [0, 1, 2, 3].filter((a) => a !== asiento)) {
      expect(cubo.accionesLegales(estado, otro)).toEqual([]);
    }
    const coronado = cubo.transicion(estado, asiento, { tipo: 'coronar', pieza: 'CABALLO' });
    expect(coronado.partida.coronando).toBeNull();
    expect(coronado.partida.turno).not.toBe(estado.partida.turno);
  });
});

// ── Vista y resultado ────────────────────────────────────────────────────────

describe('Cubo: vista y resultado', () => {
  it('todos los asientos y los espectadores ven lo mismo', () => {
    const e = cubo.transicion(crear(), 0, cubo.accionesLegales(crear(), 0)[0]!);
    const vista = cubo.vistaDe(e, 0);
    for (const a of [1, 2, 3, null]) expect(cubo.vistaDe(e, a)).toEqual(vista);
    expect(Object.keys(vista).sort()).toEqual(['n', 'partida', 'ultima']);
  });

  it('la vista sobrevive a JSON.parse(JSON.stringify(...))', () => {
    const { estado } = jugarConIAs({ reparto: 'DOS_CONTRA_DOS' }, 'vista', { limite: 12 });
    const vista = cubo.vistaDe(estado, 0);
    const copia = JSON.parse(JSON.stringify(vista));
    expect(copia).toEqual(vista);
    expect(copia.n).toBe(12);
    expect(copia.ultima).toEqual(estado.ultima);
    expect(copia.partida.piezas.length).toBe(estado.partida.piezas.length);
  });

  it('en dos contra dos, el equipo ganador da dos asientos ganadores', () => {
    const { estado } = jugarConIAs({ reparto: 'DOS_CONTRA_DOS' }, 'equipos');
    const fin = cubo.resultado(estado);
    expect(fin).not.toBeNull();
    expect(fin!.empate).toBe(false);
    expect(fin!.ganadores.length).toBe(2);
    // Hueso y Blanco (0 y 2) o Café y Negro (1 y 3).
    expect([
      [0, 2],
      [1, 3],
    ]).toContainEqual(fin!.ganadores);
  });

  it('en todos contra todos gana un solo asiento', () => {
    const { estado } = jugarConIAs({}, 'todos');
    const fin = cubo.resultado(estado)!;
    expect(fin.ganadores).toHaveLength(1);
    expect(bandosDe('TODOS')[fin.ganadores[0]!]).toBe(estado.partida.ganador);
  });

  it('acabada sin equipo ganador es un empate', () => {
    const e = crear();
    const sinGanador = { ...e, partida: { ...e.partida, acabada: true, equipoGanador: null } };
    expect(cubo.resultado(sinGanador)).toEqual({ ganadores: [], empate: true });
    expect(cubo.resultado(e)).toBeNull();
  });
});

// ── IA ───────────────────────────────────────────────────────────────────────

describe('Cubo: la IA es la CPU de RealChess3d', () => {
  it('los tres niveles apuntan al mismo agente', () => {
    for (const nivel of NIVELES_IA) expect(CUBO_EN_RED.ias[nivel]).toBe(agenteCubo);
    expect(CUBO_EN_RED.retrasoIA).toBeNull();
  });

  it('dos partidas de 4 IAs con la misma semilla terminan con las mismas jugadas', () => {
    const a = jugarConIAs({ reparto: 'DOS_CONTRA_DOS' }, 'repetible');
    const b = jugarConIAs({ reparto: 'DOS_CONTRA_DOS' }, 'repetible');
    expect(cubo.resultado(a.estado)).not.toBeNull();
    expect(b.jugadas).toEqual(a.jugadas);
  });

  it('cada decisión es una acción legal', () => {
    const { jugadas } = jugarConIAs({ reparto: 'TRES_JUGADORES' }, 'legales', { limite: 40 });
    let e = crear({ reparto: 'TRES_JUGADORES' });
    for (const { asiento, accion } of jugadas) {
      expect(cubo.accionesLegales(e, asiento)).toContainEqual(accion);
      e = cubo.transicion(e, asiento, accion);
    }
  });
});

// ── Reglas ───────────────────────────────────────────────────────────────────

describe('Cubo: las mismas reglas que en RealChess3d', () => {
  it('una partida entera en el adaptador acaba igual que con el motor directamente', () => {
    const { jugadas, estado } = jugarConIAs(CON_CORONACION, SEMILLA_CORONACION);
    expect(cubo.resultado(estado)).not.toBeNull();
    expect(jugadas.some((j) => j.accion.tipo === 'coronar')).toBe(true);

    const reglas = { reparto: 'TODOS', ...CON_CORONACION, caida: 'REY_MUERTO' } as const;
    let partida = crearPartida(colocacionDe(reglas), opcionesDePartida(reglas));
    for (const { accion } of jugadas) {
      partida =
        accion.tipo === 'coronar'
          ? coronar(partida, accion.pieza).partida
          : jugar(partida, piezaEn(partida, accion.desde)!, accion.hasta).partida;
    }
    expect(partida.acabada).toBe(true);
    expect(posicion(estado.partida)).toBe(posicion(partida));
  });
});
