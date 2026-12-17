import { crearAzar, Generador, type EstadoAzar } from '../baraja/azar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';

// Dudo (change juego-dudo). Los dados van del 1 al 6 y el 1 es el as, que es comodín salvo al
// apostar a ases y en la ronda palafico (design, decisión 1).

// ── Tipos ────────────────────────────────────────────────────────────────────

export const DADOS_DUDO = 5;
export const AS_DUDO = 1;

export interface ConfigDudo {
  readonly jugadores: 2 | 3 | 4 | 5 | 6;
  /** Se puede calzar: decir que la apuesta es exacta. */
  readonly calzar?: boolean;
}

export const CONFIG_DUDO_POR_DEFECTO: ConfigDudo = { jugadores: 4 };

export const calzarDudo = (c: ConfigDudo) => c.calzar ?? false;

export interface ApuestaDudo {
  readonly cantidad: number;
  readonly cara: number;
}

export interface ApuestaDudoHecha extends ApuestaDudo {
  readonly asiento: Asiento;
}

export type AccionDudo =
  | ({ readonly tipo: 'apostar' } & ApuestaDudo)
  | { readonly tipo: 'dudar' }
  | { readonly tipo: 'calzar' };

export interface AccionDudoHecha {
  readonly asiento: Asiento;
  readonly accion: AccionDudo;
}

/** Una ronda terminada, con los dados de todos ya descubiertos. */
export interface ResultadoRondaDudo {
  readonly abre: Asiento;
  readonly palafico: boolean;
  /** Los dados de cada asiento en la ronda (vacío si ya estaba fuera). */
  readonly dados: readonly (readonly number[])[];
  readonly apuestas: readonly ApuestaDudoHecha[];
  /** La apuesta de la que se dudó o que se calzó. */
  readonly apuesta: ApuestaDudoHecha;
  readonly accion: 'dudar' | 'calzar';
  /** Quien dudó o calzó. */
  readonly quien: Asiento;
  /** Cuántos dados había del número, con los ases si contaban. */
  readonly hay: number;
  /** Quien perdió un dado, o `null` si quien calzó acertó. */
  readonly pierde: Asiento | null;
  /** Quien recuperó un dado al calzar, o `null`. */
  readonly gana: Asiento | null;
  /** Quien quedó fuera en esta ronda, o `null`. */
  readonly eliminado: Asiento | null;
  readonly cuantosTras: readonly number[];
}

export interface EstadoDudo {
  readonly config: ConfigDudo;
  readonly azar: EstadoAzar;
  /** Los dados de cada asiento en la ronda en curso; vacío si está fuera. */
  readonly dados: readonly (readonly number[])[];
  readonly abre: Asiento;
  readonly turno: Asiento;
  readonly apuestas: readonly ApuestaDudoHecha[];
  /** El asiento de la ronda palafico en curso, o `null`. */
  readonly palafico: Asiento | null;
  readonly palaficoHecho: readonly boolean[];
  /** Los asientos fuera, en el orden en que salieron. */
  readonly eliminados: readonly Asiento[];
  readonly resultadosRondas: readonly ResultadoRondaDudo[];
  readonly ultimaAccion: AccionDudoHecha | null;
}

/** Cada uno ve solo sus dados de la ronda en curso (design, decisión 6). */
export interface VistaDudo extends Omit<EstadoDudo, 'azar' | 'dados' | 'turno'> {
  readonly asiento: Asiento | null;
  /** `null` cuando la partida ha terminado. */
  readonly turno: Asiento | null;
  /** Los dados propios; `null` en la vista sin asiento. */
  readonly misDados: readonly number[] | null;
  /** Cuántos dados tiene cada asiento. */
  readonly cuantos: readonly number[];
}

// ── Apuestas ─────────────────────────────────────────────────────────────────

export interface ReglasApuesta {
  readonly palafico: boolean;
  /** Los dados que hay en la mesa. */
  readonly total: number;
}

