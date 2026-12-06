import { Generador } from '../baraja/azar';
import {
  LADO_REVERSI,
  type AccionReversi,
  type TableroReversi,
  type VistaReversi,
} from '../juegos/reversi';
import type { Asiento } from '../motor/contrato';
import type { Agente } from './agente';
import { GANADA, mejorJugada, type Busqueda } from './alfa-beta';

/** Pesos clásicos de cada casilla: esquinas muy buenas, las de al lado muy malas, bordes buenos. */
// prettier-ignore
const PESOS = Int16Array.from([
  100, -20,  10,   5,   5,  10, -20, 100,
  -20, -50,  -2,  -2,  -2,  -2, -50, -20,
   10,  -2,   1,   1,   1,   1,  -2,  10,
    5,  -2,   1,   0,   0,   1,  -2,   5,
    5,  -2,   1,   0,   0,   1,  -2,   5,
   10,  -2,   1,   1,   1,   1,  -2,  10,
  -20, -50,  -2,  -2,  -2,  -2, -50, -20,
  100, -20,  10,   5,   5,  10, -20, 100,
]);
const MOVILIDAD = 5;
const CASILLAS = LADO_REVERSI * LADO_REVERSI;
/** Pasar en la búsqueda. */
const PASAR = -1;

/** Las casillas en el orden en que se prueban: mejores pesos primero, para podar más. */
const ORDEN = Array.from({ length: CASILLAS }, (_, i) => i).sort((a, b) => PESOS[b]! - PESOS[a]!);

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

/** Posición de la búsqueda: dueño de cada casilla (-1 vacía) y a quién le toca. */
interface Posicion {
  readonly celdas: Int8Array;
  readonly turno: Asiento;
}

function volteadas(celdas: Int8Array, casilla: number, asiento: number): number[] {
  if (celdas[casilla] !== -1) return [];
  const fila = (casilla / LADO_REVERSI) | 0;
  const columna = casilla % LADO_REVERSI;
  const resultado: number[] = [];
  for (const [df, dc] of DIRECCIONES) {
    let f = fila + df;
    let c = columna + dc;
    let n = 0;
    while (f >= 0 && f < LADO_REVERSI && c >= 0 && c < LADO_REVERSI) {
      const d = celdas[f * LADO_REVERSI + c]!;
      if (d === -1) break;
      if (d === asiento) {
        for (let k = 1; k <= n; k++)
          resultado.push((fila + k * df) * LADO_REVERSI + columna + k * dc);
        break;
      }
      n++;
      f += df;
      c += dc;
    }
  }
  return resultado;
}

/** ¿Encierra algo poner en `casilla`? Como `volteadas`, pero para en la primera dirección que vale. */
function esJugable(celdas: Int8Array, casilla: number, asiento: number): boolean {
  if (celdas[casilla] !== -1) return false;
  const fila = (casilla / LADO_REVERSI) | 0;
  const columna = casilla % LADO_REVERSI;
  for (const [df, dc] of DIRECCIONES) {
    let f = fila + df;
    let c = columna + dc;
    let n = 0;
    while (f >= 0 && f < LADO_REVERSI && c >= 0 && c < LADO_REVERSI) {
      const d = celdas[f * LADO_REVERSI + c]!;
      if (d === -1) break;
      if (d === asiento) {
        if (n > 0) return true;
        break;
      }
      n++;
      f += df;
      c += dc;
    }
  }
  return false;
}

const jugables = (celdas: Int8Array, asiento: number) =>
  ORDEN.filter((i) => esJugable(celdas, i, asiento));

function cuantasJugables(celdas: Int8Array, asiento: number): number {
  let n = 0;
  for (let i = 0; i < CASILLAS; i++) if (esJugable(celdas, i, asiento)) n++;
  return n;
}

function tieneJugada(celdas: Int8Array, asiento: number): boolean {
  for (let i = 0; i < CASILLAS; i++) if (esJugable(celdas, i, asiento)) return true;
  return false;
}

/** Valor de la posición para `asiento`: pesos de las casillas y movilidad. */
export function valorarReversi(tablero: TableroReversi, asiento: Asiento): number {
  return valorar(
    Int8Array.from(tablero, (d) => (d === null ? -1 : d)),
    asiento,
  );
}

function valorar(celdas: Int8Array, asiento: number): number {
  let valor = 0;
  for (let i = 0; i < CASILLAS; i++) {
    const d = celdas[i]!;
    if (d === asiento) valor += PESOS[i]!;
    else if (d !== -1) valor -= PESOS[i]!;
  }
  return (
    valor + MOVILIDAD * (cuantasJugables(celdas, asiento) - cuantasJugables(celdas, 1 - asiento))
  );
}

const BUSQUEDA_REVERSI: Busqueda<Posicion, number> = {
  jugadas(p) {
    const propias = jugables(p.celdas, p.turno);
    if (propias.length > 0) return propias;
    return tieneJugada(p.celdas, 1 - p.turno) ? [PASAR] : [];
  },
  aplicar(p, casilla) {
    if (casilla === PASAR) return { celdas: p.celdas, turno: 1 - p.turno };
    const celdas = p.celdas.slice();
    celdas[casilla] = p.turno;
    for (const i of volteadas(p.celdas, casilla, p.turno)) celdas[i] = p.turno;
    return { celdas, turno: 1 - p.turno };
  },
  terminal(p) {
    if (tieneJugada(p.celdas, p.turno) || tieneJugada(p.celdas, 1 - p.turno)) return null;
    let mias = 0;
    let suyas = 0;
    for (const d of p.celdas) {
      if (d === p.turno) mias++;
      else if (d !== -1) suyas++;
    }
    // Ganar por más fichas vale más: la diferencia se suma a la victoria.
    if (mias === suyas) return 0;
    return mias > suyas ? GANADA / 2 + (mias - suyas) : -(GANADA / 2) - (suyas - mias);
  },
  valorar: (p) => valorar(p.celdas, p.turno),
};

export const PROFUNDIDAD_REVERSI_NORMAL = 3;
export const PROFUNDIDAD_REVERSI_DIFICIL = 6;

function agenteReversi(
  id: string,
  profundidad: number,
  maxNodos: number,
): Agente<VistaReversi, AccionReversi> {
  return {
    id,
    decidir(vista, acciones, azar) {
      if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
      if (acciones.length === 1) return { accion: acciones[0]!, azar };
      const g = new Generador(azar);
      const casilla = mejorJugada(
        BUSQUEDA_REVERSI,
        {
          celdas: Int8Array.from(vista.tablero, (d) => (d === null ? -1 : d)),
          turno: vista.turno ?? vista.asiento ?? 0,
        },
        { profundidad, maxNodos, desempate: g },
      );
      const accion =
        acciones.find((a) => a.tipo === 'poner' && a.casilla === casilla) ?? acciones[0]!;
      return { accion, azar: g.estado() };
    },
  };
}

/**
 * IA básica del Reversi (spec ia-jugadores): busca unas pocas jugadas por delante valorando
 * esquinas, bordes y movilidad. Solo usa su vista.
 */
export const iaReversiBasica = agenteReversi('reversi-basica', PROFUNDIDAD_REVERSI_NORMAL, 8_000);

/** IA difícil del Reversi (spec niveles-ia): la misma búsqueda, más honda. */
export const iaReversiDificil = agenteReversi(
  'reversi-dificil',
  PROFUNDIDAD_REVERSI_DIFICIL,
  4_000,
);
