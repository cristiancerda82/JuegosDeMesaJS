/**
 * La CPU de Ajedrez para 4 Jugadores: qué jugada hace un bando que no lleva nadie.
 *
 * Mismo espíritu de un solo paso que `plano/cpu.js` —mira cada jugada legal, prefiere la de mejor ganancia
 * material y evita dejar la pieza que mueve al alcance de un rival—, pero con su propia tabla de valores: la
 * tabla de puntos de esta variante no coincide con la genérica de `cpu.js` (acá el alfil vale 5, como la torre,
 * no 3), así que reutilizar esa heurística directamente haría que la CPU subestimara sus propios alfiles. Suma
 * además un bono grande por eliminar a un rival —jaque mate o ahogado—, aunque no sea todavía el final de la
 * partida. No evalúa el bono de jaque múltiple de la propia variante al elegir jugada —ver `design.md`—: la
 * regla se aplica igual, porque vive en `jugar`, compartida entre humano y CPU; sólo la elección de jugada de
 * la CPU no la persigue a propósito.
 */

import { jugadasLegalesDe, jugar, piezaEn } from './ajedrez-4-jugadores-compartido.js';

/** La tabla de puntos de la fuente, calcada de la de la propia variante (ver su `PUNTOS_POR_TIPO`). */
const VALOR = Object.freeze({
  PEON: 1, CABALLO: 3, ALFIL: 5, TORRE: 5, DAMA: 9,
});

/** Cuánto vale, para la CPU, una pieza capturable: una dama coronada de un peón vale como un peón, no como una dama. */
function valorDeCaptura(pieza) {
  if (pieza.tipo === 'DAMA' && pieza.promovida) return 1;
  return VALOR[pieza.tipo];
}

/** Lo que vale cualquier tipo, para `main-plano.js`: no se corona por elección en esta variante, pero se expone igual por consistencia. */
export function valorDe(tipo) {
  const valor = VALOR[tipo];
  if (valor === undefined) throw new RangeError(`La CPU de Ajedrez para 4 Jugadores no tiene valor para «${tipo}».`);
  return valor;
}

export const CORONACIONES = Object.freeze([]);
/** Esta variante corona en dama automáticamente, nunca por elección: esto nunca debería llamarse. */
export function elegirCoronacion() {
  throw new Error('Ajedrez para 4 Jugadores corona en dama automáticamente, nunca por elección.');
}

/** Todas las jugadas del bando en turno: cada pieza que mueve con cada uno de sus destinos legales. */
export function jugadasDe(partida) {
  if (partida.acabada) return [];
  return partida.piezas
    .filter((pieza) => pieza.bando === partida.turno)
    .flatMap((pieza) => jugadasLegalesDe(partida, pieza).map((destino) => ({ pieza, destino })));
}

/** Si alguna pieza rival activa puede llegar, en su jugada, a la casilla de `pieza`. */
function quedaAlAlcance(partida, pieza) {
  return partida.piezas.some((otra) => otra.bando !== pieza.bando && !partida.eliminados.includes(otra.bando)
    && jugadasLegalesDe(partida, otra).some((d) => d.columna === pieza.columna && d.fila === pieza.fila));
}

function piezaConId(piezas, id) {
  return piezas.find((pieza) => pieza.id === id) ?? null;
}

/** Un bono fijo, por debajo de cualquier valor de pieza o combinación de ellos, por eliminar a un rival sin ganar la partida todavía. */
const BONO_POR_ELIMINAR = 15;

/**
 * Lo que vale una jugada: lo que come —según la tabla de puntos de esta variante, con el bono de coronar
 * incluido si corona— menos lo que arriesga si la pieza que llega queda al alcance de un rival, más un bono
 * fijo si deja eliminado a algún bando que todavía no lo estaba. Ganar la partida vale infinito.
 */
export function puntuar(partida, { pieza, destino }) {
  const comida = piezaEn(partida, destino.columna, destino.fila);
  let ganado = comida !== null && !partida.eliminados.includes(comida.bando) ? valorDeCaptura(comida) : 0;
  const tras = jugar(partida, pieza, destino);
  if (tras.acabada && tras.ganador === pieza.bando) return Infinity;
  if (tras.eliminados.length > partida.eliminados.length) ganado += BONO_POR_ELIMINAR;
  const llegada = piezaConId(tras.piezas, pieza.id);
  if (llegada === null) return ganado; // no debería pasar: la pieza propia no se captura a sí misma
  if (llegada.tipo !== pieza.tipo) ganado += VALOR[llegada.tipo] - VALOR[pieza.tipo]; // corona en dama
  return quedaAlAlcance(tras, llegada) ? ganado - VALOR[llegada.tipo] : ganado;
}

/**
 * La jugada que hace la CPU con el bando en turno, o `null` si no tiene ninguna.
 *
 * Entre las de más puntuación, elige con `azar` —inyectable para que las pruebas puedan fijarlo—: en la misma
 * posición no hace siempre lo mismo.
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
