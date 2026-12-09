import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import { cartaDeId, crearBaraja, type IdCarta } from '../baraja/cartas';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';
import { CATEGORIAS_POKER, rangoPoker, valorMano5, type CategoriaPoker } from './holdem-manos';

/**
 * Póker chino o Pusoy (design, decisiones 1-4): cada uno coloca sus 13 cartas en tres filas de
 * 3, 5 y 5 cartas, todos a la vez y carta a carta, y se comparan fila por fila con cada rival.
 */

// ── Tipos ────────────────────────────────────────────────────────────────────

export const MANOS_POKER_CHINO = [4, 8, 12] as const;

export interface ConfigPokerChino {
  /** De 2 a 4 jugadores, cada uno por su cuenta. */
  readonly jugadores: 2 | 3 | 4;
  /** Manos que dura la partida. */
  readonly manos: (typeof MANOS_POKER_CHINO)[number];
  /** Si se cobran los naturales. */
  readonly naturales: boolean;
}

export const CONFIG_POKER_CHINO_POR_DEFECTO: ConfigPokerChino = {
  jugadores: 4,
  manos: 8,
  naturales: true,
};

export const CARTAS_POKER_CHINO = 13;

export type FilaPokerChino = 'arriba' | 'medio' | 'abajo';
export const FILAS_POKER_CHINO: readonly FilaPokerChino[] = ['arriba', 'medio', 'abajo'];
/** Huecos de cada fila. */
export const HUECOS_POKER_CHINO: Readonly<Record<FilaPokerChino, number>> = {
  arriba: 3,
  medio: 5,
  abajo: 5,
};

export type FilasPokerChino = Readonly<Record<FilaPokerChino, readonly IdCarta[]>>;

/** Los naturales, de mayor a menor. */
export type NaturalPokerChino = 'dragon' | 'seisParejas' | 'tresEscaleras' | 'tresColores';
export const PUNTOS_NATURAL_POKER_CHINO: Readonly<Record<NaturalPokerChino, number>> = {
  dragon: 13,
  seisParejas: 6,
  tresEscaleras: 4,
  tresColores: 3,
};
/** Lo que gana quien gana las tres filas a un rival, y lo que paga quien hace falta. */
export const SCOOP_POKER_CHINO = 6;
export const FALTA_POKER_CHINO = 6;

export type AccionPokerChino =
  | { readonly tipo: 'poner'; readonly carta: IdCarta; readonly fila: FilaPokerChino }
  | { readonly tipo: 'quitar'; readonly carta: IdCarta }
  | { readonly tipo: 'confirmar' };

export interface ResultadoManoPokerChino {
  readonly numeroMano: number;
  /** Las filas de cada uno; las de quien tiene un natural de 13 cartas, vacías. */
  readonly filas: readonly FilasPokerChino[];
  /** Las 13 cartas de cada uno, para enseñar los naturales de 13 cartas. */
  readonly cartas: readonly (readonly IdCarta[])[];
  readonly faltas: readonly boolean[];
  readonly naturales: readonly (NaturalPokerChino | null)[];
  /** `entre[a][b]`: lo que `a` gana de `b` (negativo si pierde). */
  readonly entre: readonly (readonly number[])[];
  /** Lo que gana o pierde cada uno en la mano. */
  readonly puntosMano: readonly number[];
  readonly puntosTras: readonly number[];
}

export interface EstadoPokerChino {
  readonly config: ConfigPokerChino;
  readonly azar: EstadoAzar;
  /** Manos ya comparadas. */
  readonly numeroMano: number;
  /** Las cartas que cada uno no ha colocado todavía. */
  readonly manos: readonly (readonly IdCarta[])[];
  readonly filas: readonly FilasPokerChino[];
  readonly confirmado: readonly boolean[];
  /** El natural de 13 cartas de cada uno, visto al repartir (con la opción). */
  readonly natural13: readonly (NaturalPokerChino | null)[];
  readonly puntos: readonly number[];
  readonly resultadosManos: readonly ResultadoManoPokerChino[];
}

export interface VistaPokerChino {
  readonly config: ConfigPokerChino;
  readonly asiento: Asiento | null;
  readonly miMano: readonly IdCarta[] | null;
  readonly misFilas: FilasPokerChino | null;
  /** Si las filas propias, ya llenas, hacen falta. */
  readonly falta: boolean;
  /** El natural propio, si lo hay (con la opción). */
  readonly natural: NaturalPokerChino | null;
  readonly confirmado: readonly boolean[];
  readonly numeroMano: number;
  readonly puntos: readonly number[];
  readonly resultadosManos: readonly ResultadoManoPokerChino[];
}

