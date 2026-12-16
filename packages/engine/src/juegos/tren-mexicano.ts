import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';
import {
  esDoble,
  generarFichas,
  numerosFicha,
  puntosMano,
  type EnLinea,
  type FichaDomino,
} from './domino';

// Tren mexicano (spec juego-tren-mexicano): doble 12, un tren por jugador y uno común, dobles que
// hay que cubrir y gana quien suma menos al final de las manos.

// ── Tipos ────────────────────────────────────────────────────────────────────

/** El doble más alto del juego. */
export const DOBLE_TREN_MEXICANO = 12;
export const FICHAS_TREN_MEXICANO: readonly FichaDomino[] = generarFichas(DOBLE_TREN_MEXICANO);
export const MANOS_TREN_MEXICANO = [13, 7] as const;

export interface ConfigTrenMexicano {
  readonly jugadores: 2 | 3 | 4 | 5 | 6 | 7 | 8;
  /** Las manos de la partida: 13 (del 12-12 al 0-0) o 7 (del 12-12 al 6-6). Sin el campo, 13. */
  readonly manos?: (typeof MANOS_TREN_MEXICANO)[number];
}

export const CONFIG_TREN_MEXICANO_POR_DEFECTO: ConfigTrenMexicano = { jugadores: 4 };

export const manosTrenMexicano = (c: Pick<ConfigTrenMexicano, 'manos'>) => c.manos ?? 13;

/** Fichas de cada jugador: 15 de 2 a 4, 12 con 5 o 6 y 10 con 7 u 8. */
export function fichasPorManoTren(jugadores: number): number {
  if (jugadores <= 4) return 15;
  return jugadores <= 6 ? 12 : 10;
}

/** Dónde se pone una ficha: el tren de un asiento o el tren mexicano. */
export type DestinoTren = Asiento | 'mexicano';

export type AccionTrenMexicano =
  | { readonly tipo: 'poner'; readonly ficha: FichaDomino; readonly tren: DestinoTren }
  | { readonly tipo: 'robar' }
  | { readonly tipo: 'pasar' };

export type PonerTren = Extract<AccionTrenMexicano, { tipo: 'poner' }>;

export interface AccionTrenHecha {
  readonly asiento: Asiento;
  readonly accion: AccionTrenMexicano;
}

/** Un tren: sus fichas desde la estación (`izq` junto al tren, `der` hacia fuera) y si está abierto. */
export interface Tren {
  readonly fichas: readonly EnLinea[];
  readonly abierto: boolean;
}

/** Un doble puesto que aún hay que cubrir. */
export interface DobleAbierto {
  readonly tren: DestinoTren;
  readonly numero: number;
}

export interface ResultadoManoTren {
  /** Quien se quedó sin fichas, o `null` si la mano se cerró. */
  readonly quien: Asiento | null;
  readonly motivo: 'domino' | 'cierre';
  /** La estación de la mano. */
  readonly estacion: number;
  /** Los puntos que suma cada asiento: los de las fichas que le quedan. */
  readonly puntos: readonly number[];
  readonly manos: readonly (readonly FichaDomino[])[];
  readonly marcadorTras: readonly number[];
}

export interface EstadoTrenMexicano {
  readonly config: ConfigTrenMexicano;
  readonly azar: EstadoAzar;
  /** El número del doble de la estación en la mano en curso. */
  readonly estacion: number;
  readonly manos: readonly (readonly FichaDomino[])[];
  readonly pozo: readonly FichaDomino[];
  readonly trenes: readonly Tren[];
  readonly mexicano: Tren;
  readonly dobleAbierto: DobleAbierto | null;
  /** Quien tiene el turno acaba de poner un doble y vuelve a jugar para cubrirlo. */
  readonly repetir: boolean;
  /** Quien tiene el turno ya robó en él. */
  readonly haRobado: boolean;
  /** Pases seguidos, para el cierre con el pozo vacío. */
  readonly pasesSeguidos: number;
  readonly turno: Asiento;
  /** Quien empezó la mano en curso. */
  readonly salida: Asiento;
  /** Números que se sabe que no tiene cada asiento (por pasar). */
  readonly noTiene: readonly (readonly number[])[];
  /** Puntos de cada asiento: gana quien tiene menos. */
  readonly marcador: readonly number[];
  readonly resultadosManos: readonly ResultadoManoTren[];
  readonly ultimaAccion: AccionTrenHecha | null;
}

export interface VistaTrenMexicano {
  readonly config: ConfigTrenMexicano;
  readonly asiento: Asiento | null;
  readonly miMano: readonly FichaDomino[] | null;
  readonly fichasEnMano: readonly number[];
  readonly pozo: number;
  readonly estacion: number;
  readonly trenes: readonly Tren[];
  readonly mexicano: Tren;
  readonly dobleAbierto: DobleAbierto | null;
  readonly repetir: boolean;
  readonly haRobado: boolean;
  readonly pasesSeguidos: number;
  readonly turno: Asiento | null;
  readonly salida: Asiento;
  readonly noTiene: readonly (readonly number[])[];
  readonly marcador: readonly number[];
  readonly resultadosManos: readonly ResultadoManoTren[];
  readonly ultimaAccion: AccionTrenHecha | null;
}

