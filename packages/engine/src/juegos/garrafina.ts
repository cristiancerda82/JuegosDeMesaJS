import { crearAzar, type EstadoAzar } from '../baraja/azar';
import { barajar } from '../baraja/barajar';
import type { Asiento, Fin, Juego } from '../motor/contrato';
import { anticipado } from '../motor/fin-anticipado';
import { error, ok } from '../resultado';
import {
  esDoble,
  generarFichas,
  numerosFicha,
  puntosMano,
  type EnLinea,
  type FichaDomino,
} from './domino';

// Garrafina (spec juego-garrafina): el dominó de doble 6 en cruz. Cada jugador alarga su brazo
// desde el doble central; quien pasa deja su brazo libre para el jugador siguiente. A 3, con el
// trueque, se puede cambiar la mano por el montón.

// ── Tipos ────────────────────────────────────────────────────────────────────

export const FICHAS_GARRAFINA: readonly FichaDomino[] = generarFichas(6);
export const PUNTOS_GARRAFINA = [50, 100, 200] as const;
export const FICHAS_MANO_GARRAFINA = 7;

export interface ConfigGarrafina {
  readonly jugadores: 3 | 4;
  readonly puntosPartida: (typeof PUNTOS_GARRAFINA)[number];
  /** Solo con 3: cambiar la mano por el montón. Sin el campo, no. */
  readonly trueque?: boolean;
}

export const CONFIG_GARRAFINA_POR_DEFECTO: ConfigGarrafina = { jugadores: 4, puntosPartida: 100 };

export const truequeGarrafina = (c: Pick<ConfigGarrafina, 'trueque'>) => c.trueque ?? false;

export type AccionGarrafina =
  | { readonly tipo: 'salir'; readonly ficha: FichaDomino }
  | { readonly tipo: 'poner'; readonly ficha: FichaDomino; readonly brazo: Asiento }
  | { readonly tipo: 'cambiar' }
  | { readonly tipo: 'quedarse' }
  | { readonly tipo: 'pasar' };

export type PonerGarrafina = Extract<AccionGarrafina, { tipo: 'poner' }>;

export interface AccionGarrafinaHecha {
  readonly asiento: Asiento;
  readonly accion: AccionGarrafina;
}

/** Un brazo de la cruz: sus fichas desde el centro (`der` hacia fuera) y si está libre. */
export interface Brazo {
  readonly fichas: readonly EnLinea[];
  readonly libre: boolean;
}

/** `salir`: hay que poner el doble central; `cambiar`: quien salió decide el trueque. */
export type FaseGarrafina = 'salir' | 'cambiar' | 'jugar';

export interface ResultadoManoGarrafina {
  /** Quien gana la mano, o `null` si la cruz se cerró con empate. */
  readonly ganador: Asiento | null;
  readonly motivo: 'domino' | 'cierre';
  /** Quien puso su última ficha, o `null` si la cruz se cerró. */
  readonly quien: Asiento | null;
  /** Los puntos que suma el ganador. */
  readonly puntos: number;
  /** Quien cambió su mano por el montón en esta mano. */
  readonly cambio: Asiento | null;
  readonly manos: readonly (readonly FichaDomino[])[];
  readonly marcadorTras: readonly number[];
}

export interface EstadoGarrafina {
  readonly config: ConfigGarrafina;
  readonly azar: EstadoAzar;
  /** El doble de la salida, o `null` antes de salir. */
  readonly centro: FichaDomino | null;
  readonly manos: readonly (readonly FichaDomino[])[];
  readonly monton: readonly FichaDomino[];
  readonly brazos: readonly Brazo[];
  readonly fase: FaseGarrafina;
  readonly turno: Asiento;
  /** Quien sale (o salió) en la mano en curso. */
  readonly salida: Asiento;
  readonly cambio: Asiento | null;
  /** Quién ha jugado ya en la mano, para el trueque en el primer turno. */
  readonly yaJugo: readonly boolean[];
  readonly pasesSeguidos: number;
  /** Números que se sabe que no tiene cada asiento (por pasar). */
  readonly noTiene: readonly (readonly number[])[];
  readonly marcador: readonly number[];
  readonly resultadosManos: readonly ResultadoManoGarrafina[];
  readonly ultimaAccion: AccionGarrafinaHecha | null;
}

