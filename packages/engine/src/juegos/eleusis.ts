import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import { crearBaraja, type IdCarta } from '../baraja/cartas';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';
import {
  cumpleEleusis,
  reglasDelCatalogo,
  type CatalogoEleusis,
  type IdReglaEleusis,
} from './eleusis-reglas';

export * from './eleusis-reglas';

/**
 * Eleusis (spec juego-eleusis): la app elige en secreto una regla sobre qué carta puede seguir a
 * la anterior, y los jugadores la descubren jugando. Cada carta correcta va a la fila; una
 * incorrecta queda debajo, a la vista, y cuesta 2 cartas. También se puede decir «No tengo
 * jugada» o adivinar la regla. Gana quien acaba con menos cartas en la mano.
 */

// ── Tipos ────────────────────────────────────────────────────────────────────

export interface ConfigEleusis {
  /** De 2 a 6 jugadores, cada uno por su cuenta. */
  readonly jugadores: 2 | 3 | 4 | 5 | 6;
  /** Las reglas que pueden salir: solo las sencillas o todas. */
  readonly reglas: CatalogoEleusis;
}

export const CONFIG_ELEUSIS_POR_DEFECTO: ConfigEleusis = { jugadores: 3, reglas: 'sencillas' };

/** Cartas de cada jugador al repartir. */
export const CARTAS_MANO_ELEUSIS = 12;
/** Cartas que roba quien juega una carta incorrecta. */
export const CASTIGO_JUGAR_ELEUSIS = 2;
/** Cartas que roba quien se equivoca al decir «No tengo jugada» o al adivinar. */
export const CASTIGO_ELEUSIS = 3;
/** Cartas de menos con las que se queda quien acierta al decir «No tengo jugada». */
export const PREMIO_SIN_JUGADA_ELEUSIS = 4;

/** Una carta correcta de la fila y las rechazadas que quedaron debajo de ella. */
export interface PosicionEleusis {
  readonly carta: IdCarta;
  readonly rechazadas: readonly IdCarta[];
}

export type AccionEleusis =
  | { readonly tipo: 'jugar'; readonly carta: IdCarta }
  | { readonly tipo: 'sinJugada' }
  | { readonly tipo: 'adivinar'; readonly regla: IdReglaEleusis };

/** Lo que vieron todos de la última acción. */
export interface UltimaAccionEleusis {
  readonly asiento: Asiento;
  readonly tipo: AccionEleusis['tipo'];
  /** La carta jugada (o la que jugó la app al equivocarse con «No tengo jugada»). */
  readonly carta: IdCarta | null;
  /** Si la carta jugada era correcta, o si tenía razón al decir «No tengo jugada». */
  readonly correcta: boolean | null;
  /** La mano enseñada al decir «No tengo jugada». */
  readonly mano: readonly IdCarta[] | null;
  /** La regla que intentó adivinar, y si acertó. */
  readonly regla: IdReglaEleusis | null;
  readonly acierto: boolean | null;
  /** Las cartas que robó como castigo. */
  readonly roba: number;
}

export interface ResultadoRondaEleusis {
  readonly regla: IdReglaEleusis;
  /** Quien terminó la ronda (sin cartas o adivinando); `null` si se acabó el mazo. */
  readonly termino: Asiento | null;
  readonly como: 'sinCartas' | 'adivino' | 'mazo';
  readonly cartasEnMano: readonly number[];
  readonly puntosRonda: readonly number[];
  readonly totalesTras: readonly number[];
}

export interface EstadoEleusis {
  readonly config: ConfigEleusis;
  readonly azar: EstadoAzar;
  /** La regla secreta de la ronda. */
  readonly regla: IdReglaEleusis;
  /** Las reglas que ya salieron en la partida. */
  readonly salidas: readonly IdReglaEleusis[];
  readonly fila: readonly PosicionEleusis[];
  readonly manos: readonly (readonly IdCarta[])[];
  /** Boca abajo; se roba la primera. */
  readonly mazo: readonly IdCarta[];
  /** Las reglas que alguien dijo al adivinar y no eran. */
  readonly descartadas: readonly IdReglaEleusis[];
  readonly turno: Asiento;
  /** Quien empezó la ronda. */
  readonly empieza: Asiento;
  readonly puntos: readonly number[];
  readonly resultadosRondas: readonly ResultadoRondaEleusis[];
  readonly ultimaAccion: UltimaAccionEleusis | null;
}

export interface VistaEleusis {
  readonly config: ConfigEleusis;
  readonly asiento: Asiento | null;
  readonly miMano: readonly IdCarta[] | null;
  readonly cartasEnMano: readonly number[];
  readonly mazo: number;
  readonly fila: readonly PosicionEleusis[];
  readonly descartadas: readonly IdReglaEleusis[];
  readonly turno: Asiento | null;
  readonly empieza: Asiento;
  readonly puntos: readonly number[];
  readonly resultadosRondas: readonly ResultadoRondaEleusis[];
  readonly ultimaAccion: UltimaAccionEleusis | null;
}

