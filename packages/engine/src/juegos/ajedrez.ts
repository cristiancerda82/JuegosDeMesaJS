import { crearAzar, Generador, type EstadoAzar } from '../baraja/azar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { error, ok } from '../resultado';

// ── Tipos ────────────────────────────────────────────────────────────────────

/** Minutos por jugador del reloj; 0 es sin reloj. */
export const RELOJES_AJEDREZ = [0, 5, 10, 15] as const;

/** La variante: el clásico o el 960, con la posición inicial al azar. */
export type VarianteAjedrez = 'clasico' | '960';

export interface ConfigAjedrez {
  /** Sin la opción, el clásico (partidas y salas de antes). */
  readonly variante?: VarianteAjedrez;
  /** Quién lleva las blancas, que empiezan. */
  readonly blancas: Asiento | 'azar';
  /**
   * Minutos por jugador; 0, sin reloj. El tiempo lo mide la sesión local contra la IA y el
   * servidor en red.
   */
  readonly reloj: (typeof RELOJES_AJEDREZ)[number];
}

export const CONFIG_AJEDREZ_POR_DEFECTO: ConfigAjedrez = { blancas: 0, reloj: 0 };

export const varianteAjedrez = (config: ConfigAjedrez): VarianteAjedrez =>
  config.variante ?? 'clasico';

/**
 * El reloj del Ajedrez, para quien mida el tiempo (spec juego-ajedrez): los milisegundos de cada
 * jugador con esta configuración (`null` sin reloj) y la acción que se juega por quien se queda
 * sin tiempo.
 */
export const RELOJ_AJEDREZ: {
  ms(config: ConfigAjedrez): number | null;
  readonly agotado: AccionAjedrez;
} = {
  ms: (config) => (config.reloj > 0 ? config.reloj * 60_000 : null),
  agotado: { tipo: 'sinTiempo' },
};

/** Códigos de las piezas: positivos los de las blancas y negativos los de las negras. */
export const PEON = 1;
export const CABALLO = 2;
export const ALFIL = 3;
export const TORRE = 4;
export const DAMA = 5;
export const REY = 6;

/** Letra interna de cada pieza (las españolas); el peón no lleva. */
export const LETRAS_AJEDREZ = ['', '', 'C', 'A', 'T', 'D', 'R'] as const;
export type LetraPromocion = 'D' | 'T' | 'A' | 'C';
const CODIGO_PROMOCION: Record<LetraPromocion, number> = {
  D: DAMA,
  T: TORRE,
  A: ALFIL,
  C: CABALLO,
};

/** Un código por casilla, indexada `fila * 8 + columna` (a1 = 0, h8 = 63); 0 es vacía. */
export type TableroAjedrez = readonly number[];

export type AccionAjedrez =
  | {
      readonly tipo: 'mover';
      readonly desde: number;
      readonly hasta: number;
      readonly promocion?: LetraPromocion;
    }
  | { readonly tipo: 'rendirse' }
  | { readonly tipo: 'ofrecerTablas' }
  | { readonly tipo: 'aceptarTablas' }
  | { readonly tipo: 'rechazarTablas' }
  | { readonly tipo: 'sinTiempo' };

export type AccionMoverAjedrez = Extract<AccionAjedrez, { tipo: 'mover' }>;

export interface JugadaAjedrez {
  readonly asiento: Asiento;
  readonly accion: AccionMoverAjedrez;
  /** La notación algebraica con las letras internas (españolas). */
  readonly notacion: string;
}

export type MotivoFinAjedrez =
  'mate' | 'ahogado' | 'repeticion' | 'cincuenta' | 'material' | 'rendicion' | 'tiempo' | 'acuerdo';

export interface FinAjedrez {
  readonly motivo: MotivoFinAjedrez;
  /** `null` en tablas. */
  readonly ganador: Asiento | null;
}

/** Derechos de enroque: corto y largo de las blancas, corto y largo de las negras. */
export const ENROQUE_CORTO_BLANCAS = 1;
export const ENROQUE_LARGO_BLANCAS = 2;
export const ENROQUE_CORTO_NEGRAS = 4;
export const ENROQUE_LARGO_NEGRAS = 8;

