import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import { cartaDeId, crearBaraja, type IdCarta } from '../baraja/cartas';
import { bandoSegun, enParejas, numBandos, siguiente, unicoMaximo } from '../motor/bazas';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';
import { combinaciones, valorEscoba } from './escoba';

// ── Tipos ────────────────────────────────────────────────────────────────────

export interface ConfigScopa {
  /** 2 o 3, cada uno por su cuenta, o 4 en parejas (Scopone: asientos 0 y 2 contra 1 y 3). */
  readonly jugadores: 2 | 3 | 4;
  /** Puntos para ganar: 11 (más bajo solo en las pruebas). */
  readonly meta: number;
}

export const META_SCOPA = 11;
export const CONFIG_SCOPA_POR_DEFECTO: ConfigScopa = { jugadores: 2, meta: META_SCOPA };

export interface JugadaScopa {
  readonly asiento: Asiento;
  readonly carta: IdCarta;
  /** Cartas de la mesa que se llevó; vacío si la carta se quedó en la mesa. */
  readonly captura: readonly IdCarta[];
  readonly scopa: boolean;
}

/** Lo que reunió un bando en la mano. */
export interface RecuentoScopa {
  readonly cartas: number;
  readonly oros: number;
  readonly settebello: boolean;
  readonly primiera: number;
  readonly scopas: number;
}

/** Puntos de un bando en la mano, concepto por concepto. */
export interface PuntosScopa {
  readonly cartas: 0 | 1;
  readonly oros: 0 | 1;
  readonly settebello: 0 | 1;
  readonly primiera: 0 | 1;
  readonly scopas: number;
  readonly total: number;
}

export interface ResultadoManoScopa {
  /** Por bando: la pareja, o el jugador si no hay parejas. */
  readonly recuento: readonly RecuentoScopa[];
  readonly puntos: readonly PuntosScopa[];
  readonly puntosTras: readonly number[];
}

export interface EstadoScopa {
  readonly config: ConfigScopa;
  readonly azar: EstadoAzar;
  readonly repartidor: Asiento;
  /** Cartas por repartir; las siguientes son las primeras. */
  readonly mazo: readonly IdCarta[];
  readonly mesa: readonly IdCarta[];
  readonly manos: readonly (readonly IdCarta[])[];
  readonly turno: Asiento;
  /** Cartas recogidas por cada bando en la mano, boca abajo. */
  readonly recogidas: readonly (readonly IdCarta[])[];
  readonly scopas: readonly number[];
  readonly ultimoEnRecoger: Asiento | null;
  readonly ultimaJugada: JugadaScopa | null;
  readonly puntos: readonly number[];
  readonly resultadosManos: readonly ResultadoManoScopa[];
}

export interface AccionScopa {
  readonly tipo: 'jugar';
  readonly carta: IdCarta;
  /** Cartas de la mesa que se lleva, en el orden de la mesa; vacío para dejarla en la mesa. */
  readonly captura: readonly IdCarta[];
}

export interface VistaScopa {
  readonly config: ConfigScopa;
  readonly asiento: Asiento | null;
  readonly miMano: readonly IdCarta[] | null;
  readonly cartasEnMano: readonly number[];
  readonly mazo: number;
  readonly mesa: readonly IdCarta[];
  readonly turno: Asiento | null;
  readonly repartidor: Asiento;
  readonly cartasRecogidas: readonly number[];
  readonly scopas: readonly number[];
  readonly ultimoEnRecoger: Asiento | null;
  readonly ultimaJugada: JugadaScopa | null;
  readonly puntos: readonly number[];
  readonly resultadosManos: readonly ResultadoManoScopa[];
}

// ── Capturas y puntos ────────────────────────────────────────────────────────

/** El valor de una carta: As 1, del 2 al 7 su número, sota 8, caballo 9 y rey 10. */
export const valorScopa = valorEscoba;

/**
 * Las capturas legales de una carta: cada carta de la mesa de su mismo valor, por separado; si no
 * hay ninguna, las combinaciones que suman su valor. Vacío si no puede capturar.
 */
export function capturasScopa(mesa: readonly IdCarta[], carta: IdCarta): IdCarta[][] {
  const valor = valorScopa(carta);
  const iguales = mesa.filter((c) => valorScopa(c) === valor);
  if (iguales.length > 0) return iguales.map((c) => [c]);
  return combinaciones(mesa, valor);
}

const PRIMIERA: Readonly<Record<number, number>> = {
  7: 21,
  6: 18,
  1: 16,
  5: 15,
  4: 14,
  3: 13,
  2: 12,
};
const PALOS = ['oros', 'copas', 'espadas', 'bastos'] as const;

