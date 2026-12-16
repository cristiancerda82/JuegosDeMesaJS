import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';
import {
  extremosDomino,
  fichasDomino,
  numerosFicha,
  primeraSalidaDomino,
  puntosMano,
  type EnLinea,
  type FichaDomino,
  type JuegoFichasDomino,
  type LadoDomino,
} from './domino';

// Matador (spec juego-matador): una ficha casa si su número y el del extremo suman 7 (10 con
// doble 9), y las matadoras se ponen en cualquier extremo, atravesadas.

// ── Tipos ────────────────────────────────────────────────────────────────────

export const PUNTOS_MATADOR = [50, 100, 200] as const;
/** Los puntos de la partida por defecto con cada juego de fichas. */
export const PUNTOS_DEFECTO_MATADOR: Record<JuegoFichasDomino, (typeof PUNTOS_MATADOR)[number]> = {
  6: 100,
  9: 200,
};
/** Las fichas del pozo que no se roban. */
export const POZO_RESERVADO_MATADOR = 2;

export interface ConfigMatador {
  /** De 2 a 4 con doble 6; hasta 6 con doble 9. Siempre cada uno por su cuenta. */
  readonly jugadores: 2 | 3 | 4 | 5 | 6;
  readonly puntosPartida: (typeof PUNTOS_MATADOR)[number];
  /** Sin el campo, doble 6. */
  readonly fichas?: JuegoFichasDomino;
}

export const CONFIG_MATADOR_POR_DEFECTO: ConfigMatador = { jugadores: 2, puntosPartida: 100 };

export const fichasMatador = (c: Pick<ConfigMatador, 'fichas'>): JuegoFichasDomino => c.fichas ?? 6;
/** Lo que tienen que sumar la ficha y el extremo: 7 con doble 6 y 10 con doble 9. */
export const objetivoMatador = (c: Pick<ConfigMatador, 'fichas'>) => fichasMatador(c) + 1;

/** Fichas de cada jugador: con doble 6, 7 a 2 y 5 a 3 o 4; con doble 9, 7. */
export function fichasPorManoMatador(c: Pick<ConfigMatador, 'jugadores' | 'fichas'>): number {
  if (fichasMatador(c) === 9) return 7;
  return c.jugadores === 2 ? 7 : 5;
}

/** Una matadora: suma el objetivo por sí sola (6-1, 5-2, 4-3 con doble 6), o el doble blanco. */
export function esMatadora(f: FichaDomino, fichas: JuegoFichasDomino): boolean {
  const [a, b] = numerosFicha(f);
  return f === '0-0' || a + b === fichas + 1;
}

export type AccionMatador =
  | {
      readonly tipo: 'poner';
      readonly ficha: FichaDomino;
      readonly lado: LadoDomino;
      /** Con una matadora, el número que queda como extremo nuevo. */
      readonly abierto?: number;
    }
  | { readonly tipo: 'robar' }
  | { readonly tipo: 'pasar' };

export type PonerMatador = Extract<AccionMatador, { tipo: 'poner' }>;

export interface AccionMatadorHecha {
  readonly asiento: Asiento;
  readonly accion: AccionMatador;
}

export interface ResultadoManoMatador {
  /** Quien gana la mano; `null` si el cierre quedó empatado. */
  readonly ganador: Asiento | null;
  readonly motivo: 'domino' | 'cierre';
  /** Quien puso la última ficha (dominó) o `null` (cierre). */
  readonly quien: Asiento | null;
  readonly puntos: number;
  /** Las fichas que le quedaban a cada asiento. */
  readonly manos: readonly (readonly FichaDomino[])[];
  readonly marcadorTras: readonly number[];
}

export interface EstadoMatador {
  readonly config: ConfigMatador;
  readonly azar: EstadoAzar;
  readonly manos: readonly (readonly FichaDomino[])[];
  readonly pozo: readonly FichaDomino[];
  readonly linea: readonly EnLinea[];
  readonly turno: Asiento;
  /** Quien salió en la mano en curso. */
  readonly salida: Asiento;
  /** La única ficha con la que se puede salir (primera mano), o `null`. */
  readonly salidaObligada: FichaDomino | null;
  /** Números que se sabe que no tiene cada asiento (por pasar). */
  readonly noTiene: readonly (readonly number[])[];
  /** Si se sabe que el asiento no tiene matadoras (por pasar). */
  readonly sinMatadoras: readonly boolean[];
  /** Puntos de cada asiento. */
  readonly marcador: readonly number[];
  readonly resultadosManos: readonly ResultadoManoMatador[];
  readonly ultimaAccion: AccionMatadorHecha | null;
}

