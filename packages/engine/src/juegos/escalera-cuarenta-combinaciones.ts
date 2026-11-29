import { cartaDeId, PALOS_FRANCESES, type IdCarta, type PaloFrances } from '../baraja/cartas';
import {
  baseRemigio,
  claveRemigio,
  esComodinRemigio,
  numeroRemigio,
  type CartaRemigio,
} from './remigio-combinaciones';

/**
 * Combinaciones de la Escalera a cuarenta (spec juego-escalera-cuarenta): grupos de 3 o 4 y
 * escaleras de 3 o más con el As abajo o arriba, sin vuelta, y un comodín como mucho en cada
 * una. Las cartas son las del Remigio con dos barajas francesas (`cartasRemigio(true)`). Lo
 * comparten el motor, la IA y el cliente.
 */

/** Puesto del As alto en una escalera; el 1 es el As bajo. */
export const AS_ALTO_CUARENTA = 14;
/** Puntos que hay que bajar la primera vez para tirar. */
export const MINIMO_TIRAR = 40;
export const MAXIMO_GRUPO_CUARENTA = 4;
/** Lo que vale un comodín que se queda en la mano. */
export const PUNTOS_COMODIN_CUARENTA = 25;

// ── Cartas ───────────────────────────────────────────────────────────────────

/** Palo de una carta; `null` para un comodín. */
export const paloCuarenta = (c: CartaRemigio): PaloFrances | null =>
  esComodinRemigio(c) ? null : (cartaDeId(baseRemigio(c))!.palo as PaloFrances);

/** Puestos de escalera que puede ocupar una carta natural: el As, el 1 y el 14. */
export const puestosCuarenta = (c: CartaRemigio): number[] => {
  const n = numeroRemigio(c);
  return n === 1 ? [1, AS_ALTO_CUARENTA] : [n];
};

/** Lo que vale un número en un grupo o en la mano: el As 11 y las figuras 10. */
export const puntosNumeroCuarenta = (n: number): number => (n === 1 ? 11 : n >= 10 ? 10 : n);

/** Lo que vale un puesto de escalera: el As bajo 1, el alto 11 y las figuras 10. */
const puntosPuesto = (p: number): number =>
  p === 1 ? 1 : p === AS_ALTO_CUARENTA ? 11 : puntosNumeroCuarenta(p);

/** Lo que vale una carta que se queda en la mano al cerrar otro. */
export const puntosEnManoCuarenta = (c: CartaRemigio): number =>
  esComodinRemigio(c) ? PUNTOS_COMODIN_CUARENTA : puntosNumeroCuarenta(numeroRemigio(c));

/** La carta natural de un palo en un puesto de escalera, sin copia. */
const baseEn = (palo: PaloFrances, puesto: number): IdCarta =>
  `${palo}-${puesto === AS_ALTO_CUARENTA ? 1 : puesto}`;

// ── Combinaciones ────────────────────────────────────────────────────────────

export interface GrupoCuarenta {
  readonly tipo: 'grupo';
  readonly id: number;
  /** Asiento que la bajó. */
  readonly duenio: number;
  readonly numero: number;
  readonly cartas: readonly CartaRemigio[];
}

export interface EscaleraCuarenta {
  readonly tipo: 'escalera';
  readonly id: number;
  readonly duenio: number;
  readonly palo: PaloFrances;
  /** Puesto de la primera carta; `puestos[i]` ocupa el puesto `desde + i`. */
  readonly desde: number;
  readonly puestos: readonly CartaRemigio[];
}

export type CombinacionCuarenta = GrupoCuarenta | EscaleraCuarenta;

/** Una combinación entera, tal como se baja. */
export type NuevaCombinacionCuarenta =
  | { readonly tipo: 'grupo'; readonly cartas: readonly CartaRemigio[] }
  | {
      readonly tipo: 'escalera';
      readonly palo: PaloFrances;
      readonly desde: number;
      readonly puestos: readonly CartaRemigio[];
    };

export type JugadaEscaleraCuarenta =
  | { readonly tipo: 'bajar'; readonly combinacion: NuevaCombinacionCuarenta }
  | {
      readonly tipo: 'anadir';
      readonly combinacion: number;
      readonly carta: CartaRemigio;
      /** En una escalera, el puesto que ocupa la carta. */
      readonly puesto?: number;
    }
  | { readonly tipo: 'cambiar'; readonly combinacion: number; readonly carta: CartaRemigio };

export const cartasCombinacionCuarenta = (
  c: CombinacionCuarenta | NuevaCombinacionCuarenta,
): readonly CartaRemigio[] => (c.tipo === 'grupo' ? c.cartas : c.puestos);

