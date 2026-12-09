import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import { crearBaraja, type IdCarta, type PaloEspanol } from '../baraja/cartas';
import { repartir } from '../baraja/repartir';
import { cartaGanadora, cartasObligadas, paloDe, type CartaJugada } from '../motor/bazas';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';

/**
 * Tomate (design, decisiones 1-3): el antepasado del Julepe, con 3 cartas y 3 bazas. Quien da
 * puede tomar la muestra a ciegas, y si juega uno solo, los que pasaron pueden tomar la baceta.
 * Quien juega y no hace ninguna baza se lleva «tomate» y paga el plato.
 */

// ── Tipos ────────────────────────────────────────────────────────────────────

export const MANOS_TOMATE = [6, 12, 20] as const;

export interface ConfigTomate {
  /** De 3 a 6 jugadores, cada uno por su cuenta. */
  readonly jugadores: 3 | 4 | 5 | 6;
  /** Manos que dura la partida. */
  readonly manos: (typeof MANOS_TOMATE)[number];
  /** La baceta se juega para la mesa (no cobra ni paga) o para sí (como un jugador más). */
  readonly baceta: 'mesa' | 'propia';
}

export const CONFIG_TOMATE_POR_DEFECTO: ConfigTomate = { jugadores: 5, manos: 12, baceta: 'mesa' };

/** Fichas con las que empieza cada jugador. */
export const FICHAS_INICIALES_TOMATE = 30;
/** Fichas que pone quien da en el plato al empezar cada mano. */
export const PUESTA_TOMATE = 3;
/** Cartas por jugador y bazas por mano. */
export const CARTAS_TOMATE = 3;

export type FaseTomate = 'muestra' | 'descartar' | 'decidir' | 'baceta' | 'jugar';

export type AccionTomate =
  | { readonly tipo: 'tomarMuestra' }
  | { readonly tipo: 'mirar' }
  /** Quien tomó la muestra se descarta de una de sus 4 cartas. */
  | { readonly tipo: 'descartar'; readonly carta: IdCarta }
  | { readonly tipo: 'jugar' }
  | { readonly tipo: 'pasar' }
  | { readonly tipo: 'tomarBaceta' }
  | { readonly tipo: 'dejarBaceta' }
  | { readonly tipo: 'carta'; readonly carta: IdCarta };

/** Cómo terminó la mano: nadie jugó, nadie tomó la baceta o se jugaron las bazas. */
export type FinManoTomate = 'nadie' | 'sinBaceta' | 'bazas';

export interface ResultadoManoTomate {
  readonly repartidor: Asiento;
  readonly fin: FinManoTomate;
  /** Quién jugó la mano (`null`: eliminado). */
  readonly juega: readonly (boolean | null)[];
  readonly tomoMuestra: boolean;
  readonly baceta: Asiento | null;
  readonly bazas: readonly number[];
  /** Lo que valía el plato al repartir. */
  readonly platoMano: number;
  readonly cobrado: readonly number[];
  /** El tomate que pagó cada uno. */
  readonly tomate: readonly number[];
  readonly fichasTras: readonly number[];
  readonly eliminadosTras: readonly boolean[];
}

interface Baza {
  readonly cartas: readonly CartaJugada[];
  readonly ganador: Asiento;
}

export interface EstadoTomate {
  readonly config: ConfigTomate;
  readonly azar: EstadoAzar;
  /** Manos ya terminadas. */
  readonly numeroMano: number;
  readonly repartidor: Asiento;
  readonly manos: readonly (readonly IdCarta[])[];
  /** Cartas sin repartir, boca abajo; la baceta son las 3 primeras. */
  readonly mazo: readonly IdCarta[];
  /** La muestra boca arriba; `null` si la tomó quien da. */
  readonly muestra: IdCarta | null;
  readonly triunfo: PaloEspanol;
  readonly tomoMuestra: boolean;
  /** La muestra que tomó quien da: todos saben que la tiene mientras no la juegue o la suelte. */
  readonly muestraTomada: IdCarta | null;
  /** Las cartas que ya no juegan, boca abajo: la descartada y la mano de quien toma la baceta. */
  readonly descartes: readonly IdCarta[];
  readonly fase: FaseTomate;
  readonly turno: Asiento;
  /** Quién juega la mano: `null` si no ha decidido o está eliminado. */
  readonly juega: readonly (boolean | null)[];
  /** Quien tomó la baceta. */
  readonly baceta: Asiento | null;
  readonly mesa: readonly CartaJugada[];
  readonly bazasJugadas: readonly Baza[];
  readonly bazas: readonly number[];
  readonly plato: number;
  /** Lo que valía el plato al repartir: fija el valor de la baza y del tomate. */
  readonly platoMano: number;
  readonly fichas: readonly number[];
  readonly eliminados: readonly boolean[];
  readonly resultadosManos: readonly ResultadoManoTomate[];
  /** La última baza jugada, aunque sea de la mano anterior: se ve mientras se recoge. */
  readonly ultimaBaza: Baza | null;
}

