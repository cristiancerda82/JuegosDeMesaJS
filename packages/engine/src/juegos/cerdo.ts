import { crearAzar, Generador, type EstadoAzar } from '../baraja/azar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';

// Cerdo (Pig), change juego-cerdo: un dado, o dos como opción, y la última ronda del libro.

// ── Tipos ────────────────────────────────────────────────────────────────────

export const METAS_CERDO = [50, 100] as const;

export interface ConfigCerdo {
  readonly jugadores: 2 | 3 | 4 | 5 | 6;
  readonly meta: (typeof METAS_CERDO)[number];
  /** Uno (por defecto) o dos dados. */
  readonly dados?: 1 | 2;
}

export const CONFIG_CERDO_POR_DEFECTO: ConfigCerdo = { jugadores: 2, meta: 100 };

export const dadosCerdo = (c: ConfigCerdo): 1 | 2 => c.dados ?? 1;

export type AccionCerdo = { readonly tipo: 'tirar' } | { readonly tipo: 'plantarse' };

export interface AccionCerdoHecha {
  readonly asiento: Asiento;
  readonly accion: AccionCerdo;
  /** Los dados que salieron (vacío al plantarse). */
  readonly tirada: readonly number[];
  /** Salió un 1: se pierden los puntos del turno. */
  readonly uno: boolean;
  /** Con dos dados, dos unos: el marcador queda en 0. */
  readonly dosUnos: boolean;
  /** Los puntos del turno que perdió con el 1. */
  readonly perdidos: number;
  /** Lo que apuntó al plantarse. */
  readonly apunta: number;
}

export interface EstadoCerdo {
  readonly config: ConfigCerdo;
  readonly azar: EstadoAzar;
  readonly turno: Asiento;
  readonly puntosTurno: number;
  /** Si el turno ya ha tirado: solo entonces se puede plantar. */
  readonly tirado: boolean;
  /** La última tirada del turno; vacía antes de tirar. */
  readonly dados: readonly number[];
  readonly marcador: readonly number[];
  /** Los asientos en el orden en que llegaron a la meta. */
  readonly llegada: readonly Asiento[];
  readonly terminada: boolean;
  readonly ultimaAccion: AccionCerdoHecha | null;
}

/** No hay nada oculto salvo el azar, que decide los dados que van a salir. */
export interface VistaCerdo extends Omit<EstadoCerdo, 'azar' | 'turno'> {
  readonly asiento: Asiento | null;
  /** `null` cuando la partida ha terminado. */
  readonly turno: Asiento | null;
}

// ── Reglas ───────────────────────────────────────────────────────────────────

/** Alguien ha llegado a la meta: los que faltan en la ronda juegan su turno (design, decisión 3). */
export const ultimaRondaCerdo = (e: Pick<EstadoCerdo, 'llegada'>) => e.llegada.length > 0;

/** El que va primero: el de más puntos y, si empatan, el que llegó antes a la meta. */
export function primeroCerdo(e: Pick<EstadoCerdo, 'marcador' | 'llegada'>): Asiento {
  const max = Math.max(...e.marcador);
  const empatados = e.marcador.flatMap((m, a) => (m === max ? [a] : []));
  const llegaron = e.llegada.filter((a) => empatados.includes(a));
  return llegaron[0] ?? empatados[0]!;
}

/** Termina el turno: le toca al siguiente o, si acaba la última ronda, termina la partida. */
function finTurno(e: EstadoCerdo): EstadoCerdo {
  const ultimo = e.turno === e.config.jugadores - 1;
  if (ultimaRondaCerdo(e) && ultimo) return { ...e, terminada: true };
  return {
    ...e,
    turno: (e.turno + 1) % e.config.jugadores,
    puntosTurno: 0,
    tirado: false,
    dados: [],
  };
}

export const cerdo: Juego<ConfigCerdo, EstadoCerdo, AccionCerdo, VistaCerdo> = {
  id: 'cerdo',

  crear(config, semilla) {
    if (![2, 3, 4, 5, 6].includes(config.jugadores)) {
      return error('El Cerdo es de 2 a 6 jugadores');
    }
    if (!(METAS_CERDO as readonly number[]).includes(config.meta)) {
      return error('La partida es a 50 o a 100');
    }
    if (![1, 2].includes(dadosCerdo(config))) return error('Se juega con uno o dos dados');
    return ok({
      config,
      azar: crearAzar(semilla),
      turno: 0,
      puntosTurno: 0,
      tirado: false,
      dados: [],
      marcador: new Array<number>(config.jugadores).fill(0),
      llegada: [],
      terminada: false,
      ultimaAccion: null,
    });
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (e.terminada || asiento !== e.turno) return [];
    return e.tirado ? [{ tipo: 'tirar' }, { tipo: 'plantarse' }] : [{ tipo: 'tirar' }];
  },

  transicion(e, asiento, accion) {
    if (accion.tipo === 'plantarse') {
      const apunta = e.puntosTurno;
      const marcador = e.marcador.map((m, a) => (a === asiento ? m + apunta : m));
      const llega = marcador[asiento]! >= e.config.meta && !e.llegada.includes(asiento);
      const ultimaAccion: AccionCerdoHecha = {
        asiento,
        accion,
        tirada: [],
        uno: false,
        dosUnos: false,
        perdidos: 0,
        apunta,
      };
      return finTurno({
        ...e,
        marcador,
        llegada: llega ? [...e.llegada, asiento] : e.llegada,
        ultimaAccion,
      });
    }
    const g = new Generador(e.azar);
    const tirada = Array.from({ length: dadosCerdo(e.config) }, () => g.enteroHasta(6) + 1);
    const unos = tirada.filter((d) => d === 1).length;
    const hecha = { asiento, accion, tirada, uno: false, dosUnos: false, perdidos: 0, apunta: 0 };
    const tirado: EstadoCerdo = { ...e, azar: g.estado(), dados: tirada };
    if (unos === 0) {
      return {
        ...tirado,
        tirado: true,
        puntosTurno: e.puntosTurno + tirada.reduce((s, d) => s + d, 0),
        ultimaAccion: hecha,
      };
    }
    // Un 1 pierde el turno; dos unos, también el marcador (design, decisión 4).
    const dosUnos = unos === 2;
    const marcador = e.marcador.map((m, a) => (a === asiento && dosUnos ? 0 : m));
    return finTurno({
      ...tirado,
      marcador,
      ultimaAccion: { ...hecha, uno: true, dosUnos, perdidos: e.puntosTurno },
    });
  },

  vistaDe(e, asiento) {
    const { azar: _azar, turno, ...resto } = e;
    return { ...resto, asiento, turno: e.terminada ? null : turno };
  },

  resultado(e): Fin | null {
    if (!e.terminada) return null;
    return { ganadores: [primeroCerdo(e)], empate: false, puntos: [...e.marcador] };
  },

  finAnticipado: (e) => anticipado(cerdo.resultado(e), e.marcador, 'mas', e.config.jugadores),
};