export interface VistaMatador {
  readonly config: ConfigMatador;
  readonly asiento: Asiento | null;
  readonly miMano: readonly FichaDomino[] | null;
  readonly fichasEnMano: readonly number[];
  readonly pozo: number;
  readonly linea: readonly EnLinea[];
  readonly turno: Asiento | null;
  readonly salida: Asiento;
  readonly salidaObligada: FichaDomino | null;
  readonly noTiene: readonly (readonly number[])[];
  readonly sinMatadoras: readonly boolean[];
  readonly marcador: readonly number[];
  readonly resultadosManos: readonly ResultadoManoMatador[];
  readonly ultimaAccion: AccionMatadorHecha | null;
}

// ── La línea ─────────────────────────────────────────────────────────────────

/** Las formas de poner cada ficha de la mano (con la salida obligada, si la hay). */
export function puestasMatador(
  mano: readonly FichaDomino[],
  linea: readonly EnLinea[],
  salidaObligada: FichaDomino | null,
  fichas: JuegoFichasDomino,
): PonerMatador[] {
  if (linea.length === 0) {
    const salen = salidaObligada ? mano.filter((f) => f === salidaObligada) : mano;
    return salen.map((ficha) => ({ tipo: 'poner', ficha, lado: 'izq' }));
  }
  const [izq, der] = extremosDomino(linea)!;
  // Con los dos extremos iguales, poner a un lado o al otro es lo mismo: solo se ofrece el izquierdo.
  const lados: [LadoDomino, number][] =
    izq === der
      ? [['izq', izq]]
      : [
          ['izq', izq],
          ['der', der],
        ];
  const acciones: PonerMatador[] = [];
  for (const ficha of mano) {
    const [a, b] = numerosFicha(ficha);
    if (esMatadora(ficha, fichas)) {
      const abiertos = a === b ? [a] : [a, b];
      for (const [lado] of lados)
        for (const abierto of abiertos) acciones.push({ tipo: 'poner', ficha, lado, abierto });
      continue;
    }
    for (const [lado, extremo] of lados) {
      const falta = fichas + 1 - extremo;
      if (a === falta || b === falta) acciones.push({ tipo: 'poner', ficha, lado });
    }
  }
  return acciones;
}

/** La línea con la ficha puesta: junto al extremo el número que suma, o atravesada si es matadora. */
export function ponerMatador(
  linea: readonly EnLinea[],
  accion: PonerMatador,
  fichas: JuegoFichasDomino,
): EnLinea[] {
  const [a, b] = numerosFicha(accion.ficha);
  if (linea.length === 0) return [{ ficha: accion.ficha, izq: a, der: b }];
  let nueva: EnLinea;
  if (esMatadora(accion.ficha, fichas)) {
    const abierto = accion.abierto ?? a;
    nueva = { ficha: accion.ficha, izq: abierto, der: abierto, cruzada: true };
  } else {
    const extremo = accion.lado === 'izq' ? linea[0]!.izq : linea.at(-1)!.der;
    const toca = fichas + 1 - extremo;
    const otro = a === toca ? b : a;
    nueva =
      accion.lado === 'izq'
        ? { ficha: accion.ficha, izq: otro, der: toca }
        : { ficha: accion.ficha, izq: toca, der: otro };
  }
  return accion.lado === 'izq' ? [nueva, ...linea] : [...linea, nueva];
}

// ── Reparto y reglas ─────────────────────────────────────────────────────────

