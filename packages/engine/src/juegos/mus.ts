import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import { crearBaraja, type IdCarta } from '../baraja/cartas';
import { repartir } from '../baraja/repartir';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';
import {
  ganadorLance,
  pares,
  piedrasJugada,
  tieneJuego,
  type LanceMus,
  type Reyes,
} from './mus-jugadas';

export * from './mus-jugadas';

// ── Tipos ────────────────────────────────────────────────────────────────────

export interface ConfigMus {
  /** Con ocho reyes, los treses son reyes y los doses ases. */
  readonly reyes: Reyes;
  /** Piedras con las que se gana un juego. */
  readonly puntos: 30 | 40;
  /** La partida es al mejor de este número de juegos. */
  readonly juegos: 1 | 3 | 5;
  /**
   * 4 en dos parejas (asientos 0 y 2 contra 1 y 3), o 2 o 3 cada uno por su cuenta. Opcional:
   * sin ella, 4 en parejas.
   */
  readonly jugadores?: 2 | 3 | 4;
}

export const CONFIG_MUS_POR_DEFECTO: ConfigMus = { reyes: 8, puntos: 40, juegos: 3 };

/** Pareja de un asiento: 0 (asientos 0 y 2) o 1 (asientos 1 y 3). */
export type ParejaMus = 0 | 1;
export const parejaDe = (asiento: Asiento): ParejaMus => (asiento % 2) as ParejaMus;

/** Jugadores de la partida: 4 si la configuración no dice otra cosa. */
export const jugadoresMus = (config: Pick<ConfigMus, 'jugadores'>): number => config.jugadores ?? 4;
/** ¿Se juega por parejas (con 4)? */
export const porParejasMus = (config: Pick<ConfigMus, 'jugadores'>) => jugadoresMus(config) === 4;
/** El bando de un asiento: su pareja con 4 jugadores, o él mismo sin parejas. */
export const bandoMus = (config: Pick<ConfigMus, 'jugadores'>, asiento: Asiento): number =>
  porParejasMus(config) ? parejaDe(asiento) : asiento;
/** Cuántos bandos hay: las dos parejas, o un bando por jugador. */
export const bandosMus = (config: Pick<ConfigMus, 'jugadores'>): number =>
  porParejasMus(config) ? 2 : jugadoresMus(config);

export interface EnviteMus {
  /** Bando (la pareja, o el jugador sin parejas) que envidó, subió o echó el órdago. */
  readonly pareja: number;
  /** Piedras en juego si se quiere; en un órdago, las del envite al que responde. */
  readonly total: number;
  /** Lo aceptado antes de este envite: lo que cobra el bando que envidó si no se quiere. */
  readonly previo: number;
  readonly ordago: boolean;
  /** Rivales que aún pueden contestar, en orden; contesta el primero. */
  readonly responde: readonly Asiento[];
  /** Sin parejas: quienes ya lo han querido (contestan todos antes de cerrar el lance). */
  readonly quisieron?: readonly Asiento[];
}

export type EstadoLanceMus =
  | 'paso'
  | 'querido'
  | 'noQuerido'
  | 'ordago'
  /** Solo una pareja tiene la jugada: no se apuesta. */
  | 'sinApuesta'
  /** Nadie tiene la jugada. */
  | 'noSeJuega';

export interface RegistroLanceMus {
  readonly lance: LanceMus;
  readonly estado: EstadoLanceMus;
  /** Piedras aceptadas, o las que cobra el bando que envidó si no se quiso. */
  readonly piedras: number;
  /** Bando que envidó en un envite no querido. */
  readonly pareja: number | null;
  /** Sin parejas: quienes se retiraron del lance por no querer un envite que otro quiso. */
  readonly retirados?: readonly Asiento[];
}

export interface ConteoLanceMus {
  readonly lance: LanceMus;
  readonly estado: EstadoLanceMus;
  /** Bando con la mejor jugada del lance; `null` si no se jugó. */
  readonly ganador: number | null;
  /** Lo que cobra cada bando por la apuesta y por las jugadas. */
  readonly apuesta: readonly number[];
  readonly jugadas: readonly number[];
}