export interface VistaGarrafina {
  readonly config: ConfigGarrafina;
  readonly asiento: Asiento | null;
  readonly miMano: readonly FichaDomino[] | null;
  readonly fichasEnMano: readonly number[];
  readonly monton: number;
  /** Las fichas del montón, solo para quien cambió (son las suyas). */
  readonly montonConocido: readonly FichaDomino[] | null;
  readonly centro: FichaDomino | null;
  readonly brazos: readonly Brazo[];
  readonly fase: FaseGarrafina;
  readonly turno: Asiento | null;
  readonly salida: Asiento;
  readonly cambio: Asiento | null;
  readonly yaJugo: readonly boolean[];
  readonly pasesSeguidos: number;
  readonly noTiene: readonly (readonly number[])[];
  readonly marcador: readonly number[];
  readonly resultadosManos: readonly ResultadoManoGarrafina[];
  readonly ultimaAccion: AccionGarrafinaHecha | null;
}

// ── La cruz ──────────────────────────────────────────────────────────────────

/** El número del doble central (o −1 antes de salir). */
export const numeroCentro = (centro: FichaDomino | null) =>
  centro === null ? -1 : numerosFicha(centro)[0];

/** El número libre de un brazo: el de fuera de su última ficha, o el del centro si está vacío. */
export const extremoBrazo = (b: Brazo, centro: FichaDomino | null) =>
  b.fichas.at(-1)?.der ?? numeroCentro(centro);

/** El vecino de la izquierda: el que juega antes que él. */
export const vecinoGarrafina = (asiento: Asiento, jugadores: number) =>
  (asiento + jugadores - 1) % jugadores;

type Cruz = Pick<EstadoGarrafina, 'brazos' | 'centro' | 'config'>;

/** Los brazos donde puede poner un asiento: el suyo y, si está libre, el del vecino. */
export function brazosGarrafina(cruz: Cruz, asiento: Asiento): Asiento[] {
  const vecino = vecinoGarrafina(asiento, cruz.config.jugadores);
  return cruz.brazos[vecino]!.libre ? [asiento, vecino] : [asiento];
}

/** Las formas de poner las fichas de una mano: una por ficha y brazo donde casa. */
export function puestasGarrafina(
  cruz: Cruz,
  mano: readonly FichaDomino[],
  asiento: Asiento,
): PonerGarrafina[] {
  const acciones: PonerGarrafina[] = [];
  for (const brazo of brazosGarrafina(cruz, asiento)) {
    const x = extremoBrazo(cruz.brazos[brazo]!, cruz.centro);
    for (const ficha of mano)
      if (numerosFicha(ficha).includes(x)) acciones.push({ tipo: 'poner', ficha, brazo });
  }
  return acciones;
}

/** El brazo con la ficha puesta al final: el número que casa junto al extremo. */
export function ponerEnBrazo(b: Brazo, ficha: FichaDomino, centro: FichaDomino | null): EnLinea[] {
  const x = extremoBrazo(b, centro);
  const [a, c] = numerosFicha(ficha);
  return [...b.fichas, { ficha, izq: x, der: a === x ? c : a }];
}

/** El doble más alto de una mano, o `null`. */
const dobleMayor = (mano: readonly FichaDomino[]) =>
  mano.filter(esDoble).sort((x, y) => numeroCentro(y) - numeroCentro(x))[0] ?? null;

// ── Reparto y reglas ─────────────────────────────────────────────────────────

const BRAZO_VACIO: Brazo = { fichas: [], libre: false };

/** Reparte; en la primera mano sale el doble más alto y, después, el primero con doble desde `desde`. */
function nuevaMano(
  base: Pick<EstadoGarrafina, 'config' | 'marcador' | 'resultadosManos'>,
  azar: EstadoAzar,
  desde: Asiento,
): EstadoGarrafina {
  const { config } = base;
  const n = config.jugadores;
  let sig = azar;
  for (;;) {
    const r = barajar(FICHAS_GARRAFINA, sig);
    sig = r.azar;
    const todas = r.cartas;
    const manos = Array.from({ length: n }, (_, a) =>
      todas.slice(a * FICHAS_MANO_GARRAFINA, (a + 1) * FICHAS_MANO_GARRAFINA),
    );
    let salida: Asiento | null = null;
    if (base.resultadosManos.length === 0) {
      let mejor = -1;
      manos.forEach((m, a) => {
        const d = dobleMayor(m);
        if (d !== null && numeroCentro(d) > mejor) {
          mejor = numeroCentro(d);
          salida = a;
        }
      });
    } else {
      for (let k = 0; k < n && salida === null; k++) {
        const a = (desde + k) % n;
        if (manos[a]!.some(esDoble)) salida = a;
      }
    }
    // A 3, si los siete dobles están en el montón, se vuelve a repartir.
    if (salida === null) continue;
    return {
      ...base,
      azar: sig,
      centro: null,
      manos,
      monton: todas.slice(n * FICHAS_MANO_GARRAFINA),
      brazos: manos.map(() => BRAZO_VACIO),
      fase: 'salir',
      turno: salida,
      salida,
      cambio: null,
      yaJugo: manos.map(() => false),
      pasesSeguidos: 0,
      noTiene: manos.map(() => []),
      ultimaAccion: null,
    };
  }
}