export interface VistaTomate {
  readonly config: ConfigTomate;
  readonly asiento: Asiento | null;
  readonly miMano: readonly IdCarta[] | null;
  readonly cartasEnMano: readonly number[];
  /** Cartas que quedan en el mazo. */
  readonly mazo: number;
  readonly muestra: IdCarta | null;
  readonly triunfo: PaloEspanol;
  readonly tomoMuestra: boolean;
  /** La muestra que tomó quien da, mientras siga en su mano. */
  readonly muestraEnMano: IdCarta | null;
  readonly repartidor: Asiento;
  readonly mano: Asiento;
  readonly fase: FaseTomate;
  readonly turno: Asiento | null;
  readonly juega: readonly (boolean | null)[];
  readonly baceta: Asiento | null;
  readonly mesa: readonly CartaJugada[];
  readonly bazasJugadas: readonly Baza[];
  readonly bazas: readonly number[];
  readonly ultimaBaza: Baza | null;
  readonly plato: number;
  readonly platoMano: number;
  readonly fichas: readonly number[];
  readonly eliminados: readonly boolean[];
  readonly numeroMano: number;
  readonly resultadosManos: readonly ResultadoManoTomate[];
}

// ── Reglas ───────────────────────────────────────────────────────────────────

/** El siguiente asiento tras `asiento` que cumple `vale` (vuelve a empezar al final). */
function siguienteQue(asiento: Asiento, n: number, vale: (a: Asiento) => boolean): Asiento {
  for (let i = 1; i <= n; i++) {
    const a = (asiento + i) % n;
    if (vale(a)) return a;
  }
  return asiento;
}

const activo = (e: Pick<EstadoTomate, 'eliminados'>) => (a: Asiento) => !e.eliminados[a];
const jugando = (e: Pick<EstadoTomate, 'juega'>) => (a: Asiento) => e.juega[a] === true;

export const manoTomate = (e: Pick<EstadoTomate, 'repartidor' | 'eliminados' | 'config'>) =>
  siguienteQue(e.repartidor, e.config.jugadores, activo(e));

/** Los asientos activos desde la mano hasta quien da. */
function ordenDeMano(e: Pick<EstadoTomate, 'repartidor' | 'eliminados' | 'config'>): Asiento[] {
  const orden: Asiento[] = [];
  for (let a = manoTomate(e); ; a = siguienteQue(a, e.config.jugadores, activo(e))) {
    orden.push(a);
    if (a === e.repartidor) return orden;
  }
}

const activos = (e: Pick<EstadoTomate, 'eliminados'>) => e.eliminados.filter((x) => !x).length;

function partidaTerminada(e: EstadoTomate): boolean {
  return e.numeroMano >= e.config.manos || activos(e) <= 1;
}

/** Bazas que necesita para no llevarse tomate: 2 quien tomó la muestra, 1 los demás. */
export const bazasMinimasTomate = (
  e: Pick<EstadoTomate, 'repartidor' | 'tomoMuestra'>,
  asiento: Asiento,
) => (asiento === e.repartidor && e.tomoMuestra ? 2 : 1);

/** Si quien tomó la baceta la juega para la mesa: ni cobra ni paga. */
const paraLaMesa = (e: Pick<EstadoTomate, 'config' | 'baceta'>, asiento: Asiento) =>
  e.config.baceta === 'mesa' && e.baceta === asiento;

