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
  bandoSegun,
  cartaDeCambio,
  cartaGanadora,
  cartasObligadas,
  paloDe,
  puntosDe,
  numBandos,
  robar,
  siguiente,
  unicoMaximo,
  type CartaJugada,
} from '../motor/bazas';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';

// ── Tipos ────────────────────────────────────────────────────────────────────

export interface ConfigTute {
  /**
   * 2 jugadores con robo; 3, cada uno por su cuenta, sin mazo y con el pinte; o 4 en parejas
   * (asientos 0 y 2 contra 1 y 3) sin mazo.
   */
  readonly jugadores: 2 | 3 | 4;
  /** Cambio del 7 (o el 2) de triunfo por la muestra; solo con 2 jugadores. */
  readonly cambioSiete: 'no' | 'libre' | 'trasGanarBaza';
  /** Con 4 jugadores, si hay que superar la baza cuando ya la gana el compañero. */
  readonly montarSobreCompanero: boolean;
  /** Sobrefallo libre: sin poder superar el fallo, se puede echar cualquier carta (opcional, por defecto no). */
  readonly sobrefalloLibre?: boolean;
  /** Partida a una mano o al mejor de N (N impar). */
  readonly manos: number;
  /**
   * Con 2 jugadores, el Tute clásico o el habanero (triunfo a triunfo con baceta, sin tute y con
   * capote). Opcional: sin ella, el clásico.
   */
  readonly modalidad?: ModalidadTute;
}

export type ModalidadTute = 'clasico' | 'habanero';

export const CONFIG_TUTE_POR_DEFECTO: ConfigTute = {
  jugadores: 2,
  cambioSiete: 'trasGanarBaza',
  montarSobreCompanero: false,
  manos: 1,
  modalidad: 'clasico',
};

export interface Cante {
  readonly asiento: Asiento;
  readonly palo: PaloEspanol;
  readonly puntos: 20 | 40;
}

export interface ResultadoManoTute {
  /** Puntos de cada bando (el asiento, o su pareja con 4): bazas, cantes y 10 de últimas. */
  readonly puntos: readonly number[];
  /** Bando ganador, o `null` si dos o más empataron arriba. */
  readonly ganador: number | null;
  /** La mano se cerró porque ese bando cantó el tute. */
  readonly tute: boolean;
  /** En el habanero, si la mano la decidió un capote: hecho por el ganador o fallido del rival. */
  readonly capote?: 'hecho' | 'fallido';
}

export interface EstadoTute {
  readonly config: ConfigTute;
  readonly azar: EstadoAzar;
  readonly repartidor: Asiento;
  /** Cartas boca abajo (solo con 2 jugadores); la siguiente que se roba es la última. */
  readonly mazo: readonly IdCarta[];
  /** Carta boca arriba al fondo del mazo (2 jugadores); `null` cuando ya se robó. */
  readonly muestra: IdCarta | null;
  /** Con 4 jugadores, la carta del repartidor que marcó el triunfo, mientras siga en su mano. */
  readonly cartaTriunfo: IdCarta | null;
  /** Con 3 jugadores, la carta que sobra boca arriba: marca el triunfo y no se juega. */
  readonly pinte?: IdCarta;
  readonly triunfo: PaloEspanol;
  readonly manos: readonly (readonly IdCarta[])[];
  readonly mesa: readonly CartaJugada[];
  readonly turno: Asiento;
  /** Puntos de las bazas ganadas por cada asiento en la mano en curso. */
  readonly puntos: readonly number[];
  readonly bazas: readonly number[];
  readonly ultimaBaza: {
    readonly cartas: readonly CartaJugada[];
    readonly ganador: Asiento;
  } | null;
  readonly cantes: readonly Cante[];
  /** Quien ganó la última baza y aún puede cantar (un cante por baza ganada). */
  readonly puedeCantar: Asiento | null;
  /** En el habanero, quien cantó capote en esta mano (solo cuando lo hay). */
  readonly capote?: Asiento;
  readonly resultadosManos: readonly ResultadoManoTute[];
}

export type AccionTute =
  | { readonly tipo: 'jugar'; readonly carta: IdCarta }
  | { readonly tipo: 'cambiarSiete' }
  | { readonly tipo: 'cantar'; readonly palo: PaloEspanol }
  | { readonly tipo: 'cantarTute' }
  | { readonly tipo: 'cantarCapote' };