// ── Reglas ───────────────────────────────────────────────────────────────────

export const rondasEleusis = (c: ConfigEleusis) => c.jugadores;

const terminada = (e: Pick<EstadoEleusis, 'config' | 'resultadosRondas'>) =>
  e.resultadosRondas.length >= rondasEleusis(e.config);

/** La última carta correcta de la fila. */
export const anteriorEleusis = (fila: readonly PosicionEleusis[]) => fila.at(-1)!.carta;

/** Una carta de cada clase (las copias de las dos barajas son iguales). */
const unaPorClase = (cartas: readonly IdCarta[]) => [...new Set(cartas)];

const sinUna = (cartas: readonly IdCarta[], carta: IdCarta) => {
  const i = cartas.indexOf(carta);
  return i < 0 ? [...cartas] : [...cartas.slice(0, i), ...cartas.slice(i + 1)];
};

function nuevaRonda(
  base: Pick<
    EstadoEleusis,
    'config' | 'azar' | 'salidas' | 'empieza' | 'puntos' | 'resultadosRondas'
  > &
    Partial<Pick<EstadoEleusis, 'ultimaAccion'>>,
): EstadoEleusis {
  const n = base.config.jugadores;
  const catalogo = reglasDelCatalogo(base.config.reglas);
  const nuevas = catalogo.filter((r) => !base.salidas.includes(r));
  const candidatas = nuevas.length > 0 ? nuevas : catalogo;
  const elegida = barajar(candidatas, base.azar);
  const regla = elegida.cartas[0]!;
  const { cartas, azar } = barajar(
    [...crearBaraja('francesa52'), ...crearBaraja('francesa52')],
    elegida.azar,
  );
  const manos = Array.from({ length: n }, (_, a) =>
    cartas.slice(a * CARTAS_MANO_ELEUSIS, (a + 1) * CARTAS_MANO_ELEUSIS),
  );
  let k = n * CARTAS_MANO_ELEUSIS;
  const fila = [{ carta: cartas[k++]!, rechazadas: [] }];
  return {
    ...base,
    azar,
    regla,
    salidas: [...base.salidas, regla],
    fila,
    manos,
    mazo: cartas.slice(k),
    descartadas: [],
    turno: base.empieza,
    // La última acción de la ronda anterior se sigue viendo hasta la primera de esta.
    ultimaAccion: base.ultimaAccion ?? null,
  };
}

function cerrarRonda(
  e: EstadoEleusis,
  termino: Asiento | null,
  como: ResultadoRondaEleusis['como'],
): EstadoEleusis {
  const cartasEnMano = e.manos.map((m) => m.length);
  const puntosRonda = cartasEnMano.map((c, a) => (a === termino ? 0 : c));
  const puntos = e.puntos.map((p, a) => p + puntosRonda[a]!);
  const resultadosRondas = [
    ...e.resultadosRondas,
    { regla: e.regla, termino, como, cartasEnMano, puntosRonda, totalesTras: puntos },
  ];
  const cerrado: EstadoEleusis = { ...e, puntos, resultadosRondas };
  if (terminada(cerrado)) return cerrado;
  return nuevaRonda({ ...cerrado, empieza: (e.empieza + 1) % e.config.jugadores });
}

/** Roba hasta `n` cartas del mazo para `asiento`. */
function robar(e: EstadoEleusis, asiento: Asiento, n: number): EstadoEleusis {
  const tomadas = e.mazo.slice(0, n);
  return {
    ...e,
    mazo: e.mazo.slice(tomadas.length),
    manos: e.manos.map((m, a) => (a === asiento ? [...m, ...tomadas] : m)),
  };
}

/** Pone una carta correcta al final de la fila. */
const aLaFila = (fila: readonly PosicionEleusis[], carta: IdCarta): PosicionEleusis[] => [
  ...fila,
  { carta, rechazadas: [] },
];

/** Acaba el turno: la ronda termina si alguien se quedó sin cartas o se acabó el mazo. */
function finTurno(e: EstadoEleusis, asiento: Asiento): EstadoEleusis {
  if (e.manos[asiento]!.length === 0) return cerrarRonda(e, asiento, 'sinCartas');
  if (e.mazo.length === 0) return cerrarRonda(e, null, 'mazo');
  return { ...e, turno: (asiento + 1) % e.config.jugadores };
}