type Base = Pick<
  EstadoTomate,
  | 'config'
  | 'azar'
  | 'numeroMano'
  | 'repartidor'
  | 'plato'
  | 'fichas'
  | 'eliminados'
  | 'resultadosManos'
  | 'ultimaBaza'
>;

/** Reparte una mano: la puesta de quien da, 3 cartas a cada activo y la muestra a la vista. */
function nuevaMano(base: Base): EstadoTomate {
  const n = base.config.jugadores;
  const { cartas, azar } = barajar(crearBaraja('espanola40'), base.azar);
  const orden = ordenDeMano(base);
  const reparto = repartir(
    cartas,
    orden.map(() => CARTAS_TOMATE),
  );
  if (!reparto.ok) throw new Error(reparto.error);
  const manos: IdCarta[][] = Array.from({ length: n }, () => []);
  orden.forEach((a, i) => (manos[a] = reparto.valor.manos[i]!));
  const [muestra, ...mazo] = reparto.valor.mazo;
  const puesta = Math.min(PUESTA_TOMATE, base.fichas[base.repartidor]!);
  const plato = base.plato + puesta;
  return {
    ...base,
    azar,
    manos,
    mazo,
    muestra: muestra!,
    triunfo: paloDe(muestra!),
    tomoMuestra: false,
    muestraTomada: null,
    descartes: [],
    fase: 'muestra',
    turno: base.repartidor,
    juega: new Array<boolean | null>(n).fill(null),
    baceta: null,
    mesa: [],
    bazasJugadas: [],
    bazas: new Array<number>(n).fill(0),
    fichas: base.fichas.map((f, a) => (a === base.repartidor ? f - puesta : f)),
    plato,
    platoMano: plato,
  };
}

/** Cierra la mano: cobro por bazas, tomates, eliminados, y la mano siguiente o el fin. */
function cerrarMano(e: EstadoTomate, fin: FinManoTomate): EstadoTomate {
  const n = e.config.jugadores;
  const valorBaza = Math.floor(e.platoMano / CARTAS_TOMATE);
  const cobrado = new Array<number>(n).fill(0);
  const tomates = new Array<number>(n).fill(0);
  let plato = e.plato;
  if (fin === 'sinBaceta') {
    const solo = e.juega.findIndex((j) => j === true);
    cobrado[solo] = plato;
    plato = 0;
  } else if (fin === 'bazas') {
    for (let a = 0; a < n; a++) {
      if (e.juega[a] !== true || paraLaMesa(e, a)) continue;
      cobrado[a] = e.bazas[a]! * valorBaza;
      plato -= cobrado[a]!;
    }
  }
  let fichas = e.fichas.map((f, a) => f + cobrado[a]!);
  if (fin === 'bazas') {
    for (let a = 0; a < n; a++) {
      if (e.juega[a] !== true || paraLaMesa(e, a)) continue;
      if (e.bazas[a]! >= bazasMinimasTomate(e, a)) continue;
      tomates[a] = Math.min(e.platoMano, fichas[a]!);
      plato += tomates[a]!;
    }
    fichas = fichas.map((f, a) => f - tomates[a]!);
  }
  const eliminados = e.eliminados.map((x, a) => x || fichas[a] === 0);
  const resultadosManos = [
    ...e.resultadosManos,
    {
      repartidor: e.repartidor,
      fin,
      juega: e.juega,
      tomoMuestra: e.tomoMuestra,
      baceta: e.baceta,
      bazas: e.bazas,
      platoMano: e.platoMano,
      cobrado,
      tomate: tomates,
      fichasTras: fichas,
      eliminadosTras: eliminados,
    },
  ];
  const cerrado: EstadoTomate = {
    ...e,
    numeroMano: e.numeroMano + 1,
    fichas,
    eliminados,
    plato,
    resultadosManos,
  };
  if (partidaTerminada(cerrado)) return cerrado;
  return nuevaMano({
    ...cerrado,
    repartidor: siguienteQue(e.repartidor, n, (a) => !eliminados[a]),
  });
}

/** El primero que juega desde la mano: abre la primera baza. */
const primeroQueJuega = (e: EstadoTomate) =>
  ordenDeMano(e).find((a) => e.juega[a] === true) ?? e.repartidor;

