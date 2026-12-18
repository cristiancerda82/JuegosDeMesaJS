import { crearAzar, type EstadoAzar } from '@juegos/engine';
import { describe, expect, it } from 'vitest';
import { juegoDeApp } from '../src/catalogos';
import { Sala } from '../src/sala';
import {
  agentePlano,
  configDe,
  plano,
  VARIANTES_PLANAS,
  type ConfigPlano,
  type EstadoPlano,
} from '../src/realchess3d/plano';
import type { AccionPlana } from '../src/realchess3d/motor-plano.js';

// ── Utilidades ───────────────────────────────────────────────────────────────

function crear(config: ConfigPlano, semilla = 'semilla'): EstadoPlano {
  const r = plano.crear(config, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/** Los asientos con acciones legales (en el tablero plano, uno solo a la vez). */
function quienesActuan(e: EstadoPlano): number[] {
  return [...Array(plano.asientos(e)).keys()].filter((a) => plano.accionesLegales(e, a).length > 0);
}

/** Juega con la CPU en todos los asientos, como la sala, hasta el final o hasta `limite` acciones. */
function jugarConIAs(config: ConfigPlano, semilla: string, limite = 400) {
  let e = crear(config, semilla);
  const azares: EstadoAzar[] = [...Array(plano.asientos(e)).keys()].map((a) =>
    crearAzar(`${semilla}/ia${a}`),
  );
  const jugadas: { asiento: number; accion: AccionPlana }[] = [];
  while (plano.resultado(e) === null && jugadas.length < limite) {
    const actuan = quienesActuan(e);
    expect(actuan).toHaveLength(1);
    const a = actuan[0]!;
    const d = agentePlano.decidir(plano.vistaDe(e, a), plano.accionesLegales(e, a), azares[a]!);
    azares[a] = d.azar;
    jugadas.push({ asiento: a, accion: d.accion });
    e = plano.transicion(e, a, d.accion);
  }
  return { jugadas, estado: e };
}

const huella = (e: EstadoPlano) => JSON.stringify(plano.vistaDe(e, 0));

// ── Configuración ────────────────────────────────────────────────────────────

describe('Tablero plano: configuración', () => {
  it('tiene todas las variantes del registro menos Kung Fu, que va en tiempo real', () => {
    expect(VARIANTES_PLANAS.length).toBeGreaterThan(80);
    expect(VARIANTES_PLANAS).toContain('AJEDREZ_CLASICO');
    expect(VARIANTES_PLANAS).toContain('AJEDREZ_5_JUGADORES');
    expect(VARIANTES_PLANAS).not.toContain('AJEDREZ_KUNG_FU');
  });

  it('sin variante juega el ajedrez clásico', () => {
    expect(configDe({})).toEqual({ variante: 'AJEDREZ_CLASICO', faltante: null });
  });

  it('rechaza una variante que no existe o que no tiene red', () => {
    expect(plano.crear({ variante: 'DAMAS' }, 's').ok).toBe(false);
    expect(plano.crear({ variante: 'AJEDREZ_KUNG_FU' }, 's').ok).toBe(false);
  });

  it('el handicap solo vale en Ajedrez con Handicap, y entre los cuatro de su menú', () => {
    expect(configDe({ variante: 'AJEDREZ_CON_HANDICAP' })?.faltante).toBe('PEON');
    expect(configDe({ variante: 'AJEDREZ_CON_HANDICAP', faltante: 'DAMA' })?.faltante).toBe('DAMA');
    expect(configDe({ variante: 'AJEDREZ_CON_HANDICAP', faltante: 'REY' })).toBeNull();
    expect(configDe({ variante: 'AJEDREZ_CLASICO', faltante: 'DAMA' })).toBeNull();
    // Negras sin su dama: una pieza menos; sin peones: ocho menos.
    expect(
      crear({ variante: 'AJEDREZ_CON_HANDICAP', faltante: 'DAMA' }).partida.piezas,
    ).toHaveLength(31);
    expect(
      crear({ variante: 'AJEDREZ_CON_HANDICAP', faltante: 'PEON' }).partida.piezas,
    ).toHaveLength(24);
  });

  it('un asiento por bando, en el orden de la variante', () => {
    expect(plano.asientos(crear({ variante: 'AJEDREZ_CLASICO' }))).toBe(2);
    expect(plano.asientos(crear({ variante: 'AJEDREZ_TRES_JUGADORES_PLANO' }))).toBe(3);
    expect(plano.asientos(crear({ variante: 'CHATURAJI' }))).toBe(4);
    expect(plano.asientos(crear({ variante: 'AJEDREZ_5_JUGADORES' }))).toBe(5);
  });

  it('la misma semilla sortea lo mismo, y otra semilla otra cosa', () => {
    const v = { variante: 'AJEDREZ_MEZCLADO' };
    expect(huella(crear(v, 'a'))).toBe(huella(crear(v, 'a')));
    const distintas = new Set(['a', 'b', 'c', 'd'].map((s) => huella(crear(v, s))));
    expect(distintas.size).toBeGreaterThan(1);
  });
});

// ── Turnos, vista y resultado ────────────────────────────────────────────────

describe('Tablero plano: turnos y vista', () => {
  it('solo actúa el asiento del bando en turno', () => {
    const e = crear({ variante: 'AJEDREZ_CLASICO' });
    expect(quienesActuan(e)).toEqual([0]);
    expect(plano.accionesLegales(e, 0)).toContainEqual({
      tipo: 'mover',
      desde: { columna: 4, fila: 1 },
      hasta: { columna: 4, fila: 3 },
    });
  });

  it('la vista no lleva la definición del tablero por JSON, pero la CPU la tiene', () => {
    const e = crear({ variante: 'XIANGQI' });
    const vista = plano.vistaDe(e, 0);
    const porJSON = JSON.parse(JSON.stringify(vista));
    expect(porJSON.variante).toBe('XIANGQI');
    expect(porJSON.partida.variante).toBeUndefined();
    expect(porJSON.partida.piezas).toHaveLength(e.partida.piezas.length);
    expect(vista.partida.variante.ancho).toBe(9);
  });

  it('una partida de CPU contra CPU se repite igual con la misma semilla', () => {
    const una = jugarConIAs({ variante: 'CHATURAJI' }, 'x', 60);
    const otra = jugarConIAs({ variante: 'CHATURAJI' }, 'x', 60);
    expect(otra.jugadas).toEqual(una.jugadas);
    expect(huella(otra.estado)).toBe(huella(una.estado));
  });

  it.each([
    'AJEDREZ_CLASICO',
    'MINI_AJEDREZ_SILVERMAN_4X4',
    'SHOGI',
    'SITTUYIN',
    'BANQI',
    'BLANCAS_SIN_PIEZAS',
    'CHATURAJI',
    'AJEDREZ_DE_LOS_DADOS',
    'AJEDREZ_4_JUGADORES_EQUIPOS',
    'HNEFATAFL',
  ])('%s: la CPU juega en todos los asientos sin trabarse', (variante) => {
    const { jugadas, estado } = jugarConIAs({ variante }, 'p', 150);
    expect(jugadas.length).toBeGreaterThan(0);
    if (plano.resultado(estado) === null) expect(jugadas).toHaveLength(150);
  });

  it('en el ajedrez por equipos ganan los dos compañeros', () => {
    const e = crear({ variante: 'AJEDREZ_4_JUGADORES_EQUIPOS' });
    const bandos = e.partida.variante.bandos;
    const acabada = { ...e, partida: { ...e.partida, acabada: true, ganador: 'ROJO' } };
    const fin = plano.resultado(acabada);
    expect(fin?.ganadores.map((a) => bandos[a]).sort()).toEqual(['AMARILLO', 'ROJO']);
  });

  it('tablas: sin ganadores y con empate', () => {
    const e = crear({ variante: 'AJEDREZ_CLASICO' });
    expect(
      plano.resultado({ ...e, partida: { ...e.partida, acabada: true, ganador: null } }),
    ).toEqual({
      ganadores: [],
      empate: true,
    });
  });
});

// ── En una sala ──────────────────────────────────────────────────────────────

describe('Tablero plano: en una sala de RealChess3d', () => {
  it('está en el catálogo de RealChess3d', () => {
    expect(juegoDeApp('realchess3d', 'plano')).not.toBeNull();
    expect(juegoDeApp('juegos-de-mesa', 'plano')).toBeNull();
  });

  it('la sala abierta dice qué variante se juega', () => {
    const r = Sala.crear(
      {
        codigo: 'PLANO',
        app: 'realchess3d',
        juego: 'plano',
        config: { variante: 'SHOGI' },
        nivel: 'normal',
        nombre: 'Ana',
        conexion: 1,
      },
      { enviar: () => {}, testigo: () => 't', semilla: () => 's' },
    );
    if (!r.ok) throw new Error(r.codigo);
    expect(r.valor.asientos).toBe(2);
    expect(r.valor.abierta(0)?.config).toEqual({ variante: 'SHOGI' });
  });
});
