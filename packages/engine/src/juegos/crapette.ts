import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import { cartaDeId, colorDe, crearBaraja, type PaloFrances } from '../baraja/cartas';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { error, ok } from '../resultado';
import { baseRemigio, type CartaRemigio } from './remigio-combinaciones';

// ── Tipos ────────────────────────────────────────────────────────────────────

/** El Crapette no tiene opciones: 2 jugadores, cada uno con su baraja. */
export interface ConfigCrapette {
  readonly jugadores: 2;
}

export const CONFIG_CRAPETTE_POR_DEFECTO: ConfigCrapette = { jugadores: 2 };

export const CARTAS_CRAPETTE = 11;
/** Casillas de cada jugador: las 0–3 son del 0 y las 4–7 del 1. */
export const CASILLAS_POR_JUGADOR = 4;
export const CASILLAS = 8;
export const BASES = 8;
/** Movimientos por turno; después solo se sube a las bases, se vuelve y se deja en el pozo. */
export const LIMITE_MOVIMIENTOS = 80;
/** Vueltas al pozo (y pases) entre los dos sin subir nada a las bases: la partida se bloquea. */
export const VUELTAS_BLOQUEO = 6;

/** Carta del Crapette: la de la baraja y su dueño (0 o 1), p. ej. "picas-7#1". */
export type CartaCrapette = CartaRemigio;

export type OrigenCrapette =
  | { readonly tipo: 'crapette' }
  | { readonly tipo: 'casilla'; readonly i: number }
  | { readonly tipo: 'vuelta' };

export type DestinoCrapette =
  | { readonly tipo: 'base'; readonly i: number }
  | { readonly tipo: 'casilla'; readonly i: number }
  | { readonly tipo: 'crapetteRival' }
  | { readonly tipo: 'pozoRival' };

export type AccionCrapette =
  | { readonly tipo: 'mover'; readonly desde: OrigenCrapette; readonly hacia: DestinoCrapette }
  | { readonly tipo: 'volver' }
  | { readonly tipo: 'alPozo' }
  | { readonly tipo: 'pasar' };

export interface AccionCrapetteHecha {
  readonly asiento: Asiento;
  readonly accion: AccionCrapette;
  /** La carta que se movió o se dejó en el pozo. */
  readonly carta: CartaCrapette | null;
}

export interface EstadoCrapette {
  readonly config: ConfigCrapette;
  readonly azar: EstadoAzar;
  /** La crapette de cada jugador; la última es la de arriba, a la vista. */
  readonly crapettes: readonly (readonly CartaCrapette[])[];
  /** El mazo de cada jugador; se vuelve la última. */
  readonly mazos: readonly (readonly CartaCrapette[])[];
  /** El pozo de cada jugador; la última es la de arriba. */
  readonly pozos: readonly (readonly CartaCrapette[])[];
  /** La carta recién vuelta del mazo por el jugador del turno. */
  readonly vuelta: CartaCrapette | null;
  readonly casillas: readonly (readonly CartaCrapette[])[];
  readonly bases: readonly (readonly CartaCrapette[])[];
  readonly turno: Asiento;
  /** Turnos terminados en la partida. */
  readonly turnos: number;
  /** Movimientos hechos en el turno. */
  readonly movimientos: number;
  /** Vueltas al pozo y pases desde que subió la última carta a una base. */
  readonly vueltasSinBase: number;
  /** Quien gana; `'empate'` si la partida se bloqueó con las mismas cartas. */
  readonly ganador: Asiento | 'empate' | null;
  readonly bloqueada: boolean;
  readonly ultimaAccion: AccionCrapetteHecha | null;
}

export interface PilaTapada {
  readonly cartas: number;
  readonly arriba: CartaCrapette | null;
}

export interface VistaCrapette {
  readonly config: ConfigCrapette;
  readonly asiento: Asiento | null;
  readonly crapettes: readonly PilaTapada[];
  readonly mazos: readonly number[];
  readonly pozos: readonly (readonly CartaCrapette[])[];
  readonly vuelta: CartaCrapette | null;
  readonly casillas: readonly (readonly CartaCrapette[])[];
  readonly bases: readonly (readonly CartaCrapette[])[];
  readonly turno: Asiento | null;
  readonly turnos: number;
  readonly movimientos: number;
  readonly vueltasSinBase: number;
  readonly ganador: Asiento | 'empate' | null;
  readonly bloqueada: boolean;
  readonly ultimaAccion: AccionCrapetteHecha | null;
}