/** Cuando todos han decidido: nadie, la baceta o las bazas. */
function trasDecidir(e: EstadoTomate): EstadoTomate {
  const juegan = e.juega.filter((j) => j === true).length;
  if (juegan === 0) return cerrarMano(e, 'nadie');
  if (juegan === 1) {
    const primero = ordenDeMano(e).find((a) => e.juega[a] === false);
    if (primero === undefined) return cerrarMano(e, 'sinBaceta');
    return { ...e, fase: 'baceta', turno: primero };
  }
  return { ...e, fase: 'jugar', turno: primeroQueJuega(e) };
}

/** El siguiente en decidir tras `asiento`, o `null` si ya han decidido todos. */
function siguienteEnDecidir(e: EstadoTomate, asiento: Asiento): Asiento | null {
  const orden = ordenDeMano(e);
  return orden.slice(orden.indexOf(asiento) + 1).find((a) => e.juega[a] === null) ?? null;
}

function resolverBaza(e: EstadoTomate): EstadoTomate {
  const ganador = cartaGanadora(e.mesa, e.triunfo).asiento;
  const baza = { cartas: e.mesa, ganador };
  const resuelto: EstadoTomate = {
    ...e,
    mesa: [],
    turno: ganador,
    bazasJugadas: [...e.bazasJugadas, baza],
    bazas: e.bazas.map((b, a) => (a === ganador ? b + 1 : b)),
    ultimaBaza: baza,
  };
  return resuelto.bazasJugadas.length === CARTAS_TOMATE ? cerrarMano(resuelto, 'bazas') : resuelto;
}

const juegan = (e: EstadoTomate) => e.juega.filter((j) => j === true).length;

// ── Juego ────────────────────────────────────────────────────────────────────

