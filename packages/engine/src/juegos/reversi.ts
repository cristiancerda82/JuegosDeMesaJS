import { crearAzar, Generador, type EstadoAzar } from '../baraja/azar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { error, ok } from '../resultado';

// ── Tipos ────────────────────────────────────────────────────────────────────

export const LADO_REVERSI = 8;

export interface ConfigReversi {
  /** Quién lleva las negras, que empiezan. */
  readonly negras: Asiento | 'azar';
}

export const CONFIG_REVERSI_POR_DEFECTO: ConfigReversi = { negras: 0 };

/** Dueño de cada casilla (por asiento), indexada `fila * 8 + columna` con la fila 0 abajo. */
export type TableroReversi = readonly (Asiento | null)[];

export type AccionReversi =
  { readonly tipo: 'poner'; readonly casilla: number } | { readonly tipo: 'pasar' };

export interface JugadaReversi {
  readonly asiento: Asiento;
  readonly accion: AccionReversi;
  /** Las fichas que volteó. */
  readonly volteadas: readonly number[];
}

export interface EstadoReversi {
  readonly config: ConfigReversi;
  readonly azar: EstadoAzar;
  readonly tablero: TableroReversi;
  /** El asiento que lleva las negras. */
  readonly negras: Asiento;
  readonly turno: Asiento;
  readonly ultima: JugadaReversi | null;
}

export interface VistaReversi extends Omit<EstadoReversi, 'azar' | 'turno'> {
  readonly asiento: Asiento | null;
  /** `null` cuando la partida ha terminado. */
  readonly turno: Asiento | null;
  /** Fichas de cada asiento. */
  readonly fichas: readonly number[];
}

// ── Tablero ──────────────────────────────────────────────────────────────────

export const casillaReversi = (fila: number, columna: number) => fila * LADO_REVERSI + columna;

const DIRECCIONES = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
] as const;

/** El tablero inicial con las negras de `negras`: las blancas en d4 y e5, las negras en d5 y e4. */
export function tableroInicialReversi(negras: Asiento): TableroReversi {
  const t = new Array<Asiento | null>(LADO_REVERSI * LADO_REVERSI).fill(null);
  const blancas = 1 - negras;
  t[casillaReversi(3, 3)] = blancas;
  t[casillaReversi(4, 4)] = blancas;
  t[casillaReversi(4, 3)] = negras;
  t[casillaReversi(3, 4)] = negras;
  return t;
}

/** Las fichas del rival que encierra poner en `casilla`; vacía si no es jugable. */
export function volteadasReversi(
  tablero: TableroReversi,
  casilla: number,
  asiento: Asiento,
): number[] {
  if (tablero[casilla] !== null) return [];
  const fila = Math.floor(casilla / LADO_REVERSI);
  const columna = casilla % LADO_REVERSI;
  const resultado: number[] = [];
  for (const [df, dc] of DIRECCIONES) {
    const tramo: number[] = [];
    let f = fila + df;
    let c = columna + dc;
    while (f >= 0 && f < LADO_REVERSI && c >= 0 && c < LADO_REVERSI) {
      const d = tablero[casillaReversi(f, c)];
      if (d === null || d === undefined) break;
      if (d === asiento) {
        resultado.push(...tramo);
        break;
      }
      tramo.push(casillaReversi(f, c));
      f += df;
      c += dc;
    }
  }
  return resultado;
}

/** Las casillas donde puede poner `asiento`. */
export function jugablesReversi(tablero: TableroReversi, asiento: Asiento): number[] {
  const jugables: number[] = [];
  for (let i = 0; i < tablero.length; i++) {
    if (volteadasReversi(tablero, i, asiento).length > 0) jugables.push(i);
  }
  return jugables;
}

export const fichasReversi = (tablero: TableroReversi): number[] => [
  tablero.filter((d) => d === 0).length,
  tablero.filter((d) => d === 1).length,
];

const terminada = (t: TableroReversi) =>
  jugablesReversi(t, 0).length === 0 && jugablesReversi(t, 1).length === 0;

// ── Reglas ───────────────────────────────────────────────────────────────────

export const reversi: Juego<ConfigReversi, EstadoReversi, AccionReversi, VistaReversi> = {
  id: 'reversi',

  crear(config, semilla) {
    if (config.negras !== 0 && config.negras !== 1 && config.negras !== 'azar') {
      return error('Las negras las lleva el asiento 0, el 1 o uno al azar');
    }
    const g = new Generador(crearAzar(semilla));
    const negras = config.negras === 'azar' ? g.enteroHasta(2) : config.negras;
    return ok({
      config,
      azar: g.estado(),
      tablero: tableroInicialReversi(negras),
      negras,
      turno: negras,
      ultima: null,
    });
  },

  asientos: () => 2,

  accionesLegales(e, asiento) {
    if (asiento !== e.turno || terminada(e.tablero)) return [];
    const jugables = jugablesReversi(e.tablero, asiento);
    if (jugables.length === 0) return [{ tipo: 'pasar' }];
    return jugables.map((casilla) => ({ tipo: 'poner', casilla }));
  },

  transicion(e, asiento, accion) {
    if (accion.tipo === 'pasar') {
      return { ...e, turno: 1 - asiento, ultima: { asiento, accion, volteadas: [] } };
    }
    const volteadas = volteadasReversi(e.tablero, accion.casilla, asiento);
    const tablero = [...e.tablero];
    tablero[accion.casilla] = asiento;
    for (const i of volteadas) tablero[i] = asiento;
    return { ...e, tablero, turno: 1 - asiento, ultima: { asiento, accion, volteadas } };
  },

  vistaDe(e, asiento) {
    const { azar: _azar, turno, ...resto } = e;
    return {
      ...resto,
      asiento,
      turno: terminada(e.tablero) ? null : turno,
      fichas: fichasReversi(e.tablero),
    };
  },

  resultado(e): Fin | null {
    if (!terminada(e.tablero)) return null;
    const puntos = fichasReversi(e.tablero);
    if (puntos[0] === puntos[1]) return { ganadores: [], empate: true, puntos };
    return { ganadores: [puntos[0]! > puntos[1]! ? 0 : 1], empate: false, puntos };
  },
};
