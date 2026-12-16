import {
  error,
  Generador,
  ok,
  type Agente,
  type Asiento,
  type Fin,
  type Juego,
  type JuegoEnRed,
  type NivelIA,
} from '@juegos/engine';
import {
  bandosDe,
  CAIDAS,
  casillaDe,
  colocacionDe,
  CORONACIONES,
  coronar,
  crearPartida,
  elegirCoronacion,
  elegirJugada,
  FINALES,
  jugablesDe,
  jugar,
  mueve,
  opcionesDePartida,
  piezaEn,
  REPARTOS,
  SUCESIONES,
  type Bando,
  type Casilla,
  type Partida,
  type ReglasCubo,
  type TipoPieza,
} from './motor.js';

/**
 * El Cubo de RealChess3d como juego del servidor de salas (spec juegos-de-realchess3d; change
 * salas-de-realchess3d, decisiones 3 a 6). Las reglas son las del motor copiado de RealChess3d:
 * este módulo solo traduce entre ese motor y el contrato `Juego`.
 */

/** Las opciones de una sala `cubo`; las que faltan valen lo de siempre del menú local. */
export interface ConfigCubo {
  readonly reparto?: string;
  readonly final?: string;
  readonly caida?: string;
  readonly sucesion?: string;
}

/** Mover la pieza apoyada en `desde` a `hasta`, o coronar el peón que espera. */
export type AccionCubo =
  | { readonly tipo: 'mover'; readonly desde: Casilla; readonly hasta: Casilla }
  | { readonly tipo: 'coronar'; readonly pieza: TipoPieza };

export interface EstadoCubo {
  readonly partida: Partida;
  /** La última acción aplicada, o `null` al empezar. */
  readonly ultima: AccionCubo | null;
  /** Acciones aplicadas. */
  readonly n: number;
  readonly reglas: ReglasCubo;
}

/** Todos los asientos ven lo mismo: el Cubo no tiene información oculta. */
export interface VistaCubo {
  readonly partida: Partida;
  readonly ultima: AccionCubo | null;
  readonly n: number;
}

/** Las reglas de siempre del menú local: todos contra todos, primer rey, rey muerto. */
export const CONFIG_CUBO_POR_DEFECTO: Required<ConfigCubo> = {
  reparto: 'TODOS',
  final: 'PRIMER_REY',
  caida: 'REY_MUERTO',
  sucesion: 'ELIMINACION_TOTAL',
};

const OPCIONES: Readonly<Record<keyof ConfigCubo, readonly string[]>> = {
  reparto: REPARTOS.map((r) => r.id),
  final: FINALES,
  caida: CAIDAS,
  sucesion: SUCESIONES,
};

/** Las reglas completas de una configuración, o `null` si alguna opción no existe. */
export function reglasDe(config: unknown): ReglasCubo | null {
  if (typeof config !== 'object' || config === null || Array.isArray(config)) return null;
  const c = config as Record<string, unknown>;
  const reglas: Record<string, string> = {};
  for (const [clave, validas] of Object.entries(OPCIONES)) {
    const valor = c[clave] ?? CONFIG_CUBO_POR_DEFECTO[clave as keyof ConfigCubo];
    if (typeof valor !== 'string' || !validas.includes(valor)) return null;
    reglas[clave] = valor;
  }
  return reglas as unknown as ReglasCubo;
}

const bandosDeEstado = (estado: EstadoCubo): readonly Bando[] => bandosDe(estado.reglas.reparto);

/** Las acciones del bando en turno, una vez por partida: la sala las pide varias veces. */
const legalesMemorizadas = new WeakMap<Partida, readonly AccionCubo[]>();

function legalesDelTurno(partida: Partida): readonly AccionCubo[] {
  let legales = legalesMemorizadas.get(partida);
  if (legales === undefined) {
    legales = partida.acabada
      ? []
      : partida.coronando !== null
        ? CORONACIONES.map((pieza) => ({ tipo: 'coronar', pieza }) as const)
        : partida.piezas
            .filter((p) => mueve(partida, p) === partida.turno)
            .flatMap((p) => {
              const desde = casillaDe(p);
              return jugablesDe(partida, p).map(
                (hasta) => ({ tipo: 'mover', desde, hasta }) as const,
              );
            });
    legalesMemorizadas.set(partida, legales);
  }
  return legales;
}

