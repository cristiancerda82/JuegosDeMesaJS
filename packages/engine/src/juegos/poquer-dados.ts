import { crearAzar, Generador, type EstadoAzar } from '../baraja/azar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';

// Póquer de dados (change juego-poquer-dados). Los dados van del 1 al 6: el 1 es el 9, el 2 el 10,
// el 3 la J, el 4 la Q, el 5 la K y el 6 el A (design, decisión 1).

// ── Tipos ────────────────────────────────────────────────────────────────────

export const DADOS_POQUER = 5;
export const TIRADAS_POQUER = 3;
export const RONDAS_POQUER = [2, 3, 5] as const;
/** El valor del as, que con la opción es comodín. */
export const AS_POQUER = 6;

export interface ConfigPoquerDados {
  readonly jugadores: 2 | 3 | 4 | 5 | 6;
  /** Rondas ganadas para ganar la partida. */
  readonly rondas: (typeof RONDAS_POQUER)[number];
  /** Los ases son comodín. */
  readonly comodin?: boolean;
}

export const CONFIG_POQUER_DADOS_POR_DEFECTO: ConfigPoquerDados = { jugadores: 3, rondas: 3 };

export const comodinPoquer = (c: ConfigPoquerDados) => c.comodin ?? false;

export type AccionPoquerDados =
  | {
      readonly tipo: 'tirar';
      /** Índices de los dados que se guardan, de menor a mayor. */
      readonly guardar: readonly number[];
    }
  | { readonly tipo: 'plantarse' };

export interface AccionPoquerDadosHecha {
  readonly asiento: Asiento;
  readonly accion: AccionPoquerDados;
  /** Los dados tras la acción. */
  readonly dados: readonly number[];
}

/** Una vuelta de la ronda: la normal o un desempate, con los dados con que terminó cada uno. */
export interface VueltaPoquer {
  /** Por asiento; `null` si no juega en esta vuelta (o aún no ha jugado). */
  readonly jugadas: readonly (readonly number[] | null)[];
  readonly desempate: boolean;
}

export interface ResultadoRondaPoquer {
  readonly abre: Asiento;
  /** La vuelta de la ronda y, después, los desempates. */
  readonly vueltas: readonly VueltaPoquer[];
  readonly ganador: Asiento;
  readonly rondasTras: readonly number[];
}

export interface EstadoPoquerDados {
  readonly config: ConfigPoquerDados;
  readonly azar: EstadoAzar;
  /** Quien abre la ronda. */
  readonly abre: Asiento;
  /** Los asientos que juegan la vuelta en curso, por turno. */
  readonly orden: readonly Asiento[];
  /** El turno es `orden[posicion]`. */
  readonly posicion: number;
  /** Las tiradas que tiene como mucho quien juega. */
  readonly limite: number;
  /** Los cinco dados; 0 antes de la primera tirada del turno. */
  readonly dados: readonly number[];
  /** Los dados que se guardaron en la última tirada. */
  readonly guardados: readonly number[];
  readonly tiradas: number;
  /** La vuelta en curso. */
  readonly jugadas: readonly (readonly number[] | null)[];
  readonly desempate: boolean;
  /** Las vueltas ya terminadas de esta ronda (la normal, si se está desempatando). */
  readonly vueltasRonda: readonly VueltaPoquer[];
  readonly rondasGanadas: readonly number[];
  readonly resultadosRondas: readonly ResultadoRondaPoquer[];
  readonly ultimaAccion: AccionPoquerDadosHecha | null;
}

/** No hay nada oculto salvo el azar, que decide los dados que van a salir. */
export interface VistaPoquerDados extends Omit<EstadoPoquerDados, 'azar'> {
  readonly asiento: Asiento | null;
  /** `null` cuando la partida ha terminado. */
  readonly turno: Asiento | null;
}

// ── Jugadas ──────────────────────────────────────────────────────────────────

export const JUGADAS_POQUER = [
  'nada',
  'pareja',
  'doblePareja',
  'trio',
  'full',
  'escalera',
  'poker',
  'repoker',
] as const;

export type JugadaPoquer = (typeof JUGADAS_POQUER)[number];

export interface ValorJugada {
  readonly jugada: JugadaPoquer;
  /** El rango de la jugada y luego las figuras por orden de desempate (design, decisión 2). */
  readonly clave: readonly number[];
}

/** La jugada de unos dados sin comodines. */
function valorNatural(dados: readonly number[]): ValorJugada {
  const cuentas = [0, 0, 0, 0, 0, 0, 0];
  for (const d of dados) cuentas[d]!++;
  // Grupos de mayor a menor tamaño y, a igual tamaño, de mayor a menor figura.
  const grupos = cuentas
    .flatMap((n, v) => (n > 0 && v > 0 ? [{ n, v }] : []))
    .sort((a, b) => b.n - a.n || b.v - a.v);
  const tamanos = grupos.map((g) => g.n);
  const figuras = grupos.map((g) => g.v);
  const rango = (jugada: JugadaPoquer) => JUGADAS_POQUER.indexOf(jugada);
  const con = (jugada: JugadaPoquer, resto: readonly number[] = figuras): ValorJugada => ({
    jugada,
    clave: [rango(jugada), ...resto],
  });
  if (tamanos[0] === 5) return con('repoker');
  if (tamanos[0] === 4) return con('poker');
  if (tamanos[0] === 3 && tamanos[1] === 2) return con('full');
  if (grupos.length === 5) {
    const max = figuras[0]!;
    if (figuras[4] === max - 4) return con('escalera', [max]);
    return con('nada');
  }
  if (tamanos[0] === 3) return con('trio');
  if (tamanos[0] === 2 && tamanos[1] === 2) return con('doblePareja');
  return con('pareja');
}

