import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';

// ── Tipos ────────────────────────────────────────────────────────────────────

/** Los puntos de la partida con la puntuación clásica. */
export const PUNTOS_DOMINO = [50, 100, 200] as const;
/** Fichas por mano con el doble 6. */
export const FICHAS_MANO_DOMINO = 7;

/** El número más alto del juego de fichas: doble 6 o doble 9 (el dominó cubano). */
export type JuegoFichasDomino = 6 | 9;
/** Qué hace quien no puede poner (change opciones-domino). */
export type RoboDomino = 'hastaPoder' | 'una' | 'sinRobo';
export const ROBOS_DOMINO: readonly RoboDomino[] = ['hastaPoder', 'una', 'sinRobo'];
/**
 * Cómo se puntúa (change puntuacion-domino): solo al final, o también con los extremos. El
 * Gana-pierde (change gana-pierde-domino) puntúa al final, y gana quien se queda con más puntos.
 */
export type PuntuacionDomino = 'clasica' | 'cinco' | 'tresCinco' | 'bergen' | 'ganaPierde';
export const PUNTUACIONES_DOMINO: readonly PuntuacionDomino[] = [
  'clasica',
  'cinco',
  'tresCinco',
  'bergen',
  'ganaPierde',
];
/** ¿Se puntúa también durante la mano, con los extremos? */
export const puntuaDuranteMano = (
  p: PuntuacionDomino,
): p is Exclude<PuntuacionDomino, 'clasica' | 'ganaPierde'> =>
  p === 'cinco' || p === 'tresCinco' || p === 'bergen';
/** Los puntos de la partida que admite cada puntuación. */
export const PUNTOS_PARTIDA_DOMINO: Record<PuntuacionDomino, readonly number[]> = {
  clasica: PUNTOS_DOMINO,
  cinco: [100, 150, 200],
  tresCinco: [31, 61, 121],
  bergen: [10, 15, 21],
  ganaPierde: [50, 100, 200],
};
export const PUNTOS_DEFECTO_DOMINO: Record<PuntuacionDomino, number> = {
  clasica: 100,
  cinco: 100,
  tresCinco: 61,
  bergen: 15,
  ganaPierde: 100,
};

export interface ConfigDomino {
  /** De 2 a 4 con doble 6; hasta 6 con doble 9. */
  readonly jugadores: 2 | 3 | 4 | 5 | 6;
  /** Solo con 4 jugadores: 0 y 2 contra 1 y 3. */
  readonly parejas: boolean;
  /** Uno de `PUNTOS_PARTIDA_DOMINO` de su puntuación. */
  readonly puntosPartida: number;
  /** Sin el campo (partidas y salas de antes), doble 6. */
  readonly fichas?: JuegoFichasDomino;
  /** Sin el campo, robar hasta poder. */
  readonly robo?: RoboDomino;
  /** Sin el campo, sin capicúa. */
  readonly capicua?: boolean;
  /** Sin el campo, la clásica. */
  readonly puntuacion?: PuntuacionDomino;
}

export const fichasDe = (c: ConfigDomino): JuegoFichasDomino => c.fichas ?? 6;
export const roboDe = (c: ConfigDomino): RoboDomino => c.robo ?? 'hastaPoder';
export const capicuaDe = (c: ConfigDomino): boolean => c.capicua ?? false;
export const puntuacionDe = (c: Pick<ConfigDomino, 'puntuacion'>): PuntuacionDomino =>
  c.puntuacion ?? 'clasica';

/**
 * Fichas que recibe cada jugador. Con doble 9, 10, o 9 si son 6 jugadores. Con doble 6:
 * 7 en la clásica; en Siempre cinco y Treses y cincos, 7 a 2 y 5 a 3 o 4; en Bergen, 6.
 */
export function fichasPorMano(
  c: Pick<ConfigDomino, 'jugadores' | 'fichas' | 'puntuacion'>,
): number {
  if ((c.fichas ?? 6) === 9) return c.jugadores === 6 ? 9 : 10;
  switch (puntuacionDe(c)) {
    case 'clasica':
    case 'ganaPierde':
      return FICHAS_MANO_DOMINO;
    case 'bergen':
      return 6;
    default:
      return c.jugadores === 2 ? 7 : 5;
  }
}

export const CONFIG_DOMINO_POR_DEFECTO: ConfigDomino = {
  jugadores: 4,
  parejas: true,
  puntosPartida: 100,
};

