import {
  crearAzar,
  error,
  Generador,
  ok,
  type Agente,
  type EstadoAzar,
  type Fin,
  type Juego,
  type JuegoEnRed,
  type NivelIA,
} from '@juegos/engine';
import {
  accionesLegales,
  aplicarAccion,
  bandoQueDecide,
  elegirAccionCPU,
  mismaAccion,
  MOTORES,
  tieneRed,
  type AccionPlana,
  type ModuloCpu,
  type ModuloMotor,
  type PartidaPlana,
} from './motor-plano.js';

/**
 * Las variantes del tablero plano de RealChess3d como un solo juego del servidor de salas, `plano`
 * (change variantes-planas-en-red). La sala dice qué variante se juega en su configuración; las
 * reglas, las acciones y la CPU son las de la copia de `RealChess3d/src/plano`: este módulo solo
 * traduce entre ellas y el contrato `Juego`.
 *
 * Varias variantes sortean algo (la posición de Ajedrez Mezclado, el reparto de Banqi, los dados de
 * Chaturaji y del Libro de los Juegos) con `Math.random`. Para que la partida sea un valor que se
 * pueda reproducir, mientras el motor trabaja `Math.random` saca sus números del generador de la
 * propia partida, que se guarda en el estado.
 */

/** Las opciones de una sala `plano`: la variante y, solo en Ajedrez con Handicap, qué le falta a Negras. */
export interface ConfigPlano {
  readonly variante?: string;
  readonly faltante?: string;
}

export interface EstadoPlano {
  readonly variante: string;
  readonly partida: PartidaPlana;
  /** La última acción aplicada, o `null` al empezar. */
  readonly ultima: AccionPlana | null;
  /** Acciones aplicadas. */
  readonly n: number;
  /** El generador con que sortea el motor. */
  readonly azar: EstadoAzar;
}

/**
 * Todos los asientos ven lo mismo (Banqi no dice qué hay bajo las fichas: el cliente no lo pinta).
 * `partida` lleva su `variante` como propiedad no enumerable: la CPU la usa, y no viaja por JSON,
 * porque tiene funciones; el cliente le pone la suya.
 */
export interface VistaPlano {
  readonly variante: string;
  readonly partida: PartidaPlana;
  readonly ultima: AccionPlana | null;
  readonly n: number;
}

const FALTANTES = ['PEON', 'CABALLO', 'TORRE', 'DAMA'];

interface Cargada {
  readonly motor: ModuloMotor;
  readonly cpu: ModuloCpu;
}

/** Los motores de todas las variantes con red, cargados al arrancar: la sala los usa sin esperar. */
const CARGADAS: ReadonlyMap<string, Cargada> = new Map(
  await Promise.all(
    Object.keys(MOTORES)
      .filter(tieneRed)
      .map(async (id) => {
        const entrada = MOTORES[id]!;
        const [motor, cpu] = await Promise.all([entrada.motor(), entrada.cpu()]);
        return [id, { motor, cpu }] as const;
      }),
  ),
);

/** Los ids de las variantes que se pueden jugar en una sala. */
export const VARIANTES_PLANAS: readonly string[] = [...CARGADAS.keys()];

export const CONFIG_PLANO_POR_DEFECTO: ConfigPlano = { variante: 'AJEDREZ_CLASICO' };

const cargadaDe = (id: string): Cargada => {
  const c = CARGADAS.get(id);
  if (c === undefined) throw new Error(`Variante sin motor: ${id}`);
  return c;
};

/** Corre `f` con `Math.random` sacando sus números de `azar`; devuelve también cómo queda el generador. */
function conAzar<T>(
  azar: EstadoAzar,
  f: (aleatorio: () => number) => T,
): { valor: T; azar: EstadoAzar } {
  const g = new Generador(azar);
  const aleatorio = () => g.siguiente() / 2 ** 32;
  const original = Math.random;
  Math.random = aleatorio;
  try {
    return { valor: f(aleatorio), azar: g.estado() };
  } finally {
    Math.random = original;
  }
}

/** La configuración completa, o `null` si no vale. */
export function configDe(config: unknown): { variante: string; faltante: string | null } | null {
  if (typeof config !== 'object' || config === null || Array.isArray(config)) return null;
  const c = config as Record<string, unknown>;
  const variante = c['variante'] ?? CONFIG_PLANO_POR_DEFECTO.variante;
  if (typeof variante !== 'string' || !CARGADAS.has(variante)) return null;
  const faltante = c['faltante'] ?? null;
  if (variante === 'AJEDREZ_CON_HANDICAP') {
    if (faltante === null) return { variante, faltante: 'PEON' };
    return typeof faltante === 'string' && FALTANTES.includes(faltante)
      ? { variante, faltante }
      : null;
  }
  return faltante === null ? { variante, faltante: null } : null;
}