// ── Los trenes ───────────────────────────────────────────────────────────────

/** El número libre de un tren: el de fuera de su última ficha, o la estación si está vacío. */
export const extremoTren = (t: Tren, estacion: number) => t.fichas.at(-1)?.der ?? estacion;

export const trenDe = (
  e: Pick<EstadoTrenMexicano, 'trenes' | 'mexicano'>,
  destino: DestinoTren,
): Tren => (destino === 'mexicano' ? e.mexicano : e.trenes[destino]!);

type Mesa = Pick<
  EstadoTrenMexicano,
  'trenes' | 'mexicano' | 'estacion' | 'dobleAbierto' | 'config'
>;

/** Los trenes en los que puede poner un asiento: el suyo, el mexicano y los ajenos abiertos. */
export function destinosTren(mesa: Mesa, asiento: Asiento): DestinoTren[] {
  if (mesa.dobleAbierto) return [mesa.dobleAbierto.tren];
  const n = mesa.config.jugadores;
  const ajenos = Array.from({ length: n - 1 }, (_, k) => (asiento + 1 + k) % n).filter(
    (a) => mesa.trenes[a]!.abierto,
  );
  return [asiento, 'mexicano', ...ajenos];
}

/** Las formas de poner las fichas de una mano: una por ficha y tren donde casa. */
export function puestasTren(
  mesa: Mesa,
  mano: readonly FichaDomino[],
  asiento: Asiento,
): PonerTren[] {
  const acciones: PonerTren[] = [];
  for (const tren of destinosTren(mesa, asiento)) {
    const x = extremoTren(trenDe(mesa, tren), mesa.estacion);
    for (const ficha of mano)
      if (numerosFicha(ficha).includes(x)) acciones.push({ tipo: 'poner', ficha, tren });
  }
  return acciones;
}

/** Los números de los extremos en los que podía poner un asiento (lo que sabe quien lo ve pasar). */
export const numerosAbiertos = (mesa: Mesa, asiento: Asiento) => [
  ...new Set(destinosTren(mesa, asiento).map((d) => extremoTren(trenDe(mesa, d), mesa.estacion))),
];

/** El tren con la ficha puesta al final: el número que casa junto al extremo. */
export function ponerEnTren(tren: Tren, ficha: FichaDomino, estacion: number): EnLinea[] {
  const x = extremoTren(tren, estacion);
  const [a, b] = numerosFicha(ficha);
  return [...tren.fichas, { ficha, izq: x, der: a === x ? b : a }];
}

// ── Reparto y reglas ─────────────────────────────────────────────────────────

const TREN_VACIO = (abierto: boolean): Tren => ({ fichas: [], abierto });

function nuevaMano(
  base: Pick<EstadoTrenMexicano, 'config' | 'marcador' | 'resultadosManos'>,
  azar: EstadoAzar,
  salida: Asiento,
): EstadoTrenMexicano {
  const { config } = base;
  const estacion = DOBLE_TREN_MEXICANO - base.resultadosManos.length;
  const central: FichaDomino = `${estacion}-${estacion}`;
  const { cartas: todas, azar: sig } = barajar(
    FICHAS_TREN_MEXICANO.filter((f) => f !== central),
    azar,
  );
  const porMano = fichasPorManoTren(config.jugadores);
  const manos = Array.from({ length: config.jugadores }, (_, a) =>
    todas.slice(a * porMano, (a + 1) * porMano),
  );
  return {
    ...base,
    azar: sig,
    estacion,
    manos,
    pozo: todas.slice(config.jugadores * porMano),
    trenes: manos.map(() => TREN_VACIO(false)),
    mexicano: TREN_VACIO(true),
    dobleAbierto: null,
    repetir: false,
    haRobado: false,
    pasesSeguidos: 0,
    turno: salida,
    salida,
    noTiene: manos.map(() => []),
    ultimaAccion: null,
  };
}

const terminada = (e: EstadoTrenMexicano) =>
  e.resultadosManos.length >= manosTrenMexicano(e.config);

function cerrarMano(
  e: EstadoTrenMexicano,
  motivo: ResultadoManoTren['motivo'],
  quien: Asiento | null,
): EstadoTrenMexicano {
  const { config } = e;
  const puntos = e.manos.map(puntosMano);
  const marcador = e.marcador.map((m, a) => m + puntos[a]!);
  const resultado: ResultadoManoTren = {
    quien,
    motivo,
    estacion: e.estacion,
    puntos,
    manos: e.manos.map((m) => [...m]),
    marcadorTras: marcador,
  };
  const base = { config, marcador, resultadosManos: [...e.resultadosManos, resultado] };
  // Tras la última mano, la mesa se queda como acabó.
  if (base.resultadosManos.length >= manosTrenMexicano(config)) return { ...e, ...base };
  return nuevaMano(base, e.azar, (e.salida + 1) % config.jugadores);
}

export const trenMexicano: Juego<
  ConfigTrenMexicano,
  EstadoTrenMexicano,
  AccionTrenMexicano,
  VistaTrenMexicano