export const hastaCuarenta = (e: {
  readonly desde: number;
  readonly puestos: readonly unknown[];
}) => e.desde + e.puestos.length - 1;

const numeroDelGrupo = (cartas: readonly CartaRemigio[]) =>
  numeroRemigio(cartas.find((c) => !esComodinRemigio(c))!);

/** Lo que vale una combinación: sus cartas, con el comodín a lo que vale su sitio. */
export function puntosCombinacionCuarenta(
  c: CombinacionCuarenta | NuevaCombinacionCuarenta,
): number {
  if (c.tipo === 'grupo') return puntosNumeroCuarenta(numeroDelGrupo(c.cartas)) * c.cartas.length;
  return c.puestos.reduce((s, _, i) => s + puntosPuesto(c.desde + i), 0);
}

const palosDelGrupo = (cartas: readonly CartaRemigio[]) =>
  new Set(cartas.flatMap((c) => (esComodinRemigio(c) ? [] : [paloCuarenta(c)!])));

/** Clave de una combinación por cómo queda, sin copias ni el orden de un grupo. */
export function formaCuarenta(c: CombinacionCuarenta | NuevaCombinacionCuarenta): string {
  const claves = cartasCombinacionCuarenta(c).map(claveRemigio);
  return c.tipo === 'grupo'
    ? `g:${[...claves].sort().join(',')}`
    : `e:${c.palo}:${c.desde}:${claves.join(',')}`;
}

// ── Generación de jugadas ────────────────────────────────────────────────────

/** Las cartas de la mano por clase, en el orden de la mano (las copias son intercambiables). */
function porClase(mano: readonly CartaRemigio[]): Map<string, CartaRemigio[]> {
  const clases = new Map<string, CartaRemigio[]>();
  for (const c of mano) {
    const lista = clases.get(claveRemigio(c)) ?? [];
    lista.push(c);
    clases.set(claveRemigio(c), lista);
  }
  return clases;
}

const representantes = (mano: readonly CartaRemigio[]) =>
  [...porClase(mano).values()].map((l) => l[0]!);

function subconjuntos<T>(lista: readonly T[], tamanio: number): T[][] {
  if (tamanio === 0) return [[]];
  const todos: T[][] = [];
  lista.forEach((x, i) => {
    for (const resto of subconjuntos(lista.slice(i + 1), tamanio - 1)) todos.push([x, ...resto]);
  });
  return todos;
}

/**
 * Todas las combinaciones enteras que se pueden bajar con la mano: grupos de 3 o 4 y escaleras
 * de 3 o más, con un comodín como mucho: en un hueco, en una punta o en el sitio de una carta
 * que se guarda para otra combinación.
 */
export function bajadasCuarenta(mano: readonly CartaRemigio[]): NuevaCombinacionCuarenta[] {
  const clases = porClase(mano);
  const comodin = clases.get('comodin')?.[0] ?? null;
  const bajadas: NuevaCombinacionCuarenta[] = [];

  for (let n = 1; n <= 13; n++) {
    const naturales = PALOS_FRANCESES.flatMap((palo) => clases.get(`${palo}-${n}`)?.[0] ?? []);
    for (let k = 3; k <= Math.min(4, naturales.length); k++) {
      for (const cartas of subconjuntos(naturales, k)) bajadas.push({ tipo: 'grupo', cartas });
    }
    if (comodin === null) continue;
    for (let k = 2; k <= Math.min(3, naturales.length); k++) {
      for (const cartas of subconjuntos(naturales, k)) {
        bajadas.push({ tipo: 'grupo', cartas: [...cartas, comodin] });
      }
    }
  }

  for (const palo of PALOS_FRANCESES) {
    const ases = clases.get(`${palo}-1`) ?? [];
    for (let desde = 1; desde + 2 <= AS_ALTO_CUARENTA; desde++) {
      const puestos: (CartaRemigio | null)[] = [];
      let huecos = 0;
      for (let p = desde; p <= AS_ALTO_CUARENTA; p++) {
        // El As alto, en una escalera que ya empieza en el As bajo, necesita la otra copia.
        const carta =
          p === AS_ALTO_CUARENTA && desde === 1
            ? (ases[1] ?? null)
            : (clases.get(baseEn(palo, p))?.[0] ?? null);
        if (carta === null) huecos++;
        if (huecos > (comodin ? 1 : 0)) break;
        puestos.push(carta);
        if (puestos.length < 3) continue;
        bajadas.push({ tipo: 'escalera', palo, desde, puestos: puestos.map((c) => c ?? comodin!) });
        // Sin huecos, el comodín también puede ocupar el sitio de una carta que se guarda.
        if (huecos === 0 && comodin !== null) {
          for (let k = 0; k < puestos.length; k++) {
            bajadas.push({
              tipo: 'escalera',
              palo,
              desde,
              puestos: puestos.map((c, i) => (i === k ? comodin : c!)),
            });
          }
        }
      }
    }
  }
  return bajadas;
}

