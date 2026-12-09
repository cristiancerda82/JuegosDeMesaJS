import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import { cartaDeId, crearBaraja, type IdCarta } from '../baraja/cartas';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';
import {
  botesEnJuegoHoldem,
  botesHoldem,
  ciegasHoldem,
  FICHAS_INICIALES_HOLDEM,
  type BoteHoldem,
  type BoteRepartidoHoldem,
} from './holdem';
import { ordenarCambio } from './poker-cinco';

/**
 * Giley (design, decisiones 1-4): el torneo y los botes del Póker de cinco cartas con la baraja
 * española de 28 cartas, una postura de quien da y tres rondas de envites intercaladas con el
 * reparto (2 cartas, 2 más y el descarte). Gana quien suma más puntos de un mismo palo.
 */

// ── Tipos ────────────────────────────────────────────────────────────────────

export interface ConfigGiley {
  /** De 2 a 5 jugadores, cada uno por su cuenta. */
  readonly jugadores: 2 | 3 | 4 | 5;
}

export const CONFIG_GILEY_POR_DEFECTO: ConfigGiley = { jugadores: 4 };

/** Cartas que se reparten en cada uno de los dos repartos. */
export const CARTAS_POR_REPARTO_GILEY = 2;

export type FaseGiley = 'envite1' | 'envite2' | 'descarte' | 'envite3';

export type AccionGiley =
  /** No querer: deja la mano. */
  | { readonly tipo: 'retirarse' }
  | { readonly tipo: 'pasar' }
  /** Aceptar el envite más alto. */
  | { readonly tipo: 'igualar' }
  /** Envidar o reenvidar hasta esta cantidad total en la ronda. */
  | { readonly tipo: 'subir'; readonly hasta: number }
  /** Las cartas de las que se descarta, ordenadas (`ordenarCambio`). */
  | { readonly tipo: 'cambiar'; readonly cartas: readonly IdCarta[] };

export interface ManoEnsenadaGiley {
  readonly asiento: Asiento;
  readonly cartas: readonly IdCarta[];
  readonly puntos: number;
}

export interface ResultadoManoGiley {
  readonly numeroMano: number;
  readonly dador: Asiento;
  readonly ensenadas: readonly ManoEnsenadaGiley[];
  readonly botes: readonly BoteRepartidoHoldem[];
  /** Quien se llevó el bote porque los demás no quisieron; `null` si se enseñaron las cartas. */
  readonly sinEnsenar: Asiento | null;
  readonly fichasTras: readonly number[];
  readonly eliminadosTras: readonly boolean[];
}

export interface EstadoGiley {
  readonly config: ConfigGiley;
  readonly azar: EstadoAzar;
  readonly numeroMano: number;
  readonly dador: Asiento;
  /** La postura de la mano según la escala. */
  readonly postura: number;
  /** Lo que puso quien da de postura (menos si no tenía bastantes fichas): es de todos. */
  readonly fondo: number;
  /** Fichas que le quedan a cada uno, sin lo que ya ha puesto en la mano. */
  readonly fichas: readonly number[];
  readonly eliminados: readonly boolean[];
  /** Orden en que han caído los eliminados. */
  readonly eliminacion: readonly Asiento[];
  readonly manos: readonly (readonly IdCarta[])[];
  /** Boca abajo; se roba la primera. */
  readonly mazo: readonly IdCarta[];
  /** Las cartas descartadas en la mano, boca abajo. */
  readonly descartes: readonly IdCarta[];
  readonly fase: FaseGiley;
  readonly turno: Asiento;
  /** Lo envidado en la ronda. */
  readonly apuestas: readonly number[];
  /** Lo envidado en toda la mano, sin la postura, para los botes. */
  readonly aportado: readonly number[];
  readonly retirados: readonly boolean[];
  readonly allIn: readonly boolean[];
  readonly apuestaMaxima: number;
  /** Tamaño del último envite o reenvite completo de la ronda. */
  readonly ultimaSubida: number;
  /** Quién tiene que hablar todavía en la ronda (o descartarse, en el descarte). */
  readonly pendientes: readonly boolean[];
  /** Falso para quien solo puede aceptar o no querer tras un reenvite con todo corto. */
  readonly puedeSubir: readonly boolean[];
  /** Cuántas cartas cambió cada uno en la mano; `null` si aún no se ha descartado. */
  readonly cambiadas: readonly (number | null)[];
  readonly ultimaAccion: {
    readonly asiento: Asiento;
    readonly tipo: AccionGiley['tipo'];
    /** Lo envidado, o las cartas cambiadas. */
    readonly cantidad: number;
  } | null;
  readonly resultadosManos: readonly ResultadoManoGiley[];
}