/** Si `nueva` sube a `anterior`, o abre la ronda si `anterior` es `null` (design, decisión 2). */
export function apuestaLegalDudo(
  anterior: ApuestaDudo | null,
  nueva: ApuestaDudo,
  { palafico, total }: ReglasApuesta,
): boolean {
  const { cantidad: q, cara: c } = nueva;
  if (!Number.isInteger(q) || q < 1 || q > total) return false;
  if (!Number.isInteger(c) || c < 1 || c > 6) return false;
  if (anterior === null) return palafico || c !== AS_DUDO;
  if (palafico) return c === anterior.cara && q > anterior.cantidad;
  const desdeAs = anterior.cara === AS_DUDO;
  if (c === AS_DUDO) return desdeAs ? q > anterior.cantidad : q >= Math.ceil(anterior.cantidad / 2);
  if (desdeAs) return q >= 2 * anterior.cantidad + 1;
  return q > anterior.cantidad || (q === anterior.cantidad && c > anterior.cara);
}

/** Cuántos dados cuentan para la cara: los suyos y, con `comodin`, los ases. */
export const contarDudo = (dados: readonly number[], cara: number, comodin: boolean) =>
  dados.filter((d) => d === cara || (comodin && cara !== AS_DUDO && d === AS_DUDO)).length;

/** Todas las apuestas legales tras `anterior`, por cantidad y luego por cara. */
export function apuestasLegalesDudo(anterior: ApuestaDudo | null, reglas: ReglasApuesta) {
  const legales: ApuestaDudo[] = [];
  for (let cantidad = 1; cantidad <= reglas.total; cantidad++) {
    for (let cara = 1; cara <= 6; cara++) {
      if (apuestaLegalDudo(anterior, { cantidad, cara }, reglas)) legales.push({ cantidad, cara });
    }
  }
  return legales;
}

/** La apuesta legal más baja tras `anterior`, o `null` si no queda ninguna. */
export const apuestaMinimaDudo = (anterior: ApuestaDudo | null, reglas: ReglasApuesta) =>
  apuestasLegalesDudo(anterior, reglas)[0] ?? null;

// ── Reglas ───────────────────────────────────────────────────────────────────

export const totalDudo = (dados: readonly (readonly number[])[]) =>
  dados.reduce((s, d) => s + d.length, 0);

const vivos = (cuantos: readonly number[]) => cuantos.flatMap((n, a) => (n > 0 ? [a] : []));

const terminadaDudo = (e: Pick<EstadoDudo, 'dados'>) =>
  vivos(e.dados.map((d) => d.length)).length <= 1;

/** El siguiente asiento después de `a` que conserva dados. */
function siguienteVivo(cuantos: readonly number[], a: Asiento): Asiento {
  const n = cuantos.length;
  for (let k = 1; k <= n; k++) {
    const b = (a + k) % n;
    if (cuantos[b]! > 0) return b;
  }
  return a;
}

export const reglasDudo = (e: Pick<EstadoDudo, 'palafico' | 'dados'>): ReglasApuesta => ({
  palafico: e.palafico !== null,
  total: totalDudo(e.dados),
});

/** Tira los dados de la ronda nueva con el azar de la partida. */
function tirar(azar: EstadoAzar, cuantos: readonly number[]) {
  const g = new Generador(azar);
  const dados = cuantos.map((n) => Array.from({ length: n }, () => g.enteroHasta(6) + 1));
  return { dados, azar: g.estado() };
}

