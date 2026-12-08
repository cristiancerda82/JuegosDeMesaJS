import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import { cartaDeId, crearBaraja, type IdCarta } from '../baraja/cartas';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';

/**
 * Tamalou (spec juego-tamalou): cada jugador tiene una fila de cartas boca abajo y gana quien
 * suma menos. Se roba del mazo o del pozo para cambiar las cartas altas, algunas cartas dan
 * poderes (mirar, espiar, cambiar con un rival), tras cada descarte se puede igualar, y quien
 * cree que va mejor canta «¡Tamalou!». Lo que sabe cada jugador de cada carta es parte del estado.
 */

// ── Tipos ────────────────────────────────────────────────────────────────────

export interface ConfigTamalou {
  /** De 2 a 6 jugadores, cada uno por su cuenta. */
  readonly jugadores: 2 | 3 | 4 | 5 | 6;
  /** Tras cada descarte se puede igualar. */
  readonly igualar: boolean;
  /** Ayuda de la mesa: deja a la vista las cartas que el jugador conoce. El motor no la usa. */
  readonly recordar: boolean;
}

export const CONFIG_TAMALOU_POR_DEFECTO: ConfigTamalou = {
  jugadores: 4,
  igualar: true,
  recordar: false,
};

/** Cartas de la fila de cada jugador al repartir. */
export const CARTAS_FILA_TAMALOU = 4;
/** Los puestos que cada jugador conoce al empezar: los del centro. */
export const PUESTOS_CONOCIDOS_TAMALOU: readonly number[] = [1, 2];
/** Lo que se apunta de más quien canta si otro tiene menos. */
export const CASTIGO_TAMALOU = 10;

export type PoderTamalou = 'mirar' | 'espiar' | 'intercambiar';

/** Una carta en la fila de un jugador. */
export interface PuestoTamalou {
  readonly carta: IdCarta;
  /** Boca arriba, a la vista de todos. */
  readonly arriba: boolean;
  /** Por asiento: quién sabe qué carta es. */
  readonly conocen: readonly boolean[];
}

export type FilaTamalou = readonly (PuestoTamalou | null)[];

export type FaseTamalou = 'turno' | 'robada' | 'poder' | 'igualar';

export type AccionTamalou =
  | { readonly tipo: 'robarMazo' }
  | { readonly tipo: 'cogerPozo'; readonly puesto: number }
  | { readonly tipo: 'cantar' }
  | { readonly tipo: 'cambiar'; readonly puesto: number }
  | { readonly tipo: 'descartar' }
  | { readonly tipo: 'mirar'; readonly puesto: number }
  | { readonly tipo: 'espiar'; readonly jugador: Asiento; readonly puesto: number }
  | {
      readonly tipo: 'intercambiar';
      readonly puesto: number;
      readonly jugador: Asiento;
      readonly suyo: number;
    }
  | { readonly tipo: 'sinPoder' }
  | { readonly tipo: 'igualar'; readonly puesto: number }
  | { readonly tipo: 'pasar' };

/** Lo que vieron todos de la última acción (nunca la carta que se mira o se espía). */
export interface UltimaAccionTamalou {
  readonly asiento: Asiento;
  readonly tipo: AccionTamalou['tipo'];
  /** La carta que fue al pozo o quedó boca arriba (al igualar mal). */
  readonly carta: IdCarta | null;
  /** El puesto de la fila del que actúa. */
  readonly puesto: number | null;
  /** El rival que se espía o con el que se cambia, y su puesto. */
  readonly jugador: Asiento | null;
  readonly suyo: number | null;
  /** Al igualar, si acertó. */
  readonly acierto: boolean | null;
}

export interface ResultadoRondaTamalou {
  readonly cantor: Asiento | null;
  /** Las filas destapadas al acabar (sin los puestos vacíos). */
  readonly filas: readonly (readonly IdCarta[])[];
  readonly sumas: readonly number[];
  readonly puntosRonda: readonly number[];
  readonly totalesTras: readonly number[];
}