// ── Cartas ───────────────────────────────────────────────────────────────────

/** La baraja de cada jugador, con su marca de dueño. */
export const barajaCrapette = (duenio: Asiento): CartaCrapette[] =>
  crearBaraja('francesa52').map((c) => `${c}#${duenio}` as CartaCrapette);

export const valorCrapette = (c: CartaCrapette) => cartaDeId(baseRemigio(c))!.valor;
export const paloCrapette = (c: CartaCrapette) => cartaDeId(baseRemigio(c))!.palo as PaloFrances;
const color = (c: CartaCrapette) => colorDe(paloCrapette(c));
export const duenioCrapette = (c: CartaCrapette): Asiento =>
  Number(c.slice(c.lastIndexOf('#') + 1));

/** La carta sube a esa base: un As a una vacía o la siguiente del mismo palo. */
export function vaABase(c: CartaCrapette, base: readonly CartaCrapette[]): boolean {
  const arriba = base.at(-1);
  if (arriba === undefined) return valorCrapette(c) === 1;
  return paloCrapette(c) === paloCrapette(arriba) && valorCrapette(c) === valorCrapette(arriba) + 1;
}

/** La carta baja en esa casilla: vacía, o de color distinto y un número menos. */
export function vaACasilla(c: CartaCrapette, casilla: readonly CartaCrapette[]): boolean {
  const arriba = casilla.at(-1);
  if (arriba === undefined) return true;
  return color(c) !== color(arriba) && valorCrapette(c) === valorCrapette(arriba) - 1;
}

/** La carta carga esa pila del rival: del mismo palo y un número arriba o abajo. */
export function cargaA(c: CartaCrapette, pila: readonly CartaCrapette[]): boolean {
  const arriba = pila.at(-1);
  if (arriba === undefined) return false;
  return (
    paloCrapette(c) === paloCrapette(arriba) &&
    Math.abs(valorCrapette(c) - valorCrapette(arriba)) === 1
  );
}

// ── Reglas ───────────────────────────────────────────────────────────────────

const otro = (a: Asiento): Asiento => (a === 0 ? 1 : 0);

/** Cartas que le quedan a un jugador: crapette, mazo, pozo y la vuelta si es suya. */
export function cartasRestantesCrapette(
  e: Pick<EstadoCrapette, 'crapettes' | 'mazos' | 'pozos' | 'vuelta' | 'turno'>,
  a: Asiento,
): number {
  const vuelta = e.vuelta !== null && e.turno === a ? 1 : 0;
  return e.crapettes[a]!.length + e.mazos[a]!.length + e.pozos[a]!.length + vuelta;
}

const terminada = (e: Pick<EstadoCrapette, 'ganador'>) => e.ganador !== null;

/** La carta que hay en un origen, si la hay. */
export function cartaDeOrigen(
  e: Pick<EstadoCrapette, 'crapettes' | 'casillas' | 'vuelta'>,
  asiento: Asiento,
  o: OrigenCrapette,
): CartaCrapette | null {
  if (o.tipo === 'crapette') return e.crapettes[asiento]!.at(-1) ?? null;
  if (o.tipo === 'casilla') return e.casillas[o.i]!.at(-1) ?? null;
  return e.vuelta;
}

/** Todos los movimientos posibles del jugador, sin el orden de las jugadas. */
export function movimientosCrapette(
  e: Pick<EstadoCrapette, 'crapettes' | 'casillas' | 'vuelta' | 'bases' | 'pozos'>,
  asiento: Asiento,
): Extract<AccionCrapette, { tipo: 'mover' }>[] {
  const origenes: OrigenCrapette[] = [
    { tipo: 'crapette' },
    ...Array.from({ length: CASILLAS }, (_, i) => ({ tipo: 'casilla' as const, i })),
    { tipo: 'vuelta' },
  ];
  const rival = otro(asiento);
  const primeraVacia = e.casillas.findIndex((c) => c.length === 0);
  const jugadas: Extract<AccionCrapette, { tipo: 'mover' }>[] = [];
  for (const desde of origenes) {
    const c = cartaDeOrigen(e, asiento, desde);
    if (c === null) continue;
    // Las bases: la primera en que cabe (un As, en la primera vacía).
    const base = e.bases.findIndex((b) => vaABase(c, b));
    if (base >= 0) jugadas.push({ tipo: 'mover', desde, hacia: { tipo: 'base', i: base } });
    for (let i = 0; i < CASILLAS; i++) {
      const casilla = e.casillas[i]!;
      if (desde.tipo === 'casilla' && desde.i === i) continue;
      if (casilla.length === 0) {
        // Las vacías son todas iguales: solo la primera, y no para mover una casilla de una carta.
        const sola = desde.tipo === 'casilla' && e.casillas[desde.i]!.length === 1;
        if (i !== primeraVacia || sola) continue;
      }
      if (vaACasilla(c, casilla))
        jugadas.push({ tipo: 'mover', desde, hacia: { tipo: 'casilla', i } });
    }
    if (cargaA(c, e.crapettes[rival]!)) {
      jugadas.push({ tipo: 'mover', desde, hacia: { tipo: 'crapetteRival' } });
    }
    if (cargaA(c, e.pozos[rival]!)) {
      jugadas.push({ tipo: 'mover', desde, hacia: { tipo: 'pozoRival' } });
    }
  }
  return jugadas;
}