/** Compara dos claves: negativo si `a` es peor, positivo si es mejor. */
const compararClaves = (a: readonly number[], b: readonly number[]) => {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const d = (a[i] ?? -1) - (b[i] ?? -1);
    if (d !== 0) return d;
  }
  return 0;
};

const memo = new Map<string, ValorJugada>();

/**
 * La jugada de unos dados. Con `comodin`, cada as vale la figura que más le conviene (también as):
 * se prueban todas y se queda la mejor.
 */
export function valorJugadaPoquer(dados: readonly number[], comodin: boolean): ValorJugada {
  const orden = [...dados].sort((a, b) => a - b);
  const llave = `${comodin ? 'c' : 'n'}${orden.join('')}`;
  const guardado = memo.get(llave);
  if (guardado) return guardado;
  let mejor = valorNatural(orden);
  if (comodin) {
    const fijos = orden.filter((d) => d !== AS_POQUER);
    const ases = orden.length - fijos.length;
    const probar = (resto: number, elegidos: number[]) => {
      if (resto === 0) {
        const v = valorNatural([...fijos, ...elegidos]);
        if (compararClaves(v.clave, mejor.clave) > 0) mejor = v;
        return;
      }
      // Sin repetir combinaciones: las figuras de los ases van de mayor a menor.
      const tope = elegidos.at(-1) ?? AS_POQUER;
      for (let v = tope; v >= 1; v--) probar(resto - 1, [...elegidos, v]);
    };
    probar(ases, []);
  }
  memo.set(llave, mejor);
  return mejor;
}

/** Compara dos jugadas: negativo si `a` es peor, positivo si es mejor y 0 si empatan. */
export const compararJugadasPoquer = (
  a: readonly number[],
  b: readonly number[],
  comodin: boolean,
): number =>
  compararClaves(valorJugadaPoquer(a, comodin).clave, valorJugadaPoquer(b, comodin).clave);

/** Los asientos que tienen la mejor jugada de una vuelta. */
export function mejoresPoquer(
  jugadas: readonly (readonly number[] | null)[],
  comodin: boolean,
): Asiento[] {
  let mejores: Asiento[] = [];
  jugadas.forEach((j, a) => {
    if (j === null) return;
    const d = mejores.length === 0 ? 1 : compararJugadasPoquer(j, jugadas[mejores[0]!]!, comodin);
    if (d > 0) mejores = [a];
    else if (d === 0) mejores.push(a);
  });
  return mejores;
}

/** Todas las formas de guardar dados al volver a tirar: los subconjuntos de índices menos el total. */
const GUARDAR: readonly (readonly number[])[] = Array.from(
  { length: 2 ** DADOS_POQUER - 1 },
  (_, m) => [0, 1, 2, 3, 4].filter((i) => m & (1 << i)),
);

// ── Reglas ───────────────────────────────────────────────────────────────────

const SIN_DADOS: readonly number[] = [0, 0, 0, 0, 0];

const terminadaPoquer = (e: Pick<EstadoPoquerDados, 'rondasGanadas' | 'config'>) =>
  e.rondasGanadas.some((r) => r >= e.config.rondas);

export const turnoPoquer = (e: Pick<EstadoPoquerDados, 'orden' | 'posicion'>): Asiento =>
  e.orden[e.posicion]!;

/** Los asientos desde `desde`, por turno. */
const desdeAsiento = (desde: Asiento, n: number) =>
  Array.from({ length: n }, (_, k) => (desde + k) % n);

/** Una ronda nueva que abre `abre`. */
function nuevaRonda(
  e: Omit<EstadoPoquerDados, 'abre' | 'orden' | 'posicion' | 'limite' | 'jugadas' | 'desempate'>,
  abre: Asiento,
): EstadoPoquerDados {
  const n = e.config.jugadores;
  return {
    ...e,
    abre,
    orden: desdeAsiento(abre, n),
    posicion: 0,
    limite: TIRADAS_POQUER,
    dados: SIN_DADOS,
    guardados: [],
    tiradas: 0,
    jugadas: new Array<null>(n).fill(null),
    desempate: false,
    vueltasRonda: [],
  };
}

