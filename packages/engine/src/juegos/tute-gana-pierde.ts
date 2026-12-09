import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import { crearBaraja, type IdCarta, type PaloEspanol } from '../baraja/cartas';
import {
  cartaGanadora,
  cartasObligadas,
  paloDe,
  puntosDe,
  siguiente,
  valorDe,
  type CartaJugada,
} from '../motor/bazas';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';

// ── Tipos ────────────────────────────────────────────────────────────────────

export const LIMITES_TUTE_GANA_PIERDE = [3, 6] as const;

/** Las reglas de Núñez Elvira (gana-pierde) o las de Huéscar (Tute cabrón). */
export type ReglasGanaPierde = 'ganaPierde' | 'cabron';

export interface ConfigTuteGanaPierde {
  /** La partida acaba cuando alguien llega a estas penalizaciones. */
  readonly limite: (typeof LIMITES_TUTE_GANA_PIERDE)[number];
  /** Opcional: sin ellas, las de Núñez. */
  readonly reglas?: ReglasGanaPierde;
  /** 3, o 4 con las reglas del cabrón. Opcional: sin él, 3. */
  readonly jugadores?: 3 | 4;
}

export const CONFIG_TUTE_GANA_PIERDE_POR_DEFECTO: ConfigTuteGanaPierde = {
  limite: 6,
  reglas: 'ganaPierde',
  jugadores: 3,
};

export const jugadoresGanaPierde = (config: Pick<ConfigTuteGanaPierde, 'jugadores'>): 3 | 4 =>
  config.jugadores ?? 3;
const esCabron = (config: Pick<ConfigTuteGanaPierde, 'reglas'>) => config.reglas === 'cabron';
/** Salvaguarda del desempate del cabrón: manos como mucho. */
export const MANOS_MAXIMAS_CABRON = 40;
/** En el cabrón, quien pasa de estos tantos pierde la mano. */
export const TOPE_CABRON = 100;
const REY = 12;
const CABALLO = 11;
export const DIEZ_DE_ULTIMAS_GANA_PIERDE = 10;

export interface CanteGanaPierde {
  readonly asiento: Asiento;
  readonly palo: PaloEspanol;
  readonly puntos: 20 | 40;
}

/** Una baza terminada, con el triunfo que regía al jugarla y el cante que provocó. */
export interface BazaGanaPierde {
  readonly cartas: readonly CartaJugada[];
  readonly ganador: Asiento;
  readonly triunfo: PaloEspanol | null;
  readonly cante: CanteGanaPierde | null;
  /** Con 4, si caen dos parejas en la baza, el segundo cante (de 20). */
  readonly otroCante?: CanteGanaPierde;
}

/** Por qué se lleva un jugador la penalización en el cabrón. */
export type MotivoCabron = 'sinBazas' | 'masDeCien' | 'enMedio';

export interface ResultadoManoTuteGanaPierde {
  readonly repartidor: Asiento;
  /** Tantos de cada jugador: cartas, cantes y últimas. */
  readonly tantos: readonly number[];
  /** Tantos de los cantes de cada jugador. */
  readonly cantados: readonly number[];
  /** Quien ganó la última baza y sumó las 10 de últimas. */
  readonly ultimas: Asiento;
  readonly triunfo: PaloEspanol | null;
  /** Quienes se llevan la penalización (ninguno si empatan los tres). */
  readonly penalizados: readonly Asiento[];
  readonly penalizacionesTras: readonly number[];
  /** Bazas de cada jugador (las guardan las manos jugadas desde el cabrón). */
  readonly bazas?: readonly number[];
  /** Con las reglas del cabrón, el motivo de la penalización (igual para todos los penalizados). */
  readonly motivo?: MotivoCabron;
}

export interface EstadoTuteGanaPierde {
  readonly config: ConfigTuteGanaPierde;
  readonly azar: EstadoAzar;
  readonly repartidor: Asiento;
  readonly manos: readonly (readonly IdCarta[])[];
  readonly turno: Asiento;
  readonly mesa: readonly CartaJugada[];
  /** `null` mientras no se han cantado las cuarenta. */
  readonly triunfo: PaloEspanol | null;
  readonly cantes: readonly CanteGanaPierde[];
  readonly bazasJugadas: readonly BazaGanaPierde[];
  readonly ultimaBaza: BazaGanaPierde | null;
  readonly bazas: readonly number[];
  /** Tantos de cada jugador en la mano en curso, con los cantes. */
  readonly tantos: readonly number[];
  readonly penalizaciones: readonly number[];
  readonly resultadosManos: readonly ResultadoManoTuteGanaPierde[];
}

