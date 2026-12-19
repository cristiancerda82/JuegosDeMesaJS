import { Generador } from '../baraja/azar';
import {
  ALFIL,
  CABALLO,
  DAMA,
  desdeMovimiento,
  COLUMNA_REY_CLASICA,
  enroquesTras,
  TORRES_CLASICAS,
  hastaMovimiento,
  LETRAS_AJEDREZ,
  legalesAjedrez,
  PEON,
  posicionDe,
  promocionMovimiento,
  REY,
  TORRE,
  type AccionAjedrez,
  type Movimiento,
  type PosicionAjedrez,
  type VistaAjedrez,
} from '../juegos/ajedrez';
import type { Asiento } from '../motor/contrato';
import type { Agente } from './agente';

// ── Valoración (design de juego-ajedrez, decisión 6) ────────────────────────

/** Valor de cada pieza en centipeones, por código. */
export const VALOR_PIEZA = [0, 100, 320, 330, 500, 900, 0] as const;
const PAREJA_ALFILES = 30;
const DOBLADO = 15;
const AISLADO = 12;
const COLUMNA_ABIERTA = 15;
/** Con menos material sin peones que esto por cada lado (o sin damas), es el final. */
const MATERIAL_FINAL = 1300;
/** Ventaja a partir de la que se empuja al rey rival al borde para darle mate. */
const VENTAJA_MATE = 400;

/**
 * Tablas de posición por pieza para las blancas, de la fila 8 a la 1 (como se ve el tablero);
 * las negras usan la misma tabla reflejada.
 */
const TABLAS: Record<number, readonly number[]> = {
  [PEON]: [
    0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30, 20, 10, 10, 5, 5,
    10, 25, 25, 10, 5, 5, 0, 0, 0, 20, 20, 0, 0, 0, 5, -5, -10, 0, 0, -10, -5, 5, 5, 10, 10, -20,
    -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0,
  ],
  [CABALLO]: [
    -50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30, 0, 10, 15, 15, 10,
    0, -30, -30, 5, 15, 20, 20, 15, 5, -30, -30, 0, 15, 20, 20, 15, 0, -30, -30, 5, 10, 15, 15, 10,
    5, -30, -40, -20, 0, 5, 5, 0, -20, -40, -50, -40, -30, -30, -30, -30, -40, -50,
  ],
  [ALFIL]: [
    -20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 10, 10, 5, 0,
    -10, -10, 5, 5, 10, 10, 5, 5, -10, -10, 0, 10, 10, 10, 10, 0, -10, -10, 10, 10, 10, 10, 10, 10,
    -10, -10, 5, 0, 0, 0, 0, 5, -10, -20, -10, -10, -10, -10, -10, -10, -20,
  ],
  [TORRE]: [
    0, 0, 0, 0, 0, 0, 0, 0, 5, 10, 10, 10, 10, 10, 10, 5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0,
    0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, 0, 0, 0,
    5, 5, 0, 0, 0,
  ],
  [DAMA]: [
    -20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 5, 5, 5, 0, -10,
    -5, 0, 5, 5, 5, 5, 0, -5, 0, 0, 5, 5, 5, 5, 0, -5, -10, 5, 5, 5, 5, 5, 0, -10, -10, 0, 5, 0, 0,
    0, 0, -10, -20, -10, -10, -5, -5, -10, -10, -20,
  ],
  [REY]: [
    -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40,
    -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -20, -30, -30, -40, -40, -30,
    -30, -20, -10, -20, -20, -20, -20, -20, -20, -10, 20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0,
    10, 30, 20,
  ],
};
const REY_FINAL = [
  -50, -40, -30, -20, -20, -30, -40, -50, -30, -20, -10, 0, 0, -10, -20, -30, -30, -10, 20, 30, 30,
  20, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10,
  20, 30, 30, 20, -10, -30, -30, -30, 0, 0, 0, 0, -30, -30, -50, -30, -30, -30, -30, -30, -30, -50,
];

/** Índice en las tablas de una casilla para las blancas (`s` = 1) o las negras (−1). */
const indiceTabla = (i: number, s: number) => (s > 0 ? (7 - (i >> 3)) * 8 + (i & 7) : i);