export const eleusis: Juego<ConfigEleusis, EstadoEleusis, AccionEleusis, VistaEleusis> = {
  id: 'eleusis',

  crear(config, semilla) {
    if (![2, 3, 4, 5, 6].includes(config.jugadores)) {
      return error('El Eleusis se juega de 2 a 6 jugadores');
    }
    if (config.reglas !== 'sencillas' && config.reglas !== 'todas') {
      return error('Las reglas son las sencillas o todas');
    }
    const n = config.jugadores;
    return ok(
      nuevaRonda({
        config: { jugadores: config.jugadores, reglas: config.reglas },
        azar: crearAzar(semilla),
        salidas: [],
        empieza: 0,
        puntos: new Array<number>(n).fill(0),
        resultadosRondas: [],
      }),
    );
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (terminada(e) || asiento !== e.turno) return [];
    return [
      ...unaPorClase(e.manos[asiento]!).map((carta): AccionEleusis => ({ tipo: 'jugar', carta })),
      { tipo: 'sinJugada' },
      ...reglasDelCatalogo(e.config.reglas)
        .filter((r) => !e.descartadas.includes(r))
        .map((regla): AccionEleusis => ({ tipo: 'adivinar', regla })),
    ];
  },

  transicion(e, asiento, accion) {
    const hecho = (
      s: EstadoEleusis,
      datos: Partial<Omit<UltimaAccionEleusis, 'asiento' | 'tipo'>> = {},
    ): EstadoEleusis => ({
      ...s,
      ultimaAccion: {
        asiento,
        tipo: accion.tipo,
        carta: null,
        correcta: null,
        mano: null,
        regla: null,
        acierto: null,
        roba: 0,
        ...datos,
      },
    });
    const anterior = anteriorEleusis(e.fila);
    const mano = e.manos[asiento]!;
    switch (accion.tipo) {
      case 'jugar': {
        const carta = accion.carta;
        const sin: EstadoEleusis = {
          ...e,
          manos: e.manos.map((m, a) => (a === asiento ? sinUna(m, carta) : m)),
        };
        if (cumpleEleusis(e.regla, anterior, carta)) {
          return finTurno(
            hecho({ ...sin, fila: aLaFila(e.fila, carta) }, { carta, correcta: true }),
            asiento,
          );
        }
        const fila = e.fila.map((p, i) =>
          i === e.fila.length - 1 ? { ...p, rechazadas: [...p.rechazadas, carta] } : p,
        );
        const castigado = robar({ ...sin, fila }, asiento, CASTIGO_JUGAR_ELEUSIS);
        const roba = castigado.manos[asiento]!.length - sin.manos[asiento]!.length;
        return finTurno(hecho(castigado, { carta, correcta: false, roba }), asiento);
      }
      case 'sinJugada': {
        const correcta = mano.find((c) => cumpleEleusis(e.regla, anterior, c));
        if (correcta === undefined) {
          // Tiene razón: la mano va debajo del mazo y roba 4 cartas menos.
          const vaciado: EstadoEleusis = {
            ...e,
            mazo: [...e.mazo, ...mano],
            manos: e.manos.map((m, a) => (a === asiento ? [] : m)),
          };
          const s = robar(vaciado, asiento, Math.max(0, mano.length - PREMIO_SIN_JUGADA_ELEUSIS));
          return finTurno(hecho(s, { correcta: true, mano: [...mano] }), asiento);
        }
        const s: EstadoEleusis = {
          ...e,
          fila: aLaFila(e.fila, correcta),
          manos: e.manos.map((m, a) => (a === asiento ? sinUna(m, correcta) : m)),
        };
        const castigado = robar(s, asiento, CASTIGO_ELEUSIS);
        const roba = castigado.manos[asiento]!.length - s.manos[asiento]!.length;
        return finTurno(
          hecho(castigado, { carta: correcta, correcta: false, mano: [...mano], roba }),
          asiento,
        );
      }
      case 'adivinar': {
        if (accion.regla === e.regla) {
          return cerrarRonda(hecho(e, { regla: accion.regla, acierto: true }), asiento, 'adivino');
        }
        const s = robar(
          { ...e, descartadas: [...e.descartadas, accion.regla] },
          asiento,
          CASTIGO_ELEUSIS,
        );
        const roba = s.manos[asiento]!.length - mano.length;
        return finTurno(hecho(s, { regla: accion.regla, acierto: false, roba }), asiento);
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
      fila: e.fila.map((p) => ({ carta: p.carta, rechazadas: [...p.rechazadas] })),
      descartadas: [...e.descartadas],
      turno: terminada(e) ? null : e.turno,
      empieza: e.empieza,
      puntos: [...e.puntos],
      resultadosRondas: [...e.resultadosRondas],
      ultimaAccion: e.ultimaAccion,
    };
  },

  resultado(e): Fin | null {
    if (!terminada(e)) return null;
    const minimo = Math.min(...e.puntos);
    const ganadores = e.puntos.flatMap((p, a) => (p === minimo ? [a] : []));
    return { ganadores, empate: ganadores.length === e.puntos.length, puntos: [...e.puntos] };
  },

  finAnticipado: (e) =>
    anticipado(
      eleusis.resultado(e),
      e.resultadosRondas.at(-1)?.totalesTras,
      'menos',
      eleusis.asientos(e),
    ),
};
