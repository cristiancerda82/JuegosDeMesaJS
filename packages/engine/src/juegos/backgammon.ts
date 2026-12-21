import { crearAzar, Generador, type EstadoAzar } from '../baraja/azar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';

// ── Tipos ────────────────────────────────────────────────────────────────────

export const PUNTOS_BACKGAMMON = [1, 3, 5, 7] as const;
export const FICHAS_BACKGAMMON = 15;
/** El punto desde el que entran las fichas de la barra, en la numeración de quien mueve. */
export const BARRA = 25;
/** El destino de una ficha que sale, en la numeración de quien mueve. */
export const SALIDA = 0;
/** Valor máximo del cubo. */
export const CUBO_MAXIMO = 64;

export interface ConfigBackgammon {
  /** Puntos del match. */
  readonly puntos: (typeof PUNTOS_BACKGAMMON)[number];
  /** Si se juega con el cubo de doblar. */
  readonly cubo: boolean;
  /** La posición de salida; sin la opción, la clásica (partidas y salas de antes). */
  readonly salida?: SalidaBackgammon;
}

/** Las posiciones de salida: la clásica y la del Nackgammon, con cuatro fichas atrás. */
export type SalidaBackgammon = 'clasica' | 'nackgammon';

export const CONFIG_BACKGAMMON_POR_DEFECTO: ConfigBackgammon = { puntos: 5, cubo: true };

export const salidaBackgammon = (config: ConfigBackgammon): SalidaBackgammon =>
  config.salida ?? 'clasica';

/** Un movimiento de una ficha, en la numeración de quien mueve: 25 es la barra y 0, la salida. */
export interface PasoBackgammon {
  readonly desde: number;
  readonly hasta: number;
}

export type AccionBackgammon =
  | { readonly tipo: 'tirar' }
  | { readonly tipo: 'doblar' }
  | { readonly tipo: 'aceptar' }
  | { readonly tipo: 'rechazar' }
  | { readonly tipo: 'mover'; readonly pasos: readonly PasoBackgammon[] };

export type FaseBackgammon = 'tirar' | 'doble' | 'mover';

/**
 * Fichas por punto, indexado por el punto del asiento 0 menos 1: positivas del asiento 0 y
 * negativas del asiento 1. El punto p del asiento 1 es el índice `24 − p`.
 */
export type PuntosBackgammon = readonly number[];

export interface PosicionBackgammon {
  readonly puntos: PuntosBackgammon;
  readonly barra: readonly number[];
  readonly fuera: readonly number[];
}

export interface CuboBackgammon {
  readonly valor: number;
  /** `null` mientras está en el centro. */
  readonly duenio: Asiento | null;
}

export type JugadaBackgammon =
  | {
      readonly asiento: Asiento;
      readonly tipo: 'mover';
      readonly dados: readonly number[];
      /** Vacío cuando no pudo mover. */
      readonly pasos: readonly PasoBackgammon[];
      /** Los puntos (en la numeración de quien movió) donde comió una ficha. */
      readonly comidas: readonly number[];
    }
  | { readonly asiento: Asiento; readonly tipo: 'doblar' | 'aceptar' | 'rechazar' };

export type TipoVictoria = 'simple' | 'gammon' | 'backgammon' | 'rechazo';

export interface ResultadoPartidaBackgammon {
  readonly ganador: Asiento;
  readonly tipo: TipoVictoria;
  /** El valor del cubo con el que acabó (antes del doble rechazado). */
  readonly cubo: number;
  readonly puntos: number;
  readonly marcadorTras: readonly number[];
  /** La posición tal como acabó la partida. */
  readonly posicion: PosicionBackgammon;
}

export interface EstadoBackgammon extends PosicionBackgammon {
  readonly config: ConfigBackgammon;
  readonly azar: EstadoAzar;
  readonly turno: Asiento;
  readonly fase: FaseBackgammon;
  /** Los dados tirados en el turno; vacío antes de tirar. */
  readonly dados: readonly number[];
  /** Los dados de la salida de la partida en curso, por asiento. */
  readonly salida: readonly number[];
  readonly cubo: CuboBackgammon;
  readonly marcador: readonly number[];
  /** La partida en curso es la Crawford: no se puede doblar. */
  readonly crawford: boolean;
  /** Ya se jugó la partida Crawford del match. */
  readonly crawfordJugada: boolean;
  readonly ultima: JugadaBackgammon | null;
  readonly partidas: readonly ResultadoPartidaBackgammon[];
}