export interface EstadoAjedrez {
  readonly config: ConfigAjedrez;
  readonly azar: EstadoAzar;
  readonly tablero: TableroAjedrez;
  readonly blancas: Asiento;
  readonly turno: Asiento;
  /** Suma de los derechos de enroque que quedan. */
  readonly enroques: number;
  /** En el 960, el número de la posición inicial (0–959); `null` en el clásico. */
  readonly inicio?: number | null;
  /** Las columnas de la torre del enroque largo y del corto (las mismas para los dos colores). */
  readonly torres?: readonly [number, number];
  /** La columna inicial de los reyes. */
  readonly columnaRey?: number;
  /** La casilla donde se puede capturar al paso, o `null`. */
  readonly alPaso: number | null;
  /** Medias jugadas seguidas sin captura ni movimiento de peón. */
  readonly sinAvance: number;
  /** Claves de las posiciones desde la última captura o movimiento de peón, para la repetición. */
  readonly posiciones: readonly string[];
  readonly jaque: boolean;
  readonly jugadas: readonly JugadaAjedrez[];
  /** Los códigos de las piezas que ha capturado cada asiento. */
  readonly capturadas: readonly (readonly number[])[];
  /** El asiento que ofrece tablas mientras el rival decide, o `null`. */
  readonly tablas: Asiento | null;
  /** El que mueve ya ofreció tablas en este turno. */
  readonly ofrecidas: boolean;
  readonly fin: FinAjedrez | null;
}

/** Todo está a la vista. */
export interface VistaAjedrez extends Omit<EstadoAjedrez, 'azar' | 'turno'> {
  readonly asiento: Asiento | null;
  /** `null` cuando la partida ha terminado. */
  readonly turno: Asiento | null;
}

// ── Posición y jugadas ───────────────────────────────────────────────────────

/** Una posición para generar jugadas; `color` 0 son las blancas. La usan el motor y la IA. */
export interface PosicionAjedrez {
  readonly b: Int8Array;
  readonly color: 0 | 1;
  readonly enroques: number;
  /** −1 si no hay. */
  readonly alPaso: number;
  readonly sinAvance: number;
  /** Columnas de las torres del enroque largo y corto; sin ellas, las del clásico. */
  readonly torres?: readonly [number, number];
  /** Columna inicial de los reyes; sin ella, la del clásico. */
  readonly columnaRey?: number;
  /** En el 960 el enroque se codifica como el rey que va a la casilla de su torre. */
  readonly c960?: boolean;
}

export const TORRES_CLASICAS: readonly [number, number] = [0, 7];
export const COLUMNA_REY_CLASICA = 4;

/** Una jugada codificada: `desde | hasta << 6 | promoción << 12`. */
export type Movimiento = number;
export const desdeMovimiento = (m: Movimiento) => m & 63;
export const hastaMovimiento = (m: Movimiento) => (m >> 6) & 63;
export const promocionMovimiento = (m: Movimiento) => m >> 12;
const codificar = (desde: number, hasta: number, promocion = 0) =>
  desde | (hasta << 6) | (promocion << 12);

const SALTOS = [
  [1, 2],
  [2, 1],
  [2, -1],
  [1, -2],
  [-1, -2],
  [-2, -1],
  [-2, 1],
  [-1, 2],
] as const;
const RECTAS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
] as const;
const DIAGONALES = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
] as const;
const VECINAS = [...RECTAS, ...DIAGONALES];
const dentro = (f: number, c: number) => f >= 0 && f < 8 && c >= 0 && c < 8;

/** Si `casilla` está atacada por las piezas del color `por`. */
export function atacada(b: Int8Array, casilla: number, por: 0 | 1): boolean {
  const s = por === 0 ? 1 : -1;
  const f = casilla >> 3;
  const c = casilla & 7;
  // Peones: uno del color `por` ataca hacia delante en diagonal.
  const fp = f - s;
  for (const dc of [-1, 1]) {
    if (dentro(fp, c + dc) && b[fp * 8 + c + dc] === s * PEON) return true;
  }
  for (const [df, dc] of SALTOS) {
    if (dentro(f + df, c + dc) && b[(f + df) * 8 + c + dc] === s * CABALLO) return true;
  }
  for (const [df, dc] of VECINAS) {
    if (dentro(f + df, c + dc) && b[(f + df) * 8 + c + dc] === s * REY) return true;
  }
  for (const [lineas, pieza] of [
    [RECTAS, TORRE],
    [DIAGONALES, ALFIL],
  ] as const) {
    for (const [df, dc] of lineas) {
      let ff = f + df;
      let cc = c + dc;
      while (dentro(ff, cc)) {
        const p = b[ff * 8 + cc]!;
        if (p !== 0) {
          if (p === s * pieza || p === s * DAMA) return true;
          break;
        }
        ff += df;
        cc += dc;
      }
    }
  }
  return false;
}

