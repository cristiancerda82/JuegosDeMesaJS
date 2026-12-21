import {
  casillaCuatro,
  casillaReversi,
  COLUMNAS_CUATRO,
  FILAS_CUATRO,
  LADO_REVERSI,
} from '@juegos/engine';

/** Juegos de tablero del catálogo: los que se muestran con una miniatura en lugar de cartas. */
export type IdJuegoTablero =
  | 'cuatroEnRaya'
  | 'domino'
  | 'matador'
  | 'trenMexicano'
  | 'garrafina'
  | 'generala'
  | 'poquerDados'
  | 'dudo'
  | 'farkle'
  | 'cerdo'
  | 'reversi'
  | 'molino'
  | 'damas'
  | 'backgammon'
  | 'plakoto'
  | 'fevga'
  | 'ajedrez';

/** Una miniatura: una rejilla con fichas, una línea de fichas de dominó o unos dados. */
export type Miniatura =
  | MiniaturaRejilla
  | MiniaturaDomino
  | MiniaturaDados
  | MiniaturaMolino
  | MiniaturaBackgammon
  | MiniaturaAjedrez;

export interface MiniaturaAjedrez {
  readonly tipo: 'ajedrez';
  /** El código de pieza de cada casilla, como en el motor. */
  readonly tablero: readonly number[];
}

export interface MiniaturaBackgammon {
  readonly tipo: 'backgammon';
  /** Fichas por punto (índices 1 a 24) desde el lado de las blancas: positivas las blancas. */
  readonly puntos: readonly number[];
  readonly dados: readonly number[];
  /** Fichas atrapadas por punto, como en la mesa del Plakoto: 1 blanca, −1 negra. */
  readonly atrapadas?: readonly number[];
}

export interface MiniaturaMolino {
  readonly tipo: 'molino';
  /** Dueño de cada uno de los 24 puntos. */
  readonly puntos: readonly (number | null)[];
  readonly molino: readonly number[];
}

export interface MiniaturaDados {
  readonly tipo: 'dados';
  readonly valores: readonly number[];
  /** Dados de póquer, con figuras. */
  readonly figuras?: boolean;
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
  readonly estilo?: 'cuadros' | 'ajedrez';
  readonly colores?: readonly string[];
  readonly coronas?: readonly number[];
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

function damas(): MiniaturaRejilla {
  const fichas = new Array<number | null>(64).fill(null);
  const casilla = (n: string) => (Number(n[1]) - 1) * 8 + n.charCodeAt(0) - 97;
  // Un medio juego con una dama blanca.
  for (const n of ['a1', 'c1', 'b2', 'd2', 'c3', 'e3', 'f6']) fichas[casilla(n)] = 0;
  for (const n of ['b6', 'd6', 'c7', 'e7', 'h8', 'g7', 'f8']) fichas[casilla(n)] = 1;
  return {
    tipo: 'rejilla',
    filas: 8,
    columnas: 8,
    fichas,
    ganadoras: [],
    estilo: 'ajedrez',
    colores: ['blanca', 'negra'],
    coronas: [casilla('f6')],
  };
}

function backgammon(): MiniaturaBackgammon {
  // La posición inicial tras un 6-5 de salida: 24/13.
  const puntos = new Array<number>(25).fill(0);
  for (const [p, n] of [
    [24, 1],
    [13, 6],
    [8, 3],
    [6, 5],
  ] as const) {
    puntos[p] = n;
  }
  for (const [p, n] of [
    [24, 2],
    [13, 5],
    [8, 3],
    [6, 5],
  ] as const) {
    puntos[25 - p] = -n;
  }
  return { tipo: 'backgammon', puntos, dados: [6, 5] };
}

function plakoto(): MiniaturaBackgammon {
  // Las blancas han salido de su 24 y una atrapa a una negra en su punto 4.
  const puntos = new Array<number>(25).fill(0);
  const atrapadas = new Array<number>(25).fill(0);
  for (const [p, n] of [
    [24, 10],
    [19, 2],
    [13, 2],
    [4, 1],
  ] as const) {
    puntos[p] = n;
  }
  for (const [p, n] of [
    [24, 10],
    [17, 2],
    [11, 2],
  ] as const) {
    puntos[25 - p] = -n;
  }
  atrapadas[4] = -1;
  return { tipo: 'backgammon', puntos, dados: [5, 3], atrapadas };
}

function fevga(): MiniaturaBackgammon {
  // Las blancas han sacado fichas de su 24 y las negras, de su 24, que es el 12 de las blancas.
  const puntos = new Array<number>(25).fill(0);
  for (const [p, n] of [
    [24, 10],
    [16, 1],
    [9, 2],
    [7, 2],
  ] as const) {
    puntos[p] = n;
  }
  // El punto p de las negras es el (p + 11) % 24 + 1 de las blancas.
  for (const [p, n] of [
    [24, 9],
    [18, 2],
    [14, 2],
    [13, 2],
  ] as const) {
    puntos[((p + 11) % 24) + 1] = -n;
  }
  return { tipo: 'backgammon', puntos, dados: [4, 2] };
}

function ajedrez(): MiniaturaAjedrez {
  // Una apertura italiana: 1. e4 e5 2. Cf3 Cc6 3. Ac4 Ac5.
  const tablero = new Array<number>(64).fill(0);
  const casilla = (n: string) => (Number(n[1]) - 1) * 8 + n.charCodeAt(0) - 97;
  const pon = (piezas: string, signo: number) => {
    for (const p of piezas.split(' '))
      tablero[casilla(p.slice(1))] = signo * 'PCATDR'.indexOf(p[0]!) + signo;
  };
  pon('Ta1 Ab1 Dd1 Re1 Th1 Pa2 Pb2 Pc2 Pd2 Pf2 Pg2 Ph2 Pe4 Cf3 Ac4 Cc3', 1);
  pon('Ta8 Ac8 Dd8 Re8 Th8 Pa7 Pb7 Pc7 Pd7 Pf7 Pg7 Ph7 Pe5 Cc6 Ac5 Cf6', -1);
  tablero[casilla('b1')] = 0;
  tablero[casilla('b8')] = 0;
  return { tipo: 'ajedrez', tablero };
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
  // Cada ficha suma 7 con la anterior.
  matador: {
    tipo: 'domino',
    fichas: [
      [5, 1],
      [6, 2],
      [5, 4],
    ],
  },
  // Un tren que sale del 12.
  trenMexicano: {
    tipo: 'domino',
    fichas: [
      [12, 5],
      [5, 9],
      [9, 3],
    ],
  },
  // Dos brazos que salen del doble central.
  garrafina: {
    tipo: 'domino',
    fichas: [
      [2, 6],
      [6, 6],
      [6, 4],
    ],
  },
  reversi: reversi(),
  molino: molino(),
  damas: damas(),
  backgammon: backgammon(),
  plakoto: plakoto(),
  fevga: fevga(),
  ajedrez: ajedrez(),
  // Tres cincos: camino de la generala.
  generala: { tipo: 'dados', valores: [5, 5, 5] },
  // Tres ases: camino del repóquer.
  poquerDados: { tipo: 'dados', valores: [6, 6, 6], figuras: true },
  // Un as y dos cincos: el as cuenta como cinco.
  dudo: { tipo: 'dados', valores: [1, 5, 5] },
  // Tres unos: 1.000 puntos.
  farkle: { tipo: 'dados', valores: [1, 1, 1] },
  // Un 6 y un 1: lo que suma y lo que lo pierde todo.
  cerdo: { tipo: 'dados', valores: [6, 1] },
};
