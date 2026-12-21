import { Generador } from '../baraja/azar';
import {
  aplicarPasosPlakoto,
  ATRAPADA,
  FICHAS_PLAKOTO,
  FUERA_RIVAL_PLAKOTO,
  girarPlakoto,
  relativaPlakoto,
  SALIDA_PLAKOTO,
  turnosPlakoto,
  type AccionPlakoto,
  type RelativaPlakoto,
  type VistaPlakoto,
} from '../juegos/plakoto';
import type { Agente } from './agente';

// ── Valoración (design de juego-plakoto, decisión 5) ─────────────────────────

/** Valor de cada pip de ventaja en la carrera. */
const PIP = 1.5;
/** Ventaja de tener la tirada, en las mismas unidades (unos 4 pips). */
const TIRADA = 6;
/** Una ficha atrapada: lo que vale siempre y lo que suma cada punto que le queda hasta casa. */
const ATRAPADA_BASE = 30;
const ATRAPADA_PIP = 3;
const PUNTO_CASA = 10;
const PUNTO_FUERA = 5;
const BLOQUEO = 12;
/** Una partida ganada, en estas unidades: la madre vale dos. */
const PARTIDA = 100;
/** Peso de la madre del rival a tiro: el rival mueve antes y puede ponerla a salvo. */
const MADRE_RIVAL = 0.4;
/** Valor de las posiciones ganadas: por encima de cualquier valoración. */
const GANADA = 10_000;

/** Para cada distancia de 1 a 24, cuántas de las 36 tiradas la alcanzan (sin contar bloqueos). */
const TIROS: readonly number[] = (() => {
  const tiros = new Array<number>(25).fill(0);
  for (let a = 1; a <= 6; a++) {
    for (let b = 1; b <= 6; b++) {
      const alcanza = new Set<number>([a, b, a + b]);
      if (a === b) [3 * a, 4 * a].forEach((d) => alcanza.add(d));
      for (const d of alcanza) if (d <= 24) tiros[d]!++;
    }
  }
  return tiros;
})();

/** Pips propios y del rival, con las fichas atrapadas. */
export function pipsRelativosPlakoto(r: RelativaPlakoto): [number, number] {
  let propios = 0;
  let rival = 0;
  for (let i = 1; i <= 24; i++) {
    const v = r[i]!;
    if (v > 0) propios += v * i;
    else if (v < 0) rival -= v * (25 - i);
    const a = r[ATRAPADA + i]!;
    if (a === 1) propios += i;
    else if (a === -1) rival += 25 - i;
  }
  return [propios, rival];
}

/** Si las fichas ya se han cruzado: nadie puede atrapar a nadie. */
export function contactoPlakoto(r: RelativaPlakoto): boolean {
  let propiaMasAlta = 0;
  for (let i = 24; i >= 1; i--)
    if (r[i]! > 0 || r[ATRAPADA + i] === 1) {
      propiaMasAlta = i;
      break;
    }
  let rivalMasBaja = 25;
  for (let i = 1; i <= 24; i++)
    if (r[i]! < 0 || r[ATRAPADA + i] === -1) {
      rivalMasBaja = i;
      break;
    }
  return propiaMasAlta > rivalMasBaja;
}

/** Si el punto i es de ese lado (`signo` 1 los propios): dos fichas o una que atrapa. */
const hecho = (r: RelativaPlakoto, i: number, signo: 1 | -1) =>
  r[i]! * signo >= 2 || (r[i]! * signo === 1 && r[ATRAPADA + i] === -signo);

/** Puntos hechos y bloqueo más largo de un lado. */
function estructura(r: RelativaPlakoto, signo: 1 | -1): number {
  let valor = 0;
  let racha = 0;
  let mejor = 0;
  for (let k = 1; k <= 24; k++) {
    // El punto k contado desde la casa de ese lado.
    const i = signo === 1 ? k : 25 - k;
    if (hecho(r, i, signo)) {
      valor += k <= 6 ? PUNTO_CASA : PUNTO_FUERA;
      racha++;
      mejor = Math.max(mejor, racha);
    } else racha = 0;
  }
  if (mejor >= 3) valor += BLOQUEO * (mejor - 2);
  return valor;
}