// Memoria de trabajo de la valoración, que se llama en cada hoja de la búsqueda.
const MATERIAL = new Int32Array(2);
const DAMAS = new Int32Array(2);
const ALFILES = new Int32Array(2);
const REYES = new Int32Array(2);
const PUNTOS = new Int32Array(2);
const PEONES_COLUMNA = [new Int32Array(8), new Int32Array(8)];

/** Valoración en centipeones para el color `color` (0 blancas). */
export function valorarAjedrez(b: Int8Array, color: 0 | 1): number {
  const material = MATERIAL;
  const damas = DAMAS;
  const alfiles = ALFILES;
  const reyes = REYES;
  const peonesColumna = PEONES_COLUMNA;
  material.fill(0);
  damas.fill(0);
  alfiles.fill(0);
  peonesColumna[0]!.fill(0);
  peonesColumna[1]!.fill(0);
  for (let i = 0; i < 64; i++) {
    const p = b[i]!;
    if (p === 0) continue;
    const lado = p > 0 ? 0 : 1;
    const t = Math.abs(p);
    if (t === PEON) peonesColumna[lado]![i & 7]!++;
    else if (t === REY) reyes[lado] = i;
    else material[lado]! += VALOR_PIEZA[t]!;
    if (t === DAMA) damas[lado]!++;
    if (t === ALFIL) alfiles[lado]!++;
  }
  const final =
    (damas[0] === 0 && damas[1] === 0) ||
    (material[0]! <= MATERIAL_FINAL && material[1]! <= MATERIAL_FINAL);
  const puntos = PUNTOS;
  puntos.fill(0);
  for (let i = 0; i < 64; i++) {
    const p = b[i]!;
    if (p === 0) continue;
    const lado = p > 0 ? 0 : 1;
    const s = p > 0 ? 1 : -1;
    const t = Math.abs(p);
    const tabla = t === REY && final ? REY_FINAL : TABLAS[t]!;
    let v = VALOR_PIEZA[t]! + tabla[indiceTabla(i, s)]!;
    if (t === TORRE) {
      const col = i & 7;
      if (peonesColumna[0]![col] === 0 && peonesColumna[1]![col] === 0) v += COLUMNA_ABIERTA;
    }
    puntos[lado]! += v;
  }
  for (let lado = 0; lado < 2; lado++) {
    if (alfiles[lado]! >= 2) puntos[lado]! += PAREJA_ALFILES;
    const columnas = peonesColumna[lado]!;
    for (let col = 0; col < 8; col++) {
      const n = columnas[col]!;
      if (n === 0) continue;
      if (n > 1) puntos[lado]! -= DOBLADO * (n - 1);
      if ((columnas[col - 1] ?? 0) === 0 && (columnas[col + 1] ?? 0) === 0)
        puntos[lado]! -= AISLADO * n;
    }
  }
  let valor = puntos[color]! - puntos[1 - color]!;
  // En un final ganado, acercar el rey propio y llevar el rival al borde para darle mate.
  if (final && Math.abs(valor) > VENTAJA_MATE) {
    const fuerte = valor > 0 ? color : 1 - color;
    const rf = reyes[fuerte]!;
    const rd = reyes[1 - fuerte]!;
    const borde = Math.abs((rd >> 3) - 3.5) + Math.abs((rd & 7) - 3.5);
    const cerca = 14 - Math.abs((rf >> 3) - (rd >> 3)) - Math.abs((rf & 7) - (rd & 7));
    const empuje = Math.round(10 * borde + 4 * cerca);
    valor += fuerte === color ? empuje : -empuje;
  }
  return valor;
}

// ── Búsqueda propia (design de juego-ajedrez, riesgos: hacer y deshacer en el sitio) ──

/** Valor de un mate (antes de restar la distancia). */
const MATE = 1_000_000;
const MAX_PLY = 64;
const MAX_JUGADAS = 256;

/** Números al azar fijos para las huellas incrementales de las posiciones. */
const ZOBRIST = (() => {
  let s = 0x9e3779b9;
  const siguiente = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return (t ^ (t >>> 14)) >>> 0;
  };
  const piezas = Array.from({ length: 13 }, () => Uint32Array.from({ length: 64 }, siguiente));
  return {
    piezas,
    color: siguiente(),
    enroques: Uint32Array.from({ length: 16 }, siguiente),
    alPaso: Uint32Array.from({ length: 65 }, siguiente),
  };
})();

