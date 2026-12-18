/**
 * La CPU de Ajedrez Pierde-Gana: qué jugada hace un bando que no lleva nadie.
 *
 * Copia de `plano/cpu.js` que apunta sus cuatro importaciones —
 * `jugadasLegalesDe`, `jugar`, `piezaEn`, `coronarPieza`— a
 * `ajedrez-pierde-gana.js` en vez de `ajedrez-estandar.js`: mismo motivo que
 * `ajedrez-masacre-cpu.js` (ver su cabecera y el `design.md` de esta
 * variante), `plano/cpu.js` no recibe esas funciones como parámetro.
 *
 * `puntuar` sí cambia, no sólo sus importaciones: la puntuación de
 * `plano/cpu.js` suma lo que la jugada captura y resta el valor de la propia
 * pieza si queda al alcance de un rival, porque en ajedrez normal ganar
 * material es bueno y perderlo es malo. Acá el objetivo está invertido —gana
 * quien se queda sin piezas—, así que capturar no aporta nada (reduce las
 * piezas del rival, no las propias) y quedar al alcance del rival sí aporta
 * (es una oportunidad de que la captura obligatoria le saque a este bando una
 * pieza en su próximo turno): se quita el primer término y se invierte el
 * signo del segundo. Ver el `design.md` de esta variante para el razonamiento
 * completo.
 */

import { coronar, jugadasLegalesDe, jugar } from './ajedrez-pierde-gana.js';

/** Lo que vale cada pieza, en peones, para decidir. */
const VALOR = Object.freeze({ PEON: 1, CABALLO: 3, ALFIL: 3, TORRE: 5, DAMA: 9, REY: 1000 });

/** En qué corona la CPU si nadie le dice qué coronaciones tiene la variante: la lista de siempre, dama primero. */
const CORONACIONES_POR_DEFECTO = Object.freeze(['DAMA', 'TORRE', 'ALFIL', 'CABALLO']);

/** En qué corona la CPU: siempre en la primera opción de `coronaciones`, sin preguntar. */
export function elegirCoronacion(coronaciones = CORONACIONES_POR_DEFECTO) {
  return coronaciones[0];
}

function piezaConId(piezas, id) {
  return piezas.find((pieza) => pieza.id === id) ?? null;
}

/** Todas las jugadas del bando en turno: cada pieza que mueve con cada uno de sus destinos legales. */
export function jugadasDe(partida) {
  if (partida.acabada || partida.coronando !== null) return [];
  return partida.piezas
    .filter((pieza) => pieza.bando === partida.turno)
    .flatMap((pieza) => jugadasLegalesDe(partida, pieza).map((destino) => ({ pieza, destino })));
}

/** Si alguna pieza rival puede llegar, en su jugada, a la casilla de `pieza`. */
function quedaAlAlcance(partida, pieza) {
  return partida.piezas.some((otra) => otra.bando !== pieza.bando
    && jugadasLegalesDe(partida, otra).some((d) => d.columna === pieza.columna && d.fila === pieza.fila));
}

/**
 * Lo que vale una jugada: capturar no suma nada —reduce las piezas del
 * rival, no las propias—; quedar al alcance de un rival tras la jugada suma
 * el valor de la propia pieza expuesta —es una oportunidad de perderla en la
 * próxima captura obligatoria del rival, y perder piezas es el objetivo—.
 * Ganar la partida con esta misma jugada vale infinito, por encima de
 * cualquier otra cosa.
 */
export function puntuar(partida, { pieza, destino }, coronaciones = CORONACIONES_POR_DEFECTO) {
  let tras = jugar(partida, pieza, destino);
  if (tras.coronando !== null) tras = coronar(tras, elegirCoronacion(coronaciones));
  if (tras.acabada && tras.ganador === pieza.bando) return Infinity;
  const llegada = piezaConId(tras.piezas, pieza.id);
  if (llegada === null) return 0; // no debería pasar: la pieza propia no se captura a sí misma
  return quedaAlAlcance(tras, llegada) ? VALOR[llegada.tipo] : 0;
}

/**
 * La jugada que hace la CPU con el bando en turno, o `null` si no tiene ninguna.
 *
 * Entre las de más puntuación, elige con `azar` —inyectable para que las
 * pruebas puedan fijarlo—: en la misma posición no hace siempre lo mismo.
 *
 * @param {object} partida
 * @param {{ azar?: () => number, coronaciones?: string[] }} [opciones]
 * @returns {{ pieza: object, destino: {columna: number, fila: number} } | null}
 */
export function elegirJugada(partida, { azar = Math.random, coronaciones = CORONACIONES_POR_DEFECTO } = {}) {
  const jugadas = jugadasDe(partida);
  if (jugadas.length === 0) return null;
  let mejor = -Infinity;
  let empatadas = [];
  for (const jugada of jugadas) {
    const puntos = puntuar(partida, jugada, coronaciones);
    if (puntos > mejor) {
      mejor = puntos;
      empatadas = [jugada];
    } else if (puntos === mejor) {
      empatadas.push(jugada);
    }
  }
  return empatadas[Math.min(empatadas.length - 1, Math.floor(azar() * empatadas.length))];
}