/** Una ficha, con su número menor primero: «3-5», «6-6». */
export type FichaDomino = `${number}-${number}`;

/** Una ficha de la línea, con la orientación con que se ve de izquierda a derecha. */
export interface EnLinea {
  readonly ficha: FichaDomino;
  readonly izq: number;
  readonly der: number;
  /**
   * Va atravesada aunque no sea un doble: las matadoras del Matador, con `izq = der =` el número
   * que queda abierto. El Dominó no usa el campo (atraviesa sus dobles).
   */
  readonly cruzada?: true;
}

export type LadoDomino = 'izq' | 'der';

export type AccionDomino =
  | { readonly tipo: 'poner'; readonly ficha: FichaDomino; readonly lado: LadoDomino }
  | { readonly tipo: 'robar' }
  | { readonly tipo: 'pasar' };

export interface AccionDominoHecha {
  readonly asiento: Asiento;
  readonly accion: AccionDomino;
  /** Los puntos que hizo la jugada; solo cuando hizo alguno. */
  readonly puntos?: number;
}

export interface ResultadoManoDomino {
  /** Bando que gana la mano; `null` si el cierre quedó empatado. */
  readonly ganador: number | null;
  readonly motivo: 'domino' | 'cierre';
  /** Quien puso la última ficha (dominó) o `null` (cierre). */
  readonly quien: Asiento | null;
  readonly puntos: number;
  /** Con la opción de capicúa, si la mano valió doble (falta en los resultados de antes). */
  readonly capicua?: boolean;
  /** Fuera de la clásica, los puntos que hizo cada bando durante la mano. */
  readonly tantos?: readonly number[];
  /** Las fichas que le quedaban a cada asiento. */
  readonly manos: readonly (readonly FichaDomino[])[];
  readonly marcadorTras: readonly number[];
}

export interface EstadoDomino {
  readonly config: ConfigDomino;
  readonly azar: EstadoAzar;
  readonly manos: readonly (readonly FichaDomino[])[];
  readonly pozo: readonly FichaDomino[];
  readonly linea: readonly EnLinea[];
  readonly turno: Asiento;
  /** Quien salió en la mano en curso. */
  readonly salida: Asiento;
  /** La única ficha con la que se puede salir (primera mano), o `null`. */
  readonly salidaObligada: FichaDomino | null;
  /**
   * Con «robar una», la ficha que acaba de robar quien tiene el turno y que tiene que poner.
   * Falta en los estados guardados de antes: se lee como `null`.
   */
  readonly robada?: FichaDomino | null;
  /** Números que se sabe que no tiene cada asiento (por pasar). */
  readonly noTiene: readonly (readonly number[])[];
  /** Puntos por bando, con los que se hacen durante la mano. */
  readonly marcador: readonly number[];
  /**
   * Los puntos que lleva cada bando en la mano en curso. Falta en los estados guardados
   * de antes: se lee como ceros.
   */
  readonly tantos?: readonly number[];
  readonly resultadosManos: readonly ResultadoManoDomino[];
  readonly ultimaAccion: AccionDominoHecha | null;
}

export interface VistaDomino {
  readonly config: ConfigDomino;
  readonly asiento: Asiento | null;
  readonly miMano: readonly FichaDomino[] | null;
  readonly fichasEnMano: readonly number[];
  readonly pozo: number;
  readonly linea: readonly EnLinea[];
  readonly turno: Asiento | null;
  readonly salida: Asiento;
  readonly salidaObligada: FichaDomino | null;
  /** La ficha robada que hay que poner; solo en la vista de quien la robó. */
  readonly robada: FichaDomino | null;
  readonly noTiene: readonly (readonly number[])[];
  readonly marcador: readonly number[];
  /** Los puntos que lleva cada bando en la mano en curso. */
  readonly tantos: readonly number[];
  readonly resultadosManos: readonly ResultadoManoDomino[];
  readonly ultimaAccion: AccionDominoHecha | null;
}

// ── Fichas ───────────────────────────────────────────────────────────────────

/** Todas las fichas del juego hasta el doble `max`: 28 con el 6 y 55 con el 9. */
export function fichasDomino(max: JuegoFichasDomino): readonly FichaDomino[] {
  return max === 6 ? FICHAS_DOMINO : FICHAS_DOBLE_NUEVE;
}

