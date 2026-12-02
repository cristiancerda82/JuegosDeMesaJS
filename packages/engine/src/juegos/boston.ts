import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import {
  cartaDeId,
  cartasFuera,
  crearBaraja,
  type IdCarta,
  type PaloFrances,
} from '../baraja/cartas';
import { repartir } from '../baraja/repartir';
import type { CartaJugada } from '../motor/bazas';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';

// ── Tipos ────────────────────────────────────────────────────────────────────

export interface ConfigBoston {
  /** Manos jugadas de la partida (las que se vuelven a repartir porque todos pasan no cuentan). */
  readonly manos: 4 | 8 | 12;
}

export const CONFIG_BOSTON_POR_DEFECTO: ConfigBoston = { manos: 8 };

export const JUGADORES_BOSTON = 4;
/** Lo que pone en el plato el que reparte y cada uno de los demás cuando está vacío. */
export const POSTURA_REPARTIDOR_BOSTON = 8;
export const POSTURA_BOSTON = 4;
/** Bazas que se compromete a hacer quien pide solo; con sostén o independencia, 8. */
export const BAZAS_PIDO = 5;
export const BAZAS_OCHO = 8;
/** Lo que se cobra o se paga de cada uno con independencia, y con capote. */
export const FICHAS_INDEPENDENCIA = 10;
export const FICHAS_CAPOTE = 16;

export type DichoBoston = 'paso' | 'pido' | 'sostengo' | 'independencia';

export type ContratoBoston =
  | { readonly tipo: 'pido'; readonly declarante: Asiento; readonly sosten: Asiento | null }
  | { readonly tipo: 'independencia'; readonly declarante: Asiento };

export type FaseBoston = 'hablar' | 'bazas';

export type AccionBoston =
  { readonly tipo: DichoBoston } | { readonly tipo: 'jugar'; readonly carta: IdCarta };

export interface ResultadoManoBoston {
  readonly repartidor: Asiento;
  readonly triunfo: PaloFrances;
  readonly contrato: ContratoBoston;
  /** Los del bando del contrato. */
  readonly bando: readonly Asiento[];
  readonly bazas: readonly number[];
  /** Bazas del bando y las que tenía que hacer. */
  readonly bazasBando: number;
  readonly pedidas: number;
  readonly cumple: boolean;
  readonly capote: boolean;
  /** Fichas que gana (o pierde) cada uno en la mano, sin las posturas. */
  readonly fichasMano: readonly number[];
  /** El plato antes de liquidar y después. */
  readonly platoAntes: number;
  readonly platoTras: number;
  readonly saldosTras: readonly number[];
}

export interface EstadoBoston {
  readonly config: ConfigBoston;
  readonly azar: EstadoAzar;
  readonly repartidor: Asiento;
  /** Manos jugadas hasta ahora (sin las que se volvieron a repartir). */
  readonly manosJugadas: number;
  /** Veces que se ha vuelto a repartir la mano en curso porque todos pasaron. */
  readonly repartos: number;
  readonly manos: readonly (readonly IdCarta[])[];
  readonly triunfo: PaloFrances;
  /** La carta descubierta del triunfo, mientras siga en la mano del repartidor. */
  readonly cartaTriunfo: IdCarta | null;
  readonly fase: FaseBoston;
  readonly turno: Asiento;
  /** Lo que ha dicho cada uno en la mano; `null` si aún no ha hablado. */
  readonly dichos: readonly (DichoBoston | null)[];
  readonly contrato: ContratoBoston | null;
  readonly mesa: readonly CartaJugada[];
  readonly ultimaBaza: {
    readonly cartas: readonly CartaJugada[];
    readonly ganador: Asiento;
  } | null;
  readonly bazas: readonly number[];
  /** Palos de salida (efectivos) que cada jugador no siguió en esta mano: no le quedan. */
  readonly fallos: readonly (readonly PaloFrances[])[];
  readonly plato: number;
  readonly saldos: readonly number[];
  readonly resultadosManos: readonly ResultadoManoBoston[];
}

