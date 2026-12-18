/**
 * Jeson Mor (Los Nueve Caballos): el juego mongol de sólo caballos. Tablero
 * liso de 9×9, sin rey y sin jaque —la primera variante de todo el catálogo
 * sin ningún concepto de pieza real—: cada bando arranca con nueve caballos,
 * uno en cada casilla de su propia fila trasera, y nada más.
 *
 * El caballo reutiliza el tipo `CABALLO` tal cual —mismo movimiento, mismo
 * valor de CPU, misma silueta—: es, literalmente, un caballo de ajedrez
 * clásico. `jugadasLegalesDe` es el movimiento crudo del caballo, sin ningún
 * filtro: no hay ningún rey propio que proteger.
 *
 * Se gana de dos formas: (1) llevar un caballo propio a la casilla central
 * y, en un turno futuro, moverlo fuera de ahí sin que lo hayan capturado
 * antes —una condición sobre el ORIGEN de la jugada que se acaba de hacer,
 * resuelta en `jugar`, ya que una posición final no dice por sí sola si la
 * pieza llegó ahí en esta jugada o hace diez—; o (2) capturar todas las
 * piezas del rival —una condición de posición pura, en `condicionDeVictoria`—.
 * Un bando con piezas en el tablero pero sin ninguna jugada legal también
 * pierde (detalle tomado de Fairy-Stockfish, que Wikipedia no menciona).
 *
 * `partida.motivo` guarda, una sola vez, por qué terminó la partida —'centro',
 * 'captura' o 'sin-jugadas'—, para que `motivoDelFinal` lo cuente en el cartel:
 * a diferencia de casi cualquier otro motivo de esta sesión, no se puede
 * derivar mirando sólo la posición final.
 *
 * Sin rey, esta variante también rompe una asunción implícita de
 * `main-plano.js`/`cpu.js`, que leen `enJaque`/`partida.coronando` para
 * cualquier variante sin condición: se exportan los stubs que hacen falta
 * (`enJaque` siempre `false`, `coronando` siempre `null`, `CORONACIONES`
 * vacía, `coronar` que tira si alguna vez se lo llama).
 */

import { casillasDeSalto, SALTOS_DE_CABALLO } from '../saltos.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezasReemplazando, piezasSinLaDe, siguienteBando,
} from '../partida.js';

const ANCHO = 9;
const ALTO = 9;
const CENTRO = Object.freeze({ columna: 4, fila: 4 }); // e5

function caballo(c) {
  return casillasDeSalto(c.tablero, c.piezaEn, c.origen, SALTOS_DE_CABALLO, c.bando);
}

const PIEZAS = Object.freeze({ CABALLO: caballo });

// ------------------------------------------------------------ posición inicial
function filaDe(bando, fila) {
  return Array.from({ length: ANCHO }, (_, columna) => ({ tipo: 'CABALLO', bando, columna, fila }));
}

const POSICION_INICIAL = Object.freeze([
  ...filaDe('BLANCO', 0),
  ...filaDe('NEGRO', ALTO - 1),
]);

// -------------------------------------------------------------------- jugadas
/** El movimiento crudo del caballo: sin jaque, sin ningún rey propio que proteger. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada) return [];
  return jugadasDe(partida, pieza);
}

function enCasilla(pieza, casilla) {
  return pieza.columna === casilla.columna && pieza.fila === casilla.fila;
}

/** Si a `bando` no le queda ninguna pieza, o le quedan pero ninguna tiene ninguna jugada legal. */
function condicionDeVictoria(partida) {
  const bando = partida.turno;
  const piezasPropias = partida.piezas.filter((p) => p.bando === bando);
  if (piezasPropias.length === 0) {
    return { acabada: true, ganador: siguienteBando(partida.variante, bando), motivo: 'captura' };
  }
  const tieneJugada = piezasPropias.some((p) => jugadasLegalesDe(partida, p).length > 0);
  if (!tieneJugada) {
    return { acabada: true, ganador: siguienteBando(partida.variante, bando), motivo: 'sin-jugadas' };
  }
  return { acabada: false, ganador: null, motivo: null };
}

/**
 * Mueve `pieza` a `destino`. Si `pieza` estaba en la casilla central antes de
 * moverse, su bando gana de inmediato —sin llegar a `condicionDeVictoria`—;
 * si no, se evalúa la posición resultante de siempre.
 */
export function jugar(partida, pieza, destino) {
  const dejaElCentro = enCasilla(pieza, CENTRO);
  const sinLaCapturada = piezasSinLaDe(partida.piezas, destino.columna, destino.fila);
  const piezas = piezasReemplazando(sinLaCapturada, pieza.id, { columna: destino.columna, fila: destino.fila });
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = {
    ...partida, piezas, coronando: null, turno,
  };
  if (dejaElCentro) {
    return {
      ...provisional, acabada: true, ganador: pieza.bando, motivo: 'centro',
    };
  }
  const { acabada, ganador, motivo } = condicionDeVictoria(provisional);
  return {
    ...provisional, acabada, ganador, motivo,
  };
}

// ------------------------------------------------------- interfaz genérica
/** No hay ningún rey en Jeson Mor: nunca hay jaque. */
export function enJaque() {
  return false;
}

export const CORONACIONES = Object.freeze([]);

/** Jeson Mor no corona nunca: si alguna vez se llama, es un error de integración. */
export function coronar() {
  throw new Error('Jeson Mor no corona ninguna pieza.');
}

const MOTIVO_DEL_FINAL = Object.freeze({
  centro: 'llegó al centro y lo dejó',
  captura: 'capturó todas las piezas rivales',
  'sin-jugadas': 'se quedó sin jugadas',
});

/** El motivo del final, para el cartel: cuál de las tres formas de terminar ocurrió. */
function motivoDelFinal(partida) {
  return MOTIVO_DEL_FINAL[partida.motivo] ?? null;
}

export const VARIANTE_JESON_MOR = Object.freeze({
  id: 'JESON_MOR',
  ancho: ANCHO,
  alto: ALTO,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria,
  motivoDelFinal,
});

/** Arma Jeson Mor con los 18 caballos en sus dos filas traseras. */
export function crearPartida() {
  return {
    ...crearPartidaGenerica(VARIANTE_JESON_MOR),
    coronando: null,
    motivo: null,
  };
}

export { piezaEn } from '../partida.js';
