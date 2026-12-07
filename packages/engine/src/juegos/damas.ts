import { crearAzar, Generador, type EstadoAzar } from '../baraja/azar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { error, ok } from '../resultado';

// ── Tipos ────────────────────────────────────────────────────────────────────

export type VarianteDamas = 'espanola' | 'internacional';
/** Jugadas seguidas sin capturas ni movimientos de peón tras las que la partida es tablas. */
export const SIN_AVANCE_TABLAS = 50;

export interface ConfigDamas {
  readonly variante: VarianteDamas;
  /** Quién lleva las blancas, que empiezan. */
  readonly blancas: Asiento | 'azar';
}

export const CONFIG_DAMAS_POR_DEFECTO: ConfigDamas = { variante: 'espanola', blancas: 0 };

export interface PiezaDamas {
  readonly duenio: Asiento;
  readonly dama: boolean;
}

/** Una pieza o `null` por casilla, indexada `fila * n + columna` con la fila 0 en el lado de las blancas. */
export type TableroDamas = readonly (PiezaDamas | null)[];

export interface AccionDamas {
  readonly tipo: 'mover';
  /** La casilla de salida y cada casilla donde cae. */
  readonly camino: readonly number[];
  /** Las casillas de las piezas saltadas, en orden. */
  readonly capturadas: readonly number[];
}

export interface JugadaDamas {
  readonly asiento: Asiento;
  readonly accion: AccionDamas;
  readonly corona: boolean;
}

export interface EstadoDamas {
  readonly config: ConfigDamas;
  readonly azar: EstadoAzar;
  readonly tablero: TableroDamas;
  readonly blancas: Asiento;
  readonly turno: Asiento;
  readonly sinAvance: number;
  readonly ultima: JugadaDamas | null;
}

export interface VistaDamas extends Omit<EstadoDamas, 'azar' | 'turno'> {
  readonly asiento: Asiento | null;
  /** `null` cuando la partida ha terminado. */
  readonly turno: Asiento | null;
  readonly piezas: readonly number[];
}

// ── Tablero ──────────────────────────────────────────────────────────────────

export const ladoDamas = (v: VarianteDamas) => (v === 'espanola' ? 8 : 10);
const filasIniciales = (v: VarianteDamas) => (v === 'espanola' ? 3 : 4);
export const oscuraDamas = (n: number, casilla: number) =>
  (Math.floor(casilla / n) + (casilla % n)) % 2 === 0;

export function tableroInicialDamas(v: VarianteDamas, blancas: Asiento): TableroDamas {
  const n = ladoDamas(v);
  const f = filasIniciales(v);
  return Array.from({ length: n * n }, (_, i) => {
    if (!oscuraDamas(n, i)) return null;
    const fila = Math.floor(i / n);
    if (fila < f) return { duenio: blancas, dama: false };
    if (fila >= n - f) return { duenio: 1 - blancas, dama: false };
    return null;
  });
}

const DIAGONALES = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
] as const;

/** Dirección «hacia delante» (en filas) de un asiento: las blancas suben. */
const adelante = (asiento: Asiento, blancas: Asiento) => (asiento === blancas ? 1 : -1);

/**
 * Todas las jugadas legales de `asiento` (spec juego-damas): si hay capturas, solo las de más
 * piezas (y, en las españolas, a igualdad, las de más damas); si no, los movimientos simples.
 */
export function jugadasDamas(
  tablero: TableroDamas,
  asiento: Asiento,
  variante: VarianteDamas,
  blancas: Asiento,
): AccionDamas[] {
  const n = ladoDamas(variante);
  const dentro = (f: number, c: number) => f >= 0 && f < n && c >= 0 && c < n;
  const capturas: AccionDamas[] = [];
  const simples: AccionDamas[] = [];
  const dir = adelante(asiento, blancas);
  const peonAtras = variante === 'internacional';

  function saltos(
    desde: number,
    dama: boolean,
    camino: number[],
    capturadas: number[],
    tab: (PiezaDamas | null)[],
  ) {
    const fila = Math.floor(desde / n);
    const col = desde % n;
    let siguio = false;
    for (const [df, dc] of DIAGONALES) {
      if (!dama && !peonAtras && df !== dir) continue;
      if (dama) {
        // La dama avanza por casillas libres hasta una pieza rival, y cae en las libres de detrás.
        let f = fila + df;
        let c = col + dc;
        while (dentro(f, c) && tab[f * n + c] === null) {
          f += df;
          c += dc;
        }
        if (!dentro(f, c)) continue;
        const salto = f * n + c;
        const p = tab[salto];
        if (!p || p.duenio === asiento || capturadas.includes(salto)) continue;
        let lf = f + df;
        let lc = c + dc;
        while (dentro(lf, lc) && tab[lf * n + lc] === null) {
          const cae = lf * n + lc;
          siguio = true;
          saltos(cae, true, [...camino, cae], [...capturadas, salto], tab);
          lf += df;
          lc += dc;
        }
      } else {
        const f = fila + df;
        const c = col + dc;
        const lf = fila + 2 * df;
        const lc = col + 2 * dc;
        if (!dentro(lf, lc)) continue;
        const salto = f * n + c;
        const p = tab[salto];
        const cae = lf * n + lc;
        if (!p || p.duenio === asiento || capturadas.includes(salto) || tab[cae] !== null) continue;
        siguio = true;
        saltos(cae, false, [...camino, cae], [...capturadas, salto], tab);
      }
    }
    if (!siguio && capturadas.length > 0) capturas.push({ tipo: 'mover', camino, capturadas });
  }

  tablero.forEach((pieza, i) => {
    if (!pieza || pieza.duenio !== asiento) return;
    // La pieza que salta deja su casilla libre mientras salta.
    const tab = [...tablero];
    tab[i] = null;
    saltos(i, pieza.dama, [i], [], tab);
    if (capturas.length > 0) return;
    const fila = Math.floor(i / n);
    const col = i % n;
    for (const [df, dc] of DIAGONALES) {
      if (!pieza.dama && df !== dir) continue;
      let f = fila + df;
      let c = col + dc;
      while (dentro(f, c) && tablero[f * n + c] === null) {
        simples.push({ tipo: 'mover', camino: [i, f * n + c], capturadas: [] });
        if (!pieza.dama) break;
        f += df;
        c += dc;
      }
    }
  });

  if (capturas.length === 0) return simples;
  const max = Math.max(...capturas.map((a) => a.capturadas.length));
  let mejores = capturas.filter((a) => a.capturadas.length === max);
  if (variante === 'espanola') {
    const damas = (a: AccionDamas) => a.capturadas.filter((s) => tablero[s]!.dama).length;
    const maxDamas = Math.max(...mejores.map(damas));
    mejores = mejores.filter((a) => damas(a) === maxDamas);
  }
  // Sin recorridos repetidos.
  const vistos = new Set<string>();
  return mejores.filter((a) => {
    const clave = a.camino.join('-');
    if (vistos.has(clave)) return false;
    vistos.add(clave);
    return true;
  });
}