/** Se descubren los dados: cuenta, quita o devuelve el dado y prepara la ronda siguiente. */
function cerrarRonda(e: EstadoDudo, quien: Asiento, accion: 'dudar' | 'calzar'): EstadoDudo {
  const apuesta = e.apuestas.at(-1)!;
  const palafico = e.palafico !== null;
  const hay = contarDudo(e.dados.flat(), apuesta.cara, !palafico);
  let pierde: Asiento | null = null;
  let gana: Asiento | null = null;
  if (accion === 'dudar') pierde = hay >= apuesta.cantidad ? quien : apuesta.asiento;
  else if (hay === apuesta.cantidad) gana = quien;
  else pierde = quien;
  const cuantos = e.dados.map((d, a) =>
    a === pierde ? d.length - 1 : a === gana ? Math.min(DADOS_DUDO, d.length + 1) : d.length,
  );
  const eliminado = pierde !== null && cuantos[pierde] === 0 ? pierde : null;
  const eliminados = eliminado === null ? e.eliminados : [...e.eliminados, eliminado];
  const resultado: ResultadoRondaDudo = {
    abre: e.abre,
    palafico,
    dados: e.dados,
    apuestas: e.apuestas,
    apuesta,
    accion,
    quien,
    hay,
    pierde,
    gana,
    eliminado,
    cuantosTras: cuantos,
  };
  // Abre quien pierde el dado o calza; si queda fuera, el siguiente a su izquierda.
  const marcado = (pierde ?? gana)!;
  const abre = cuantos[marcado]! > 0 ? marcado : siguienteVivo(cuantos, marcado);
  const sigue = vivos(cuantos).length > 1;
  // El palafico, la primera vez que alguien se queda con un dado (design, decisión 5).
  const nuevoPalafico =
    sigue && pierde !== null && cuantos[pierde] === 1 && !e.palaficoHecho[pierde] ? pierde : null;
  const palaficoHecho = e.palaficoHecho.map((h, a) => h || a === nuevoPalafico);
  const tirada = sigue
    ? tirar(e.azar, cuantos)
    : { dados: cuantos.map((n) => new Array<number>(n).fill(0)), azar: e.azar };
  return {
    ...e,
    azar: tirada.azar,
    dados: tirada.dados,
    abre,
    turno: abre,
    apuestas: [],
    palafico: nuevoPalafico,
    palaficoHecho,
    eliminados,
    resultadosRondas: [...e.resultadosRondas, resultado],
  };
}

export const dudo: Juego<ConfigDudo, EstadoDudo, AccionDudo, VistaDudo> = {
  id: 'dudo',

  crear(config, semilla) {
    if (![2, 3, 4, 5, 6].includes(config.jugadores)) {
      return error('El Dudo es de 2 a 6 jugadores');
    }
    if (typeof calzarDudo(config) !== 'boolean') return error('Calzar es sí o no');
    const n = config.jugadores;
    const tirada = tirar(crearAzar(semilla), new Array<number>(n).fill(DADOS_DUDO));
    return ok({
      config,
      azar: tirada.azar,
      dados: tirada.dados,
      abre: 0,
      turno: 0,
      apuestas: [],
      palafico: null,
      palaficoHecho: new Array<boolean>(n).fill(false),
      eliminados: [],
      resultadosRondas: [],
      ultimaAccion: null,
    });
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (terminadaDudo(e) || asiento !== e.turno) return [];
    const anterior = e.apuestas.at(-1) ?? null;
    const apuestas = apuestasLegalesDudo(anterior, reglasDudo(e)).map((a): AccionDudo => ({
      tipo: 'apostar',
      ...a,
    }));
    if (anterior === null) return apuestas;
    const otras: AccionDudo[] = [{ tipo: 'dudar' }];
    if (calzarDudo(e.config)) otras.push({ tipo: 'calzar' });
    return [...apuestas, ...otras];
  },

  transicion(e, asiento, accion) {
    const ultimaAccion: AccionDudoHecha = { asiento, accion };
    if (accion.tipo === 'apostar') {
      const cuantos = e.dados.map((d) => d.length);
      return {
        ...e,
        apuestas: [...e.apuestas, { asiento, cantidad: accion.cantidad, cara: accion.cara }],
        turno: siguienteVivo(cuantos, asiento),
        ultimaAccion,
      };
    }
    return { ...cerrarRonda(e, asiento, accion.tipo), ultimaAccion };
  },

  vistaDe(e, asiento) {
    const { azar: _azar, dados, turno, ...resto } = e;
    return {
      ...resto,
      asiento,
      turno: terminadaDudo(e) ? null : turno,
      misDados: asiento === null ? null : dados[asiento]!,
      cuantos: dados.map((d) => d.length),
    };
  },

  resultado(e): Fin | null {
    if (!terminadaDudo(e)) return null;
    const ganador = vivos(e.dados.map((d) => d.length))[0]!;
    // Mejor cuanto más tarde se quedó fuera: el ganador, el último.
    const orden = [...e.eliminados, ganador];
    const puntos = Array.from({ length: e.config.jugadores }, (_, a) => orden.indexOf(a));
    return { ganadores: [ganador], empate: false, puntos };
  },

  finAnticipado: (e) =>
    anticipado(
      dudo.resultado(e),
      e.resultadosRondas.at(-1)?.cuantosTras,
      'mas',
      e.config.jugadores,
    ),
};