export interface VistaGiley {
  readonly config: ConfigGiley;
  readonly asiento: Asiento | null;
  readonly miMano: readonly IdCarta[] | null;
  /** Los puntos de la mano propia; 0 si no juega. */
  readonly misPuntos: number;
  readonly numeroMano: number;
  readonly dador: Asiento;
  /** El primero en hablar en cada ronda: el siguiente a quien da. */
  readonly mano: Asiento;
  readonly postura: number;
  readonly fichas: readonly number[];
  readonly eliminados: readonly boolean[];
  readonly eliminacion: readonly Asiento[];
  /** Cuántas cartas tapadas tiene cada uno (0 si no juega la mano). */
  readonly cartasEnMano: readonly number[];
  readonly fase: FaseGiley;
  readonly turno: Asiento | null;
  readonly apuestas: readonly number[];
  readonly aportado: readonly number[];
  readonly retirados: readonly boolean[];
  readonly allIn: readonly boolean[];
  readonly apuestaMaxima: number;
  readonly ultimaSubida: number;
  readonly cambiadas: readonly (number | null)[];
  /** Los botes con lo puesto hasta ahora, la postura incluida. */
  readonly botes: readonly BoteHoldem[];
  readonly ultimaAccion: EstadoGiley['ultimaAccion'];
  readonly resultadosManos: readonly ResultadoManoGiley[];
}

// ── Baraja y puntos ──────────────────────────────────────────────────────────

/** La baraja española sin cuatros, cincos ni seises: 28 cartas. */
export const BARAJA_GILEY: readonly IdCarta[] = crearBaraja('espanola40').filter(
  (c) => ![4, 5, 6].includes(cartaDeId(c)!.valor),
);

/** Lo que vale cada carta: el As 11, el Siete 7 y las demás 10. */
export function valorGiley(carta: IdCarta): number {
  const v = cartaDeId(carta)!.valor;
  if (v === 1) return 11;
  return v === 7 ? 7 : 10;
}

/** La mayor suma de las cartas de un mismo palo. */
export function puntosGiley(mano: readonly IdCarta[]): number {
  const porPalo = new Map<string, number>();
  for (const c of mano) {
    const p = cartaDeId(c)!.palo;
    porPalo.set(p, (porPalo.get(p) ?? 0) + valorGiley(c));
  }
  return Math.max(0, ...porPalo.values());
}

/** Si son cuatro cartas del mismo palo. */
export const esGiley = (mano: readonly IdCarta[]): boolean =>
  mano.length === 4 && new Set(mano.map((c) => cartaDeId(c)!.palo)).size === 1;

/** Todos los descartes posibles de una mano, de menos a más cartas. */
export function descartesPosiblesGiley(mano: readonly IdCarta[]): IdCarta[][] {
  const ordenada = ordenarCambio(mano);
  const todos: IdCarta[][] = [];
  for (let mascara = 0; mascara < 1 << ordenada.length; mascara++) {
    todos.push(ordenada.filter((_, i) => mascara & (1 << i)));
  }
  return todos.sort((a, b) => a.length - b.length);
}

/**
 * Los botes con la postura (design, decisión 3): es de todos los que siguen en la mano, así que
 * va con el primer bote si en él están todos, o en un bote propio antes de los demás.
 */
function conFondo(
  botes: readonly BoteHoldem[],
  fondo: number,
  enMano: readonly boolean[],
): BoteHoldem[] {
  const todos = enMano.flatMap((x, a) => (x ? [a] : []));
  const primero = botes[0];
  if (fondo === 0) return [...botes];
  if (primero && primero.participantes.length === todos.length) {
    return [{ ...primero, cantidad: primero.cantidad + fondo }, ...botes.slice(1)];
  }
  return [{ cantidad: fondo, participantes: todos }, ...botes.filter((b) => b.cantidad > 0)];
}