export interface EstadoTamalou {
  readonly config: ConfigTamalou;
  readonly azar: EstadoAzar;
  readonly repartidor: Asiento;
  readonly filas: readonly FilaTamalou[];
  /** Boca abajo; se roba la primera. */
  readonly mazo: readonly IdCarta[];
  /** Boca arriba; la de arriba es la última. */
  readonly pozo: readonly IdCarta[];
  readonly turno: Asiento;
  readonly fase: FaseTamalou;
  /** La carta robada del mazo, en la fase `robada`. */
  readonly robada: IdCarta | null;
  /** El poder que se puede usar, en la fase `poder`. */
  readonly poder: PoderTamalou | null;
  /** En la fase `igualar`, los que aún pueden igualar, por orden; decide el primero. */
  readonly pendientes: readonly Asiento[];
  readonly cantor: Asiento | null;
  /** Turnos que quedan tras cantar. */
  readonly quedan: number;
  readonly puntos: readonly number[];
  readonly resultadosRondas: readonly ResultadoRondaTamalou[];
  readonly ultimaAccion: UltimaAccionTamalou | null;
}

/** Un puesto tal como lo ve un asiento. */
export type PuestoVistoTamalou =
  | { readonly estado: 'vacio' }
  | { readonly estado: 'arriba'; readonly carta: IdCarta }
  | { readonly estado: 'oculta'; readonly carta: IdCarta | null };

export interface VistaTamalou {
  readonly config: ConfigTamalou;
  readonly asiento: Asiento | null;
  readonly filas: readonly (readonly PuestoVistoTamalou[])[];
  readonly mazo: number;
  readonly pozoArriba: IdCarta | null;
  readonly pozo: number;
  /** La carta robada, solo para quien la robó. */
  readonly robada: IdCarta | null;
  /** Quien tiene que actuar: el de turno o, al igualar, el primero de los pendientes. */
  readonly turno: Asiento | null;
  readonly deTurno: Asiento;
  readonly fase: FaseTamalou;
  readonly poder: PoderTamalou | null;
  readonly pendientes: readonly Asiento[];
  readonly cantor: Asiento | null;
  readonly quedan: number;
  readonly repartidor: Asiento;
  readonly puntos: readonly number[];
  readonly resultadosRondas: readonly ResultadoRondaTamalou[];
  readonly ultimaAccion: UltimaAccionTamalou | null;
}

// ── Reglas ───────────────────────────────────────────────────────────────────

/** Lo que vale una carta: su número (As 1, J 11, Q 12, K 13). */
export const valorTamalou = (c: IdCarta): number => cartaDeId(c)!.valor;

/** El poder de una carta descartada sin cambiarla. */
export function poderTamalou(c: IdCarta): PoderTamalou | null {
  const v = valorTamalou(c);
  if (v === 7 || v === 8) return 'mirar';
  if (v === 9 || v === 10) return 'espiar';
  if (v === 11 || v === 12) return 'intercambiar';
  return null;
}

/** Lo que se apunta cada uno en la ronda, con las sumas de sus filas y quién cantó. */
export function puntuarRondaTamalou(
  sumas: readonly number[],
  cantor: Asiento | null,
): readonly number[] {
  if (cantor === null) return [...sumas];
  const suya = sumas[cantor]!;
  const alguienMenos = sumas.some((s, a) => a !== cantor && s < suya);
  if (alguienMenos) {
    return sumas.map((s, a) => (a === cantor ? s + CASTIGO_TAMALOU : s < suya ? 0 : s));
  }
  return sumas.map((s, a) => (a === cantor || s === suya ? 0 : s));
}

export const rondasTamalou = (c: ConfigTamalou) => c.jugadores;

const terminada = (e: Pick<EstadoTamalou, 'config' | 'resultadosRondas'>) =>
  e.resultadosRondas.length >= rondasTamalou(e.config);

/** Quién tiene que actuar ahora. */
export const actuaTamalou = (e: Pick<EstadoTamalou, 'fase' | 'pendientes' | 'turno'>) =>
  e.fase === 'igualar' ? e.pendientes[0]! : e.turno;

/** Los puestos con carta de una fila. */
export const puestosConCarta = (fila: FilaTamalou): number[] =>
  fila.flatMap((p, i) => (p ? [i] : []));

/** Los puestos boca abajo de una fila. */
const puestosOcultos = (fila: FilaTamalou): number[] =>
  fila.flatMap((p, i) => (p && !p.arriba ? [i] : []));

const sumaFila = (fila: FilaTamalou) =>
  fila.reduce((s, p) => s + (p ? valorTamalou(p.carta) : 0), 0);

