import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import { cartasFuera, crearBaraja, type IdCarta, type PaloEspanol } from '../baraja/cartas';
import { repartir } from '../baraja/repartir';
import {
  bandoSegun,
  cartaDeCambio,
  cartaGanadora,
  cartasObligadas,
  fuerza,
  paloDe,
  puntosDe,
  robar,
  numBandos,
  siguiente as siguienteAsiento,
  unicoMaximo,
  type CartaJugada,
} from '../motor/bazas';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';

// El modelo de bazas vive en el motor común; se reexporta para quien ya lo usaba desde aquí.
export {
  bandoDe,
  cartaDeCambio,
  cartaGanadora,
  fuerza,
  paloDe,
  puntosDe,
  valorDe,
  VALORES_BRISCA,
  type CartaJugada,
} from '../motor/bazas';

// ── Tipos ────────────────────────────────────────────────────────────────────

export interface ConfigBrisca {
  /** 2 o 3, cada uno por su cuenta (con 3, sin el 2 de oros), o 4 en parejas (0 y 2 contra 1 y 3). */
  readonly jugadores: 2 | 3 | 4;
  /** Cambio de la muestra con el 7 (o el 2) de triunfo. */
  readonly cambioMuestra: 'no' | 'libre' | 'trasGanarBaza';
  /** Con el mazo agotado, obliga a seguir el palo, superar y fallar con triunfo. */
  readonly arrastreFinal: boolean;
  /** Partida a una mano o al mejor de N (N impar). */
  readonly manos: number;
  /** Con 4 jugadores, cada uno ve las señas de su compañero. Ausente en partidas antiguas. */
  readonly senas?: boolean;
  /** Al revés: gana la mano el bando que menos tantos se lleva. Solo se guarda si es `true`. */
  readonly alReves?: boolean;
  /**
   * A ciegas: nadie ve sus cartas y se juegan por su posición en la mano. Sin cambio de la
   * muestra, arrastre ni señas. Solo se guarda si es `true`.
   */
  readonly ciegas?: boolean;
}

export const CONFIG_BRISCA_POR_DEFECTO: ConfigBrisca = {
  jugadores: 2,
  cambioMuestra: 'libre',
  arrastreFinal: false,
  manos: 1,
};

export interface ResultadoMano {
  /** Puntos de cada bando: el asiento, o su pareja (asiento % 2) con 4. */
  readonly puntos: readonly number[];
  /** Bando con más puntos (con menos, al revés), o `null` si dos o más empataron. */
  readonly ganador: number | null;
}

/** Lo que un compañero le dice al otro con señas. */
export interface SenasBrisca {
  /** Sus cartas de triunfo con puntos, de la más fuerte a la más débil. */
  readonly cartas: readonly IdCarta[];
  /** No tiene ninguna carta del palo de triunfo. */
  readonly sinTriunfo: boolean;
}

export interface EstadoBrisca {
  readonly config: ConfigBrisca;
  readonly azar: EstadoAzar;
  readonly repartidor: Asiento;
  /** Cartas boca abajo; la siguiente que se roba es la última. */
  readonly mazo: readonly IdCarta[];
  /** Carta boca arriba que marca el triunfo; se roba al final. `null` cuando ya se robó. */
  readonly muestra: IdCarta | null;
  readonly triunfo: PaloEspanol;
  readonly manos: readonly (readonly IdCarta[])[];
  /** Baza en curso, en orden de juego. */
  readonly mesa: readonly CartaJugada[];
  readonly turno: Asiento;
  /** Puntos y bazas ganadas por asiento en la mano en curso. */
  readonly puntos: readonly number[];
  readonly bazas: readonly number[];
  readonly ultimaBaza: {
    readonly cartas: readonly CartaJugada[];
    readonly ganador: Asiento;
  } | null;
  readonly resultadosManos: readonly ResultadoMano[];
}

