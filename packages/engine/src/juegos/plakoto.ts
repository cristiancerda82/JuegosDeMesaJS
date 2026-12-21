import { crearAzar, Generador, type EstadoAzar } from '../baraja/azar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';

// ── Tipos ────────────────────────────────────────────────────────────────────

export const PUNTOS_PLAKOTO = [1, 3, 5, 7] as const;
export const FICHAS_PLAKOTO = 15;
/** El destino de una ficha que sale, en la numeración de quien mueve. */
export const SALIDA_PLAKOTO = 0;

export interface ConfigPlakoto {
  /** Puntos del match. */
  readonly puntos: (typeof PUNTOS_PLAKOTO)[number];
}

export const CONFIG_PLAKOTO_POR_DEFECTO: ConfigPlakoto = { puntos: 5 };

/** Un movimiento de una ficha, en la numeración de quien mueve: 0 es la salida. */
export interface PasoPlakoto {
  readonly desde: number;
  readonly hasta: number;
}

export type AccionPlakoto =
  { readonly tipo: 'tirar' } | { readonly tipo: 'mover'; readonly pasos: readonly PasoPlakoto[] };

export type FasePlakoto = 'tirar' | 'mover';

/**
 * La posición absoluta. `puntos`: las fichas libres de encima de cada punto, indexado por el punto
 * del asiento 0 menos 1, positivas del asiento 0 y negativas del 1 (el punto p del asiento 1 es el
 * índice `24 − p`). `atrapadas`: por el mismo índice, el asiento de la ficha atrapada debajo, o
 * `null`. `fuera`: las fichas sacadas de cada asiento.
 */
export interface PosicionPlakoto {
  readonly puntos: readonly number[];
  readonly atrapadas: readonly (Asiento | null)[];
  readonly fuera: readonly number[];
}

export interface JugadaPlakoto {
  readonly asiento: Asiento;
  readonly dados: readonly number[];
  /** Vacío cuando no pudo mover. */
  readonly pasos: readonly PasoPlakoto[];
  /** Los puntos (en la numeración de quien movió) donde atrapó una ficha. */
  readonly atrapo: readonly number[];
  /** Los puntos (en la numeración de quien movió) donde soltó una ficha del rival. */
  readonly solto: readonly number[];
}

/** `simple`: 1 punto; `doble`: el rival no sacó ninguna, 2; `madre`: atrapó la madre, 2. */
export type TipoVictoriaPlakoto = 'simple' | 'doble' | 'madre';

export interface ResultadoPartidaPlakoto {
  readonly ganador: Asiento;
  readonly tipo: TipoVictoriaPlakoto;
  readonly puntos: number;
  readonly marcadorTras: readonly number[];
  /** La posición tal como acabó la partida. */
  readonly posicion: PosicionPlakoto;
}

export interface EstadoPlakoto extends PosicionPlakoto {
  readonly config: ConfigPlakoto;
  readonly azar: EstadoAzar;
  readonly turno: Asiento;
  readonly fase: FasePlakoto;
  /** Los dados tirados en el turno; vacío antes de tirar. */
  readonly dados: readonly number[];
  /** Los dados de la salida de la partida en curso, por asiento. */
  readonly salida: readonly number[];
  readonly marcador: readonly number[];
  readonly ultima: JugadaPlakoto | null;
  readonly partidas: readonly ResultadoPartidaPlakoto[];
}

/** Todo está a la vista menos el azar, que diría los dados por tirar. */
export interface VistaPlakoto extends Omit<EstadoPlakoto, 'azar' | 'turno'> {
  readonly asiento: Asiento | null;
  /** `null` cuando el match ha terminado. */
  readonly turno: Asiento | null;
  readonly ganador: Asiento | null;
}

// ── Posición relativa ────────────────────────────────────────────────────────

/**
 * La posición desde el punto de vista de quien mueve, para generar jugadas sin crear estados:
 * - los índices 1 a 24 son sus puntos, con las fichas libres de encima (positivas las suyas y
 *   negativas las del rival);
 * - el índice `ATRAPADA + p` dice la ficha atrapada debajo del punto p: 1 si es suya, −1 si es del
 *   rival, 0 si no hay;
 * - 0 son sus fichas fuera y `FUERA_RIVAL_PLAKOTO`, las del rival.
 */