// ── Valor de las filas ───────────────────────────────────────────────────────

const BASE = 15;

/** Valor comparable de una fila de 3 o de 5 cartas, en la escala de `valorMano5`. */
export function valorFila(cartas: readonly IdCarta[]): number {
  if (cartas.length === 5) return valorMano5(cartas).valor;
  return valorTres(cartas).valor;
}

function valorTres(cartas: readonly IdCarta[]): { valor: number; categoria: CategoriaPoker } {
  const rangos = cartas.map(rangoPoker).sort((a, b) => b - a);
  const cuenta = new Map<number, number>();
  for (const r of rangos) cuenta.set(r, (cuenta.get(r) ?? 0) + 1);
  const grupos = [...cuenta.entries()].sort((a, b) => b[1] - a[1] || b[0] - a[0]);
  const categoria: CategoriaPoker =
    grupos[0]![1] === 3 ? 'trio' : grupos[0]![1] === 2 ? 'pareja' : 'cartaAlta';
  const desempate = categoria === 'cartaAlta' ? rangos : grupos.map((g) => g[0]);
  let valor = CATEGORIAS_POKER.indexOf(categoria);
  for (let i = 0; i < 5; i++) valor = valor * BASE + (desempate[i] ?? 0);
  return { valor, categoria };
}

/** La jugada de una fila llena: en la de 3 cartas, solo trío, pareja o carta alta. */
export function categoriaFila(cartas: readonly IdCarta[]): CategoriaPoker {
  return cartas.length === 5 ? valorMano5(cartas).categoria : valorTres(cartas).categoria;
}

const llenas = (f: FilasPokerChino) =>
  FILAS_POKER_CHINO.every((fila) => f[fila].length === HUECOS_POKER_CHINO[fila]);

/** Si unas filas llenas hacen falta: el medio vale menos que arriba o abajo menos que el medio. */
export function esFaltaPokerChino(f: FilasPokerChino): boolean {
  const arriba = valorFila(f.arriba);
  const medio = valorFila(f.medio);
  return medio < arriba || valorFila(f.abajo) < medio;
}

// ── Naturales ────────────────────────────────────────────────────────────────

/** El natural de las 13 cartas: dragón o seis parejas (un póker cuenta como dos). */
export function natural13PokerChino(cartas: readonly IdCarta[]): NaturalPokerChino | null {
  const cuenta = new Map<number, number>();
  for (const c of cartas) cuenta.set(rangoPoker(c), (cuenta.get(rangoPoker(c)) ?? 0) + 1);
  if (cuenta.size === 13) return 'dragon';
  const parejas = [...cuenta.values()].reduce((s, n) => s + Math.floor(n / 2), 0);
  return parejas >= 6 ? 'seisParejas' : null;
}

/** Si tres cartas son seguidas, con el As alto o bajo. */
function seguidasTres(cartas: readonly IdCarta[]): boolean {
  const r = cartas.map(rangoPoker).sort((a, b) => a - b);
  if (r[1] === r[0]! + 1 && r[2] === r[1]! + 1) return true;
  return r[0] === 2 && r[1] === 3 && r[2] === 14;
}

const unPalo = (cartas: readonly IdCarta[]) =>
  new Set(cartas.map((c) => cartaDeId(c)!.palo)).size === 1;

/** El natural de unas filas llenas sin falta: tres escaleras o tres colores. */
export function naturalFilasPokerChino(f: FilasPokerChino): NaturalPokerChino | null {
  if (!llenas(f) || esFaltaPokerChino(f)) return null;
  const escalera = (c: readonly IdCarta[]) =>
    ['escalera', 'escaleraColor'].includes(valorMano5(c).categoria);
  if (seguidasTres(f.arriba) && escalera(f.medio) && escalera(f.abajo)) return 'tresEscaleras';
  if (FILAS_POKER_CHINO.every((fila) => unPalo(f[fila]))) return 'tresColores';
  return null;
}

const ORDEN_NATURALES: readonly NaturalPokerChino[] = [
  'tresColores',
  'tresEscaleras',
  'seisParejas',
  'dragon',
];
const mayorNatural = (...n: (NaturalPokerChino | null)[]) =>
  n.reduce<NaturalPokerChino | null>(
    (m, x) =>
      x === null
        ? m
        : m === null || ORDEN_NATURALES.indexOf(x) > ORDEN_NATURALES.indexOf(m)
          ? x
          : m,
    null,
  );

