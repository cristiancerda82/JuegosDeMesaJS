import { crearAzar, Generador } from '../baraja/azar';
import { cartaDeId, type IdCarta } from '../baraja/cartas';
import { rangoPoker } from '../juegos/holdem-manos';
import {
  FILAS_POKER_CHINO,
  PUNTOS_NATURAL_POKER_CHINO,
  valorFila,
  type AccionPokerChino,
  type FilaPokerChino,
  type FilasPokerChino,
  type NaturalPokerChino,
  type VistaPokerChino,
} from '../juegos/poker-chino';
import type { Agente } from './agente';
import { CUANTILES_POKER_CHINO } from './poker-chino-cuantiles';

/**
 * IAs del Póker chino (design, decisión 5). La básica recorre todas las colocaciones sin falta
 * y elige la que más suma la probabilidad estimada de ganar cada fila; la difícil prueba las
 * mejores contra manos de los rivales repartidas al azar. Las dos colocan carta a carta lo
 * que planearon, y el plan de cada mano se guarda.
 */

// ── Probabilidad estimada de ganar cada fila ─────────────────────────────────

const BASE = 15;
const B4 = BASE ** 4;
const B5 = BASE ** 5;

/**
 * Para cada fila y categoría (de carta alta a escalera de color), la probabilidad de ganar a la
 * misma fila de un rival con la carta principal más baja y con la más alta; en medio se
 * interpola por la carta principal (el rango del grupo mayor o de la carta más alta).
 */
const TABLA: Readonly<Record<FilaPokerChino, readonly (readonly [number, number])[]>> = {
  arriba: [
    [0.02, 0.42],
    [0.5, 0.95],
    [0.97, 1],
  ],
  medio: [
    [0.02, 0.15],
    [0.2, 0.55],
    [0.58, 0.8],
    [0.8, 0.88],
    [0.88, 0.92],
    [0.92, 0.95],
    [0.96, 0.99],
    [0.99, 1],
    [1, 1],
  ],
  abajo: [
    [0, 0.03],
    [0.05, 0.25],
    [0.28, 0.55],
    [0.55, 0.7],
    [0.72, 0.8],
    [0.8, 0.88],
    [0.9, 0.97],
    [0.98, 1],
    [1, 1],
  ],
};

/** La probabilidad estimada de ganar una fila con ese valor. */
export function probabilidadFila(fila: FilaPokerChino, valor: number): number {
  const categoria = Math.floor(valor / B5);
  const principal = Math.floor(valor / B4) % BASE;
  const [baja, alta] = TABLA[fila][Math.min(categoria, TABLA[fila].length - 1)]!;
  return baja + ((alta - baja) * Math.max(0, principal - 2)) / 12;
}

/**
 * El mismo valor que `valorMano5` para 5 cartas dadas por rango (2-14) y palo (0-3), sin leer
 * los textos de las cartas: la IA lo calcula decenas de miles de veces por mano.
 */
export function valorCincoRapido(rangos: readonly number[], palos: readonly number[]): number {
  const cuenta = CUENTA;
  let color = true;
  for (let i = 0; i < 5; i++) {
    cuenta[rangos[i]!]!++;
    if (palos[i] !== palos[0]) color = false;
  }
  // Los rangos agrupados de mayor a menor: póker, trío, parejas y sueltas.
  let cuatro = 0;
  let tres = 0;
  let p1 = 0;
  let p2 = 0;
  let sueltas = 0;
  let nSueltas = 0;
  let distintos = 0;
  let mayor = 0;
  let menor = 15;
  for (let x = 14; x >= 2; x--) {
    const k = cuenta[x]!;
    if (k === 0) continue;
    cuenta[x] = 0;
    distintos++;
    if (x > mayor) mayor = x;
    if (x < menor) menor = x;
    if (k === 4) cuatro = x;
    else if (k === 3) tres = x;
    else if (k === 2) {
      if (p1 === 0) p1 = x;
      else p2 = x;
    } else {
      sueltas = sueltas * BASE + x;
      nSueltas++;
    }
  }
  let alta = 0;
  if (distintos === 5) {
    if (mayor - menor === 4) alta = mayor;
    // A-2-3-4-5: el As cuenta bajo y la carta alta es el 5.
    else if (mayor === 14 && menor === 2 && Math.floor(sueltas / BASE ** 3) % BASE === 5) alta = 5;
  }
  /** Categoría y desempates, con los que faltan a cero hasta cinco. */
  const valor = (categoria: number, desempate: number, n: number) =>
    categoria * B5 + desempate * BASE ** (5 - n);
  if (alta && color) return valor(8, alta, 1);
  if (cuatro) return valor(7, cuatro * BASE + sueltas, 2);
  if (tres && p1) return valor(6, tres * BASE + p1, 2);
  if (color) return valor(5, sueltas, 5);
  if (alta) return valor(4, alta, 1);
  if (tres) return valor(3, tres * BASE ** nSueltas + sueltas, 1 + nSueltas);
  if (p2) return valor(2, (p1 * BASE + p2) * BASE + sueltas, 3);
  if (p1) return valor(1, p1 * BASE ** nSueltas + sueltas, 1 + nSueltas);
  return valor(0, sueltas, 5);
}
const CUENTA = new Uint8Array(15);

