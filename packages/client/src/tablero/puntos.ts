/** Posición de los puntos de cada número en un cuadrado de 100 × 100, como en los dados y las fichas de dominó de verdad. */
/** Las dos columnas de los lados del 10 al 12, con cuatro filas. */
const LADOS_DOCE: readonly (readonly [number, number])[] = [18, 39, 61, 82].flatMap((y) => [
  [22, y] as const,
  [78, y] as const,
]);

export const PUNTOS: Readonly<Record<number, readonly (readonly [number, number])[]>> = {
  0: [],
  1: [[50, 50]],
  2: [
    [27, 27],
    [73, 73],
  ],
  3: [
    [27, 27],
    [50, 50],
    [73, 73],
  ],
  4: [
    [27, 27],
    [73, 27],
    [27, 73],
    [73, 73],
  ],
  5: [
    [27, 27],
    [73, 27],
    [50, 50],
    [27, 73],
    [73, 73],
  ],
  6: [
    [27, 24],
    [27, 50],
    [27, 76],
    [73, 24],
    [73, 50],
    [73, 76],
  ],
  // Del 7 al 9, para el dominó de doble 9 (change opciones-domino): sobre una rejilla de 3 × 3.
  7: [
    [24, 24],
    [24, 50],
    [24, 76],
    [50, 50],
    [76, 24],
    [76, 50],
    [76, 76],
  ],
  8: [
    [24, 24],
    [50, 24],
    [76, 24],
    [24, 50],
    [76, 50],
    [24, 76],
    [50, 76],
    [76, 76],
  ],
  9: [
    [24, 24],
    [50, 24],
    [76, 24],
    [24, 50],
    [50, 50],
    [76, 50],
    [24, 76],
    [50, 76],
    [76, 76],
  ],
  // Del 10 al 12, para el Tren mexicano de doble 12 (change juego-tren-mexicano): las dos columnas
  // de los lados con cuatro filas y, en medio, dos, tres o cuatro puntos.
  10: [...LADOS_DOCE, [50, 39], [50, 61]],
  11: [...LADOS_DOCE, [50, 28], [50, 50], [50, 72]],
  12: [...LADOS_DOCE, [50, 18], [50, 39], [50, 61], [50, 82]],
};
