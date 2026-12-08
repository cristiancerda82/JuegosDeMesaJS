import { cartaDeId, PALOS_FRANCESES, type IdCarta, type PaloFrances } from '../baraja/cartas';

/**
 * El catálogo de reglas secretas del Eleusis (spec juego-eleusis): cada regla dice si una carta
 * puede seguir a la anterior (la última carta correcta de la fila). Lo comparten el motor, la IA y
 * el cliente, que nombra cada regla con su clave.
 */

export const IDS_REGLAS_ELEUSIS = [
  // Sencillas.
  'alternarColor',
  'mismoColor',
  'mismoPalo',
  'paloONumero',
  'alternarParidad',
  'mismaParidad',
  'alternarAltoBajo',
  'siguientePalo',
  // Difíciles.
  'cerca',
  'subir',
  'colorDiceParidad',
  'paridadDiceColor',
  'colorDicePalo',
  'mismoColorOtroNumero',
  'alternarPrimo',
  'otroPaloMismaParidad',
] as const;

export type IdReglaEleusis = (typeof IDS_REGLAS_ELEUSIS)[number];

/** Las reglas sencillas: las de color, palo, número o paridad de la anterior. */
export const REGLAS_SENCILLAS_ELEUSIS: readonly IdReglaEleusis[] = IDS_REGLAS_ELEUSIS.slice(0, 8);

export type CatalogoEleusis = 'sencillas' | 'todas';

export const reglasDelCatalogo = (c: CatalogoEleusis): readonly IdReglaEleusis[] =>
  c === 'sencillas' ? REGLAS_SENCILLAS_ELEUSIS : IDS_REGLAS_ELEUSIS;

const palo = (c: IdCarta) => cartaDeId(c)!.palo as PaloFrances;
/** El número de la carta: el As 1, la J 11, la Q 12 y la K 13. */
export const numeroEleusis = (c: IdCarta) => cartaDeId(c)!.valor;
const roja = (c: IdCarta) => palo(c) === 'corazones' || palo(c) === 'diamantes';
const par = (c: IdCarta) => numeroEleusis(c) % 2 === 0;
const alta = (c: IdCarta) => numeroEleusis(c) >= 8;
const PRIMOS = new Set([2, 3, 5, 7, 11, 13]);
const primo = (c: IdCarta) => PRIMOS.has(numeroEleusis(c));
/** Cuánto está `c` por encima de `a`, dando la vuelta (de 0 a 12). */
const porEncima = (a: IdCarta, c: IdCarta) => (numeroEleusis(c) - numeroEleusis(a) + 13) % 13;
/** El orden de los palos para `siguientePalo`: picas, corazones, diamantes, tréboles. */
const siguiente = (p: PaloFrances) =>
  PALOS_FRANCESES[(PALOS_FRANCESES.indexOf(p) + 1) % PALOS_FRANCESES.length]!;

export const REGLAS_ELEUSIS: Readonly<
  Record<IdReglaEleusis, (anterior: IdCarta, carta: IdCarta) => boolean>
> = {
  alternarColor: (a, c) => roja(a) !== roja(c),
  mismoColor: (a, c) => roja(a) === roja(c),
  mismoPalo: (a, c) => palo(a) === palo(c),
  paloONumero: (a, c) => palo(a) === palo(c) || numeroEleusis(a) === numeroEleusis(c),
  alternarParidad: (a, c) => par(a) !== par(c),
  mismaParidad: (a, c) => par(a) === par(c),
  alternarAltoBajo: (a, c) => alta(a) !== alta(c),
  siguientePalo: (a, c) => palo(c) === siguiente(palo(a)),
  cerca: (a, c) => {
    const d = porEncima(a, c);
    return (d >= 1 && d <= 3) || (d >= 10 && d <= 12);
  },
  subir: (a, c) => {
    const d = porEncima(a, c);
    return d >= 1 && d <= 6;
  },
  colorDiceParidad: (a, c) => (roja(a) ? par(c) : !par(c)),
  paridadDiceColor: (a, c) => (par(a) ? roja(c) : !roja(c)),
  colorDicePalo: (a, c) => (roja(a) ? palo(a) === palo(c) : roja(c)),
  mismoColorOtroNumero: (a, c) => roja(a) === roja(c) && numeroEleusis(a) !== numeroEleusis(c),
  alternarPrimo: (a, c) => primo(a) !== primo(c),
  otroPaloMismaParidad: (a, c) => palo(a) !== palo(c) && par(a) === par(c),
};

/** La carta cumple la regla tras la anterior. */
export const cumpleEleusis = (regla: IdReglaEleusis, anterior: IdCarta, carta: IdCarta) =>
  REGLAS_ELEUSIS[regla](anterior, carta);
