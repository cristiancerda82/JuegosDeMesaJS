import { Generador } from '../baraja/azar';
import {
  LINEAS_MOLINO,
  PUNTOS_MOLINO,
  SIN_MOLINO_TABLAS,
  VECINOS_MOLINO,
  type AccionMolino,
  type VistaMolino,
} from '../juegos/molino';
import { igualesJSON } from '../motor/json';
import type { Agente } from './agente';
import { GANADA, mejorJugada, type Busqueda } from './alfa-beta';

/** Pesos de la valoración (design de juego-molino, decisión 3). */
const FICHA = 30;
const MOLINO = 8;
const CASI = 6;
const MOVILIDAD = 1;

/** Posición de la búsqueda: dueño de cada punto (-1 libre), fichas por poner y quién quita. */
interface Posicion {
  readonly puntos: Int8Array;
  readonly porPoner: readonly [number, number];
  readonly turno: number;
  readonly quitando: boolean;
  readonly volar: boolean;
  readonly sinMolino: number;
}

/** Jugada de la búsqueda: [tipo, a, b] con tipo 0 poner, 1 mover y 2 quitar. */
type Jugada = readonly [0 | 1 | 2, number, number];

const lineasDe: readonly (readonly (readonly number[])[])[] = Array.from(
  { length: PUNTOS_MOLINO },
  (_, p) => LINEAS_MOLINO.filter((l) => l.includes(p)),
);

const enMolino = (puntos: Int8Array, p: number) => {
  const d = puntos[p]!;
  return d !== -1 && lineasDe[p]!.some((l) => l.every((q) => puntos[q] === d));
};

const cuenta = (puntos: Int8Array, a: number) => {
  let n = 0;
  for (let i = 0; i < PUNTOS_MOLINO; i++) if (puntos[i] === a) n++;
  return n;
};

const fichas = (p: Posicion, a: number) => cuenta(p.puntos, a) + p.porPoner[a]!;
const vuela = (p: Posicion, a: number) =>
  p.volar && p.porPoner[a] === 0 && cuenta(p.puntos, a) === 3;

function jugadas(p: Posicion): Jugada[] {
  const { puntos, turno } = p;
  if (p.quitando) {
    const suyas: number[] = [];
    for (let i = 0; i < PUNTOS_MOLINO; i++) if (puntos[i] === 1 - turno) suyas.push(i);
    const libres = suyas.filter((i) => !enMolino(puntos, i));
    return (libres.length > 0 ? libres : suyas).map((i) => [2, i, 0] as Jugada);
  }
  const resultado: Jugada[] = [];
  if (p.porPoner[turno]! > 0) {
    for (let i = 0; i < PUNTOS_MOLINO; i++) if (puntos[i] === -1) resultado.push([0, i, 0]);
  } else {
    const volando = vuela(p, turno);
    for (let d = 0; d < PUNTOS_MOLINO; d++) {
      if (puntos[d] !== turno) continue;
      const destinos = volando
        ? Array.from({ length: PUNTOS_MOLINO }, (_, i) => i)
        : VECINOS_MOLINO[d]!;
      for (const h of destinos) if (puntos[h] === -1) resultado.push([1, d, h]);
    }
  }
  // Primero las que forman molino: se poda más.
  const forma = (j: Jugada) => {
    const copia = puntos.slice();
    if (j[0] === 1) copia[j[1]] = -1;
    const destino = j[0] === 0 ? j[1] : j[2];
    copia[destino] = turno;
    return enMolino(copia, destino) ? 1 : 0;
  };
  return resultado.sort((a, b) => forma(b) - forma(a));
}

function aplicar(p: Posicion, j: Jugada): Posicion {
  const puntos = p.puntos.slice();
  if (j[0] === 2) {
    puntos[j[1]] = -1;
    return { ...p, puntos, quitando: false, turno: 1 - p.turno };
  }
  const destino = j[0] === 0 ? j[1] : j[2];
  if (j[0] === 1) puntos[j[1]] = -1;
  puntos[destino] = p.turno;
  const porPoner =
    j[0] === 0
      ? (p.porPoner.map((n, a) => (a === p.turno ? n - 1 : n)) as [number, number])
      : p.porPoner;
  const molino = enMolino(puntos, destino);
  return {
    ...p,
    puntos,
    porPoner,
    quitando: molino,
    turno: molino ? p.turno : 1 - p.turno,
    sinMolino: molino ? 0 : j[0] === 1 ? p.sinMolino + 1 : p.sinMolino,
  };
}