// ── Puntos ───────────────────────────────────────────────────────────────────

/** Lo que `a` gana de `b` (negativo si pierde), con sus filas, faltas y naturales. */
export function compararPokerChino(
  fa: FilasPokerChino,
  fb: FilasPokerChino,
  faltaA: boolean,
  faltaB: boolean,
  naturalA: NaturalPokerChino | null,
  naturalB: NaturalPokerChino | null,
): number {
  if (naturalA !== null || naturalB !== null) {
    const pa = naturalA === null ? 0 : PUNTOS_NATURAL_POKER_CHINO[naturalA];
    const pb = naturalB === null ? 0 : PUNTOS_NATURAL_POKER_CHINO[naturalB];
    return pa > pb ? pa : pb > pa ? -pb : 0;
  }
  if (faltaA && faltaB) return 0;
  if (faltaA) return -FALTA_POKER_CHINO;
  if (faltaB) return FALTA_POKER_CHINO;
  const filas = FILAS_POKER_CHINO.map((fila) =>
    Math.sign(valorFila(fa[fila]) - valorFila(fb[fila])),
  );
  if (filas.every((x) => x === 1)) return SCOOP_POKER_CHINO;
  if (filas.every((x) => x === -1)) return -SCOOP_POKER_CHINO;
  return filas.reduce((s, x) => s + x, 0);
}

// ── Reglas ───────────────────────────────────────────────────────────────────

const VACIAS: FilasPokerChino = { arriba: [], medio: [], abajo: [] };

const terminada = (e: EstadoPokerChino) => e.numeroMano >= e.config.manos;

function nuevaMano(
  base: Pick<EstadoPokerChino, 'config' | 'azar' | 'numeroMano' | 'puntos' | 'resultadosManos'>,
): EstadoPokerChino {
  const n = base.config.jugadores;
  const { cartas, azar } = barajar(crearBaraja('francesa52'), base.azar);
  const manos = Array.from({ length: n }, (_, a) =>
    cartas.slice(a * CARTAS_POKER_CHINO, (a + 1) * CARTAS_POKER_CHINO),
  );
  return {
    ...base,
    azar,
    manos,
    filas: manos.map(() => VACIAS),
    confirmado: manos.map(() => false),
    natural13: manos.map((m) => (base.config.naturales ? natural13PokerChino(m) : null)),
  };
}

/** Las 13 cartas de un asiento, colocadas o no. */
const todas = (e: EstadoPokerChino, a: Asiento) => [
  ...e.manos[a]!,
  ...FILAS_POKER_CHINO.flatMap((fila) => e.filas[a]![fila]),
];

/** Compara las manos de todos, apunta los puntos y reparte otra o termina. */
function comparar(e: EstadoPokerChino): EstadoPokerChino {
  const n = e.config.jugadores;
  const asientos = Array.from({ length: n }, (_, a) => a);
  const naturales = asientos.map((a) =>
    e.config.naturales ? mayorNatural(e.natural13[a]!, naturalFilasPokerChino(e.filas[a]!)) : null,
  );
  // Quien tiene un natural no paga falta.
  const faltas = asientos.map((a) => naturales[a] === null && esFaltaPokerChino(e.filas[a]!));
  const entre = asientos.map((a) =>
    asientos.map((b) =>
      a === b
        ? 0
        : compararPokerChino(
            e.filas[a]!,
            e.filas[b]!,
            faltas[a]!,
            faltas[b]!,
            naturales[a]!,
            naturales[b]!,
          ),
    ),
  );
  const puntosMano = entre.map((fila) => fila.reduce((s, x) => s + x, 0));
  const puntos = e.puntos.map((p, a) => p + puntosMano[a]!);
  const resultado: ResultadoManoPokerChino = {
    numeroMano: e.numeroMano + 1,
    filas: e.filas,
    cartas: asientos.map((a) => todas(e, a)),
    faltas,
    naturales,
    entre,
    puntosMano,
    puntosTras: puntos,
  };
  const cerrado: EstadoPokerChino = {
    ...e,
    numeroMano: e.numeroMano + 1,
    puntos,
    resultadosManos: [...e.resultadosManos, resultado],
  };
  return terminada(cerrado) ? cerrado : nuevaMano(cerrado);
}

// ── Juego ────────────────────────────────────────────────────────────────────

