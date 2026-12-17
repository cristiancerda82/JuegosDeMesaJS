import { crearAzar, Generador, type EstadoAzar } from '../baraja/azar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { error, ok } from '../resultado';

// ── Tipos ────────────────────────────────────────────────────────────────────

export const DADOS_GENERALA = 5;
export const TIRADAS_GENERALA = 3;

export const CATEGORIAS_GENERALA = [
  'n1',
  'n2',
  'n3',
  'n4',
  'n5',
  'n6',
  'escalera',
  'full',
  'poker',
  'generala',
  'dobleGenerala',
] as const;

/** Las casillas del Yacht, en el orden clásico (change opcion-yacht-generala). */
export const CATEGORIAS_YACHT = [
  'n1',
  'n2',
  'n3',
  'n4',
  'n5',
  'n6',
  'full',
  'poker',
  'escaleraMenor',
  'escaleraMayor',
  'eleccion',
  'yacht',
] as const;

export type CategoriaGenerala =
  (typeof CATEGORIAS_GENERALA)[number] | (typeof CATEGORIAS_YACHT)[number];
/** La hoja de un jugador: solo las casillas de sus reglas, `null` mientras están libres. */
export type HojaGenerala = Readonly<Partial<Record<CategoriaGenerala, number | null>>>;

export interface ConfigGenerala {
  readonly jugadores: 2 | 3 | 4;
  /** Una generala servida gana la partida en el acto. */
  readonly servidaGana: boolean;
  /** Las reglas de la hoja; sin ella, las de la Generala. */
  readonly reglas?: ReglasGenerala;
}

export type ReglasGenerala = 'generala' | 'yacht';

export const reglasGenerala = (c: Pick<ConfigGenerala, 'reglas'>): ReglasGenerala =>
  c.reglas ?? 'generala';

/** Las casillas de la hoja con las reglas de la partida. */
export const categoriasGenerala = (
  c: Pick<ConfigGenerala, 'reglas'>,
): readonly CategoriaGenerala[] =>
  reglasGenerala(c) === 'yacht' ? CATEGORIAS_YACHT : CATEGORIAS_GENERALA;

export const CONFIG_GENERALA_POR_DEFECTO: ConfigGenerala = { jugadores: 2, servidaGana: true };

export type AccionGenerala =
  | {
      readonly tipo: 'tirar';
      /** Índices de los dados que se guardan, de menor a mayor. */
      readonly guardar: readonly number[];
    }
  | { readonly tipo: 'anotar'; readonly categoria: CategoriaGenerala };

export interface AccionGeneralaHecha {
  readonly asiento: Asiento;
  readonly accion: AccionGenerala;
  /** Al apuntar, los puntos apuntados. */
  readonly puntos: number | null;
}

export interface EstadoGenerala {
  readonly config: ConfigGenerala;
  readonly azar: EstadoAzar;
  /** Los cinco dados; 0 antes de la primera tirada del turno. */
  readonly dados: readonly number[];
  /** Los dados que se guardaron en la última tirada. */
  readonly guardados: readonly number[];
  readonly tiradas: number;
  readonly turno: Asiento;
  readonly hojas: readonly HojaGenerala[];
  /** Quien ganó con una generala servida, si alguien lo hizo. */
  readonly servida: Asiento | null;
  readonly ultimaAccion: AccionGeneralaHecha | null;
}

/** No hay nada oculto salvo el azar, que decide los dados que van a salir. */
export interface VistaGenerala extends Omit<EstadoGenerala, 'azar' | 'turno'> {
  readonly asiento: Asiento | null;
  /** `null` cuando la partida ha terminado. */
  readonly turno: Asiento | null;
}

// ── Puntos ───────────────────────────────────────────────────────────────────

export const hojaVaciaGenerala = (c: Pick<ConfigGenerala, 'reglas'> = {}): HojaGenerala =>
  Object.fromEntries(categoriasGenerala(c).map((k) => [k, null])) as HojaGenerala;