/** Pasos posibles de `a` a puntos vecinos libres. */
function pasos(puntos: Int8Array, a: number): number {
  let n = 0;
  for (let d = 0; d < PUNTOS_MOLINO; d++) {
    if (puntos[d] !== a) continue;
    for (const h of VECINOS_MOLINO[d]!) if (puntos[h] === -1) n++;
  }
  return n;
}

function valorar(p: Posicion, a: number): number {
  let valor = FICHA * (fichas(p, a) - fichas(p, 1 - a));
  for (const l of LINEAS_MOLINO) {
    let mias = 0;
    let suyas = 0;
    let libres = 0;
    for (const q of l) {
      const d = p.puntos[q];
      if (d === a) mias++;
      else if (d === -1) libres++;
      else suyas++;
    }
    if (mias === 3) valor += MOLINO;
    else if (suyas === 3) valor -= MOLINO;
    else if (mias === 2 && libres === 1) valor += CASI;
    else if (suyas === 2 && libres === 1) valor -= CASI;
  }
  // La movilidad cuenta solo los pasos a puntos vecinos: con 3 fichas se vuela a cualquier
  // sitio, y contar esos vuelos taparía que el rival ha perdido una ficha.
  if (p.porPoner[0] === 0 && p.porPoner[1] === 0) {
    valor += MOVILIDAD * (pasos(p.puntos, a) - pasos(p.puntos, 1 - a));
  }
  return valor;
}

const BUSQUEDA_MOLINO: Busqueda<Posicion, Jugada> = {
  jugadas: (p) => (BUSQUEDA_MOLINO.terminal(p) !== null ? [] : jugadas(p)),
  aplicar,
  terminal(p) {
    if (p.quitando) return null;
    if (fichas(p, p.turno) < 3) return -GANADA;
    if (fichas(p, 1 - p.turno) < 3) return GANADA;
    if (p.porPoner[p.turno] === 0 && jugadas(p).length === 0) return -GANADA;
    if (p.sinMolino >= SIN_MOLINO_TABLAS) return 0;
    return null;
  },
  valorar: (p) => valorar(p, p.turno),
  // Tras hacer molino, el mismo jugador quita.
  repite: (_antes, despues) => despues.quitando,
};

function aJugada(a: AccionMolino): Jugada {
  if (a.tipo === 'poner') return [0, a.punto, 0];
  if (a.tipo === 'quitar') return [2, a.punto, 0];
  return [1, a.desde, a.hasta];
}

function agenteMolino(
  id: string,
  profundidad: number,
  maxNodos: number,
): Agente<VistaMolino, AccionMolino> {
  return {
    id,
    decidir(vista, acciones, azar) {
      if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
      if (acciones.length === 1) return { accion: acciones[0]!, azar };
      const g = new Generador(azar);
      const turno = vista.turno ?? vista.asiento ?? 0;
      const j = mejorJugada(
        BUSQUEDA_MOLINO,
        {
          puntos: Int8Array.from(vista.puntos, (d) => (d === null ? -1 : d)),
          porPoner: [vista.porPoner[0]!, vista.porPoner[1]!],
          turno,
          quitando: vista.quitando === turno,
          volar: vista.config.volar,
          sinMolino: vista.sinMolino,
        },
        { profundidad, maxNodos, desempate: g },
      );
      const accion = acciones.find((a) => igualesJSON(aJugada(a), j)) ?? acciones[0]!;
      return { accion, azar: g.estado() };
    },
  };
}

export const PROFUNDIDAD_MOLINO_NORMAL = 3;
export const PROFUNDIDAD_MOLINO_DIFICIL = 5;

/**
 * IA básica del Molino (spec ia-jugadores): busca unas pocas jugadas por delante valorando
 * fichas, molinos, molinos a medio hacer y movilidad. Solo usa su vista.
 */
export const iaMolinoBasica = agenteMolino('molino-basica', PROFUNDIDAD_MOLINO_NORMAL, 6_000);

/** IA difícil del Molino (spec niveles-ia): la misma búsqueda, más honda. */
export const iaMolinoDificil = agenteMolino('molino-dificil', PROFUNDIDAD_MOLINO_DIFICIL, 3_500);