export function casillaRey(b: Int8Array, color: 0 | 1): number {
  const rey = color === 0 ? REY : -REY;
  for (let i = 0; i < 64; i++) if (b[i] === rey) return i;
  return -1;
}

export const enJaque = (p: PosicionAjedrez) =>
  atacada(p.b, casillaRey(p.b, p.color), p.color === 0 ? 1 : 0);

/** Las jugadas posibles sin mirar si dejan el propio rey en jaque. */
function pseudolegales(p: PosicionAjedrez): Movimiento[] {
  const { b, color } = p;
  const s = color === 0 ? 1 : -1;
  const lista: Movimiento[] = [];
  const promociones = (desde: number, hasta: number) => {
    for (const pr of [DAMA, TORRE, ALFIL, CABALLO]) lista.push(codificar(desde, hasta, pr));
  };
  for (let i = 0; i < 64; i++) {
    const pieza = b[i]! * s;
    if (pieza <= 0) continue;
    const f = i >> 3;
    const c = i & 7;
    if (pieza === PEON) {
      const ff = f + s;
      const ultima = ff === 0 || ff === 7;
      if (dentro(ff, c) && b[ff * 8 + c] === 0) {
        if (ultima) promociones(i, ff * 8 + c);
        else lista.push(codificar(i, ff * 8 + c));
        const inicio = color === 0 ? 1 : 6;
        if (f === inicio && b[(f + 2 * s) * 8 + c] === 0)
          lista.push(codificar(i, (f + 2 * s) * 8 + c));
      }
      for (const dc of [-1, 1]) {
        if (!dentro(ff, c + dc)) continue;
        const h = ff * 8 + c + dc;
        if (b[h]! * s < 0) {
          if (ultima) promociones(i, h);
          else lista.push(codificar(i, h));
        } else if (h === p.alPaso) lista.push(codificar(i, h));
      }
      continue;
    }
    if (pieza === CABALLO || pieza === REY) {
      for (const [df, dc] of pieza === CABALLO ? SALTOS : VECINAS) {
        if (!dentro(f + df, c + dc)) continue;
        const h = (f + df) * 8 + c + dc;
        if (b[h]! * s <= 0) lista.push(codificar(i, h));
      }
      if (pieza === REY) lista.push(...enroquesPosibles(p, i));
      continue;
    }
    const lineas = pieza === TORRE ? RECTAS : pieza === ALFIL ? DIAGONALES : VECINAS;
    for (const [df, dc] of lineas) {
      let ff = f + df;
      let cc = c + dc;
      while (dentro(ff, cc)) {
        const h = ff * 8 + cc;
        const otra = b[h]! * s;
        if (otra > 0) break;
        lista.push(codificar(i, h));
        if (otra < 0) break;
        ff += df;
        cc += dc;
      }
    }
  }
  return lista;
}

/**
 * Los enroques del rey de la casilla `i`, sin mirar si dejan el rey en jaque al final (eso lo
 * filtra `legalesAjedrez`). Vale para el clásico y el 960: el rey acaba en la columna g o c y la
 * torre en la f o la d; las casillas que recorren los dos están libres salvo las suyas y el rey no
 * pasa ni cae en una casilla atacada, ni está en jaque.
 */