export interface ResultadoManoMus {
  /** Las cartas de todos al terminar la mano. */
  readonly manos: readonly (readonly IdCarta[])[];
  readonly mano: Asiento;
  /** Lance en el que se quiso un órdago, si la mano terminó así. */
  readonly ordago: LanceMus | null;
  readonly lances: readonly ConteoLanceMus[];
  /** Piedras de cada bando al terminar el conteo (antes de volver a 0 si se ganó el juego). */
  readonly piedrasTras: readonly number[];
  readonly juegoGanado: number | null;
  readonly juegosTras: readonly number[];
}

export type AccionMus =
  | { readonly tipo: 'mus' }
  | { readonly tipo: 'cortar' }
  | { readonly tipo: 'descartar'; readonly cartas: readonly IdCarta[] }
  | { readonly tipo: 'paso' }
  | { readonly tipo: 'envidar'; readonly piedras: 2 | 5 }
  | { readonly tipo: 'subir'; readonly piedras: 2 | 5 }
  | { readonly tipo: 'ordago' }
  | { readonly tipo: 'quiero' }
  | { readonly tipo: 'noQuiero' };

/** Acción tal como la ven los demás: del descarte solo se sabe cuántas cartas fueron. */
export type AccionVisibleMus =
  | Exclude<AccionMus, { tipo: 'descartar' }>
  | { readonly tipo: 'descartar'; readonly cantidad: number };

export interface DeclaracionesMus {
  /** Quién tiene pares; `null` hasta llegar al lance de Pares. */
  readonly pares: readonly boolean[] | null;
  /** Quién tiene juego; `null` hasta llegar al lance de Juego. */
  readonly juego: readonly boolean[] | null;
}

export interface EstadoMus {
  readonly config: ConfigMus;
  readonly azar: EstadoAzar;
  readonly repartidor: Asiento;
  readonly manos: readonly (readonly IdCarta[])[];
  readonly mazo: readonly IdCarta[];
  readonly descartes: readonly IdCarta[];
  readonly fase: 'mus' | 'descarte' | 'lance';
  /** Quién ha pedido mus en la ronda en curso. */
  readonly musPedido: readonly boolean[];
  /** Cartas que descartó cada uno en la última ronda de descartes. */
  readonly descartados: readonly (number | null)[];
  readonly turno: Asiento;
  readonly lance: LanceMus | null;
  /** Quién ya habló en el lance en curso sin que hubiera envite. */
  readonly hablados: readonly Asiento[];
  readonly envite: EnviteMus | null;
  /** Sin parejas: quienes se han retirado del lance en curso por no querer un envite. */
  readonly retirados?: readonly Asiento[];
  readonly lances: readonly RegistroLanceMus[];
  readonly declaraciones: DeclaracionesMus;
  /** Piedras y juegos de cada bando. */
  readonly piedras: readonly number[];
  readonly juegos: readonly number[];
  readonly resultadosManos: readonly ResultadoManoMus[];
  readonly ultimaAccion: { readonly asiento: Asiento; readonly accion: AccionMus } | null;
}

export interface VistaMus {
  readonly config: ConfigMus;
  readonly asiento: Asiento | null;
  /** Mano propia; `null` para un espectador. */
  readonly miMano: readonly IdCarta[] | null;
  readonly cartasEnMano: readonly number[];
  readonly repartidor: Asiento;
  /** El jugador que es mano: habla primero y gana los empates. */
  readonly mano: Asiento;
  readonly fase: EstadoMus['fase'];
  readonly turno: Asiento | null;
  readonly musPedido: readonly boolean[];
  readonly descartados: readonly (number | null)[];
  readonly lance: LanceMus | null;
  /** Quién ya ha pasado en el lance en curso, sin que haya envite. */
  readonly hablados: readonly Asiento[];
  readonly envite: EnviteMus | null;
  /** Quienes se han retirado del lance en curso (solo sin parejas). */
  readonly retirados: readonly Asiento[];
  readonly lances: readonly RegistroLanceMus[];
  readonly declaraciones: DeclaracionesMus;
  /** Cuántas cartas hay en el montón de descartes (cuáles, no se ve). */
  readonly cartasDescartadas: number;
  /** Piedras y juegos de cada bando (pareja, o jugador sin parejas). */
  readonly piedras: readonly number[];
  readonly juegos: readonly number[];
  readonly resultadosManos: readonly ResultadoManoMus[];
  readonly ultimaAccion: {
    readonly asiento: Asiento;
    readonly accion: AccionVisibleMus;
  } | null;
}

