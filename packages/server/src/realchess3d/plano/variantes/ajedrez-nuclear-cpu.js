/**
 * La CPU de Ajedrez Nuclear: qué jugada hace un bando que no lleva nadie.
 *
 * Mismo espíritu que `plano/cpu.js` —un ply, sin mirar más allá—, pero con
 * otra cuenta: ahí "lo que come" es la pieza en el destino; acá una captura
 * puede llevarse puestas piezas propias de más valor que lo capturado, así
 * que se puntúa por el saldo neto de material, propio y rival, antes y
 * después de resolver la jugada —ya con cualquier explosión incluida—. No es
 * una generalización de `plano/cpu.js` para que sirva a las dos variantes:
 * ver el `design.md` de este change por qué se prefiere una reimplementación
 * corta antes que arriesgar el comportamiento ya probado de esa CPU.
 */

import { coronar, jugadasLegalesDe, jugar } from './ajedrez-nuclear.js';

/** Lo que vale cada pieza, en peones. El rey no se cuenta como material: sólo importa si sigue en el tablero. */
const VALOR = Object.freeze({ PEON: 1, CABALLO: 3, ALFIL: 3, TORRE: 5, DAMA: 9 });

/** En qué corona la CPU: siempre dama, sin preguntar. */
export const CORONACION_DE_LA_CPU = 'DAMA';
export const elegirCoronacion = () => CORONACION_DE_LA_CPU;

/** Todas las jugadas del bando en turno: cada pieza que mueve con cada uno de sus destinos legales. */
export function jugadasDe(partida) {
  if (partida.acabada || partida.coronando !== null) return [];
  return partida.piezas
    .filter((pieza) => pieza.bando === partida.turno)
    .flatMap((pieza) => jugadasLegalesDe(partida, pieza).map((destino) => ({ pieza, destino })));
}

/** El material de `bando` en `piezas`: la suma de lo que vale cada pieza suya que no sea el rey. */
function valorDe(piezas, bando) {
  return piezas
    .filter((pieza) => pieza.bando === bando && pieza.tipo !== 'REY')
    .reduce((total, pieza) => total + VALOR[pieza.tipo], 0);
}

/**
 * Lo que vale una jugada: cuánto material rival se pierde menos cuánto
 * material propio se pierde, comparando antes y después de resolverla —la
 * explosión, si la hay, ya está adentro de las dos cuentas—. Volar al rey
 * rival vale infinito, por encima de cualquier otra cosa.
 */
export function puntuar(partida, { pieza, destino }) {
  const rival = partida.variante.bandos.find((bando) => bando !== pieza.bando);
  let tras = jugar(partida, pieza, destino);
  if (tras.coronando !== null) tras = coronar(tras, CORONACION_DE_LA_CPU);
  if (tras.acabada && tras.ganador === pieza.bando) return Infinity;
  const materialRivalPerdido = valorDe(partida.piezas, rival) - valorDe(tras.piezas, rival);
  const materialPropioPerdido = valorDe(partida.piezas, pieza.bando) - valorDe(tras.piezas, pieza.bando);
  return materialRivalPerdido - materialPropioPerdido;
}

/**
 * La jugada que hace la CPU con el bando en turno, o `null` si no tiene ninguna.
 *
 * Entre las de más puntuación, elige con `azar` —inyectable para que las
 * pruebas puedan fijarlo—: en la misma posición no hace siempre lo mismo.
 *
 * @param {object} partida
 * @param {{ azar?: () => number }} [opciones]
 * @returns {{ pieza: object, destino: {columna: number, fila: number} } | null}
 */
export function elegirJugada(partida, { azar = Math.random } = {}) {
  const jugadas = jugadasDe(partida);
  if (jugadas.length === 0) return null;
  let mejor = -Infinity;
  let empatadas = [];
  for (const jugada of jugadas) {
    const puntos = puntuar(partida, jugada);
    if (puntos > mejor) {
      mejor = puntos;
      empatadas = [jugada];
    } else if (puntos === mejor) {
      empatadas.push(jugada);
    }
  }
  return empatadas[Math.min(empatadas.length - 1, Math.floor(azar() * empatadas.length))];
}