const SALTOS_C = [17, 15, 10, 6, -6, -10, -15, -17];
const SALTOS_DF = [2, 2, 1, 1, -1, -1, -2, -2];
const VECINAS_C = [1, -1, 8, -8, 9, 7, -7, -9];
const VECINAS_DF = [0, 0, 1, -1, 1, 1, -1, -1];
const RECTAS_D = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];
const DIAG_D = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];

class SinNodos extends Error {}

/** Un tablero de búsqueda que se modifica y se restaura en el sitio. */
class Tablero {
  readonly b: Int8Array;
  color: 0 | 1;
  enroques: number;
  alPaso: number;
  sinAvance: number;
  hash: number;
  /** Columnas de las torres del enroque largo y corto, y la del rey (las del clásico o las del 960). */
  readonly torres: readonly [number, number];
  readonly columnaRey: number;
  /** En el 960 el enroque es el rey que va a la casilla de su torre. */
  readonly c960: boolean;
  readonly reyes = new Int8Array(2);
  /** Huellas de la partida y de la búsqueda, con el índice de la última irreversible. */
  readonly historia = new Uint32Array(1024);
  nHistoria = 0;
  irreversible = 0;
  nodos = 0;
  maxNodos = 0;
  readonly jugadas = Array.from({ length: MAX_PLY }, () => new Int32Array(MAX_JUGADAS));
  readonly prioridades = Array.from({ length: MAX_PLY }, () => new Int32Array(MAX_JUGADAS));
  // Lo necesario para deshacer cada jugada, por ply.
  readonly dCapturada = new Int8Array(MAX_PLY);
  readonly dCasillaCaptura = new Int8Array(MAX_PLY);
  readonly dEnroques = new Int8Array(MAX_PLY);
  readonly dAlPaso = new Int8Array(MAX_PLY);
  readonly dSinAvance = new Int16Array(MAX_PLY);
  readonly dHash = new Uint32Array(MAX_PLY);
  readonly dIrreversible = new Int16Array(MAX_PLY);
  /** 0 si la jugada no fue un enroque; 1 el corto y 2 el largo. */
  readonly dEnroque = new Int8Array(MAX_PLY);

  constructor(p: PosicionAjedrez, historia: readonly number[]) {
    this.b = p.b.slice();
    this.color = p.color;
    this.enroques = p.enroques;
    this.alPaso = p.alPaso;
    this.sinAvance = p.sinAvance;
    this.torres = p.torres ?? TORRES_CLASICAS;
    this.columnaRey = p.columnaRey ?? COLUMNA_REY_CLASICA;
    this.c960 = p.c960 ?? false;
    for (let i = 0; i < 64; i++) {
      if (this.b[i] === REY) this.reyes[0] = i;
      if (this.b[i] === -REY) this.reyes[1] = i;
    }
    this.hash = huellaCompleta(this.b, this.color, this.enroques, this.alPaso);
    // La historia de la partida, sin la posición actual, y la actual al final.
    for (const h of historia.slice(0, -1)) this.historia[this.nHistoria++] = h;
    this.historia[this.nHistoria++] = this.hash;
  }

  atacada(casilla: number, por: 0 | 1): boolean {
    const b = this.b;
    const s = por === 0 ? 1 : -1;
    const f = casilla >> 3;
    const c = casilla & 7;
    const fp = f - s;
    if (fp >= 0 && fp < 8) {
      if (c > 0 && b[fp * 8 + c - 1] === s * PEON) return true;
      if (c < 7 && b[fp * 8 + c + 1] === s * PEON) return true;
    }
    for (let k = 0; k < 8; k++) {
      const h = casilla + SALTOS_C[k]!;
      if (h < 0 || h > 63 || (h >> 3) - f !== SALTOS_DF[k]) continue;
      if (Math.abs((h & 7) - c) > 2) continue;
      if (b[h] === s * CABALLO) return true;
    }
    for (let k = 0; k < 8; k++) {
      const h = casilla + VECINAS_C[k]!;
      if (h < 0 || h > 63 || (h >> 3) - f !== VECINAS_DF[k] || Math.abs((h & 7) - c) > 1) continue;
      if (b[h] === s * REY) return true;
    }
    for (let k = 0; k < 4; k++) {
      const [df, dc] = RECTAS_D[k]!;
      let ff = f + df!;
      let cc = c + dc!;
      while (ff >= 0 && ff < 8 && cc >= 0 && cc < 8) {
        const p = b[ff * 8 + cc]!;
        if (p !== 0) {
          if (p === s * TORRE || p === s * DAMA) return true;
          break;
        }
        ff += df!;
        cc += dc!;
      }
    }
    for (let k = 0; k < 4; k++) {
      const [df, dc] = DIAG_D[k]!;
      let ff = f + df!;
      let cc = c + dc!;
      while (ff >= 0 && ff < 8 && cc >= 0 && cc < 8) {
        const p = b[ff * 8 + cc]!;
        if (p !== 0) {
          if (p === s * ALFIL || p === s * DAMA) return true;
          break;
        }
        ff += df!;
        cc += dc!;
      }
    }
    return false;
  }

