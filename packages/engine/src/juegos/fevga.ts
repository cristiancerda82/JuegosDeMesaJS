import { crearAzar, Generador, type EstadoAzar } from '../baraja/azar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';

// ── Tipos ────────────────────────────────────────────────────────────────────

export const PUNTOS_FEVGA = [1, 3, 5, 7] as const;
export const FICHAS_FEVGA = 15;
/** El destino de una ficha que sale, en la numeración de quien mueve. */
export const SALIDA_FEVGA = 0;
/** Puntos seguidos que forman una barrera. */
export const BARRERA_FEVGA = 6;
/** La primera ficha libera a las demás al llegar a este punto (el cuadrante de salida del rival). */
export const LLEGADA_PRIMERA_FEVGA = 12;

export interface ConfigFevga {
  /** Puntos del match. */
  readonly puntos: (typeof PUNTOS_FEVGA)[number];
}

export const CONFIG_FEVGA_POR_DEFECTO: ConfigFevga = { puntos: 5 };

/** Un movimiento de una ficha, en la numeración de quien mueve: 0 es la salida. */
export interface PasoFevga {
  readonly desde: number;
  readonly hasta: number;
}

export type AccionFevga =
  { readonly tipo: 'tirar' } | { readonly tipo: 'mover'; readonly pasos: readonly PasoFevga[] };

export type FaseFevga = 'tirar' | 'mover';

/**
 * La posición absoluta. `puntos`: las fichas de cada punto, indexado por el punto del asiento 0
 * menos 1, positivas del asiento 0 y negativas del 1 (el punto p del asiento 1 es el punto
 * `(p + 11) % 24 + 1` del asiento 0). `fuera`: las fichas sacadas de cada asiento.
 */
export interface PosicionFevga {
  readonly puntos: readonly number[];
  readonly fuera: readonly number[];
}

export interface JugadaFevga {
  readonly asiento: Asiento;
  readonly dados: readonly number[];
  /** Vacío cuando no pudo mover. */
  readonly pasos: readonly PasoFevga[];
}

/** `simple`: 1 punto; `doble`: el rival no sacó ninguna, 2. */
export type TipoVictoriaFevga = 'simple' | 'doble';

export interface ResultadoPartidaFevga {
  readonly ganador: Asiento;
  readonly tipo: TipoVictoriaFevga;
  readonly puntos: number;
  readonly marcadorTras: readonly number[];
  /** La posición tal como acabó la partida. */
  readonly posicion: PosicionFevga;
}

export interface EstadoFevga extends PosicionFevga {
  readonly config: ConfigFevga;
  readonly azar: EstadoAzar;
  readonly turno: Asiento;
  readonly fase: FaseFevga;
  /** Los dados tirados en el turno; vacío antes de tirar. */
  readonly dados: readonly number[];
  /** Los dados de la salida de la partida en curso, por asiento. */
  readonly salida: readonly number[];
  readonly marcador: readonly number[];
  readonly ultima: JugadaFevga | null;
  readonly partidas: readonly ResultadoPartidaFevga[];
}

/** Todo está a la vista menos el azar, que diría los dados por tirar. */
export interface VistaFevga extends Omit<EstadoFevga, 'azar' | 'turno'> {
  readonly asiento: Asiento | null;
  /** `null` cuando el match ha terminado. */
  readonly turno: Asiento | null;
  readonly ganador: Asiento | null;
}

// ── Posición relativa ────────────────────────────────────────────────────────

/**
 * La posición desde el punto de vista de quien mueve, para generar jugadas sin crear estados: los
 * índices 1 a 24 son sus puntos (positivas sus fichas y negativas las del rival), 0 son sus fichas
 * fuera y `FUERA_RIVAL_FEVGA`, las del rival.
 */
export type RelativaFevga = Int8Array;
export const FUERA_RIVAL_FEVGA = 25;
const TAMANIO = 26;

/** El punto p de un jugador en la numeración del otro: los dos se separan 12 puntos. */
export const puntoDelOtroFevga = (p: number) => ((p + 11) % 24) + 1;

export function relativaFevga(p: PosicionFevga, asiento: Asiento): RelativaFevga {
  const r = new Int8Array(TAMANIO);
  for (let punto = 1; punto <= 24; punto++) {
    r[punto] =
      asiento === 0 ? p.puntos[punto - 1]! : 0 - p.puntos[puntoDelOtroFevga(punto) - 1]! || 0;
  }
  r[SALIDA_FEVGA] = p.fuera[asiento]!;
  r[FUERA_RIVAL_FEVGA] = p.fuera[1 - asiento]!;
  return r;
}

