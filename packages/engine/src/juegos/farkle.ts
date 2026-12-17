import { crearAzar, Generador, type EstadoAzar } from '../baraja/azar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';

// Farkle (change juego-farkle), con la puntuación del libro.

// ── Tipos ────────────────────────────────────────────────────────────────────

export const DADOS_FARKLE = 6;
export const METAS_FARKLE = [5000, 10000] as const;
/** Lo que hay que hacer en un turno para empezar a apuntar. */
export const ENTRADA_FARKLE = 500;
/** Lo que quitan tres farkles seguidos. */
export const PENALIZACION_FARKLE = 1000;
export const FARKLES_PENALIZACION = 3;

export interface ConfigFarkle {
  readonly jugadores: 2 | 3 | 4 | 5 | 6;
  readonly meta: (typeof METAS_FARKLE)[number];
  /** El siguiente se queda con los puntos del farkle del anterior. */
  readonly robar?: boolean;
}

export const CONFIG_FARKLE_POR_DEFECTO: ConfigFarkle = { jugadores: 3, meta: 10000 };

export const robarFarkle = (c: ConfigFarkle) => c.robar ?? false;

export type AccionFarkle =
  | { readonly tipo: 'tirar' }
  | {
      readonly tipo: 'seguir' | 'plantarse';
      /** Índices de la tirada que se apartan, de menor a mayor. */
      readonly apartar: readonly number[];
    };

export interface AccionFarkleHecha {
  readonly asiento: Asiento;
  readonly accion: AccionFarkle;
  /** Los dados que salieron con la acción (vacío al plantarse). */
  readonly tirada: readonly number[];
  /** Los puntos de los dados apartados. */
  readonly puntos: number;
  readonly farkle: boolean;
  /** Los puntos que perdió con el farkle. */
  readonly perdidos: number;
  /** Tres farkles seguidos: le quitaron la penalización. */
  readonly penalizacion: boolean;
  /** Los puntos del anterior que se quedó con su primera tirada. */
  readonly cobrado: number;
  /** Lo que apuntó al plantarse. */
  readonly apunta: number;
}

export interface EstadoFarkle {
  readonly config: ConfigFarkle;
  readonly azar: EstadoAzar;
  readonly turno: Asiento;
  /** La tirada en curso; vacía antes de la primera tirada del turno. */
  readonly dados: readonly number[];
  /** Los dados apartados en el turno, por tiradas. */
  readonly apartados: readonly (readonly number[])[];
  readonly puntosTurno: number;
  /** Los puntos del farkle del anterior que puede quedarse quien juega (con la opción). */
  readonly bote: number;
  readonly marcador: readonly number[];
  /** Quién ha apuntado alguna vez. */
  readonly entrado: readonly boolean[];
  readonly farklesSeguidos: readonly number[];
  readonly ultimaAccion: AccionFarkleHecha | null;
}

/** No hay nada oculto salvo el azar, que decide los dados que van a salir. */
export interface VistaFarkle extends Omit<EstadoFarkle, 'azar' | 'turno'> {
  readonly asiento: Asiento | null;
  /** `null` cuando la partida ha terminado. */
  readonly turno: Asiento | null;
}

// ── Puntuación ───────────────────────────────────────────────────────────────

const cuentas = (dados: readonly number[]) => {
  const c = [0, 0, 0, 0, 0, 0, 0];
  for (const d of dados) c[d]!++;
  return c;
};

/**
 * Los puntos de unos dados apartados de una misma tirada, o `null` si alguno no puntúa (design,
 * decisión 2): la escalera, un trío por número y los unos y cincos sueltos.
 */
export function puntosFarkle(dados: readonly number[]): number | null {
  if (dados.length === 0) return null;
  const c = cuentas(dados);
  if (dados.length === DADOS_FARKLE && c.slice(1).every((n) => n === 1)) return 1000;
  let total = 0;
  for (let v = 1; v <= 6; v++) {
    let n = c[v]!;
    if (n >= 3) {
      total += v === 1 ? 1000 : v * 100;
      n -= 3;
    }
    if (n === 0) continue;
    if (v === 1) total += 100 * n;
    else if (v === 5) total += 50 * n;
    else return null;
  }
  return total;
}