export type RelativaPlakoto = Int8Array;
export const ATRAPADA = 24;
export const FUERA_RIVAL_PLAKOTO = 49;
const TAMANIO = 50;

export function relativaPlakoto(p: PosicionPlakoto, asiento: Asiento): RelativaPlakoto {
  const r = new Int8Array(TAMANIO);
  for (let i = 0; i < 24; i++) {
    const punto = asiento === 0 ? i + 1 : 24 - i;
    r[punto] = asiento === 0 ? p.puntos[i]! : -p.puntos[i]!;
    const a = p.atrapadas[i];
    r[ATRAPADA + punto] = a === null || a === undefined ? 0 : a === asiento ? 1 : -1;
  }
  r[SALIDA_PLAKOTO] = p.fuera[asiento]!;
  r[FUERA_RIVAL_PLAKOTO] = p.fuera[1 - asiento]!;
  return r;
}

export function absolutaPlakoto(r: RelativaPlakoto, asiento: Asiento): PosicionPlakoto {
  const puntos: number[] = [];
  const atrapadas: (Asiento | null)[] = [];
  for (let i = 0; i < 24; i++) {
    const punto = asiento === 0 ? i + 1 : 24 - i;
    puntos.push(asiento === 0 ? r[punto]! : 0 - r[punto]! || 0);
    const a = r[ATRAPADA + punto]!;
    atrapadas.push(a === 0 ? null : a === 1 ? asiento : 1 - asiento);
  }
  const fuera =
    asiento === 0
      ? [r[SALIDA_PLAKOTO]!, r[FUERA_RIVAL_PLAKOTO]!]
      : [r[FUERA_RIVAL_PLAKOTO]!, r[SALIDA_PLAKOTO]!];
  return { puntos, atrapadas, fuera };
}

/** La misma posición vista por el rival. */
export function girarPlakoto(r: RelativaPlakoto): RelativaPlakoto {
  const g = new Int8Array(TAMANIO);
  for (let i = 1; i <= 24; i++) {
    g[25 - i] = 0 - r[i]! || 0;
    g[ATRAPADA + 25 - i] = 0 - r[ATRAPADA + i]! || 0;
  }
  g[SALIDA_PLAKOTO] = r[FUERA_RIVAL_PLAKOTO]!;
  g[FUERA_RIVAL_PLAKOTO] = r[SALIDA_PLAKOTO]!;
  return g;
}

/** Si en el punto p hay alguna ficha propia, libre o atrapada. */
const fichaPropia = (r: RelativaPlakoto, p: number) => r[p]! > 0 || r[ATRAPADA + p] === 1;

/** Todas las fichas propias, también las atrapadas, están en casa (puntos 1 a 6). */
function todasEnCasa(r: RelativaPlakoto): boolean {
  for (let i = 7; i <= 24; i++) if (fichaPropia(r, i)) return false;
  return true;
}

/** Si quien mueve puede caer en el punto p: vacío, suyo o con una sola ficha rival libre. */
export function puedeCaer(r: RelativaPlakoto, p: number): boolean {
  const v = r[p]!;
  return v >= 0 || (v === -1 && r[ATRAPADA + p] === 0);
}

/** El destino de una ficha libre desde `desde` con el dado `d`, o `null` si no puede. */
export function destinoPlakoto(r: RelativaPlakoto, desde: number, d: number): number | null {
  if (desde < 1 || desde > 24 || r[desde]! <= 0) return null;
  const hasta = desde - d;
  if (hasta >= 1) return puedeCaer(r, hasta) ? hasta : null;
  if (!todasEnCasa(r)) return null;
  if (hasta === 0) return SALIDA_PLAKOTO;
  // Con un dado mayor, solo si no quedan fichas (libres o atrapadas) en puntos más altos.
  for (let i = desde + 1; i <= 6; i++) if (fichaPropia(r, i)) return null;
  return SALIDA_PLAKOTO;
}