/**
 * Cuántas de las 36 tiradas del lado que no es `signo` llegan al punto `i` desde alguna de sus
 * fichas libres (las del rival suben en la numeración propia; las propias bajan).
 */
function tirosHasta(r: RelativaPlakoto, i: number, atacante: 1 | -1): number {
  let tiros = 0;
  if (atacante === -1) {
    for (let j = 1; j < i; j++) if (r[j]! < 0) tiros = Math.max(tiros, TIROS[i - j]!);
  } else {
    for (let j = i + 1; j <= 24; j++) if (r[j]! > 0) tiros = Math.max(tiros, TIROS[j - i]!);
  }
  return tiros;
}

/**
 * Valor de la posición para el lado propio cuando le toca mover al rival: positivo, mejor. En
 * centésimas de partida aproximadas.
 */
export function valorarPlakoto(r: RelativaPlakoto): number {
  if (r[SALIDA_PLAKOTO] === FICHAS_PLAKOTO) return GANADA;
  if (r[FUERA_RIVAL_PLAKOTO] === FICHAS_PLAKOTO) return -GANADA;
  const [propios, rival] = pipsRelativosPlakoto(r);
  if (!contactoPlakoto(r)) return PIP * (rival - propios) - TIRADA;
  let valor = PIP * (rival - propios);
  valor += estructura(r, 1) - estructura(r, -1);
  for (let i = 1; i <= 24; i++) {
    // Las atrapadas: cuanto más lejos de su casa, peor para su dueño.
    const a = r[ATRAPADA + i]!;
    if (a === 1) valor -= ATRAPADA_BASE + ATRAPADA_PIP * i;
    else if (a === -1) valor += ATRAPADA_BASE + ATRAPADA_PIP * (25 - i);
    // Fichas propias solas que el rival puede atrapar en su tirada.
    if (r[i] === 1 && a === 0) {
      const tiros = tirosHasta(r, i, -1);
      if (tiros === 0) continue;
      const perdida = i === 24 ? 2 * PARTIDA : ATRAPADA_BASE + ATRAPADA_PIP * i;
      valor -= (tiros / 36) * perdida;
    }
  }
  // La madre del rival (sola en el punto 1 propio) a tiro de las fichas propias.
  if (r[1] === -1 && r[ATRAPADA + 1] === 0) {
    valor += MADRE_RIVAL * (tirosHasta(r, 1, 1) / 36) * 2 * PARTIDA;
  }
  return valor - TIRADA;
}

/** Puntos esperados de la partida (de −2 a 2) para el lado propio si le toca tirar. */
export function esperanzaPlakoto(r: RelativaPlakoto): number {
  // Valorada desde el rival, cuando le toca mover al lado propio: ya cuenta la tirada.
  const v = valorarPlakoto(girarPlakoto(r));
  const p = 1 / (1 + Math.exp(v / 25));
  return 2 * p - 1;
}

// ── Elegir el turno ──────────────────────────────────────────────────────────

/** El mejor turno de quien mueve desde `r` con los `dados`: la madre antes que nada. */
function mejorTurno(
  r: RelativaPlakoto,
  dados: readonly number[],
): { posicion: RelativaPlakoto; madre: boolean } {
  let mejor = { posicion: r, madre: false };
  let valor = -Infinity;
  for (const t of turnosPlakoto(r, dados)) {
    if (t.madre) return { posicion: t.posicion, madre: true };
    const v = valorarPlakoto(t.posicion);
    if (v > valor) {
      valor = v;
      mejor = { posicion: t.posicion, madre: false };
    }
  }
  return mejor;
}

/** Candidatas que la difícil simula, simulaciones por candidata y medias jugadas de cada una. */
export const CANDIDATAS_DIFICIL_PLAKOTO = 3;
export const SIMULACIONES_DIFICIL_PLAKOTO = 36;
export const MEDIAS_JUGADAS_DIFICIL_PLAKOTO = 4;