  enJaque(): boolean {
    return this.atacada(this.reyes[this.color]!, this.color === 0 ? 1 : 0);
  }

  /** Libres las columnas de `de` a `a` en la fila `base`, salvo las del rey y la torre que enrocan. */
  caminoLibre(base: number, de: number, a: number, columnaTorre: number): boolean {
    for (let col = Math.min(de, a); col <= Math.max(de, a); col++) {
      if (col !== this.columnaRey && col !== columnaTorre && this.b[base + col] !== 0) return false;
    }
    return true;
  }

  /** Genera en `jugadas[ply]` las jugadas posibles (sin mirar el jaque); devuelve cuántas. */
  generar(ply: number, soloRuidosas: boolean): number {
    const b = this.b;
    const lista = this.jugadas[ply]!;
    const prio = this.prioridades[ply]!;
    const color = this.color;
    const s = color === 0 ? 1 : -1;
    const rival = color === 0 ? 1 : 0;
    let n = 0;
    const anadir = (desde: number, hasta: number, promocion: number) => {
      const victima = Math.abs(b[hasta]!);
      if (
        soloRuidosas &&
        victima === 0 &&
        promocion !== DAMA &&
        !(hasta === this.alPaso && Math.abs(b[desde]!) === PEON)
      )
        return;
      lista[n] = desde | (hasta << 6) | (promocion << 12);
      prio[n] =
        victima !== 0
          ? 10_000 + 10 * VALOR_PIEZA[victima]! - VALOR_PIEZA[Math.abs(b[desde]!)]!
          : promocion
            ? 9_000 + VALOR_PIEZA[promocion]!
            : 0;
      n++;
    };
    for (let i = 0; i < 64; i++) {
      const pieza = b[i]! * s;
      if (pieza <= 0) continue;
      const f = i >> 3;
      const c = i & 7;
      if (pieza === PEON) {
        const ff = f + s;
        const ultima = ff === 0 || ff === 7;
        const delante = ff * 8 + c;
        if (b[delante] === 0) {
          if (ultima) {
            anadir(i, delante, DAMA);
            if (!soloRuidosas) for (const pr of [TORRE, ALFIL, CABALLO]) anadir(i, delante, pr);
          } else if (!soloRuidosas) {
            anadir(i, delante, 0);
            if (f === (color === 0 ? 1 : 6) && b[delante + 8 * s] === 0)
              anadir(i, delante + 8 * s, 0);
          }
        }
        for (const dc of [-1, 1]) {
          const cc = c + dc;
          if (cc < 0 || cc > 7) continue;
          const h = ff * 8 + cc;
          if (b[h]! * s < 0) {
            if (ultima) {
              anadir(i, h, DAMA);
              if (!soloRuidosas) for (const pr of [TORRE, ALFIL, CABALLO]) anadir(i, h, pr);
            } else anadir(i, h, 0);
          } else if (h === this.alPaso) anadir(i, h, 0);
        }
        continue;
      }
      if (pieza === CABALLO) {
        for (let k = 0; k < 8; k++) {
          const h = i + SALTOS_C[k]!;
          if (h < 0 || h > 63 || (h >> 3) - f !== SALTOS_DF[k] || Math.abs((h & 7) - c) > 2)
            continue;
          if (b[h]! * s <= 0) anadir(i, h, 0);
        }
        continue;
      }
      if (pieza === REY) {
        for (let k = 0; k < 8; k++) {
          const h = i + VECINAS_C[k]!;
          if (h < 0 || h > 63 || (h >> 3) - f !== VECINAS_DF[k] || Math.abs((h & 7) - c) > 1)
            continue;
          if (b[h]! * s <= 0) anadir(i, h, 0);
        }
        if (soloRuidosas) continue;
        const base = color === 0 ? 0 : 56;
        if (i !== base + this.columnaRey) continue;
        for (const lado of [1, 0] as const) {
          const derecho = (lado === 1 ? 1 : 2) << (color === 0 ? 0 : 2);
          const columnaTorre = this.torres[lado];
          if (!(this.enroques & derecho) || b[base + columnaTorre] !== s * TORRE) continue;
          const destinoRey = lado === 1 ? 6 : 2;
          const destinoTorre = lado === 1 ? 5 : 3;
          if (
            !this.caminoLibre(base, this.columnaRey, destinoRey, columnaTorre) ||
            !this.caminoLibre(base, columnaTorre, destinoTorre, columnaTorre)
          )
            continue;
          let segura = true;
          const desdeC = Math.min(this.columnaRey, destinoRey);
          const hastaC = Math.max(this.columnaRey, destinoRey);
          for (let col = desdeC; col <= hastaC && segura; col++) {
            if (this.atacada(base + col, rival)) segura = false;
          }
          if (!segura) continue;
          // Se añade aparte: con el 960 la casilla de llegada es la de la torre propia.
          lista[n] = i | ((this.c960 ? base + columnaTorre : base + destinoRey) << 6);
          prio[n] = 0;
          n++;
        }
        continue;
      }
      const lineas =
        pieza === TORRE ? RECTAS_D : pieza === ALFIL ? DIAG_D : [...RECTAS_D, ...DIAG_D];
      for (const [df, dc] of lineas) {
        let ff = f + df!;
        let cc = c + dc!;
        while (ff >= 0 && ff < 8 && cc >= 0 && cc < 8) {
          const h = ff * 8 + cc;
          const otra = b[h]! * s;
          if (otra > 0) break;
          anadir(i, h, 0);
          if (otra < 0) break;
          ff += df!;
          cc += dc!;
        }
      }
    }
    return n;
  }