function repartir(azar: EstadoAzar): Omit<EstadoCrapette, 'config' | 'turno'> {
  let a = azar;
  const crapettes: CartaCrapette[][] = [];
  const mazos: CartaCrapette[][] = [];
  const casillas: CartaCrapette[][] = [];
  for (const duenio of [0, 1] as const) {
    const b = barajar(barajaCrapette(duenio), a);
    a = b.azar;
    const cartas = b.cartas;
    crapettes.push(cartas.slice(0, CARTAS_CRAPETTE));
    for (let k = 0; k < CASILLAS_POR_JUGADOR; k++) casillas.push([cartas[CARTAS_CRAPETTE + k]!]);
    mazos.push(cartas.slice(CARTAS_CRAPETTE + CASILLAS_POR_JUGADOR));
  }
  return {
    azar: a,
    crapettes,
    mazos,
    pozos: [[], []],
    vuelta: null,
    casillas,
    bases: Array.from({ length: BASES }, () => []),
    turnos: 0,
    movimientos: 0,
    vueltasSinBase: 0,
    ganador: null,
    bloqueada: false,
    ultimaAccion: null,
  };
}

/** Termina la partida bloqueada: gana quien tiene menos cartas. */
function bloquear(e: EstadoCrapette): EstadoCrapette {
  const [a, b] = [cartasRestantesCrapette(e, 0), cartasRestantesCrapette(e, 1)];
  return { ...e, bloqueada: true, ganador: a === b ? 'empate' : a < b ? 0 : 1 };
}

const sinCartas = (e: EstadoCrapette, a: Asiento) =>
  e.crapettes[a]!.length === 0 &&
  e.mazos[a]!.length === 0 &&
  e.pozos[a]!.length === 0 &&
  (e.vuelta === null || e.turno !== a);

// ── Juego ────────────────────────────────────────────────────────────────────

