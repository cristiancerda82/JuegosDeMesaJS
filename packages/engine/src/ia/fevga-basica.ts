import { Generador } from '../baraja/azar';
import {
  aplicarPasosFevga,
  FICHAS_FEVGA,
  FUERA_RIVAL_FEVGA,
  girarFevga,
  puntoDelOtroFevga,
  relativaFevga,
  SALIDA_FEVGA,
  turnosFevga,
  type AccionFevga,
  type RelativaFevga,
  type VistaFevga,
} from '../juegos/fevga';
import type { Agente } from './agente';

// ── Valoración (design de juego-fevga, decisión 5) ───────────────────────────

/** Valor de cada pip de ventaja en la carrera. */
const PIP = 1.5;
/** Ventaja de tener la tirada, en las mismas unidades (unos 4 pips). */
const TIRADA = 6;
/** Un punto propio en el camino del rival, delante de alguna de sus fichas. */
const PUNTO_CAMINO = 3;
/** Lo que suma además si está a tiro de dado (a 6 puntos o menos) de alguna ficha del rival. */
const PUNTO_CERCA = 5;
/** Por cada punto seguido de más en una racha de 3 o más puntos en el camino del rival. */
const RACHA = 8;
/** Cada ficha que sigue en el punto 24: aún no ha empezado a correr y estorba poco. */
const PILA = 1;
/** Valor de las posiciones ganadas: por encima de cualquier valoración. */
const GANADA = 10_000;

/** Pips propios y del rival. */
export function pipsRelativosFevga(r: RelativaFevga): [number, number] {
  let propios = 0;
  let rival = 0;
  for (let i = 1; i <= 24; i++) {
    const v = r[i]!;
    if (v > 0) propios += v * i;
    else if (v < 0) rival -= v * puntoDelOtroFevga(i);
  }
  return [propios, rival];
}

/**
 * Lo que estorban los puntos de un lado (`signo` 1 los propios) en el camino del otro: los que
 * están delante de su ficha más atrasada, más si están cerca de alguna y si van seguidos.
 */
function bloqueo(r: RelativaFevga, signo: 1 | -1): number {
  // `punto(q)`: el valor en el punto q del camino del otro lado (en su numeración).
  const punto = (q: number) => (signo === 1 ? r[puntoDelOtroFevga(q)]! : r[q]!);
  let atrasada = 0;
  for (let q = 24; q >= 1; q--) {
    if (punto(q) * signo < 0) {
      atrasada = q;
      break;
    }
  }
  let valor = 0;
  let racha = 0;
  let distancia = 99;
  // Se recorre el camino del otro de atrás hacia delante, mirando lo lejos de su última ficha.
  for (let q = atrasada - 1; q >= 1; q--) {
    distancia = punto(q + 1) * signo < 0 ? 1 : distancia + 1;
    if (punto(q) * signo > 0) {
      valor += PUNTO_CAMINO + (distancia <= 6 ? PUNTO_CERCA : 0);
      racha++;
      if (racha >= 3) valor += RACHA;
    } else racha = 0;
  }
  return valor;
}

/** Si las fichas aún pueden estorbarse: alguna ficha de un lado tiene delante alguna del otro. */
export function contactoFevga(r: RelativaFevga): boolean {
  return bloqueoPosible(r, 1) || bloqueoPosible(r, -1);
}

function bloqueoPosible(r: RelativaFevga, signo: 1 | -1): boolean {
  const punto = (q: number) => (signo === 1 ? r[puntoDelOtroFevga(q)]! : r[q]!);
  let otro = false;
  for (let q = 24; q >= 1; q--) {
    if (punto(q) * signo < 0) otro = true;
    else if (otro && punto(q) * signo > 0) return true;
  }
  return false;
}

/**
 * Valor de la posición para el lado propio cuando le toca mover al rival: positivo, mejor. En
 * centésimas de partida aproximadas.
 */
export function valorarFevga(r: RelativaFevga): number {
  if (r[SALIDA_FEVGA] === FICHAS_FEVGA) return GANADA;
  if (r[FUERA_RIVAL_FEVGA] === FICHAS_FEVGA) return -GANADA;
  const [propios, rival] = pipsRelativosFevga(r);
  let valor = PIP * (rival - propios);
  if (contactoFevga(r)) {
    valor += bloqueo(r, 1) - bloqueo(r, -1);
    // Las fichas que siguen en el punto de salida de cada uno (el 12 propio es el 24 del rival).
    valor += PILA * (Math.min(0, r[12]!) * -1 - Math.max(0, r[24]!));
  }
  return valor - TIRADA;
}

