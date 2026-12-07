import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';
import {
  bajadasContrato,
  cambiarContinental,
  cambiosContinental,
  cartasContinental,
  cartasCombinacionContinental,
  colocacionesContinental,
  colocarContinental,
  enMesaContinental,
  puntosCartaContinental,
  unaPorClaseContinental,
  type CombinacionContinental,
  type NuevaCombinacionContinental,
  type ReglasContinental,
  type TipoContrato,
} from './continental-combinaciones';
import type { CartaRemigio } from './remigio-combinaciones';

export * from './continental-combinaciones';

// ── Tipos ────────────────────────────────────────────────────────────────────

export interface ConfigContinental {
  /** De 2 a 6 jugadores, cada uno por su cuenta. */
  readonly jugadores: 2 | 3 | 4 | 5 | 6;
  readonly reglas: ReglasContinental;
}

export const CONFIG_CONTINENTAL_POR_DEFECTO: ConfigContinental = {
  jugadores: 4,
  reglas: 'continental',
};

/** Los contratos de cada mano y las cartas que se reparten. */
export const CONTRATOS: Readonly<
  Record<
    ReglasContinental,
    readonly { readonly contrato: readonly TipoContrato[]; readonly cartas: number }[]
  >
> = {
  continental: [
    { contrato: ['T', 'T'], cartas: 7 },
    { contrato: ['T', 'E'], cartas: 8 },
    { contrato: ['E', 'E'], cartas: 9 },
    { contrato: ['T', 'T', 'T'], cartas: 10 },
    { contrato: ['T', 'T', 'E'], cartas: 11 },
    { contrato: ['T', 'E', 'E'], cartas: 12 },
    { contrato: ['E', 'E', 'E'], cartas: 13 },
  ],
  carioca: [
    { contrato: ['T', 'T'], cartas: 12 },
    { contrato: ['T', 'E'], cartas: 12 },
    { contrato: ['E', 'E'], cartas: 12 },
    { contrato: ['T', 'T', 'T'], cartas: 12 },
    { contrato: ['T', 'T', 'E'], cartas: 12 },
    { contrato: ['T', 'E', 'E'], cartas: 12 },
    { contrato: ['E', 'E', 'E'], cartas: 12 },
    { contrato: ['T', 'T', 'T', 'T'], cartas: 12 },
  ],
};

/** Lo que se apunta quien se baja y cierra en el mismo turno. */
export const PUNTOS_CIERRE_DE_GOLPE = -10;
/** Veces que cada jugador puede comprar de contra en una mano. */
export const COMPRAS_POR_MANO = 3;
/** Veces que se puede rehacer el mazo en una mano; a la siguiente, la mano termina sin cierre. */
export const REHECHOS_MAXIMOS_CONTINENTAL = 2;

export type FaseContinental = 'robar' | 'contra' | 'jugar';

export type AccionContinental =
  | { readonly tipo: 'robarMazo' }
  | { readonly tipo: 'robarPozo' }
  | { readonly tipo: 'comprar' }
  | { readonly tipo: 'pasar' }
  | { readonly tipo: 'bajar'; readonly combinaciones: readonly NuevaCombinacionContinental[] }
  | {
      readonly tipo: 'colocar';
      readonly carta: CartaRemigio;
      readonly combinacion: number;
      readonly puesto?: number;
    }
  | { readonly tipo: 'cambiar'; readonly carta: CartaRemigio; readonly combinacion: number }
  | { readonly tipo: 'descartar'; readonly carta: CartaRemigio };

export interface ResultadoManoContinental {
  readonly contrato: readonly TipoContrato[];
  /** Quien cerró; `null` si la mano terminó sin cierre (mazo rehecho demasiadas veces). */
  readonly cerro: Asiento | null;
  /** Se bajó y cerró en el mismo turno. */
  readonly deGolpe: boolean;
  readonly manos: readonly (readonly CartaRemigio[])[];
  readonly puntosMano: readonly number[];
  readonly totalesTras: readonly number[];
}