/** Rango y palo numéricos de cada carta, para `valorCincoRapido`. */
const PALOS_N: Record<string, number> = { picas: 0, corazones: 1, diamantes: 2, treboles: 3 };
const numericas = (cartas: readonly IdCarta[]) => ({
  rangos: cartas.map(rangoPoker),
  palos: cartas.map((c) => PALOS_N[cartaDeId(c)!.palo]!),
});

/** Valor de la fila de la máscara `m` sobre las cartas numéricas. */
function valorMascara(
  n: { rangos: number[]; palos: number[] },
  cartas: readonly IdCarta[],
  m: number,
) {
  const rs: number[] = [];
  const ps: number[] = [];
  for (let i = 0; i < n.rangos.length; i++) {
    if (m & (1 << i)) {
      rs.push(n.rangos[i]!);
      ps.push(n.palos[i]!);
    }
  }
  return rs.length === 5
    ? valorCincoRapido(rs, ps)
    : valorFila(cartas.filter((_, i) => m & (1 << i)));
}

// ── Recorrer las colocaciones ────────────────────────────────────────────────

export interface ColocacionPokerChino {
  readonly filas: FilasPokerChino;
  readonly puntuacion: number;
  readonly natural: NaturalPokerChino | null;
}

const bits = (m: number) => {
  let n = 0;
  for (let x = m; x; x &= x - 1) n++;
  return n;
};

/** Los subconjuntos de `n` elementos de un conjunto de 13 con `k` elementos, como máscaras. */
function combinaciones(n: number, k: number): number[] {
  const todas: number[] = [];
  for (let m = 0; m < 1 << n; m++) if (bits(m) === k) todas.push(m);
  return todas;
}
const CINCO = combinaciones(13, 5);
const TRES = combinaciones(13, 3);

/**
 * Las mejores colocaciones sin falta de 13 cartas, de mejor a peor (como mucho `cuantas`).
 * Con los naturales, las que forman tres escaleras o tres colores van primero.
 */
/** Lo que vale una colocación sin falta, por el valor de sus tres filas. */
export type PuntuarPokerChino = (arriba: number, medio: number, abajo: number) => number;

/** La básica suma la probabilidad de ganar cada fila según la tabla. */
const puntuarTabla: PuntuarPokerChino = (arriba, medio, abajo) =>
  probabilidadFila('arriba', arriba) +
  probabilidadFila('medio', medio) +
  probabilidadFila('abajo', abajo);