/** Cierra la vuelta: gana uno la ronda, o empiezan un desempate los mejores. */
function cerrarVuelta(e: EstadoPoquerDados): EstadoPoquerDados {
  const comodin = comodinPoquer(e.config);
  const vuelta: VueltaPoquer = { jugadas: e.jugadas, desempate: e.desempate };
  const vueltas = [...e.vueltasRonda, vuelta];
  const mejores = mejoresPoquer(e.jugadas, comodin);
  if (mejores.length > 1) {
    // Los empatados, en el orden de la vuelta, con una tirada cada uno.
    return {
      ...e,
      orden: e.orden.filter((a) => mejores.includes(a)),
      posicion: 0,
      limite: 1,
      jugadas: new Array<null>(e.config.jugadores).fill(null),
      desempate: true,
      vueltasRonda: vueltas,
    };
  }
  const ganador = mejores[0]!;
  const rondasGanadas = e.rondasGanadas.map((r, a) => (a === ganador ? r + 1 : r));
  const resultado: ResultadoRondaPoquer = {
    abre: e.abre,
    vueltas,
    ganador,
    rondasTras: rondasGanadas,
  };
  const tras = {
    ...e,
    rondasGanadas,
    resultadosRondas: [...e.resultadosRondas, resultado],
  };
  if (terminadaPoquer(tras)) {
    // La partida ha terminado: la vuelta queda a la vista, sin turno.
    return { ...tras, vueltasRonda: vueltas, dados: SIN_DADOS, guardados: [], tiradas: 0 };
  }
  return nuevaRonda(tras, (e.abre + 1) % e.config.jugadores);
}

/** Termina el turno de quien juega con los dados que tiene. */
function terminarTurno(e: EstadoPoquerDados, asiento: Asiento): EstadoPoquerDados {
  const jugadas = e.jugadas.map((j, a) => (a === asiento ? e.dados : j));
  // Las tiradas que usa quien abre son las que tienen los demás.
  const limite = !e.desempate && asiento === e.abre ? e.tiradas : e.limite;
  const tras: EstadoPoquerDados = {
    ...e,
    jugadas,
    limite,
    posicion: e.posicion + 1,
    dados: SIN_DADOS,
    guardados: [],
    tiradas: 0,
  };
  return tras.posicion >= tras.orden.length ? cerrarVuelta(tras) : tras;
}

export const poquerDados: Juego<
  ConfigPoquerDados,
  EstadoPoquerDados,
  AccionPoquerDados,
  VistaPoquerDados
> = {
  id: 'poquerDados',

  crear(config, semilla) {
    if (![2, 3, 4, 5, 6].includes(config.jugadores)) {
      return error('El Póquer de dados es de 2 a 6 jugadores');
    }
    if (!(RONDAS_POQUER as readonly number[]).includes(config.rondas)) {
      return error('La partida es a 2, 3 o 5 rondas');
    }
    if (typeof comodinPoquer(config) !== 'boolean') return error('El comodín es sí o no');
    const n = config.jugadores;
    return ok(
      nuevaRonda(
        {
          config,
          azar: crearAzar(semilla),
          dados: SIN_DADOS,
          guardados: [],
          tiradas: 0,
          vueltasRonda: [],
          rondasGanadas: new Array<number>(n).fill(0),
          resultadosRondas: [],
          ultimaAccion: null,
        },
        0,
      ),
    );
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (terminadaPoquer(e) || asiento !== turnoPoquer(e)) return [];
    if (e.tiradas === 0) return [{ tipo: 'tirar', guardar: [] }];
    return [
      ...GUARDAR.map((guardar): AccionPoquerDados => ({ tipo: 'tirar', guardar })),
      { tipo: 'plantarse' },
    ];
  },

  transicion(e, asiento, accion) {
    if (accion.tipo === 'plantarse') {
      const tras = terminarTurno(e, asiento);
      return { ...tras, ultimaAccion: { asiento, accion, dados: e.dados } };
    }
    const g = new Generador(e.azar);
    const dados = e.dados.map((d, i) => (accion.guardar.includes(i) ? d : g.enteroHasta(6) + 1));
    const tirado: EstadoPoquerDados = {
      ...e,
      azar: g.estado(),
      dados,
      guardados: accion.guardar,
      tiradas: e.tiradas + 1,
    };
    const ultimaAccion: AccionPoquerDadosHecha = { asiento, accion, dados };
    // Al llegar al límite, el turno termina solo (design, decisión 4).
    const tras = tirado.tiradas >= e.limite ? terminarTurno(tirado, asiento) : tirado;
    return { ...tras, ultimaAccion };
  },

  vistaDe(e, asiento) {
    const { azar: _azar, ...resto } = e;
    return { ...resto, asiento, turno: terminadaPoquer(e) ? null : turnoPoquer(e) };
  },

  resultado(e): Fin | null {
    if (!terminadaPoquer(e)) return null;
    const mejor = Math.max(...e.rondasGanadas);
    const ganadores = e.rondasGanadas.flatMap((r, a) => (r === mejor ? [a] : []));
    return { ganadores, empate: false, puntos: [...e.rondasGanadas] };
  },

  finAnticipado: (e) =>
    anticipado(
      poquerDados.resultado(e),
      e.resultadosRondas.at(-1)?.rondasTras,
      'mas',
      e.config.jugadores,
    ),
};
