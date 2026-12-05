import { describe, expect, it } from 'vitest';
import { crearAzar, Generador } from '../../src/baraja/azar';
import { GANADA, mejorJugada, type Busqueda } from '../../src/ia/alfa-beta';

/**
 * Nim de un montón: cada uno quita 1, 2 o 3 fichas y gana quien quita la última. Las
 * posiciones con un múltiplo de 4 fichas están perdidas para quien juega.
 */
const nim: Busqueda<number, number> = {
  jugadas: (n) => [1, 2, 3].filter((k) => k <= n),
  aplicar: (n, k) => n - k,
  // Sin fichas, el que juega ya ha perdido: el rival quitó la última.
  terminal: (n) => (n === 0 ? -GANADA : null),
  valorar: () => 0,
};

const opciones = (semilla = 'ab', maxNodos = 100_000) => ({
  profundidad: 12,
  maxNodos,
  desempate: new Generador(crearAzar(semilla)),
});

describe('Búsqueda alfa-beta', () => {
  it('encuentra la jugada que deja un múltiplo de 4', () => {
    for (const n of [5, 6, 7, 9, 10, 11]) {
      expect((n - mejorJugada(nim, n, opciones())) % 4).toBe(0);
    }
  });

  it('con una sola jugada la devuelve sin buscar', () => {
    expect(mejorJugada(nim, 1, opciones('x', 0))).toBe(1);
  });

  it('gana cuanto antes: con 3 fichas se las lleva todas', () => {
    expect(mejorJugada(nim, 3, opciones())).toBe(3);
  });

  it('en una posición perdida desempata con el generador, y es reproducible', () => {
    const elegidas = new Set(
      Array.from({ length: 30 }, (_, i) => mejorJugada(nim, 8, opciones(`s${i}`))),
    );
    expect(elegidas.size).toBeGreaterThan(1);
    expect(mejorJugada(nim, 8, opciones('fija'))).toBe(mejorJugada(nim, 8, opciones('fija')));
  });

  it('respeta el tope de nodos y usa la última profundidad terminada', () => {
    let contados = 0;
    const contando: Busqueda<number, number> = {
      ...nim,
      terminal: (n) => {
        contados++;
        return nim.terminal(n);
      },
    };
    mejorJugada(contando, 40, opciones('t', 500));
    expect(contados).toBeLessThanOrEqual(501);
  });

  it('sin jugadas lanza un error', () => {
    expect(() => mejorJugada(nim, 0, opciones())).toThrow();
  });

  it('con jugadas encadenadas no cambia el signo del valor', () => {
    // Variante: quitar 2 permite volver a jugar. Con 2 fichas, quitar 2 gana igual.
    const encadenado: Busqueda<{ n: number; repite: boolean }, number> = {
      jugadas: (e) => [1, 2].filter((k) => k <= e.n),
      aplicar: (e, k) => ({ n: e.n - k, repite: k === 2 }),
      terminal: (e) => (e.n === 0 ? (e.repite ? GANADA : -GANADA) : null),
      valorar: () => 0,
      repite: (_antes, despues) => despues.repite,
    };
    // Con 3: quitar 2 y repetir deja 1, que se quita y gana.
    expect(mejorJugada(encadenado, { n: 3, repite: false }, opciones())).toBe(2);
  });
});