export type AccionBrisca =
  | { readonly tipo: 'jugar'; readonly carta: IdCarta }
  | { readonly tipo: 'cambiarMuestra' }
  /** A ciegas: echar la carta de esa posición de la mano, sin verla. */
  | { readonly tipo: 'jugarCiega'; readonly posicion: number };

export interface VistaBrisca {
  readonly config: ConfigBrisca;
  readonly asiento: Asiento | null;
  /** Mano propia; `null` para un espectador, y vacía a ciegas (ni su dueño la ve). */
  readonly miMano: readonly IdCarta[] | null;
  readonly cartasEnMano: readonly number[];
  /** Cartas boca abajo que quedan en el mazo (sin contar la muestra). */
  readonly mazo: number;
  readonly muestra: IdCarta | null;
  readonly triunfo: PaloEspanol;
  readonly mesa: readonly CartaJugada[];
  readonly turno: Asiento | null;
  readonly repartidor: Asiento;
  readonly bazas: readonly number[];
  /** Puntos de las bazas de cada asiento en la mano: los ha visto ganar todo el mundo. */
  readonly puntos: readonly number[];
  /** Cartas ya jugadas en bazas de la mano, a la vista de todos cuando se jugaron. */
  readonly jugadas: readonly IdCarta[];
  readonly ultimaBaza: EstadoBrisca['ultimaBaza'];
  readonly resultadosManos: readonly ResultadoMano[];
  readonly manosGanadas: readonly number[];
  /** Señas del compañero, con la opción; `null` sin ella, para un espectador o al terminar. */
  readonly senas: SenasBrisca | null;
}

// ── Reglas ───────────────────────────────────────────────────────────────────

/** Las señas que haría quien tiene esta mano: sus triunfos con puntos, o que no tiene triunfo. */
export function senasDe(mano: readonly IdCarta[], triunfo: PaloEspanol): SenasBrisca {
  const triunfos = mano.filter((c) => paloDe(c) === triunfo);
  return {
    cartas: triunfos.filter((c) => puntosDe(c) > 0).sort((a, b) => fuerza(b) - fuerza(a)),
    sinTriunfo: triunfos.length === 0,
  };
}

/** Con 3 jugadores se retira el 2 de oros: quedan 39 cartas, 13 bazas justas. */
export const CARTA_FUERA_BRISCA_TRES: IdCarta = 'oros-2';

/** La baraja de la partida: la de 40, o la de 39 sin el 2 de oros con 3 jugadores. */
export const barajaBrisca = (config: Pick<ConfigBrisca, 'jugadores'>): IdCarta[] =>
  crearBaraja('espanola40').filter((c) => config.jugadores !== 3 || c !== CARTA_FUERA_BRISCA_TRES);

const siguiente = (e: EstadoBrisca, a: Asiento) => siguienteAsiento(a, e.config.jugadores);
const mazoAgotado = (e: EstadoBrisca) => e.mazo.length === 0 && e.muestra === null;

function manosNecesarias(config: ConfigBrisca): number {
  return Math.floor(config.manos / 2) + 1;
}

function manosGanadas(e: EstadoBrisca): number[] {
  const cuenta = new Array<number>(numBandos(e.config)).fill(0);
  for (const r of e.resultadosManos) if (r.ganador !== null) cuenta[r.ganador]!++;
  return cuenta;
}

/** El único mínimo de la lista, o `null` si está empatado. */
function unicoMinimo(valores: readonly number[]): number | null {
  return unicoMaximo(valores.map((v) => -v));
}

function partidaTerminada(e: EstadoBrisca): boolean {
  const ganadas = manosGanadas(e);
  const necesarias = manosNecesarias(e.config);
  return ganadas.some((g) => g >= necesarias) || e.resultadosManos.length >= e.config.manos;
}