export interface EstadoContinental {
  readonly config: ConfigContinental;
  readonly azar: EstadoAzar;
  readonly repartidor: Asiento;
  readonly numeroMano: number;
  readonly manos: readonly (readonly CartaRemigio[])[];
  /** Cartas boca abajo; se roba la primera. */
  readonly mazo: readonly CartaRemigio[];
  /** Descartes; la de arriba es la última. */
  readonly pozo: readonly CartaRemigio[];
  readonly combinaciones: readonly CombinacionContinental[];
  readonly siguienteId: number;
  readonly turno: Asiento;
  readonly fase: FaseContinental;
  /** En la fase de contra, los que aún pueden comprar, por orden; decide el primero. */
  readonly pendientes: readonly Asiento[];
  readonly bajados: readonly boolean[];
  /** El jugador de turno se ha bajado en este turno. */
  readonly bajoEnTurno: boolean;
  readonly compras: readonly number[];
  /** Cartas que cada uno se llevó del pozo a la vista de todos y siguen en su mano. */
  readonly conocidas: readonly (readonly CartaRemigio[])[];
  readonly rehechos: number;
  readonly puntos: readonly number[];
  readonly resultadosManos: readonly ResultadoManoContinental[];
  readonly ultimaAccion: {
    readonly asiento: Asiento;
    readonly tipo: AccionContinental['tipo'];
    readonly carta: CartaRemigio | null;
  } | null;
}

export interface VistaContinental {
  readonly config: ConfigContinental;
  readonly asiento: Asiento | null;
  readonly miMano: readonly CartaRemigio[] | null;
  readonly cartasEnMano: readonly number[];
  readonly mazo: number;
  /** La carta de arriba del pozo (las de debajo no se ven) y cuántas hay. */
  readonly pozoArriba: CartaRemigio | null;
  readonly pozo: number;
  readonly combinaciones: readonly CombinacionContinental[];
  readonly siguienteId: number;
  readonly repartidor: Asiento;
  readonly numeroMano: number;
  readonly contrato: readonly TipoContrato[];
  /** Quien tiene que actuar: el de turno o, en la fase de contra, el que decide si compra. */
  readonly turno: Asiento | null;
  /** El jugador del turno (en la fase de contra, el que robó). */
  readonly deTurno: Asiento;
  readonly fase: FaseContinental;
  readonly pendientes: readonly Asiento[];
  readonly bajados: readonly boolean[];
  readonly bajoEnTurno: boolean;
  readonly compras: readonly number[];
  readonly conocidas: readonly (readonly CartaRemigio[])[];
  readonly rehechos: number;
  readonly puntos: readonly number[];
  readonly resultadosManos: readonly ResultadoManoContinental[];
  readonly ultimaAccion: EstadoContinental['ultimaAccion'];
}

// ── Reglas ───────────────────────────────────────────────────────────────────

export const manosDePartida = (c: ConfigContinental) => CONTRATOS[c.reglas].length;
export const contratoDe = (c: ConfigContinental, mano: number) =>
  CONTRATOS[c.reglas][Math.min(mano, CONTRATOS[c.reglas].length - 1)]!;
export const barajasContinental = (jugadores: number) => (jugadores >= 5 ? 3 : 2);

const terminada = (e: Pick<EstadoContinental, 'config' | 'resultadosManos'>) =>
  e.resultadosManos.length >= manosDePartida(e.config);

/** Quién tiene que actuar ahora. */
export const actuaContinental = (e: Pick<EstadoContinental, 'fase' | 'pendientes' | 'turno'>) =>
  e.fase === 'contra' ? e.pendientes[0]! : e.turno;

