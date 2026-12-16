// Tipos mínimos del motor del cubo de RealChess3d: solo lo que usa el adaptador (`cubo.ts`).

export type Bando = 'HUESO' | 'CAFE' | 'BLANCO' | 'NEGRO';
export type TipoPieza = 'REY' | 'REINA' | 'TORRE' | 'ALFIL' | 'CABALLO' | 'PEON';
/** Índice de una casilla del cubo, de 0 a 383. */
export type Casilla = number;

export interface Pieza {
  readonly tipo: TipoPieza;
  readonly bando: Bando;
  readonly cara: string;
  readonly archivo: number;
  readonly fila: number;
}

/** Una partida del cubo: un valor congelado que ninguna jugada modifica. */
export interface Partida {
  readonly turno: Bando;
  readonly acabada: boolean;
  readonly ganador: Bando | null;
  readonly perdedor: Bando | null;
  readonly equipoGanador: number | null;
  /** El peón que espera su coronación, o `null`. */
  readonly coronando: Pieza | null;
  readonly equipos: Readonly<Record<Bando, number>>;
  readonly piezas: readonly Pieza[];
  readonly retirados: readonly Bando[];
  readonly relevos: Readonly<Partial<Record<Bando, Bando>>>;
  readonly jugadas: number;
}

/** Lo que leen `opcionesDePartida` y `colocacionDe` de una configuración del menú. */
export interface ReglasCubo {
  readonly reparto: string;
  readonly final: string;
  readonly caida: string;
  readonly sucesion: string;
}

export declare const FINALES: readonly string[];
export declare const CAIDAS: readonly string[];
export declare const SUCESIONES: readonly string[];
export declare const CORONACIONES: readonly TipoPieza[];
export declare const REPARTOS: readonly { readonly id: string; readonly nombre: string }[];

export declare function bandosDe(reparto: string): readonly Bando[];
export declare function opcionesDePartida(reglas: ReglasCubo): object;
export declare function colocacionDe(reglas: ReglasCubo): readonly object[];
export declare function crearPartida(colocacion: readonly object[], opciones: object): Partida;

export declare function casillaDe(pieza: Pieza): Casilla;
export declare function piezaEn(partida: Partida, casilla: Casilla): Pieza | null;
export declare function mueve(partida: Partida, pieza: Pieza): Bando;
export declare function jugablesDe(partida: Partida, pieza: Pieza): readonly Casilla[];
export declare function jugar(
  partida: Partida,
  pieza: Pieza,
  casilla: Casilla,
): { partida: Partida };
export declare function coronar(partida: Partida, tipo: TipoPieza): { partida: Partida };

export declare function elegirJugada(
  partida: Partida,
  opciones?: { azar?: () => number },
): { pieza: Pieza; casilla: Casilla } | null;
export declare function elegirCoronacion(): TipoPieza;