/** Valor de una carta para la primiera: 7 21, 6 18, As 16, 5 15, 4 14, 3 13, 2 12, figuras 10. */
export const valorPrimiera = (c: IdCarta) => PRIMIERA[cartaDeId(c)!.valor] ?? 10;

/** La primiera: la suma de la mejor carta de cada palo (0 si falta el palo). */
export function primieraScopa(cartas: readonly IdCarta[]): number {
  return PALOS.reduce(
    (s, palo) =>
      s + Math.max(0, ...cartas.filter((c) => c.startsWith(`${palo}-`)).map(valorPrimiera)),
    0,
  );
}

export const SETTEBELLO: IdCarta = 'oros-7';

/** Puntos de la mano a partir de lo que recogió cada bando y sus scopas. */
export function puntuarManoScopa(
  recogidas: readonly (readonly IdCarta[])[],
  scopas: readonly number[],
): Pick<ResultadoManoScopa, 'recuento' | 'puntos'> {
  const recuento: RecuentoScopa[] = recogidas.map((r, b) => ({
    cartas: r.length,
    oros: r.filter((c) => c.startsWith('oros-')).length,
    settebello: r.includes(SETTEBELLO),
    primiera: primieraScopa(r),
    scopas: scopas[b]!,
  }));
  /** 1 punto para quien tenga más que cada uno de los demás; con empate arriba, para nadie. */
  const mas = (b: number, campo: 'cartas' | 'oros' | 'primiera'): 0 | 1 =>
    unicoMaximo(recuento.map((r) => r[campo])) === b ? 1 : 0;
  const puntos = recuento.map((r, b) => {
    const p = {
      cartas: mas(b, 'cartas'),
      oros: mas(b, 'oros'),
      settebello: r.settebello ? 1 : 0,
      primiera: mas(b, 'primiera'),
      scopas: r.scopas,
    } as const;
    return { ...p, total: p.cartas + p.oros + p.settebello + p.primiera + p.scopas };
  });
  return { recuento, puntos };
}

// ── Reglas ───────────────────────────────────────────────────────────────────

const CARTAS_POR_RONDA = 3;
const CARTAS_EN_MESA = 4;
const CARTAS_SCOPONE = 10;

/** Alguien llegó a la meta y nadie le iguala arriba (con empate arriba, otra mano). */
const terminada = (e: Pick<EstadoScopa, 'puntos' | 'config'>) =>
  Math.max(...e.puntos) >= e.config.meta && unicoMaximo(e.puntos) !== null;

/** Reparte `n` cartas a cada uno desde el siguiente al repartidor. */
function repartirDesde(
  mazo: readonly IdCarta[],
  jugadores: number,
  desde: Asiento,
  n: number,
): { manos: IdCarta[][]; mazo: IdCarta[] } {
  const manos: IdCarta[][] = Array.from({ length: jugadores }, () => []);
  for (let k = 0; k < jugadores; k++) {
    manos[(desde + k) % jugadores] = mazo.slice(k * n, (k + 1) * n);
  }
  return { manos, mazo: mazo.slice(jugadores * n) };
}

function nuevaMano(
  base: Pick<EstadoScopa, 'config' | 'puntos' | 'resultadosManos'>,
  repartidor: Asiento,
  azar: EstadoAzar,
): EstadoScopa {
  const { cartas, azar: sig } = barajar(crearBaraja('espanola40'), azar);
  const n = base.config.jugadores;
  const sale = siguiente(repartidor, n);
  // El Scopone (4 en parejas) reparte toda la baraja sin mesa; con 2 o 3, 4 a la mesa y de 3 en 3.
  const scopone = enParejas(base.config);
  let mesa: IdCarta[] = [];
  let resto: readonly IdCarta[] = cartas;
  if (!scopone) {
    mesa = cartas.slice(0, CARTAS_EN_MESA);
    resto = cartas.slice(CARTAS_EN_MESA);
  }
  const reparto = repartirDesde(resto, n, sale, scopone ? CARTAS_SCOPONE : CARTAS_POR_RONDA);
  return {
    ...base,
    azar: sig,
    repartidor,
    mazo: reparto.mazo,
    mesa,
    manos: reparto.manos,
    turno: sale,
    recogidas: Array.from({ length: numBandos(base.config) }, () => []),
    scopas: new Array<number>(numBandos(base.config)).fill(0),
    ultimoEnRecoger: null,
    ultimaJugada: null,
  };
}