  /** Pone en la posición `k` la jugada de más prioridad entre `k` y `n`. */
  elegir(ply: number, k: number, n: number): number {
    const lista = this.jugadas[ply]!;
    const prio = this.prioridades[ply]!;
    let mejor = k;
    for (let j = k + 1; j < n; j++) if (prio[j]! > prio[mejor]!) mejor = j;
    if (mejor !== k) {
      const m = lista[k]!;
      lista[k] = lista[mejor]!;
      lista[mejor] = m;
      const p = prio[k]!;
      prio[k] = prio[mejor]!;
      prio[mejor] = p;
    }
    return lista[k]!;
  }

  hacer(m: number, ply: number): void {
    const b = this.b;
    const z = ZOBRIST;
    const desde = m & 63;
    const hasta = (m >> 6) & 63;
    const promocion = m >> 12;
    const pieza = b[desde]!;
    const s = pieza > 0 ? 1 : -1;
    const tipo = pieza * s;
    this.dEnroques[ply] = this.enroques;
    this.dAlPaso[ply] = this.alPaso;
    this.dSinAvance[ply] = this.sinAvance;
    this.dHash[ply] = this.hash;
    this.dIrreversible[ply] = this.irreversible;
    let h = this.hash;
    const enroque =
      tipo === REY && (b[hasta] === s * TORRE || (!this.c960 && Math.abs(hasta - desde) === 2))
        ? (this.c960 ? (hasta & 7) > (desde & 7) : hasta > desde)
          ? 1
          : 2
        : 0;
    this.dEnroque[ply] = enroque;
    if (enroque !== 0) {
      // El rey y la torre se quitan antes de colocarlos, porque en el 960 pueden cruzarse.
      const base = desde & 56;
      const deTorre = base + this.torres[enroque === 1 ? 1 : 0];
      const aRey = base + (enroque === 1 ? 6 : 2);
      const aTorre = base + (enroque === 1 ? 5 : 3);
      const torre = s * TORRE;
      h ^= z.piezas[pieza + 6]![desde]! ^ z.piezas[torre + 6]![deTorre]!;
      b[desde] = 0;
      b[deTorre] = 0;
      b[aRey] = pieza;
      b[aTorre] = torre;
      h ^= z.piezas[pieza + 6]![aRey]! ^ z.piezas[torre + 6]![aTorre]!;
      this.reyes[s > 0 ? 0 : 1] = aRey;
      this.dCapturada[ply] = 0;
      h ^= z.enroques[this.enroques]! ^ z.alPaso[this.alPaso + 1]!;
      this.enroques = enroquesTras(this.enroques, desde, this.torres, this.columnaRey);
      this.alPaso = -1;
      h ^= z.enroques[this.enroques]! ^ z.alPaso[this.alPaso + 1]! ^ z.color;
      this.hash = h >>> 0;
      this.color = this.color === 0 ? 1 : 0;
      this.sinAvance++;
      this.historia[this.nHistoria++] = this.hash;
      return;
    }
    let casillaCaptura = hasta;
    if (tipo === PEON && hasta === this.alPaso) casillaCaptura = hasta - 8 * s;
    const capturada = b[casillaCaptura]!;
    this.dCapturada[ply] = capturada;
    this.dCasillaCaptura[ply] = casillaCaptura;
    if (capturada !== 0) {
      h ^= z.piezas[capturada + 6]![casillaCaptura]!;
      b[casillaCaptura] = 0;
    }
    const final = promocion ? s * promocion : pieza;
    h ^= z.piezas[pieza + 6]![desde]! ^ z.piezas[final + 6]![hasta]!;
    b[hasta] = final;
    b[desde] = 0;
    if (tipo === REY) this.reyes[s > 0 ? 0 : 1] = hasta;
    h ^= z.enroques[this.enroques]! ^ z.alPaso[this.alPaso + 1]!;
    this.enroques = enroquesTras(
      enroquesTras(this.enroques, desde, this.torres, this.columnaRey),
      hasta,
      this.torres,
      this.columnaRey,
    );
    this.alPaso = tipo === PEON && Math.abs(hasta - desde) === 16 ? (desde + hasta) / 2 : -1;
    h ^= z.enroques[this.enroques]! ^ z.alPaso[this.alPaso + 1]! ^ z.color;
    this.hash = h >>> 0;
    this.color = this.color === 0 ? 1 : 0;
    this.sinAvance = tipo === PEON || capturada !== 0 ? 0 : this.sinAvance + 1;
    if (this.sinAvance === 0) this.irreversible = this.nHistoria;
    this.historia[this.nHistoria++] = this.hash;
  }

