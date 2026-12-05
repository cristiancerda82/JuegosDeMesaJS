import { casillaCuatro, COLUMNAS_CUATRO, FILAS_CUATRO } from '@juegos/engine';

/** Juegos de tablero del catálogo: los que se muestran con una miniatura en lugar de cartas. */
export type IdJuegoTablero = 'cuatroEnRaya' | 'domino' | 'generala';

/** Una miniatura: una rejilla con fichas, una línea de fichas de dominó o unos dados. */
export type Miniatura = MiniaturaRejilla | MiniaturaDomino | MiniaturaDados;

export interface MiniaturaDados {
  readonly tipo: 'dados';
  readonly valores: readonly number[];
}

export interface MiniaturaDomino {
  readonly tipo: 'domino';
  /** Las fichas de la línea, de izquierda a derecha, con sus dos números. */
  readonly fichas: readonly (readonly [number, number])[];
}

export interface MiniaturaRejilla {
  readonly tipo: 'rejilla';
  readonly filas: number;
  readonly columnas: number;
  readonly fichas: readonly (number | null)[];
  readonly ganadoras: readonly number[];
}

function cuatroEnRaya(): MiniaturaRejilla {
  const fichas = new Array<number | null>(FILAS_CUATRO * COLUMNAS_CUATRO).fill(null);
  // Una diagonal roja a punto de cerrarse entre fichas amarillas.
  const rojas = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [0, 3],
  ];
  const amarillas = [
    [0, 2],
    [1, 3],
    [0, 4],
    [1, 4],
    [2, 4],
  ];
  for (const [f, c] of rojas) fichas[casillaCuatro(f!, c!)] = 0;
  for (const [f, c] of amarillas) fichas[casillaCuatro(f!, c!)] = 1;
  const ganadoras = [0, 1, 2, 3].map((k) => casillaCuatro(k, k + 1));
  return { tipo: 'rejilla', filas: FILAS_CUATRO, columnas: COLUMNAS_CUATRO, fichas, ganadoras };
}

/** La posición fija que enseña cada juego de tablero en el menú. */
export const MINIATURAS: Readonly<Record<IdJuegoTablero, Miniatura>> = {
  cuatroEnRaya: cuatroEnRaya(),
  // Una línea corta con un doble atravesado en medio.
  domino: {
    tipo: 'domino',
    fichas: [
      [5, 3],
      [3, 3],
      [3, 6],
    ],
  },
  // Tres cincos: camino de la generala.
  generala: { tipo: 'dados', valores: [5, 5, 5] },
};
