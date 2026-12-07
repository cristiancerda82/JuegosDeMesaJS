import { crearAzar, Generador, type EstadoAzar } from '../baraja/azar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { error, ok } from '../resultado';

// ── Tipos ────────────────────────────────────────────────────────────────────

export const PUNTOS_MOLINO = 24;
export const FICHAS_MOLINO = 9;
/** Jugadas de mover seguidas sin molino tras las que la partida es tablas. */
export const SIN_MOLINO_TABLAS = 50;

export interface ConfigMolino {
  readonly empieza: Asiento | 'azar';
  /** Con 3 fichas se puede mover a cualquier punto libre. */
  readonly volar: boolean;
}

export const CONFIG_MOLINO_POR_DEFECTO: ConfigMolino = { empieza: 0, volar: true };

export type AccionMolino =
  | { readonly tipo: 'poner'; readonly punto: number }
  | { readonly tipo: 'mover'; readonly desde: number; readonly hasta: number }
  | { readonly tipo: 'quitar'; readonly punto: number };

export interface JugadaMolino {
  readonly asiento: Asiento;
  readonly accion: AccionMolino;
  /** La jugada formó un molino. */
  readonly molino: boolean;
}

export interface EstadoMolino {
  readonly config: ConfigMolino;
  readonly azar: EstadoAzar;
  /** Dueño de cada punto. */
  readonly puntos: readonly (Asiento | null)[];
  readonly porPoner: readonly number[];
  readonly quitadas: readonly number[];
  readonly turno: Asiento;
  /** Quien acaba de hacer molino y tiene que quitar, o `null`. */
  readonly quitando: Asiento | null;
  readonly sinMolino: number;
  readonly ultima: JugadaMolino | null;
}

export interface VistaMolino extends Omit<EstadoMolino, 'azar' | 'turno'> {
  readonly asiento: Asiento | null;
  /** `null` cuando la partida ha terminado. */
  readonly turno: Asiento | null;
}

// ── Tablero ──────────────────────────────────────────────────────────────────

/**
 * Los puntos se numeran cuadrado a cuadrado (exterior, medio, interior) y, en cada uno, en el
 * sentido de las agujas del reloj desde la esquina de arriba a la izquierda: esquina, medio,
 * esquina, medio… (design de juego-molino, decisión 1).
 */
export const puntoMolino = (cuadrado: number, k: number) => cuadrado * 8 + k;

export const VECINOS_MOLINO: readonly (readonly number[])[] = Array.from(
  { length: PUNTOS_MOLINO },
  (_, p) => {
    const s = Math.floor(p / 8);
    const k = p % 8;
    const v = [puntoMolino(s, (k + 1) % 8), puntoMolino(s, (k + 7) % 8)];
    if (k % 2 === 1) {
      if (s > 0) v.push(puntoMolino(s - 1, k));
      if (s < 2) v.push(puntoMolino(s + 1, k));
    }
    return v.sort((a, b) => a - b);
  },
);

/** Las 16 líneas de tres puntos: los lados de los cuadrados y las que unen sus puntos medios. */
export const LINEAS_MOLINO: readonly (readonly [number, number, number])[] = [
  ...[0, 1, 2].flatMap((s) =>
    [0, 2, 4, 6].map(
      (k) =>
        [puntoMolino(s, k), puntoMolino(s, k + 1), puntoMolino(s, (k + 2) % 8)] as [
          number,
          number,
          number,
        ],
    ),
  ),
  ...[1, 3, 5, 7].map(
    (k) => [puntoMolino(0, k), puntoMolino(1, k), puntoMolino(2, k)] as [number, number, number],
  ),
];

const LINEAS_DE_PUNTO: readonly (readonly (readonly [number, number, number])[])[] = Array.from(
  { length: PUNTOS_MOLINO },
  (_, p) => LINEAS_MOLINO.filter((l) => l.includes(p)),
);

/** Posición (columna, fila) de cada punto en una rejilla de 7 × 7, con la fila 0 arriba. */
export function coordenadasMolino(p: number): [number, number] {
  const o = Math.floor(p / 8);
  const f = 6 - o;
  return (
    [
      [o, o],
      [3, o],
      [f, o],
      [f, 3],
      [f, f],
      [3, f],
      [o, f],
      [o, 3],
    ] as [number, number][]
  )[p % 8]!;
}

/** ¿Forma molino la ficha de `p` con su dueño? */
export function enMolino(puntos: readonly (Asiento | null)[], p: number): boolean {
  const d = puntos[p];
  if (d === null || d === undefined) return false;
  return LINEAS_DE_PUNTO[p]!.some((l) => l.every((q) => puntos[q] === d));
}

/** Las fichas de `rival` que se pueden quitar: las que no están en molino, o todas si lo están. */
export function quitablesMolino(puntos: readonly (Asiento | null)[], rival: Asiento): number[] {
  const suyas = puntos.flatMap((d, p) => (d === rival ? [p] : []));
  const libres = suyas.filter((p) => !enMolino(puntos, p));
  return libres.length > 0 ? libres : suyas;
}