/** Todo está a la vista menos el azar, que diría los dados por tirar. */
export interface VistaBackgammon extends Omit<EstadoBackgammon, 'azar' | 'turno'> {
  readonly asiento: Asiento | null;
  /** `null` cuando el match ha terminado. */
  readonly turno: Asiento | null;
  readonly ganador: Asiento | null;
}

// ── Posición relativa ────────────────────────────────────────────────────────

/**
 * La posición desde el punto de vista de quien mueve, para generar jugadas sin crear estados:
 * los índices 1 a 24 son sus puntos (positivas las suyas, negativas las del rival), 25 su barra,
 * 0 sus fichas fuera, 26 la barra del rival y 27 las fichas fuera del rival.
 */
export type Relativa = Int8Array;
export const BARRA_RIVAL = 26;
export const FUERA_RIVAL = 27;

export function relativa(p: PosicionBackgammon, asiento: Asiento): Relativa {
  const r = new Int8Array(28);
  for (let i = 0; i < 24; i++) {
    const v = p.puntos[i]!;
    if (asiento === 0) r[i + 1] = v;
    else r[24 - i] = -v;
  }
  r[BARRA] = p.barra[asiento]!;
  r[SALIDA] = p.fuera[asiento]!;
  r[BARRA_RIVAL] = p.barra[1 - asiento]!;
  r[FUERA_RIVAL] = p.fuera[1 - asiento]!;
  return r;
}

export function absoluta(r: Relativa, asiento: Asiento): PosicionBackgammon {
  const puntos = Array.from({ length: 24 }, (_, i) => (asiento === 0 ? r[i + 1]! : -r[24 - i]!));
  const barra = asiento === 0 ? [r[BARRA]!, r[BARRA_RIVAL]!] : [r[BARRA_RIVAL]!, r[BARRA]!];
  const fuera = asiento === 0 ? [r[SALIDA]!, r[FUERA_RIVAL]!] : [r[FUERA_RIVAL]!, r[SALIDA]!];
  return { puntos, barra, fuera };
}

/** La misma posición vista por el rival. */
export function girar(r: Relativa): Relativa {
  const g = new Int8Array(28);
  for (let i = 1; i <= 24; i++) g[25 - i] = -r[i]!;
  g[BARRA] = r[BARRA_RIVAL]!;
  g[SALIDA] = r[FUERA_RIVAL]!;
  g[BARRA_RIVAL] = r[BARRA]!;
  g[FUERA_RIVAL] = r[SALIDA]!;
  return g;
}

/** Todas las fichas propias están en casa (puntos 1 a 6). */
function todasEnCasa(r: Relativa): boolean {
  if (r[BARRA]! > 0) return false;
  for (let i = 7; i <= 24; i++) if (r[i]! > 0) return false;
  return true;
}

/** El destino de una ficha desde `desde` con el dado `d`, o `null` si no puede. */
export function destino(r: Relativa, desde: number, d: number): number | null {
  if (desde === BARRA ? r[BARRA]! === 0 : r[desde]! <= 0) return null;
  if (r[BARRA]! > 0 && desde !== BARRA) return null;
  const hasta = desde - d;
  if (hasta >= 1) return r[hasta]! >= -1 ? hasta : null;
  if (!todasEnCasa(r)) return null;
  if (hasta === 0) return SALIDA;
  // Con un dado mayor, solo si no quedan fichas en puntos más altos.
  for (let i = desde + 1; i <= 6; i++) if (r[i]! > 0) return null;
  return SALIDA;
}

/** Mueve una ficha (sin comprobar) y dice si comió. Modifica `r`. */
export function mover(r: Relativa, desde: number, hasta: number): boolean {
  if (desde === BARRA) r[BARRA]!--;
  else r[desde]!--;
  if (hasta === SALIDA) {
    r[SALIDA]!++;
    return false;
  }
  const comio = r[hasta] === -1;
  if (comio) {
    r[hasta] = 0;
    r[BARRA_RIVAL]!++;
  }
  r[hasta]!++;
  return comio;
}

