import { crearAzar, Generador, type EstadoAzar } from '../baraja/azar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';

// ── Tipos ────────────────────────────────────────────────────────────────────

export const COLUMNAS_CUATRO = 7;
export const FILAS_CUATRO = 6;
export const RONDAS_CUATRO = [1, 3, 5] as const;

export interface ConfigCuatroEnRaya {
  /** Rondas ganadas que hacen falta para ganar la partida. */
  readonly rondasParaGanar: (typeof RONDAS_CUATRO)[number];
  /** Quién empieza la primera ronda; en las siguientes se alterna. */
  readonly empieza: Asiento | 'azar';
}

export const CONFIG_CUATRO_EN_RAYA_POR_DEFECTO: ConfigCuatroEnRaya = {
  rondasParaGanar: 1,
  empieza: 0,
};

/** Dueño de cada casilla, indexada `fila * 7 + columna` con la fila 0 abajo. */
export type TableroCuatro = readonly (Asiento | null)[];

export interface AccionCuatroEnRaya {
  readonly tipo: 'soltar';
  readonly columna: number;
}

export interface ResultadoRondaCuatro {
  /** El tablero tal como acabó la ronda. */
  readonly tablero: TableroCuatro;
  /** `null` si la ronda acabó en tablas. */
  readonly ganador: Asiento | null;
  /** Las casillas de la línea ganadora; vacía en tablas. */
  readonly linea: readonly number[];
  readonly ultima: number;
  /** Marcador de rondas ganadas después de esta ronda. */
  readonly marcadorTras: readonly number[];
}

export interface EstadoCuatroEnRaya {
  readonly config: ConfigCuatroEnRaya;
  readonly azar: EstadoAzar;
  readonly tablero: TableroCuatro;
  readonly turno: Asiento;
  /** Quién empezó la ronda en curso. */
  readonly empezo: Asiento;
  /** Casilla de la última ficha de la ronda en curso. */
  readonly ultima: number | null;
  readonly marcador: readonly number[];
  readonly rondas: readonly ResultadoRondaCuatro[];
}

/** No hay nada oculto: todos ven lo mismo. */
export interface VistaCuatroEnRaya extends Omit<EstadoCuatroEnRaya, 'azar' | 'turno'> {
  readonly asiento: Asiento | null;
  /** `null` cuando la partida ha terminado. */
  readonly turno: Asiento | null;
  /** Ganador de la partida, si ha terminado. */
  readonly ganador: Asiento | null;
}

// ── Tablero ──────────────────────────────────────────────────────────────────

export const casillaCuatro = (fila: number, columna: number) => fila * COLUMNAS_CUATRO + columna;

export const tableroVacioCuatro = (): TableroCuatro =>
  new Array<Asiento | null>(COLUMNAS_CUATRO * FILAS_CUATRO).fill(null);

/** Fila libre más baja de la columna, o `null` si está llena. */
export function filaLibre(tablero: TableroCuatro, columna: number): number | null {
  for (let fila = 0; fila < FILAS_CUATRO; fila++) {
    if (tablero[casillaCuatro(fila, columna)] === null) return fila;
  }
  return null;
}

/** Columnas con hueco, de izquierda a derecha. */
export function columnasLibres(tablero: TableroCuatro): number[] {
  const libres: number[] = [];
  for (let c = 0; c < COLUMNAS_CUATRO; c++) {
    if (tablero[casillaCuatro(FILAS_CUATRO - 1, c)] === null) libres.push(c);
  }
  return libres;
}

/** Las cuatro direcciones de una línea: horizontal, vertical y las dos diagonales. */
const DIRECCIONES = [
  [0, 1],
  [1, 0],
  [1, 1],
  [1, -1],
] as const;

/**
 * Todas las ventanas de 4 casillas en línea del tablero (69 en el de 7 × 6). Las usan el
 * motor, para buscar la línea ganadora, y la IA, para valorar las posiciones.
 */
export const VENTANAS_CUATRO: readonly (readonly number[])[] = (() => {
  const ventanas: number[][] = [];
  for (let f = 0; f < FILAS_CUATRO; f++) {
    for (let c = 0; c < COLUMNAS_CUATRO; c++) {
      for (const [df, dc] of DIRECCIONES) {
        const ff = f + 3 * df;
        const cc = c + 3 * dc;
        if (ff < 0 || ff >= FILAS_CUATRO || cc < 0 || cc >= COLUMNAS_CUATRO) continue;
        ventanas.push([0, 1, 2, 3].map((k) => casillaCuatro(f + k * df, c + k * dc)));
      }
    }
  }
  return ventanas;
})();