export type AccionTuteGanaPierde = { readonly tipo: 'jugar'; readonly carta: IdCarta };

export interface VistaTuteGanaPierde {
  readonly config: ConfigTuteGanaPierde & {
    readonly jugadores: 3 | 4;
    readonly reglas: ReglasGanaPierde;
  };
  readonly asiento: Asiento | null;
  readonly miMano: readonly IdCarta[] | null;
  readonly cartasEnMano: readonly number[];
  readonly mazo: 0;
  readonly muestra: null;
  readonly repartidor: Asiento;
  readonly turno: Asiento | null;
  readonly mesa: readonly CartaJugada[];
  readonly triunfo: PaloEspanol | null;
  readonly cantes: readonly CanteGanaPierde[];
  readonly bazasJugadas: readonly BazaGanaPierde[];
  readonly ultimaBaza: BazaGanaPierde | null;
  readonly bazas: readonly number[];
  readonly tantos: readonly number[];
  /** El número de la mano, desde 1. */
  readonly manoNumero: number;
  readonly penalizaciones: readonly number[];
  readonly resultadosManos: readonly ResultadoManoTuteGanaPierde[];
}

// ── Reglas ───────────────────────────────────────────────────────────────────

/** Con 3, la baraja de 40 sin los doses (36 cartas); con 4, la de 40. */
export const barajaTuteGanaPierde = (jugadores: 3 | 4 = 3): IdCarta[] =>
  jugadores === 4
    ? crearBaraja('espanola40')
    : crearBaraja('espanola40').filter((c) => valorDe(c) !== 2);

/**
 * Quienes pierden la mano en el Tute cabrón, y por qué: los que no han hecho ninguna baza; si no
 * hay, los que pasan de 100; si no, los que no tienen ni el máximo ni el mínimo; y si nadie queda
 * en medio, los empatados con otro.
 */
export function perdedoresCabron(
  tantos: readonly number[],
  bazas: readonly number[],
): { readonly perdedores: Asiento[]; readonly motivo: MotivoCabron } {
  const sinBazas = bazas.flatMap((b, a) => (b === 0 ? [a] : []));
  if (sinBazas.length > 0) return { perdedores: sinBazas, motivo: 'sinBazas' };
  const pasados = tantos.flatMap((t, a) => (t > TOPE_CABRON ? [a] : []));
  if (pasados.length > 0) return { perdedores: pasados, motivo: 'masDeCien' };
  const maximo = Math.max(...tantos);
  const minimo = Math.min(...tantos);
  const enMedio = tantos.flatMap((t, a) => (t > minimo && t < maximo ? [a] : []));
  if (enMedio.length > 0) return { perdedores: enMedio, motivo: 'enMedio' };
  const empatados = tantos.flatMap((t, a) =>
    tantos.some((o, b) => b !== a && o === t) ? [a] : [],
  );
  return { perdedores: empatados, motivo: 'enMedio' };
}

/**
 * Quienes se llevan la penalización: el del medio; con empates, los que no tienen el mínimo
 * (con 15, 15 y 100, el de 100; con 10, 60 y 60, los dos de 60); si empatan los tres, nadie.
 */
export function penalizadosGanaPierde(tantos: readonly number[]): Asiento[] {
  const minimo = Math.min(...tantos);
  const maximo = Math.max(...tantos);
  const distintos = new Set(tantos).size;
  if (distintos === tantos.length) {
    return tantos.flatMap((t, a) => (t !== minimo && t !== maximo ? [a] : []));
  }
  return tantos.flatMap((t, a) => (t !== minimo ? [a] : []));
}

/**
 * Los palos con el Rey y el Caballo juntos en la baza, por el orden en que cayó el segundo naipe
 * de cada pareja (con 4 jugadores puede haber dos).
 */
export function parejasEnBaza(cartas: readonly CartaJugada[]): PaloEspanol[] {
  const ids = cartas.map((j) => j.carta);
  return ids.flatMap((c, i) => {
    if (valorDe(c) !== REY && valorDe(c) !== CABALLO) return [];
    const otra = `${paloDe(c)}-${valorDe(c) === REY ? CABALLO : REY}` as IdCarta;
    const j = ids.indexOf(otra);
    // La pareja se cuenta en su segundo naipe.
    return j >= 0 && j < i ? [paloDe(c)] : [];
  });
}

/** El palo de la primera pareja de Rey y Caballo que ha caído en la baza, si la hay. */
export function parejaEnBaza(cartas: readonly CartaJugada[]): PaloEspanol | null {
  return parejasEnBaza(cartas)[0] ?? null;
}