/** Las cartas de la mano que se pueden añadir a las combinaciones dadas. */
export function anadidosCuarenta(
  mano: readonly CartaRemigio[],
  combinaciones: readonly CombinacionCuarenta[],
): JugadaEscaleraCuarenta[] {
  const cartas = representantes(mano);
  const jugadas: JugadaEscaleraCuarenta[] = [];
  for (const c of combinaciones) {
    const conComodin = cartasCombinacionCuarenta(c).some(esComodinRemigio);
    for (const carta of cartas) {
      const esComodin = esComodinRemigio(carta);
      if (esComodin && conComodin) continue;
      if (c.tipo === 'grupo') {
        if (c.cartas.length >= MAXIMO_GRUPO_CUARENTA) continue;
        const vale =
          esComodin ||
          (numeroRemigio(carta) === c.numero && !palosDelGrupo(c.cartas).has(paloCuarenta(carta)!));
        if (vale) jugadas.push({ tipo: 'anadir', combinacion: c.id, carta });
        continue;
      }
      const puntas = [c.desde - 1, hastaCuarenta(c) + 1].filter(
        (p) => p >= 1 && p <= AS_ALTO_CUARENTA,
      );
      const puestos = esComodin
        ? puntas
        : paloCuarenta(carta) === c.palo
          ? puntas.filter((p) => puestosCuarenta(carta).includes(p))
          : [];
      for (const puesto of puestos) {
        jugadas.push({ tipo: 'anadir', combinacion: c.id, carta, puesto });
      }
    }
  }
  return jugadas;
}

/** Los cambios de comodín posibles: una carta natural de la mano ocupa el sitio de uno. */
export function cambiosCuarenta(
  mano: readonly CartaRemigio[],
  combinaciones: readonly CombinacionCuarenta[],
): JugadaEscaleraCuarenta[] {
  const cartas = representantes(mano).filter((c) => !esComodinRemigio(c));
  const jugadas: JugadaEscaleraCuarenta[] = [];
  for (const c of combinaciones) {
    const i = cartasCombinacionCuarenta(c).findIndex(esComodinRemigio);
    if (i < 0) continue;
    for (const carta of cartas) {
      const vale =
        c.tipo === 'grupo'
          ? numeroRemigio(carta) === c.numero && !palosDelGrupo(c.cartas).has(paloCuarenta(carta)!)
          : paloCuarenta(carta) === c.palo && puestosCuarenta(carta).includes(c.desde + i);
      if (vale) jugadas.push({ tipo: 'cambiar', combinacion: c.id, carta });
    }
  }
  return jugadas;
}

// ── Aplicar jugadas ──────────────────────────────────────────────────────────

/** Cartas de la mano que una jugada pone en la mesa. */
export const cartasQueBajaCuarenta = (j: JugadaEscaleraCuarenta): readonly CartaRemigio[] =>
  j.tipo === 'bajar' ? cartasCombinacionCuarenta(j.combinacion) : [j.carta];

export interface TrasJugadaCuarenta {
  readonly mano: CartaRemigio[];
  readonly combinaciones: CombinacionCuarenta[];
}

/**
 * Aplica una jugada ya legal: saca las cartas de la mano y las pone en la mesa; al cambiar un
 * comodín, el comodín vuelve a la mano. `id` y `duenio` son los de la combinación nueva.
 */