/** Todas las fichas de un juego hasta el doble `max`: del 0-0 al max-max (el Tren mexicano usa el 12). */
export function generarFichas(max: number): readonly FichaDomino[] {
  const fichas: FichaDomino[] = [];
  for (let a = 0; a <= max; a++) for (let b = a; b <= max; b++) fichas.push(`${a}-${b}`);
  return fichas;
}

/** Las 28 fichas del doble seis. */
export const FICHAS_DOMINO: readonly FichaDomino[] = generarFichas(6);
const FICHAS_DOBLE_NUEVE: readonly FichaDomino[] = generarFichas(9);

export const numerosFicha = (f: FichaDomino): [number, number] => {
  const [a, b] = f.split('-');
  return [Number(a), Number(b)];
};
export const puntosFicha = (f: FichaDomino) => {
  const [a, b] = numerosFicha(f);
  return a + b;
};
export const esDoble = (f: FichaDomino) => {
  const [a, b] = numerosFicha(f);
  return a === b;
};
export const puntosMano = (mano: readonly FichaDomino[]) =>
  mano.reduce((s, f) => s + puntosFicha(f), 0);

/** Los dos extremos de la línea, o `null` si está vacía. */
export function extremosDomino(linea: readonly EnLinea[]): [number, number] | null {
  if (linea.length === 0) return null;
  return [linea[0]!.izq, linea.at(-1)!.der];
}

/** ¿Casa la ficha en ese lado de la línea? En una línea vacía casa cualquiera. */
export function casaDomino(f: FichaDomino, linea: readonly EnLinea[], lado: LadoDomino): boolean {
  const ext = extremosDomino(linea);
  if (ext === null) return true;
  const n = lado === 'izq' ? ext[0] : ext[1];
  return numerosFicha(f).includes(n);
}

/** La línea con la ficha puesta en ese lado, orientada para que case. */
export function ponerFicha(linea: readonly EnLinea[], f: FichaDomino, lado: LadoDomino): EnLinea[] {
  const [a, b] = numerosFicha(f);
  const ext = extremosDomino(linea);
  if (ext === null) return [{ ficha: f, izq: a, der: b }];
  if (lado === 'izq') {
    const n = ext[0];
    return [{ ficha: f, izq: b === n ? a : b, der: n }, ...linea];
  }
  const n = ext[1];
  return [...linea, { ficha: f, izq: n, der: a === n ? b : a }];
}

/** Las jugadas de poner que tiene una mano con esa línea (y la salida obligada, si la hay). */
export function puestasDomino(
  mano: readonly FichaDomino[],
  linea: readonly EnLinea[],
  salidaObligada: FichaDomino | null,
): Extract<AccionDomino, { tipo: 'poner' }>[] {
  if (linea.length === 0) {
    const fichas = salidaObligada ? mano.filter((f) => f === salidaObligada) : mano;
    return fichas.map((ficha) => ({ tipo: 'poner', ficha, lado: 'izq' }));
  }
  const [izq, der] = extremosDomino(linea)!;
  const acciones: Extract<AccionDomino, { tipo: 'poner' }>[] = [];
  for (const ficha of mano) {
    const ns = numerosFicha(ficha);
    if (ns.includes(izq)) acciones.push({ tipo: 'poner', ficha, lado: 'izq' });
    if (ns.includes(der) && !(izq === der)) acciones.push({ tipo: 'poner', ficha, lado: 'der' });
  }
  return acciones;
}

// ── Puntos de los extremos ───────────────────────────────────────────────────

/**
 * La suma de los extremos: cada uno vale su número, o el doble si su ficha es un doble.
 * Con una sola ficha en la línea cuenta la ficha entera (el doble 5 suelto vale 10).
 */
export function valorExtremos(linea: readonly EnLinea[]): number {
  if (linea.length === 0) return 0;
  if (linea.length === 1) return puntosFicha(linea[0]!.ficha);
  const izq = linea[0]!;
  const der = linea.at(-1)!;
  return (esDoble(izq.ficha) ? 2 : 1) * izq.izq + (esDoble(der.ficha) ? 2 : 1) * der.der;
}

