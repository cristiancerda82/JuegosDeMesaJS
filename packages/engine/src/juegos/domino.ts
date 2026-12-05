import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';

// ── Tipos ────────────────────────────────────────────────────────────────────

export const PUNTOS_DOMINO = [50, 100, 200] as const;
export const FICHAS_MANO_DOMINO = 7;

export interface ConfigDomino {
  readonly jugadores: 2 | 3 | 4;
  /** Solo con 4 jugadores: 0 y 2 contra 1 y 3. */
  readonly parejas: boolean;
  readonly puntosPartida: (typeof PUNTOS_DOMINO)[number];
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
}

export type LadoDomino = 'izq' | 'der';

export type AccionDomino =
  | { readonly tipo: 'poner'; readonly ficha: FichaDomino; readonly lado: LadoDomino }
  | { readonly tipo: 'robar' }
  | { readonly tipo: 'pasar' };

export interface AccionDominoHecha {
  readonly asiento: Asiento;
  readonly accion: AccionDomino;
}

export interface ResultadoManoDomino {
  /** Bando que gana la mano; `null` si el cierre quedó empatado. */
  readonly ganador: number | null;
  readonly motivo: 'domino' | 'cierre';
  /** Quien puso la última ficha (dominó) o `null` (cierre). */
  readonly quien: Asiento | null;
  readonly puntos: number;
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
  /** Números que se sabe que no tiene cada asiento (por robar o pasar). */
  readonly noTiene: readonly (readonly number[])[];
  /** Puntos por bando. */
  readonly marcador: readonly number[];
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
  readonly noTiene: readonly (readonly number[])[];
  readonly marcador: readonly number[];
  readonly resultadosManos: readonly ResultadoManoDomino[];
  readonly ultimaAccion: AccionDominoHecha | null;
}

// ── Fichas ───────────────────────────────────────────────────────────────────

/** Las 28 fichas del doble seis. */
export const FICHAS_DOMINO: readonly FichaDomino[] = (() => {
  const fichas: FichaDomino[] = [];
  for (let a = 0; a <= 6; a++) for (let b = a; b <= 6; b++) fichas.push(`${a}-${b}`);
  return fichas;
})();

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

// ── Bandos ───────────────────────────────────────────────────────────────────

export const bandoDomino = (config: ConfigDomino, asiento: Asiento) =>
  config.parejas ? asiento % 2 : asiento;
export const bandosDomino = (config: ConfigDomino) => (config.parejas ? 2 : config.jugadores);

// ── Reparto y salida ─────────────────────────────────────────────────────────