/** ¿Tiene la tirada algún dado que puntúe? Si no, es un farkle. */
export function puntuaFarkle(tirada: readonly number[]): boolean {
  const c = cuentas(tirada);
  return (
    c[1]! > 0 ||
    c[5]! > 0 ||
    c.some((n) => n >= 3) ||
    (tirada.length === DADOS_FARKLE && c.slice(1).every((n) => n === 1))
  );
}

/**
 * Las formas de apartar dados de una tirada que puntúan, sin repetir las que solo cambian dados
 * iguales: de cada número, los primeros índices. Van de menos a más dados.
 */
export function apartablesFarkle(tirada: readonly number[]): number[][] {
  const porValor = new Map<number, number[]>();
  tirada.forEach((d, i) => porValor.set(d, [...(porValor.get(d) ?? []), i]));
  let combinaciones: number[][] = [[]];
  for (const indices of porValor.values()) {
    combinaciones = combinaciones.flatMap((base) =>
      Array.from({ length: indices.length + 1 }, (_, k) => [...base, ...indices.slice(0, k)]),
    );
  }
  return combinaciones
    .filter((ind) => puntosFarkle(ind.map((i) => tirada[i]!)) !== null)
    .map((ind) => [...ind].sort((a, b) => a - b))
    .sort((a, b) => a.length - b.length || a.join().localeCompare(b.join()));
}

/** Los índices canónicos (los de `apartablesFarkle`) que apartan esos valores de la tirada. */
export function indicesCanonicosFarkle(
  tirada: readonly number[],
  valores: readonly number[],
): number[] {
  const usados = new Set<number>();
  for (const v of valores) {
    const i = tirada.findIndex((d, k) => d === v && !usados.has(k));
    if (i >= 0) usados.add(i);
  }
  return [...usados].sort((a, b) => a - b);
}

// ── Reglas ───────────────────────────────────────────────────────────────────

export const terminadaFarkle = (e: Pick<EstadoFarkle, 'marcador' | 'config'>) =>
  e.marcador.some((m) => m >= e.config.meta);

/** ¿Puede plantarse con esos puntos del turno? Sin haber entrado, hacen falta 500. */
export const puedePlantarseFarkle = (
  e: Pick<EstadoFarkle, 'entrado'>,
  asiento: Asiento,
  puntos: number,
) => e.entrado[asiento]! || puntos >= ENTRADA_FARKLE;

/** El turno del siguiente, sin dados ni puntos. */
const siguienteTurno = (e: EstadoFarkle, bote: number): EstadoFarkle => ({
  ...e,
  turno: (e.turno + 1) % e.config.jugadores,
  dados: [],
  apartados: [],
  puntosTurno: 0,
  bote,
});

/** Tira `n` dados y mira si es farkle (design, decisiones 4 y 5). */
function tirar(e: EstadoFarkle, n: number, accion: AccionFarkle, puntos: number): EstadoFarkle {
  const g = new Generador(e.azar);
  const tirada = Array.from({ length: n }, () => g.enteroHasta(6) + 1);
  const asiento = e.turno;
  const hecha = {
    asiento,
    accion,
    tirada,
    puntos,
    farkle: false,
    perdidos: 0,
    penalizacion: false,
    cobrado: 0,
    apunta: 0,
  };
  const tirado = { ...e, azar: g.estado() };
  if (!puntuaFarkle(tirada)) {
    const seguidos = e.farklesSeguidos[asiento]! + 1;
    const penalizacion = seguidos >= FARKLES_PENALIZACION;
    const marcador = e.marcador.map((m, a) =>
      a === asiento && penalizacion ? Math.max(0, m - PENALIZACION_FARKLE) : m,
    );
    const farklesSeguidos = e.farklesSeguidos.map((f, a) =>
      a === asiento ? (penalizacion ? 0 : seguidos) : f,
    );
    const bote = robarFarkle(e.config) ? e.puntosTurno : 0;
    return {
      ...siguienteTurno({ ...tirado, marcador, farklesSeguidos }, bote),
      ultimaAccion: { ...hecha, farkle: true, perdidos: e.puntosTurno, penalizacion },
    };
  }
  // La primera tirada que puntúa cobra el bote del anterior.
  return {
    ...tirado,
    dados: tirada,
    puntosTurno: e.puntosTurno + e.bote,
    bote: 0,
    ultimaAccion: { ...hecha, cobrado: e.bote },
  };
}

