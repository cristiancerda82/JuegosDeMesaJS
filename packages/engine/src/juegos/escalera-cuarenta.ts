import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import { repartir } from '../baraja/repartir';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';
import {
  anadidosCuarenta,
  aplicarJugadaCuarenta,
  bajadasCuarenta,
  cambiosCuarenta,
  cartasCombinacionCuarenta,
  mejorBajadaCuarenta,
  MINIMO_TIRAR,
  puntosCombinacionCuarenta,
  puntosEnManoCuarenta,
  puntosNumeroCuarenta,
  type CombinacionCuarenta,
  type JugadaEscaleraCuarenta,
  type NuevaCombinacionCuarenta,
} from './escalera-cuarenta-combinaciones';
import {
  cartasRemigio,
  claveRemigio,
  esComodinRemigio,
  numeroRemigio,
  type CartaRemigio,
} from './remigio-combinaciones';

export * from './escalera-cuarenta-combinaciones';

// ── Tipos ────────────────────────────────────────────────────────────────────

export interface ConfigEscaleraCuarenta {
  /** De 2 a 4 jugadores, cada uno por su cuenta. */
  readonly jugadores: 2 | 3 | 4;
}

export const CONFIG_ESCALERA_CUARENTA_POR_DEFECTO: ConfigEscaleraCuarenta = { jugadores: 2 };

/** Cartas que recibe cada jugador. */
export const CARTAS_MANO_CUARENTA = 13;
/** Quien pasa de estos puntos queda eliminado. */
export const LIMITE_CUARENTA = 101;
/** Lo que se apunta quien cierra. */
export const PUNTOS_CIERRE_CUARENTA = -10;
/** Veces que se puede rehacer el mazo en una mano; a la siguiente, la mano se anula. */
export const REHECHOS_MAXIMOS_CUARENTA = 2;

export type FaseEscaleraCuarenta = 'robar' | 'bajar';

export type AccionEscaleraCuarenta =
  | { readonly tipo: 'robarMazo' }
  | { readonly tipo: 'robarMonton' }
  | { readonly tipo: 'bajar'; readonly combinacion: NuevaCombinacionCuarenta }
  | {
      readonly tipo: 'anadir';
      readonly combinacion: number;
      readonly carta: CartaRemigio;
      readonly puesto?: number;
    }
  | { readonly tipo: 'cambiar'; readonly combinacion: number; readonly carta: CartaRemigio }
  /** Devuelve a la mano las combinaciones bajadas en el turno sin llegar a tirar. */
  | { readonly tipo: 'retirar' }
  | { readonly tipo: 'descartar'; readonly carta: CartaRemigio };

export interface ResultadoManoEscaleraCuarenta {
  readonly repartidor: Asiento;
  /** Quien cerró; `null` si la mano se anuló sin cierre (mazo rehecho demasiadas veces). */
  readonly cerro: Asiento | null;
  /** Cartas que le quedaron a cada uno (vacía para quien cerró y para los eliminados). */
  readonly manos: readonly (readonly CartaRemigio[])[];
  readonly puntosMano: readonly number[];
  readonly totalesTras: readonly number[];
  readonly eliminadosTras: readonly boolean[];
}

export interface EstadoEscaleraCuarenta {
  readonly config: ConfigEscaleraCuarenta;
  readonly azar: EstadoAzar;
  readonly repartidor: Asiento;
  readonly numeroMano: number;
  readonly manos: readonly (readonly CartaRemigio[])[];
  /** Cartas boca abajo; se roba la primera. */
  readonly mazo: readonly CartaRemigio[];
  /** Descartes; la de arriba es la última. */
  readonly monton: readonly CartaRemigio[];
  readonly combinaciones: readonly CombinacionCuarenta[];
  readonly siguienteId: number;
  readonly turno: Asiento;
  readonly fase: FaseEscaleraCuarenta;
  /** Quién ha tirado ya en la mano. */
  readonly tirado: readonly boolean[];
  /** Combinaciones bajadas en este turno por quien aún no ha tirado. */
  readonly provisionales: readonly number[];
  /**
   * La carta que el jugador del turno cogió del montón: tiene que ponerla en la mesa en este
   * turno, y sin haber tirado, tirando con ella. Va la primera de su mano.
   */
  readonly obligada: CartaRemigio | null;
  /** Veces que se ha rehecho el mazo con el montón en esta mano. */
  readonly rehechos: number;
  readonly puntos: readonly number[];
  readonly eliminados: readonly boolean[];
  readonly resultadosManos: readonly ResultadoManoEscaleraCuarenta[];
  /** Lo último que hizo un jugador, para los avisos de la mesa. */
  readonly ultimaAccion: {
    readonly asiento: Asiento;
    readonly tipo: AccionEscaleraCuarenta['tipo'];
    readonly carta: CartaRemigio | null;
  } | null;
}