export function enroquesPosibles(p: PosicionAjedrez, i: number): Movimiento[] {
  const { b, color } = p;
  const s = color === 0 ? 1 : -1;
  const rival = color === 0 ? 1 : 0;
  const base = color === 0 ? 0 : 56;
  const columnaRey = p.columnaRey ?? COLUMNA_REY_CLASICA;
  if (i !== base + columnaRey) return [];
  const torres = p.torres ?? TORRES_CLASICAS;
  const lista: Movimiento[] = [];
  for (const lado of [1, 0] as const) {
    const derecho =
      color === 0
        ? lado === 1
          ? ENROQUE_CORTO_BLANCAS
          : ENROQUE_LARGO_BLANCAS
        : lado === 1
          ? ENROQUE_CORTO_NEGRAS
          : ENROQUE_LARGO_NEGRAS;
    const columnaTorre = torres[lado];
    if (!(p.enroques & derecho) || b[base + columnaTorre] !== s * TORRE) continue;
    const destinoRey = lado === 1 ? 6 : 2;
    const destinoTorre = lado === 1 ? 5 : 3;
    let libre = true;
    for (const [de, a] of [
      [columnaRey, destinoRey],
      [columnaTorre, destinoTorre],
    ] as const) {
      for (let c = Math.min(de, a); c <= Math.max(de, a) && libre; c++) {
        if (c !== columnaRey && c !== columnaTorre && b[base + c] !== 0) libre = false;
      }
    }
    if (!libre) continue;
    let segura = true;
    for (let c = Math.min(columnaRey, destinoRey); c <= Math.max(columnaRey, destinoRey); c++) {
      if (atacada(b, base + c, rival)) {
        segura = false;
        break;
      }
    }
    if (!segura) continue;
    lista.push(codificar(i, p.c960 ? base + columnaTorre : base + destinoRey));
  }
  return lista;
}

/** Si la jugada es un enroque: el rey va a su torre (960) o se mueve dos casillas (clásico). */
export function esEnroque(p: PosicionAjedrez, m: Movimiento): boolean {
  const desde = desdeMovimiento(m);
  const hasta = hastaMovimiento(m);
  const pieza = p.b[desde]!;
  if (Math.abs(pieza) !== REY) return false;
  const s = pieza > 0 ? 1 : -1;
  if (p.b[hasta] === s * TORRE) return true;
  return !p.c960 && Math.abs(hasta - desde) === 2;
}

/**
 * Quita los derechos de enroque de una casilla de rey o de torre que se toca, con las columnas
 * iniciales de la partida (las del clásico si no se dan).
 */
export function enroquesTras(
  enroques: number,
  casilla: number,
  torres: readonly [number, number] = TORRES_CLASICAS,
  columnaRey = COLUMNA_REY_CLASICA,
): number {
  const fila = casilla >> 3;
  if (fila !== 0 && fila !== 7) return enroques;
  const columna = casilla & 7;
  const corto = fila === 0 ? ENROQUE_CORTO_BLANCAS : ENROQUE_CORTO_NEGRAS;
  const largo = fila === 0 ? ENROQUE_LARGO_BLANCAS : ENROQUE_LARGO_NEGRAS;
  if (columna === columnaRey) return enroques & ~(corto | largo);
  if (columna === torres[0]) return enroques & ~largo;
  if (columna === torres[1]) return enroques & ~corto;
  return enroques;
}

/** La posición tras una jugada (sin comprobarla) y la pieza capturada (0 si ninguna). */
export function hacer(
  p: PosicionAjedrez,
  m: Movimiento,
): { posicion: PosicionAjedrez; capturada: number } {
  const b = p.b.slice();
  const desde = desdeMovimiento(m);
  const hasta = hastaMovimiento(m);
  const promocion = promocionMovimiento(m);
  const pieza = b[desde]!;
  const s = pieza > 0 ? 1 : -1;
  const sigue = (enroques: number) =>
    enroquesTras(
      enroquesTras(enroques, desde, p.torres, p.columnaRey),
      hasta,
      p.torres,
      p.columnaRey,
    );
  if (esEnroque(p, m)) {
    // El rey y la torre se quitan antes de colocarlos, porque en el 960 pueden cruzarse.
    const base = desde & 56;
    const torres = p.torres ?? TORRES_CLASICAS;
    const corto = p.c960 ? (hasta & 7) > (desde & 7) : hasta > desde;
    const torre = base + torres[corto ? 1 : 0];
    b[desde] = 0;
    b[torre] = 0;
    b[base + (corto ? 6 : 2)] = pieza;
    b[base + (corto ? 5 : 3)] = s * TORRE;
    return {
      posicion: {
        ...p,
        b,
        color: p.color === 0 ? 1 : 0,
        enroques: sigue(p.enroques),
        alPaso: -1,
        sinAvance: p.sinAvance + 1,
      },
      capturada: 0,
    };
  }
  let capturada = b[hasta]!;
  const peon = pieza * s === PEON;
  if (peon && hasta === p.alPaso) {
    capturada = b[hasta - 8 * s]!;
    b[hasta - 8 * s] = 0;
  }
  b[hasta] = promocion ? s * promocion : pieza;
  b[desde] = 0;
  return {
    posicion: {
      ...p,
      b,
      color: p.color === 0 ? 1 : 0,
      enroques: sigue(p.enroques),
      alPaso: peon && Math.abs(hasta - desde) === 16 ? (desde + hasta) / 2 : -1,
      sinAvance: peon || capturada !== 0 ? 0 : p.sinAvance + 1,
    },
    capturada,
  };
}

