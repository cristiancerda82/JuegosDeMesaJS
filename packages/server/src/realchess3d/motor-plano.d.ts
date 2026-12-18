// Tipos mínimos del tablero plano de RealChess3d: solo lo que usa el adaptador (`plano.ts`).

export type Bando = string;

export interface CasillaPlana {
  readonly columna: number;
  readonly fila: number;
}

/** La definición fija del tablero de una variante; lleva funciones, así que no viaja por JSON. */
export interface VariantePlana {
  readonly id?: string;
  readonly ancho: number;
  readonly alto: number;
  readonly bandos: readonly Bando[];
  readonly [clave: string]: unknown;
}

/** Una partida del tablero plano: un valor que ninguna jugada modifica. */
export interface PartidaPlana {
  readonly variante: VariantePlana;
  readonly turno: Bando;
  readonly acabada: boolean;
  readonly ganador: Bando | null;
  readonly coronando?: unknown;
  readonly controlDe?: Readonly<Record<Bando, Bando>>;
  readonly piezas: readonly unknown[];
  readonly [clave: string]: unknown;
}

export type AccionPlana =
  | { readonly tipo: 'mover'; readonly desde: CasillaPlana; readonly hasta: CasillaPlana }
  | { readonly tipo: 'coronar'; readonly pieza: string }
  | { readonly tipo: 'colocar'; readonly pieza: string; readonly casilla: CasillaPlana }
  | { readonly tipo: 'coronarPeon'; readonly casilla: CasillaPlana }
  | { readonly tipo: 'voltear'; readonly casilla: CasillaPlana }
  | { readonly tipo: 'pasar' };

/** El módulo del motor de una variante: `crearPartida` y lo que use `acciones.js`. */
export interface ModuloMotor {
  crearPartida(...args: unknown[]): PartidaPlana;
  readonly ALIADO?: Readonly<Record<Bando, Bando>>;
  readonly [clave: string]: unknown;
}

/** El módulo de la CPU de una variante. */
export interface ModuloCpu {
  readonly [clave: string]: unknown;
}

export const MOTORES: Readonly<
  Record<string, { motor(): Promise<ModuloMotor>; cpu(): Promise<ModuloCpu> }>
>;
export function tieneRed(id: string): boolean;

export function accionesLegales(motor: ModuloMotor, partida: PartidaPlana): AccionPlana[];
export function aplicarAccion(
  motor: ModuloMotor,
  partida: PartidaPlana,
  accion: AccionPlana,
): PartidaPlana;
export function bandoQueDecide(partida: PartidaPlana): Bando;
export function elegirAccionCPU(
  idVariante: string,
  motor: ModuloMotor,
  cpu: ModuloCpu,
  partida: PartidaPlana,
  azar?: () => number,
): AccionPlana | null;
export function mismaAccion(a: unknown, b: unknown): boolean;
