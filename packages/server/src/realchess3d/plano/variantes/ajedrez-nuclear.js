/**
 * Ajedrez Nuclear (Atómico): el movimiento del ajedrez estándar —de
 * `ajedrez-estandar.js`, igual que en `ajedrez-clasico.js`— más una mecánica
 * propia: cada captura hace explotar el destino y su vecindad, y se gana
 * volando al rey rival en vez de (sólo) por jaque mate.
 *
 * Lo que cambia respecto a Ajedrez Clásico, todo por la explosión:
 * - `piezasTrasJugada` quita, además de lo que quitaría una captura normal,
 *   la pieza que capturó —sea cual sea, también un peón— y toda pieza que no
 *   sea peón en el bloque de 3×3 casillas centrado en el destino de la jugada,
 *   como en el Atomic de siempre.
 * - Con los dos reyes pegados ninguno está en jaque: capturar a uno volaría al
 *   otro también.
 * - Ningún rey amenaza ninguna casilla (`casillasAmenazadasPor`): capturar
 *   siempre volaría al rey que captura, así que nunca es una amenaza real; los
 *   dos reyes pueden quedar adyacentes.
 * - Una jugada que vuela al rey rival es legal aunque deje al propio rey en
 *   jaque, porque la partida termina ahí mismo; volarse el propio rey nunca es
 *   legal (`jugadasLegalesDe`).
 * - La condición de victoria mira primero si al bando en turno le falta el
 *   rey; si no, es el mismo jaque mate / ahogado de siempre.
 *
 * Ver el `design.md` de este change por qué se traza la línea ahí, y
 * `specs/ajedrez-nuclear/spec.md` por el comportamiento exacto.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { mismaCasilla } from '../tablero.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezaEn, piezasReemplazando, piezasSinLaDe, siguienteBando,
} from '../partida.js';
import {
  CORONACIONES, PIEZAS, POSICION_INICIAL_ESTANDAR, ULTIMA_FILA, anotarTablas, casillasAmenazadasPorPeon, coronarPieza, huellaDePosicion,
} from './ajedrez-estandar.js';

export { CORONACIONES };

// -------------------------------------------------------------- amenazas
/** Lo que amenaza una pieza: igual que Ajedrez Clásico, salvo que un rey nunca amenaza nada. */
function casillasAmenazadasPor(partida, pieza) {
  if (pieza.tipo === 'REY') return [];
  if (pieza.tipo === 'PEON') {
    return casillasAmenazadasPorPeon(
      { ancho: partida.variante.ancho, alto: partida.variante.alto, esAgujero: partida.variante.esAgujero },
      pieza,
    );
  }
  return jugadasDe(partida, pieza);
}

function estaAtacada(partida, columna, fila, porBando) {
  return partida.piezas.some((pieza) => pieza.bando === porBando
    && casillasAmenazadasPor(partida, pieza).some((c) => c.columna === columna && c.fila === fila));
}

// -------------------------------------------------------------------- jaque
function reyDe(piezas, bando) {
  return piezas.find((pieza) => pieza.tipo === 'REY' && pieza.bando === bando) ?? null;
}

function enJaqueConPiezas(piezas, bando, variante) {
  const rey = reyDe(piezas, bando);
  if (rey === null) return false;
  const rival = siguienteBando(variante, bando);
  // Reyes pegados: ninguno está en jaque. Capturar a uno haría explotar también al otro, el del que
  // captura, y volarse el propio rey nunca es legal.
  const reyRival = reyDe(piezas, rival);
  if (reyRival !== null && Math.abs(reyRival.columna - rey.columna) <= 1 && Math.abs(reyRival.fila - rey.fila) <= 1) {
    return false;
  }
  const partidaMinima = { variante, piezas, alPaso: null };
  return piezas.some((pieza) => pieza.bando === rival
    && casillasAmenazadasPor(partidaMinima, pieza).some((c) => c.columna === rey.columna && c.fila === rey.fila));
}

/** Si el rey de `bando` está en jaque en esta partida. */
export function enJaque(partida, bando) {
  return enJaqueConPiezas(partida.piezas, bando, partida.variante);
}

// ----------------------------------------- la mecánica de una jugada (sin turno)
function piezaEnDeLista(piezas, columna, fila) {
  return piezas.find((pieza) => pieza.columna === columna && pieza.fila === fila) ?? null;
}