export interface VistaBoston {
  readonly config: ConfigBoston;
  readonly asiento: Asiento | null;
  readonly miMano: readonly IdCarta[] | null;
  readonly cartasEnMano: readonly number[];
  readonly repartidor: Asiento;
  readonly manosJugadas: number;
  readonly repartos: number;
  readonly triunfo: PaloFrances;
  readonly cartaTriunfo: IdCarta | null;
  readonly fase: FaseBoston;
  readonly turno: Asiento | null;
  readonly dichos: readonly (DichoBoston | null)[];
  readonly contrato: ContratoBoston | null;
  readonly mesa: readonly CartaJugada[];
  readonly ultimaBaza: EstadoBoston['ultimaBaza'];
  readonly bazas: readonly number[];
  /** Cartas ya jugadas en bazas de la mano, a la vista de todos cuando se jugaron. */
  readonly jugadas: readonly IdCarta[];
  readonly fallos: readonly (readonly PaloFrances[])[];
  readonly plato: number;
  readonly saldos: readonly number[];
  readonly resultadosManos: readonly ResultadoManoBoston[];
}

// ── Cartas ───────────────────────────────────────────────────────────────────

const CARTAS_EN_MANO = 13;
const BARAJA = crearBaraja('francesa52');

const siguiente = (a: Asiento) => (a + 1) % JUGADORES_BOSTON;
const paloNatural = (c: IdCarta) => cartaDeId(c)!.palo as PaloFrances;

/** El boston: la Jota de diamantes o, si el triunfo es diamantes, la de corazones. */
export const bostonDe = (triunfo: PaloFrances): IdCarta =>
  triunfo === 'diamantes' ? 'corazones-11' : 'diamantes-11';

/** Palo efectivo de una carta: el boston es un triunfo más. */
export const paloBoston = (c: IdCarta, triunfo: PaloFrances): PaloFrances =>
  c === bostonDe(triunfo) ? triunfo : paloNatural(c);

/** Rango para ganar bazas: el boston 15, el As 14 y del Rey al 2. */
export function rangoBoston(c: IdCarta, triunfo: PaloFrances): number {
  if (c === bostonDe(triunfo)) return 15;
  const v = cartaDeId(c)!.valor;
  return v === 1 ? 14 : v;
}

/** Carta que gana la baza: el triunfo más alto o, sin triunfos, la más alta del palo de salida. */
export function ganadoraBoston(mesa: readonly CartaJugada[], triunfo: PaloFrances): CartaJugada {
  const salida = paloBoston(mesa[0]!.carta, triunfo);
  const valor = (c: IdCarta) => {
    const p = paloBoston(c, triunfo);
    return p === triunfo
      ? 100 + rangoBoston(c, triunfo)
      : p === salida
        ? rangoBoston(c, triunfo)
        : 0;
  };
  return mesa.reduce((mejor, j) => (valor(j.carta) > valor(mejor.carta) ? j : mejor));
}

/** Cartas que se pueden jugar: las del palo de salida si se tienen; si no, cualquiera. */
export function cartasLegalesBoston(
  mano: readonly IdCarta[],
  mesa: readonly CartaJugada[],
  triunfo: PaloFrances,
): IdCarta[] {
  if (mesa.length === 0) return [...mano];
  const salida = paloBoston(mesa[0]!.carta, triunfo);
  const delPalo = mano.filter((c) => paloBoston(c, triunfo) === salida);
  return delPalo.length > 0 ? delPalo : [...mano];
}

/** Los del bando del contrato: el declarante y, si lo hay, su sostén. */
export const bandoBoston = (c: ContratoBoston): Asiento[] =>
  c.tipo === 'pido' && c.sosten !== null ? [c.declarante, c.sosten] : [c.declarante];

/** Bazas que tiene que hacer el bando. */
export const bazasPedidasBoston = (c: ContratoBoston): number =>
  c.tipo === 'pido' && c.sosten === null ? BAZAS_PIDO : BAZAS_OCHO;

