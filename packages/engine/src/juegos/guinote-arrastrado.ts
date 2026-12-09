import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import {
  cartasFuera,
  crearBaraja,
  PALOS_ESPANOLES,
  type IdCarta,
  type PaloEspanol,
} from '../baraja/cartas';
import { repartir } from '../baraja/repartir';
import {
  cartaDeCambio,
  cartaGanadora,
  cartasObligadas,
  paloDe,
  puntosDe,
  siguiente,
  VALORES_GUINOTE,
  type CartaJugada,
} from '../motor/bazas';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';
import type { CanteGuinote, ConfigGuinote } from './guinote';

/**
 * Guiñote arrastrado (Fournier): de 3 a 5 jugadores, cada uno por su cuenta, con las reglas del
 * Tute arrastrado, los valores del Guiñote y los cantes con el Rey y la Sota.
 */

// ── Tipos ────────────────────────────────────────────────────────────────────

export interface ResultadoManoGuinoteArrastrado {
  /** Tantos de las cartas de las bazas de cada uno, sin los 10 de últimas. */
  readonly bazas: readonly number[];
  readonly cantes: readonly number[];
  /** Quien ganó la última baza (y sus 10), o `null` si la mano la cerró un tute. */
  readonly ultimas: Asiento | null;
  /** Tantos de la mano de cada uno: bazas, cantes y últimas. */
  readonly puntos: readonly number[];
  /** Tantos acumulados de la partida tras esta mano. */
  readonly totalesTras: readonly number[];
  /** Quien cantó el tute, que cierra la mano y gana la partida. */
  readonly tute?: Asiento;
}

export interface EstadoGuinoteArrastrado {
  readonly config: ConfigGuinote;
  readonly azar: EstadoAzar;
  readonly repartidor: Asiento;
  /** Con 3, la carta que sobra boca arriba: marca el triunfo y no se juega. */
  readonly pinte?: IdCarta;
  /** Con 4 y 5, la carta del que reparte que marcó el triunfo, mientras siga en su mano. */
  readonly cartaTriunfo: IdCarta | null;
  readonly triunfo: PaloEspanol;
  readonly manos: readonly (readonly IdCarta[])[];
  readonly mesa: readonly CartaJugada[];
  readonly turno: Asiento;
  /** Tantos de las cartas de las bazas ganadas por cada uno en la mano en curso. */
  readonly puntos: readonly number[];
  readonly bazas: readonly number[];
  /** Las bazas terminadas de la mano, a la vista de todos cuando se jugaron. */
  readonly bazasJugadas: readonly (readonly CartaJugada[])[];
  readonly ultimaBaza: {
    readonly cartas: readonly CartaJugada[];
    readonly ganador: Asiento;
  } | null;
  readonly cantes: readonly CanteGuinote[];
  /** Quien ganó la última baza y aún puede cantar (un cante por baza ganada). */
  readonly puedeCantar: Asiento | null;
  readonly resultadosManos: readonly ResultadoManoGuinoteArrastrado[];
  /** Tantos acumulados de cada uno en las manos ya terminadas. */
  readonly totales: readonly number[];
}

export type AccionGuinoteArrastrado =
  | { readonly tipo: 'jugar'; readonly carta: IdCarta }
  | { readonly tipo: 'cambiarSiete' }
  | { readonly tipo: 'cantar'; readonly palo: PaloEspanol }
  | { readonly tipo: 'cantarTute' };

export interface VistaGuinoteArrastrado {
  readonly config: ConfigGuinote;
  readonly asiento: Asiento | null;
  /** Mano propia; `null` para un espectador. */
  readonly miMano: readonly IdCarta[] | null;
  readonly cartasEnMano: readonly number[];
  readonly pinte?: IdCarta;
  readonly cartaTriunfo: IdCarta | null;
  readonly triunfo: PaloEspanol;
  readonly mesa: readonly CartaJugada[];
  readonly turno: Asiento | null;
  readonly repartidor: Asiento;
  readonly bazas: readonly number[];
  readonly puntos: readonly number[];
  readonly bazasJugadas: readonly (readonly CartaJugada[])[];
  /** Cartas ya jugadas en bazas de la mano. */
  readonly jugadas: readonly IdCarta[];
  readonly ultimaBaza: EstadoGuinoteArrastrado['ultimaBaza'];
  readonly cantes: readonly CanteGuinote[];
  readonly puedeCantar: Asiento | null;
  readonly resultadosManos: readonly ResultadoManoGuinoteArrastrado[];
  readonly totales: readonly number[];
}