  deshacer(m: number, ply: number): void {
    const b = this.b;
    const desde = m & 63;
    const hasta = (m >> 6) & 63;
    const promocion = m >> 12;
    this.nHistoria--;
    this.color = this.color === 0 ? 1 : 0;
    const s = this.color === 0 ? 1 : -1;
    const enroque = this.dEnroque[ply]!;
    if (enroque !== 0) {
      const base = desde & 56;
      b[base + (enroque === 1 ? 6 : 2)] = 0;
      b[base + (enroque === 1 ? 5 : 3)] = 0;
      b[desde] = s * REY;
      b[base + this.torres[enroque === 1 ? 1 : 0]] = s * TORRE;
      this.reyes[this.color] = desde;
    } else {
      const pieza = promocion ? s * PEON : b[hasta]!;
      b[desde] = pieza;
      b[hasta] = 0;
      const capturada = this.dCapturada[ply]!;
      if (capturada !== 0) b[this.dCasillaCaptura[ply]!] = capturada;
      if (pieza * s === REY) this.reyes[this.color] = desde;
    }
    this.enroques = this.dEnroques[ply]!;
    this.alPaso = this.dAlPaso[ply]!;
    this.sinAvance = this.dSinAvance[ply]!;
    this.hash = this.dHash[ply]!;
    this.irreversible = this.dIrreversible[ply]!;
  }

  /** La posición actual ya se dio desde la última jugada irreversible. */
  repetida(): boolean {
    const actual = this.hash;
    for (let i = this.nHistoria - 3; i >= this.irreversible; i -= 2)
      if (this.historia[i] === actual) return true;
    return false;
  }

  contar(): void {
    if (++this.nodos > this.maxNodos) throw new SinNodos();
  }