/** Las jugadas legales: las que no dejan el propio rey atacado. */
export function legalesAjedrez(p: PosicionAjedrez): Movimiento[] {
  const rival = p.color === 0 ? 1 : 0;
  return pseudolegales(p).filter((m) => {
    const { posicion } = hacer(p, m);
    return !atacada(posicion.b, casillaRey(posicion.b, p.color), rival);
  });
}

/** Clave de la posición para la repetición; la casilla al paso solo cuenta si se puede capturar. */
export function clavePosicion(p: PosicionAjedrez, legales?: readonly Movimiento[]): string {
  let alPaso = -1;
  if (p.alPaso >= 0) {
    const lista = legales ?? legalesAjedrez(p);
    if (
      lista.some(
        (m) => hastaMovimiento(m) === p.alPaso && Math.abs(p.b[desdeMovimiento(m)]!) === PEON,
      )
    )
      alPaso = p.alPaso;
  }
  return `${p.b.join(',')}|${p.color}|${p.enroques}|${alPaso}`;
}

/** Con este material nadie puede dar mate. */
export function materialInsuficiente(b: Int8Array): boolean {
  const menores: number[] = [];
  for (let i = 0; i < 64; i++) {
    const t = Math.abs(b[i]!);
    if (t === 0 || t === REY) continue;
    if (t !== ALFIL && t !== CABALLO) return false;
    menores.push(i);
  }
  if (menores.length <= 1) return true;
  // Solo alfiles, todos en casillas del mismo color.
  if (menores.some((i) => Math.abs(b[i]!) !== ALFIL)) return false;
  const colorCasilla = (i: number) => ((i >> 3) + (i & 7)) % 2;
  return menores.every((i) => colorCasilla(i) === colorCasilla(menores[0]!));
}

/** Si el color tiene material con el que pudiera dar mate (para el fin por tiempo). */
function puedeDarMate(b: Int8Array, color: 0 | 1): boolean {
  const s = color === 0 ? 1 : -1;
  let menores = 0;
  for (let i = 0; i < 64; i++) {
    const t = b[i]! * s;
    if (t <= 0 || t === REY) continue;
    if (t === CABALLO || t === ALFIL) menores++;
    else return true;
  }
  return menores >= 2;
}

// ── Notación ─────────────────────────────────────────────────────────────────

/** La notación con las letras internas, antes de añadir «+» o «#». */
function notacionBase(p: PosicionAjedrez, m: Movimiento, legales: readonly Movimiento[]): string {
  const desde = desdeMovimiento(m);
  const hasta = hastaMovimiento(m);
  const tipo = Math.abs(p.b[desde]!);
  const casilla = (i: number) => `${String.fromCharCode(97 + (i & 7))}${(i >> 3) + 1}`;
  if (esEnroque(p, m)) {
    const corto = p.c960 ? (hasta & 7) > (desde & 7) : hasta > desde;
    return corto ? 'O-O' : 'O-O-O';
  }
  const captura = p.b[hasta] !== 0 || (tipo === PEON && hasta === p.alPaso);
  if (tipo === PEON) {
    const pr = promocionMovimiento(m);
    return `${captura ? `${casilla(desde)[0]}x` : ''}${casilla(hasta)}${pr ? `=${LETRAS_AJEDREZ[pr]}` : ''}`;
  }
  const otras = legales.filter(
    (o) =>
      o !== m &&
      hastaMovimiento(o) === hasta &&
      Math.abs(p.b[desdeMovimiento(o)]!) === tipo &&
      desdeMovimiento(o) !== desde,
  );
  let aclarar = '';
  if (otras.length > 0) {
    const misma = (f: (i: number) => number) =>
      otras.some((o) => f(desdeMovimiento(o)) === f(desde));
    const columna = casilla(desde)[0]!;
    const fila = casilla(desde)[1]!;
    if (!misma((i) => i & 7)) aclarar = columna;
    else if (!misma((i) => i >> 3)) aclarar = fila;
    else aclarar = columna + fila;
  }
  return `${LETRAS_AJEDREZ[tipo]}${aclarar}${captura ? 'x' : ''}${casilla(hasta)}`;
}