/** Cartas que el asiento puede jugar, aplicando el arrastre si corresponde. */
function cartasJugables(e: EstadoBrisca, asiento: Asiento): readonly IdCarta[] {
  const mano = e.manos[asiento]!;
  if (!e.config.arrastreFinal || !mazoAgotado(e)) return mano;
  return cartasObligadas(mano, e.mesa, e.triunfo, { asiento, montarSobreCompanero: true });
}

function puedeCambiarMuestra(e: EstadoBrisca, asiento: Asiento): boolean {
  if (e.config.cambioMuestra === 'no' || e.muestra === null || e.mazo.length === 0) return false;
  if (e.config.cambioMuestra === 'trasGanarBaza' && e.bazas[asiento] === 0) return false;
  return e.manos[asiento]!.includes(cartaDeCambio(e.muestra));
}

/** Reparte una mano nueva: 3 cartas a cada uno empezando por el que sale, y la muestra. */
function nuevaMano(
  config: ConfigBrisca,
  azar: EstadoAzar,
  repartidor: Asiento,
  resultadosManos: readonly ResultadoMano[],
): EstadoBrisca {
  const { cartas, azar: azarSiguiente } = barajar(barajaBrisca(config), azar);
  const n = config.jugadores;
  const sale = (repartidor + 1) % n;
  const reparto = repartir(cartas, new Array<number>(n).fill(3));
  if (!reparto.ok) throw new Error(reparto.error);
  const manos = Array.from(
    { length: n },
    (_, asiento) => reparto.valor.manos[(asiento - sale + n) % n]!,
  );
  const [muestra, ...mazo] = reparto.valor.mazo as [IdCarta, ...IdCarta[]];
  return {
    config,
    azar: azarSiguiente,
    repartidor,
    mazo,
    muestra,
    triunfo: paloDe(muestra),
    manos,
    mesa: [],
    turno: sale,
    puntos: new Array<number>(n).fill(0),
    bazas: new Array<number>(n).fill(0),
    ultimaBaza: null,
    resultadosManos,
  };
}

function cerrarMano(e: EstadoBrisca): EstadoBrisca {
  const puntos = new Array<number>(numBandos(e.config)).fill(0);
  e.puntos.forEach((p, asiento) => (puntos[bandoSegun(e.config, asiento)]! += p));
  // Con 2 bandos es «más de 60»: los 120 puntos se reparten entre los dos.
  const ganador = e.config.alReves === true ? unicoMinimo(puntos) : unicoMaximo(puntos);
  const cerrado: EstadoBrisca = {
    ...e,
    resultadosManos: [...e.resultadosManos, { puntos, ganador }],
  };
  if (partidaTerminada(cerrado)) return cerrado;
  return nuevaMano(e.config, e.azar, siguiente(e, e.repartidor), cerrado.resultadosManos);
}

function resolverBaza(e: EstadoBrisca): EstadoBrisca {
  const ganador = cartaGanadora(e.mesa, e.triunfo).asiento;
  const valor = e.mesa.reduce((suma, j) => suma + puntosDe(j.carta), 0);
  const { manos, mazo, muestra } = robar(e.manos, e.mazo, e.muestra, ganador);
  const resuelto: EstadoBrisca = {
    ...e,
    manos,
    mazo,
    muestra,
    mesa: [],
    turno: ganador,
    puntos: e.puntos.map((p, a) => (a === ganador ? p + valor : p)),
    bazas: e.bazas.map((b, a) => (a === ganador ? b + 1 : b)),
    ultimaBaza: { cartas: e.mesa, ganador },
  };
  return manos.every((m) => m.length === 0) ? cerrarMano(resuelto) : resuelto;
}

// ── Juego ────────────────────────────────────────────────────────────────────