/** Lo que puede decir un jugador con lo dicho hasta ahora. */
export function dichosPosiblesBoston(contrato: ContratoBoston | null): DichoBoston[] {
  if (contrato === null) return ['paso', 'pido', 'independencia'];
  if (contrato.tipo === 'independencia') return ['paso'];
  return contrato.sosten === null
    ? ['paso', 'sostengo', 'independencia']
    : ['paso', 'independencia'];
}

// ── Reglas ───────────────────────────────────────────────────────────────────

const partidaTerminada = (e: Pick<EstadoBoston, 'config' | 'manosJugadas'>) =>
  e.manosJugadas >= e.config.manos;

/**
 * Reparte una mano: 13 cartas a cada uno desde la izquierda del repartidor, y la última, la
 * suya, marca el triunfo. Si el plato está vacío, se ponen las posturas.
 */
function repartirMano(
  base: Omit<
    EstadoBoston,
    | 'manos'
    | 'triunfo'
    | 'cartaTriunfo'
    | 'fase'
    | 'turno'
    | 'dichos'
    | 'contrato'
    | 'mesa'
    | 'bazas'
    | 'fallos'
  >,
): EstadoBoston {
  const { cartas, azar } = barajar(BARAJA, base.azar);
  const reparto = repartir(cartas, new Array<number>(JUGADORES_BOSTON).fill(CARTAS_EN_MANO));
  if (!reparto.ok) throw new Error(reparto.error);
  const manos: IdCarta[][] = new Array<IdCarta[]>(JUGADORES_BOSTON);
  for (let k = 0; k < JUGADORES_BOSTON; k++) {
    manos[(base.repartidor + 1 + k) % JUGADORES_BOSTON] = reparto.valor.manos[k]!;
  }
  const cartaTriunfo = manos[base.repartidor]!.at(-1)!;
  const postura = base.plato === 0;
  return {
    ...base,
    azar,
    manos,
    triunfo: paloNatural(cartaTriunfo),
    cartaTriunfo,
    fase: 'hablar',
    turno: siguiente(base.repartidor),
    dichos: new Array<DichoBoston | null>(JUGADORES_BOSTON).fill(null),
    contrato: null,
    mesa: [],
    bazas: new Array<number>(JUGADORES_BOSTON).fill(0),
    fallos: Array.from({ length: JUGADORES_BOSTON }, () => []),
    plato: postura
      ? POSTURA_REPARTIDOR_BOSTON + (JUGADORES_BOSTON - 1) * POSTURA_BOSTON
      : base.plato,
    saldos: postura
      ? base.saldos.map(
          (s, a) => s - (a === base.repartidor ? POSTURA_REPARTIDOR_BOSTON : POSTURA_BOSTON),
        )
      : base.saldos,
  };
}

/** Reparte el plato (o lo que hay que poner) entre el bando: la ficha impar, al declarante. */
function aMedias(total: number, bando: readonly Asiento[]): Map<Asiento, number> {
  const partes = new Map<Asiento, number>();
  if (bando.length === 1) partes.set(bando[0]!, total);
  else {
    partes.set(bando[0]!, Math.ceil(total / 2));
    partes.set(bando[1]!, Math.floor(total / 2));
  }
  return partes;
}

/** Liquida la mano jugada y reparte la siguiente, salvo que la partida haya terminado. */
/** Lo que resulta de liquidar una mano: lo que gana cada uno, el plato y si se cumplió. */
export interface LiquidacionBoston {
  readonly bando: Asiento[];
  readonly bazasBando: number;
  readonly pedidas: number;
  readonly cumple: boolean;
  readonly capote: boolean;
  readonly fichasMano: number[];
  readonly platoTras: number;
}