function nuevaMano(
  base: Pick<EstadoMatador, 'config' | 'marcador' | 'resultadosManos'>,
  azar: EstadoAzar,
  sale: Asiento | null,
): EstadoMatador {
  const { config } = base;
  const { cartas: todas, azar: sig } = barajar(fichasDomino(fichasMatador(config)), azar);
  const porMano = fichasPorManoMatador(config);
  const manos = Array.from({ length: config.jugadores }, (_, a) =>
    todas.slice(a * porMano, (a + 1) * porMano),
  );
  const primera = sale === null ? primeraSalidaDomino(manos) : null;
  const salida = primera ? primera.asiento : sale!;
  return {
    ...base,
    azar: sig,
    manos,
    pozo: todas.slice(config.jugadores * porMano),
    linea: [],
    turno: salida,
    salida,
    salidaObligada: primera ? primera.ficha : null,
    noTiene: manos.map(() => []),
    sinMatadoras: manos.map(() => false),
    ultimaAccion: null,
  };
}

/** La partida se decide al terminar una mano, con su marcador. */
const terminada = (e: EstadoMatador) =>
  (e.resultadosManos.at(-1)?.marcadorTras ?? []).some((p) => p >= e.config.puntosPartida);

const sePuedeRobar = (e: Pick<EstadoMatador, 'pozo'>) => e.pozo.length > POZO_RESERVADO_MATADOR;

const nadiePuedeSeguir = (e: EstadoMatador) =>
  !sePuedeRobar(e) &&
  e.manos.every((m) => puestasMatador(m, e.linea, null, fichasMatador(e.config)).length === 0);

/** Olvida lo que se sabía de un asiento: puso o robó, y puede tener cualquier cosa. */
function olvidar(e: EstadoMatador, asiento: Asiento) {
  return {
    noTiene: e.noTiene.map((ns, a) => (a === asiento ? [] : ns)),
    sinMatadoras: e.sinMatadoras.map((s, a) => (a === asiento ? false : s)),
  };
}

function cerrarMano(
  e: EstadoMatador,
  motivo: ResultadoManoMatador['motivo'],
  quien: Asiento | null,
): EstadoMatador {
  const { config } = e;
  const puntosMesa = e.manos.map(puntosMano);
  let ganador: Asiento | null;
  let puntos: number;
  if (motivo === 'domino') {
    ganador = quien!;
    puntos = puntosMesa.reduce((s, p, a) => (a === ganador ? s : s + p), 0);
  } else {
    const menor = Math.min(...puntosMesa);
    const con = puntosMesa.flatMap((p, a) => (p === menor ? [a] : []));
    ganador = con.length === 1 ? con[0]! : null;
    // Gana la diferencia con cada uno de los demás.
    puntos = ganador === null ? 0 : puntosMesa.reduce((s, p) => s + (p - menor), 0);
  }
  const marcador = e.marcador.map((m, a) => (a === ganador ? m + puntos : m));
  const resultado: ResultadoManoMatador = {
    ganador,
    motivo,
    quien,
    puntos,
    manos: e.manos.map((m) => [...m]),
    marcadorTras: marcador,
  };
  const base = { config, marcador, resultadosManos: [...e.resultadosManos, resultado] };
  // Si la partida ha terminado, la mesa se queda como acabó la última mano.
  if (marcador.some((p) => p >= config.puntosPartida)) return { ...e, ...base };
  // Sale quien ganó; sin ganador, el siguiente al que salió.
  const sale = ganador ?? (e.salida + 1) % config.jugadores;
  return nuevaMano(base, e.azar, sale);
}