export const brisca: Juego<ConfigBrisca, EstadoBrisca, AccionBrisca, VistaBrisca> = {
  id: 'brisca',

  crear(config, semilla) {
    if (![2, 3, 4].includes(config.jugadores)) {
      return error('La Brisca se juega con 2 o 3 jugadores, o con 4 en parejas');
    }
    if (!['no', 'libre', 'trasGanarBaza'].includes(config.cambioMuestra)) {
      return error('Opción de cambio de muestra inválida');
    }
    if (typeof config.arrastreFinal !== 'boolean') return error('Opción de arrastre inválida');
    if (!Number.isInteger(config.manos) || config.manos < 1 || config.manos % 2 === 0) {
      return error('El número de manos debe ser un entero impar positivo');
    }
    const ciegas = config.ciegas === true;
    // A ciegas no se puede elegir el 7, ni obedecer el arrastre, ni hacer señas de lo que no se ve.
    const limpia: ConfigBrisca = {
      jugadores: config.jugadores,
      cambioMuestra: ciegas ? 'no' : config.cambioMuestra,
      arrastreFinal: ciegas ? false : config.arrastreFinal,
      manos: config.manos,
      ...(config.senas === true && config.jugadores === 4 && !ciegas && { senas: true }),
      ...(config.alReves === true && { alReves: true }),
      ...(ciegas && { ciegas: true }),
    };
    // Empieza repartiendo el último asiento, así sale el asiento 0.
    return ok(nuevaMano(limpia, crearAzar(semilla), limpia.jugadores - 1, []));
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (partidaTerminada(e) || asiento !== e.turno) return [];
    if (e.config.ciegas === true) {
      return e.manos[asiento]!.map((_, posicion) => ({ tipo: 'jugarCiega', posicion }));
    }
    const acciones: AccionBrisca[] = cartasJugables(e, asiento).map((carta) => ({
      tipo: 'jugar',
      carta,
    }));
    if (puedeCambiarMuestra(e, asiento)) acciones.push({ tipo: 'cambiarMuestra' });
    return acciones;
  },

  transicion(e, asiento, accion) {
    if (accion.tipo === 'cambiarMuestra') {
      const cambio = cartaDeCambio(e.muestra!);
      const manos = e.manos.map((m, a) =>
        a === asiento ? [...m.filter((c) => c !== cambio), e.muestra!] : m,
      );
      return { ...e, manos, muestra: cambio };
    }
    const carta = accion.tipo === 'jugar' ? accion.carta : e.manos[asiento]![accion.posicion]!;
    const manos = e.manos.map((m, a) => (a === asiento ? m.filter((c) => c !== carta) : m));
    const mesa = [...e.mesa, { asiento, carta }];
    const jugado = { ...e, manos, mesa };
    return mesa.length < e.config.jugadores
      ? { ...jugado, turno: siguiente(e, asiento) }
      : resolverBaza(jugado);
  },

  vistaDe(e, asiento) {
    return {
      config: e.config,
      asiento,
      miMano: asiento === null ? null : e.config.ciegas === true ? [] : [...e.manos[asiento]!],
      cartasEnMano: e.manos.map((m) => m.length),
      mazo: e.mazo.length,
      muestra: e.muestra,
      triunfo: e.triunfo,
      mesa: [...e.mesa],
      turno: partidaTerminada(e) ? null : e.turno,
      repartidor: e.repartidor,
      bazas: [...e.bazas],
      puntos: [...e.puntos],
      jugadas: cartasFuera(
        barajaBrisca(e.config),
        ...e.manos,
        e.mazo,
        e.muestra === null ? [] : [e.muestra],
        e.mesa.map((j) => j.carta),
      ),
      ultimaBaza: e.ultimaBaza,
      resultadosManos: [...e.resultadosManos],
      manosGanadas: manosGanadas(e),
      senas:
        e.config.senas === true && asiento !== null && !partidaTerminada(e)
          ? senasDe(e.manos[(asiento + 2) % 4]!, e.triunfo)
          : null,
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
          brisca.resultado(e),
          e.resultadosManos.length > 0 ? manosGanadas(e) : undefined,
          'mas',
          brisca.asientos(e),
        ),
};