/** Las letras de las piezas en un idioma: rey, dama, torre, alfil y caballo. */
export interface LetrasPiezas {
  readonly R: string;
  readonly D: string;
  readonly T: string;
  readonly A: string;
  readonly C: string;
}

/** Escribe una notación interna con las letras de un idioma. */
export const notacionAjedrez = (notacion: string, letras: LetrasPiezas) =>
  notacion.replace(/[RDTAC]/g, (l) => letras[l as keyof LetrasPiezas]);

// ── Estado del motor ─────────────────────────────────────────────────────────

const POSICION_INICIAL = [
  TORRE, CABALLO, ALFIL, DAMA, REY, ALFIL, CABALLO, TORRE,
  ...new Array<number>(8).fill(PEON),
  ...new Array<number>(32).fill(0),
  ...new Array<number>(8).fill(-PEON),
  -TORRE, -CABALLO, -ALFIL, -DAMA, -REY, -ALFIL, -CABALLO, -TORRE,
]; // prettier-ignore

/** Las parejas de casillas de los caballos entre las cinco libres, para numerar el 960. */
const CABALLOS_960 = [
  [0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4],
] as const; // prettier-ignore

/**
 * Las piezas de la primera fila de las blancas en la posición `n` del 960 (0–959), con la
 * numeración habitual: la 518 es la clásica.
 */
export function posicion960(n: number): number[] {
  if (!Number.isInteger(n) || n < 0 || n > 959)
    throw new RangeError(`Posición 960 fuera de rango: ${n}`);
  const fila = new Array<number>(8).fill(0);
  fila[2 * (n % 4) + 1] = ALFIL;
  fila[2 * (Math.floor(n / 4) % 4)] = ALFIL;
  const libres = () => fila.flatMap((p, c) => (p === 0 ? [c] : []));
  fila[libres()[Math.floor(n / 16) % 6]!] = DAMA;
  const [c1, c2] = CABALLOS_960[Math.floor(n / 96)]!;
  const quedan = libres();
  fila[quedan[c1]!] = CABALLO;
  fila[quedan[c2]!] = CABALLO;
  const [t1, r, t2] = libres();
  fila[t1!] = TORRE;
  fila[r!] = REY;
  fila[t2!] = TORRE;
  return fila;
}

/** El tablero inicial de una fila de piezas de atrás, con las negras en espejo. */
function tableroInicial(fila: readonly number[]): number[] {
  return [
    ...fila,
    ...new Array<number>(8).fill(PEON),
    ...new Array<number>(32).fill(0),
    ...new Array<number>(8).fill(-PEON),
    ...fila.map((p) => -p),
  ];
}

const colorDe = (e: Pick<EstadoAjedrez, 'blancas'>, asiento: Asiento): 0 | 1 =>
  asiento === e.blancas ? 0 : 1;
const asientoDe = (e: Pick<EstadoAjedrez, 'blancas'>, color: 0 | 1): Asiento =>
  color === 0 ? e.blancas : 1 - e.blancas;

/** La posición de generación de jugadas de un estado (o de una vista). */
export function posicionDe(
  e: Pick<EstadoAjedrez, 'tablero' | 'blancas' | 'turno' | 'enroques' | 'alPaso' | 'sinAvance'> &
    Partial<Pick<EstadoAjedrez, 'inicio' | 'torres' | 'columnaRey'>>,
): PosicionAjedrez {
  const posicion: PosicionAjedrez = {
    b: Int8Array.from(e.tablero),
    color: colorDe(e, e.turno),
    enroques: e.enroques,
    alPaso: e.alPaso ?? -1,
    sinAvance: e.sinAvance,
  };
  if (e.inicio === null || e.inicio === undefined) return posicion;
  return {
    ...posicion,
    torres: e.torres ?? TORRES_CLASICAS,
    columnaRey: e.columnaRey ?? COLUMNA_REY_CLASICA,
    c960: true,
  };
}

