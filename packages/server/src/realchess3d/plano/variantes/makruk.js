/**
 * Makruk (ajedrez tailandés): reutiliza casi entero el motor estándar —el jaque
 * mate y el ahogado son exactamente los del ajedrez, y la torre, el caballo, el
 * rey y el peón se mueven igual—, y sólo dos piezas se apartan.
 *
 * La **semilla** (met) se mueve una casilla en diagonal: la Wikipedia dice que es
 * «essentially the same as the ferz in shatranj», así que se implementa con ese
 * mismo tipo, `FERZ`, reutilizando su silueta y su valor sin ningún cambio de
 * infraestructura. El **khon** (el «noble») se mueve una casilla en cualquiera de
 * las cuatro diagonales, o una casilla al frente —cinco destinos, nunca a los
 * costados ni derecho hacia atrás—, como el general de plata del shōgi: es un
 * tipo nuevo, con su propia silueta y su propio valor.
 *
 * La posición inicial NO es un espejo vertical: el rey y la semilla van cruzados
 * entre los dos bandos —el rey de Blancas en d1 frente a la semilla de Negras en
 * d8, y viceversa en la columna e—, mientras el resto comparte columna. Por eso
 * las dos filas traseras se escriben tal cual, sin usar el módulo de mini ajedrez.
 * Los ocho peones de cada bando arrancan en la tercera y la sexta fila, no en la
 * segunda y la séptima, con dos filas vacías en el medio en vez de cuatro.
 *
 * El peón avanza una sola casilla, sin captura al paso ni enroque. Corona sin
 * elegir, siempre en semilla, al llegar a la fila donde arrancaron los peones del
 * rival —la sexta para Blancas, la tercera para Negras—, no en el borde del
 * tablero: por eso este módulo no puede reutilizar el `jugar` del motor estándar,
 * que tiene esa fila fija, y escribe el suyo apoyado en `piezasTrasJugada`.
 *
 * No se implementan las reglas de conteo (Counting rules): un mecanismo de
 * tablas por lentitud, con una cuenta de jugadas a discreción del jugador en
 * desventaja, mucho más complejo que cualquier regla del catálogo y sin ninguna
 * pista de que haga falta.
 */

import {
  PIEZAS as PIEZAS_ESTANDAR, condicionDeVictoria, crearPartidaEstandar, enJaque, jugadasLegalesDe, piezaEn,
  piezasTrasJugada, sePuede, AVANCE,
} from './ajedrez-estandar.js';
import { casillasDeSalto } from '../saltos.js';
import { siguienteBando as siguienteBandoDeVariante } from '../partida.js';

const DIAGONALES_DE_UNA = Object.freeze([[1, 1], [1, -1], [-1, 1], [-1, -1]]);

const PIEZAS = Object.freeze({
  TORRE: PIEZAS_ESTANDAR.TORRE,
  CABALLO: PIEZAS_ESTANDAR.CABALLO,
  REY: PIEZAS_ESTANDAR.REY,
  PEON: PIEZAS_ESTANDAR.PEON,
  FERZ: (c) => casillasDeSalto(c.tablero, c.piezaEn, c.origen, DIAGONALES_DE_UNA, c.bando),
  KHON: (c) => casillasDeSalto(c.tablero, c.piezaEn, c.origen, [...DIAGONALES_DE_UNA, [0, AVANCE[c.bando]]], c.bando),
});

// a..h: torre, caballo, khon, {rey|semilla}, {semilla|rey}, khon, caballo, torre — el rey y la semilla van
// cruzados entre los dos bandos; el resto comparte columna.
const FILA_BLANCA = Object.freeze(['TORRE', 'CABALLO', 'KHON', 'REY', 'FERZ', 'KHON', 'CABALLO', 'TORRE']);
const FILA_NEGRA = Object.freeze(['TORRE', 'CABALLO', 'KHON', 'FERZ', 'REY', 'KHON', 'CABALLO', 'TORRE']);

const FILA_PEON = Object.freeze({ BLANCO: 2, NEGRO: 5 });
const FILA_CORONACION = Object.freeze({ BLANCO: 5, NEGRO: 2 });

function filaTraseraDe(bando, fila, piezas) {
  return piezas.map((tipo, columna) => ({
    tipo, bando, columna, fila, seMovio: tipo === 'REY',
  }));
}
function peonesDe(bando) {
  return Array.from({ length: 8 }, (_, columna) => ({
    tipo: 'PEON', bando, columna, fila: FILA_PEON[bando], seMovio: true,
  }));
}

const POSICION_INICIAL = Object.freeze([
  ...filaTraseraDe('BLANCO', 0, FILA_BLANCA), ...peonesDe('BLANCO'),
  ...peonesDe('NEGRO'), ...filaTraseraDe('NEGRO', 7, FILA_NEGRA),
]);

export const VARIANTE_MAKRUK = Object.freeze({
  id: 'MAKRUK',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria,
});

export const CORONACIONES = Object.freeze(['FERZ']);

/** Arma Makruk en su posición inicial. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_MAKRUK);
}

/**
 * Mueve `pieza` a `destino`. Un peón que llega a la fila de coronación de su
 * bando —la de salida de los peones rivales, no el borde del tablero— corona
 * solo, en semilla, sin dejar la partida a la espera de una elección.
 */
export function jugar(partida, pieza, destino) {
  const piezas = piezasTrasJugada(partida, pieza, destino);
  if (pieza.tipo === 'PEON' && destino.fila === FILA_CORONACION[pieza.bando]) {
    const llegada = piezas.find((p) => p.id === pieza.id);
    return coronar({ ...partida, piezas, alPaso: null, coronando: llegada }, 'FERZ');
  }
  const turno = siguienteBandoDeVariante(partida.variante, partida.turno);
  const provisional = {
    ...partida, piezas, alPaso: null, coronando: null, turno,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

/** Corona la pieza que espera —siempre en `'FERZ'`, la única entrada de `CORONACIONES`— y pasa el turno. */
export function coronar(partida, tipo) {
  const piezas = partida.piezas.map((p) => (p.id === partida.coronando.id ? { ...p, tipo } : p));
  const turno = siguienteBandoDeVariante(partida.variante, partida.turno);
  const provisional = {
    ...partida, piezas, coronando: null, turno,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

export {
  enJaque, jugadasLegalesDe, piezaEn, sePuede,
};