/** Lo que pasó al mover una ficha. */
export interface EfectoPaso {
  /** Atrapó una ficha del rival al caer. */
  readonly atrapo: boolean;
  /** Soltó una ficha del rival al irse. */
  readonly solto: boolean;
  /** La ficha que atrapó era la madre del rival. */
  readonly madre: boolean;
}

/** Mueve una ficha (sin comprobar) y dice si atrapó o soltó. Modifica `r`. */
export function moverPlakoto(r: RelativaPlakoto, desde: number, hasta: number): EfectoPaso {
  r[desde]!--;
  let solto = false;
  if (r[desde] === 0 && r[ATRAPADA + desde] === -1) {
    // La última ficha propia se va: la del rival queda libre.
    r[desde] = -1;
    r[ATRAPADA + desde] = 0;
    solto = true;
  }
  if (hasta === SALIDA_PLAKOTO) {
    r[SALIDA_PLAKOTO]!++;
    return { atrapo: false, solto, madre: false };
  }
  if (r[hasta] === -1) {
    r[hasta] = 1;
    r[ATRAPADA + hasta] = -1;
    // El punto 1 propio es el 24 del rival: una ficha suya sola allí es su madre.
    return { atrapo: true, solto, madre: hasta === 1 };
  }
  r[hasta]!++;
  return { atrapo: false, solto, madre: false };
}

export interface TurnoPlakoto {
  readonly pasos: readonly PasoPlakoto[];
  readonly posicion: RelativaPlakoto;
  /** El último paso atrapó la madre del rival: la partida termina. */
  readonly madre: boolean;
}

const clave = (r: RelativaPlakoto) => r.join(',');

/**
 * Todas las formas legales de jugar los dados desde `r` (spec juego-plakoto): las que usan más
 * dados y, si solo se puede usar uno, el mayor; sin dos que dejen la misma posición. Atrapar la
 * madre termina la jugada, que vale aunque queden dados (design, decisión 2). Vacía si no se puede
 * mover. Con `repetidas`, todas las secuencias, en cualquier orden y aunque dejen la misma
 * posición: las que necesita la mesa para que el jugador mueva las fichas en el orden que quiera.
 */
export function turnosPlakoto(
  r: RelativaPlakoto,
  dados: readonly number[],
  repetidas = false,
): TurnoPlakoto[] {
  const [a, b] = dados as [number, number];
  const ordenes =
    a === b
      ? [[a, a, a, a]]
      : [
          [a, b],
          [b, a],
        ];
  let maxUsados = 0;
  let maxDado = 0;
  const hojas: {
    pasos: PasoPlakoto[];
    posicion: RelativaPlakoto;
    dado: number;
    madre: boolean;
  }[] = [];

  // Con dobles, mover las fichas de arriba abajo da todas las posiciones sin repetir órdenes.
  function buscar(pos: RelativaPlakoto, resto: number[], pasos: PasoPlakoto[], primero: number) {
    let siguio = false;
    if (resto.length > 0) {
      const d = resto[0]!;
      const tope = a === b && !repetidas && pasos.length > 0 ? pasos.at(-1)!.desde : 24;
      for (let desde = tope; desde >= 1; desde--) {
        const hasta = destinoPlakoto(pos, desde, d);
        if (hasta === null) continue;
        siguio = true;
        const nueva = pos.slice();
        const efecto = moverPlakoto(nueva, desde, hasta);
        const camino = [...pasos, { desde, hasta }];
        const dado = pasos.length === 0 ? d : primero;
        if (efecto.madre) hojas.push({ pasos: camino, posicion: nueva, dado, madre: true });
        else buscar(nueva, resto.slice(1), camino, dado);
      }
    }
    if (!siguio && pasos.length > 0) {
      hojas.push({ pasos, posicion: pos, dado: primero, madre: false });
      maxUsados = Math.max(maxUsados, pasos.length);
      if (pasos.length === 1) maxDado = Math.max(maxDado, primero);
    }
  }

  for (const orden of ordenes) buscar(r, orden, [], 0);
  const vistos = new Set<string>();
  const turnos: TurnoPlakoto[] = [];
  for (const h of hojas) {
    if (!h.madre) {
      if (h.pasos.length < maxUsados) continue;
      if (maxUsados === 1 && a !== b && h.dado !== maxDado) continue;
    }
    if (!repetidas) {
      const k = clave(h.posicion);
      if (vistos.has(k)) continue;
      vistos.add(k);
    }
    turnos.push({ pasos: h.pasos, posicion: h.posicion, madre: h.madre });
  }
  return turnos;
}