export interface VistaEscaleraCuarenta {
  readonly config: ConfigEscaleraCuarenta;
  readonly asiento: Asiento | null;
  readonly miMano: readonly CartaRemigio[] | null;
  readonly cartasEnMano: readonly number[];
  readonly mazo: number;
  readonly monton: readonly CartaRemigio[];
  readonly combinaciones: readonly CombinacionCuarenta[];
  readonly siguienteId: number;
  readonly repartidor: Asiento;
  readonly numeroMano: number;
  readonly turno: Asiento | null;
  readonly fase: FaseEscaleraCuarenta;
  readonly tirado: readonly boolean[];
  readonly provisionales: readonly number[];
  readonly obligada: CartaRemigio | null;
  readonly rehechos: number;
  readonly puntos: readonly number[];
  readonly eliminados: readonly boolean[];
  readonly resultadosManos: readonly ResultadoManoEscaleraCuarenta[];
  readonly ultimaAccion: EstadoEscaleraCuarenta['ultimaAccion'];
}

// ── Reglas ───────────────────────────────────────────────────────────────────

function siguienteActivo(e: Pick<EstadoEscaleraCuarenta, 'eliminados'>, asiento: Asiento): Asiento {
  const n = e.eliminados.length;
  for (let i = 1; i <= n; i++) {
    const a = (asiento + i) % n;
    if (!e.eliminados[a]) return a;
  }
  return asiento;
}

const partidaTerminada = (e: Pick<EstadoEscaleraCuarenta, 'eliminados'>) =>
  e.eliminados.filter((x) => !x).length <= 1;

/** Puntos de las combinaciones provisionales de la mesa. */
export function puntosProvisionalesCuarenta(
  e: Pick<EstadoEscaleraCuarenta, 'combinaciones' | 'provisionales'>,
): number {
  return e.combinaciones
    .filter((c) => e.provisionales.includes(c.id))
    .reduce((s, c) => s + puntosCombinacionCuarenta(c), 0);
}

/** Quien no ha tirado puede coger esta carta del montón: con ella llega a tirar, usándola. */
export function puedeTirarConCuarenta(mano: readonly CartaRemigio[], carta: CartaRemigio): boolean {
  const cartas = [carta, ...mano];
  // Cota rápida: lo más que pueden valer las cartas que entran en alguna combinación.
  const enAlguna = new Set(bajadasCuarenta(cartas).flatMap(cartasCombinacionCuarenta));
  const cota = [...enAlguna].reduce(
    (s, c) => s + (esComodinRemigio(c) ? 11 : puntosNumeroCuarenta(numeroRemigio(c))),
    0,
  );
  return cota >= MINIMO_TIRAR && mejorBajadaCuarenta(cartas, 1, carta).puntos >= MINIMO_TIRAR;
}

/** Quien ha tirado puede coger esta carta del montón: la puede poner en la mesa ya. */
export function sePuedeUsarCuarenta(
  mano: readonly CartaRemigio[],
  carta: CartaRemigio,
  mesa: readonly CombinacionCuarenta[],
): boolean {
  const cartas = [carta, ...mano];
  return (
    bajadasCuarenta(cartas).some((b) => {
      const usadas = cartasCombinacionCuarenta(b);
      return usadas.includes(carta) && usadas.length < cartas.length;
    }) ||
    anadidosCuarenta(cartas, mesa).some((j) => j.tipo === 'anadir' && j.carta === carta) ||
    cambiosCuarenta(cartas, mesa).some((j) => j.tipo === 'cambiar' && j.carta === carta)
  );
}

