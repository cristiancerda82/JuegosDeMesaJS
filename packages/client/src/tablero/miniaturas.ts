import {
  casillaCuatro,
  casillaReversi,
  COLUMNAS_CUATRO,
  FILAS_CUATRO,
  LADO_REVERSI,
} from '@juegos/engine';

/** Juegos de tablero del catálogo: los que se muestran con una miniatura en lugar de cartas. */
export type IdJuegoTablero = 'cuatroEnRaya' | 'domino' | 'generala' | 'reversi' | 'molino';

/** Una miniatura: una rejilla con fichas, una línea de fichas de dominó o unos dados. */
export type Miniatura = MiniaturaRejilla | MiniaturaDomino | MiniaturaDados | MiniaturaMolino;

export interface MiniaturaMolino {
  readonly tipo: 'molino';
  /** Dueño de cada uno de los 24 puntos. */
  readonly puntos: readonly (number | null)[];
  readonly molino: readonly number[];
}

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
  /** Estilo del tablero y color de las fichas de cada dueño, si no son los de por defecto. */
  readonly estilo?: 'cuadros';
  readonly colores?: readonly string[];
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

function reversi(): MiniaturaRejilla {
  const fichas = new Array<number | null>(LADO_REVERSI * LADO_REVERSI).fill(null);
  // Un medio juego: las negras han tomado una esquina.
  const negras = ['a1', 'b1', 'c1', 'b2', 'c3', 'd4', 'e4', 'd5', 'f5'];
  const blancas = ['c2', 'd3', 'e3', 'c4', 'e5', 'd6', 'e6'];
  const casilla = (n: string) => casillaReversi(Number(n[1]) - 1, n.charCodeAt(0) - 97);
  for (const n of negras) fichas[casilla(n)] = 0;
  for (const n of blancas) fichas[casilla(n)] = 1;
  return {
    tipo: 'rejilla',
    filas: LADO_REVERSI,
    columnas: LADO_REVERSI,
    fichas,
    ganadoras: [],
    estilo: 'cuadros',
    colores: ['negra', 'blanca'],
  };
}

function molino(): MiniaturaMolino {
  const puntos = new Array<number | null>(24).fill(null);
  // Un molino rojo en el lado de arriba del cuadrado exterior, entre fichas amarillas.
  for (const p of [0, 1, 2, 11, 21]) puntos[p] = 0;
  for (const p of [9, 13, 17, 6]) puntos[p] = 1;
  return { tipo: 'molino', puntos, molino: [0, 1, 2] };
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
  reversi: reversi(),
  molino: molino(),
  // Tres cincos: camino de la generala.
  generala: { tipo: 'dados', valores: [5, 5, 5] },
};
