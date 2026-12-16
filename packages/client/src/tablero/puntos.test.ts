import { describe, expect, it } from 'vitest';
import { PUNTOS } from './puntos';

describe('puntos de los dados y las fichas de dominó', () => {
  it('del 0 al 12, cada número tiene tantos puntos como vale, dentro del cuadrado y sin repetir', () => {
    for (let n = 0; n <= 12; n++) {
      const puntos = PUNTOS[n]!;
      expect(puntos, String(n)).toHaveLength(n);
      expect(new Set(puntos.map(([x, y]) => `${x},${y}`)).size).toBe(n);
      for (const [x, y] of puntos) {
        expect(x).toBeGreaterThanOrEqual(15);
        expect(x).toBeLessThanOrEqual(85);
        expect(y).toBeGreaterThanOrEqual(15);
        expect(y).toBeLessThanOrEqual(85);
      }
    }
  });

  it('los puntos de un número no se tocan (radio 8 del 7 al 9 y 7 del 10 al 12)', () => {
    for (let n = 2; n <= 12; n++) {
      const r = n > 9 ? 7 : n > 6 ? 8 : 9;
      const puntos = PUNTOS[n]!;
      for (const [i, [x1, y1]] of puntos.entries())
        for (const [x2, y2] of puntos.slice(i + 1))
          expect(Math.hypot(x1 - x2, y1 - y2), String(n)).toBeGreaterThan(2 * r);
    }
  });
});