export function aplicarJugadaCuarenta(
  mano: readonly CartaRemigio[],
  combinaciones: readonly CombinacionCuarenta[],
  jugada: JugadaEscaleraCuarenta,
  nueva: { readonly id: number; readonly duenio: number },
): TrasJugadaCuarenta {
  const salen = cartasQueBajaCuarenta(jugada);
  const restante = mano.filter((c) => !salen.includes(c));
  if (jugada.tipo === 'bajar') {
    const n = jugada.combinacion;
    const combinacion: CombinacionCuarenta =
      n.tipo === 'grupo'
        ? { tipo: 'grupo', ...nueva, numero: numeroDelGrupo(n.cartas), cartas: [...n.cartas] }
        : { tipo: 'escalera', ...nueva, palo: n.palo, desde: n.desde, puestos: [...n.puestos] };
    return { mano: restante, combinaciones: [...combinaciones, combinacion] };
  }
  let recuperado: CartaRemigio | null = null;
  const cambiadas = combinaciones.map((c): CombinacionCuarenta => {
    if (c.id !== jugada.combinacion) return c;
    if (jugada.tipo === 'anadir') {
      if (c.tipo === 'grupo') return { ...c, cartas: [...c.cartas, jugada.carta] };
      return jugada.puesto === c.desde - 1
        ? { ...c, desde: c.desde - 1, puestos: [jugada.carta, ...c.puestos] }
        : { ...c, puestos: [...c.puestos, jugada.carta] };
    }
    // Cada combinación tiene un comodín como mucho: el cambio es el suyo.
    const cambiar = (x: CartaRemigio) => {
      if (!esComodinRemigio(x)) return x;
      recuperado = x;
      return jugada.carta;
    };
    return c.tipo === 'grupo'
      ? { ...c, cartas: c.cartas.map(cambiar) }
      : { ...c, puestos: c.puestos.map(cambiar) };
  });
  return {
    mano: recuperado === null ? restante : [...restante, recuperado],
    combinaciones: cambiadas,
  };
}

// ── La mejor bajada ──────────────────────────────────────────────────────────

export interface MejorBajadaCuarenta {
  /** Las combinaciones, de la que más vale a la que menos. */
  readonly combinaciones: readonly NuevaCombinacionCuarenta[];
  readonly puntos: number;
}

/**
 * Las combinaciones disjuntas de la mano que más puntos suman, dejando al menos `guardar` cartas
 * en la mano. Con `incluir`, solo las que usan esa carta, y su combinación va la primera.
 */
export function mejorBajadaCuarenta(
  mano: readonly CartaRemigio[],
  guardar = 0,
  incluir: CartaRemigio | null = null,
): MejorBajadaCuarenta {
  if (incluir === null || !mano.includes(incluir)) return mejorSinObligada(mano, guardar);
  let mejor: MejorBajadaCuarenta = { combinaciones: [], puntos: 0 };
  for (const b of bajadasCuarenta(mano)) {
    const cartas = cartasCombinacionCuarenta(b);
    if (!cartas.some((c) => claveRemigio(c) === claveRemigio(incluir))) continue;
    const quedan = mano.filter((c) => !cartas.includes(c));
    if (quedan.length < guardar) continue;
    const resto = mejorSinObligada(quedan, guardar);
    const puntos = puntosCombinacionCuarenta(b) + resto.puntos;
    if (puntos > mejor.puntos) mejor = { combinaciones: [b, ...resto.combinaciones], puntos };
  }
  return mejor;
}

/**
 * Búsqueda exacta con memoria: la primera carta natural que queda se deja en la mano o entra en
 * una de las bajadas posibles con las cartas que quedan.
 */
function mejorSinObligada(mano: readonly CartaRemigio[], guardar: number): MejorBajadaCuarenta {
  const clave = (c: CartaRemigio) => (esComodinRemigio(c) ? '~' : claveRemigio(c));
  const orden = [...mano].sort((a, b) => clave(a).localeCompare(clave(b)) || a.localeCompare(b));
  type Mejor = { puntos: number; usadas: NuevaCombinacionCuarenta[] };
  const memoria = new Map<string, Mejor>();

  const buscar = (quedan: readonly CartaRemigio[], faltan: number): Mejor => {
    const primera = quedan.find((c) => !esComodinRemigio(c));
    if (primera === undefined) {
      return quedan.length >= faltan
        ? { puntos: 0, usadas: [] }
        : { puntos: -Infinity, usadas: [] };
    }
    const k = `${quedan.map(clave).join(',')}|${faltan}`;
    const guardado = memoria.get(k);
    if (guardado) return guardado;
    let mejor = buscar(
      quedan.filter((c) => c !== primera),
      Math.max(0, faltan - 1),
    );
    const suya = clave(primera);
    for (const b of bajadasCuarenta(quedan)) {
      const cartas = cartasCombinacionCuarenta(b);
      if (!cartas.some((c) => clave(c) === suya)) continue;
      const sub = buscar(
        quedan.filter((c) => !cartas.includes(c)),
        faltan,
      );
      const puntos = sub.puntos + puntosCombinacionCuarenta(b);
      if (puntos > mejor.puntos) mejor = { puntos, usadas: [b, ...sub.usadas] };
    }
    memoria.set(k, mejor);
    return mejor;
  };

  const { puntos, usadas } = buscar(orden, guardar);
  if (puntos === -Infinity) return { combinaciones: [], puntos: 0 };
  return {
    combinaciones: [...usadas].sort(
      (a, b) => puntosCombinacionCuarenta(b) - puntosCombinacionCuarenta(a),
    ),
    puntos,
  };
}