export interface VistaTute {
  readonly config: ConfigTute;
  readonly asiento: Asiento | null;
  /** Mano propia; `null` para un espectador. */
  readonly miMano: readonly IdCarta[] | null;
  readonly cartasEnMano: readonly number[];
  /** Cartas boca abajo que quedan en el mazo (sin contar la muestra). */
  readonly mazo: number;
  readonly muestra: IdCarta | null;
  readonly cartaTriunfo: IdCarta | null;
  /** Con 3 jugadores, el pinte: a la vista de todos. */
  readonly pinte?: IdCarta;
  readonly triunfo: PaloEspanol;
  readonly mesa: readonly CartaJugada[];
  readonly turno: Asiento | null;
  readonly repartidor: Asiento;
  readonly bazas: readonly number[];
  /** Puntos de las bazas de cada asiento en la mano: los ha visto ganar todo el mundo. */
  readonly puntos: readonly number[];
  /** Cartas ya jugadas en bazas de la mano, a la vista de todos cuando se jugaron. */
  readonly jugadas: readonly IdCarta[];
  readonly ultimaBaza: EstadoTute['ultimaBaza'];
  readonly cantes: readonly Cante[];
  /** Quien ganó la última baza y aún puede cantar. */
  readonly puedeCantar: Asiento | null;
  /** En el habanero, quien cantó capote en esta mano (solo cuando lo hay). */
  readonly capote?: Asiento;
  readonly resultadosManos: readonly ResultadoManoTute[];
  readonly manosGanadas: readonly number[];
}

// ── Reglas ───────────────────────────────────────────────────────────────────

const REY = 12;
const CABALLO = 11;
const DIEZ_DE_ULTIMAS = 10;
const CARTAS_EN_MANO: Readonly<Record<2 | 3 | 4, number>> = { 2: 8, 3: 13, 4: 10 };

const mazoAgotado = (e: EstadoTute) => e.mazo.length === 0 && e.muestra === null;
const esHabanero = (e: Pick<EstadoTute, 'config'>) => e.config.modalidad === 'habanero';
/** Bazas del Tute de 2 que se juegan con baceta: 40 cartas, 8 en cada mano y una por baza. */
const BAZAS_CON_BACETA = 12;

function manosGanadas(e: EstadoTute): number[] {
  const cuenta = new Array<number>(numBandos(e.config)).fill(0);
  for (const r of e.resultadosManos) if (r.ganador !== null) cuenta[r.ganador]!++;
  return cuenta;
}

function partidaTerminada(e: EstadoTute): boolean {
  const necesarias = Math.floor(e.config.manos / 2) + 1;
  return manosGanadas(e).some((g) => g >= necesarias) || e.resultadosManos.length >= e.config.manos;
}

/** Con 3 y 4 jugadores las obligaciones rigen siempre; con 2, al agotarse el mazo. */
function cartasJugables(e: EstadoTute, asiento: Asiento): readonly IdCarta[] {
  const mano = e.manos[asiento]!;
  if (e.config.jugadores === 2 && !mazoAgotado(e)) {
    // En el habanero, con baceta, a salida de triunfo hay que echar triunfo (sin montar).
    if (!esHabanero(e) || e.mesa.length === 0 || paloDe(e.mesa[0]!.carta) !== e.triunfo)
      return mano;
    const triunfos = mano.filter((c) => paloDe(c) === e.triunfo);
    return triunfos.length > 0 ? triunfos : mano;
  }
  return cartasObligadas(mano, e.mesa, e.triunfo, {
    asiento,
    // Sin parejas no hay compañero: siempre hay que montar.
    montarSobreCompanero: e.config.jugadores !== 4 || e.config.montarSobreCompanero,
    sobrefalloLibre: e.config.sobrefalloLibre === true,
  });
}