> = {
  id: 'trenMexicano',

  crear(config, semilla) {
    if (!Number.isInteger(config.jugadores) || config.jugadores < 2 || config.jugadores > 8) {
      return error('El Tren mexicano es de 2 a 8 jugadores');
    }
    if (!MANOS_TREN_MEXICANO.includes(manosTrenMexicano(config))) {
      return error('La partida es de 13 o de 7 manos');
    }
    if ('parejas' in config && (config as { parejas?: unknown }).parejas) {
      return error('El Tren mexicano se juega cada uno por su cuenta');
    }
    return ok(
      nuevaMano(
        { config, marcador: new Array<number>(config.jugadores).fill(0), resultadosManos: [] },
        crearAzar(semilla),
        0,
      ),
    );
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (terminada(e) || asiento !== e.turno) return [];
    const puestas: AccionTrenMexicano[] = puestasTren(e, e.manos[asiento]!, asiento);
    if (puestas.length > 0) return puestas;
    // Sin ficha que case: se roba una (si queda pozo y aún no robó); si no, se pasa.
    return [!e.haRobado && e.pozo.length > 0 ? { tipo: 'robar' } : { tipo: 'pasar' }];
  },

  transicion(e, asiento, accion) {
    const ultimaAccion: AccionTrenHecha = { asiento, accion };
    const n = e.config.jugadores;
    const siguiente = (asiento + 1) % n;
    if (accion.tipo === 'robar') {
      const [robada, ...pozo] = e.pozo;
      return {
        ...e,
        manos: e.manos.map((m, a) => (a === asiento ? [...m, robada!] : m)),
        pozo,
        haRobado: true,
        // Con la ficha nueva puede tener cualquier número.
        noTiene: e.noTiene.map((ns, a) => (a === asiento ? [] : ns)),
        ultimaAccion,
      };
    }
    if (accion.tipo === 'pasar') {
      const faltan = numerosAbiertos(e, asiento);
      const tras: EstadoTrenMexicano = {
        ...e,
        // Quien pasa deja su tren abierto para los demás.
        trenes: e.trenes.map((t, a) => (a === asiento ? { ...t, abierto: true } : t)),
        noTiene: e.noTiene.map((ns, a) =>
          a === asiento ? [...new Set([...ns, ...faltan])].sort((x, y) => x - y) : ns,
        ),
        repetir: false,
        haRobado: false,
        pasesSeguidos: e.pasesSeguidos + 1,
        turno: siguiente,
        ultimaAccion,
      };
      return tras.pozo.length === 0 && tras.pasesSeguidos >= n
        ? cerrarMano(tras, 'cierre', null)
        : tras;
    }
    const manos = e.manos.map((m, a) => (a === asiento ? m.filter((f) => f !== accion.ficha) : m));
    const destino = trenDe(e, accion.tren);
    const puesto: Tren = {
      fichas: ponerEnTren(destino, accion.ficha, e.estacion),
      // Al poner en su tren, el dueño lo cierra; el mexicano está siempre abierto.
      abierto: accion.tren === 'mexicano' || (accion.tren !== asiento && destino.abierto),
    };
    const doble = esDoble(accion.ficha);
    const tras: EstadoTrenMexicano = {
      ...e,
      manos,
      trenes: e.trenes.map((t, a) => (a === accion.tren ? puesto : t)),
      mexicano: accion.tren === 'mexicano' ? puesto : e.mexicano,
      dobleAbierto: doble ? { tren: accion.tren, numero: numerosFicha(accion.ficha)[0] } : null,
      repetir: doble,
      haRobado: false,
      pasesSeguidos: 0,
      // Quien pone un doble vuelve a jugar para cubrirlo.
      turno: doble ? asiento : siguiente,
      ultimaAccion,
    };
    if (manos[asiento]!.length === 0) return cerrarMano(tras, 'domino', asiento);
    return tras;
  },

  vistaDe(e, asiento) {
    return {
      config: e.config,
      asiento,
      miMano: asiento === null ? null : [...e.manos[asiento]!],
      fichasEnMano: e.manos.map((m) => m.length),
      pozo: e.pozo.length,
      estacion: e.estacion,
      trenes: e.trenes,
      mexicano: e.mexicano,
      dobleAbierto: e.dobleAbierto,
      repetir: e.repetir,
      haRobado: e.haRobado,
      pasesSeguidos: e.pasesSeguidos,
      turno: terminada(e) ? null : e.turno,
      salida: e.salida,
      noTiene: e.noTiene,
      marcador: e.marcador,
      resultadosManos: e.resultadosManos,
      ultimaAccion: e.ultimaAccion,
    };
  },

  resultado(e): Fin | null {
    if (!terminada(e)) return null;
    const mejor = Math.min(...e.marcador);
    const ganadores = e.marcador.flatMap((p, a) => (p === mejor ? [a] : []));
    return { ganadores, empate: false, puntos: [...e.marcador] };
  },

  finAnticipado: (e) =>
    anticipado(
      trenMexicano.resultado(e),
      e.resultadosManos.at(-1)?.marcadorTras,
      'menos',
      e.config.jugadores,
    ),
};