// ── Reglas ───────────────────────────────────────────────────────────────────

const CARTAS_EN_MANO = 4;

const n = (e: { readonly config: ConfigMus }) => jugadoresMus(e.config);
const siguienteDe = (a: Asiento, jugadores: number) => (a + 1) % jugadores;
const siguiente = (e: { readonly config: ConfigMus }, a: Asiento) => siguienteDe(a, n(e));
const manoDe = (e: { readonly config: ConfigMus; readonly repartidor: Asiento }) =>
  siguiente(e, e.repartidor);
/** Todos los asientos en orden de habla, empezando por `inicio`. */
const ordenDesde = (e: { readonly config: ConfigMus }, inicio: Asiento) =>
  Array.from({ length: n(e) }, (_, i) => (inicio + i) % n(e));
const bando = (e: { readonly config: ConfigMus }, a: Asiento) => bandoMus(e.config, a);
/** Los asientos de un bando: los dos de la pareja, o el propio jugador. */
const asientosDe = (e: { readonly config: ConfigMus }, b: number): Asiento[] =>
  Array.from({ length: n(e) }, (_, a) => a).filter((a) => bando(e, a) === b);

export const juegosParaGanar = (config: ConfigMus) => Math.ceil(config.juegos / 2);

const partidaTerminada = (e: EstadoMus) => Math.max(...e.juegos) >= juegosParaGanar(e.config);

/** Jugadores que tienen la jugada de un lance (todos en Grande, Chica y Punto). */
function participantes(e: EstadoMus, lance: LanceMus): Asiento[] {
  const orden = ordenDesde(e, manoDe(e));
  if (lance === 'pares') return orden.filter((a) => pares(e.manos[a]!, e.config.reyes) !== null);
  if (lance === 'juego') return orden.filter((a) => tieneJuego(e.manos[a]!, e.config.reyes));
  return orden;
}

/** Los que siguen en el lance en curso: los que tienen la jugada y no se han retirado. */
function enLance(e: EstadoMus): Asiento[] {
  const retirados = e.retirados ?? [];
  return participantes(e, e.lance!).filter((a) => !retirados.includes(a));
}

/** Reparte una mano nueva: sale el siguiente al repartidor. */
function nuevaMano(
  config: ConfigMus,
  azar: EstadoAzar,
  repartidor: Asiento,
  piedras: readonly number[],
  juegos: readonly number[],
  resultadosManos: readonly ResultadoManoMus[],
): EstadoMus {
  const jugadores = jugadoresMus(config);
  const { cartas, azar: azarSiguiente } = barajar(crearBaraja('espanola40'), azar);
  const mano = siguienteDe(repartidor, jugadores);
  const reparto = repartir(cartas, new Array<number>(jugadores).fill(CARTAS_EN_MANO));
  if (!reparto.ok) throw new Error(reparto.error);
  const manos = Array.from(
    { length: jugadores },
    (_, a) => reparto.valor.manos[(a - mano + jugadores) % jugadores]!,
  );
  return {
    config,
    azar: azarSiguiente,
    repartidor,
    manos,
    mazo: reparto.valor.mazo,
    descartes: [],
    fase: 'mus',
    musPedido: new Array<boolean>(jugadores).fill(false),
    descartados: new Array<number | null>(jugadores).fill(null),
    turno: mano,
    lance: null,
    hablados: [],
    envite: null,
    ...(!porParejasMus(config) && { retirados: [] }),
    lances: [],
    declaraciones: { pares: null, juego: null },
    piedras,
    juegos,
    resultadosManos,
    ultimaAccion: null,
  };
}

// ── Lances ───────────────────────────────────────────────────────────────────

const LANCE_SIGUIENTE: Partial<Record<LanceMus, LanceMus>> = {
  grande: 'chica',
  chica: 'pares',
  pares: 'juego',
};