export interface TurnoBackgammon {
  readonly pasos: readonly PasoBackgammon[];
  readonly posicion: Relativa;
}

const clave = (r: Relativa) => r.join(',');

/**
 * Todas las formas legales de jugar los dados desde `r` (spec juego-backgammon): las que usan
 * más dados y, si solo se puede usar uno, el mayor; sin dos que dejen la misma posición. Vacía si
 * no se puede mover. Con 
epetidas, todas las secuencias, en cualquier orden y aunque dejen la misma
 * posición: las que necesita la mesa para que el jugador mueva las fichas en el orden que quiera.
 */
export function turnosBackgammon(
  r: Relativa,
  dados: readonly number[],
  repetidas = false,
): TurnoBackgammon[] {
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
  const hojas: { pasos: PasoBackgammon[]; posicion: Relativa; usados: number; dado: number }[] = [];

  // Con dobles, mover las fichas de arriba abajo da todas las posiciones sin repetir órdenes.
  function buscar(pos: Relativa, resto: number[], pasos: PasoBackgammon[], primero: number) {
    let siguio = false;
    if (resto.length > 0) {
      const d = resto[0]!;
      const tope = a === b && !repetidas && pasos.length > 0 ? pasos.at(-1)!.desde : BARRA;
      for (let desde = tope; desde >= 1; desde--) {
        const hasta = destino(pos, desde, d);
        if (hasta === null) continue;
        siguio = true;
        const nueva = pos.slice();
        mover(nueva, desde, hasta);
        buscar(
          nueva,
          resto.slice(1),
          [...pasos, { desde, hasta }],
          pasos.length === 0 ? d : primero,
        );
      }
    }
    if (!siguio && pasos.length > 0) {
      hojas.push({ pasos, posicion: pos, usados: pasos.length, dado: primero });
      maxUsados = Math.max(maxUsados, pasos.length);
      if (pasos.length === 1) maxDado = Math.max(maxDado, primero);
    }
  }

  for (const orden of ordenes) buscar(r, orden, [], 0);
  const vistos = new Set<string>();
  const turnos: TurnoBackgammon[] = [];
  for (const h of hojas) {
    if (h.usados < maxUsados) continue;
    if (maxUsados === 1 && a !== b && h.dado !== maxDado) continue;
    const k = repetidas ? '' : clave(h.posicion);
    if (!repetidas && vistos.has(k)) continue;
    vistos.add(k);
    turnos.push({ pasos: h.pasos, posicion: h.posicion });
  }
  return turnos;
}

/** Aplica los pasos de un turno a una copia de `r`; devuelve la posición y dónde comió. */
export function aplicarPasos(
  r: Relativa,
  pasos: readonly PasoBackgammon[],
): { posicion: Relativa; comidas: number[] } {
  const posicion = r.slice();
  const comidas: number[] = [];
  for (const p of pasos) if (mover(posicion, p.desde, p.hasta)) comidas.push(p.hasta);
  return { posicion, comidas };
}

/** Los puntos que le faltan a un asiento para sacar todas sus fichas. */
export function pipsBackgammon(p: PosicionBackgammon, asiento: Asiento): number {
  const r = relativa(p, asiento);
  let pips = r[BARRA]! * 25;
  for (let i = 1; i <= 24; i++) if (r[i]! > 0) pips += r[i]! * i;
  return pips;
}

// ── Partida ──────────────────────────────────────────────────────────────────

/** Las fichas de cada jugador en cada punto de su numeración al empezar, según la salida. */
export const SALIDAS_BACKGAMMON: Record<SalidaBackgammon, readonly (readonly [number, number])[]> =
  {
    clasica: [
      [24, 2],
      [13, 5],
      [8, 3],
      [6, 5],
    ],
    nackgammon: [
      [24, 2],
      [23, 2],
      [13, 4],
      [8, 3],
      [6, 4],
    ],
  };