export const tomate: Juego<ConfigTomate, EstadoTomate, AccionTomate, VistaTomate> = {
  id: 'tomate',

  crear(config, semilla) {
    if (![3, 4, 5, 6].includes(config.jugadores)) {
      return error('El Tomate se juega de 3 a 6 jugadores');
    }
    if (!(MANOS_TOMATE as readonly number[]).includes(config.manos)) {
      return error('La partida de Tomate dura 6, 12 o 20 manos');
    }
    if (config.baceta !== 'mesa' && config.baceta !== 'propia') {
      return error('La baceta se juega para la mesa o para sí');
    }
    const limpia: ConfigTomate = {
      jugadores: config.jugadores,
      manos: config.manos,
      baceta: config.baceta,
    };
    const n = limpia.jugadores;
    // Empieza dando el último asiento, así es mano el asiento 0.
    return ok(
      nuevaMano({
        config: limpia,
        azar: crearAzar(semilla),
        numeroMano: 0,
        repartidor: n - 1,
        plato: 0,
        fichas: new Array<number>(n).fill(FICHAS_INICIALES_TOMATE),
        eliminados: new Array<boolean>(n).fill(false),
        resultadosManos: [],
        ultimaBaza: null,
      }),
    );
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (partidaTerminada(e) || asiento !== e.turno) return [];
    switch (e.fase) {
      case 'muestra':
        return [{ tipo: 'tomarMuestra' }, { tipo: 'mirar' }];
      case 'descartar':
        return e.manos[asiento]!.map((carta) => ({ tipo: 'descartar' as const, carta }));
      case 'decidir':
        return [{ tipo: 'jugar' }, { tipo: 'pasar' }];
      case 'baceta':
        return [{ tipo: 'tomarBaceta' }, { tipo: 'dejarBaceta' }];
      case 'jugar':
        return cartasObligadas(e.manos[asiento]!, e.mesa, e.triunfo, {
          asiento,
          montarSobreCompanero: true,
        }).map((carta) => ({ tipo: 'carta' as const, carta }));
    }
  },

  transicion(e, asiento, accion) {
    const n = e.config.jugadores;
    switch (accion.tipo) {
      case 'tomarMuestra':
        return {
          ...e,
          manos: e.manos.map((m, a) => (a === asiento ? [...m, e.muestra!] : m)),
          muestra: null,
          tomoMuestra: true,
          muestraTomada: e.muestra,
          // Quien toma la muestra juega por obligación.
          juega: e.juega.map((j, a) => (a === asiento ? true : j)),
          fase: 'descartar',
        };
      case 'mirar':
        return { ...e, fase: 'decidir', turno: manoTomate(e) };
      case 'descartar': {
        const tras: EstadoTomate = {
          ...e,
          manos: e.manos.map((m, a) => (a === asiento ? m.filter((c) => c !== accion.carta) : m)),
          descartes: [...e.descartes, accion.carta],
          fase: 'decidir',
        };
        // Si solo le queda decidir a él (ya ha decidido), se cierran las decisiones.
        const primero = ordenDeMano(tras).find((a) => tras.juega[a] === null);
        return primero === undefined ? trasDecidir(tras) : { ...tras, turno: primero };
      }
      case 'jugar':
      case 'pasar': {
        const decidido: EstadoTomate = {
          ...e,
          juega: e.juega.map((j, a) => (a === asiento ? accion.tipo === 'jugar' : j)),
        };
        const siguiente = siguienteEnDecidir(decidido, asiento);
        return siguiente === null ? trasDecidir(decidido) : { ...decidido, turno: siguiente };
      }
      case 'tomarBaceta': {
        const baceta = e.mazo.slice(0, CARTAS_TOMATE);
        const tras: EstadoTomate = {
          ...e,
          manos: e.manos.map((m, a) => (a === asiento ? baceta : m)),
          mazo: e.mazo.slice(CARTAS_TOMATE),
          descartes: [...e.descartes, ...e.manos[asiento]!],
          juega: e.juega.map((j, a) => (a === asiento ? true : j)),
          baceta: asiento,
          fase: 'jugar',
        };
        return { ...tras, turno: primeroQueJuega(tras) };
      }
      case 'dejarBaceta': {
        const orden = ordenDeMano(e);
        const siguiente = orden.slice(orden.indexOf(asiento) + 1).find((a) => e.juega[a] === false);
        return siguiente === undefined ? cerrarMano(e, 'sinBaceta') : { ...e, turno: siguiente };
      }
      case 'carta': {
        const manos = e.manos.map((m, a) =>
          a === asiento ? m.filter((c) => c !== accion.carta) : m,
        );
        const mesa = [...e.mesa, { asiento, carta: accion.carta }];
        const jugado: EstadoTomate = { ...e, manos, mesa };
        return mesa.length < juegan(e)
          ? { ...jugado, turno: siguienteQue(asiento, n, jugando(e)) }
          : resolverBaza(jugado);
      }
    }
  },

  vistaDe(e, asiento) {
    return {
      config: e.config,
      asiento,
      miMano:
        asiento === null
          ? null
          : // Antes de decidir si toma la muestra, quien da no ve sus cartas.
            e.fase === 'muestra' && asiento === e.repartidor
            ? []
            : [...e.manos[asiento]!],
      cartasEnMano: e.manos.map((m) => m.length),
      mazo: e.mazo.length,
      muestra: e.muestra,
      triunfo: e.triunfo,
      tomoMuestra: e.tomoMuestra,
      muestraEnMano:
        e.muestraTomada !== null && e.manos[e.repartidor]!.includes(e.muestraTomada)
          ? e.muestraTomada
          : null,
      repartidor: e.repartidor,
      mano: manoTomate(e),
      fase: e.fase,
      turno: partidaTerminada(e) ? null : e.turno,
      juega: [...e.juega],
      baceta: e.baceta,
      mesa: [...e.mesa],
      bazasJugadas: [...e.bazasJugadas],
      bazas: [...e.bazas],
      ultimaBaza: e.ultimaBaza,
      plato: e.plato,
      platoMano: e.platoMano,
      fichas: [...e.fichas],
      eliminados: [...e.eliminados],
      numeroMano: e.numeroMano,
      resultadosManos: [...e.resultadosManos],
    };
  },

  resultado(e): Fin | null {
    if (!partidaTerminada(e)) return null;
    const maximo = Math.max(...e.fichas);
    const ganadores = e.fichas.flatMap((f, a) => (f === maximo ? [a] : []));
    const puntos = [...e.fichas];
    if (ganadores.length === e.fichas.length) return { ganadores: [], empate: true, puntos };
    return { ganadores, empate: false, puntos };
  },
  finAnticipado: (e) =>
    anticipado(
      tomate.resultado(e),
      e.resultadosManos.at(-1)?.fichasTras,
      'mas',
      tomate.asientos(e),
    ),
};