/**
 * Los campos de la posición de un FEN (piezas, turno, enroques y al paso), con las blancas en el
 * asiento 0. Para los tests y los ejemplos de la guía.
 */
export function posicionFen(
  fen: string,
): Pick<EstadoAjedrez, 'tablero' | 'turno' | 'enroques' | 'alPaso' | 'sinAvance' | 'blancas'> {
  const [piezas, turno, enroques, alPaso, sinAvance] = fen.trim().split(/\s+/);
  const codigos: Record<string, number> = {
    p: PEON,
    n: CABALLO,
    b: ALFIL,
    r: TORRE,
    q: DAMA,
    k: REY,
  };
  const tablero = new Array<number>(64).fill(0);
  piezas!.split('/').forEach((fila, k) => {
    let c = 0;
    for (const ch of fila) {
      if (/\d/.test(ch)) c += Number(ch);
      else {
        const codigo = codigos[ch.toLowerCase()]!;
        tablero[(7 - k) * 8 + c] = ch === ch.toUpperCase() ? codigo : -codigo;
        c++;
      }
    }
  });
  const derechos =
    (enroques?.includes('K') ? ENROQUE_CORTO_BLANCAS : 0) |
    (enroques?.includes('Q') ? ENROQUE_LARGO_BLANCAS : 0) |
    (enroques?.includes('k') ? ENROQUE_CORTO_NEGRAS : 0) |
    (enroques?.includes('q') ? ENROQUE_LARGO_NEGRAS : 0);
  const casilla =
    alPaso && alPaso !== '-' ? (Number(alPaso[1]) - 1) * 8 + alPaso.charCodeAt(0) - 97 : null;
  return {
    tablero,
    blancas: 0,
    turno: turno === 'b' ? 1 : 0,
    enroques: derechos,
    alPaso: casilla,
    sinAvance: Number(sinAvance ?? 0),
  };
}

const accionDe = (m: Movimiento): AccionMoverAjedrez => {
  const pr = promocionMovimiento(m);
  const base = { tipo: 'mover' as const, desde: desdeMovimiento(m), hasta: hastaMovimiento(m) };
  return pr ? { ...base, promocion: LETRAS_AJEDREZ[pr] as LetraPromocion } : base;
};

const movimientoDe = (a: AccionMoverAjedrez): Movimiento =>
  codificar(a.desde, a.hasta, a.promocion ? CODIGO_PROMOCION[a.promocion] : 0);

/** Las acciones de mover legales de un estado, en el orden de generación. */
export function movimientosAjedrez(e: EstadoAjedrez): AccionMoverAjedrez[] {
  return legalesAjedrez(posicionDe(e)).map(accionDe);
}

function terminar(
  e: EstadoAjedrez,
  motivo: MotivoFinAjedrez,
  ganador: Asiento | null,
): EstadoAjedrez {
  return { ...e, fin: { motivo, ganador }, tablas: null };
}