/** Aplica los pasos de un turno a una copia de `r`: la posición y lo que atrapó y soltó. */
export function aplicarPasosPlakoto(
  r: RelativaPlakoto,
  pasos: readonly PasoPlakoto[],
): { posicion: RelativaPlakoto; atrapo: number[]; solto: number[]; madre: boolean } {
  const posicion = r.slice();
  const atrapo: number[] = [];
  const solto: number[] = [];
  let madre = false;
  for (const p of pasos) {
    const efecto = moverPlakoto(posicion, p.desde, p.hasta);
    if (efecto.atrapo) atrapo.push(p.hasta);
    if (efecto.solto) solto.push(p.desde);
    madre ||= efecto.madre;
  }
  return { posicion, atrapo, solto, madre };
}

/** Los puntos que le faltan a un asiento para sacar todas sus fichas, también las atrapadas. */
export function pipsPlakoto(p: PosicionPlakoto, asiento: Asiento): number {
  const r = relativaPlakoto(p, asiento);
  let pips = 0;
  for (let i = 1; i <= 24; i++) {
    if (r[i]! > 0) pips += r[i]! * i;
    if (r[ATRAPADA + i] === 1) pips += i;
  }
  return pips;
}

/** Si el asiento tiene su madre: una sola ficha, libre, en su punto 24. */
export function tieneMadre(p: PosicionPlakoto, asiento: Asiento): boolean {
  const i = asiento === 0 ? 23 : 0;
  return p.puntos[i] === (asiento === 0 ? 1 : -1) && p.atrapadas[i] === null;
}

// ── Partida ──────────────────────────────────────────────────────────────────

/** Las 15 fichas de cada uno en su punto 24. */
export function posicionInicialPlakoto(): PosicionPlakoto {
  const puntos = new Array<number>(24).fill(0);
  puntos[23] = FICHAS_PLAKOTO;
  puntos[0] = -FICHAS_PLAKOTO;
  return { puntos, atrapadas: new Array<Asiento | null>(24).fill(null), fuera: [0, 0] };
}

const dado = (g: Generador) => g.enteroHasta(6) + 1;

/** Empieza el turno de `asiento` con `dados`: si no puede mover, lo apunta y pasa al rival. */
function conDados(base: EstadoPlakoto, asiento: Asiento, dados: readonly number[]): EstadoPlakoto {
  if (turnosPlakoto(relativaPlakoto(base, asiento), dados).length > 0) {
    return { ...base, turno: asiento, fase: 'mover', dados };
  }
  return {
    ...base,
    turno: 1 - asiento,
    fase: 'tirar',
    dados: [],
    ultima: { asiento, dados, pasos: [], atrapo: [], solto: [] },
  };
}

/** Prepara una partida nueva del match con la salida. */
function nuevaPartida(e: EstadoPlakoto): EstadoPlakoto {
  const g = new Generador(e.azar);
  let salida = [dado(g), dado(g)];
  while (salida[0] === salida[1]) salida = [dado(g), dado(g)];
  const empieza = salida[0]! > salida[1]! ? 0 : 1;
  const base: EstadoPlakoto = {
    ...e,
    ...posicionInicialPlakoto(),
    azar: g.estado(),
    salida,
    ultima: null,
  };
  return conDados(base, empieza, [salida[empieza]!, salida[1 - empieza]!]);
}

const PUNTOS_VICTORIA: Record<TipoVictoriaPlakoto, number> = { simple: 1, doble: 2, madre: 2 };