export const farkle: Juego<ConfigFarkle, EstadoFarkle, AccionFarkle, VistaFarkle> = {
  id: 'farkle',

  crear(config, semilla) {
    if (![2, 3, 4, 5, 6].includes(config.jugadores)) {
      return error('El Farkle es de 2 a 6 jugadores');
    }
    if (!(METAS_FARKLE as readonly number[]).includes(config.meta)) {
      return error('La partida es a 5.000 o a 10.000');
    }
    if (typeof robarFarkle(config) !== 'boolean')
      return error('Quedarse con los puntos es sí o no');
    const n = config.jugadores;
    return ok({
      config,
      azar: crearAzar(semilla),
      turno: 0,
      dados: [],
      apartados: [],
      puntosTurno: 0,
      bote: 0,
      marcador: new Array<number>(n).fill(0),
      entrado: new Array<boolean>(n).fill(false),
      farklesSeguidos: new Array<number>(n).fill(0),
      ultimaAccion: null,
    });
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (terminadaFarkle(e) || asiento !== e.turno) return [];
    if (e.dados.length === 0) return [{ tipo: 'tirar' }];
    const acciones: AccionFarkle[] = [];
    for (const apartar of apartablesFarkle(e.dados)) {
      acciones.push({ tipo: 'seguir', apartar });
      const puntos = e.puntosTurno + puntosFarkle(apartar.map((i) => e.dados[i]!))!;
      if (puedePlantarseFarkle(e, asiento, puntos)) acciones.push({ tipo: 'plantarse', apartar });
    }
    return acciones;
  },

  transicion(e, asiento, accion) {
    if (accion.tipo === 'tirar') return tirar(e, DADOS_FARKLE, accion, 0);
    const valores = accion.apartar.map((i) => e.dados[i]!);
    const puntos = puntosFarkle(valores)!;
    const conApartados: EstadoFarkle = {
      ...e,
      apartados: [...e.apartados, valores],
      puntosTurno: e.puntosTurno + puntos,
    };
    if (accion.tipo === 'seguir') {
      // Con todos los dados apartados, se vuelven a tirar los seis.
      const quedan = e.dados.length - valores.length;
      return tirar(conApartados, quedan === 0 ? DADOS_FARKLE : quedan, accion, puntos);
    }
    const apunta = conApartados.puntosTurno;
    const marcador = e.marcador.map((m, a) => (a === asiento ? m + apunta : m));
    const tras: EstadoFarkle = {
      ...conApartados,
      marcador,
      entrado: e.entrado.map((x, a) => x || a === asiento),
      farklesSeguidos: e.farklesSeguidos.map((f, a) => (a === asiento ? 0 : f)),
    };
    const ultimaAccion: AccionFarkleHecha = {
      asiento,
      accion,
      tirada: [],
      puntos,
      farkle: false,
      perdidos: 0,
      penalizacion: false,
      cobrado: 0,
      apunta,
    };
    // Al llegar a la meta, la partida termina con el turno a la vista.
    if (terminadaFarkle(tras)) return { ...tras, dados: [], ultimaAccion };
    return { ...siguienteTurno(tras, 0), ultimaAccion };
  },

  vistaDe(e, asiento) {
    const { azar: _azar, turno, ...resto } = e;
    return { ...resto, asiento, turno: terminadaFarkle(e) ? null : turno };
  },

  resultado(e): Fin | null {
    if (!terminadaFarkle(e)) return null;
    const ganadores = e.marcador.flatMap((m, a) => (m >= e.config.meta ? [a] : []));
    return { ganadores, empate: false, puntos: [...e.marcador] };
  },

  finAnticipado: (e) => anticipado(farkle.resultado(e), e.marcador, 'mas', e.config.jugadores),
};