function esEnroque(pieza, destino) {
  return pieza.tipo === 'REY' && Math.abs(destino.columna - pieza.columna) === 2;
}

function esCapturaAlPaso(partida, pieza, destino) {
  return pieza.tipo === 'PEON' && destino.columna !== pieza.columna && piezaEn(partida, destino.columna, destino.fila) === null;
}

function esCaptura(partida, pieza, destino) {
  return piezaEn(partida, destino.columna, destino.fila) !== null || esCapturaAlPaso(partida, pieza, destino);
}

/**
 * La explosión: de `piezas`, se queda con las que están fuera del bloque de
 * 3×3 casillas centrado en `centro`, más los peones vecinos —son inmunes a la
 * onda expansiva—. La pieza capturada ya se quitó antes de llegar acá, y la
 * que capturó explota siempre, también si es un peón, como en el Atomic.
 */
function explotar(piezas, centro, idDeLaQueCaptura) {
  return piezas.filter((pieza) => {
    if (pieza.id === idDeLaQueCaptura) return false;
    const dentroDelRadio = Math.abs(pieza.columna - centro.columna) <= 1 && Math.abs(pieza.fila - centro.fila) <= 1;
    return !dentroDelRadio || pieza.tipo === 'PEON';
  });
}

/**
 * Las piezas después de mover `pieza` a `destino`: captura, enroque (mueve la
 * torre) y captura al paso incluidos, igual que Ajedrez Clásico — y, si la
 * jugada capturó algo, la explosión resultante.
 */
function piezasTrasJugada(partida, pieza, destino) {
  const captura = esCaptura(partida, pieza, destino);
  let piezas = piezasSinLaDe(partida.piezas, destino.columna, destino.fila);
  if (esCapturaAlPaso(partida, pieza, destino)) piezas = piezasSinLaDe(piezas, destino.columna, pieza.fila);
  piezas = piezasReemplazando(piezas, pieza.id, { columna: destino.columna, fila: destino.fila, seMovio: true });
  if (esEnroque(pieza, destino)) {
    const alLadoDelRey = destino.columna > pieza.columna;
    const columnaTorreOrigen = alLadoDelRey ? partida.variante.ancho - 1 : 0;
    const columnaTorreDestino = alLadoDelRey ? destino.columna - 1 : destino.columna + 1;
    const torre = piezaEnDeLista(piezas, columnaTorreOrigen, pieza.fila);
    if (torre !== null) piezas = piezasReemplazando(piezas, torre.id, { columna: columnaTorreDestino, fila: pieza.fila, seMovio: true });
  }
  // El enroque no es una captura: nunca dispara la explosión, aunque mueva dos piezas.
  if (captura) piezas = explotar(piezas, destino, pieza.id);
  return piezas;
}

// ----------------------------------------------------------------- enroque
function destinosDeEnroque(partida, rey) {
  if (rey.seMovio || enJaque(partida, rey.bando)) return [];
  const { ancho } = partida.variante;
  const rival = siguienteBando(partida.variante, rey.bando);
  const resultado = [];
  for (const alLadoDelRey of [true, false]) {
    const columnaTorre = alLadoDelRey ? ancho - 1 : 0;
    const torre = piezaEn(partida, columnaTorre, rey.fila);
    if (torre === null || torre.tipo !== 'TORRE' || torre.bando !== rey.bando || torre.seMovio) continue;
    const paso = alLadoDelRey ? 1 : -1;
    const columnasEntre = [];
    for (let c = rey.columna + paso; c !== columnaTorre; c += paso) columnasEntre.push(c);
    if (!columnasEntre.every((c) => piezaEn(partida, c, rey.fila) === null)) continue;
    const columnasQuePasa = [rey.columna + paso, rey.columna + 2 * paso];
    if (columnasQuePasa.every((c) => !estaAtacada(partida, c, rey.fila, rival))) {
      resultado.push({ columna: rey.columna + 2 * paso, fila: rey.fila });
    }
  }
  return resultado;
}