function puedeCambiarSiete(e: EstadoTute, asiento: Asiento): boolean {
  if (e.config.cambioSiete === 'no') return false;
  if (e.config.jugadores === 3) {
    // Tute arrastrado: el pinte se cambia durante la primera baza, antes de echar carta.
    if (e.pinte === undefined || e.bazas.some((b) => b > 0)) return false;
    return e.manos[asiento]!.includes(cartaDeCambio(e.pinte));
  }
  if (e.config.jugadores !== 2) return false;
  if (e.muestra === null || e.mazo.length === 0) return false;
  if (e.config.cambioSiete === 'trasGanarBaza' && e.bazas[asiento] === 0) return false;
  return e.manos[asiento]!.includes(cartaDeCambio(e.muestra));
}

/** Palos en los que el asiento puede cantar: tiene rey y caballo y aún no se cantaron. */
export function palosCantables(
  e: Pick<EstadoTute, 'manos' | 'cantes'>,
  asiento: Asiento,
): PaloEspanol[] {
  const mano = e.manos[asiento]!;
  return PALOS_ESPANOLES.filter(
    (palo) =>
      mano.includes(`${palo}-${REY}`) &&
      mano.includes(`${palo}-${CABALLO}`) &&
      !e.cantes.some((c) => c.palo === palo),
  );
}

/**
 * En el habanero se canta capote durante la primera baza tras acabarse el mazo, antes de echar
 * carta en ella, si nadie lo ha cantado.
 */
function puedeCantarCapote(e: EstadoTute, asiento: Asiento): boolean {
  return (
    esHabanero(e) &&
    e.capote === undefined &&
    mazoAgotado(e) &&
    e.bazas.reduce((s, b) => s + b, 0) === BAZAS_CON_BACETA &&
    !e.mesa.some((j) => j.asiento === asiento)
  );
}

/** Tiene los 4 reyes o los 4 caballos. */
export function tieneTute(mano: readonly IdCarta[]): boolean {
  return [REY, CABALLO].some((valor) =>
    PALOS_ESPANOLES.every((palo) => mano.includes(`${palo}-${valor}`)),
  );
}

/** Puntos de cada bando: bazas ganadas por sus asientos más sus cantes. */
export function puntosPorBando(
  config: Pick<ConfigTute, 'jugadores'>,
  puntosAsientos: readonly number[],
  cantes: readonly Cante[],
): number[] {
  const puntos = new Array<number>(numBandos(config)).fill(0);
  puntosAsientos.forEach((p, asiento) => (puntos[bandoSegun(config, asiento)]! += p));
  for (const c of cantes) puntos[bandoSegun(config, c.asiento)]! += c.puntos;
  return puntos;
}

/** Reparte una mano nueva empezando por el que sale (el siguiente al repartidor). */
function nuevaMano(
  config: ConfigTute,
  azar: EstadoAzar,
  repartidor: Asiento,
  resultadosManos: readonly ResultadoManoTute[],
): EstadoTute {
  const { cartas, azar: azarSiguiente } = barajar(crearBaraja('espanola40'), azar);
  const n = config.jugadores;
  const sale = siguiente(repartidor, n);
  const reparto = repartir(cartas, new Array<number>(n).fill(CARTAS_EN_MANO[n]));
  if (!reparto.ok) throw new Error(reparto.error);
  const manos = Array.from(
    { length: n },
    (_, asiento) => reparto.valor.manos[(asiento - sale + n) % n]!,
  );
  let muestra: IdCarta | null = null;
  let cartaTriunfo: IdCarta | null = null;
  let pinte: IdCarta | null = null;
  let mazo: IdCarta[] = [];
  if (n === 2) {
    [muestra, ...mazo] = reparto.valor.mazo as [IdCarta, ...IdCarta[]];
  } else if (n === 3) {
    // Con 3, 13 a cada uno: la que sobra queda boca arriba, marca el triunfo y no se juega.
    pinte = reparto.valor.mazo[0]!;
  } else {
    // Con 4 se reparte todo: la última carta, del repartidor, marca el triunfo.
    cartaTriunfo = cartas.at(-1)!;
  }
  return {
    config,
    azar: azarSiguiente,
    repartidor,
    mazo,
    muestra,
    cartaTriunfo,
    ...(pinte !== null && { pinte }),
    triunfo: paloDe((muestra ?? cartaTriunfo ?? pinte)!),
    manos,
    mesa: [],
    turno: sale,
    puntos: new Array<number>(n).fill(0),
    bazas: new Array<number>(n).fill(0),
    ultimaBaza: null,
    cantes: [],
    puedeCantar: null,
    resultadosManos,
  };
}