function nuevaRonda(
  base: Pick<EstadoTamalou, 'config' | 'azar' | 'repartidor' | 'puntos' | 'resultadosRondas'>,
): EstadoTamalou {
  const n = base.config.jugadores;
  const { cartas, azar } = barajar(crearBaraja('francesa52'), base.azar);
  const primero = (base.repartidor + 1) % n;
  const filas: PuestoTamalou[][] = Array.from({ length: n }, () => []);
  let k = 0;
  for (let ronda = 0; ronda < CARTAS_FILA_TAMALOU; ronda++) {
    for (let i = 0; i < n; i++) {
      const a = (primero + i) % n;
      const conocen = new Array<boolean>(n).fill(false);
      if (PUESTOS_CONOCIDOS_TAMALOU.includes(ronda)) conocen[a] = true;
      filas[a]!.push({ carta: cartas[k++]!, arriba: false, conocen });
    }
  }
  const pozo = [cartas[k++]!];
  return {
    ...base,
    azar,
    filas,
    mazo: cartas.slice(k),
    pozo,
    turno: primero,
    fase: 'turno',
    robada: null,
    poder: null,
    pendientes: [],
    cantor: null,
    quedan: 0,
    ultimaAccion: null,
  };
}

function cerrarRonda(e: EstadoTamalou): EstadoTamalou {
  const sumas = e.filas.map(sumaFila);
  const puntosRonda = puntuarRondaTamalou(sumas, e.cantor);
  const puntos = e.puntos.map((p, a) => p + puntosRonda[a]!);
  const resultadosRondas = [
    ...e.resultadosRondas,
    {
      cantor: e.cantor,
      filas: e.filas.map((f) => f.flatMap((p) => (p ? [p.carta] : []))),
      sumas,
      puntosRonda,
      totalesTras: puntos,
    },
  ];
  const cerrado: EstadoTamalou = { ...e, puntos, resultadosRondas };
  if (terminada(cerrado)) return cerrado;
  return nuevaRonda({ ...cerrado, repartidor: (e.repartidor + 1) % e.config.jugadores });
}

/** Acaba el turno: la ronda termina si se agotó el mazo o los turnos tras cantar. */
function finTurno(e: EstadoTamalou): EstadoTamalou {
  if (e.mazo.length === 0) return cerrarRonda(e);
  let quedan = e.quedan;
  if (e.cantor !== null && e.turno !== e.cantor) {
    quedan--;
    if (quedan === 0) return cerrarRonda({ ...e, quedan });
  }
  return {
    ...e,
    quedan,
    turno: (e.turno + 1) % e.config.jugadores,
    fase: 'turno',
    robada: null,
    poder: null,
    pendientes: [],
  };
}

/** Tras una carta al pozo, abre la ronda de igualar desde `desde` (o acaba el turno). */
function abrirIgualar(e: EstadoTamalou, desde: Asiento): EstadoTamalou {
  if (!e.config.igualar) return finTurno(e);
  const n = e.config.jugadores;
  const pendientes: Asiento[] = [];
  for (let i = 0; i < n; i++) {
    const a = (desde + i) % n;
    if (puestosConCarta(e.filas[a]!).length > 0) pendientes.push(a);
  }
  if (pendientes.length === 0) return finTurno(e);
  return { ...e, fase: 'igualar', robada: null, poder: null, pendientes };
}

/** Hay algún objetivo para el poder. */
function poderPosible(e: EstadoTamalou, asiento: Asiento, poder: PoderTamalou): boolean {
  const rivales = e.filas.filter((_, a) => a !== asiento);
  if (poder === 'mirar') return puestosOcultos(e.filas[asiento]!).length > 0;
  if (poder === 'espiar') return rivales.some((f) => puestosOcultos(f).length > 0);
  return (
    puestosConCarta(e.filas[asiento]!).length > 0 &&
    rivales.some((f) => puestosConCarta(f).length > 0)
  );
}

const conFila = (
  filas: readonly FilaTamalou[],
  asiento: Asiento,
  cambio: (f: (PuestoTamalou | null)[]) => void,
): FilaTamalou[] =>
  filas.map((f, a) => {
    if (a !== asiento) return f;
    const copia = [...f];
    cambio(copia);
    return copia;
  });

const todos = (n: number) => new Array<boolean>(n).fill(true);
const solo = (n: number, a: Asiento) => Array.from({ length: n }, (_, i) => i === a);