export const pokerChino: Juego<
  ConfigPokerChino,
  EstadoPokerChino,
  AccionPokerChino,
  VistaPokerChino
> = {
  id: 'pokerChino',

  crear(config, semilla) {
    if (![2, 3, 4].includes(config.jugadores)) {
      return error('El Póker chino se juega de 2 a 4 jugadores');
    }
    if (!(MANOS_POKER_CHINO as readonly number[]).includes(config.manos)) {
      return error('La partida de Póker chino dura 4, 8 o 12 manos');
    }
    const limpia: ConfigPokerChino = {
      jugadores: config.jugadores,
      manos: config.manos,
      naturales: config.naturales !== false,
    };
    return ok(
      nuevaMano({
        config: limpia,
        azar: crearAzar(semilla),
        numeroMano: 0,
        puntos: new Array<number>(limpia.jugadores).fill(0),
        resultadosManos: [],
      }),
    );
  },

  asientos: (e) => e.config.jugadores,

  // Sin turnos: cualquiera que no haya confirmado puede colocar.
  accionesLegales(e, asiento) {
    if (terminada(e) || asiento >= e.config.jugadores || e.confirmado[asiento]) return [];
    if (e.natural13[asiento] !== null) return [{ tipo: 'confirmar' }];
    const filas = e.filas[asiento]!;
    const acciones: AccionPokerChino[] = [];
    for (const carta of e.manos[asiento]!) {
      for (const fila of FILAS_POKER_CHINO) {
        if (filas[fila].length < HUECOS_POKER_CHINO[fila]) {
          acciones.push({ tipo: 'poner', carta, fila });
        }
      }
    }
    for (const fila of FILAS_POKER_CHINO) {
      for (const carta of filas[fila]) acciones.push({ tipo: 'quitar', carta });
    }
    if (e.manos[asiento]!.length === 0) acciones.push({ tipo: 'confirmar' });
    return acciones;
  },

  transicion(e, asiento, accion) {
    const cambiar = (a: number, f: (x: FilasPokerChino) => FilasPokerChino) =>
      e.filas.map((x, i) => (i === a ? f(x) : x));
    switch (accion.tipo) {
      case 'poner':
        return {
          ...e,
          manos: e.manos.map((m, a) => (a === asiento ? m.filter((c) => c !== accion.carta) : m)),
          filas: cambiar(asiento, (f) => ({
            ...f,
            [accion.fila]: [...f[accion.fila], accion.carta],
          })),
        };
      case 'quitar':
        return {
          ...e,
          manos: e.manos.map((m, a) => (a === asiento ? [...m, accion.carta] : m)),
          filas: cambiar(asiento, (f) => ({
            arriba: f.arriba.filter((c) => c !== accion.carta),
            medio: f.medio.filter((c) => c !== accion.carta),
            abajo: f.abajo.filter((c) => c !== accion.carta),
          })),
        };
      case 'confirmar': {
        const tras: EstadoPokerChino = {
          ...e,
          confirmado: e.confirmado.map((c, a) => c || a === asiento),
        };
        return tras.confirmado.every(Boolean) ? comparar(tras) : tras;
      }
    }
  },

  vistaDe(e, asiento) {
    const propias = asiento === null ? null : e.filas[asiento]!;
    const naturalPropio =
      asiento === null || !e.config.naturales
        ? null
        : mayorNatural(e.natural13[asiento]!, naturalFilasPokerChino(propias!));
    return {
      config: e.config,
      asiento,
      miMano: asiento === null ? null : [...e.manos[asiento]!],
      misFilas: propias,
      falta:
        propias !== null && naturalPropio === null && llenas(propias) && esFaltaPokerChino(propias),
      natural: naturalPropio,
      confirmado: [...e.confirmado],
      numeroMano: e.numeroMano,
      puntos: [...e.puntos],
      resultadosManos: [...e.resultadosManos],
    };
  },

  resultado(e): Fin | null {
    if (!terminada(e)) return null;
    const maximo = Math.max(...e.puntos);
    const ganadores = e.puntos.flatMap((p, a) => (p === maximo ? [a] : []));
    const puntos = [...e.puntos];
    if (ganadores.length === e.puntos.length) return { ganadores: [], empate: true, puntos };
    return { ganadores, empate: false, puntos };
  },
  finAnticipado: (e) =>
    anticipado(
      pokerChino.resultado(e),
      e.resultadosManos.length > 0 ? e.puntos : undefined,
      'mas',
      pokerChino.asientos(e),
    ),
};