function nuevaMano(
  base: Pick<
    EstadoContinental,
    'config' | 'azar' | 'repartidor' | 'numeroMano' | 'puntos' | 'resultadosManos'
  >,
): EstadoContinental {
  const n = base.config.jugadores;
  const { cartas, azar } = barajar(cartasContinental(barajasContinental(n)), base.azar);
  const porJugador = contratoDe(base.config, base.numeroMano).cartas;
  const primero = (base.repartidor + 1) % n;
  const manos: CartaRemigio[][] = Array.from({ length: n }, () => []);
  let k = 0;
  for (let ronda = 0; ronda < porJugador; ronda++) {
    for (let i = 0; i < n; i++) manos[(primero + i) % n]!.push(cartas[k++]!);
  }
  const pozo = [cartas[k++]!];
  return {
    ...base,
    azar,
    manos,
    mazo: cartas.slice(k),
    pozo,
    combinaciones: [],
    siguienteId: 0,
    turno: primero,
    fase: 'robar',
    pendientes: [],
    bajados: new Array<boolean>(n).fill(false),
    bajoEnTurno: false,
    compras: new Array<number>(n).fill(0),
    conocidas: Array.from({ length: n }, () => []),
    rehechos: 0,
    ultimaAccion: null,
  };
}

/** Cierra la mano y reparte la siguiente (o termina la partida). */
function cerrarMano(e: EstadoContinental, cerro: Asiento | null): EstadoContinental {
  const deGolpe = cerro !== null && e.bajoEnTurno;
  const puntosMano = e.manos.map((m, a) =>
    a === cerro
      ? deGolpe
        ? PUNTOS_CIERRE_DE_GOLPE
        : 0
      : m.reduce((s, c) => s + puntosCartaContinental(c, e.config.reglas), 0),
  );
  const puntos = e.puntos.map((p, a) => p + puntosMano[a]!);
  const resultadosManos = [
    ...e.resultadosManos,
    {
      contrato: contratoDe(e.config, e.numeroMano).contrato,
      cerro,
      deGolpe,
      manos: e.manos.map((m, a) => (a === cerro ? [] : [...m])),
      puntosMano,
      totalesTras: puntos,
    },
  ];
  const cerrado: EstadoContinental = { ...e, puntos, resultadosManos };
  if (terminada(cerrado)) return cerrado;
  return nuevaMano({
    ...cerrado,
    numeroMano: e.numeroMano + 1,
    repartidor: (e.repartidor + 1) % e.config.jugadores,
  });
}

/** Quita una carta de las conocidas de un jugador (sale de su mano). */
const olvidar = (e: EstadoContinental, asiento: Asiento, cartas: readonly CartaRemigio[]) =>
  e.conocidas.map((l, a) => (a === asiento ? l.filter((c) => !cartas.includes(c)) : l));

/** Tras robar del mazo, los que pueden comprar el descarte de contra, por orden. */
function compradores(e: EstadoContinental): Asiento[] {
  if (e.pozo.length === 0 || e.mazo.length === 0) return [];
  const n = e.config.jugadores;
  const lista: Asiento[] = [];
  for (let i = 1; i < n; i++) {
    const a = (e.turno + i) % n;
    if (!e.bajados[a] && e.compras[a]! < COMPRAS_POR_MANO) lista.push(a);
  }
  return lista;
}

/** Si la mano del jugador se quedó sin cartas, cierra. */
const quizaCierra = (e: EstadoContinental, asiento: Asiento) =>
  e.manos[asiento]!.length === 0 ? cerrarMano(e, asiento) : e;

export const continental: Juego<
  ConfigContinental,
  EstadoContinental,
  AccionContinental,
  VistaContinental