/** Empieza un lance; los que no se apuestan se registran y se pasa al siguiente. */
function empezarLance(e: EstadoMus, lance: LanceMus | undefined): EstadoMus {
  if (lance === undefined) return contar(e, null);
  const reyes = e.config.reyes;
  let declaraciones = e.declaraciones;
  if (lance === 'pares') {
    declaraciones = { ...declaraciones, pares: e.manos.map((m) => pares(m, reyes) !== null) };
  }
  if (lance === 'juego') {
    const juego = e.manos.map((m) => tieneJuego(m, reyes));
    declaraciones = { ...declaraciones, juego };
    if (!juego.some(Boolean)) lance = 'punto';
  }
  const conDeclaraciones: EstadoMus = {
    ...e,
    declaraciones,
    ...(e.retirados !== undefined && { retirados: [] }),
  };
  const quienes = participantes(conDeclaraciones, lance);
  const bandos = new Set(quienes.map((a) => bando(e, a)));
  if (bandos.size < 2) {
    const estado: EstadoLanceMus = bandos.size === 0 ? 'noSeJuega' : 'sinApuesta';
    return empezarLance(
      {
        ...conDeclaraciones,
        lances: [...e.lances, { lance, estado, piedras: 0, pareja: null }],
      },
      LANCE_SIGUIENTE[lance],
    );
  }
  return {
    ...conDeclaraciones,
    fase: 'lance',
    lance,
    hablados: [],
    envite: null,
    turno: quienes[0]!,
  };
}

/** Cierra el lance en curso y empieza el siguiente. */
function cerrarLance(
  e: EstadoMus,
  registro: Omit<RegistroLanceMus, 'lance' | 'retirados'>,
): EstadoMus {
  const lance = e.lance!;
  const retirados = e.retirados ?? [];
  const cerrado: EstadoMus = {
    ...e,
    lances: [...e.lances, { lance, ...registro, ...(retirados.length > 0 && { retirados }) }],
    envite: null,
    hablados: [],
  };
  return empezarLance(cerrado, LANCE_SIGUIENTE[lance]);
}

/**
 * Quienes contestan un envite de `asiento`, en orden de habla a partir de él: en parejas, los
 * rivales que tienen la jugada; sin parejas, todos los demás que siguen en el lance.
 */
function quienesResponden(e: EstadoMus, asiento: Asiento): Asiento[] {
  const quienes = enLance(e);
  return ordenDesde(e, siguiente(e, asiento)).filter(
    (a) => bando(e, a) !== bando(e, asiento) && quienes.includes(a),
  );
}

// ── Conteo ───────────────────────────────────────────────────────────────────

function sumar(p: readonly number[], b: number, cuanto: number): number[] {
  return p.map((v, i) => (i === b ? v + cuanto : v));
}

/**
 * Cuenta los lances en orden y reparte la mano siguiente, o termina la partida. Con `ordago`,
 * la mano terminó por un órdago querido en ese lance: su ganador se lleva el juego.
 */