// -------------------------------------------------------------- jugadas legales
/**
 * Las jugadas legales de `pieza`: sus candidatas, con tres reglas sobre el
 * resultado —piezas ya con la explosión resuelta—, en este orden: si vuela al
 * rey rival, es legal sin mirar nada más porque la partida ya terminó; si se
 * volaría el propio rey, nunca es legal; si no, no puede dejar al propio rey
 * en jaque, igual que Ajedrez Clásico.
 */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada || partida.coronando !== null) return [];
  const candidatas = [...jugadasDe(partida, pieza)];
  if (pieza.tipo === 'REY') candidatas.push(...destinosDeEnroque(partida, pieza));
  const rival = siguienteBando(partida.variante, pieza.bando);
  return candidatas.filter((destino) => {
    const piezasTrasLaJugada = piezasTrasJugada(partida, pieza, destino);
    if (reyDe(piezasTrasLaJugada, rival) === null) return true;
    if (reyDe(piezasTrasLaJugada, pieza.bando) === null) return false;
    return !enJaqueConPiezas(piezasTrasLaJugada, pieza.bando, partida.variante);
  });
}

/** Si `destino` es una de las jugadas legales de `pieza`. */
export function sePuede(partida, pieza, destino) {
  return jugadasLegalesDe(partida, pieza).some((c) => mismaCasilla(c, destino));
}

function tieneJugadas(partida, bando) {
  return partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
}

/**
 * Gana quien vuela al rey rival; si a nadie le falta el rey, jaque mate si no
 * hay jugadas y el rey en turno está en jaque, ahogado —tablas— si no hay
 * jugadas y no lo está.
 */
function condicionDeVictoria(partida) {
  const bando = partida.turno;
  const rival = siguienteBando(partida.variante, bando);
  if (reyDe(partida.piezas, bando) === null) return { acabada: true, ganador: rival };
  if (tieneJugadas(partida, bando)) return { acabada: false, ganador: null };
  if (enJaque(partida, bando)) return { acabada: true, ganador: rival };
  return { acabada: true, ganador: null };
}

export const VARIANTE_AJEDREZ_NUCLEAR = Object.freeze({
  id: 'AJEDREZ_NUCLEAR',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_ESTANDAR,
  condicionDeVictoria,
});

/** Arma Ajedrez Nuclear en su posición inicial. */
export function crearPartida() {
  const base = crearPartidaGenerica(VARIANTE_AJEDREZ_NUCLEAR);
  const sinHistoria = { ...base, alPaso: null, coronando: null };
  return { ...sinHistoria, jugadasSinCambio: 0, repeticiones: [huellaDePosicion(sinHistoria)] };
}

/**
 * Mueve `pieza` a `destino`. No valida que sea legal — eso lo decide
 * `jugadasLegalesDe` o `sePuede`, antes de llamar aquí, igual que en el motor
 * genérico.
 *
 * Si la jugada corona un peón, la partida queda con `coronando` puesto y **sin
 * pasar el turno**: hace falta llamar a `coronar` con la pieza elegida para
 * que la jugada termine de verdad. Coronar no es una captura, así que nunca
 * dispara ninguna explosión.
 */
export function jugar(partida, pieza, destino) {
  const alPasoTrasEsteMovimiento = pieza.tipo === 'PEON' && Math.abs(destino.fila - pieza.fila) === 2
    ? { columna: pieza.columna, fila: (pieza.fila + destino.fila) / 2 }
    : null;
  const piezas = piezasTrasJugada(partida, pieza, destino);
  // Un peón que llega capturando a la última fila explota con lo que capturó: no queda nada que coronar.
  const sigueAhi = piezaEnDeLista(piezas, destino.columna, destino.fila) !== null;
  if (pieza.tipo === 'PEON' && destino.fila === ULTIMA_FILA[pieza.bando] && sigueAhi) {
    return { ...partida, piezas, alPaso: null, coronando: piezaEnDeLista(piezas, destino.columna, destino.fila) };
  }
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = { ...partida, piezas, alPaso: alPasoTrasEsteMovimiento, coronando: null, turno };
  const { acabada, ganador } = partida.variante.condicionDeVictoria(provisional);
  const irreversible = pieza.tipo === 'PEON' || piezas.length < partida.piezas.length;
  return anotarTablas({ ...provisional, acabada, ganador }, irreversible);
}

export { piezaEn };

/** Corona el peón que estaba esperando en el tipo elegido, y recién ahí pasa el turno. */
export const coronar = coronarPieza;
