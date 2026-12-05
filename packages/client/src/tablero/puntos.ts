/** Posición de los puntos de cada número en un cuadrado de 100 × 100, como en los dados y las fichas de dominó de verdad. */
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
};