// ── Reglas ───────────────────────────────────────────────────────────────────

const REY = 12;
const SOTA = 10;
const DIEZ_DE_ULTIMAS = 10;
export const CARTAS_ARRASTRADO: Readonly<Record<3 | 4 | 5, number>> = { 3: 13, 4: 10, 5: 8 };
/** Salvaguarda contra los empates repetidos en lo más alto. */
export const MANOS_MAXIMAS_ARRASTRADO = 30;

const n = (e: { readonly config: ConfigGuinote }) => e.config.jugadores as 3 | 4 | 5;

function partidaTerminada(e: EstadoGuinoteArrastrado): boolean {
  const ultima = e.resultadosManos.at(-1);
  if (ultima === undefined) return false;
  if (ultima.tute !== undefined) return true;
  if (e.resultadosManos.length >= MANOS_MAXIMAS_ARRASTRADO) return true;
  const maximo = Math.max(...e.totales);
  return maximo >= e.config.meta && e.totales.filter((t) => t === maximo).length === 1;
}

function cartasJugables(e: EstadoGuinoteArrastrado, asiento: Asiento): readonly IdCarta[] {
  return cartasObligadas(e.manos[asiento]!, e.mesa, e.triunfo, {
    asiento,
    // Sin parejas no hay compañero: siempre hay que montar.
    montarSobreCompanero: true,
    valores: VALORES_GUINOTE,
    sobrefalloLibre: e.config.sobrefalloLibre === true,
  });
}

/** Con 3, el pinte se cambia durante la primera baza, antes de echar carta. */
function puedeCambiarPinte(e: EstadoGuinoteArrastrado, asiento: Asiento): boolean {
  if (e.pinte === undefined || e.bazas.some((b) => b > 0)) return false;
  if (e.mesa.some((j) => j.asiento === asiento)) return false;
  return e.manos[asiento]!.includes(cartaDeCambio(e.pinte, VALORES_GUINOTE));
}

/** Palos en los que el asiento puede cantar: tiene Rey y Sota y aún no se cantaron. */
export function palosCantablesArrastrado(
  e: Pick<EstadoGuinoteArrastrado, 'manos' | 'cantes'>,
  asiento: Asiento,
): PaloEspanol[] {
  const mano = e.manos[asiento]!;
  return PALOS_ESPANOLES.filter(
    (palo) =>
      mano.includes(`${palo}-${REY}`) &&
      mano.includes(`${palo}-${SOTA}`) &&
      !e.cantes.some((c) => c.palo === palo),
  );
}

/** Tiene los 4 Reyes o las 4 Sotas. */
export function tieneTuteGuinote(mano: readonly IdCarta[]): boolean {
  return [REY, SOTA].some((valor) =>
    PALOS_ESPANOLES.every((palo) => mano.includes(`${palo}-${valor}`)),
  );
}

/** Reparte una mano nueva: sin mazo, y sale el siguiente al que reparte. */
function nuevaMano(
  config: ConfigGuinote,
  azar: EstadoAzar,
  repartidor: Asiento,
  resultadosManos: readonly ResultadoManoGuinoteArrastrado[],
  totales: readonly number[],
): EstadoGuinoteArrastrado {
  const jugadores = config.jugadores as 3 | 4 | 5;
  const { cartas, azar: azarSiguiente } = barajar(crearBaraja('espanola40'), azar);
  const sale = siguiente(repartidor, jugadores);
  const reparto = repartir(cartas, new Array<number>(jugadores).fill(CARTAS_ARRASTRADO[jugadores]));
  if (!reparto.ok) throw new Error(reparto.error);
  // Las manos del reparto van del que sale al que reparte: la última es la del que reparte.
  const manos = Array.from(
    { length: jugadores },
    (_, asiento) => reparto.valor.manos[(asiento - sale + jugadores) % jugadores]!,
  );
  const pinte = jugadores === 3 ? reparto.valor.mazo[0]! : null;
  const cartaTriunfo = pinte === null ? manos[repartidor]!.at(-1)! : null;
  return {
    config,
    azar: azarSiguiente,
    repartidor,
    ...(pinte !== null && { pinte }),
    cartaTriunfo,
    triunfo: paloDe((pinte ?? cartaTriunfo)!),
    manos,
    mesa: [],
    turno: sale,
    puntos: new Array<number>(jugadores).fill(0),
    bazas: new Array<number>(jugadores).fill(0),
    bazasJugadas: [],
    ultimaBaza: null,
    cantes: [],
    puedeCantar: null,
    resultadosManos,
    totales,
  };
}