export function colocacionesPokerChino(
  cartas: readonly IdCarta[],
  naturales: boolean,
  cuantas = 1,
  puntuar: PuntuarPokerChino = puntuarTabla,
): ColocacionPokerChino[] {
  const de = (m: number) => cartas.filter((_, i) => m & (1 << i));
  const valor = new Float64Array(1 << 13);
  const escalera = new Uint8Array(1 << 13);
  const color = new Uint8Array(1 << 13);
  const num = numericas(cartas);
  for (const m of [...CINCO, ...TRES]) {
    const cs = de(m);
    valor[m] = valorMascara(num, cartas, m);
    color[m] = new Set(cs.map((c) => cartaDeId(c)!.palo)).size === 1 ? 1 : 0;
    const categoria = Math.floor(valor[m]! / B5);
    if (cs.length === 5) escalera[m] = categoria === 4 || categoria === 8 ? 1 : 0;
    else {
      const r = cs.map(rangoPoker).sort((a, b) => a - b);
      const seguidas = r[1] === r[0]! + 1 && r[2] === r[1]! + 1;
      escalera[m] = seguidas || (r[0] === 2 && r[1] === 3 && r[2] === 14) ? 1 : 0;
    }
  }
  const todo = (1 << 13) - 1;
  const mejores: {
    abajo: number;
    medio: number;
    arriba: number;
    puntuacion: number;
    natural: NaturalPokerChino | null;
  }[] = [];
  let peorGuardada = -Infinity;
  for (const abajo of CINCO) {
    const resto = todo ^ abajo;
    const vAbajo = valor[abajo]!;
    // Los subconjuntos de 5 del resto: todos los submascaras con 5 bits.
    for (let medio = resto; medio; medio = (medio - 1) & resto) {
      if (bits(medio) !== 5) continue;
      const vMedio = valor[medio]!;
      if (vMedio > vAbajo) continue;
      const arriba = resto ^ medio;
      const vArriba = valor[arriba]!;
      if (vArriba > vMedio) continue;
      let natural: NaturalPokerChino | null = null;
      if (naturales) {
        if (escalera[abajo] && escalera[medio] && escalera[arriba]) natural = 'tresEscaleras';
        else if (color[abajo] && color[medio] && color[arriba]) natural = 'tresColores';
      }
      const puntuacion =
        (natural === null ? 0 : 10 + PUNTOS_NATURAL_POKER_CHINO[natural]) +
        puntuar(vArriba, vMedio, vAbajo);
      if (mejores.length >= cuantas && puntuacion <= peorGuardada) continue;
      mejores.push({ abajo, medio, arriba, puntuacion, natural });
      mejores.sort((a, b) => b.puntuacion - a.puntuacion);
      if (mejores.length > cuantas) mejores.pop();
      peorGuardada = mejores.at(-1)!.puntuacion;
    }
  }
  return mejores.map((m) => ({
    filas: { arriba: de(m.arriba), medio: de(m.medio), abajo: de(m.abajo) },
    puntuacion: m.puntuacion,
    natural: m.natural,
  }));
}

// ── Plan de cada mano y colocación carta a carta ─────────────────────────────

/** Planes ya hechos, por nivel y mano: la mano se coloca en 14 decisiones. */
const PLANES = new Map<string, FilasPokerChino>();
const MAXIMO_PLANES = 5_000;

/** Las 13 cartas propias, colocadas o no, ordenadas. */
const misCartas = (vista: VistaPokerChino) =>
  [...(vista.miMano ?? []), ...FILAS_POKER_CHINO.flatMap((f) => vista.misFilas?.[f] ?? [])].sort();

function plan(
  vista: VistaPokerChino,
  nivel: string,
  hacer: (cartas: readonly IdCarta[]) => FilasPokerChino,
): FilasPokerChino {
  const cartas = misCartas(vista);
  const clave = `${nivel}|${vista.config.jugadores}|${vista.config.naturales}|${cartas.join(',')}`;
  let filas = PLANES.get(clave);
  if (filas === undefined) {
    filas = hacer(cartas);
    if (PLANES.size >= MAXIMO_PLANES) PLANES.clear();
    PLANES.set(clave, filas);
  }
  return filas;
}

/** El paso siguiente hacia el plan: quitar lo mal puesto, poner lo que falta o confirmar. */
function paso(
  vista: VistaPokerChino,
  acciones: readonly AccionPokerChino[],
  objetivo: FilasPokerChino,
): AccionPokerChino {
  if (acciones.length === 1) return acciones[0]!;
  const puestas = vista.misFilas!;
  for (const fila of FILAS_POKER_CHINO) {
    const mal = puestas[fila].find((c) => !objetivo[fila].includes(c));
    if (mal) return { tipo: 'quitar', carta: mal };
  }
  for (const fila of FILAS_POKER_CHINO) {
    const falta = objetivo[fila].find((c) => !puestas[fila].includes(c));
    if (falta) return { tipo: 'poner', carta: falta, fila };
  }
  return { tipo: 'confirmar' };
}