/**
 * La posición inicial de la salida: en la clásica, 2 fichas en el 24, 5 en el 13, 3 en el 8 y 5
 * en el 6 de cada uno; en el Nackgammon, 2 en el 24, 2 en el 23, 4 en el 13, 3 en el 8 y 4 en el 6.
 */
export function posicionInicialBackgammon(
  salida: SalidaBackgammon = 'clasica',
): PosicionBackgammon {
  const puntos = new Array<number>(24).fill(0);
  for (const [p, n] of SALIDAS_BACKGAMMON[salida]) {
    puntos[p - 1] = n;
    puntos[24 - p] = -n;
  }
  return { puntos, barra: [0, 0], fuera: [0, 0] };
}

const dado = (g: Generador) => g.enteroHasta(6) + 1;

/**
 * Empieza el turno de `asiento` con `dados`: si no puede mover, lo apunta y pasa al rival.
 * `base` ya trae la posición y el resto del estado.
 */
function conDados(
  base: EstadoBackgammon,
  asiento: Asiento,
  dados: readonly number[],
): EstadoBackgammon {
  if (turnosBackgammon(relativa(base, asiento), dados).length > 0) {
    return { ...base, turno: asiento, fase: 'mover', dados };
  }
  return {
    ...base,
    turno: 1 - asiento,
    fase: 'tirar',
    dados: [],
    ultima: { asiento, tipo: 'mover', dados, pasos: [], comidas: [] },
  };
}

/** Prepara una partida nueva del match con la salida. */
function nuevaPartida(e: EstadoBackgammon): EstadoBackgammon {
  const g = new Generador(e.azar);
  let salida = [dado(g), dado(g)];
  while (salida[0] === salida[1]) salida = [dado(g), dado(g)];
  const empieza = salida[0]! > salida[1]! ? 0 : 1;
  const base: EstadoBackgammon = {
    ...e,
    ...posicionInicialBackgammon(salidaBackgammon(e.config)),
    azar: g.estado(),
    salida,
    cubo: { valor: 1, duenio: null },
    ultima: null,
  };
  return conDados(base, empieza, [salida[empieza]!, salida[1 - empieza]!]);
}

/** El tipo de victoria al sacar `ganador` su última ficha. */
function victoria(p: PosicionBackgammon, ganador: Asiento): TipoVictoria {
  const perdedor = 1 - ganador;
  if (p.fuera[perdedor]! > 0) return 'simple';
  const r = relativa(p, ganador);
  let enCasa = false;
  for (let i = 1; i <= 6; i++) if (r[i]! < 0) enCasa = true;
  return p.barra[perdedor]! > 0 || enCasa ? 'backgammon' : 'gammon';
}

const MULTIPLICADOR: Record<TipoVictoria, number> = {
  simple: 1,
  gammon: 2,
  backgammon: 3,
  rechazo: 1,
};

/** Los puntos que vale una partida ganada de ese tipo con el cubo en cubo. */
export const puntosVictoria = (tipo: TipoVictoria, cubo: number) => cubo * MULTIPLICADOR[tipo];

function cerrarPartida(
  e: EstadoBackgammon,
  ganador: Asiento,
  tipo: TipoVictoria,
): EstadoBackgammon {
  const total = e.config.puntos;
  const puntos = puntosVictoria(tipo, e.cubo.valor);
  const marcador = e.marcador.map((m, a) => (a === ganador ? Math.min(total, m + puntos) : m));
  const partida: ResultadoPartidaBackgammon = {
    ganador,
    tipo,
    cubo: e.cubo.valor,
    puntos,
    marcadorTras: marcador,
    posicion: { puntos: e.puntos, barra: e.barra, fuera: e.fuera },
  };
  const cerrado: EstadoBackgammon = { ...e, marcador, partidas: [...e.partidas, partida] };
  if (marcador.some((m) => m >= total)) return { ...cerrado, fase: 'tirar', dados: [] };
  // Regla Crawford: la partida justo después de que alguien se quede a un punto.
  const crawford = !e.crawfordJugada && marcador.some((m) => m === total - 1);
  return nuevaPartida({ ...cerrado, crawford, crawfordJugada: e.crawfordJugada || crawford });
}