function contar(e: EstadoMus, ordago: LanceMus | null): EstadoMus {
  const { reyes, puntos } = e.config;
  const mano = manoDe(e);
  const ceros = new Array<number>(bandosMus(e.config)).fill(0);
  let piedras: readonly number[] = e.piedras;
  let juegoGanado: number | null = null;
  const lances: ConteoLanceMus[] = [];

  /** El bando que gana el lance entre los que tienen la jugada, salvo los retirados. */
  const ganadorDe = (lance: LanceMus, retirados: readonly Asiento[] = []): number =>
    bando(
      e,
      ganadorLance(
        lance,
        e.manos,
        mano,
        reyes,
        participantes(e, lance).filter((a) => !retirados.includes(a)),
      ),
    );

  if (ordago !== null) {
    const ganador = ganadorDe(ordago, e.retirados ?? []);
    lances.push(
      ...e.lances.map((r) => ({
        lance: r.lance,
        estado: r.estado,
        ganador: null,
        apuesta: ceros,
        jugadas: ceros,
      })),
      { lance: ordago, estado: 'ordago', ganador, apuesta: ceros, jugadas: ceros },
    );
    juegoGanado = ganador;
    piedras = piedras.map((p, b) => (b === ganador ? puntos : p));
  } else {
    for (const r of e.lances) {
      if (r.estado === 'noSeJuega') {
        lances.push({ ...r, ganador: null, apuesta: ceros, jugadas: ceros });
        continue;
      }
      const ganador = ganadorDe(r.lance);
      let apuesta: readonly number[] = ceros;
      if (r.estado === 'querido')
        apuesta = sumar(apuesta, ganadorDe(r.lance, r.retirados), r.piedras);
      if (r.estado === 'noQuerido') apuesta = sumar(apuesta, r.pareja!, r.piedras);
      if (r.estado === 'paso' && (r.lance === 'grande' || r.lance === 'chica')) {
        apuesta = sumar(apuesta, ganador, 1);
      }
      let jugadas: readonly number[] = ceros;
      if (r.lance === 'punto') jugadas = sumar(jugadas, ganador, 1);
      else {
        for (const a of asientosDe(e, ganador)) {
          jugadas = sumar(jugadas, ganador, piedrasJugada(r.lance, e.manos[a]!, reyes));
        }
      }
      if (juegoGanado === null) {
        // Se apunta primero la apuesta y luego las jugadas; al llegar a los puntos se para.
        for (const parte of [apuesta, jugadas]) {
          if (juegoGanado !== null) break;
          piedras = piedras.map((p, b) => p + parte[b]!);
          const llega = piedras.findIndex((p) => p >= puntos);
          if (llega !== -1) {
            juegoGanado = llega;
            piedras = piedras.map((p, b) => (b === llega ? puntos : Math.min(p, puntos)));
          }
        }
      }
      lances.push({ lance: r.lance, estado: r.estado, ganador, apuesta, jugadas });
    }
  }

  const juegos = juegoGanado === null ? e.juegos : sumar(e.juegos, juegoGanado, 1);
  const resultadosManos = [
    ...e.resultadosManos,
    {
      manos: e.manos,
      mano,
      ordago,
      lances,
      piedrasTras: piedras,
      juegoGanado,
      juegosTras: juegos,
    },
  ];
  const final: EstadoMus = {
    ...e,
    juegos,
    piedras: juegoGanado === null ? piedras : ceros,
    resultadosManos,
  };
  if (partidaTerminada(final)) return { ...final, envite: null };
  return {
    ...nuevaMano(
      e.config,
      e.azar,
      siguiente(e, e.repartidor),
      final.piedras,
      juegos,
      resultadosManos,
    ),
    ultimaAccion: e.ultimaAccion,
  };
}

// ── Acciones ─────────────────────────────────────────────────────────────────

/** Subconjuntos no vacíos de la mano, en un orden fijo. */
function descartesPosibles(mano: readonly IdCarta[]): IdCarta[][] {
  const resultado: IdCarta[][] = [];
  for (let mascara = 1; mascara < 1 << mano.length; mascara++) {
    resultado.push(mano.filter((_, i) => mascara & (1 << i)));
  }
  return resultado;
}

function accionesDeLance(e: EstadoMus): AccionMus[] {
  if (e.envite === null) {
    return [
      { tipo: 'paso' },
      { tipo: 'envidar', piedras: 2 },
      { tipo: 'envidar', piedras: 5 },
      { tipo: 'ordago' },
    ];
  }
  if (e.envite.ordago) return [{ tipo: 'quiero' }, { tipo: 'noQuiero' }];
  return [
    { tipo: 'quiero' },
    { tipo: 'noQuiero' },
    { tipo: 'subir', piedras: 2 },
    { tipo: 'subir', piedras: 5 },
    { tipo: 'ordago' },
  ];
}

function descartar(e: EstadoMus, asiento: Asiento, cartas: readonly IdCarta[]): EstadoMus {
  let mazo = [...e.mazo];
  let descartes = [...e.descartes];
  let azar = e.azar;
  if (mazo.length < cartas.length) {
    // Se acabó el mazo: se barajan los descartes de las rondas anteriores.
    const barajado = barajar(descartes, azar);
    mazo = [...barajado.cartas, ...mazo];
    descartes = [];
    azar = barajado.azar;
  }
  const nuevas = mazo.splice(mazo.length - cartas.length, cartas.length);
  const manos = e.manos.map((m, a) =>
    a === asiento ? [...m.filter((c) => !cartas.includes(c)), ...nuevas] : m,
  );
  const descartados = e.descartados.map((d, a) => (a === asiento ? cartas.length : d));
  const despues: EstadoMus = {
    ...e,
    azar,
    manos,
    mazo,
    descartes: [...descartes, ...cartas],
    descartados,
  };
  const sigue = siguiente(e, asiento);
  if (sigue !== manoDe(e)) return { ...despues, turno: sigue };
  // Descartaron todos: se vuelve a preguntar el mus.
  return {
    ...despues,
    fase: 'mus',
    musPedido: new Array<boolean>(n(e)).fill(false),
    turno: manoDe(e),
  };
}