export const cubo: Juego<ConfigCubo, EstadoCubo, AccionCubo, VistaCubo> = {
  id: 'cubo',

  crear(config) {
    const reglas = reglasDe(config);
    if (reglas === null) return error('Las opciones del Cubo no son válidas');
    const partida = crearPartida(colocacionDe(reglas), opcionesDePartida(reglas));
    return ok({ partida, ultima: null, n: 0, reglas });
  },

  asientos: (estado) => bandosDeEstado(estado).length,

  accionesLegales(estado, asiento) {
    if (bandosDeEstado(estado)[asiento] !== estado.partida.turno) return [];
    return legalesDelTurno(estado.partida);
  },

  transicion(estado, _asiento, accion) {
    const { partida } = estado;
    let siguiente: Partida;
    if (accion.tipo === 'coronar') {
      siguiente = coronar(partida, accion.pieza).partida;
    } else {
      const pieza = piezaEn(partida, accion.desde);
      if (pieza === null) throw new Error(`No hay ninguna pieza en la casilla ${accion.desde}`);
      siguiente = jugar(partida, pieza, accion.hasta).partida;
    }
    return { partida: siguiente, ultima: accion, n: estado.n + 1, reglas: estado.reglas };
  },

  vistaDe: ({ partida, ultima, n }) => ({ partida, ultima, n }),

  resultado(estado) {
    const { partida } = estado;
    if (!partida.acabada) return null;
    if (partida.equipoGanador === null) return { ganadores: [], empate: true };
    const ganadores = bandosDeEstado(estado).flatMap((bando, asiento) =>
      partida.equipos[bando] === partida.equipoGanador ? [asiento] : [],
    );
    return { ganadores, empate: false } satisfies Fin;
  },
};

/** Un número en [0, 1) sacado del generador de la sala, para la CPU. */
const azarDe = (g: Generador) => () => g.siguiente() / 2 ** 32;

/**
 * La CPU de RealChess3d (decisión 6): la misma jugada y la misma coronación que en una partida
 * local, con el azar del generador de la sala para que la partida se pueda reproducir.
 */
export const agenteCubo: Agente<VistaCubo, AccionCubo> = {
  id: 'cpu-realchess3d',
  decidir({ partida }, acciones, azar) {
    const g = new Generador(azar);
    let accion: AccionCubo | undefined;
    if (partida.coronando !== null) {
      accion = { tipo: 'coronar', pieza: elegirCoronacion() };
    } else {
      const jugada = elegirJugada(partida, { azar: azarDe(g) });
      if (jugada) accion = { tipo: 'mover', desde: casillaDe(jugada.pieza), hasta: jugada.casilla };
    }
    if (accion === undefined) {
      if (acciones.length === 0) throw new Error('La CPU del Cubo no tiene acciones legales');
      accion = acciones[0]!;
    }
    return { accion, azar: g.estado() };
  },
};

/** La CPU del Cubo tiene un solo nivel: los tres apuntan al mismo agente. */
const IAS_CUBO: Readonly<Record<NivelIA, Agente<VistaCubo, AccionCubo>>> = {
  facil: agenteCubo,
  normal: agenteCubo,
  dificil: agenteCubo,
};

/** La entrada del Cubo en el catálogo de RealChess3d. */
export const CUBO_EN_RED: JuegoEnRed = {
  juego: cubo as unknown as JuegoEnRed['juego'],
  ias: IAS_CUBO as unknown as JuegoEnRed['ias'],
  configPorDefecto: CONFIG_CUBO_POR_DEFECTO,
  retrasoIA: null,
};

/** El asiento que lleva un bando con estas reglas, o `null` si el bando no juega. */
export function asientoDe(estado: EstadoCubo, bando: Bando): Asiento | null {
  const a = bandosDeEstado(estado).indexOf(bando);
  return a < 0 ? null : a;
}