/** Quien sale en la primera mano y con qué ficha: el doble más alto o, sin dobles, la de más puntos. */
function primeraSalida(manos: readonly (readonly FichaDomino[])[]): {
  asiento: Asiento;
  ficha: FichaDomino;
} {
  let mejor: { asiento: Asiento; ficha: FichaDomino; valor: number } | null = null;
  manos.forEach((mano, asiento) => {
    for (const ficha of mano) {
      const [a, b] = numerosFicha(ficha);
      // Los dobles van por delante de cualquier otra ficha; entre las demás, puntos y número mayor.
      const valor = a === b ? 1000 + a : puntosFicha(ficha) * 10 + b;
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
  const { cartas: fichas, azar: sig } = barajar(FICHAS_DOMINO, azar);
  const manos = Array.from({ length: config.jugadores }, (_, a) =>
    fichas.slice(a * FICHAS_MANO_DOMINO, (a + 1) * FICHAS_MANO_DOMINO),
  );
  const pozo = fichas.slice(config.jugadores * FICHAS_MANO_DOMINO);
  const primera = sale === null ? primeraSalida(manos) : null;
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
    noTiene: manos.map(() => []),
    ultimaAccion: null,
  };
}

// ── Reglas ───────────────────────────────────────────────────────────────────

const terminada = (e: EstadoDomino) => e.marcador.some((p) => p >= e.config.puntosPartida);

/** ¿Puede poner alguien? Si no queda pozo y nadie puede, la mano se cierra. */
const alguienPuede = (e: Pick<EstadoDomino, 'manos' | 'linea'>) =>
  e.manos.some((m) => puestasDomino(m, e.linea, null).length > 0);

function cerrarMano(
  e: EstadoDomino,
  motivo: ResultadoManoDomino['motivo'],
  quien: Asiento | null,
): EstadoDomino {
  const { config } = e;
  const n = bandosDomino(config);
  const puntosBando = Array.from({ length: n }, () => 0);
  e.manos.forEach((m, a) => (puntosBando[bandoDomino(config, a)]! += puntosMano(m)));
  let ganador: number | null;
  if (motivo === 'domino') ganador = bandoDomino(config, quien!);
  else {
    const menor = Math.min(...puntosBando);
    const con = puntosBando.flatMap((p, b) => (p === menor ? [b] : []));
    ganador = con.length === 1 ? con[0]! : null;
  }
  const puntos =
    ganador === null ? 0 : puntosBando.reduce((s, p, b) => (b === ganador ? s : s + p), 0);
  const marcador = e.marcador.map((m, b) => (b === ganador ? m + puntos : m));
  const resultado: ResultadoManoDomino = {
    ganador,
    motivo,
    quien,
    puntos,
    manos: e.manos.map((m) => [...m]),
    marcadorTras: marcador,
  };
  const base = { config, marcador, resultadosManos: [...e.resultadosManos, resultado] };
  // Si la partida ha terminado, la mesa se queda como acabó la última mano.
  if (marcador.some((p) => p >= config.puntosPartida)) return { ...e, ...base };
  // En la mano siguiente sale quien ganó: el que dominó o, en el cierre, el del bando ganador
  // con menos puntos; sin ganador, el siguiente al que salió.
  let sale: Asiento;
  if (motivo === 'domino') sale = quien!;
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
    if (![2, 3, 4].includes(config.jugadores)) return error('El Dominó es de 2 a 4 jugadores');
    if (config.parejas && config.jugadores !== 4) return error('Las parejas son con 4 jugadores');
    if (!PUNTOS_DOMINO.includes(config.puntosPartida)) {
      return error('La partida es a 50, 100 o 200 puntos');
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
    const puestas = puestasDomino(e.manos[asiento]!, e.linea, e.salidaObligada);
    if (puestas.length > 0) return puestas;
    return e.pozo.length > 0 ? [{ tipo: 'robar' }] : [{ tipo: 'pasar' }];
  },

  transicion(e, asiento, accion) {
    const ultimaAccion: AccionDominoHecha = { asiento, accion };
    if (accion.tipo === 'robar' || accion.tipo === 'pasar') {
      // Quien pasa no tiene ninguno de los dos números de los extremos. Quien roba tampoco los
      // tenía, pero la ficha robada puede tenerlos: no se apunta nada.
      const ext = accion.tipo === 'pasar' ? (extremosDomino(e.linea) ?? []) : [];
      const noTiene = e.noTiene.map((ns, a) =>
        a === asiento ? [...new Set([...ns, ...ext])].sort((x, y) => x - y) : ns,
      );
      let tras: EstadoDomino;
      if (accion.tipo === 'robar') {
        const [robada, ...pozo] = e.pozo;
        const manos = e.manos.map((m, a) => (a === asiento ? [...m, robada!] : m));
        tras = { ...e, manos, pozo, noTiene, ultimaAccion };
      } else {
        tras = { ...e, noTiene, turno: (asiento + 1) % e.config.jugadores, ultimaAccion };
      }
      // Sin pozo y sin que nadie pueda poner, la mano se cierra (si no, se pasaría sin fin).
      return tras.pozo.length === 0 && !alguienPuede(tras)
        ? cerrarMano(tras, 'cierre', null)
        : tras;
    }
    const manos = e.manos.map((m, a) => (a === asiento ? m.filter((f) => f !== accion.ficha) : m));
    const linea = ponerFicha(e.linea, accion.ficha, accion.lado);
    // Tras robar puede tener cualquier cosa: lo que se sabía de él deja de valer al poner.
    const noTiene = e.noTiene.map((ns, a) => (a === asiento ? [] : ns));
    const tras: EstadoDomino = {
      ...e,
      manos,
      linea,
      noTiene,
      salidaObligada: null,
      turno: (asiento + 1) % e.config.jugadores,
      ultimaAccion,
    };
    if (manos[asiento]!.length === 0) return cerrarMano(tras, 'domino', asiento);
    if (tras.pozo.length === 0 && !alguienPuede(tras)) return cerrarMano(tras, 'cierre', null);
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
      noTiene: e.noTiene,
      marcador: e.marcador,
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