/**
 * Sin parejas, cuando ya han contestado todos al envite: si alguien lo quiso, se acepta (y un
 * órdago se resuelve en el acto); si no, cobra el que envidó.
 */
function cerrarEnviteSinParejas(e: EstadoMus, envite: EnviteMus): EstadoMus {
  if ((envite.quisieron ?? []).length > 0) {
    if (envite.ordago) return contar(cerrarLanceSinSeguir(e), e.lance!);
    return cerrarLance(e, { estado: 'querido', piedras: envite.total, pareja: null });
  }
  return cerrarLance(e, {
    estado: 'noQuerido',
    piedras: Math.max(1, envite.previo),
    pareja: envite.pareja,
  });
}

function hablarEnLance(e: EstadoMus, asiento: Asiento, accion: AccionMus): EstadoMus {
  const envite = e.envite;
  const parejas = porParejasMus(e.config);
  switch (accion.tipo) {
    case 'paso': {
      const hablados = [...e.hablados, asiento];
      const quedan = enLance(e).filter((a) => !hablados.includes(a));
      if (quedan.length === 0) return cerrarLance(e, { estado: 'paso', piedras: 0, pareja: null });
      return { ...e, hablados, turno: quedan[0]! };
    }
    case 'envidar':
    case 'subir':
    case 'ordago': {
      const responde = quienesResponden(e, asiento);
      const total =
        accion.tipo === 'ordago' ? (envite?.total ?? 0) : (envite?.total ?? 0) + accion.piedras;
      return {
        ...e,
        envite: {
          pareja: bando(e, asiento),
          total,
          previo: envite?.total ?? 0,
          ordago: accion.tipo === 'ordago',
          responde,
          ...(!parejas && { quisieron: [] }),
        },
        turno: responde[0]!,
      };
    }
    case 'quiero': {
      if (!parejas) {
        const conQuiero: EnviteMus = {
          ...envite!,
          responde: envite!.responde.slice(1),
          quisieron: [...(envite!.quisieron ?? []), asiento],
        };
        if (conQuiero.responde.length > 0) {
          return { ...e, envite: conQuiero, turno: conQuiero.responde[0]! };
        }
        return cerrarEnviteSinParejas({ ...e, envite: conQuiero }, conQuiero);
      }
      if (envite!.ordago) return contar(cerrarLanceSinSeguir(e), e.lance!);
      return cerrarLance(e, { estado: 'querido', piedras: envite!.total, pareja: null });
    }
    case 'noQuiero': {
      const responde = envite!.responde.slice(1);
      if (!parejas) {
        const retirados = [...(e.retirados ?? []), asiento];
        const sigue: EstadoMus = { ...e, retirados, envite: { ...envite!, responde } };
        if (responde.length > 0) return { ...sigue, turno: responde[0]! };
        return cerrarEnviteSinParejas(sigue, sigue.envite!);
      }
      if (responde.length > 0)
        return { ...e, envite: { ...envite!, responde }, turno: responde[0]! };
      return cerrarLance(e, {
        estado: 'noQuerido',
        piedras: Math.max(1, envite!.previo),
        pareja: envite!.pareja,
      });
    }
    default:
      return e;
  }
}

/** Quita el envite del órdago antes de contar la mano. */
const cerrarLanceSinSeguir = (e: EstadoMus): EstadoMus => ({ ...e, envite: null, hablados: [] });

// ── Juego ────────────────────────────────────────────────────────────────────