export function planBasicoPokerChino(
  cartas: readonly IdCarta[],
  naturales: boolean,
): FilasPokerChino {
  return colocacionesPokerChino(cartas, naturales, 1)[0]!.filas;
}

export const iaPokerChinoBasica: Agente<VistaPokerChino, AccionPokerChino> = {
  id: 'poker-chino-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    const objetivo = plan(vista, 'normal', (c) => planBasicoPokerChino(c, vista.config.naturales));
    return { accion: paso(vista, acciones, objetivo), azar };
  },
};

// ── Fácil: una de las buenas, no la mejor ────────────────────────────────────

/** Entre cuántas de las mejores colocaciones elige la fácil al azar. */
const ENTRE_FACIL = 200;

/**
 * La fácil coloca una de las 200 mejores colocaciones de la básica, al azar: nunca hace falta,
 * pero casi nunca coloca lo mejor. Los errores sueltos no servirían: la colocación siguiente los
 * corregiría.
 */
export function planFacilPokerChino(
  cartas: readonly IdCarta[],
  naturales: boolean,
): FilasPokerChino {
  const buenas = colocacionesPokerChino(cartas, naturales, ENTRE_FACIL);
  const g = new Generador(crearAzar(`poker-chino-facil|${cartas.join(',')}`));
  return buenas[g.enteroHasta(buenas.length)]!.filas;
}

export const iaPokerChinoFacil: Agente<VistaPokerChino, AccionPokerChino> = {
  id: 'poker-chino-facil',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    const objetivo = plan(vista, 'facil', (c) => planFacilPokerChino(c, vista.config.naturales));
    return { accion: paso(vista, acciones, objetivo), azar };
  },
};

// ── Difícil: los puntos esperados con las filas reales ───────────────────────

/** La probabilidad de ganar una fila de ese valor a la misma fila de un rival, por los cuantiles. */
export function probabilidadCuantiles(fila: FilaPokerChino, valor: number): number {
  const q: readonly number[] = CUANTILES_POKER_CHINO[fila];
  // Búsqueda binaria de los cuantiles menores y de los menores o iguales.
  const hasta = (cumple: (x: number) => boolean) => {
    let lo = 0;
    let hi = q.length;
    while (lo < hi) {
      const m = (lo + hi) >> 1;
      if (cumple(q[m]!)) lo = m + 1;
      else hi = m;
    }
    return lo;
  };
  const menores = hasta((x) => x < valor);
  const hastaIguales = hasta((x) => x <= valor);
  return (menores + (hastaIguales - menores) / 2) / q.length;
}

/**
 * Los puntos esperados contra un rival (design, decisión 5): +1 o −1 por fila, y el scoop de
 * ±6 en vez de ±3 cuando se ganan o se pierden las tres.
 */
const puntuarEsperado: PuntuarPokerChino = (arriba, medio, abajo) => {
  const p = [
    probabilidadCuantiles('arriba', arriba),
    probabilidadCuantiles('medio', medio),
    probabilidadCuantiles('abajo', abajo),
  ];
  const filas = p.reduce((s, x) => s + 2 * x - 1, 0);
  const todas = p.reduce((s, x) => s * x, 1);
  const ninguna = p.reduce((s, x) => s * (1 - x), 1);
  return filas + 3 * (todas - ninguna);
};

export function planDificilPokerChino(
  cartas: readonly IdCarta[],
  naturales: boolean,
): FilasPokerChino {
  return colocacionesPokerChino(cartas, naturales, 1, puntuarEsperado)[0]!.filas;
}

export const iaPokerChinoDificil: Agente<VistaPokerChino, AccionPokerChino> = {
  id: 'poker-chino-dificil',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    const objetivo = plan(vista, 'dificil', (c) =>
      planDificilPokerChino(c, vista.config.naturales),
    );
    return { accion: paso(vista, acciones, objetivo), azar };
  },
};