/** Cierre decidido sin contar puntos: por el tute o por un capote. */
type Decision =
  | { readonly por: 'tute'; readonly asiento: Asiento }
  | { readonly por: 'capote'; readonly asiento: Asiento; readonly capote: 'hecho' | 'fallido' };

function cerrarMano(e: EstadoTute, decision: Decision | null): EstadoTute {
  const puntos = puntosPorBando(e.config, e.puntos, e.cantes);
  const ganador = decision !== null ? bandoSegun(e.config, decision.asiento) : unicoMaximo(puntos);
  const resultado: ResultadoManoTute = {
    puntos,
    ganador,
    tute: decision?.por === 'tute',
    ...(decision?.por === 'capote' && { capote: decision.capote }),
  };
  const resultadosManos = [...e.resultadosManos, resultado];
  const cerrado: EstadoTute = { ...e, resultadosManos, puedeCantar: null };
  if (partidaTerminada(cerrado)) return cerrado;
  return nuevaMano(e.config, e.azar, siguiente(e.repartidor, e.config.jugadores), resultadosManos);
}

function resolverBaza(e: EstadoTute): EstadoTute {
  const ganador = cartaGanadora(e.mesa, e.triunfo).asiento;
  const { manos, mazo, muestra } = robar(e.manos, e.mazo, e.muestra, ganador);
  const ultima = manos.every((m) => m.length === 0);
  const valor =
    e.mesa.reduce((suma, j) => suma + puntosDe(j.carta), 0) + (ultima ? DIEZ_DE_ULTIMAS : 0);
  const resuelto: EstadoTute = {
    ...e,
    manos,
    mazo,
    muestra,
    mesa: [],
    turno: ganador,
    puntos: e.puntos.map((p, a) => (a === ganador ? p + valor : p)),
    bazas: e.bazas.map((b, a) => (a === ganador ? b + 1 : b)),
    ultimaBaza: { cartas: e.mesa, ganador },
    puedeCantar: ganador,
  };
  if (e.capote !== undefined && ganador !== e.capote) {
    return cerrarMano(resuelto, { por: 'capote', asiento: ganador, capote: 'fallido' });
  }
  if (!ultima) return resuelto;
  return cerrarMano(
    resuelto,
    e.capote !== undefined ? { por: 'capote', asiento: e.capote, capote: 'hecho' } : null,
  );
}

// ── Juego ────────────────────────────────────────────────────────────────────

