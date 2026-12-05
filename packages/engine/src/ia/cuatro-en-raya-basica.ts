import { Generador } from '../baraja/azar';
import {
  COLUMNAS_CUATRO,
  FILAS_CUATRO,
  VENTANAS_CUATRO,
  type AccionCuatroEnRaya,
  type TableroCuatro,
  type VistaCuatroEnRaya,
} from '../juegos/cuatro-en-raya';
import type { Asiento } from '../motor/contrato';
import type { Agente } from './agente';
import { GANADA, mejorJugada, type Busqueda } from './alfa-beta';

/**
 * Posición de la búsqueda: lo justo para jugar y saber si la ronda ha terminado, en arrays
 * tipados porque la búsqueda crea miles por decisión.
 */
interface Posicion {
  /** Dueño de cada casilla, como en el tablero del motor; -1 vacía. */
  readonly celdas: Int8Array;
  /** Fichas de cada columna. */
  readonly alturas: Int8Array;
  readonly turno: Asiento;
  /** La última ficha cerró una línea: el que juega ahora ha perdido. */
  readonly perdida: boolean;
  readonly fichas: number;
}

const CASILLAS = COLUMNAS_CUATRO * FILAS_CUATRO;

function posicionDe(tablero: TableroCuatro, turno: Asiento): Posicion {
  const celdas = new Int8Array(CASILLAS).fill(-1);
  const alturas = new Int8Array(COLUMNAS_CUATRO);
  let fichas = 0;
  tablero.forEach((d, i) => {
    if (d === null) return;
    celdas[i] = d;
    alturas[i % COLUMNAS_CUATRO]!++;
    fichas++;
  });
  return { celdas, alturas, turno, perdida: false, fichas };
}

/** Fichas seguidas de `duenio` desde (fila, columna) en la dirección dada, sin contar esa. */
function seguidas(
  celdas: Int8Array,
  fila: number,
  columna: number,
  df: number,
  dc: number,
  duenio: number,
) {
  let n = 0;
  for (let f = fila + df, c = columna + dc; ; f += df, c += dc) {
    if (f < 0 || f >= FILAS_CUATRO || c < 0 || c >= COLUMNAS_CUATRO) return n;
    if (celdas[f * COLUMNAS_CUATRO + c] !== duenio) return n;
    n++;
  }
}

/** La ficha de (fila, columna) forma una línea de cuatro o más. */
function haceLinea(celdas: Int8Array, fila: number, columna: number): boolean {
  const d = celdas[fila * COLUMNAS_CUATRO + columna]!;
  for (const [df, dc] of DIRECCIONES_IA) {
    if (
      1 +
        seguidas(celdas, fila, columna, df, dc, d) +
        seguidas(celdas, fila, columna, -df, -dc, d) >=
      4
    ) {
      return true;
    }
  }
  return false;
}

const DIRECCIONES_IA = [
  [0, 1],
  [1, 0],
  [1, 1],
  [1, -1],
] as const;

/** Columnas del centro hacia fuera: con este orden se poda mucho más. */
const ORDEN = [3, 2, 4, 1, 5, 0, 6];

/** Lo que vale una ventana de 4 según cuántas fichas propias tiene (sin ninguna del rival). */
const VALOR_VENTANA = [0, 1, 5, 50, 0];
/** Lo que vale cada ficha propia en la columna central. */
const VALOR_CENTRO = 3;

/**
 * Valor de la posición para `asiento` (design de base-tablero, decisión 5): las ventanas de
 * 4 casillas con fichas suyas y ninguna del rival suman, las del rival restan, y las fichas
 * de la columna central valen algo más.
 */
export function valorarCuatro(tablero: TableroCuatro, asiento: Asiento): number {
  return valorarCeldas(posicionDe(tablero, asiento).celdas, asiento);
}

/** Las ventanas en un solo array: cuatro casillas seguidas por ventana. */
const VENTANAS_PLANAS = Int8Array.from(VENTANAS_CUATRO.flat());

function valorarCeldas(celdas: Int8Array, asiento: Asiento): number {
  let valor = 0;
  for (let v = 0; v < VENTANAS_PLANAS.length; v += 4) {
    let mias = 0;
    let suyas = 0;
    for (let k = 0; k < 4; k++) {
      const d = celdas[VENTANAS_PLANAS[v + k]!]!;
      if (d === asiento) mias++;
      else if (d !== -1) suyas++;
    }
    if (suyas === 0) valor += VALOR_VENTANA[mias]!;
    else if (mias === 0) valor -= VALOR_VENTANA[suyas]!;
  }
  const centro = Math.floor(COLUMNAS_CUATRO / 2);
  for (let fila = 0; fila < FILAS_CUATRO; fila++) {
    const d = celdas[fila * COLUMNAS_CUATRO + centro];
    if (d === asiento) valor += VALOR_CENTRO;
    else if (d !== -1) valor -= VALOR_CENTRO;
  }
  return valor;
}

const BUSQUEDA_CUATRO: Busqueda<Posicion, number> = {
  jugadas(p) {
    if (p.perdida) return [];
    return ORDEN.filter((c) => p.alturas[c]! < FILAS_CUATRO);
  },
  aplicar(p, columna) {
    const fila = p.alturas[columna]!;
    const celdas = p.celdas.slice();
    const alturas = p.alturas.slice();
    celdas[fila * COLUMNAS_CUATRO + columna] = p.turno;
    alturas[columna] = fila + 1;
    const perdida = haceLinea(celdas, fila, columna);
    return { celdas, alturas, turno: 1 - p.turno, perdida, fichas: p.fichas + 1 };
  },
  terminal(p) {
    if (p.perdida) return -GANADA;
    return p.fichas === CASILLAS ? 0 : null;
  },
  valorar: (p) => valorarCeldas(p.celdas, p.turno),
};

/** Profundidad de la IA normal (la básica) y de la difícil, en fichas. */
export const PROFUNDIDAD_CUATRO_NORMAL = 4;
export const PROFUNDIDAD_CUATRO_DIFICIL = 8;
/** Tope de nodos por decisión: con él la difícil cabe holgada en el tiempo de la IA. */
const NODOS_CUATRO = 40_000;

function agenteCuatro(
  id: string,
  profundidad: number,
): Agente<VistaCuatroEnRaya, AccionCuatroEnRaya> {
  return {
    id,
    decidir(vista, acciones, azar) {
      if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
      const g = new Generador(azar);
      const turno = vista.turno ?? vista.asiento ?? 0;
      const columna = mejorJugada(BUSQUEDA_CUATRO, posicionDe(vista.tablero, turno), {
        profundidad,
        maxNodos: NODOS_CUATRO,
        desempate: g,
      });
      const accion = acciones.find((a) => a.columna === columna) ?? acciones[0]!;
      return { accion, azar: g.estado() };
    },
  };
}

/**
 * IA básica del 4 en raya (spec ia-jugadores): busca unas pocas fichas por delante con la
 * valoración por ventanas y prefiere el centro. Solo usa su vista.
 */
export const iaCuatroEnRayaBasica = agenteCuatro(
  'cuatro-en-raya-basica',
  PROFUNDIDAD_CUATRO_NORMAL,
);

/** IA difícil del 4 en raya (spec niveles-ia): la misma búsqueda, más honda. */
export const iaCuatroEnRayaDificil = agenteCuatro(
  'cuatro-en-raya-dificil',
  PROFUNDIDAD_CUATRO_DIFICIL,
);