/** Ventanas que pasan por cada casilla. */
const VENTANAS_DE_CASILLA: readonly (readonly (readonly number[])[])[] = Array.from(
  { length: COLUMNAS_CUATRO * FILAS_CUATRO },
  (_, i) => VENTANAS_CUATRO.filter((v) => v.includes(i)),
);

/**
 * La línea de cuatro (o más) que forma la ficha recién puesta en `casilla`, con todas sus
 * casillas; vacía si no forma ninguna.
 */
export function lineaDesde(tablero: TableroCuatro, casilla: number): number[] {
  const duenio = tablero[casilla];
  if (duenio === null || duenio === undefined) return [];
  const linea = new Set<number>();
  for (const v of VENTANAS_DE_CASILLA[casilla]!) {
    if (v.every((i) => tablero[i] === duenio)) v.forEach((i) => linea.add(i));
  }
  return [...linea].sort((a, b) => a - b);
}

/** Pone la ficha de `asiento` en la columna; devuelve el tablero nuevo y la casilla. */
export function soltarFicha(
  tablero: TableroCuatro,
  columna: number,
  asiento: Asiento,
): { tablero: TableroCuatro; casilla: number } {
  const fila = filaLibre(tablero, columna);
  if (fila === null) throw new Error(`La columna ${columna} está llena`);
  const casilla = casillaCuatro(fila, columna);
  const nuevo = [...tablero];
  nuevo[casilla] = asiento;
  return { tablero: nuevo, casilla };
}

// ── Reglas ───────────────────────────────────────────────────────────────────

const ganadorPartida = (e: EstadoCuatroEnRaya): Asiento | null => {
  const a = e.marcador.findIndex((m) => m >= e.config.rondasParaGanar);
  return a < 0 ? null : a;
};

export const cuatroEnRaya: Juego<
  ConfigCuatroEnRaya,
  EstadoCuatroEnRaya,
  AccionCuatroEnRaya,
  VistaCuatroEnRaya
> = {
  id: 'cuatro-en-raya',

  crear(config, semilla) {
    if (!RONDAS_CUATRO.includes(config.rondasParaGanar)) {
      return error('Se juega a 1, 3 o 5 rondas ganadas');
    }
    if (config.empieza !== 'azar' && config.empieza !== 0 && config.empieza !== 1) {
      return error('Empieza el asiento 0, el 1 o uno al azar');
    }
    const g = new Generador(crearAzar(semilla));
    const empieza = config.empieza === 'azar' ? g.enteroHasta(2) : config.empieza;
    return ok({
      config,
      azar: g.estado(),
      tablero: tableroVacioCuatro(),
      turno: empieza,
      empezo: empieza,
      ultima: null,
      marcador: [0, 0],
      rondas: [],
    });
  },

  asientos: () => 2,

  accionesLegales(e, asiento) {
    if (ganadorPartida(e) !== null || asiento !== e.turno) return [];
    return columnasLibres(e.tablero).map((columna) => ({ tipo: 'soltar', columna }));
  },

  transicion(e, asiento, accion) {
    const { tablero, casilla } = soltarFicha(e.tablero, accion.columna, asiento);
    const linea = lineaDesde(tablero, casilla);
    const lleno = columnasLibres(tablero).length === 0;
    if (linea.length === 0 && !lleno) {
      return { ...e, tablero, ultima: casilla, turno: 1 - asiento };
    }
    // Fin de la ronda: se apunta y, si la partida sigue, empieza otra con el otro jugador.
    const ganador = linea.length > 0 ? asiento : null;
    const marcador = e.marcador.map((m, a) => (a === ganador ? m + 1 : m));
    const ronda: ResultadoRondaCuatro = {
      tablero,
      ganador,
      linea,
      ultima: casilla,
      marcadorTras: marcador,
    };
    const empieza = 1 - e.empezo;
    return {
      ...e,
      tablero: tableroVacioCuatro(),
      ultima: null,
      turno: empieza,
      empezo: empieza,
      marcador,
      rondas: [...e.rondas, ronda],
    };
  },

  vistaDe(e, asiento) {
    const { azar: _azar, ...resto } = e;
    const ganador = ganadorPartida(e);
    return { ...resto, asiento, turno: ganador === null ? e.turno : null, ganador };
  },

  resultado(e): Fin | null {
    const ganador = ganadorPartida(e);
    if (ganador === null) return null;
    return { ganadores: [ganador], empate: false, puntos: e.marcador };
  },

  // A una sola ronda no hay marcador de partida que terminar.
  finAnticipado: (e) =>
    e.config.rondasParaGanar === 1
      ? null
      : anticipado(cuatroEnRaya.resultado(e), e.marcador, 'mas', 2),
};
