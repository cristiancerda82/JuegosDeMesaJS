import type { IdCarta } from '../baraja/cartas';
import type { EstadoAzar } from '../baraja/azar';
import { contarAlReves, cortar, mezclar, sacar, siguienteCiclica, type Mazo } from './baraja';

// ── Los tres paquetes ────────────────────────────────────────────────────────

/** Corta el mazo en tres paquetes: las `a` primeras, las `b` siguientes y el resto. */
export function tresPaquetes(mazo: Mazo, a: number, b: number): [IdCarta[], IdCarta[], IdCarta[]] {
  if (a < 1 || b < 1 || a + b >= mazo.length) throw new RangeError('Cada paquete necesita cartas');
  return [mazo.slice(0, a), mazo.slice(a, a + b), mazo.slice(a + b)];
}

/**
 * El espectador reparte su paquete carta a carta, cara arriba, para ver en qué lugar sale su
 * carta. El mago ve solo la primera que sale: la carta clave. El montón queda al revés.
 */
export function repartirViendo(paquete: Mazo): { monton: IdCarta[]; clave: IdCarta } {
  if (paquete.length === 0) throw new Error('El paquete está vacío');
  return { monton: contarAlReves(paquete), clave: paquete[0]! };
}

/**
 * Mezcla juntos los otros dos paquetes, corta y mete en el corte el montón de su carta.
 */
export function meterEnElCorte(
  otros: Mazo,
  monton: Mazo,
  corte: number,
  azar: EstadoAzar,
): IdCarta[] {
  const mezclados = mezclar(otros, azar);
  if (corte < 0 || corte > mezclados.length) throw new RangeError('Corte fuera de la baraja');
  return [...mezclados.slice(0, corte), ...monton, ...mezclados.slice(corte)];
}

/**
 * El mago: con la carta clave y el lugar en que salió la carta pensada, la carta está tantos
 * lugares por encima de la clave como el lugar menos uno (cortar no cambia el orden circular).
 */
export function magoTresPaquetes(mazo: Mazo, clave: IdCarta, lugar: number): IdCarta {
  const i = mazo.indexOf(clave);
  if (i < 0) throw new Error('La carta clave no está en la baraja');
  const n = mazo.length;
  return mazo[(((i - (lugar - 1)) % n) + n) % n]!;
}

// ── Un truco siempre posible ─────────────────────────────────────────────────

/**
 * La carta guía que mira el mago: la del centro, contando desde abajo (la 26 de 52, la 20 de
 * 40), y su lugar desde abajo.
 */
export function guiaSiemprePosible(mazo: Mazo): { guia: IdCarta; lugar: number } {
  const lugar = Math.floor(mazo.length / 2);
  return { guia: mazo[mazo.length - lugar]!, lugar };
}

/** El tercio de la baraja que se mezcla arriba y abajo (13 de 52, 10 de 40). */
export const tercio = (cartas: number) => Math.floor(cartas / 4);

/**
 * Los pasos del espectador: saca la carta pensada, mezcla el tercio de arriba y lo deja donde
 * estaba, pone encima su carta, y mezcla el tercio de abajo y lo pone encima de todo.
 */
export function esconderPensada(
  mazo: Mazo,
  pensada: IdCarta,
  arriba: number,
  abajo: number,
  azar1: EstadoAzar,
  azar2: EstadoAzar,
): IdCarta[] {
  const sin = sacar(mazo, pensada);
  if (arriba < 1 || abajo < 1 || arriba + abajo >= sin.length)
    throw new RangeError('Tercios no válidos');
  const tercioArriba = mezclar(sin.slice(0, arriba), azar1);
  const medio = sin.slice(arriba, sin.length - abajo);
  const tercioAbajo = mezclar(sin.slice(sin.length - abajo), azar2);
  return [...tercioAbajo, pensada, ...tercioArriba, ...medio];
}

/**
 * El mago: corta la baraja de modo que la guía vuelva a tener debajo tantas cartas como al
 * principio (su lugar desde abajo menos uno); la pensada queda arriba o abajo. Al decir el espectador su carta, el mago
 * enseña la de arriba o la de abajo (o `null` si no es ninguna: algún paso falló).
 */
export function magoSiemprePosible(
  mazo: Mazo,
  guia: IdCarta,
  lugar: number,
  dicha: IdCarta,
): { mazo: IdCarta[]; donde: 'arriba' | 'abajo' } | null {
  const i = mazo.indexOf(guia);
  if (i < 0) return null;
  // La última carta tiene que ser la que está lugar − 1 cartas por debajo de la guía.
  const n = mazo.length;
  const ultima = (i + lugar - 1) % n;
  const cortado = cortar(mazo, (ultima + 1) % n);
  if (cortado[0] === dicha) return { mazo: cortado, donde: 'arriba' };
  if (cortado[n - 1] === dicha) return { mazo: cortado, donde: 'abajo' };
  return null;
}

// ── Haz lo mismo que yo ──────────────────────────────────────────────────────

/** El mago mira la carta de abajo de la baraja que entrega: la clave. */
export const claveHazLoMismo = (mazo: Mazo): IdCarta => mazo[mazo.length - 1]!;

/** Se mira una carta del centro y se pone arriba del mazo. */
export function subirCarta(mazo: Mazo, carta: IdCarta): IdCarta[] {
  return [carta, ...sacar(mazo, carta)];
}

/** El mago saca de la baraja del espectador la carta que sigue a la clave. */
export const magoHazLoMismo = (mazo: Mazo, clave: IdCarta): IdCarta =>
  siguienteCiclica(mazo, clave);