export const mus: Juego<ConfigMus, EstadoMus, AccionMus, VistaMus> = {
  id: 'mus',

  crear(config, semilla) {
    if (config.reyes !== 8 && config.reyes !== 4) return error('Opción de reyes inválida');
    if (config.puntos !== 30 && config.puntos !== 40) {
      return error('Los juegos son a 30 o a 40 piedras');
    }
    if (![1, 3, 5].includes(config.juegos)) {
      return error('La partida es a 1 juego o al mejor de 3 o de 5');
    }
    const jugadores = jugadoresMus(config);
    if (![2, 3, 4].includes(jugadores)) {
      return error('El Mus es de 4 en parejas, o de 2 o 3 cada uno por su cuenta');
    }
    const limpia: ConfigMus = {
      reyes: config.reyes,
      puntos: config.puntos,
      juegos: config.juegos,
      ...(jugadores !== 4 && { jugadores: jugadores as 2 | 3 }),
    };
    const ceros = new Array<number>(bandosMus(limpia)).fill(0);
    // Empieza repartiendo el último asiento, así es mano el asiento 0.
    return ok(nuevaMano(limpia, crearAzar(semilla), jugadores - 1, ceros, ceros, []));
  },

  asientos: (e) => n(e),

  accionesLegales(e, asiento) {
    if (partidaTerminada(e) || asiento !== e.turno) return [];
    switch (e.fase) {
      case 'mus':
        return [{ tipo: 'mus' }, { tipo: 'cortar' }];
      case 'descarte':
        return descartesPosibles(e.manos[asiento]!).map((cartas) => ({
          tipo: 'descartar',
          cartas,
        }));
      case 'lance':
        return accionesDeLance(e);
    }
  },

  transicion(e, asiento, accion) {
    const conAccion: EstadoMus = { ...e, ultimaAccion: { asiento, accion } };
    switch (accion.tipo) {
      case 'mus': {
        const musPedido = e.musPedido.map((m, a) => (a === asiento ? true : m));
        if (musPedido.every(Boolean)) {
          return {
            ...conAccion,
            musPedido,
            fase: 'descarte',
            descartados: new Array<number | null>(n(e)).fill(null),
            turno: manoDe(e),
          };
        }
        return { ...conAccion, musPedido, turno: siguiente(e, asiento) };
      }
      case 'cortar':
        return empezarLance(conAccion, 'grande');
      case 'descartar':
        return descartar(conAccion, asiento, accion.cartas);
      default:
        return hablarEnLance(conAccion, asiento, accion);
    }
  },

  vistaDe(e, asiento) {
    const ultima = e.ultimaAccion;
    return {
      config: e.config,
      asiento,
      miMano: asiento === null ? null : [...e.manos[asiento]!],
      cartasEnMano: e.manos.map((m) => m.length),
      repartidor: e.repartidor,
      mano: manoDe(e),
      fase: e.fase,
      turno: partidaTerminada(e) ? null : e.turno,
      musPedido: [...e.musPedido],
      descartados: [...e.descartados],
      lance: e.lance,
      hablados: [...e.hablados],
      envite: e.envite,
      retirados: [...(e.retirados ?? [])],
      lances: [...e.lances],
      declaraciones: e.declaraciones,
      cartasDescartadas: e.descartes.length,
      piedras: e.piedras,
      juegos: e.juegos,
      resultadosManos: [...e.resultadosManos],
      ultimaAccion:
        ultima === null
          ? null
          : {
              asiento: ultima.asiento,
              accion:
                ultima.accion.tipo === 'descartar'
                  ? { tipo: 'descartar', cantidad: ultima.accion.cartas.length }
                  : ultima.accion,
            },
    };
  },

  resultado(e): Fin | null {
    if (!partidaTerminada(e)) return null;
    const maximo = Math.max(...e.juegos);
    const ganador = e.juegos.findIndex((j) => j === maximo);
    const asientos = Array.from({ length: n(e) }, (_, a) => a);
    return {
      ganadores: asientos.filter((a) => bando(e, a) === ganador),
      empate: false,
      puntos: asientos.map((a) => e.juegos[bando(e, a)]!),
    };
  },
  finAnticipado: (e) =>
    anticipado(
      mus.resultado(e),
      ((r) => r && r.juegosTras.map((j, b) => j * 1000 + r.piedrasTras[b]!))(
        e.resultadosManos.at(-1),
      ),
      'mas',
      mus.asientos(e),
    ),
};