// ── Reglas ───────────────────────────────────────────────────────────────────

/** El siguiente asiento sin eliminar. */
function siguienteVivo(eliminados: readonly boolean[], desde: Asiento): Asiento {
  const n = eliminados.length;
  let a = (desde + 1) % n;
  while (eliminados[a]) a = (a + 1) % n;
  return a;
}

const vivos = (e: Pick<EstadoGiley, 'eliminados'>) => e.eliminados.filter((x) => !x).length;
const terminada = (e: Pick<EstadoGiley, 'eliminados'>) => vivos(e) <= 1;
const enLaMano = (e: EstadoGiley, a: Asiento) => !e.eliminados[a] && !e.retirados[a];
const puedeActuar = (e: EstadoGiley, a: Asiento) => enLaMano(e, a) && !e.allIn[a];
const manoDe = (e: Pick<EstadoGiley, 'eliminados' | 'dador'>) =>
  siguienteVivo(e.eliminados, e.dador);

/** Da 2 cartas, de una en una, a cada uno de los que siguen en la mano, empezando por la mano. */
function repartir(e: EstadoGiley): EstadoGiley {
  const n = e.config.jugadores;
  const mazo = [...e.mazo];
  const manos = e.manos.map((m) => [...m]);
  for (let ronda = 0; ronda < CARTAS_POR_REPARTO_GILEY; ronda++) {
    for (let k = 1; k <= n; k++) {
      const a = (e.dador + k) % n;
      if (enLaMano(e, a)) manos[a]!.push(mazo.shift()!);
    }
  }
  return { ...e, manos, mazo };
}

/** Empieza una ronda de envites; sin al menos dos que puedan envidar, no habla nadie. */
function empezarRonda(e: EstadoGiley, fase: FaseGiley): EstadoGiley {
  const n = e.config.jugadores;
  const pueden = Array.from({ length: n }, (_, a) => puedeActuar(e, a));
  const hay = pueden.filter(Boolean).length >= 2;
  const ronda: EstadoGiley = {
    ...e,
    fase,
    apuestas: new Array<number>(n).fill(0),
    apuestaMaxima: 0,
    ultimaSubida: e.postura,
    pendientes: hay ? pueden : new Array<boolean>(n).fill(false),
    puedeSubir: new Array<boolean>(n).fill(true),
  };
  return continuar(ronda, manoDe(e));
}

function nuevaMano(
  config: ConfigGiley,
  azar: EstadoAzar,
  numeroMano: number,
  dador: Asiento,
  fichasIniciales: readonly number[],
  eliminados: readonly boolean[],
  eliminacion: readonly Asiento[],
  resultadosManos: readonly ResultadoManoGiley[],
): EstadoGiley {
  const n = config.jugadores;
  const { cartas, azar: azarSiguiente } = barajar([...BARAJA_GILEY], azar);
  const postura = ciegasHoldem(numeroMano)[1];
  const fichas = [...fichasIniciales];
  const fondo = Math.min(postura, fichas[dador]!);
  fichas[dador]! -= fondo;
  const allIn = eliminados.map((x, a) => !x && fichas[a] === 0);
  const base: EstadoGiley = {
    config,
    azar: azarSiguiente,
    numeroMano,
    dador,
    postura,
    fondo,
    fichas,
    eliminados,
    eliminacion,
    manos: Array.from({ length: n }, () => []),
    mazo: cartas,
    descartes: [],
    fase: 'envite1',
    turno: siguienteVivo(eliminados, dador),
    apuestas: new Array<number>(n).fill(0),
    aportado: new Array<number>(n).fill(0),
    retirados: new Array<boolean>(n).fill(false),
    allIn,
    apuestaMaxima: 0,
    ultimaSubida: postura,
    pendientes: new Array<boolean>(n).fill(false),
    puedeSubir: new Array<boolean>(n).fill(true),
    cambiadas: new Array<number | null>(n).fill(null),
    ultimaAccion: null,
    resultadosManos,
  };
  return empezarRonda(repartir(base), 'envite1');
}