/**
 * Cartas que se pueden jugar: asistir y montar; sin el palo, fallar y montar el fallo, salvo que
 * no se pueda superar (entonces, cualquiera). Sin triunfo, sin el palo, cualquiera.
 */
export const cartasLegalesGanaPierde = (
  mano: readonly IdCarta[],
  mesa: readonly CartaJugada[],
  triunfo: PaloEspanol | null,
  asiento: Asiento,
) =>
  cartasObligadas(mano, mesa, triunfo, {
    asiento,
    montarSobreCompanero: true,
    sobrefalloLibre: true,
  });

function terminada(
  e: Pick<EstadoTuteGanaPierde, 'penalizaciones' | 'config' | 'resultadosManos'>,
): boolean {
  if (!e.penalizaciones.some((p) => p >= e.config.limite)) return false;
  if (!esCabron(e.config) || e.resultadosManos.length >= MANOS_MAXIMAS_CABRON) return true;
  // En el cabrón, con empate en lo más bajo se juega otra mano.
  const minimo = Math.min(...e.penalizaciones);
  return e.penalizaciones.filter((p) => p === minimo).length === 1;
}

function nuevaMano(
  base: Pick<EstadoTuteGanaPierde, 'config' | 'penalizaciones' | 'resultadosManos'>,
  repartidor: Asiento,
  azar: EstadoAzar,
): EstadoTuteGanaPierde {
  const n = jugadoresGanaPierde(base.config);
  const { cartas, azar: sig } = barajar(barajaTuteGanaPierde(n), azar);
  const sale = siguiente(repartidor, n);
  // Con 3, de tres en tres desde el que sale; con 4 (40 cartas), de dos en dos.
  const tanda = n === 3 ? 3 : 2;
  const manos = Array.from({ length: n }, () => [] as IdCarta[]);
  for (let i = 0; i < cartas.length; i++) {
    manos[(sale + Math.floor(i / tanda)) % n]!.push(cartas[i]!);
  }
  return {
    ...base,
    azar: sig,
    repartidor,
    manos,
    turno: sale,
    mesa: [],
    triunfo: null,
    cantes: [],
    bazasJugadas: [],
    // La última baza de la mano anterior no se enseña: sus cartas vuelven a estar ocultas.
    ultimaBaza: null,
    bazas: new Array<number>(n).fill(0),
    tantos: new Array<number>(n).fill(0),
  };
}

function cerrarMano(e: EstadoTuteGanaPierde, ultimas: Asiento): EstadoTuteGanaPierde {
  const tantos = e.tantos.map((t, a) => (a === ultimas ? t + DIEZ_DE_ULTIMAS_GANA_PIERDE : t));
  const cabron = esCabron(e.config) ? perdedoresCabron(tantos, e.bazas) : null;
  const penalizados = cabron ? cabron.perdedores : penalizadosGanaPierde(tantos);
  const penalizaciones = e.penalizaciones.map((p, a) => (penalizados.includes(a) ? p + 1 : p));
  const cantados = e.tantos.map((_, a) =>
    e.cantes.filter((c) => c.asiento === a).reduce((s, c) => s + c.puntos, 0),
  );
  const cerrado: EstadoTuteGanaPierde = {
    ...e,
    tantos,
    penalizaciones,
    resultadosManos: [
      ...e.resultadosManos,
      {
        repartidor: e.repartidor,
        tantos,
        cantados,
        ultimas,
        triunfo: e.triunfo,
        penalizados,
        penalizacionesTras: penalizaciones,
        ...(cabron && { bazas: [...e.bazas], motivo: cabron.motivo }),
      },
    ],
  };
  if (terminada(cerrado)) return cerrado;
  return nuevaMano(cerrado, siguiente(e.repartidor, jugadoresGanaPierde(e.config)), e.azar);
}

function resolverBaza(e: EstadoTuteGanaPierde): EstadoTuteGanaPierde {
  const ganador = cartaGanadora(e.mesa, e.triunfo).asiento;
  // El Rey y el Caballo de un palo en la misma baza obligan a cantar a quien la gana.
  const [pareja, otraPareja] = parejasEnBaza(e.mesa);
  const cante: CanteGanaPierde | null =
    pareja === undefined
      ? null
      : { asiento: ganador, palo: pareja, puntos: e.triunfo === null ? 40 : 20 };
  const otroCante: CanteGanaPierde | null =
    otraPareja === undefined ? null : { asiento: ganador, palo: otraPareja, puntos: 20 };
  const valor =
    e.mesa.reduce((s, j) => s + puntosDe(j.carta), 0) +
    (cante?.puntos ?? 0) +
    (otroCante?.puntos ?? 0);
  const baza: BazaGanaPierde = {
    cartas: e.mesa,
    ganador,
    triunfo: e.triunfo,
    cante,
    ...(otroCante && { otroCante }),
  };
  const resuelto: EstadoTuteGanaPierde = {
    ...e,
    mesa: [],
    turno: ganador,
    triunfo: e.triunfo ?? (cante ? cante.palo : null),
    cantes: [...e.cantes, ...(cante ? [cante] : []), ...(otroCante ? [otroCante] : [])],
    bazasJugadas: [...e.bazasJugadas, baza],
    ultimaBaza: baza,
    bazas: e.bazas.map((b, a) => (a === ganador ? b + 1 : b)),
    tantos: e.tantos.map((t, a) => (a === ganador ? t + valor : t)),
  };
  return resuelto.manos.every((m) => m.length === 0) ? cerrarMano(resuelto, ganador) : resuelto;
}