/** Liquida un contrato con las bazas de cada uno y el plato (spec juego-boston). */
export function liquidarBoston(
  contrato: ContratoBoston,
  bazas: readonly number[],
  plato: number,
): LiquidacionBoston {
  const bando = bandoBoston(contrato);
  const bazasBando = bando.reduce((s, a) => s + bazas[a]!, 0);
  const pedidas = bazasPedidasBoston(contrato);
  const cumple = bazasBando >= pedidas;
  const capote = bazasBando === CARTAS_EN_MANO;
  const independencia = contrato.tipo === 'independencia';
  // Lo que paga cada defensor a cada jugador del bando (negativo: lo que cobra de él).
  const porPareja = cumple
    ? capote
      ? FICHAS_CAPOTE
      : independencia
        ? FICHAS_INDEPENDENCIA
        : bazasBando - pedidas
    : -(independencia ? FICHAS_INDEPENDENCIA : pedidas - bazasBando);
  const fichasMano = new Array<number>(JUGADORES_BOSTON).fill(0);
  for (let a = 0; a < JUGADORES_BOSTON; a++) {
    if (bando.includes(a)) continue;
    for (const b of bando) {
      fichasMano[b]! += porPareja;
      fichasMano[a]! -= porPareja;
    }
  }
  for (const [a, f] of aMedias(plato, bando)) fichasMano[a]! += cumple ? f : -f;
  return {
    bando,
    bazasBando,
    pedidas,
    cumple,
    capote,
    fichasMano,
    platoTras: cumple ? 0 : plato * 2,
  };
}

function cerrarMano(e: EstadoBoston): EstadoBoston {
  const contrato = e.contrato!;
  const { bando, bazasBando, pedidas, cumple, capote, fichasMano, platoTras } = liquidarBoston(
    contrato,
    e.bazas,
    e.plato,
  );
  const saldos = e.saldos.map((s, a) => s + fichasMano[a]!);
  const resultadosManos = [
    ...e.resultadosManos,
    {
      repartidor: e.repartidor,
      triunfo: e.triunfo,
      contrato,
      bando,
      bazas: [...e.bazas],
      bazasBando,
      pedidas,
      cumple,
      capote,
      fichasMano,
      platoAntes: e.plato,
      platoTras,
      saldosTras: saldos,
    },
  ];
  const cerrado: EstadoBoston = {
    ...e,
    manosJugadas: e.manosJugadas + 1,
    plato: platoTras,
    saldos,
    resultadosManos,
  };
  if (partidaTerminada(cerrado)) return { ...cerrado, mesa: [] };
  return repartirMano({ ...cerrado, repartidor: siguiente(e.repartidor), repartos: 0 });
}

function resolverBaza(e: EstadoBoston): EstadoBoston {
  const ganador = ganadoraBoston(e.mesa, e.triunfo).asiento;
  const resuelto: EstadoBoston = {
    ...e,
    mesa: [],
    turno: ganador,
    ultimaBaza: { cartas: e.mesa, ganador },
    bazas: e.bazas.map((b, a) => (a === ganador ? b + 1 : b)),
  };
  return resuelto.manos.every((m) => m.length === 0) ? cerrarMano(resuelto) : resuelto;
}

/** Aplica lo que dice un jugador; al hablar el cuarto, se juega o se vuelve a repartir. */
function hablar(e: EstadoBoston, asiento: Asiento, dicho: DichoBoston): EstadoBoston {
  const dichos = e.dichos.map((d, a) => (a === asiento ? dicho : d));
  const c = e.contrato;
  const contrato: ContratoBoston | null =
    dicho === 'pido'
      ? { tipo: 'pido', declarante: asiento, sosten: null }
      : dicho === 'sostengo' && c?.tipo === 'pido'
        ? { ...c, sosten: asiento }
        : dicho === 'independencia'
          ? { tipo: 'independencia', declarante: asiento }
          : c;
  const s: EstadoBoston = { ...e, dichos, contrato };
  if (dichos.some((d) => d === null)) return { ...s, turno: siguiente(asiento) };
  if (contrato === null) {
    // Todos pasan: el mismo repartidor vuelve a repartir, y el plato se queda como está.
    return repartirMano({ ...s, repartos: e.repartos + 1, ultimaBaza: null });
  }
  return { ...s, fase: 'bazas', turno: siguiente(e.repartidor), ultimaBaza: null };
}