/** El primer asiento pendiente que cumple `puede`, empezando por `desde`. */
function primerPendiente(
  e: EstadoGiley,
  desde: Asiento,
  puede: (e: EstadoGiley, a: Asiento) => boolean,
): Asiento | null {
  const n = e.config.jugadores;
  for (let k = 0; k < n; k++) {
    const a = (desde + k) % n;
    if (e.pendientes[a] && puede(e, a)) return a;
  }
  return null;
}

/** Tras una acción: el siguiente en hablar o en descartarse, la siguiente fase o enseñar. */
function continuar(e: EstadoGiley, desde: Asiento): EstadoGiley {
  const n = e.config.jugadores;
  const quedan = Array.from({ length: n }, (_, a) => a).filter((a) => enLaMano(e, a));
  if (quedan.length === 1) return ganaSinEnsenar(e, quedan[0]!);

  if (e.fase === 'descarte') {
    const siguiente = primerPendiente(e, desde, enLaMano);
    if (siguiente !== null) return { ...e, turno: siguiente };
    return empezarRonda(e, 'envite3');
  }

  const siguiente = primerPendiente(e, desde, puedeActuar);
  if (siguiente !== null) return { ...e, turno: siguiente };
  switch (e.fase) {
    case 'envite1':
      return empezarRonda(repartir(e), 'envite2');
    case 'envite2': {
      // Se descartan todos los que siguen en la mano, también los que van con todo.
      const descarte: EstadoGiley = {
        ...e,
        fase: 'descarte',
        pendientes: Array.from({ length: n }, (_, a) => enLaMano(e, a)),
      };
      return continuar(descarte, manoDe(e));
    }
    case 'envite3':
      return ensenar(e);
  }
}

function ganaSinEnsenar(e: EstadoGiley, ganador: Asiento): EstadoGiley {
  const total = e.fondo + e.aportado.reduce((s, x) => s + x, 0);
  const fichas = e.fichas.map((f, a) => (a === ganador ? f + total : f));
  const botes: BoteRepartidoHoldem[] = [
    { cantidad: total, participantes: [ganador], ganadores: [ganador], porGanador: [total] },
  ];
  return cerrarMano(e, fichas, botes, [], ganador);
}

function ensenar(e: EstadoGiley): EstadoGiley {
  const n = e.config.jugadores;
  const enMano = Array.from({ length: n }, (_, a) => enLaMano(e, a));
  const puntos = e.manos.map((m) => puntosGiley(m));
  const fichas = [...e.fichas];
  // Contando desde la mano: a igualdad de puntos gana el más cercano.
  const orden = (a: Asiento) => (a - e.dador - 1 + n) % n;
  const botes = conFondo(botesHoldem(e.aportado, enMano), e.fondo, enMano).map((bote) => {
    const ganador = [...bote.participantes].sort(
      (x, y) => puntos[y]! - puntos[x]! || orden(x) - orden(y),
    )[0]!;
    fichas[ganador]! += bote.cantidad;
    return { ...bote, ganadores: [ganador], porGanador: [bote.cantidad] };
  });
  const ensenadas: ManoEnsenadaGiley[] = Array.from({ length: n }, (_, a) => a)
    .filter((a) => enMano[a])
    .sort((x, y) => orden(x) - orden(y))
    .map((asiento) => ({ asiento, cartas: e.manos[asiento]!, puntos: puntos[asiento]! }));
  return cerrarMano(e, fichas, botes, ensenadas, null);
}