/** Los puntos que hace una jugada que deja la línea así, según la puntuación. */
export function puntosJugadaDomino(
  puntuacion: PuntuacionDomino,
  linea: readonly EnLinea[],
): number {
  if (linea.length === 0) return 0;
  switch (puntuacion) {
    case 'clasica':
    case 'ganaPierde':
      return 0;
    case 'cinco': {
      const suma = valorExtremos(linea);
      return suma > 0 && suma % 5 === 0 ? suma : 0;
    }
    case 'tresCinco': {
      const suma = valorExtremos(linea);
      if (suma === 0) return 0;
      return (suma % 3 === 0 ? suma / 3 : 0) + (suma % 5 === 0 ? suma / 5 : 0);
    }
    case 'bergen': {
      if (linea.length === 1) return esDoble(linea[0]!.ficha) ? 2 : 0;
      const izq = linea[0]!;
      const der = linea.at(-1)!;
      if (izq.izq !== der.der) return 0;
      return esDoble(izq.ficha) || esDoble(der.ficha) ? 3 : 2;
    }
  }
}

const redondear5 = (x: number) => Math.round(x / 5) * 5;

/**
 * Los puntos del final de la mano que suma el bando ganador, fuera de la clásica.
 * `puntosBando` es lo que le queda a cada bando y `ganador`, el bando que gana la mano.
 */
function puntosFinMano(
  puntuacion: Exclude<PuntuacionDomino, 'clasica' | 'ganaPierde'>,
  puntosBando: readonly number[],
  motivo: ResultadoManoDomino['motivo'],
  ganador: number,
): number {
  if (puntuacion === 'bergen') return 1;
  let redondeado: number;
  if (motivo === 'domino') {
    redondeado = puntosBando.reduce((s, p, b) => (b === ganador ? s : s + redondear5(p)), 0);
  } else {
    const mio = puntosBando[ganador]!;
    redondeado = redondear5(puntosBando.reduce((s, p, b) => (b === ganador ? s : s + p - mio), 0));
  }
  return puntuacion === 'cinco' ? redondeado : redondeado / 5;
}

/** El bando que gana un cierre: el de menos puntos o, en Bergen, el de menos dobles antes. */
function ganadorCierre(
  puntuacion: PuntuacionDomino,
  puntosBando: readonly number[],
  doblesBando: readonly number[],
): number | null {
  let con = puntosBando.map((_, b) => b);
  if (puntuacion === 'bergen') {
    const menos = Math.min(...doblesBando);
    con = con.filter((b) => doblesBando[b] === menos);
  }
  const menor = Math.min(...con.map((b) => puntosBando[b]!));
  con = con.filter((b) => puntosBando[b] === menor);
  return con.length === 1 ? con[0]! : null;
}

/** En el Gana-pierde gana la mano el bando con más puntos en la mano; si empatan, nadie. */
function ganadorGanaPierde(puntosBando: readonly number[]): number | null {
  const mayor = Math.max(...puntosBando);
  const con = puntosBando.flatMap((p, b) => (p === mayor ? [b] : []));
  return con.length === 1 ? con[0]! : null;
}

// ── Bandos ───────────────────────────────────────────────────────────────────

export const bandoDomino = (config: ConfigDomino, asiento: Asiento) =>
  config.parejas ? asiento % 2 : asiento;
export const bandosDomino = (config: ConfigDomino) => (config.parejas ? 2 : config.jugadores);

// ── Reparto y salida ─────────────────────────────────────────────────────────

/**
 * Quien sale en la primera mano y con qué ficha: el doble más alto o, sin dobles, la de más
 * puntos. Con `masBajo` (Bergen), el doble más bajo o, sin dobles, la de menos puntos.
 */
export function primeraSalidaDomino(
  manos: readonly (readonly FichaDomino[])[],
  masBajo = false,
): {
  asiento: Asiento;
  ficha: FichaDomino;
} {
  let mejor: { asiento: Asiento; ficha: FichaDomino; valor: number } | null = null;
  manos.forEach((mano, asiento) => {
    for (const ficha of mano) {
      const [a, b] = numerosFicha(ficha);
      // Los dobles van por delante de cualquier otra ficha; entre las demás, puntos y número
      // mayor (o, con `masBajo`, menos puntos y número menor).
      const valor = masBajo
        ? a === b
          ? 1000 + (9 - a)
          : (100 - puntosFicha(ficha)) * 10 + (9 - a)
        : a === b
          ? 1000 + a
          : puntosFicha(ficha) * 10 + b;
      if (mejor === null || valor > mejor.valor) mejor = { asiento, ficha, valor };
    }
  });
  const m = mejor!;
  return { asiento: m.asiento, ficha: m.ficha };
}