export function absolutaFevga(r: RelativaFevga, asiento: Asiento): PosicionFevga {
  const puntos = new Array<number>(24).fill(0);
  for (let punto = 1; punto <= 24; punto++) {
    if (asiento === 0) puntos[punto - 1] = r[punto]!;
    else puntos[puntoDelOtroFevga(punto) - 1] = 0 - r[punto]! || 0;
  }
  const fuera =
    asiento === 0
      ? [r[SALIDA_FEVGA]!, r[FUERA_RIVAL_FEVGA]!]
      : [r[FUERA_RIVAL_FEVGA]!, r[SALIDA_FEVGA]!];
  return { puntos, fuera };
}

/** La misma posición vista por el rival. */
export function girarFevga(r: RelativaFevga): RelativaFevga {
  const g = new Int8Array(TAMANIO);
  for (let q = 1; q <= 24; q++) g[q] = 0 - r[puntoDelOtroFevga(q)]! || 0;
  g[SALIDA_FEVGA] = r[FUERA_RIVAL_FEVGA]!;
  g[FUERA_RIVAL_FEVGA] = r[SALIDA_FEVGA]!;
  return g;
}

// ── Reglas de cada paso ──────────────────────────────────────────────────────

/** Todas las fichas propias que quedan en el tablero están en casa (puntos 1 a 6). */
function todasEnCasa(r: RelativaFevga): boolean {
  for (let i = 7; i <= 24; i++) if (r[i]! > 0) return false;
  return true;
}

/**
 * La regla de la primera ficha: mientras ninguna ficha propia ha llegado al punto 12 o más abajo
 * (ni ha salido), solo puede salir una ficha del punto 24. Devuelve si `desde` puede moverse.
 */
export function primeraFichaPermite(r: RelativaFevga, desde: number): boolean {
  if (desde !== 24 || r[24]! === 0 || r[SALIDA_FEVGA]! > 0) return true;
  let salidas = 0;
  for (let i = 1; i <= 23; i++) {
    if (r[i]! <= 0) continue;
    if (i <= LLEGADA_PRIMERA_FEVGA) return true;
    salidas += r[i]!;
  }
  return salidas === 0;
}

/**
 * Si tras ocupar el punto `p` quien mueve tiene una barrera prohibida que pasa por él: 6 puntos
 * seguidos en el camino del rival (contados en su numeración) sin ninguna ficha del rival delante.
 */
export function barreraProhibida(r: RelativaFevga, p: number): boolean {
  const q = puntoDelOtroFevga(p);
  const mia = (x: number) => x >= 1 && x <= 24 && r[puntoDelOtroFevga(x)]! > 0;
  let bajo = q;
  while (mia(bajo - 1)) bajo--;
  let alto = q;
  while (mia(alto + 1)) alto++;
  if (alto - bajo + 1 < BARRERA_FEVGA) return false;
  // Delante de la barrera, para el rival, son sus puntos más bajos.
  for (let x = 1; x < bajo; x++) if (r[puntoDelOtroFevga(x)]! < 0) return false;
  return true;
}

/** El destino de una ficha desde `desde` con el dado `d`, o `null` si no puede. */
export function destinoFevga(r: RelativaFevga, desde: number, d: number): number | null {
  if (desde < 1 || desde > 24 || r[desde]! <= 0) return null;
  if (!primeraFichaPermite(r, desde)) return null;
  const hasta = desde - d;
  if (hasta >= 1) {
    if (r[hasta]! < 0) return null;
    if (r[hasta] === 0) {
      // La barrera se mira con la ficha ya movida: si deja `desde` vacío, ya no cuenta.
      r[desde]!--;
      r[hasta] = 1;
      const prohibida = barreraProhibida(r, hasta);
      r[desde]!++;
      r[hasta] = 0;
      if (prohibida) return null;
    }
    return hasta;
  }
  if (!todasEnCasa(r)) return null;
  if (hasta === 0) return SALIDA_FEVGA;
  // Con un dado mayor, solo si no quedan fichas en puntos más altos.
  for (let i = desde + 1; i <= 6; i++) if (r[i]! > 0) return null;
  return SALIDA_FEVGA;
}