export const tute: Juego<ConfigTute, EstadoTute, AccionTute, VistaTute> = {
  id: 'tute',

  crear(config, semilla) {
    if (![2, 3, 4].includes(config.jugadores)) {
      return error('El Tute se juega con 2 o 3 jugadores, o con 4 en parejas');
    }
    if (!['no', 'libre', 'trasGanarBaza'].includes(config.cambioSiete)) {
      return error('Opción de cambio del 7 inválida');
    }
    if (typeof config.montarSobreCompanero !== 'boolean') {
      return error('Opción de montar sobre el compañero inválida');
    }
    if (config.sobrefalloLibre !== undefined && typeof config.sobrefalloLibre !== 'boolean') {
      return error('Opción de sobrefallo libre inválida');
    }
    if (!Number.isInteger(config.manos) || config.manos < 1 || config.manos % 2 === 0) {
      return error('El número de manos debe ser un entero impar positivo');
    }
    const modalidad = config.modalidad ?? 'clasico';
    if (modalidad !== 'clasico' && modalidad !== 'habanero') {
      return error('Modalidad del Tute inválida');
    }
    if (modalidad === 'habanero' && config.jugadores !== 2) {
      return error('El Tute habanero se juega con 2 jugadores');
    }
    const limpia: ConfigTute = {
      jugadores: config.jugadores,
      cambioSiete: config.cambioSiete,
      montarSobreCompanero: config.montarSobreCompanero,
      manos: config.manos,
      sobrefalloLibre: config.sobrefalloLibre === true,
      modalidad,
    };
    // Empieza repartiendo el último asiento, así sale el asiento 0.
    return ok(nuevaMano(limpia, crearAzar(semilla), limpia.jugadores - 1, []));
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (partidaTerminada(e) || asiento !== e.turno) return [];
    const acciones: AccionTute[] = [];
    if (e.puedeCantar === asiento && e.mesa.length === 0) {
      if (!esHabanero(e) && tieneTute(e.manos[asiento]!)) acciones.push({ tipo: 'cantarTute' });
      let palos = palosCantables(e, asiento);
      // En el arrastrado, las cuarenta antes que las veinte.
      if (e.config.jugadores === 3 && palos.includes(e.triunfo)) palos = [e.triunfo];
      for (const palo of palos) acciones.push({ tipo: 'cantar', palo });
    }
    if (puedeCantarCapote(e, asiento)) acciones.push({ tipo: 'cantarCapote' });
    if (puedeCambiarSiete(e, asiento)) acciones.push({ tipo: 'cambiarSiete' });
    for (const carta of cartasJugables(e, asiento)) acciones.push({ tipo: 'jugar', carta });
    return acciones;
  },

  transicion(e, asiento, accion) {
    switch (accion.tipo) {
      case 'cambiarSiete': {
        if (e.pinte !== undefined) {
          const cambio = cartaDeCambio(e.pinte);
          const manos = e.manos.map((m, a) =>
            a === asiento ? [...m.filter((c) => c !== cambio), e.pinte!] : m,
          );
          return { ...e, manos, pinte: cambio };
        }
        const cambio = cartaDeCambio(e.muestra!);
        const manos = e.manos.map((m, a) =>
          a === asiento ? [...m.filter((c) => c !== cambio), e.muestra!] : m,
        );
        return { ...e, manos, muestra: cambio };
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
        return cerrarMano(e, { por: 'tute', asiento });
      case 'cantarCapote':
        return { ...e, capote: asiento };
      case 'jugar': {
        const manos = e.manos.map((m, a) =>
          a === asiento ? m.filter((c) => c !== accion.carta) : m,
        );
        const mesa = [...e.mesa, { asiento, carta: accion.carta }];
        const jugado: EstadoTute = {
          ...e,
          manos,
          mesa,
          puedeCantar: null,
          cartaTriunfo: accion.carta === e.cartaTriunfo ? null : e.cartaTriunfo,
        };
        return mesa.length < e.config.jugadores
          ? { ...jugado, turno: siguiente(asiento, e.config.jugadores) }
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
      mazo: e.mazo.length,
      muestra: e.muestra,
      cartaTriunfo: e.cartaTriunfo,
      ...(e.pinte !== undefined && { pinte: e.pinte }),
      triunfo: e.triunfo,
      mesa: [...e.mesa],
      turno: partidaTerminada(e) ? null : e.turno,
      repartidor: e.repartidor,
      bazas: [...e.bazas],
      puntos: [...e.puntos],
      jugadas: cartasFuera(
        crearBaraja('espanola40'),
        ...e.manos,
        e.mazo,
        e.muestra === null ? [] : [e.muestra],
        e.pinte === undefined ? [] : [e.pinte],
        e.mesa.map((j) => j.carta),
      ),
      ultimaBaza: e.ultimaBaza,
      cantes: [...e.cantes],
      puedeCantar: e.puedeCantar,
      ...(e.capote !== undefined && { capote: e.capote }),
      resultadosManos: [...e.resultadosManos],
      manosGanadas: manosGanadas(e),
    };
  },

  resultado(e): Fin | null {
    if (!partidaTerminada(e)) return null;
    const asientos = Array.from({ length: e.config.jugadores }, (_, a) => a);
    const ganadas = manosGanadas(e);
    // A una mano, la puntuación son los puntos; a varias, las manos ganadas.
    const porBando: readonly number[] =
      e.config.manos === 1 ? e.resultadosManos[0]!.puntos : ganadas;
    const puntos = asientos.map((a) => porBando[bandoSegun(e.config, a)]!);
    const bando = unicoMaximo(ganadas);
    if (bando === null) return { ganadores: [], empate: true, puntos };
    return {
      ganadores: asientos.filter((a) => bandoSegun(e.config, a) === bando),
      empate: false,
      puntos,
    };
  },
  finAnticipado: (e) =>
    e.config.manos === 1
      ? null
      : anticipado(
          tute.resultado(e),
          e.resultadosManos.length > 0 ? manosGanadas(e) : undefined,
          'mas',
          tute.asientos(e),
        ),
};