function nuevaMano(
  base: Pick<EstadoDomino, 'config' | 'marcador' | 'resultadosManos'>,
  azar: EstadoAzar,
  sale: Asiento | null,
): EstadoDomino {
  const { config } = base;
  const { cartas: fichas, azar: sig } = barajar(fichasDomino(fichasDe(config)), azar);
  const porMano = fichasPorMano(config);
  const manos = Array.from({ length: config.jugadores }, (_, a) =>
    fichas.slice(a * porMano, (a + 1) * porMano),
  );
  const pozo = fichas.slice(config.jugadores * porMano);
  const primera =
    sale === null ? primeraSalidaDomino(manos, puntuacionDe(config) === 'bergen') : null;
  const salida = primera ? primera.asiento : sale!;
  return {
    ...base,
    azar: sig,
    manos,
    pozo,
    linea: [],
    turno: salida,
    salida,
    salidaObligada: primera ? primera.ficha : null,
    robada: null,
    noTiene: manos.map(() => []),
    tantos: base.marcador.map(() => 0),
    ultimaAccion: null,
  };
}

// ── Reglas ───────────────────────────────────────────────────────────────────

/**
 * La partida se decide al terminar una mano: se mira el marcador de la última mano terminada,
 * no el que sube con las jugadas de la mano en curso.
 */
const terminada = (e: EstadoDomino) =>
  (e.resultadosManos.at(-1)?.marcadorTras ?? []).some((p) => p >= e.config.puntosPartida);

/** Los puntos de cada bando en la mano en curso (ceros en los estados de antes). */
const tantosDe = (e: EstadoDomino): readonly number[] => e.tantos ?? e.marcador.map(() => 0);

/** ¿Puede poner alguien? */
const alguienPuede = (e: Pick<EstadoDomino, 'manos' | 'linea'>) =>
  e.manos.some((m) => puestasDomino(m, e.linea, null).length > 0);

/** ¿Se puede robar? Con «sin robar», nunca; si no, mientras quede pozo. */
const sePuedeRobar = (e: Pick<EstadoDomino, 'config' | 'pozo'>) =>
  roboDe(e.config) !== 'sinRobo' && e.pozo.length > 0;

/** Si nadie puede poner ni robar, la mano se cierra (si no, se pasaría sin fin). */
const nadiePuedeSeguir = (e: EstadoDomino) => !sePuedeRobar(e) && !alguienPuede(e);

/** Apunta que el asiento no tiene los números de los extremos. */
function apuntarExtremos(e: EstadoDomino, asiento: Asiento): EstadoDomino['noTiene'] {
  const ext = extremosDomino(e.linea) ?? [];
  return e.noTiene.map((ns, a) =>
    a === asiento ? [...new Set([...ns, ...ext])].sort((x, y) => x - y) : ns,
  );
}

