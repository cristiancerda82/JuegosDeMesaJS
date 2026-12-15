import type { IdCarta } from '../baraja/cartas';
import type { Mazo } from './baraja';

// ── Transmisión mental ───────────────────────────────────────────────────────

export const PAQUETES_TRANSMISION = [15, 20, 25] as const;
export type PaqueteTransmision = (typeof PAQUETES_TRANSMISION)[number];

/** Cuántas cartas enseña el mago antes de dejarlas en la mesa: siete, ocho o nueve. */
export const ENSENA_ANTES = [7, 8, 9] as const;

/**
 * El mago enseña las cartas una a una sin cambiar su orden. Tras enseñar `antes`, las deja en
 * la mesa, cuenta en secreto las que le quedan, las enseña y las pone encima. Devuelve el
 * paquete y su cuenta secreta.
 */
export function ensenarTransmision(
  paquete: Mazo,
  antes: number,
): { paquete: IdCarta[]; cuenta: number } {
  if (antes < 1 || antes >= paquete.length) throw new RangeError('Cuenta no válida');
  return {
    paquete: [...paquete.slice(antes), ...paquete.slice(0, antes)],
    cuenta: paquete.length - antes,
  };
}

/** El mago se para en la carta que hace su cuenta secreta al repartir desde arriba. */
export function magoTransmision(paquete: Mazo, cuenta: number): IdCarta {
  if (cuenta < 1 || cuenta > paquete.length) throw new RangeError('Cuenta no válida');
  return paquete[cuenta - 1]!;
}
