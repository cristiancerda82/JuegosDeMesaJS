import { Generador } from '../baraja/azar';
import {
  aplicarPasos,
  BARRA,
  BARRA_RIVAL,
  girar,
  relativa,
  turnosBackgammon,
  type AccionBackgammon,
  type Relativa,
  type VistaBackgammon,
} from '../juegos/backgammon';
import type { Asiento } from '../motor/contrato';
import type { Agente } from './agente';

// ── Valoración (design de juego-backgammon, decisión 5) ─────────────────────

/** Valor de cada pip de ventaja en la carrera. */
const PIP = 1.5;
/** Ventaja de tener la tirada, en las mismas unidades (unos 4 pips). */
const TIRADA = 6;
const PUNTO_CASA = 18;
const PUNTO_BUENO = 6;
const PUNTO_FUERA = 4;
const BLOQUEO = 12;
const EN_BARRA = 25;
const RIESGO_BASE = 15;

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

/** Si las fichas ya se han cruzado: nadie puede comer a nadie. */
export function contactoBackgammon(r: Relativa): boolean {
  let propiaMasAlta = r[BARRA]! > 0 ? 25 : 0;
  if (propiaMasAlta === 0)
    for (let i = 24; i >= 1; i--)
      if (r[i]! > 0) {
        propiaMasAlta = i;
        break;
      }
  let rivalMasBaja = r[BARRA_RIVAL]! > 0 ? 0 : 25;
  if (rivalMasBaja === 25)
    for (let i = 1; i <= 24; i++)
      if (r[i]! < 0) {
        rivalMasBaja = i;
        break;
      }
  return propiaMasAlta > rivalMasBaja;
}

/** Pips propios y del rival. */
export function pipsRelativos(r: Relativa): [number, number] {
  let propios = r[BARRA]! * 25;
  let rival = r[BARRA_RIVAL]! * 25;
  for (let i = 1; i <= 24; i++) {
    const v = r[i]!;
    if (v > 0) propios += v * i;
    else if (v < 0) rival -= v * (25 - i);
  }
  return [propios, rival];
}

/** Puntos hechos y bloqueo más largo de un lado (`signo` 1 los propios, −1 los del rival). */
function estructura(r: Relativa, signo: 1 | -1): number {
  let valor = 0;
  let racha = 0;
  let mejor = 0;
  for (let k = 1; k <= 24; k++) {
    // El punto k contado desde la casa de ese lado.
    const i = signo === 1 ? k : 25 - k;
    const hecho = r[i]! * signo >= 2;
    if (hecho) {
      valor +=
        k <= 6
          ? PUNTO_CASA + (k >= 4 ? PUNTO_BUENO : 0)
          : k === 7
            ? PUNTO_CASA - PUNTO_BUENO
            : PUNTO_FUERA;
      racha++;
      mejor = Math.max(mejor, racha);
    } else racha = 0;
  }
  if (mejor >= 3) valor += BLOQUEO * (mejor - 2);
  return valor;
}

/**
 * Valor de la posición para el lado propio cuando le toca mover al rival: positivo, mejor. En
 * centésimas de partida aproximadas.
 */
export function valorarBackgammon(r: Relativa): number {
  const [propios, rival] = pipsRelativos(r);
  if (!contactoBackgammon(r)) return PIP * (rival - propios) - TIRADA;
  let valor = PIP * (rival - propios);
  valor += estructura(r, 1) - estructura(r, -1);
  valor += EN_BARRA * (r[BARRA_RIVAL]! - r[BARRA]!);
  // Fichas solas que el rival puede comer en su tirada: pierden lo recorrido.
  let rivalMasBaja = r[BARRA_RIVAL]! > 0 ? 0 : 25;
  if (rivalMasBaja === 25)
    for (let i = 1; i <= 24; i++)
      if (r[i]! < 0) {
        rivalMasBaja = i;
        break;
      }
  for (let i = rivalMasBaja + 1; i <= 24; i++) {
    if (r[i] !== 1) continue;
    let tiros = 0;
    for (let j = rivalMasBaja; j < i; j++) {
      const desdeRival = j === 0 ? r[BARRA_RIVAL]! > 0 : r[j]! < 0;
      if (desdeRival) tiros = Math.max(tiros, TIROS[i - j]!);
    }
    valor -= (tiros / 36) * (RIESGO_BASE + PIP * (25 - i));
  }
  return valor - TIRADA;
}

/** Probabilidad estimada de ganar la partida para el lado propio si le toca tirar. */
export function probabilidadBackgammon(r: Relativa): number {
  const [propios, rival] = pipsRelativos(r);
  if (!contactoBackgammon(r)) {
    const x = (rival - propios + 4) / Math.sqrt(propios + rival + 1);
    return 1 / (1 + Math.exp(-1.6 * x));
  }
  // `valorar` cuenta como si tirara el rival: se le quita la ventaja de la tirada.
  return 1 / (1 + Math.exp(-(valorarBackgammon(r) + 2 * TIRADA) / 20));
}

// ── Elegir el turno ──────────────────────────────────────────────────────────

/** La posición tras el mejor turno de quien mueve desde `r` con los `dados` (o `r` si no puede). */
function mejorTurno(r: Relativa, dados: readonly number[]): Relativa {
  let mejor = r;
  let valor = -Infinity;
  for (const t of turnosBackgammon(r, dados)) {
    const v = valorarBackgammon(t.posicion);
    if (v > valor) {
      valor = v;
      mejor = t.posicion;
    }
  }
  return mejor;
}