function cerrarMano(e: EstadoGuinoteArrastrado, cierre: { ultimas: Asiento } | { tute: Asiento }) {
  const jugadores = n(e);
  const cantes = new Array<number>(jugadores).fill(0);
  for (const c of e.cantes) cantes[c.asiento]! += c.puntos;
  const ultimas = 'ultimas' in cierre ? cierre.ultimas : null;
  const puntos = e.puntos.map((p, a) => p + cantes[a]! + (a === ultimas ? DIEZ_DE_ULTIMAS : 0));
  const totales = e.totales.map((t, a) => t + puntos[a]!);
  const resultado: ResultadoManoGuinoteArrastrado = {
    bazas: [...e.puntos],
    cantes,
    ultimas,
    puntos,
    totalesTras: totales,
    ...('tute' in cierre && { tute: cierre.tute }),
  };
  const resultadosManos = [...e.resultadosManos, resultado];
  const cerrado: EstadoGuinoteArrastrado = {
    ...e,
    resultadosManos,
    totales,
    puedeCantar: null,
  };
  if (partidaTerminada(cerrado)) return cerrado;
  return nuevaMano(e.config, e.azar, siguiente(e.repartidor, jugadores), resultadosManos, totales);
}

function resolverBaza(e: EstadoGuinoteArrastrado): EstadoGuinoteArrastrado {
  const ganador = cartaGanadora(e.mesa, e.triunfo, VALORES_GUINOTE).asiento;
  const valor = e.mesa.reduce((s, j) => s + puntosDe(j.carta, VALORES_GUINOTE), 0);
  const resuelto: EstadoGuinoteArrastrado = {
    ...e,
    mesa: [],
    turno: ganador,
    puntos: e.puntos.map((p, a) => (a === ganador ? p + valor : p)),
    bazas: e.bazas.map((b, a) => (a === ganador ? b + 1 : b)),
    bazasJugadas: [...e.bazasJugadas, e.mesa],
    ultimaBaza: { cartas: e.mesa, ganador },
    puedeCantar: ganador,
  };
  return e.manos.every((m) => m.length === 0)
    ? cerrarMano(resuelto, { ultimas: ganador })
    : resuelto;
}

/** Los ganadores de una partida terminada: el del tute o el único máximo de los acumulados. */
function ganadores(e: EstadoGuinoteArrastrado): Asiento[] {
  const tute = e.resultadosManos.at(-1)?.tute;
  if (tute !== undefined) return [tute];
  const maximo = Math.max(...e.totales);
  const arriba = e.totales.flatMap((t, a) => (t === maximo ? [a] : []));
  return arriba.length === 1 ? arriba : [];
}

// ── Juego ────────────────────────────────────────────────────────────────────

export const guinoteArrastrado: Juego<
  ConfigGuinote,
  EstadoGuinoteArrastrado,
  AccionGuinoteArrastrado,
  VistaGuinoteArrastrado