/** Las cartas de la mano que una acción pone en la mesa. */
const ponen = (a: AccionEscaleraCuarenta): readonly CartaRemigio[] =>
  a.tipo === 'bajar'
    ? cartasCombinacionCuarenta(a.combinacion)
    : a.tipo === 'anadir' || a.tipo === 'cambiar'
      ? [a.carta]
      : [];

/** Reparte una mano: 13 cartas a cada uno que sigue, y la primera del mazo al montón. */
function nuevaMano(
  base: Pick<
    EstadoEscaleraCuarenta,
    'config' | 'azar' | 'repartidor' | 'numeroMano' | 'puntos' | 'eliminados' | 'resultadosManos'
  >,
): EstadoEscaleraCuarenta {
  const n = base.config.jugadores;
  const { cartas, azar } = barajar(cartasRemigio(true), base.azar);
  const mano = siguienteActivo(base, base.repartidor);
  const orden: Asiento[] = [];
  for (let a = mano; ; a = siguienteActivo(base, a)) {
    orden.push(a);
    if (a === base.repartidor) break;
  }
  const reparto = repartir(
    cartas,
    orden.map(() => CARTAS_MANO_CUARENTA),
  );
  if (!reparto.ok) throw new Error(reparto.error);
  const manos: CartaRemigio[][] = Array.from({ length: n }, () => []);
  orden.forEach((a, i) => (manos[a] = reparto.valor.manos[i]!));
  const [primera, ...mazo] = reparto.valor.mazo as [CartaRemigio, ...CartaRemigio[]];
  return {
    ...base,
    azar,
    manos,
    mazo,
    monton: [primera],
    combinaciones: [],
    siguienteId: 0,
    turno: mano,
    fase: 'robar',
    tirado: new Array<boolean>(n).fill(false),
    provisionales: [],
    obligada: null,
    rehechos: 0,
    ultimaAccion: null,
  };
}

/**
 * Cierra la mano: quien cierra se apunta −10 y los demás sus cartas; elimina a quien pasa de 101 y
 * reparte la siguiente. Con `cerro` a `null` la mano se anula y nadie suma.
 */
function cerrarMano(e: EstadoEscaleraCuarenta, cerro: Asiento | null): EstadoEscaleraCuarenta {
  const puntosMano = e.manos.map((m, a) =>
    cerro === null || e.eliminados[a]
      ? 0
      : a === cerro
        ? PUNTOS_CIERRE_CUARENTA
        : m.reduce((s, c) => s + puntosEnManoCuarenta(c), 0),
  );
  const puntos = e.puntos.map((p, a) => p + puntosMano[a]!);
  const eliminados = e.eliminados.map((x, a) => x || puntos[a]! > LIMITE_CUARENTA);
  const resultadosManos = [
    ...e.resultadosManos,
    {
      repartidor: e.repartidor,
      cerro,
      manos: e.manos.map((m, a) => (a === cerro || e.eliminados[a] ? [] : [...m])),
      puntosMano,
      totalesTras: puntos,
      eliminadosTras: eliminados,
    },
  ];
  const cerrado: EstadoEscaleraCuarenta = { ...e, puntos, eliminados, resultadosManos };
  if (partidaTerminada(cerrado)) return cerrado;
  return nuevaMano({
    ...cerrado,
    numeroMano: e.numeroMano + 1,
    repartidor: siguienteActivo(cerrado, e.repartidor),
  });
}

/** Pasa el turno al siguiente que sigue en la partida. */
function pasarTurno(e: EstadoEscaleraCuarenta): EstadoEscaleraCuarenta {
  return {
    ...e,
    turno: siguienteActivo(e, e.turno),
    fase: 'robar',
    provisionales: [],
    obligada: null,
  };
}

/** Una carta de cada clase de la mano (las copias son iguales). */
function unaPorClase(mano: readonly CartaRemigio[]): CartaRemigio[] {
  const vistas = new Set<string>();
  return mano.filter((c) => {
    if (vistas.has(claveRemigio(c))) return false;
    vistas.add(claveRemigio(c));
    return true;
  });
}