/** Apunta el resultado, elimina a quien se quedó sin fichas y reparte otra mano o termina. */
function cerrarMano(
  e: EstadoGiley,
  fichas: readonly number[],
  botes: readonly BoteRepartidoHoldem[],
  ensenadas: readonly ManoEnsenadaGiley[],
  sinEnsenar: Asiento | null,
): EstadoGiley {
  // Caen los que se quedan sin fichas; antes, los que empezaron la mano con menos.
  const alEmpezar = e.fichas.map((f, a) => f + e.aportado[a]! + (a === e.dador ? e.fondo : 0));
  const caen = fichas
    .flatMap((f, a) => (f === 0 && !e.eliminados[a] ? [a] : []))
    .sort((x, y) => alEmpezar[x]! - alEmpezar[y]! || x - y);
  const eliminados = e.eliminados.map((x, a) => x || caen.includes(a));
  const eliminacion = [...e.eliminacion, ...caen];
  const resultadosManos = [
    ...e.resultadosManos,
    {
      numeroMano: e.numeroMano,
      dador: e.dador,
      ensenadas,
      botes,
      sinEnsenar,
      fichasTras: fichas,
      eliminadosTras: eliminados,
    },
  ];
  const n = e.config.jugadores;
  const cerrada: EstadoGiley = {
    ...e,
    fichas,
    eliminados,
    eliminacion,
    fondo: 0,
    apuestas: new Array<number>(n).fill(0),
    aportado: new Array<number>(n).fill(0),
    pendientes: new Array<boolean>(n).fill(false),
    resultadosManos,
  };
  if (terminada(cerrada)) return cerrada;
  return nuevaMano(
    e.config,
    e.azar,
    e.numeroMano + 1,
    siguienteVivo(eliminados, e.dador),
    fichas,
    eliminados,
    eliminacion,
    resultadosManos,
  );
}

function cambiar(e: EstadoGiley, asiento: Asiento, cartas: readonly IdCarta[]): EstadoGiley {
  let mazo = [...e.mazo];
  let descartes = [...e.descartes];
  let azar = e.azar;
  // Si el mazo no alcanza, se barajan debajo los descartes de los anteriores.
  if (mazo.length < cartas.length) {
    const barajado = barajar(descartes, azar);
    mazo = [...mazo, ...barajado.cartas];
    azar = barajado.azar;
    descartes = [];
  }
  const nuevas = mazo.slice(0, cartas.length);
  const mano = [...e.manos[asiento]!.filter((c) => !cartas.includes(c)), ...nuevas];
  const tras: EstadoGiley = {
    ...e,
    azar,
    manos: e.manos.map((m, a) => (a === asiento ? mano : m)),
    mazo: mazo.slice(cartas.length),
    descartes: [...descartes, ...cartas],
    pendientes: e.pendientes.map((p, a) => (a === asiento ? false : p)),
    cambiadas: e.cambiadas.map((c, a) => (a === asiento ? cartas.length : c)),
    ultimaAccion: { asiento, tipo: 'cambiar', cantidad: cartas.length },
  };
  return continuar(tras, (asiento + 1) % e.config.jugadores);
}

// ── Juego ────────────────────────────────────────────────────────────────────