/** Puntos esperados de la partida (de −2 a 2) para el lado propio si le toca tirar. */
export function esperanzaFevga(r: RelativaFevga): number {
  // Valorada desde el rival, cuando le toca mover al lado propio: ya cuenta la tirada.
  const v = valorarFevga(girarFevga(r));
  const p = 1 / (1 + Math.exp(v / 25));
  return 2 * p - 1;
}

// ── Elegir el turno ──────────────────────────────────────────────────────────

/** El mejor turno de quien mueve desde `r` con los `dados`, o la misma posición si no puede. */
function mejorTurno(r: RelativaFevga, dados: readonly number[]): RelativaFevga {
  let mejor = r;
  let valor = -Infinity;
  for (const t of turnosFevga(r, dados)) {
    const v = valorarFevga(t.posicion);
    if (v > valor) {
      valor = v;
      mejor = t.posicion;
    }
  }
  return mejor;
}

/** Candidatas que la difícil simula, simulaciones por candidata y medias jugadas de cada una. */
export const CANDIDATAS_DIFICIL_FEVGA = 3;
export const SIMULACIONES_DIFICIL_FEVGA = 36;
export const MEDIAS_JUGADAS_DIFICIL_FEVGA = 4;

/**
 * Puntos esperados para el lado propio desde `tras` (le toca al rival): se juegan unas medias
 * jugadas con la política de la normal, con la tirada `primera` del rival (de 0 a 35) y el resto
 * de los dados de `g`, y se estima la posición final.
 */
function simular(tras: RelativaFevga, primera: number, g: Generador): number {
  let r = girarFevga(tras);
  let propia = false;
  for (let k = 0; k < MEDIAS_JUGADAS_DIFICIL_FEVGA; k++) {
    const dados =
      k === 0
        ? [Math.floor(primera / 6) + 1, (primera % 6) + 1]
        : [g.enteroHasta(6) + 1, g.enteroHasta(6) + 1];
    r = mejorTurno(r, dados);
    if (r[SALIDA_FEVGA] === FICHAS_FEVGA) {
      const puntos = r[FUERA_RIVAL_FEVGA]! > 0 ? 1 : 2;
      return propia ? puntos : -puntos;
    }
    r = girarFevga(r);
    propia = !propia;
  }
  const e = esperanzaFevga(r);
  return propia ? e : -e;
}

function elegirTurno(
  r: RelativaFevga,
  acciones: readonly AccionFevga[],
  dificil: boolean,
  g: Generador,
): AccionFevga {
  const valoradas = acciones.map((a, i) => {
    const tras = aplicarPasosFevga(r, a.tipo === 'mover' ? a.pasos : []);
    // El ruido mínimo deshace los empates de forma reproducible.
    return { i, tras, valor: valorarFevga(tras) + g.enteroHasta(1000) / 1e6 };
  });
  valoradas.sort((x, y) => y.valor - x.valor);
  const primera = valoradas[0]!;
  if (!dificil || valoradas.length === 1 || primera.valor >= GANADA) return acciones[primera.i]!;
  // Todas las candidatas se simulan con los mismos dados: las 36 primeras tiradas del rival y,
  // después, la misma secuencia del generador.
  const semilla = g.estado();
  let mejor = primera;
  let mejorValor = -Infinity;
  for (const v of valoradas.slice(0, CANDIDATAS_DIFICIL_FEVGA)) {
    const dados = new Generador(semilla);
    let total = 0;
    for (let s = 0; s < SIMULACIONES_DIFICIL_FEVGA; s++) total += simular(v.tras, s % 36, dados);
    if (total > mejorValor) {
      mejorValor = total;
      mejor = v;
    }
  }
  return acciones[mejor.i]!;
}

function agenteFevga(id: string, dificil: boolean): Agente<VistaFevga, AccionFevga> {
  return {
    id,
    decidir(vista, acciones, azar) {
      if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
      if (acciones.length === 1) return { accion: acciones[0]!, azar };
      const g = new Generador(azar);
      const yo = vista.turno ?? vista.asiento ?? 0;
      const accion = elegirTurno(relativaFevga(vista, yo), acciones, dificil, g);
      return { accion, azar: g.estado() };
    },
  };
}

/**
 * IA básica del Fevga (spec ia-jugadores): elige la forma de jugar los dados que deja la posición
 * mejor valorada (la carrera y los puntos que estorban el camino de cada uno).
 */
export const iaFevgaBasica = agenteFevga('fevga-basica', false);

/**
 * IA difícil del Fevga (spec niveles-ia): simula las mejores candidatas de la normal unas medias
 * jugadas, con todas las primeras tiradas del rival, y elige la que más puntos gana.
 */
export const iaFevgaDificil = agenteFevga('fevga-dificil', true);