export const ajedrez: Juego<ConfigAjedrez, EstadoAjedrez, AccionAjedrez, VistaAjedrez> = {
  id: 'ajedrez',

  crear(config, semilla) {
    if (config.blancas !== 'azar' && config.blancas !== 0 && config.blancas !== 1) {
      return error('Las blancas las lleva el asiento 0, el 1 o uno al azar');
    }
    if (!RELOJES_AJEDREZ.includes(config.reloj))
      return error('El reloj es de 0, 5, 10 o 15 minutos');
    if (config.variante !== undefined && config.variante !== 'clasico' && config.variante !== '960')
      return error('La variante es la clásica o la 960');
    const g = new Generador(crearAzar(semilla));
    const blancas = config.blancas === 'azar' ? g.enteroHasta(2) : config.blancas;
    // El número del 960 se sortea después de las blancas, para no cambiar el azar del clásico.
    let variante = {};
    let tablero = POSICION_INICIAL;
    if (varianteAjedrez(config) === '960') {
      const inicio = g.enteroHasta(960);
      const fila = posicion960(inicio);
      const columnas = fila.flatMap((p, c) => (p === TORRE ? [c] : []));
      tablero = tableroInicial(fila);
      variante = {
        inicio,
        torres: [columnas[0]!, columnas[1]!] as const,
        columnaRey: fila.indexOf(REY),
      };
    }
    const base = {
      tablero,
      blancas,
      turno: blancas,
      enroques: 15,
      alPaso: null,
      sinAvance: 0,
      ...variante,
    };
    return ok({
      config,
      azar: g.estado(),
      ...base,
      posiciones: [clavePosicion(posicionDe(base))],
      jaque: false,
      jugadas: [],
      capturadas: [[], []],
      tablas: null,
      ofrecidas: false,
      fin: null,
    });
  },

  asientos: () => 2,

  accionesLegales(e, asiento) {
    if (e.fin !== null) return [];
    if (e.tablas !== null) {
      if (asiento !== 1 - e.tablas) return [];
      // Mientras decide corre su reloj: también se le puede acabar el tiempo.
      const respuestas: AccionAjedrez[] = [{ tipo: 'aceptarTablas' }, { tipo: 'rechazarTablas' }];
      if (e.config.reloj > 0) respuestas.push({ tipo: 'sinTiempo' });
      return respuestas;
    }
    if (asiento !== e.turno) return [];
    const acciones: AccionAjedrez[] = movimientosAjedrez(e);
    acciones.push({ tipo: 'rendirse' });
    if (!e.ofrecidas) acciones.push({ tipo: 'ofrecerTablas' });
    if (e.config.reloj > 0) acciones.push({ tipo: 'sinTiempo' });
    return acciones;
  },

  transicion(e, asiento, accion) {
    switch (accion.tipo) {
      case 'rendirse':
        return terminar(e, 'rendicion', 1 - asiento);
      case 'ofrecerTablas':
        return { ...e, tablas: asiento, ofrecidas: true };
      case 'aceptarTablas':
        return terminar(e, 'acuerdo', null);
      case 'rechazarTablas':
        return { ...e, tablas: null };
      case 'sinTiempo': {
        const rival = colorDe(e, 1 - asiento);
        return puedeDarMate(Int8Array.from(e.tablero), rival)
          ? terminar(e, 'tiempo', 1 - asiento)
          : terminar(e, 'tiempo', null);
      }
      case 'mover': {
        const antes = posicionDe(e);
        const legales = legalesAjedrez(antes);
        const m = movimientoDe(accion);
        const base = notacionBase(antes, m, legales);
        const { posicion, capturada } = hacer(antes, m);
        const legalesRival = legalesAjedrez(posicion);
        const jaque = enJaque(posicion);
        const notacion = base + (jaque ? (legalesRival.length === 0 ? '#' : '+') : '');
        const clave = clavePosicion(posicion, legalesRival);
        const irreversible = posicion.sinAvance === 0;
        const capturadas = e.capturadas.map((lista, a) =>
          a === asiento && capturada !== 0 ? [...lista, Math.abs(capturada)] : lista,
        );
        const tras: EstadoAjedrez = {
          ...e,
          tablero: Array.from(posicion.b),
          turno: 1 - asiento,
          enroques: posicion.enroques,
          alPaso: posicion.alPaso >= 0 ? posicion.alPaso : null,
          sinAvance: posicion.sinAvance,
          posiciones: irreversible ? [clave] : [...e.posiciones, clave],
          jaque,
          jugadas: [...e.jugadas, { asiento, accion, notacion }],
          capturadas,
          ofrecidas: false,
        };
        if (legalesRival.length === 0)
          return terminar(tras, jaque ? 'mate' : 'ahogado', jaque ? asiento : null);
        if (tras.posiciones.filter((k) => k === clave).length >= 3)
          return terminar(tras, 'repeticion', null);
        if (tras.sinAvance >= 100) return terminar(tras, 'cincuenta', null);
        if (materialInsuficiente(posicion.b)) return terminar(tras, 'material', null);
        return tras;
      }
    }
  },

  vistaDe(e, asiento) {
    const { azar: _azar, ...resto } = e;
    // Con una oferta de tablas pendiente, el que tiene que decidir es el rival.
    const decide = e.tablas === null ? e.turno : 1 - e.tablas;
    return { ...resto, asiento, turno: e.fin === null ? decide : null };
  },

  resultado(e): Fin | null {
    if (e.fin === null) return null;
    if (e.fin.ganador === null) return { ganadores: [], empate: true };
    return { ganadores: [e.fin.ganador], empate: false };
  },
};

/** El asiento de un color, para quien tiene una vista. */
export const asientoColorAjedrez = asientoDe;
/** El color (0 blancas) de un asiento. */
export const colorAsientoAjedrez = colorDe;
