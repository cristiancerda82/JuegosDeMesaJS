import type { IdCarta } from '../baraja/cartas';
import { valorCarta, type BarajaMagia, type Mazo } from './baraja';

// ── Afinidad de números ──────────────────────────────────────────────────────

/**
 * Valores que sirven para la Afinidad de números: los que se escriben con una cifra y no son
 * figura (1–9 en la francesa, 1–7 en la española).
 */
export function valorAfinidad(carta: IdCarta, baraja: BarajaMagia): number | null {
  const v = valorCarta(carta);
  return v <= (baraja === 'espanola' ? 7 : 9) ? v : null;
}

/**
 * Las dos cartas del truco: las dos primeras del mazo que sirven (las figuras se apartan, como en
 * el libro). La primera es la del mago y la segunda la del espectador.
 */
export function cartasAfinidad(
  mazo: Mazo,
  baraja: BarajaMagia,
): { mago: IdCarta; espectador: IdCarta } {
  const validas = mazo.filter((c) => valorAfinidad(c, baraja) !== null);
  if (validas.length < 2) throw new Error('No hay dos cartas sin figura');
  return { mago: validas[0]!, espectador: validas[1]! };
}

/** El número clave que el mago dice que se reste: 10 menos el valor de su carta. */
export const claveAfinidad = (cartaMago: IdCarta) => 10 - valorCarta(cartaMago);

/** La cuenta que hace el espectador con el valor de su carta: (2v + 2) × 5 − clave. */
export const cuentaAfinidad = (valor: number, clave: number) => (2 * valor + 2) * 5 - clave;

/**
 * El mago: con su carta y el resultado que le dicen, lee el valor de la carta del espectador en
 * las decenas (y el de la suya en las unidades). `null` si el resultado no puede salir de la
 * cuenta (el espectador se equivocó).
 */
export function magoAfinidad(
  cartaMago: IdCarta,
  resultado: number,
): { espectador: number; mago: number } | null {
  const mago = valorCarta(cartaMago);
  if (!Number.isInteger(resultado) || resultado % 10 !== mago) return null;
  const espectador = Math.floor(resultado / 10);
  return espectador >= 1 && espectador <= 9 ? { espectador, mago } : null;
}

// ── El piano ─────────────────────────────────────────────────────────────────

/** Cartas que usa el piano: siete parejas y una suelta. */
export const CARTAS_PIANO = 15;

export type Lado = 0 | 1;

/**
 * Coloca las quince cartas de arriba: catorce entre los dedos, de dos en dos, y la última sola.
 * Después cada pareja se separa, una carta a cada montón: quedan dos montones de siete.
 */
export function montonesPiano(mazo: Mazo): { montones: [IdCarta[], IdCarta[]]; suelta: IdCarta } {
  if (mazo.length < CARTAS_PIANO) throw new Error('Hacen falta 15 cartas');
  const montones: [IdCarta[], IdCarta[]] = [[], []];
  for (let i = 0; i < CARTAS_PIANO - 1; i += 2) {
    // Cada carta va encima de su montón.
    montones[0].unshift(mazo[i]!);
    montones[1].unshift(mazo[i + 1]!);
  }
  return { montones, suelta: mazo[CARTAS_PIANO - 1]! };
}

/** La carta suelta va encima del montón elegido. El «paso invisible» no mueve nada. */
export function ponerSuelta(
  montones: readonly [readonly IdCarta[], readonly IdCarta[]],
  suelta: IdCarta,
  lado: Lado,
): [IdCarta[], IdCarta[]] {
  const [a, b] = montones;
  return lado === 0 ? [[suelta, ...a], [...b]] : [[...a], [suelta, ...b]];
}

/** Cuenta un montón de dos en dos: las parejas y si sobra una carta. */
export function contarParejas(monton: readonly IdCarta[]): { parejas: number; sobra: boolean } {
  return { parejas: Math.floor(monton.length / 2), sobra: monton.length % 2 === 1 };
}