export const tamalou: Juego<ConfigTamalou, EstadoTamalou, AccionTamalou, VistaTamalou> = {
  id: 'tamalou',

  crear(config, semilla) {
    if (![2, 3, 4, 5, 6].includes(config.jugadores)) {
      return error('El Tamalou se juega de 2 a 6 jugadores');
    }
    const n = config.jugadores;
    // Empieza repartiendo el último asiento, así empieza el asiento 0.
    return ok(
      nuevaRonda({
        config: {
          jugadores: config.jugadores,
          igualar: config.igualar !== false,
          recordar: config.recordar === true,
        },
        azar: crearAzar(semilla),
        repartidor: n - 1,
        puntos: new Array<number>(n).fill(0),
        resultadosRondas: [],
      }),
    );
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (terminada(e) || asiento !== actuaTamalou(e)) return [];
    const propios = puestosConCarta(e.filas[asiento]!);
    const n = e.config.jugadores;
    switch (e.fase) {
      case 'turno': {
        const acciones: AccionTamalou[] = [{ tipo: 'robarMazo' }];
        if (e.pozo.length > 0) {
          for (const puesto of propios) acciones.push({ tipo: 'cogerPozo', puesto });
        }
        if (e.cantor === null) acciones.push({ tipo: 'cantar' });
        return acciones;
      }
      case 'robada':
        return [
          ...propios.map((puesto): AccionTamalou => ({ tipo: 'cambiar', puesto })),
          { tipo: 'descartar' },
        ];
      case 'poder': {
        const acciones: AccionTamalou[] = [];
        if (e.poder === 'mirar') {
          for (const puesto of puestosOcultos(e.filas[asiento]!)) {
            acciones.push({ tipo: 'mirar', puesto });
          }
        }
        for (let i = 1; i < n; i++) {
          const jugador = (asiento + i) % n;
          if (e.poder === 'espiar') {
            for (const puesto of puestosOcultos(e.filas[jugador]!)) {
              acciones.push({ tipo: 'espiar', jugador, puesto });
            }
          }
          if (e.poder === 'intercambiar') {
            for (const puesto of propios) {
              for (const suyo of puestosConCarta(e.filas[jugador]!)) {
                acciones.push({ tipo: 'intercambiar', puesto, jugador, suyo });
              }
            }
          }
        }
        acciones.push({ tipo: 'sinPoder' });
        return acciones;
      }
      case 'igualar':
        return [
          ...propios.map((puesto): AccionTamalou => ({ tipo: 'igualar', puesto })),
          { tipo: 'pasar' },
        ];
    }
  },

  transicion(e, asiento, accion) {
    const n = e.config.jugadores;
    const hecho = (
      s: EstadoTamalou,
      datos: Partial<Omit<UltimaAccionTamalou, 'asiento' | 'tipo'>> = {},
    ): EstadoTamalou => ({
      ...s,
      ultimaAccion: {
        asiento,
        tipo: accion.tipo,
        carta: null,
        puesto: null,
        jugador: null,
        suyo: null,
        acierto: null,
        ...datos,
      },
    });
    switch (accion.tipo) {
      case 'robarMazo': {
        const [robada, ...mazo] = e.mazo as [IdCarta, ...IdCarta[]];
        return hecho({ ...e, mazo, robada, fase: 'robada' });
      }
      case 'cogerPozo': {
        const cogida = e.pozo.at(-1)!;
        const sale = e.filas[asiento]![accion.puesto]!;
        const filas = conFila(e.filas, asiento, (f) => {
          f[accion.puesto] = { carta: cogida, arriba: true, conocen: todos(n) };
        });
        const s = { ...e, filas, pozo: [...e.pozo.slice(0, -1), sale.carta] };
        return abrirIgualar(hecho(s, { carta: sale.carta, puesto: accion.puesto }), asiento);
      }
      case 'cantar':
        return finTurno(hecho({ ...e, cantor: asiento, quedan: n - 1 }));
      case 'cambiar': {
        const sale = e.filas[asiento]![accion.puesto]!;
        const filas = conFila(e.filas, asiento, (f) => {
          f[accion.puesto] = { carta: e.robada!, arriba: false, conocen: solo(n, asiento) };
        });
        const s = { ...e, filas, robada: null, pozo: [...e.pozo, sale.carta] };
        return abrirIgualar(hecho(s, { carta: sale.carta, puesto: accion.puesto }), asiento);
      }
      case 'descartar': {
        const carta = e.robada!;
        const s = hecho({ ...e, robada: null, pozo: [...e.pozo, carta] }, { carta });
        const poder = poderTamalou(carta);
        if (poder && poderPosible(s, asiento, poder)) return { ...s, fase: 'poder', poder };
        return abrirIgualar(s, asiento);
      }
      case 'mirar': {
        const filas = conFila(e.filas, asiento, (f) => {
          const p = f[accion.puesto]!;
          f[accion.puesto] = { ...p, conocen: p.conocen.map((c, a) => c || a === asiento) };
        });
        return abrirIgualar(hecho({ ...e, filas }, { puesto: accion.puesto }), asiento);
      }
      case 'espiar': {
        const filas = conFila(e.filas, accion.jugador, (f) => {
          const p = f[accion.puesto]!;
          f[accion.puesto] = { ...p, conocen: p.conocen.map((c, a) => c || a === asiento) };
        });
        return abrirIgualar(
          hecho({ ...e, filas }, { jugador: accion.jugador, suyo: accion.puesto }),
          asiento,
        );
      }
      case 'intercambiar': {
        const mio = e.filas[asiento]![accion.puesto]!;
        const suyo = e.filas[accion.jugador]![accion.suyo]!;
        const filas = e.filas.map((f, a) => {
          if (a !== asiento && a !== accion.jugador) return f;
          const copia = [...f];
          if (a === asiento) copia[accion.puesto] = suyo;
          if (a === accion.jugador) copia[accion.suyo] = mio;
          return copia;
        });
        return abrirIgualar(
          hecho(
            { ...e, filas },
            { puesto: accion.puesto, jugador: accion.jugador, suyo: accion.suyo },
          ),
          asiento,
        );
      }
      case 'sinPoder':
        return abrirIgualar(hecho(e), asiento);
      case 'igualar': {
        const p = e.filas[asiento]![accion.puesto]!;
        const arriba = e.pozo.at(-1);
        const acierto = arriba !== undefined && valorTamalou(arriba) === valorTamalou(p.carta);
        let s: EstadoTamalou;
        let pendientes: readonly Asiento[];
        if (acierto) {
          const filas = conFila(e.filas, asiento, (f) => {
            f[accion.puesto] = null;
          });
          s = { ...e, filas, pozo: [...e.pozo, p.carta] };
          // Sigue igualando mientras le queden cartas.
          pendientes =
            puestosConCarta(filas[asiento]!).length > 0 ? e.pendientes : e.pendientes.slice(1);
        } else {
          const [castigo, ...mazo] = e.mazo;
          const filas = conFila(e.filas, asiento, (f) => {
            f[accion.puesto] = { carta: p.carta, arriba: true, conocen: todos(n) };
            if (castigo)
              f.push({ carta: castigo, arriba: false, conocen: new Array(n).fill(false) });
          });
          s = { ...e, filas, mazo };
          pendientes = e.pendientes.slice(1);
        }
        s = hecho({ ...s, pendientes }, { carta: p.carta, puesto: accion.puesto, acierto });
        return pendientes.length > 0 ? s : finTurno(s);
      }
      case 'pasar': {
        const pendientes = e.pendientes.slice(1);
        const s = hecho({ ...e, pendientes });
        return pendientes.length > 0 ? s : finTurno(s);
      }
    }
  },

  vistaDe(e, asiento) {
    return {
      config: e.config,
      asiento,
      filas: e.filas.map((f) =>
        f.map((p): PuestoVistoTamalou => {
          if (!p) return { estado: 'vacio' };
          if (p.arriba) return { estado: 'arriba', carta: p.carta };
          const conoce = asiento !== null && p.conocen[asiento] === true;
          return { estado: 'oculta', carta: conoce ? p.carta : null };
        }),
      ),
      mazo: e.mazo.length,
      pozoArriba: e.pozo.at(-1) ?? null,
      pozo: e.pozo.length,
      robada: asiento !== null && asiento === e.turno ? e.robada : null,
      turno: terminada(e) ? null : actuaTamalou(e),
      deTurno: e.turno,
      fase: e.fase,
      poder: e.poder,
      pendientes: [...e.pendientes],
      cantor: e.cantor,
      quedan: e.quedan,
      repartidor: e.repartidor,
      puntos: [...e.puntos],
      resultadosRondas: [...e.resultadosRondas],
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
      tamalou.resultado(e),
      e.resultadosRondas.at(-1)?.totalesTras,
      'menos',
      tamalou.asientos(e),
    ),
};