function cerrarMano(
  e: EstadoDomino,
  motivo: ResultadoManoDomino['motivo'],
  quien: Asiento | null,
  capicua = false,
): EstadoDomino {
  const { config } = e;
  const puntuacion = puntuacionDe(config);
  const n = bandosDomino(config);
  const puntosBando = Array.from({ length: n }, () => 0);
  const doblesBando = Array.from({ length: n }, () => 0);
  e.manos.forEach((m, a) => {
    puntosBando[bandoDomino(config, a)]! += puntosMano(m);
    doblesBando[bandoDomino(config, a)]! += m.filter(esDoble).length;
  });
  const ganador =
    puntuacion === 'ganaPierde'
      ? ganadorGanaPierde(puntosBando)
      : motivo === 'domino'
        ? bandoDomino(config, quien!)
        : ganadorCierre(puntuacion, puntosBando, doblesBando);
  let puntos: number;
  if (ganador === null) puntos = 0;
  else if (!puntuaDuranteMano(puntuacion)) {
    const sencillos = puntosBando.reduce((s, p, b) => (b === ganador ? s : s + p), 0);
    puntos = capicua ? sencillos * 2 : sencillos;
  } else puntos = puntosFinMano(puntuacion, puntosBando, motivo, ganador);
  const marcador = e.marcador.map((m, b) => (b === ganador ? m + puntos : m));
  const resultado: ResultadoManoDomino = {
    ganador,
    motivo,
    quien,
    puntos,
    ...(capicua ? { capicua: true } : {}),
    ...(puntuaDuranteMano(puntuacion) ? { tantos: [...tantosDe(e)] } : {}),
    manos: e.manos.map((m) => [...m]),
    marcadorTras: marcador,
  };
  const base = { config, marcador, resultadosManos: [...e.resultadosManos, resultado] };
  // Si la partida ha terminado, la mesa se queda como acabó la última mano.
  if (marcador.some((p) => p >= config.puntosPartida)) return { ...e, ...base };
  // En la mano siguiente sale quien ganó: el que dominó o, en el cierre, el del bando ganador
  // con menos puntos; sin ganador, el siguiente al que salió.
  let sale: Asiento;
  // En el Gana-pierde, quien domina no gana: sale el ganador, como en un cierre.
  if (motivo === 'domino' && puntuacion !== 'ganaPierde') sale = quien!;
  else if (ganador === null) sale = (e.salida + 1) % config.jugadores;
  else {
    const delBando = e.manos
      .map((m, a) => ({ a, p: puntosMano(m) }))
      .filter(({ a }) => bandoDomino(config, a) === ganador)
      .sort((x, y) => x.p - y.p || x.a - y.a);
    sale = delBando[0]!.a;
  }
  // La mano nueva empieza sin última jugada: la ficha que cerró la anterior vuelve a repartirse.
  return nuevaMano(base, e.azar, sale);
}