> = {
  id: 'continental',

  crear(config, semilla) {
    if (![2, 3, 4, 5, 6].includes(config.jugadores)) {
      return error('El Continental se juega de 2 a 6 jugadores');
    }
    if (config.reglas !== 'continental' && config.reglas !== 'carioca') {
      return error('Las reglas son Continental o Carioca');
    }
    const n = config.jugadores;
    // Empieza repartiendo el último asiento, así empieza el asiento 0.
    return ok(
      nuevaMano({
        config: { jugadores: config.jugadores, reglas: config.reglas },
        azar: crearAzar(semilla),
        repartidor: n - 1,
        numeroMano: 0,
        puntos: new Array<number>(n).fill(0),
        resultadosManos: [],
      }),
    );
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (terminada(e) || asiento !== actuaContinental(e)) return [];
    if (e.fase === 'contra') return [{ tipo: 'comprar' }, { tipo: 'pasar' }];
    if (e.fase === 'robar') {
      const acciones: AccionContinental[] = [{ tipo: 'robarMazo' }];
      if (e.pozo.length > 0) acciones.push({ tipo: 'robarPozo' });
      return acciones;
    }
    const mano = e.manos[asiento]!;
    const reglas = e.config.reglas;
    const acciones: AccionContinental[] = [];
    if (!e.bajados[asiento]) {
      const contrato = contratoDe(e.config, e.numeroMano).contrato;
      for (const combinaciones of bajadasContrato(mano, contrato, reglas)) {
        acciones.push({ tipo: 'bajar', combinaciones });
      }
    } else {
      for (const c of colocacionesContinental(mano, e.combinaciones, reglas)) {
        acciones.push({ tipo: 'colocar', ...c });
      }
      for (const c of cambiosContinental(mano, e.combinaciones, reglas)) {
        acciones.push({ tipo: 'cambiar', carta: c.carta, combinacion: c.combinacion });
      }
    }
    for (const carta of unaPorClaseContinental(mano)) acciones.push({ tipo: 'descartar', carta });
    return acciones;
  },

  transicion(e, asiento, accion) {
    const hecho = (s: EstadoContinental, carta: CartaRemigio | null = null): EstadoContinental => ({
      ...s,
      ultimaAccion: { asiento, tipo: accion.tipo, carta },
    });
    switch (accion.tipo) {
      case 'robarMazo': {
        let s = e;
        if (s.mazo.length === 0) {
          // Una mano en la que nadie cierra no termina nunca: a la tercera, se acaba sin cierre.
          if (s.rehechos >= REHECHOS_MAXIMOS_CONTINENTAL || s.pozo.length <= 1) {
            return cerrarMano(e, null);
          }
          const { cartas, azar } = barajar(s.pozo.slice(0, -1), s.azar);
          s = { ...s, azar, mazo: cartas, pozo: s.pozo.slice(-1), rehechos: s.rehechos + 1 };
        }
        const [carta, ...mazo] = s.mazo as [CartaRemigio, ...CartaRemigio[]];
        const manos = s.manos.map((m, a) => (a === asiento ? [...m, carta] : m));
        const tras: EstadoContinental = { ...s, mazo, manos, fase: 'jugar' };
        const pendientes = compradores(tras);
        return hecho(pendientes.length > 0 ? { ...tras, fase: 'contra', pendientes } : tras);
      }
      case 'robarPozo': {
        const carta = e.pozo.at(-1)!;
        const manos = e.manos.map((m, a) => (a === asiento ? [...m, carta] : m));
        const conocidas = e.conocidas.map((l, a) => (a === asiento ? [...l, carta] : l));
        return hecho({ ...e, pozo: e.pozo.slice(0, -1), manos, conocidas, fase: 'jugar' }, carta);
      }
      case 'comprar': {
        const carta = e.pozo.at(-1)!;
        const [castigo, ...mazo] = e.mazo as [CartaRemigio, ...CartaRemigio[]];
        const manos = e.manos.map((m, a) => (a === asiento ? [...m, carta, castigo] : m));
        return hecho(
          {
            ...e,
            pozo: e.pozo.slice(0, -1),
            mazo,
            manos,
            compras: e.compras.map((x, a) => (a === asiento ? x + 1 : x)),
            conocidas: e.conocidas.map((l, a) => (a === asiento ? [...l, carta] : l)),
            fase: 'jugar',
            pendientes: [],
          },
          carta,
        );
      }
      case 'pasar': {
        const pendientes = e.pendientes.slice(1);
        return hecho({ ...e, pendientes, fase: pendientes.length > 0 ? 'contra' : 'jugar' });
      }
      case 'bajar': {
        const salen = accion.combinaciones.flatMap(cartasCombinacionContinental);
        const nuevas = accion.combinaciones.map((c, i) =>
          enMesaContinental(c, e.siguienteId + i, asiento),
        );
        const s: EstadoContinental = {
          ...e,
          manos: e.manos.map((m, a) => (a === asiento ? m.filter((c) => !salen.includes(c)) : m)),
          combinaciones: [...e.combinaciones, ...nuevas],
          siguienteId: e.siguienteId + nuevas.length,
          bajados: e.bajados.map((b, a) => b || a === asiento),
          bajoEnTurno: true,
          conocidas: olvidar(e, asiento, salen),
        };
        return quizaCierra(hecho(s), asiento);
      }
      case 'colocar': {
        const s: EstadoContinental = {
          ...e,
          manos: e.manos.map((m, a) => (a === asiento ? m.filter((c) => c !== accion.carta) : m)),
          combinaciones: colocarContinental(e.combinaciones, accion, e.config.reglas),
          conocidas: olvidar(e, asiento, [accion.carta]),
        };
        return quizaCierra(hecho(s, accion.carta), asiento);
      }
      case 'cambiar': {
        const { mesa, comodin } = cambiarContinental(e.combinaciones, accion, e.config.reglas);
        return hecho(
          {
            ...e,
            manos: e.manos.map((m, a) =>
              a === asiento ? [...m.filter((c) => c !== accion.carta), comodin] : m,
            ),
            combinaciones: mesa,
            conocidas: olvidar(e, asiento, [accion.carta]),
          },
          accion.carta,
        );
      }
      case 'descartar': {
        const manos = e.manos.map((m, a) =>
          a === asiento ? m.filter((c) => c !== accion.carta) : m,
        );
        const s = hecho(
          {
            ...e,
            manos,
            pozo: [...e.pozo, accion.carta],
            conocidas: olvidar(e, asiento, [accion.carta]),
          },
          accion.carta,
        );
        if (manos[asiento]!.length === 0) return cerrarMano(s, asiento);
        return {
          ...s,
          turno: (asiento + 1) % e.config.jugadores,
          fase: 'robar',
          bajoEnTurno: false,
        };
      }
    }
  },

  vistaDe(e, asiento) {
    return {
      config: e.config,
      asiento,
      miMano: asiento === null ? null : [...e.manos[asiento]!],
      cartasEnMano: e.manos.map((m) => m.length),
      mazo: e.mazo.length,
      pozoArriba: e.pozo.at(-1) ?? null,
      pozo: e.pozo.length,
      combinaciones: [...e.combinaciones],
      siguienteId: e.siguienteId,
      repartidor: e.repartidor,
      numeroMano: e.numeroMano,
      contrato: contratoDe(e.config, e.numeroMano).contrato,
      turno: terminada(e) ? null : actuaContinental(e),
      deTurno: e.turno,
      fase: e.fase,
      pendientes: [...e.pendientes],
      bajados: [...e.bajados],
      bajoEnTurno: e.bajoEnTurno,
      compras: [...e.compras],
      conocidas: e.conocidas.map((l) => [...l]),
      rehechos: e.rehechos,
      puntos: [...e.puntos],
      resultadosManos: [...e.resultadosManos],
      ultimaAccion: e.ultimaAccion,
    };
  },

  resultado(e): Fin | null {
    if (!terminada(e)) return null;
    const minimo = Math.min(...e.puntos);
    const ganadores = e.puntos.flatMap((p, a) => (p === minimo ? [a] : []));
    return { ganadores, empate: ganadores.length === e.puntos.length, puntos: [...e.puntos] };
  },

  finAnticipado: (e) =>
    anticipado(
      continental.resultado(e),
      e.resultadosManos.at(-1)?.totalesTras,
      'menos',
      continental.asientos(e),
    ),
};
