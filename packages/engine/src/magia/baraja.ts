import { barajar } from '../baraja/barajar';
import { cartaDeId, crearBaraja, type IdCarta } from '../baraja/cartas';
import type { EstadoAzar } from '../baraja/azar';

/**
 * Operaciones con la baraja de los trucos de magia (change trucos-magia). Un mazo es la lista de
 * sus cartas boca abajo, de arriba abajo: el índice 0 es la carta de arriba. Todas son puras.
 */

export type Mazo = readonly IdCarta[];

/** Las dos barajas con las que se hacen los trucos en pantalla. */
export type BarajaMagia = 'espanola' | 'francesa';

export const BARAJAS_MAGIA: readonly BarajaMagia[] = ['espanola', 'francesa'];

/** La baraja completa en orden: 40 cartas españolas o 52 francesas. */
export function barajaMagia(tipo: BarajaMagia): IdCarta[] {
  return crearBaraja(tipo === 'espanola' ? 'espanola40' : 'francesa52');
}

/** La baraja mezclada con este azar. */
export function barajaMezclada(tipo: BarajaMagia, azar: EstadoAzar): IdCarta[] {
  return barajar(barajaMagia(tipo), azar).cartas;
}

/** Mezcla un mazo. */
export function mezclar(mazo: Mazo, azar: EstadoAzar): IdCarta[] {
  return barajar(mazo, azar).cartas;
}

/**
 * Reparte `n` cartas de arriba, una a una, en un montón sobre la mesa: el montón queda con el
 * orden invertido (la primera repartida, abajo).
 */
export function repartirEnMonton(
  mazo: Mazo,
  n = mazo.length,
): { monton: IdCarta[]; resto: IdCarta[] } {
  comprobarCuenta(mazo, n);
  return { monton: mazo.slice(0, n).reverse(), resto: mazo.slice(n) };
}

/** Cuenta todo el mazo carta a carta en un montón: queda al revés. */
export function contarAlReves(mazo: Mazo): IdCarta[] {
  return [...mazo].reverse();
}

/** Pasa `n` cartas de arriba abajo, sin cambiar su orden. Cortar es lo mismo. */
export function pasarAbajo(mazo: Mazo, n: number): IdCarta[] {
  comprobarCuenta(mazo, n);
  return [...mazo.slice(n), ...mazo.slice(0, n)];
}

/** Corta el mazo levantando `n` cartas y poniendo debajo las demás encima de ellas. */
export const cortar = pasarAbajo;

/** Saca una carta del mazo, sin cambiar el orden de las demás. */
export function sacar(mazo: Mazo, carta: IdCarta): IdCarta[] {
  if (!mazo.includes(carta)) throw new Error(`La carta ${carta} no está en el mazo`);
  return mazo.filter((c) => c !== carta);
}

/** La carta que sigue a `carta` hacia abajo, dando la vuelta al llegar al final (como al cortar). */
export function siguienteCiclica(mazo: Mazo, carta: IdCarta): IdCarta {
  const i = mazo.indexOf(carta);
  if (i < 0) throw new Error(`La carta ${carta} no está en el mazo`);
  return mazo[(i + 1) % mazo.length]!;
}

/** Las dos cartas están una al lado de la otra, contando la primera y la última como vecinas. */
export function juntas(mazo: Mazo, a: IdCarta, b: IdCarta): boolean {
  const i = mazo.indexOf(a);
  const j = mazo.indexOf(b);
  if (i < 0 || j < 0) return false;
  const d = Math.abs(i - j);
  return d === 1 || d === mazo.length - 1;
}

/** El valor numérico de una carta (1 el as). */
export function valorCarta(carta: IdCarta): number {
  const c = cartaDeId(carta);
  if (c === null) throw new Error(`Carta no válida: ${carta}`);
  return c.valor;
}

function comprobarCuenta(mazo: Mazo, n: number) {
  if (!Number.isInteger(n) || n < 0 || n > mazo.length) {
    throw new RangeError(`No se pueden contar ${n} cartas de un mazo de ${mazo.length}`);
  }
}