/** Mueve una ficha (sin comprobar). Modifica `r`. */
export function moverFevga(r: RelativaFevga, desde: number, hasta: number): void {
  r[desde]!--;
  r[hasta]!++;
}

export interface TurnoFevga {
  readonly pasos: readonly PasoFevga[];
  readonly posicion: RelativaFevga;
}

/**
 * Una clave exacta de las fichas propias, lo único que cambia dentro de un turno: 4 bits por punto
 * (de 0 a 15 fichas), los puntos 0 a 12 en `bajo` y los 13 a 24 en `alto`, los dos por debajo de
 * 2^53. Se lleva al día en cada movimiento sin recorrer la posición.
 */
const PESO = Array.from({ length: 25 }, (_, p) => 16 ** (p <= 12 ? p : p - 13));
const MITAD = 12;

/**
 * Todas las formas legales de jugar los dados desde `r` (spec juego-fevga): las que usan más dados
 * y, si solo se puede usar uno, el mayor; sin dos que dejen la misma posición. Vacía si no se puede
 * mover. Con `repetidas`, todas las secuencias, en cualquier orden y aunque dejen la misma
 * posición: las que necesita la mesa para que el jugador mueva las fichas en el orden que quiera.
 */
export function turnosFevga(
  r: RelativaFevga,
  dados: readonly number[],
  repetidas = false,
): TurnoFevga[] {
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
    pasos: PasoFevga[];
    posicion: RelativaFevga;
    dado: number;
    bajo: number;
    alto: number;
  }[] = [];
  // Las reglas de la primera ficha y de las barreras hacen que el orden importe, así que se
  // exploran todos los órdenes; una posición ya vista con los mismos dados por jugar no se repite.
  const vistas = new Map<number, Set<number>>();
  const yaVista = (bajo: number, alto: number) => {
    let conjunto = vistas.get(bajo);
    if (conjunto === undefined) vistas.set(bajo, (conjunto = new Set()));
    if (conjunto.has(alto)) return true;
    conjunto.add(alto);
    return false;
  };
  const sumar = (p: number, n: number, bajo: number, alto: number): [number, number] =>
    p <= MITAD ? [bajo + n * PESO[p]!, alto] : [bajo, alto + n * PESO[p]!];

  function buscar(
    pos: RelativaFevga,
    resto: number[],
    pasos: PasoFevga[],
    primero: number,
    bajo: number,
    alto: number,
  ) {
    // El número de dados por jugar (0 a 4) va encima de los 48 bits de `alto`.
    if (!repetidas && pasos.length > 0 && yaVista(bajo, alto + resto.length * 2 ** 48)) return;
    let siguio = false;
    if (resto.length > 0) {
      const d = resto[0]!;
      for (let desde = 24; desde >= 1; desde--) {
        const hasta = destinoFevga(pos, desde, d);
        if (hasta === null) continue;
        siguio = true;
        const nueva = pos.slice();
        moverFevga(nueva, desde, hasta);
        const [b1, a1] = sumar(desde, -1, bajo, alto);
        const [b2, a2] = sumar(hasta, 1, b1, a1);
        buscar(
          nueva,
          resto.slice(1),
          [...pasos, { desde, hasta }],
          pasos.length === 0 ? d : primero,
          b2,
          a2,
        );
      }
    }
    if (!siguio && pasos.length > 0) {
      hojas.push({ pasos, posicion: pos, dado: primero, bajo, alto });
      maxUsados = Math.max(maxUsados, pasos.length);
      if (pasos.length === 1) maxDado = Math.max(maxDado, primero);
    }
  }

  let bajo = 0;
  let alto = 0;
  for (let p = 0; p <= 24; p++) {
    if (r[p]! > 0) [bajo, alto] = sumar(p, r[p]!, bajo, alto);
  }
  for (const orden of ordenes) buscar(r, orden, [], 0, bajo, alto);
  vistas.clear();
  const turnos: TurnoFevga[] = [];
  for (const h of hojas) {
    if (h.pasos.length < maxUsados) continue;
    if (maxUsados === 1 && a !== b && h.dado !== maxDado) continue;
    if (!repetidas && yaVista(h.bajo, h.alto)) continue;
    turnos.push({ pasos: h.pasos, posicion: h.posicion });
  }
  return turnos;
}

/** Aplica los pasos de un turno a una copia de `r`. */
export function aplicarPasosFevga(r: RelativaFevga, pasos: readonly PasoFevga[]): RelativaFevga {
  const posicion = r.slice();
  for (const p of pasos) moverFevga(posicion, p.desde, p.hasta);
  return posicion;
}