/** El tablero tras la jugada y si coronó. */
export function aplicarDamas(
  tablero: TableroDamas,
  accion: AccionDamas,
  variante: VarianteDamas,
  blancas: Asiento,
): { tablero: TableroDamas; corona: boolean } {
  const n = ladoDamas(variante);
  const t = [...tablero];
  const desde = accion.camino[0]!;
  const hasta = accion.camino.at(-1)!;
  const pieza = t[desde]!;
  t[desde] = null;
  for (const s of accion.capturadas) t[s] = null;
  const ultimaFila = pieza.duenio === blancas ? n - 1 : 0;
  const corona = !pieza.dama && Math.floor(hasta / n) === ultimaFila;
  t[hasta] = { duenio: pieza.duenio, dama: pieza.dama || corona };
  return { tablero: t, corona };
}

export const piezasDamas = (t: TableroDamas) =>
  [0, 1].map((a) => t.filter((p) => p?.duenio === a).length);

// ── Reglas ───────────────────────────────────────────────────────────────────

const legales = (e: EstadoDamas) => jugadasDamas(e.tablero, e.turno, e.config.variante, e.blancas);

/** El ganador (o `'tablas'`) si la partida ha terminado. */
function final(e: EstadoDamas): Asiento | 'tablas' | null {
  if (legales(e).length === 0) return 1 - e.turno;
  if (e.sinAvance >= SIN_AVANCE_TABLAS) return 'tablas';
  return null;
}

export const damas: Juego<ConfigDamas, EstadoDamas, AccionDamas, VistaDamas> = {
  id: 'damas',

  crear(config, semilla) {
    if (config.variante !== 'espanola' && config.variante !== 'internacional') {
      return error('Las damas son españolas o internacionales');
    }
    if (config.blancas !== 0 && config.blancas !== 1 && config.blancas !== 'azar') {
      return error('Las blancas las lleva el asiento 0, el 1 o uno al azar');
    }
    const g = new Generador(crearAzar(semilla));
    const blancas = config.blancas === 'azar' ? g.enteroHasta(2) : config.blancas;
    return ok({
      config,
      azar: g.estado(),
      tablero: tableroInicialDamas(config.variante, blancas),
      blancas,
      turno: blancas,
      sinAvance: 0,
      ultima: null,
    });
  },

  asientos: () => 2,

  accionesLegales(e, asiento) {
    if (asiento !== e.turno || final(e) !== null) return [];
    return legales(e);
  },

  transicion(e, asiento, accion) {
    const peon = !e.tablero[accion.camino[0]!]!.dama;
    const { tablero, corona } = aplicarDamas(e.tablero, accion, e.config.variante, e.blancas);
    const avance = peon || accion.capturadas.length > 0;
    return {
      ...e,
      tablero,
      turno: 1 - asiento,
      sinAvance: avance ? 0 : e.sinAvance + 1,
      ultima: { asiento, accion, corona },
    };
  },

  vistaDe(e, asiento) {
    const { azar: _azar, turno, ...resto } = e;
    return {
      ...resto,
      asiento,
      turno: final(e) === null ? turno : null,
      piezas: piezasDamas(e.tablero),
    };
  },

  resultado(e): Fin | null {
    const f = final(e);
    if (f === null) return null;
    const puntos = piezasDamas(e.tablero);
    if (f === 'tablas') return { ganadores: [], empate: true, puntos };
    return { ganadores: [f], empate: false, puntos };
  },
};