  buscar(prof: number, ply: number, alfa: number, beta: number): number {
    this.contar();
    if (this.repetida() || this.sinAvance >= 100) return 0;
    if (prof === 0 || ply >= MAX_PLY - 2) return this.reposo(ply, alfa, beta);
    const n = this.generar(ply, false);
    let mejor = -Infinity;
    let legales = 0;
    const propio = this.color;
    const rival = propio === 0 ? 1 : 0;
    for (let k = 0; k < n; k++) {
      const m = this.elegir(ply, k, n);
      this.hacer(m, ply);
      if (this.atacada(this.reyes[propio]!, rival)) {
        this.deshacer(m, ply);
        continue;
      }
      legales++;
      const v = -this.buscar(prof - 1, ply + 1, -beta, -alfa);
      this.deshacer(m, ply);
      if (v > mejor) mejor = v;
      if (v > alfa) alfa = v;
      if (alfa >= beta) break;
    }
    if (legales === 0) return this.enJaque() ? -MATE + ply : 0;
    return mejor;
  }

  /** Búsqueda de reposo: solo capturas y promociones a dama, con la valoración como suelo. */
  reposo(ply: number, alfa: number, beta: number): number {
    this.contar();
    let mejor = valorarAjedrez(this.b, this.color);
    if (mejor >= beta || ply >= MAX_PLY - 1) return mejor;
    if (mejor > alfa) alfa = mejor;
    const n = this.generar(ply, true);
    const propio = this.color;
    const rival = propio === 0 ? 1 : 0;
    for (let k = 0; k < n; k++) {
      const m = this.elegir(ply, k, n);
      this.hacer(m, ply);
      if (this.atacada(this.reyes[propio]!, rival)) {
        this.deshacer(m, ply);
        continue;
      }
      const v = -this.reposo(ply + 1, -beta, -alfa);
      this.deshacer(m, ply);
      if (v > mejor) mejor = v;
      if (v > alfa) alfa = v;
      if (alfa >= beta) break;
    }
    return mejor;
  }
}

/** Huella de una posición desde cero (la búsqueda la actualiza jugada a jugada). */
function huellaCompleta(b: Int8Array, color: number, enroques: number, alPaso: number): number {
  let h = 0;
  for (let i = 0; i < 64; i++) if (b[i] !== 0) h ^= ZOBRIST.piezas[b[i]! + 6]![i]!;
  h ^= ZOBRIST.enroques[enroques]! ^ ZOBRIST.alPaso[alPaso + 1]!;
  if (color === 1) h ^= ZOBRIST.color;
  return h >>> 0;
}

/** La huella de una clave de posición del motor («tablero|color|enroques|alPaso»). */
function huellaDeClave(clave: string): number {
  const [tablero, color, enroques, alPaso] = clave.split('|');
  return huellaCompleta(
    Int8Array.from(tablero!.split(',').map(Number)),
    Number(color),
    Number(enroques),
    Number(alPaso),
  );
}

/**
 * Las jugadas legales que ve la búsqueda desde `p`, tras hacer y deshacer cada una; para comprobar
 * en los tests que coinciden con las del motor y que el tablero vuelve a quedar igual.
 */
export function legalesBusquedaAjedrez(p: PosicionAjedrez): {
  jugadas: Movimiento[];
  restaurado: boolean;
} {
  const t = new Tablero(p, [huellaCompleta(p.b, p.color, p.enroques, p.alPaso)]);
  const antes = { b: t.b.join(','), hash: t.hash, enroques: t.enroques, reyes: t.reyes.join(',') };
  const n = t.generar(0, false);
  const jugadas: Movimiento[] = [];
  for (let k = 0; k < n; k++) {
    const m = t.jugadas[0]![k]!;
    t.hacer(m, 0);
    // Tras hacer, mueve el rival: la jugada es legal si el rey del que movió no queda atacado.
    const color = t.color === 0 ? 1 : 0;
    if (!t.atacada(t.reyes[color]!, t.color)) jugadas.push(m);
    t.deshacer(m, 0);
  }
  const restaurado =
    t.b.join(',') === antes.b &&
    t.hash === antes.hash &&
    t.enroques === antes.enroques &&
    t.reyes.join(',') === antes.reyes;
  return { jugadas, restaurado };
}

/**
 * La mejor jugada desde `p` (spec niveles-ia): negamax con poda alfa-beta y búsqueda de reposo,
 * por profundización iterativa hasta `profundidad` o hasta `maxNodos` (con la última profundidad
 * terminada), y la raíz en el orden de la iteración anterior. Entre las igual de buenas, el
 * generador desempata. Prefiere el mate más cercano.
 */