/** Los puntos que le faltan a un asiento para sacar todas sus fichas. */
export function pipsFevga(p: PosicionFevga, asiento: Asiento): number {
  const r = relativaFevga(p, asiento);
  let pips = 0;
  for (let i = 1; i <= 24; i++) if (r[i]! > 0) pips += r[i]! * i;
  return pips;
}

// ── Partida ──────────────────────────────────────────────────────────────────

/** Las 15 fichas de cada uno en su punto 24, que es el 12 del otro. */
export function posicionInicialFevga(): PosicionFevga {
  const puntos = new Array<number>(24).fill(0);
  puntos[23] = FICHAS_FEVGA;
  puntos[puntoDelOtroFevga(24) - 1] = -FICHAS_FEVGA;
  return { puntos, fuera: [0, 0] };
}

const dado = (g: Generador) => g.enteroHasta(6) + 1;

/** Empieza el turno de `asiento` con `dados`: si no puede mover, lo apunta y pasa al rival. */
function conDados(base: EstadoFevga, asiento: Asiento, dados: readonly number[]): EstadoFevga {
  if (turnosFevga(relativaFevga(base, asiento), dados).length > 0) {
    return { ...base, turno: asiento, fase: 'mover', dados };
  }
  return {
    ...base,
    turno: 1 - asiento,
    fase: 'tirar',
    dados: [],
    ultima: { asiento, dados, pasos: [] },
  };
}

/** Prepara una partida nueva del match con la salida. */
function nuevaPartida(e: EstadoFevga): EstadoFevga {
  const g = new Generador(e.azar);
  let salida = [dado(g), dado(g)];
  while (salida[0] === salida[1]) salida = [dado(g), dado(g)];
  const empieza = salida[0]! > salida[1]! ? 0 : 1;
  const base: EstadoFevga = {
    ...e,
    ...posicionInicialFevga(),
    azar: g.estado(),
    salida,
    ultima: null,
  };
  return conDados(base, empieza, [salida[empieza]!, salida[1 - empieza]!]);
}

const PUNTOS_VICTORIA: Record<TipoVictoriaFevga, number> = { simple: 1, doble: 2 };

/** Los puntos que vale una partida ganada de ese tipo. */
export const puntosVictoriaFevga = (tipo: TipoVictoriaFevga) => PUNTOS_VICTORIA[tipo];

function cerrarPartida(e: EstadoFevga, ganador: Asiento, tipo: TipoVictoriaFevga): EstadoFevga {
  const total = e.config.puntos;
  const puntos = puntosVictoriaFevga(tipo);
  const marcador = e.marcador.map((m, a) => (a === ganador ? Math.min(total, m + puntos) : m));
  const partida: ResultadoPartidaFevga = {
    ganador,
    tipo,
    puntos,
    marcadorTras: marcador,
    posicion: { puntos: e.puntos, fuera: e.fuera },
  };
  const cerrado: EstadoFevga = { ...e, marcador, partidas: [...e.partidas, partida] };
  if (marcador.some((m) => m >= total)) return { ...cerrado, fase: 'tirar', dados: [] };
  return nuevaPartida(cerrado);
}

const ganadorMatch = (e: EstadoFevga): Asiento | null => {
  const a = e.marcador.findIndex((m) => m >= e.config.puntos);
  return a < 0 ? null : a;
};

export const fevga: Juego<ConfigFevga, EstadoFevga, AccionFevga, VistaFevga> = {
  id: 'fevga',

  crear(config, semilla) {
    if (!PUNTOS_FEVGA.includes(config.puntos)) return error('El match es a 1, 3, 5 o 7 puntos');
    const vacio: EstadoFevga = {
      config,
      azar: crearAzar(semilla),
      ...posicionInicialFevga(),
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
    return turnosFevga(relativaFevga(e, asiento), e.dados).map((t) => ({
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
    const posicion = aplicarPasosFevga(relativaFevga(e, asiento), accion.pasos);
    const ultima: JugadaFevga = { asiento, dados: e.dados, pasos: accion.pasos };
    const tras: EstadoFevga = { ...e, ...absolutaFevga(posicion, asiento), ultima };
    if (tras.fuera[asiento] === FICHAS_FEVGA) {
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
    e.config.puntos === 1 ? null : anticipado(fevga.resultado(e), e.marcador, 'mas', 2),
};