> = {
  id: 'guinote',

  crear(config, semilla) {
    if (![3, 4, 5].includes(config.jugadores)) {
      return error('El Guiñote arrastrado se juega con 3, 4 o 5 jugadores');
    }
    if (config.sobrefalloLibre !== undefined && typeof config.sobrefalloLibre !== 'boolean') {
      return error('Opción de contrafallo inválida');
    }
    if (!Number.isInteger(config.meta) || config.meta < 1) {
      return error('Los puntos de la partida deben ser un entero positivo');
    }
    const limpia: ConfigGuinote = {
      modalidad: 'arrastrado',
      jugadores: config.jugadores,
      cambioSiete: config.cambioSiete,
      montarSobreCompanero: config.montarSobreCompanero,
      meta: config.meta,
      sobrefalloLibre: config.sobrefalloLibre === true,
    };
    const jugadores = limpia.jugadores;
    // Empieza repartiendo el último asiento, así sale el asiento 0.
    return ok(
      nuevaMano(
        limpia,
        crearAzar(semilla),
        jugadores - 1,
        [],
        new Array<number>(jugadores).fill(0),
      ),
    );
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (partidaTerminada(e) || asiento !== e.turno) return [];
    const acciones: AccionGuinoteArrastrado[] = [];
    if (e.puedeCantar === asiento && e.mesa.length === 0) {
      if (tieneTuteGuinote(e.manos[asiento]!)) acciones.push({ tipo: 'cantarTute' });
      let palos = palosCantablesArrastrado(e, asiento);
      // Las cuarenta antes que las veinte.
      if (palos.includes(e.triunfo)) palos = [e.triunfo];
      for (const palo of palos) acciones.push({ tipo: 'cantar', palo });
    }
    if (puedeCambiarPinte(e, asiento)) acciones.push({ tipo: 'cambiarSiete' });
    for (const carta of cartasJugables(e, asiento)) acciones.push({ tipo: 'jugar', carta });
    return acciones;
  },

  transicion(e, asiento, accion) {
    switch (accion.tipo) {
      case 'cambiarSiete': {
        const cambio = cartaDeCambio(e.pinte!, VALORES_GUINOTE);
        const manos = e.manos.map((m, a) =>
          a === asiento ? [...m.filter((c) => c !== cambio), e.pinte!] : m,
        );
        return { ...e, manos, pinte: cambio };
      }
      case 'cantar': {
        const puntos = accion.palo === e.triunfo ? 40 : 20;
        return {
          ...e,
          cantes: [...e.cantes, { asiento, palo: accion.palo, puntos }],
          puedeCantar: null,
        };
      }
      case 'cantarTute':
        return cerrarMano(e, { tute: asiento });
      case 'jugar': {
        const manos = e.manos.map((m, a) =>
          a === asiento ? m.filter((c) => c !== accion.carta) : m,
        );
        const mesa = [...e.mesa, { asiento, carta: accion.carta }];
        const jugado: EstadoGuinoteArrastrado = {
          ...e,
          manos,
          mesa,
          puedeCantar: null,
          cartaTriunfo: accion.carta === e.cartaTriunfo ? null : e.cartaTriunfo,
        };
        return mesa.length < n(e)
          ? { ...jugado, turno: siguiente(asiento, n(e)) }
          : resolverBaza(jugado);
      }
    }
  },

  vistaDe(e, asiento) {
    return {
      config: e.config,
      asiento,
      miMano: asiento === null ? null : [...e.manos[asiento]!],
      cartasEnMano: e.manos.map((m) => m.length),
      ...(e.pinte !== undefined && { pinte: e.pinte }),
      cartaTriunfo: e.cartaTriunfo,
      triunfo: e.triunfo,
      mesa: [...e.mesa],
      turno: partidaTerminada(e) ? null : e.turno,
      repartidor: e.repartidor,
      bazas: [...e.bazas],
      puntos: [...e.puntos],
      bazasJugadas: [...e.bazasJugadas],
      jugadas: cartasFuera(
        crearBaraja('espanola40'),
        ...e.manos,
        e.pinte === undefined ? [] : [e.pinte],
        e.mesa.map((j) => j.carta),
      ),
      ultimaBaza: e.ultimaBaza,
      cantes: [...e.cantes],
      puedeCantar: e.puedeCantar,
      resultadosManos: [...e.resultadosManos],
      totales: [...e.totales],
    };
  },

  resultado(e): Fin | null {
    if (!partidaTerminada(e)) return null;
    const quienes = ganadores(e);
    return { ganadores: quienes, empate: quienes.length === 0, puntos: [...e.totales] };
  },
  finAnticipado: (e) =>
    anticipado(
      guinoteArrastrado.resultado(e),
      e.resultadosManos.at(-1)?.totalesTras,
      'mas',
      guinoteArrastrado.asientos(e),
    ),
};