const ganadorMatch = (e: EstadoBackgammon): Asiento | null => {
  const a = e.marcador.findIndex((m) => m >= e.config.puntos);
  return a < 0 ? null : a;
};

/**
 * Si `asiento` puede doblar ahora: con el cubo en el centro o suyo, fuera de la partida Crawford
 * y si el valor del cubo no le basta ya para ganar el match.
 */
export function puedeDoblar(e: Omit<EstadoBackgammon, 'azar'>, asiento: Asiento): boolean {
  return (
    e.config.cubo &&
    e.fase === 'tirar' &&
    !e.crawford &&
    (e.cubo.duenio === null || e.cubo.duenio === asiento) &&
    e.cubo.valor < CUBO_MAXIMO &&
    e.marcador[asiento]! + e.cubo.valor < e.config.puntos
  );
}

export const backgammon: Juego<
  ConfigBackgammon,
  EstadoBackgammon,
  AccionBackgammon,
  VistaBackgammon
> = {
  id: 'backgammon',

  crear(config, semilla) {
    if (!PUNTOS_BACKGAMMON.includes(config.puntos))
      return error('El match es a 1, 3, 5 o 7 puntos');
    if (typeof config.cubo !== 'boolean') return error('El cubo se activa o se desactiva');
    if (config.salida !== undefined && !(config.salida in SALIDAS_BACKGAMMON))
      return error('La salida es la clásica o la del Nackgammon');
    const vacio: EstadoBackgammon = {
      config,
      azar: crearAzar(semilla),
      ...posicionInicialBackgammon(salidaBackgammon(config)),
      turno: 0,
      fase: 'tirar',
      dados: [],
      salida: [],
      cubo: { valor: 1, duenio: null },
      marcador: [0, 0],
      crawford: false,
      crawfordJugada: false,
      ultima: null,
      partidas: [],
    };
    return ok(nuevaPartida(vacio));
  },

  asientos: () => 2,

  accionesLegales(e, asiento) {
    if (ganadorMatch(e) !== null || asiento !== e.turno) return [];
    if (e.fase === 'doble') return [{ tipo: 'aceptar' }, { tipo: 'rechazar' }];
    if (e.fase === 'tirar') {
      return puedeDoblar(e, asiento)
        ? [{ tipo: 'tirar' }, { tipo: 'doblar' }]
        : [{ tipo: 'tirar' }];
    }
    return turnosBackgammon(relativa(e, asiento), e.dados).map((t) => ({
      tipo: 'mover',
      pasos: t.pasos,
    }));
  },

  transicion(e, asiento, accion) {
    switch (accion.tipo) {
      case 'tirar': {
        const g = new Generador(e.azar);
        const dados = [dado(g), dado(g)];
        return conDados({ ...e, azar: g.estado() }, asiento, dados);
      }
      case 'doblar':
        return { ...e, fase: 'doble', turno: 1 - asiento, ultima: { asiento, tipo: 'doblar' } };
      case 'aceptar':
        return {
          ...e,
          fase: 'tirar',
          turno: 1 - asiento,
          cubo: { valor: e.cubo.valor * 2, duenio: asiento },
          ultima: { asiento, tipo: 'aceptar' },
        };
      case 'rechazar':
        return cerrarPartida(
          { ...e, ultima: { asiento, tipo: 'rechazar' } },
          1 - asiento,
          'rechazo',
        );
      case 'mover': {
        const { posicion, comidas } = aplicarPasos(relativa(e, asiento), accion.pasos);
        const ultima: JugadaBackgammon = {
          asiento,
          tipo: 'mover',
          dados: e.dados,
          pasos: accion.pasos,
          comidas,
        };
        const tras: EstadoBackgammon = { ...e, ...absoluta(posicion, asiento), ultima };
        if (tras.fuera[asiento] === FICHAS_BACKGAMMON) {
          return cerrarPartida(tras, asiento, victoria(tras, asiento));
        }
        return { ...tras, turno: 1 - asiento, fase: 'tirar', dados: [] };
      }
    }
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
    e.config.puntos === 1 ? null : anticipado(backgammon.resultado(e), e.marcador, 'mas', 2),
};