export const crapette: Juego<ConfigCrapette, EstadoCrapette, AccionCrapette, VistaCrapette> = {
  id: 'crapette',

  crear(config, semilla) {
    if (config.jugadores !== 2) return error('El Crapette se juega entre 2');
    const base = repartir(crearAzar(semilla));
    const arriba = base.crapettes.map((c) => valorCrapette(c.at(-1)!));
    return ok({ ...base, config: { jugadores: 2 }, turno: arriba[1]! > arriba[0]! ? 1 : 0 });
  },

  asientos: () => 2,

  accionesLegales(e, asiento) {
    if (terminada(e) || asiento !== e.turno) return [];
    const todas = movimientosCrapette(e, asiento);
    const aBase = todas.filter((m) => m.hacia.tipo === 'base');
    const enLimite = e.movimientos >= LIMITE_MOVIMIENTOS;
    let jugadas: AccionCrapette[];
    if (aBase.length > 0) {
      // Primero las bases, y la crapette antes que las demás.
      const deCrapette = aBase.filter((m) => m.desde.tipo === 'crapette');
      jugadas = deCrapette.length > 0 ? deCrapette : aBase;
      if (!enLimite) return jugadas;
    } else {
      jugadas = enLimite ? [] : todas;
    }
    const hayMazo = e.mazos[asiento]!.length > 0 || e.pozos[asiento]!.length > 0;
    if (e.vuelta !== null) return [...jugadas, { tipo: 'alPozo' }];
    const crapetteSeMueve = todas.some((m) => m.desde.tipo === 'crapette');
    if (hayMazo && (enLimite || !crapetteSeMueve)) jugadas.push({ tipo: 'volver' });
    if (jugadas.length === 0) jugadas.push({ tipo: 'pasar' });
    return jugadas;
  },

  transicion(e, asiento, accion) {
    const rival = otro(asiento);
    const hecho = (s: EstadoCrapette, carta: CartaCrapette | null): EstadoCrapette => ({
      ...s,
      ultimaAccion: { asiento, accion, carta },
    });
    switch (accion.tipo) {
      case 'mover': {
        const carta = cartaDeOrigen(e, asiento, accion.desde)!;
        const sin = (pilas: readonly (readonly CartaCrapette[])[], i: number) =>
          pilas.map((p, k) => (k === i ? p.slice(0, -1) : p));
        const con = (pilas: readonly (readonly CartaCrapette[])[], i: number) =>
          pilas.map((p, k) => (k === i ? [...p, carta] : p));
        let s: EstadoCrapette = { ...e, movimientos: e.movimientos + 1 };
        const d = accion.desde;
        if (d.tipo === 'crapette') s = { ...s, crapettes: sin(s.crapettes, asiento) };
        else if (d.tipo === 'casilla') s = { ...s, casillas: sin(s.casillas, d.i) };
        else s = { ...s, vuelta: null };
        const h = accion.hacia;
        if (h.tipo === 'base') s = { ...s, bases: con(s.bases, h.i), vueltasSinBase: 0 };
        else if (h.tipo === 'casilla') s = { ...s, casillas: con(s.casillas, h.i) };
        else if (h.tipo === 'crapetteRival') s = { ...s, crapettes: con(s.crapettes, rival) };
        else s = { ...s, pozos: con(s.pozos, rival) };
        s = hecho(s, carta);
        return sinCartas(s, asiento) ? { ...s, ganador: asiento } : s;
      }
      case 'volver': {
        let s: EstadoCrapette = e;
        if (s.mazos[asiento]!.length === 0) {
          // El pozo se da la vuelta: su primera carta pasa a ser la de arriba del mazo nuevo.
          s = {
            ...s,
            mazos: s.mazos.map((m, a) => (a === asiento ? [...s.pozos[asiento]!].reverse() : m)),
            pozos: s.pozos.map((p, a) => (a === asiento ? [] : p)),
            vueltasSinBase: s.vueltasSinBase + 1,
          };
          if (s.vueltasSinBase >= VUELTAS_BLOQUEO) return bloquear(hecho(s, null));
        }
        const carta = s.mazos[asiento]!.at(-1)!;
        return hecho(
          {
            ...s,
            mazos: s.mazos.map((m, a) => (a === asiento ? m.slice(0, -1) : m)),
            vuelta: carta,
          },
          carta,
        );
      }
      case 'alPozo': {
        const carta = e.vuelta!;
        return hecho(
          {
            ...e,
            pozos: e.pozos.map((p, a) => (a === asiento ? [...p, carta] : p)),
            vuelta: null,
            turno: rival,
            turnos: e.turnos + 1,
            movimientos: 0,
          },
          carta,
        );
      }
      case 'pasar': {
        const s = hecho(
          {
            ...e,
            turno: rival,
            turnos: e.turnos + 1,
            movimientos: 0,
            vueltasSinBase: e.vueltasSinBase + 1,
          },
          null,
        );
        return s.vueltasSinBase >= VUELTAS_BLOQUEO ? bloquear(s) : s;
      }
    }
  },

  vistaDe(e, asiento) {
    return {
      config: e.config,
      asiento,
      crapettes: e.crapettes.map((c) => ({ cartas: c.length, arriba: c.at(-1) ?? null })),
      mazos: e.mazos.map((m) => m.length),
      pozos: e.pozos.map((p) => [...p]),
      vuelta: e.vuelta,
      casillas: e.casillas.map((c) => [...c]),
      bases: e.bases.map((b) => [...b]),
      turno: terminada(e) ? null : e.turno,
      turnos: e.turnos,
      movimientos: e.movimientos,
      vueltasSinBase: e.vueltasSinBase,
      ganador: e.ganador,
      bloqueada: e.bloqueada,
      ultimaAccion: e.ultimaAccion,
    };
  },

  resultado(e): Fin | null {
    if (!terminada(e)) return null;
    const puntos = [0, 1].map((a) => -cartasRestantesCrapette(e, a));
    if (e.ganador === 'empate') return { ganadores: [0, 1], empate: true, puntos };
    return { ganadores: [e.ganador!], empate: false, puntos };
  },
};