/**
 * Puntos esperados para el lado propio desde `tras` (le toca al rival): se juegan unas medias
 * jugadas con la política de la normal, con la tirada `primera` del rival (de 0 a 35) y el resto
 * de los dados de `g`, y se estima la posición final.
 */
function simular(tras: RelativaPlakoto, primera: number, g: Generador): number {
  let r = girarPlakoto(tras);
  let propia = false;
  for (let k = 0; k < MEDIAS_JUGADAS_DIFICIL_PLAKOTO; k++) {
    const dados =
      k === 0
        ? [Math.floor(primera / 6) + 1, (primera % 6) + 1]
        : [g.enteroHasta(6) + 1, g.enteroHasta(6) + 1];
    const t = mejorTurno(r, dados);
    r = t.posicion;
    let puntos = 0;
    if (t.madre) puntos = 2;
    else if (r[SALIDA_PLAKOTO] === FICHAS_PLAKOTO) puntos = r[FUERA_RIVAL_PLAKOTO]! > 0 ? 1 : 2;
    if (puntos > 0) return propia ? puntos : -puntos;
    r = girarPlakoto(r);
    propia = !propia;
  }
  const e = esperanzaPlakoto(r);
  return propia ? e : -e;
}

function elegirTurno(
  r: RelativaPlakoto,
  acciones: readonly AccionPlakoto[],
  dificil: boolean,
  g: Generador,
): AccionPlakoto {
  const valoradas = acciones.map((a, i) => {
    const pasos = a.tipo === 'mover' ? a.pasos : [];
    const tras = aplicarPasosPlakoto(r, pasos);
    // El ruido mínimo deshace los empates de forma reproducible.
    const valor = tras.madre ? Infinity : valorarPlakoto(tras.posicion) + g.enteroHasta(1000) / 1e6;
    return { i, tras: tras.posicion, valor };
  });
  valoradas.sort((x, y) => y.valor - x.valor);
  const primera = valoradas[0]!;
  if (!dificil || valoradas.length === 1 || primera.valor >= GANADA) return acciones[primera.i]!;
  // Todas las candidatas se simulan con los mismos dados: las 36 primeras tiradas del rival y,
  // después, la misma secuencia del generador.
  const semilla = g.estado();
  let mejor = primera;
  let mejorValor = -Infinity;
  for (const v of valoradas.slice(0, CANDIDATAS_DIFICIL_PLAKOTO)) {
    const dados = new Generador(semilla);
    let total = 0;
    for (let s = 0; s < SIMULACIONES_DIFICIL_PLAKOTO; s++) total += simular(v.tras, s % 36, dados);
    if (total > mejorValor) {
      mejorValor = total;
      mejor = v;
    }
  }
  return acciones[mejor.i]!;
}

function agentePlakoto(id: string, dificil: boolean): Agente<VistaPlakoto, AccionPlakoto> {
  return {
    id,
    decidir(vista, acciones, azar) {
      if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
      if (acciones.length === 1) return { accion: acciones[0]!, azar };
      const g = new Generador(azar);
      const yo = vista.turno ?? vista.asiento ?? 0;
      const accion = elegirTurno(relativaPlakoto(vista, yo), acciones, dificil, g);
      return { accion, azar: g.estado() };
    },
  };
}

/**
 * IA básica del Plakoto (spec ia-jugadores): elige la forma de jugar los dados que deja la
 * posición mejor valorada (carrera, fichas atrapadas, fichas solas a tiro, puntos hechos y madres)
 * y atrapa la madre del rival siempre que puede.
 */
export const iaPlakotoBasica = agentePlakoto('plakoto-basica', false);

/**
 * IA difícil del Plakoto (spec niveles-ia): simula las mejores candidatas de la normal unas medias
 * jugadas, con todas las primeras tiradas del rival, y elige la que más puntos gana.
 */
export const iaPlakotoDificil = agentePlakoto('plakoto-dificil', true);