export const fichasMolino = (e: Pick<EstadoMolino, 'puntos' | 'porPoner'>, a: Asiento) =>
  e.puntos.filter((d) => d === a).length + e.porPoner[a]!;

/** Los movimientos de `asiento` en la fase de mover (o de volar). */
export function movimientosMolino(
  puntos: readonly (Asiento | null)[],
  asiento: Asiento,
  vuela: boolean,
): AccionMolino[] {
  const libres = puntos.flatMap((d, p) => (d === null ? [p] : []));
  const acciones: AccionMolino[] = [];
  puntos.forEach((d, desde) => {
    if (d !== asiento) return;
    const destinos = vuela ? libres : VECINOS_MOLINO[desde]!.filter((q) => puntos[q] === null);
    for (const hasta of destinos) acciones.push({ tipo: 'mover', desde, hasta });
  });
  return acciones;
}

// ── Reglas ───────────────────────────────────────────────────────────────────

const vuela = (e: EstadoMolino, a: Asiento) =>
  e.config.volar && e.porPoner[a] === 0 && e.puntos.filter((d) => d === a).length === 3;

/** El ganador (o `'tablas'`) si la partida ha terminado; `null` mientras sigue. */
function final(e: EstadoMolino): Asiento | 'tablas' | null {
  if (e.quitando !== null) return null;
  for (const a of [0, 1]) if (fichasMolino(e, a) < 3) return 1 - a;
  if (
    e.porPoner[e.turno] === 0 &&
    movimientosMolino(e.puntos, e.turno, vuela(e, e.turno)).length === 0
  ) {
    return 1 - e.turno;
  }
  if (e.sinMolino >= SIN_MOLINO_TABLAS) return 'tablas';
  return null;
}

export const molino: Juego<ConfigMolino, EstadoMolino, AccionMolino, VistaMolino> = {
  id: 'molino',

  crear(config, semilla) {
    if (config.empieza !== 0 && config.empieza !== 1 && config.empieza !== 'azar') {
      return error('Empieza el asiento 0, el 1 o uno al azar');
    }
    const g = new Generador(crearAzar(semilla));
    const empieza = config.empieza === 'azar' ? g.enteroHasta(2) : config.empieza;
    return ok({
      config,
      azar: g.estado(),
      puntos: new Array<Asiento | null>(PUNTOS_MOLINO).fill(null),
      porPoner: [FICHAS_MOLINO, FICHAS_MOLINO],
      quitadas: [0, 0],
      turno: empieza,
      quitando: null,
      sinMolino: 0,
      ultima: null,
    });
  },

  asientos: () => 2,

  accionesLegales(e, asiento) {
    if (final(e) !== null || asiento !== e.turno) return [];
    if (e.quitando === asiento) {
      return quitablesMolino(e.puntos, 1 - asiento).map((punto) => ({ tipo: 'quitar', punto }));
    }
    if (e.porPoner[asiento]! > 0) {
      return e.puntos.flatMap((d, punto) =>
        d === null ? [{ tipo: 'poner' as const, punto }] : [],
      );
    }
    return movimientosMolino(e.puntos, asiento, vuela(e, asiento));
  },

  transicion(e, asiento, accion) {
    if (accion.tipo === 'quitar') {
      const puntos = [...e.puntos];
      puntos[accion.punto] = null;
      const quitadas = e.quitadas.map((q, a) => (a === 1 - asiento ? q + 1 : q));
      return {
        ...e,
        puntos,
        quitadas,
        quitando: null,
        turno: 1 - asiento,
        ultima: { asiento, accion, molino: false },
      };
    }
    const puntos = [...e.puntos];
    const destino = accion.tipo === 'poner' ? accion.punto : accion.hasta;
    if (accion.tipo === 'mover') puntos[accion.desde] = null;
    puntos[destino] = asiento;
    const porPoner =
      accion.tipo === 'poner' ? e.porPoner.map((n, a) => (a === asiento ? n - 1 : n)) : e.porPoner;
    const hizoMolino = enMolino(puntos, destino);
    const sinMolino = hizoMolino ? 0 : accion.tipo === 'mover' ? e.sinMolino + 1 : e.sinMolino;
    return {
      ...e,
      puntos,
      porPoner,
      sinMolino,
      quitando: hizoMolino ? asiento : null,
      turno: hizoMolino ? asiento : 1 - asiento,
      ultima: { asiento, accion, molino: hizoMolino },
    };
  },

  vistaDe(e, asiento) {
    const { azar: _azar, turno, ...resto } = e;
    return { ...resto, asiento, turno: final(e) === null ? turno : null };
  },

  resultado(e): Fin | null {
    const f = final(e);
    if (f === null) return null;
    const puntos = [0, 1].map((a) => fichasMolino(e, a));
    if (f === 'tablas') return { ganadores: [], empate: true, puntos };
    return { ganadores: [f], empate: false, puntos };
  },
};