const comoJugada = (a: AccionEscaleraCuarenta): JugadaEscaleraCuarenta =>
  a as JugadaEscaleraCuarenta;

// ── Juego ────────────────────────────────────────────────────────────────────

export const escaleraACuarenta: Juego<
  ConfigEscaleraCuarenta,
  EstadoEscaleraCuarenta,
  AccionEscaleraCuarenta,
  VistaEscaleraCuarenta
> = {
  id: 'escaleraCuarenta',

  crear(config, semilla) {
    if (![2, 3, 4].includes(config.jugadores)) {
      return error('La Escalera a cuarenta se juega de 2 a 4 jugadores');
    }
    const limpia: ConfigEscaleraCuarenta = { jugadores: config.jugadores };
    const n = limpia.jugadores;
    // Empieza repartiendo el último asiento, así empieza el asiento 0.
    return ok(
      nuevaMano({
        config: limpia,
        azar: crearAzar(semilla),
        repartidor: n - 1,
        numeroMano: 0,
        puntos: new Array<number>(n).fill(0),
        eliminados: new Array<boolean>(n).fill(false),
        resultadosManos: [],
      }),
    );
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (partidaTerminada(e) || asiento !== e.turno) return [];
    const mano = e.manos[asiento]!;
    const tirado = e.tirado[asiento]!;
    if (e.fase === 'robar') {
      // Robar del mazo siempre se puede: sin mazo ni montón para rehacerlo, la mano se anula.
      const acciones: AccionEscaleraCuarenta[] = [{ tipo: 'robarMazo' }];
      const arriba = e.monton.at(-1);
      const puede =
        arriba !== undefined &&
        (tirado
          ? sePuedeUsarCuarenta(mano, arriba, e.combinaciones)
          : puedeTirarConCuarenta(mano, arriba));
      if (puede) {
        acciones.push({ tipo: 'robarMonton' });
      }
      return acciones;
    }
    // Siempre tiene que quedar una carta para descartar.
    const acciones: AccionEscaleraCuarenta[] = bajadasCuarenta(mano)
      .filter((b) => cartasCombinacionCuarenta(b).length < mano.length)
      .map((combinacion) => ({ tipo: 'bajar' as const, combinacion }));
    if (tirado) {
      if (mano.length >= 2) acciones.push(...anadidosCuarenta(mano, e.combinaciones));
      acciones.push(...cambiosCuarenta(mano, e.combinaciones));
    }
    // La carta cogida del montón se pone en la mesa antes de nada más.
    // (Si no hubiera forma de ponerla, cosa que en una partida no pasa pero sí en un estado
    // reconstruido, deja de obligar.)
    const pendiente = e.obligada !== null && mano.includes(e.obligada) ? e.obligada : null;
    const conElla = pendiente === null ? [] : acciones.filter((a) => ponen(a).includes(pendiente));
    const obligada = conElla.length > 0 ? pendiente : null;
    const jugadas = obligada === null ? acciones : conElla;
    if (!tirado && e.provisionales.length > 0) jugadas.push({ tipo: 'retirar' });
    if (obligada === null && (tirado || e.provisionales.length === 0)) {
      for (const carta of unaPorClase(mano)) jugadas.push({ tipo: 'descartar', carta });
    }
    return jugadas;
  },

  transicion(e, asiento, accion) {
    const hecho = (
      s: EstadoEscaleraCuarenta,
      carta: CartaRemigio | null = null,
    ): EstadoEscaleraCuarenta => ({
      ...s,
      ultimaAccion: { asiento, tipo: accion.tipo, carta },
    });
    switch (accion.tipo) {
      case 'robarMazo': {
        let s = e;
        if (s.mazo.length === 0) {
          // Una mano en la que nadie cierra no termina nunca: a la tercera, se anula.
          if (s.rehechos >= REHECHOS_MAXIMOS_CUARENTA || s.monton.length <= 1) {
            return cerrarMano(e, null);
          }
          const { cartas, azar } = barajar(s.monton.slice(0, -1), s.azar);
          s = { ...s, azar, mazo: cartas, monton: s.monton.slice(-1), rehechos: s.rehechos + 1 };
        }
        const [carta, ...mazo] = s.mazo as [CartaRemigio, ...CartaRemigio[]];
        const manos = s.manos.map((m, a) => (a === asiento ? [...m, carta] : m));
        return hecho({ ...s, mazo, manos, fase: 'bajar' });
      }
      case 'robarMonton': {
        const carta = e.monton.at(-1)!;
        // La primera de la mano, así las jugadas que la usan la ponen a ella y no a su copia.
        const manos = e.manos.map((m, a) => (a === asiento ? [carta, ...m] : m));
        return hecho(
          { ...e, monton: e.monton.slice(0, -1), manos, fase: 'bajar', obligada: carta },
          carta,
        );
      }
      case 'bajar':
      case 'anadir':
      case 'cambiar': {
        const tras = aplicarJugadaCuarenta(e.manos[asiento]!, e.combinaciones, comoJugada(accion), {
          id: e.siguienteId,
          duenio: asiento,
        });
        let s: EstadoEscaleraCuarenta = {
          ...e,
          manos: e.manos.map((m, a) => (a === asiento ? tras.mano : m)),
          combinaciones: tras.combinaciones,
          siguienteId: accion.tipo === 'bajar' ? e.siguienteId + 1 : e.siguienteId,
        };
        if (accion.tipo === 'bajar' && !e.tirado[asiento]) {
          s = { ...s, provisionales: [...e.provisionales, e.siguienteId] };
          // En cuanto lo bajado en el turno llega a 40, ha tirado.
          if (puntosProvisionalesCuarenta(s) >= MINIMO_TIRAR) {
            s = {
              ...s,
              tirado: s.tirado.map((t, a) => t || a === asiento),
              provisionales: [],
            };
          }
        }
        // La carta del montón ya está en la mesa: tras tirar, ya no vuelve a obligar (aunque
        // vuelva a la mano, como un comodín cambiado); sin tirar, retirarla la devuelve.
        if (s.obligada !== null && s.tirado[asiento] && !s.manos[asiento]!.includes(s.obligada)) {
          s = { ...s, obligada: null };
        }
        return hecho(s, accion.tipo === 'bajar' ? null : accion.carta);
      }
      case 'retirar': {
        const vuelven = e.combinaciones
          .filter((c) => e.provisionales.includes(c.id))
          .flatMap((c) => cartasCombinacionCuarenta(c));
        // La carta del montón vuelve a ser la primera de la mano.
        const delante = vuelven.filter((c) => c === e.obligada);
        const detras = vuelven.filter((c) => c !== e.obligada);
        return hecho({
          ...e,
          manos: e.manos.map((m, a) => (a === asiento ? [...delante, ...m, ...detras] : m)),
          combinaciones: e.combinaciones.filter((c) => !e.provisionales.includes(c.id)),
          provisionales: [],
        });
      }
      case 'descartar': {
        const manos = e.manos.map((m, a) =>
          a === asiento ? m.filter((c) => c !== accion.carta) : m,
        );
        const s = hecho({ ...e, manos, monton: [...e.monton, accion.carta] }, accion.carta);
        if (manos[asiento]!.length === 0) return cerrarMano(s, asiento);
        return pasarTurno(s);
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
      monton: [...e.monton],
      combinaciones: [...e.combinaciones],
      siguienteId: e.siguienteId,
      repartidor: e.repartidor,
      numeroMano: e.numeroMano,
      turno: partidaTerminada(e) ? null : e.turno,
      fase: e.fase,
      tirado: [...e.tirado],
      provisionales: [...e.provisionales],
      obligada: e.obligada,
      rehechos: e.rehechos,
      puntos: [...e.puntos],
      eliminados: [...e.eliminados],
      resultadosManos: [...e.resultadosManos],
      ultimaAccion: e.ultimaAccion,
    };
  },

  resultado(e): Fin | null {
    if (!partidaTerminada(e)) return null;
    const ganadores = e.eliminados.flatMap((x, a) => (x ? [] : [a]));
    return { ganadores, empate: false, puntos: [...e.puntos] };
  },
  finAnticipado: (e) =>
    anticipado(
      escaleraACuarenta.resultado(e),
      e.resultadosManos.at(-1)?.totalesTras,
      'menos',
      escaleraACuarenta.asientos(e),
    ),
};