// ── Juego ────────────────────────────────────────────────────────────────────

export const tuteGanaPierde: Juego<
  ConfigTuteGanaPierde,
  EstadoTuteGanaPierde,
  AccionTuteGanaPierde,
  VistaTuteGanaPierde
> = {
  id: 'tute-gana-pierde',

  crear(config, semilla) {
    if (!(LIMITES_TUTE_GANA_PIERDE as readonly number[]).includes(config.limite)) {
      return error('El límite debe ser 3 o 6 penalizaciones');
    }
    const reglas = config.reglas ?? 'ganaPierde';
    if (reglas !== 'ganaPierde' && reglas !== 'cabron') return error('Reglas inválidas');
    const jugadores = config.jugadores ?? 3;
    if (jugadores !== 3 && jugadores !== 4) return error('Se juega con 3 o 4 jugadores');
    if (jugadores === 4 && reglas !== 'cabron') {
      return error('Con 4 jugadores solo se juega con las reglas del Tute cabrón');
    }
    // Empieza repartiendo el último asiento, así sale el asiento 0.
    return ok(
      nuevaMano(
        {
          config: { limite: config.limite, reglas, jugadores },
          penalizaciones: new Array<number>(jugadores).fill(0),
          resultadosManos: [],
        },
        jugadores - 1,
        crearAzar(semilla),
      ),
    );
  },

  asientos: (e) => jugadoresGanaPierde(e.config),

  accionesLegales(e, asiento) {
    if (terminada(e) || asiento !== e.turno) return [];
    return cartasLegalesGanaPierde(e.manos[asiento]!, e.mesa, e.triunfo, asiento).map((carta) => ({
      tipo: 'jugar' as const,
      carta,
    }));
  },

  transicion(e, asiento, accion) {
    const manos = e.manos.map((m, a) => (a === asiento ? m.filter((c) => c !== accion.carta) : m));
    const mesa = [...e.mesa, { asiento, carta: accion.carta }];
    const jugado: EstadoTuteGanaPierde = { ...e, manos, mesa };
    const n = jugadoresGanaPierde(e.config);
    return mesa.length < n ? { ...jugado, turno: siguiente(asiento, n) } : resolverBaza(jugado);
  },

  vistaDe(e, asiento) {
    return {
      config: {
        ...e.config,
        jugadores: jugadoresGanaPierde(e.config),
        reglas: e.config.reglas ?? 'ganaPierde',
      },
      asiento,
      miMano: asiento === null ? null : [...e.manos[asiento]!],
      cartasEnMano: e.manos.map((m) => m.length),
      mazo: 0,
      muestra: null,
      repartidor: e.repartidor,
      turno: terminada(e) ? null : e.turno,
      mesa: [...e.mesa],
      triunfo: e.triunfo,
      cantes: [...e.cantes],
      bazasJugadas: [...e.bazasJugadas],
      ultimaBaza: e.ultimaBaza,
      bazas: [...e.bazas],
      tantos: [...e.tantos],
      manoNumero: e.resultadosManos.length + (terminada(e) ? 0 : 1),
      penalizaciones: [...e.penalizaciones],
      resultadosManos: [...e.resultadosManos],
    };
  },

  resultado(e): Fin | null {
    if (!terminada(e)) return null;
    const minimo = Math.min(...e.penalizaciones);
    const ganadores = e.penalizaciones.flatMap((p, a) => (p === minimo ? [a] : []));
    return { ganadores, empate: false, puntos: e.penalizaciones.map((p) => 0 - p) };
  },
  finAnticipado: (e) =>
    anticipado(
      tuteGanaPierde.resultado(e),
      e.resultadosManos.at(-1)?.penalizacionesTras,
      'menos',
      tuteGanaPierde.asientos(e),
    ),
};