export const domino: Juego<ConfigDomino, EstadoDomino, AccionDomino, VistaDomino> = {
  id: 'domino',

  crear(config, semilla) {
    const fichas = fichasDe(config);
    if (fichas !== 6 && fichas !== 9) return error('El Dominó es de doble 6 o de doble 9');
    const maximo = fichas === 6 ? 4 : 6;
    if (!Number.isInteger(config.jugadores) || config.jugadores < 2 || config.jugadores > maximo) {
      return error(`El Dominó de doble ${fichas} es de 2 a ${maximo} jugadores`);
    }
    if (config.parejas && config.jugadores !== 4) return error('Las parejas son con 4 jugadores');
    const puntuacion = puntuacionDe(config);
    if (!PUNTUACIONES_DOMINO.includes(puntuacion)) return error('Puntuación desconocida');
    const admitidos = PUNTOS_PARTIDA_DOMINO[puntuacion];
    if (!admitidos.includes(config.puntosPartida)) {
      return error(`La partida es a ${admitidos.join(', ')} puntos`);
    }
    if (!ROBOS_DOMINO.includes(roboDe(config))) return error('Modo de robo desconocido');
    if (typeof capicuaDe(config) !== 'boolean') return error('La capicúa es sí o no');
    if (capicuaDe(config) && puntuacion !== 'clasica') {
      return error('La capicúa es solo de la puntuación clásica');
    }
    if (puntuacion === 'ganaPierde' && (fichas !== 6 || config.parejas || config.jugadores < 3)) {
      return error('El Gana-pierde es con doble 6, de 3 o 4 jugadores, cada uno por su cuenta');
    }
    const n = config.parejas ? 2 : config.jugadores;
    return ok(
      nuevaMano(
        { config, marcador: new Array<number>(n).fill(0), resultadosManos: [] },
        crearAzar(semilla),
        null,
      ),
    );
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (terminada(e) || asiento !== e.turno) return [];
    // Con «robar una», la ficha robada que casa es la única que se puede poner.
    const robada = e.robada ?? null;
    if (robada !== null) return puestasDomino([robada], e.linea, null);
    const puestas = puestasDomino(e.manos[asiento]!, e.linea, e.salidaObligada);
    if (puestas.length > 0) return puestas;
    return sePuedeRobar(e) ? [{ tipo: 'robar' }] : [{ tipo: 'pasar' }];
  },

  transicion(e, asiento, accion) {
    const ultimaAccion: AccionDominoHecha = { asiento, accion };
    const siguiente = (asiento + 1) % e.config.jugadores;
    if (accion.tipo === 'pasar') {
      // Quien pasa no tiene ninguno de los dos números de los extremos.
      const tras: EstadoDomino = {
        ...e,
        noTiene: apuntarExtremos(e, asiento),
        turno: siguiente,
        ultimaAccion,
      };
      return nadiePuedeSeguir(tras) ? cerrarMano(tras, 'cierre', null) : tras;
    }
    if (accion.tipo === 'robar') {
      const [robada, ...pozo] = e.pozo;
      const manos = e.manos.map((m, a) => (a === asiento ? [...m, robada!] : m));
      // La ficha robada puede tener cualquier número: lo que se sabía de él deja de valer.
      const noTiene = e.noTiene.map((ns, a) => (a === asiento ? [] : ns));
      let tras: EstadoDomino = { ...e, manos, pozo, noTiene, ultimaAccion };
      if (roboDe(e.config) === 'una') {
        if (puestasDomino([robada!], e.linea, null).length > 0) {
          tras = { ...tras, robada: robada! };
        } else {
          // No casa: se queda con ella y pasa, sin ninguna ficha con los números de los extremos.
          tras = { ...tras, noTiene: apuntarExtremos(tras, asiento), turno: siguiente };
        }
      }
      return nadiePuedeSeguir(tras) ? cerrarMano(tras, 'cierre', null) : tras;
    }
    // La capicúa se mira antes de poner: la última ficha casa con los dos extremos, distintos.
    const ext = extremosDomino(e.linea);
    const ns = numerosFicha(accion.ficha);
    const capicua =
      capicuaDe(e.config) &&
      ext !== null &&
      ext[0] !== ext[1] &&
      ns.includes(ext[0]) &&
      ns.includes(ext[1]);
    const manos = e.manos.map((m, a) => (a === asiento ? m.filter((f) => f !== accion.ficha) : m));
    const linea = ponerFicha(e.linea, accion.ficha, accion.lado);
    // Tras robar puede tener cualquier cosa: lo que se sabía de él deja de valer al poner.
    const noTiene = e.noTiene.map((n, a) => (a === asiento ? [] : n));
    // Fuera de la clásica, los extremos dan puntos al momento: al marcador y a la mano.
    const puntos = puntosJugadaDomino(puntuacionDe(e.config), linea);
    const bando = bandoDomino(e.config, asiento);
    const sumar = (v: readonly number[]) => v.map((p, b) => (b === bando ? p + puntos : p));
    const tras: EstadoDomino = {
      ...e,
      manos,
      linea,
      noTiene,
      salidaObligada: null,
      robada: null,
      turno: siguiente,
      ...(puntos > 0 ? { marcador: sumar(e.marcador), tantos: sumar(tantosDe(e)) } : {}),
      ultimaAccion: puntos > 0 ? { ...ultimaAccion, puntos } : ultimaAccion,
    };
    if (manos[asiento]!.length === 0) return cerrarMano(tras, 'domino', asiento, capicua);
    if (nadiePuedeSeguir(tras)) return cerrarMano(tras, 'cierre', null);
    return tras;
  },

  vistaDe(e, asiento) {
    return {
      config: e.config,
      asiento,
      miMano: asiento === null ? null : [...e.manos[asiento]!],
      fichasEnMano: e.manos.map((m) => m.length),
      pozo: e.pozo.length,
      linea: e.linea,
      turno: terminada(e) ? null : e.turno,
      salida: e.salida,
      // La ficha de salida solo la sabe quien sale: es suya.
      salidaObligada: asiento === e.turno ? e.salidaObligada : null,
      // La ficha robada que hay que poner solo la ve quien la robó.
      robada: asiento !== null && asiento === e.turno ? (e.robada ?? null) : null,
      noTiene: e.noTiene,
      marcador: e.marcador,
      tantos: tantosDe(e),
      resultadosManos: e.resultadosManos,
      ultimaAccion: e.ultimaAccion,
    };
  },

  resultado(e): Fin | null {
    if (!terminada(e)) return null;
    const mejor = Math.max(...e.marcador);
    const ganadores = Array.from({ length: e.config.jugadores }, (_, a) => a).filter(
      (a) => e.marcador[bandoDomino(e.config, a)] === mejor,
    );
    const puntos = Array.from(
      { length: e.config.jugadores },
      (_, a) => e.marcador[bandoDomino(e.config, a)]!,
    );
    return { ganadores, empate: false, puntos };
  },

  finAnticipado: (e) =>
    anticipado(
      domino.resultado(e),
      e.resultadosManos.at(-1)?.marcadorTras,
      'mas',
      e.config.jugadores,
    ),
};
