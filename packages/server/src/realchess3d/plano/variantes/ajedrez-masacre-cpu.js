/**
 * La CPU de Ajedrez Masacre: copia de `plano/cpu.js` que importa el
 * movimiento legal, `jugar`, `piezaEn` y la coronación de `ajedrez-masacre.js`
 * en vez de `ajedrez-estandar.js`.
 *
 * `plano/cpu.js` no recibe esas funciones como parámetro: las importa
 * directamente de `ajedrez-estandar.js` (ver su propia cabecera), así que
 * reutilizarla tal cual haría que la CPU viera las jugadas legales de Ajedrez
 * Clásico, sin la captura obligatoria de esta variante —podría ofrecer una
 * jugada que no captura cuando la regla exige capturar—. El resto de la
 * lógica —cómo puntúa una jugada, cómo elige entre las mejores— es idéntico:
 * no necesita saber nada de la captura obligatoria, sólo ver la lista de
 * jugadas legales correcta. Ver el `design.md` de `ajedrez-masacre` por qué
 * se duplica en vez de generalizar la CPU compartida.
 */

import {
  coronar, jugadasLegalesDe, jugar, piezaEn,
} from './ajedrez-masacre.js';

/** Lo que vale cada pieza, en peones, para decidir. Sin rey en esta variante, `VALOR.REY` nunca se usa. */
const VALOR = Object.freeze({ PEON: 1, CABALLO: 3, ALFIL: 3, TORRE: 5, DAMA: 9, REY: 1000 });

/** En qué corona la CPU si nadie le dice qué coronaciones tiene la variante: la lista de siempre, dama primero. Sin peón en esta variante, nunca se usa. */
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
 * Lo que vale una jugada: lo que come —con el bono de coronar en la primera
 * opción de `coronaciones`, si corona—, menos lo que arriesga si la pieza que
 * llega queda al alcance de un enemigo. Dar jaque mate vale infinito, por
 * encima de cualquier otra cosa.
 */
export function puntuar(partida, { pieza, destino }, coronaciones = CORONACIONES_POR_DEFECTO) {
  const comida = piezaEn(partida, destino.columna, destino.fila);
  let ganado = comida === null ? 0 : VALOR[comida.tipo];
  let tras = jugar(partida, pieza, destino);
  if (tras.coronando !== null) {
    const tipo = elegirCoronacion(coronaciones);
    ganado += VALOR[tipo] - VALOR.PEON;
    tras = coronar(tras, tipo);
  }
  if (tras.acabada && tras.ganador === pieza.bando) return Infinity;
  const llegada = piezaConId(tras.piezas, pieza.id);
  if (llegada === null) return ganado; // no debería pasar: la pieza propia no se captura a sí misma
  return quedaAlAlcance(tras, llegada) ? ganado - VALOR[llegada.tipo] : ganado;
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