export function mejorJugadaAjedrez(
  p: PosicionAjedrez,
  historia: readonly string[],
  profundidad: number,
  maxNodos: number,
  desempate: Generador,
): Movimiento {
  const raiz = legalesAjedrez(p);
  if (raiz.length === 0) throw new Error('No hay jugadas que buscar');
  if (raiz.length === 1) return raiz[0]!;
  const huellas = historia.map(huellaDeClave);
  const t = new Tablero(
    p,
    huellas.length > 0 ? huellas : [huellaCompleta(p.b, p.color, p.enroques, p.alPaso)],
  );
  t.maxNodos = maxNodos;
  let orden = raiz.map((_, i) => i);
  let valores: number[] | null = null;
  for (let prof = 1; prof <= profundidad; prof++) {
    const actuales = new Array<number>(raiz.length);
    let mejor = -Infinity;
    try {
      for (const i of orden) {
        const m = raiz[i]!;
        t.hacer(m, 0);
        // Con la ventana desde «la mejor menos uno», las que empatan salen exactas.
        const v = -t.buscar(prof - 1, 1, -Infinity, -(mejor - 1));
        t.deshacer(m, 0);
        actuales[i] = v;
        if (v > mejor) mejor = v;
      }
    } catch (e) {
      if (e instanceof SinNodos) break;
      throw e;
    }
    valores = actuales;
    if (mejor > MATE / 2 || valores.every((v) => v < -MATE / 2)) break;
    const v = valores;
    orden = [...orden].sort((a, b) => v[b]! - v[a]! || a - b);
  }
  if (valores === null) return raiz[desempate.enteroHasta(raiz.length)]!;
  const max = Math.max(...valores);
  const mejores = raiz.filter((_, i) => valores[i] === max);
  return mejores[desempate.enteroHasta(mejores.length)]!;
}

/** Por debajo de esto (para ella) acepta las tablas que le ofrecen. */
export const ACEPTA_TABLAS = -200;

const NO_ELIGE = new Set(['rendirse', 'ofrecerTablas', 'sinTiempo']);

function agenteAjedrez(
  id: string,
  profundidad: number,
  maxNodos: number,
): Agente<VistaAjedrez, AccionAjedrez> {
  return {
    id,
    decidir(vista, acciones, azar) {
      if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
      const g = new Generador(azar);
      const elegibles = acciones.filter((a) => !NO_ELIGE.has(a.tipo));
      const opciones = elegibles.length > 0 ? elegibles : acciones;
      if (opciones.some((a) => a.tipo === 'aceptarTablas')) {
        const p = posicionDe({ ...vista, turno: vista.tablas ?? vista.turno ?? 0 });
        // La valoración es para el que ofreció: la propia es la contraria.
        const propia = -valorarAjedrez(p.b, p.color);
        const tipo = propia < ACEPTA_TABLAS ? 'aceptarTablas' : 'rechazarTablas';
        return { accion: opciones.find((a) => a.tipo === tipo)!, azar };
      }
      if (opciones.length === 1) return { accion: opciones[0]!, azar };
      const yo: Asiento = vista.turno ?? vista.asiento ?? 0;
      const m = mejorJugadaAjedrez(
        posicionDe({ ...vista, turno: yo }),
        vista.posiciones,
        profundidad,
        maxNodos,
        g,
      );
      const accion =
        opciones.find(
          (a) =>
            a.tipo === 'mover' &&
            a.desde === desdeMovimiento(m) &&
            a.hasta === hastaMovimiento(m) &&
            (promocionMovimiento(m) === 0
              ? a.promocion === undefined
              : a.promocion === LETRAS_AJEDREZ[promocionMovimiento(m)]),
        ) ?? opciones[0]!;
      return { accion, azar: g.estado() };
    },
  };
}

export const PROFUNDIDAD_AJEDREZ_NORMAL = 2;
export const PROFUNDIDAD_AJEDREZ_DIFICIL = 4;

/**
 * IA básica del Ajedrez (spec ia-jugadores): busca dos jugadas por delante y termina con las
 * capturas; valora el material, la posición de las piezas, los peones y el rey. Solo acepta tablas
 * si va claramente peor.
 */
export const iaAjedrezBasica = agenteAjedrez('ajedrez-basica', PROFUNDIDAD_AJEDREZ_NORMAL, 20_000);

/** IA difícil del Ajedrez (spec niveles-ia): la misma búsqueda, más honda. */
export const iaAjedrezDificil = agenteAjedrez(
  'ajedrez-dificil',
  PROFUNDIDAD_AJEDREZ_DIFICIL,
  60_000,
);