const cuentas = (dados: readonly number[]) => {
  const c = [0, 0, 0, 0, 0, 0, 0];
  for (const d of dados) c[d]!++;
  return c;
};

const ordenados = (dados: readonly number[]) => [...dados].sort().join('');
export const esEscaleraMenor = (dados: readonly number[]) => ordenados(dados) === '12345';
export const esEscaleraMayor = (dados: readonly number[]) => ordenados(dados) === '23456';
export const esEscalera = (dados: readonly number[]) =>
  esEscaleraMenor(dados) || esEscaleraMayor(dados);
export const esFull = (dados: readonly number[]) => {
  const c = cuentas(dados)
    .filter((n) => n > 0)
    .sort();
  return c.length === 2 && c[0] === 2 && c[1] === 3;
};
export const esPoker = (dados: readonly number[]) => cuentas(dados).some((n) => n >= 4);
export const esGenerala = (dados: readonly number[]) =>
  dados.length === DADOS_GENERALA && dados[0] !== 0 && dados.every((d) => d === dados[0]);

/** Valor extra de una escalera, un full o un póker servidos. */
export const EXTRA_SERVIDA = 5;

const suma = (dados: readonly number[]) => dados.reduce((s, d) => s + d, 0);

/** Lo que vale cada casilla con las reglas del Yacht (sin servidas ni bono). */
function puntosYacht(dados: readonly number[], categoria: CategoriaGenerala): number {
  switch (categoria) {
    case 'full':
      return esFull(dados) ? suma(dados) : 0;
    case 'poker': {
      const v = cuentas(dados).findIndex((n) => n >= 4);
      return v > 0 ? 4 * v : 0;
    }
    case 'escaleraMenor':
      return esEscaleraMenor(dados) ? 30 : 0;
    case 'escaleraMayor':
      return esEscaleraMayor(dados) ? 30 : 0;
    case 'eleccion':
      return suma(dados);
    case 'yacht':
      return esGenerala(dados) ? 50 : 0;
    default: {
      const n = Number(categoria.slice(1));
      return dados.filter((d) => d === n).length * n;
    }
  }
}

/**
 * Lo que vale apuntar esos dados en esa casilla (0 si no forman la jugada: tachar). `servida`
 * es que se apunta tras la primera tirada. La generala servida que gana se trata aparte.
 */
export function puntosGenerala(
  dados: readonly number[],
  categoria: CategoriaGenerala,
  servida: boolean,
  hoja: HojaGenerala,
  reglas: ReglasGenerala = 'generala',
): number {
  if (reglas === 'yacht') return puntosYacht(dados, categoria);
  const extra = servida ? EXTRA_SERVIDA : 0;
  switch (categoria) {
    case 'escalera':
      return esEscalera(dados) ? 20 + extra : 0;
    case 'full':
      return esFull(dados) ? 30 + extra : 0;
    case 'poker':
      return esPoker(dados) ? 40 + extra : 0;
    case 'generala':
      return esGenerala(dados) ? 50 : 0;
    case 'dobleGenerala':
      return esGenerala(dados) && hoja.generala === 50 ? 100 : 0;
    default: {
      const n = Number(categoria.slice(1));
      return dados.filter((d) => d === n).length * n;
    }
  }
}

export const totalGenerala = (hoja: HojaGenerala) =>
  Object.values(hoja).reduce<number>((s, p) => s + (p ?? 0), 0);

/** ¿Gana la partida apuntar esta generala? Servida, con la opción y con la generala libre. */
export const ganaServida = (
  e: Pick<EstadoGenerala, 'config' | 'tiradas' | 'dados'>,
  hoja: HojaGenerala,
) =>
  reglasGenerala(e.config) === 'generala' &&
  e.config.servidaGana &&
  e.tiradas === 1 &&
  esGenerala(e.dados) &&
  hoja.generala === null;