export const giley: Juego<ConfigGiley, EstadoGiley, AccionGiley, VistaGiley> = {
  id: 'giley',

  crear(config, semilla) {
    if (![2, 3, 4, 5].includes(config.jugadores)) {
      return error('El Giley se juega de 2 a 5 jugadores');
    }
    const limpia: ConfigGiley = { jugadores: config.jugadores };
    const n = limpia.jugadores;
    return ok(
      nuevaMano(
        limpia,
        crearAzar(semilla),
        1,
        0,
        new Array<number>(n).fill(FICHAS_INICIALES_HOLDEM),
        new Array<boolean>(n).fill(false),
        [],
        [],
      ),
    );
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (terminada(e) || asiento !== e.turno) return [];
    if (e.fase === 'descarte') {
      if (!enLaMano(e, asiento) || !e.pendientes[asiento]) return [];
      return descartesPosiblesGiley(e.manos[asiento]!).map((cartas) => ({
        tipo: 'cambiar',
        cartas,
      }));
    }
    if (!puedeActuar(e, asiento) || !e.pendientes[asiento]) return [];
    const acciones: AccionGiley[] = [{ tipo: 'retirarse' }];
    const aIgualar = e.apuestaMaxima - e.apuestas[asiento]!;
    acciones.push(aIgualar === 0 ? { tipo: 'pasar' } : { tipo: 'igualar' });
    const maximo = e.apuestas[asiento]! + e.fichas[asiento]!;
    if (e.puedeSubir[asiento] && maximo > e.apuestaMaxima) {
      const minimo = Math.min(e.apuestaMaxima + e.ultimaSubida, maximo);
      for (let hasta = minimo; hasta <= maximo; hasta++) acciones.push({ tipo: 'subir', hasta });
    }
    return acciones;
  },

  transicion(e, asiento, accion) {
    if (accion.tipo === 'cambiar') return cambiar(e, asiento, accion.cartas);
    const n = e.config.jugadores;
    const fichas = [...e.fichas];
    const apuestas = [...e.apuestas];
    const aportado = [...e.aportado];
    const allIn = [...e.allIn];
    const retirados = [...e.retirados];
    const pendientes = [...e.pendientes];
    const puedeSubir = [...e.puedeSubir];
    let { apuestaMaxima, ultimaSubida } = e;
    const pagar = (x: number) => {
      const pago = Math.min(x, fichas[asiento]!);
      fichas[asiento]! -= pago;
      apuestas[asiento]! += pago;
      aportado[asiento]! += pago;
      if (fichas[asiento] === 0) allIn[asiento] = true;
      return pago;
    };
    let cantidad = 0;
    switch (accion.tipo) {
      case 'retirarse':
        retirados[asiento] = true;
        break;
      case 'pasar':
        break;
      case 'igualar':
        cantidad = pagar(apuestaMaxima - apuestas[asiento]!);
        break;
      case 'subir': {
        pagar(accion.hasta - apuestas[asiento]!);
        cantidad = accion.hasta;
        const subida = accion.hasta - apuestaMaxima;
        const completa = subida >= ultimaSubida;
        for (let a = 0; a < n; a++) {
          if (a === asiento || e.eliminados[a] || retirados[a] || allIn[a]) continue;
          if (completa) {
            pendientes[a] = true;
            puedeSubir[a] = true;
          } else if (!pendientes[a]) {
            // Un reenvite con todo corto no reabre los envites a quien ya había hablado.
            pendientes[a] = true;
            puedeSubir[a] = false;
          }
        }
        if (completa) ultimaSubida = subida;
        apuestaMaxima = accion.hasta;
        break;
      }
    }
    pendientes[asiento] = false;
    const tras: EstadoGiley = {
      ...e,
      fichas,
      apuestas,
      aportado,
      allIn,
      retirados,
      pendientes,
      puedeSubir,
      apuestaMaxima,
      ultimaSubida,
      ultimaAccion: { asiento, tipo: accion.tipo, cantidad },
    };
    return continuar(tras, (asiento + 1) % n);
  },

  vistaDe(e, asiento) {
    const n = e.config.jugadores;
    const enMano = Array.from({ length: n }, (_, a) => enLaMano(e, a));
    const miMano = asiento === null ? null : [...e.manos[asiento]!];
    return {
      config: e.config,
      asiento,
      miMano,
      misPuntos: miMano === null || !enMano[asiento!] ? 0 : puntosGiley(miMano),
      numeroMano: e.numeroMano,
      dador: e.dador,
      mano: manoDe(e),
      postura: e.postura,
      fichas: [...e.fichas],
      eliminados: [...e.eliminados],
      eliminacion: [...e.eliminacion],
      cartasEnMano: e.manos.map((m, a) => (enMano[a] ? m.length : 0)),
      fase: e.fase,
      turno: terminada(e) ? null : e.turno,
      apuestas: [...e.apuestas],
      aportado: [...e.aportado],
      retirados: [...e.retirados],
      allIn: [...e.allIn],
      apuestaMaxima: e.apuestaMaxima,
      ultimaSubida: e.ultimaSubida,
      cambiadas: [...e.cambiadas],
      botes: conFondo(botesEnJuegoHoldem(e.aportado, enMano, e.allIn), e.fondo, enMano),
      ultimaAccion: e.ultimaAccion,
      resultadosManos: [...e.resultadosManos],
    };
  },

  resultado(e): Fin | null {
    if (!terminada(e)) return null;
    const n = e.config.jugadores;
    const ganador = e.eliminados.findIndex((x) => !x);
    // Posición de cada uno: el ganador 1, el último eliminado 2…
    const puntos = new Array<number>(n).fill(0);
    puntos[ganador] = 1;
    [...e.eliminacion].reverse().forEach((a, i) => (puntos[a] = i + 2));
    return { ganadores: [ganador], empate: false, puntos };
  },
  finAnticipado: (e) =>
    anticipado(giley.resultado(e), e.resultadosManos.at(-1)?.fichasTras, 'mas', giley.asientos(e)),
};