/** Las cartas de la mesa van al último que capturó; se puntúa y se reparte otra o termina. */
function cerrarMano(e: EstadoScopa): EstadoScopa {
  const recogidas = e.recogidas.map((r) => [...r]);
  if (e.ultimoEnRecoger !== null) {
    recogidas[bandoSegun(e.config, e.ultimoEnRecoger)]!.push(...e.mesa);
  }
  const { recuento, puntos: puntosMano } = puntuarManoScopa(recogidas, e.scopas);
  const puntos = e.puntos.map((p, b) => p + puntosMano[b]!.total);
  const cerrado: EstadoScopa = {
    ...e,
    mesa: e.ultimoEnRecoger === null ? e.mesa : [],
    recogidas,
    puntos,
    resultadosManos: [...e.resultadosManos, { recuento, puntos: puntosMano, puntosTras: puntos }],
  };
  if (terminada(cerrado)) return cerrado;
  return nuevaMano(cerrado, siguiente(e.repartidor, e.config.jugadores), e.azar);
}

// ── Juego ────────────────────────────────────────────────────────────────────

export const scopa: Juego<ConfigScopa, EstadoScopa, AccionScopa, VistaScopa> = {
  id: 'scopa',

  crear(config, semilla) {
    if (![2, 3, 4].includes(config.jugadores)) {
      return error('La Scopa se juega con 2 o 3 jugadores, o con 4 en parejas');
    }
    if (!Number.isInteger(config.meta) || config.meta < 1)
      return error('La meta debe ser positiva');
    const limpia: ConfigScopa = { jugadores: config.jugadores, meta: config.meta };
    // Reparte el último asiento, así sale el asiento 0.
    return ok(
      nuevaMano(
        {
          config: limpia,
          puntos: new Array<number>(numBandos(limpia)).fill(0),
          resultadosManos: [],
        },
        limpia.jugadores - 1,
        crearAzar(semilla),
      ),
    );
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (terminada(e) || asiento !== e.turno) return [];
    return e.manos[asiento]!.flatMap((carta): AccionScopa[] => {
      const capturas = capturasScopa(e.mesa, carta);
      return capturas.length > 0
        ? capturas.map((captura) => ({ tipo: 'jugar', carta, captura }))
        : [{ tipo: 'jugar', carta, captura: [] }];
    });
  },

  transicion(e, asiento, accion) {
    const n = e.config.jugadores;
    let manos = e.manos.map((m, a) => (a === asiento ? m.filter((c) => c !== accion.carta) : m));
    let mazo = e.mazo;
    const bando = bandoSegun(e.config, asiento);
    const recoge = accion.captura.length > 0;
    const mesa = recoge
      ? e.mesa.filter((c) => !accion.captura.includes(c))
      : [...e.mesa, accion.carta];
    const ultimaDeLaMano = mazo.length === 0 && manos.every((m) => m.length === 0);
    const hizoScopa = recoge && mesa.length === 0 && !ultimaDeLaMano;
    const recogidas = e.recogidas.map((r) => [...r]);
    const scopas = [...e.scopas];
    if (recoge) recogidas[bando]!.push(accion.carta, ...accion.captura);
    if (hizoScopa) scopas[bando]!++;
    const turno = siguiente(asiento, n);

    if (manos.every((m) => m.length === 0) && mazo.length > 0) {
      // Con 2 o 3: otras 3 a cada uno, empezando por el que juega ahora.
      ({ manos, mazo } = repartirDesde(mazo, n, turno, CARTAS_POR_RONDA));
    }

    const jugado: EstadoScopa = {
      ...e,
      manos,
      mazo,
      mesa,
      turno,
      recogidas,
      scopas,
      ultimoEnRecoger: recoge ? asiento : e.ultimoEnRecoger,
      ultimaJugada: { asiento, carta: accion.carta, captura: accion.captura, scopa: hizoScopa },
    };
    return ultimaDeLaMano ? cerrarMano(jugado) : jugado;
  },

  vistaDe(e, asiento) {
    return {
      config: e.config,
      asiento,
      miMano: asiento === null ? null : [...e.manos[asiento]!],
      cartasEnMano: e.manos.map((m) => m.length),
      mazo: e.mazo.length,
      mesa: [...e.mesa],
      turno: terminada(e) ? null : e.turno,
      repartidor: e.repartidor,
      cartasRecogidas: e.recogidas.map((r) => r.length),
      scopas: [...e.scopas],
      ultimoEnRecoger: e.ultimoEnRecoger,
      ultimaJugada: e.ultimaJugada,
      puntos: e.puntos,
      resultadosManos: [...e.resultadosManos],
    };
  },

  resultado(e): Fin | null {
    if (!terminada(e)) return null;
    const asientos = Array.from({ length: e.config.jugadores }, (_, a) => a);
    const bando = unicoMaximo(e.puntos);
    return {
      ganadores: asientos.filter((a) => bandoSegun(e.config, a) === bando),
      empate: false,
      puntos: asientos.map((a) => e.puntos[bandoSegun(e.config, a)]!),
    };
  },
  finAnticipado: (e) =>
    anticipado(scopa.resultado(e), e.resultadosManos.at(-1)?.puntosTras, 'mas', scopa.asientos(e)),
};