/** Los puntos que vale una partida ganada de ese tipo. */
export const puntosVictoriaPlakoto = (tipo: TipoVictoriaPlakoto) => PUNTOS_VICTORIA[tipo];

function cerrarPartida(
  e: EstadoPlakoto,
  ganador: Asiento,
  tipo: TipoVictoriaPlakoto,
): EstadoPlakoto {
  const total = e.config.puntos;
  const puntos = puntosVictoriaPlakoto(tipo);
  const marcador = e.marcador.map((m, a) => (a === ganador ? Math.min(total, m + puntos) : m));
  const partida: ResultadoPartidaPlakoto = {
    ganador,
    tipo,
    puntos,
    marcadorTras: marcador,
    posicion: { puntos: e.puntos, atrapadas: e.atrapadas, fuera: e.fuera },
  };
  const cerrado: EstadoPlakoto = { ...e, marcador, partidas: [...e.partidas, partida] };
  if (marcador.some((m) => m >= total)) return { ...cerrado, fase: 'tirar', dados: [] };
  return nuevaPartida(cerrado);
}

const ganadorMatch = (e: EstadoPlakoto): Asiento | null => {
  const a = e.marcador.findIndex((m) => m >= e.config.puntos);
  return a < 0 ? null : a;
};

export const plakoto: Juego<ConfigPlakoto, EstadoPlakoto, AccionPlakoto, VistaPlakoto> = {
  id: 'plakoto',

  crear(config, semilla) {
    if (!PUNTOS_PLAKOTO.includes(config.puntos)) return error('El match es a 1, 3, 5 o 7 puntos');
    const vacio: EstadoPlakoto = {
      config,
      azar: crearAzar(semilla),
      ...posicionInicialPlakoto(),
      turno: 0,
      fase: 'tirar',
      dados: [],
      salida: [],
      marcador: [0, 0],
      ultima: null,
      partidas: [],
    };
    return ok(nuevaPartida(vacio));
  },

  asientos: () => 2,

  accionesLegales(e, asiento) {
    if (ganadorMatch(e) !== null || asiento !== e.turno) return [];
    if (e.fase === 'tirar') return [{ tipo: 'tirar' }];
    return turnosPlakoto(relativaPlakoto(e, asiento), e.dados).map((t) => ({
      tipo: 'mover',
      pasos: t.pasos,
    }));
  },

  transicion(e, asiento, accion) {
    if (accion.tipo === 'tirar') {
      const g = new Generador(e.azar);
      const dados = [dado(g), dado(g)];
      return conDados({ ...e, azar: g.estado() }, asiento, dados);
    }
    const { posicion, atrapo, solto, madre } = aplicarPasosPlakoto(
      relativaPlakoto(e, asiento),
      accion.pasos,
    );
    const ultima: JugadaPlakoto = { asiento, dados: e.dados, pasos: accion.pasos, atrapo, solto };
    const tras: EstadoPlakoto = { ...e, ...absolutaPlakoto(posicion, asiento), ultima };
    if (madre) return cerrarPartida(tras, asiento, 'madre');
    if (tras.fuera[asiento] === FICHAS_PLAKOTO) {
      return cerrarPartida(tras, asiento, tras.fuera[1 - asiento]! > 0 ? 'simple' : 'doble');
    }
    return { ...tras, turno: 1 - asiento, fase: 'tirar', dados: [] };
  },

  vistaDe(e, asiento) {
    const { azar: _azar, ...resto } = e;
    const ganador = ganadorMatch(e);
    return { ...resto, asiento, turno: ganador === null ? e.turno : null, ganador };
  },

  resultado(e): Fin | null {
    const ganador = ganadorMatch(e);
    if (ganador === null) return null;
    return { ganadores: [ganador], empate: false, puntos: e.marcador };
  },

  // A un punto no hay marcador de match que terminar.
  finAnticipado: (e) =>
    e.config.puntos === 1 ? null : anticipado(plakoto.resultado(e), e.marcador, 'mas', 2),
};