/** Todas las formas de guardar dados al volver a tirar: los subconjuntos de índices menos el total. */
const GUARDAR: readonly (readonly number[])[] = Array.from(
  { length: 2 ** DADOS_GENERALA - 1 },
  (_, m) => [0, 1, 2, 3, 4].filter((i) => m & (1 << i)),
);

// ── Reglas ───────────────────────────────────────────────────────────────────

const llena = (hoja: HojaGenerala) => Object.values(hoja).every((p) => p !== null);
const terminada = (e: EstadoGenerala) => e.servida !== null || e.hojas.every(llena);

export const generala: Juego<ConfigGenerala, EstadoGenerala, AccionGenerala, VistaGenerala> = {
  id: 'generala',

  crear(config, semilla) {
    if (![2, 3, 4].includes(config.jugadores)) return error('La Generala es de 2 a 4 jugadores');
    if (!['generala', 'yacht'].includes(reglasGenerala(config))) {
      return error('Las reglas son las de la Generala o las del Yacht');
    }
    return ok({
      config,
      azar: crearAzar(semilla),
      dados: [0, 0, 0, 0, 0],
      guardados: [],
      tiradas: 0,
      turno: 0,
      hojas: Array.from({ length: config.jugadores }, () => hojaVaciaGenerala(config)),
      servida: null,
      ultimaAccion: null,
    });
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (terminada(e) || asiento !== e.turno) return [];
    if (e.tiradas === 0) return [{ tipo: 'tirar', guardar: [] }];
    const hoja = e.hojas[asiento]!;
    const acciones: AccionGenerala[] = [];
    if (e.tiradas < TIRADAS_GENERALA)
      for (const guardar of GUARDAR) acciones.push({ tipo: 'tirar', guardar });
    for (const categoria of categoriasGenerala(e.config)) {
      if (hoja[categoria] === null) acciones.push({ tipo: 'anotar', categoria });
    }
    return acciones;
  },

  transicion(e, asiento, accion) {
    if (accion.tipo === 'tirar') {
      const g = new Generador(e.azar);
      const dados = e.dados.map((d, i) => (accion.guardar.includes(i) ? d : g.enteroHasta(6) + 1));
      return {
        ...e,
        azar: g.estado(),
        dados,
        guardados: accion.guardar,
        tiradas: e.tiradas + 1,
        ultimaAccion: { asiento, accion, puntos: null },
      };
    }
    const hoja = e.hojas[asiento]!;
    if (accion.categoria === 'generala' && ganaServida(e, hoja)) {
      return { ...e, servida: asiento, ultimaAccion: { asiento, accion, puntos: null } };
    }
    const puntos = puntosGenerala(
      e.dados,
      accion.categoria,
      e.tiradas === 1,
      hoja,
      reglasGenerala(e.config),
    );
    const hojas = e.hojas.map((h, a) => (a === asiento ? { ...h, [accion.categoria]: puntos } : h));
    return {
      ...e,
      dados: [0, 0, 0, 0, 0],
      guardados: [],
      tiradas: 0,
      hojas,
      turno: (asiento + 1) % e.config.jugadores,
      ultimaAccion: { asiento, accion, puntos },
    };
  },

  vistaDe(e, asiento) {
    const { azar: _azar, turno, ...resto } = e;
    return { ...resto, asiento, turno: terminada(e) ? null : turno };
  },

  resultado(e): Fin | null {
    if (!terminada(e)) return null;
    const puntos = e.hojas.map(totalGenerala);
    if (e.servida !== null) return { ganadores: [e.servida], empate: false, puntos };
    const max = Math.max(...puntos);
    const ganadores = puntos.flatMap((p, a) => (p === max ? [a] : []));
    if (ganadores.length === puntos.length) return { ganadores: [], empate: true, puntos };
    return { ganadores, empate: false, puntos };
  },
};