// ── Juego ────────────────────────────────────────────────────────────────────

export const boston: Juego<ConfigBoston, EstadoBoston, AccionBoston, VistaBoston> = {
  id: 'boston',

  crear(config, semilla) {
    if (![4, 8, 12].includes(config.manos)) {
      return error('El Boston se juega a 4, 8 o 12 manos');
    }
    return ok(
      repartirMano({
        config: { manos: config.manos },
        azar: crearAzar(semilla),
        // Reparte el último asiento, así habla y sale primero el 0.
        repartidor: JUGADORES_BOSTON - 1,
        manosJugadas: 0,
        repartos: 0,
        ultimaBaza: null,
        plato: 0,
        saldos: new Array<number>(JUGADORES_BOSTON).fill(0),
        resultadosManos: [],
      }),
    );
  },

  asientos: () => JUGADORES_BOSTON,

  accionesLegales(e, asiento) {
    if (partidaTerminada(e) || asiento !== e.turno) return [];
    if (e.fase === 'hablar') return dichosPosiblesBoston(e.contrato).map((tipo) => ({ tipo }));
    return cartasLegalesBoston(e.manos[asiento]!, e.mesa, e.triunfo).map((carta) => ({
      tipo: 'jugar' as const,
      carta,
    }));
  },

  transicion(e, asiento, accion) {
    if (accion.tipo !== 'jugar') return hablar(e, asiento, accion.tipo);
    const manos = e.manos.map((m, a) => (a === asiento ? m.filter((c) => c !== accion.carta) : m));
    const mesa = [...e.mesa, { asiento, carta: accion.carta }];
    const salida = paloBoston(mesa[0]!.carta, e.triunfo);
    const falla = paloBoston(accion.carta, e.triunfo) !== salida;
    const jugado: EstadoBoston = {
      ...e,
      manos,
      mesa,
      cartaTriunfo: accion.carta === e.cartaTriunfo ? null : e.cartaTriunfo,
      fallos:
        falla && !e.fallos[asiento]!.includes(salida)
          ? e.fallos.map((f, a) => (a === asiento ? [...f, salida] : f))
          : e.fallos,
    };
    return mesa.length < JUGADORES_BOSTON
      ? { ...jugado, turno: siguiente(asiento) }
      : resolverBaza(jugado);
  },

  vistaDe(e, asiento) {
    return {
      config: e.config,
      asiento,
      miMano: asiento === null ? null : [...e.manos[asiento]!],
      cartasEnMano: e.manos.map((m) => m.length),
      repartidor: e.repartidor,
      manosJugadas: e.manosJugadas,
      repartos: e.repartos,
      triunfo: e.triunfo,
      cartaTriunfo: e.cartaTriunfo,
      fase: e.fase,
      turno: partidaTerminada(e) ? null : e.turno,
      dichos: [...e.dichos],
      contrato: e.contrato,
      mesa: [...e.mesa],
      ultimaBaza: e.ultimaBaza,
      bazas: [...e.bazas],
      jugadas: cartasFuera(
        BARAJA,
        ...e.manos,
        e.mesa.map((j) => j.carta),
      ),
      fallos: e.fallos.map((f) => [...f]),
      plato: e.plato,
      saldos: [...e.saldos],
      resultadosManos: [...e.resultadosManos],
    };
  },

  resultado(e): Fin | null {
    if (!partidaTerminada(e)) return null;
    const maximo = Math.max(...e.saldos);
    const ganadores = e.saldos.flatMap((s, a) => (s === maximo ? [a] : []));
    return { ganadores, empate: ganadores.length > 1, puntos: [...e.saldos] };
  },
  finAnticipado: (e) =>
    anticipado(
      boston.resultado(e),
      e.resultadosManos.at(-1)?.saldosTras,
      'mas',
      boston.asientos(e),
    ),
};