const terminada = (e: EstadoGarrafina) =>
  (e.resultadosManos.at(-1)?.marcadorTras ?? []).some((p) => p >= e.config.puntosPartida);

/** ¿Puede el asiento cambiar su mano por el montón en la fase de jugar? */
const puedeCambiar = (e: EstadoGarrafina, asiento: Asiento) =>
  truequeGarrafina(e.config) && e.monton.length > 0 && e.cambio === null && !e.yaJugo[asiento];

/** Gana la mano quien tiene menos puntos; si empatan los de menos, nadie. */
function ganadorCierre(manos: readonly (readonly FichaDomino[])[]): Asiento | null {
  const puntos = manos.map(puntosMano);
  const menor = Math.min(...puntos);
  const con = puntos.flatMap((p, a) => (p === menor ? [a] : []));
  return con.length === 1 ? con[0]! : null;
}

function cerrarMano(
  e: EstadoGarrafina,
  motivo: ResultadoManoGarrafina['motivo'],
  quien: Asiento | null,
): EstadoGarrafina {
  const { config } = e;
  const ganador = motivo === 'domino' ? quien : ganadorCierre(e.manos);
  let puntos = 0;
  if (ganador !== null) {
    puntos = e.manos.reduce((s, m, a) => (a === ganador ? s : s + puntosMano(m)), 0);
    // Quien cambió y no gana hace que la mano valga el doble.
    if (e.cambio !== null && e.cambio !== ganador) puntos *= 2;
  }
  const marcador = e.marcador.map((m, a) => (a === ganador ? m + puntos : m));
  const resultado: ResultadoManoGarrafina = {
    ganador,
    motivo,
    quien,
    puntos,
    cambio: e.cambio,
    manos: e.manos.map((m) => [...m]),
    marcadorTras: marcador,
  };
  const base = { config, marcador, resultadosManos: [...e.resultadosManos, resultado] };
  if (marcador.some((p) => p >= config.puntosPartida)) return { ...e, ...base };
  return nuevaMano(base, e.azar, (e.salida + 1) % config.jugadores);
}