export const matador: Juego<ConfigMatador, EstadoMatador, AccionMatador, VistaMatador> = {
  id: 'matador',

  crear(config, semilla) {
    const fichas = fichasMatador(config);
    if (fichas !== 6 && fichas !== 9) return error('El Matador es de doble 6 o de doble 9');
    const maximo = fichas === 6 ? 4 : 6;
    if (!Number.isInteger(config.jugadores) || config.jugadores < 2 || config.jugadores > maximo) {
      return error(`El Matador de doble ${fichas} es de 2 a ${maximo} jugadores`);
    }
    if ('parejas' in config && (config as { parejas?: unknown }).parejas) {
      return error('El Matador se juega cada uno por su cuenta');
    }
    if (!PUNTOS_MATADOR.includes(config.puntosPartida)) {
      return error('La partida es a 50, 100 o 200 puntos');
    }
    return ok(
      nuevaMano(
        { config, marcador: new Array<number>(config.jugadores).fill(0), resultadosManos: [] },
        crearAzar(semilla),
        null,
      ),
    );
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (terminada(e) || asiento !== e.turno) return [];
    const puestas: AccionMatador[] = puestasMatador(
      e.manos[asiento]!,
      e.linea,
      e.salidaObligada,
      fichasMatador(e.config),
    );
    // Se puede robar aunque se pueda poner, mientras queden más de dos fichas en el pozo. Al
    // salir, con la línea vacía, siempre se puede poner: no se roba.
    if (sePuedeRobar(e) && e.linea.length > 0) return [...puestas, { tipo: 'robar' }];
    return puestas.length > 0 ? puestas : [{ tipo: 'pasar' }];
  },

  transicion(e, asiento, accion) {
    const ultimaAccion: AccionMatadorHecha = { asiento, accion };
    const siguiente = (asiento + 1) % e.config.jugadores;
    const objetivo = objetivoMatador(e.config);
    if (accion.tipo === 'pasar') {
      // Quien pasa no tiene nada que sume con los extremos, ni matadoras.
      const faltan = (extremosDomino(e.linea) ?? [])
        .map((x) => objetivo - x)
        .filter((n) => n >= 0 && n <= fichasMatador(e.config));
      const tras: EstadoMatador = {
        ...e,
        noTiene: e.noTiene.map((ns, a) =>
          a === asiento ? [...new Set([...ns, ...faltan])].sort((x, y) => x - y) : ns,
        ),
        sinMatadoras: e.sinMatadoras.map((s, a) => (a === asiento ? true : s)),
        turno: siguiente,
        ultimaAccion,
      };
      return nadiePuedeSeguir(tras) ? cerrarMano(tras, 'cierre', null) : tras;
    }
    if (accion.tipo === 'robar') {
      const [robada, ...pozo] = e.pozo;
      const tras: EstadoMatador = {
        ...e,
        manos: e.manos.map((m, a) => (a === asiento ? [...m, robada!] : m)),
        pozo,
        ...olvidar(e, asiento),
        ultimaAccion,
      };
      return nadiePuedeSeguir(tras) ? cerrarMano(tras, 'cierre', null) : tras;
    }
    const manos = e.manos.map((m, a) => (a === asiento ? m.filter((f) => f !== accion.ficha) : m));
    const tras: EstadoMatador = {
      ...e,
      manos,
      linea: ponerMatador(e.linea, accion, fichasMatador(e.config)),
      ...olvidar(e, asiento),
      salidaObligada: null,
      turno: siguiente,
      ultimaAccion,
    };
    if (manos[asiento]!.length === 0) return cerrarMano(tras, 'domino', asiento);
    if (nadiePuedeSeguir(tras)) return cerrarMano(tras, 'cierre', null);
    return tras;
  },

  vistaDe(e, asiento) {
    return {
      config: e.config,
      asiento,
      miMano: asiento === null ? null : [...e.manos[asiento]!],
      fichasEnMano: e.manos.map((m) => m.length),
      pozo: e.pozo.length,
      linea: e.linea,
      turno: terminada(e) ? null : e.turno,
      salida: e.salida,
      // La ficha de salida solo la sabe quien sale: es suya.
      salidaObligada: asiento === e.turno ? e.salidaObligada : null,
      noTiene: e.noTiene,
      sinMatadoras: e.sinMatadoras,
      marcador: e.marcador,
      resultadosManos: e.resultadosManos,
      ultimaAccion: e.ultimaAccion,
    };
  },

  resultado(e): Fin | null {
    if (!terminada(e)) return null;
    const mejor = Math.max(...e.marcador);
    const ganadores = e.marcador.flatMap((p, a) => (p === mejor ? [a] : []));
    return { ganadores, empate: false, puntos: [...e.marcador] };
  },

  finAnticipado: (e) =>
    anticipado(
      matador.resultado(e),
      e.resultadosManos.at(-1)?.marcadorTras,
      'mas',
      e.config.jugadores,
    ),
};