const bandosDe = (estado: EstadoPlano) => estado.partida.variante.bandos;

/** Las acciones del turno, una vez por partida: la sala las pide varias veces. */
const legalesMemorizadas = new WeakMap<PartidaPlana, readonly AccionPlana[]>();

function legalesDelTurno(estado: EstadoPlano): readonly AccionPlana[] {
  let legales = legalesMemorizadas.get(estado.partida);
  if (legales === undefined) {
    legales = accionesLegales(cargadaDe(estado.variante).motor, estado.partida);
    legalesMemorizadas.set(estado.partida, legales);
  }
  return legales;
}

/** La partida sin su `variante` a la vista (ver `VistaPlano`). */
const vistasMemorizadas = new WeakMap<PartidaPlana, PartidaPlana>();

function partidaALaVista(partida: PartidaPlana): PartidaPlana {
  let vista = vistasMemorizadas.get(partida);
  if (vista === undefined) {
    const { variante, ...resto } = partida;
    vista = Object.defineProperty({ ...resto }, 'variante', {
      value: variante,
      enumerable: false,
    }) as unknown as PartidaPlana;
    vistasMemorizadas.set(partida, vista);
  }
  return vista;
}

export const plano: Juego<ConfigPlano, EstadoPlano, AccionPlana, VistaPlano> = {
  id: 'plano',

  crear(config, semilla) {
    const completa = configDe(config);
    if (completa === null) return error('Las opciones del tablero plano no son válidas');
    const { motor } = cargadaDe(completa.variante);
    const { valor: partida, azar } = conAzar(crearAzar(semilla), () =>
      completa.faltante === null ? motor.crearPartida() : motor.crearPartida(completa.faltante),
    );
    return ok({ variante: completa.variante, partida, ultima: null, n: 0, azar });
  },

  asientos: (estado) => bandosDe(estado).length,

  accionesLegales(estado, asiento) {
    if (estado.partida.acabada) return [];
    if (bandosDe(estado)[asiento] !== bandoQueDecide(estado.partida)) return [];
    return legalesDelTurno(estado);
  },

  transicion(estado, _asiento, accion) {
    const { motor } = cargadaDe(estado.variante);
    const { valor: partida, azar } = conAzar(estado.azar, () =>
      aplicarAccion(motor, estado.partida, accion),
    );
    return { variante: estado.variante, partida, ultima: accion, n: estado.n + 1, azar };
  },

  vistaDe: ({ variante, partida, ultima, n }) => ({
    variante,
    partida: partidaALaVista(partida),
    ultima,
    n,
  }),

  resultado(estado) {
    const { partida } = estado;
    if (!partida.acabada) return null;
    if (partida.ganador === null) return { ganadores: [], empate: true };
    // En el Ajedrez para 4 Jugadores por Equipos gana también el compañero.
    const aliado = cargadaDe(estado.variante).motor.ALIADO?.[partida.ganador];
    const ganadores = bandosDe(estado).flatMap((bando, asiento) =>
      bando === partida.ganador || bando === aliado ? [asiento] : [],
    );
    return { ganadores, empate: false } satisfies Fin;
  },
};

/**
 * La CPU del tablero plano: la misma acción que en una partida local, con el azar del generador de la
 * sala. Si por algo eligiera una acción que no está entre las legales, juega la primera.
 */
export const agentePlano: Agente<VistaPlano, AccionPlana> = {
  id: 'cpu-realchess3d-plano',
  decidir(vista, acciones, azar) {
    const { motor, cpu } = cargadaDe(vista.variante);
    const partida = { ...vista.partida, variante: vista.partida.variante };
    const { valor: elegida, azar: despues } = conAzar(azar, (aleatorio) =>
      elegirAccionCPU(vista.variante, motor, cpu, partida, aleatorio),
    );
    const accion =
      elegida !== null && acciones.some((a) => mismaAccion(a, elegida)) ? elegida : acciones[0];
    if (accion === undefined) throw new Error('La CPU del tablero plano no tiene acciones legales');
    return { accion, azar: despues };
  },
};

/** La CPU del tablero plano tiene un solo nivel: los tres apuntan al mismo agente. */
const IAS_PLANO: Readonly<Record<NivelIA, Agente<VistaPlano, AccionPlana>>> = {
  facil: agentePlano,
  normal: agentePlano,
  dificil: agentePlano,
};

/** La entrada del tablero plano en el catálogo de RealChess3d. */
export const PLANO_EN_RED: JuegoEnRed = {
  juego: plano as unknown as JuegoEnRed['juego'],
  ias: IAS_PLANO as unknown as JuegoEnRed['ias'],
  configPorDefecto: CONFIG_PLANO_POR_DEFECTO,
  retrasoIA: null,
};