export const garrafina: Juego<ConfigGarrafina, EstadoGarrafina, AccionGarrafina, VistaGarrafina> = {
  id: 'garrafina',

  crear(config, semilla) {
    if (config.jugadores !== 3 && config.jugadores !== 4) {
      return error('La Garrafina es de 3 o 4 jugadores');
    }
    if (!PUNTOS_GARRAFINA.includes(config.puntosPartida)) {
      return error('La partida es a 50, 100 o 200 puntos');
    }
    if (typeof truequeGarrafina(config) !== 'boolean') return error('El trueque es sí o no');
    if (truequeGarrafina(config) && config.jugadores !== 3) {
      return error('El trueque es solo con 3 jugadores');
    }
    if ('parejas' in config && (config as { parejas?: unknown }).parejas) {
      return error('La Garrafina se juega cada uno por su cuenta');
    }
    return ok(
      nuevaMano(
        { config, marcador: new Array<number>(config.jugadores).fill(0), resultadosManos: [] },
        crearAzar(semilla),
        0,
      ),
    );
  },

  asientos: (e) => e.config.jugadores,

  accionesLegales(e, asiento) {
    if (terminada(e) || asiento !== e.turno) return [];
    const mano = e.manos[asiento]!;
    if (e.fase === 'salir') {
      // En la primera mano, el doble más alto; después, el doble que quiera.
      const dobles = e.resultadosManos.length === 0 ? [dobleMayor(mano)!] : mano.filter(esDoble);
      return dobles.map((ficha) => ({ tipo: 'salir', ficha }));
    }
    if (e.fase === 'cambiar') return [{ tipo: 'cambiar' }, { tipo: 'quedarse' }];
    const puestas: AccionGarrafina[] = puestasGarrafina(e, mano, asiento);
    const cambiar: AccionGarrafina[] = puedeCambiar(e, asiento) ? [{ tipo: 'cambiar' }] : [];
    // En su brazo es obligatorio; en el del vecino, voluntario.
    const enSuBrazo = puestas.some((p) => p.tipo === 'poner' && p.brazo === asiento);
    return [...puestas, ...cambiar, ...(enSuBrazo ? [] : [{ tipo: 'pasar' } as const])];
  },

  transicion(e, asiento, accion) {
    const ultimaAccion: AccionGarrafinaHecha = { asiento, accion };
    const n = e.config.jugadores;
    const siguiente = (asiento + 1) % n;
    const yaJugo = e.yaJugo.map((j, a) => j || a === asiento);
    switch (accion.tipo) {
      case 'salir': {
        const trueque = truequeGarrafina(e.config) && e.monton.length > 0;
        return {
          ...e,
          centro: accion.ficha,
          manos: e.manos.map((m, a) => (a === asiento ? m.filter((f) => f !== accion.ficha) : m)),
          fase: trueque ? 'cambiar' : 'jugar',
          turno: trueque ? asiento : siguiente,
          yaJugo,
          ultimaAccion,
        };
      }
      case 'quedarse':
        return { ...e, fase: 'jugar', turno: siguiente, ultimaAccion };
      case 'cambiar': {
        const mano = e.manos[asiento]!;
        const tras: EstadoGarrafina = {
          ...e,
          manos: e.manos.map((m, a) => (a === asiento ? [...e.monton] : m)),
          monton: [...mano],
          cambio: asiento,
          // Con la mano nueva puede tener cualquier número.
          noTiene: e.noTiene.map((ns, a) => (a === asiento ? [] : ns)),
          ultimaAccion,
        };
        // Tras la salida, el turno pasa; en su primer turno, sigue jugando.
        return e.fase === 'cambiar' ? { ...tras, fase: 'jugar', turno: siguiente } : tras;
      }
      case 'pasar': {
        const extremo = extremoBrazo(e.brazos[asiento]!, e.centro);
        const tras: EstadoGarrafina = {
          ...e,
          // Quien pasa deja su brazo libre hasta el final de la mano.
          brazos: e.brazos.map((b, a) => (a === asiento ? { ...b, libre: true } : b)),
          noTiene: e.noTiene.map((ns, a) =>
            a === asiento ? [...new Set([...ns, extremo])].sort((x, y) => x - y) : ns,
          ),
          yaJugo,
          pasesSeguidos: e.pasesSeguidos + 1,
          turno: siguiente,
          ultimaAccion,
        };
        return tras.pasesSeguidos >= n ? cerrarMano(tras, 'cierre', null) : tras;
      }
      case 'poner': {
        const manos = e.manos.map((m, a) =>
          a === asiento ? m.filter((f) => f !== accion.ficha) : m,
        );
        const destino = e.brazos[accion.brazo]!;
        const tras: EstadoGarrafina = {
          ...e,
          manos,
          brazos: e.brazos.map((b, a) =>
            a === accion.brazo
              ? { ...b, fichas: ponerEnBrazo(destino, accion.ficha, e.centro) }
              : b,
          ),
          yaJugo,
          pasesSeguidos: 0,
          turno: siguiente,
          ultimaAccion,
        };
        return manos[asiento]!.length === 0 ? cerrarMano(tras, 'domino', asiento) : tras;
      }
    }
  },

  vistaDe(e, asiento) {
    return {
      config: e.config,
      asiento,
      miMano: asiento === null ? null : [...e.manos[asiento]!],
      fichasEnMano: e.manos.map((m) => m.length),
      monton: e.monton.length,
      montonConocido: asiento !== null && asiento === e.cambio ? [...e.monton] : null,
      centro: e.centro,
      brazos: e.brazos,
      fase: e.fase,
      turno: terminada(e) ? null : e.turno,
      salida: e.salida,
      cambio: e.cambio,
      yaJugo: e.yaJugo,
      pasesSeguidos: e.pasesSeguidos,
      noTiene: e.noTiene,
      marcador: e.marcador,
      resultadosManos: e.resultadosManos,
      ultimaAccion: e.ultimaAccion,
    };
  },

  resultado(e): Fin | null {
    if (!terminada(e)) return null;
    const mejor = Math.max(...e.marcador);
    const ganadores = e.marcador.flatMap((p, a) => (p === mejor ? [a] : []));
    return { ganadores, empate: false, puntos: [...e.marcador] };
  },

  finAnticipado: (e) =>
    anticipado(
      garrafina.resultado(e),
      e.resultadosManos.at(-1)?.marcadorTras,
      'mas',
      e.config.jugadores,
    ),
};