/** Candidatas que la difícil simula, simulaciones por candidata y medias jugadas de cada una. */
export const CANDIDATAS_DIFICIL = 5;
export const SIMULACIONES_DIFICIL = 36;
export const MEDIAS_JUGADAS_DIFICIL = 6;

/**
 * Probabilidad de ganar para el lado propio desde `tras` (le toca al rival): se juegan unas medias
 * jugadas con la política de la normal, con la tirada `primera` del rival (de 0 a 35) y el resto
 * de los dados de `g`, y se estima la posición final.
 */
function simular(tras: Relativa, primera: number, g: Generador): number {
  let r = girar(tras);
  let propia = false;
  for (let k = 0; k < MEDIAS_JUGADAS_DIFICIL; k++) {
    const dados =
      k === 0
        ? [Math.floor(primera / 6) + 1, (primera % 6) + 1]
        : [g.enteroHasta(6) + 1, g.enteroHasta(6) + 1];
    r = mejorTurno(r, dados);
    if (r[0] === 15) return propia ? 1 : 0;
    r = girar(r);
    propia = !propia;
  }
  const p = probabilidadBackgammon(r);
  return propia ? p : 1 - p;
}

function elegirTurno(
  r: Relativa,
  acciones: readonly AccionBackgammon[],
  dificil: boolean,
  g: Generador,
): AccionBackgammon {
  const valoradas = acciones.map((a, i) => {
    const pasos = a.tipo === 'mover' ? a.pasos : [];
    const tras = aplicarPasos(r, pasos).posicion;
    // El ruido mínimo deshace los empates de forma reproducible.
    return { i, tras, valor: valorarBackgammon(tras) + g.enteroHasta(1000) / 1e6 };
  });
  valoradas.sort((x, y) => y.valor - x.valor);
  if (!dificil || valoradas.length === 1) return acciones[valoradas[0]!.i]!;
  // Todas las candidatas se simulan con los mismos dados: las 36 primeras tiradas del rival y,
  // después, la misma secuencia del generador.
  const semilla = g.estado();
  let mejor = valoradas[0]!;
  let mejorValor = -Infinity;
  for (const v of valoradas.slice(0, CANDIDATAS_DIFICIL)) {
    const dados = new Generador(semilla);
    let total = 0;
    for (let s = 0; s < SIMULACIONES_DIFICIL; s++) total += simular(v.tras, s % 36, dados);
    if (total > mejorValor) {
      mejorValor = total;
      mejor = v;
    }
  }
  return acciones[mejor.i]!;
}

// ── Cubo ─────────────────────────────────────────────────────────────────────

/** Por debajo no se dobla; por encima, en una posición con contacto, se juega por el gammon. */
const DOBLAR = 0.7;
const DEMASIADO_BUENA = 0.9;
const ACEPTAR = 0.25;

function quiereDoblar(vista: VistaBackgammon, yo: Asiento, r: Relativa): boolean {
  const p = probabilidadBackgammon(r);
  if (p < DOBLAR) return false;
  if (p > DEMASIADO_BUENA && contactoBackgammon(r)) return false;
  // Si al rival le basta con ganar esta partida doblada para el match, solo con mucha ventaja.
  const rival = 1 - yo;
  const total = vista.config.puntos;
  const valor = vista.cubo.valor;
  const regala =
    vista.marcador[rival]! + 2 * valor >= total && vista.marcador[rival]! + valor < total;
  return !regala || p >= 0.8;
}

function quiereAceptar(vista: VistaBackgammon, yo: Asiento, r: Relativa): boolean {
  // Si rechazar pierde el match, se acepta siempre.
  const rival = 1 - yo;
  if (vista.marcador[rival]! + vista.cubo.valor >= vista.config.puntos) return true;
  return 1 - probabilidadBackgammon(girar(r)) >= ACEPTAR;
}

function agenteBackgammon(id: string, dificil: boolean): Agente<VistaBackgammon, AccionBackgammon> {
  return {
    id,
    decidir(vista, acciones, azar) {
      if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
      if (acciones.length === 1) return { accion: acciones[0]!, azar };
      const g = new Generador(azar);
      const yo = vista.turno ?? vista.asiento ?? 0;
      const r = relativa(vista, yo);
      let accion: AccionBackgammon;
      if (vista.fase === 'tirar') {
        accion = quiereDoblar(vista, yo, r) ? { tipo: 'doblar' } : { tipo: 'tirar' };
      } else if (vista.fase === 'doble') {
        accion = quiereAceptar(vista, yo, r) ? { tipo: 'aceptar' } : { tipo: 'rechazar' };
      } else {
        accion = elegirTurno(r, acciones, dificil, g);
      }
      return { accion, azar: g.estado() };
    },
  };
}

/**
 * IA básica del Backgammon (spec ia-jugadores): elige la forma de jugar los dados que deja la
 * posición mejor valorada (carrera, fichas solas, puntos hechos, bloqueos y barra) y decide el
 * cubo con su estimación de ganar y el marcador del match.
 */
export const iaBackgammonBasica = agenteBackgammon('backgammon-basica', false);

/**
 * IA difícil del Backgammon (spec niveles-ia): simula las mejores candidatas de la normal unas
 * medias jugadas, con todas las primeras tiradas del rival, y elige la que más partidas gana.
 */
export const iaBackgammonDificil = agenteBackgammon('backgammon-dificil', true);
