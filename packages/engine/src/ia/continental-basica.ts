import {
  cartasCombinacionContinental,
  colocacionesContinental,
  numeroPuesto,
  paloContinental,
  puntosCartaContinental,
  type AccionContinental,
  type ReglasContinental,
  type TipoContrato,
  type VistaContinental,
} from '../juegos/continental';
import {
  esComodinRemigio,
  numeroRemigio,
  type CartaRemigio,
} from '../juegos/remigio-combinaciones';
import { PALOS_FRANCESES, type PaloFrances } from '../baraja/cartas';
import type { Agente } from './agente';

/** Objetivos que se prueban para cada combinación del contrato (los que más cartas usan). */
const OBJETIVOS_POR_COMBINACION = 5;

/**
 * Un objetivo para una combinación: un número para un trío o una ventana de escalera, ya como
 * posiciones en las listas de `ManoLeida` (el número; o el palo y número de cada puesto).
 */
type Objetivo =
  | { readonly tipo: 'T'; readonly numero: number }
  | { readonly tipo: 'E'; readonly puestos: readonly number[] };

/** Posición de un palo y número en `ManoLeida.porPaloYNumero`. */
const indicePaloYNumero = (palo: PaloFrances, numero: number) =>
  PALOS_FRANCESES.indexOf(palo) * 14 + numero;

export interface PlanContinental {
  /** Cartas que le faltan para el contrato, contando los comodines como comodines. */
  readonly faltan: number;
  /** Cartas de la mano que usa el plan. */
  readonly usadas: ReadonlySet<CartaRemigio>;
}

/**
 * La mano leída una vez: las posiciones de las cartas naturales de cada número y de cada palo y
 * número, por orden de la mano.
 */
interface ManoLeida {
  readonly porNumero: readonly (readonly number[])[];
  readonly porPaloYNumero: readonly (readonly number[])[];
}

function leerMano(mano: readonly CartaRemigio[]): ManoLeida {
  const porNumero: number[][] = Array.from({ length: 14 }, () => []);
  const porPaloYNumero: number[][] = Array.from({ length: 4 * 14 }, () => []);
  mano.forEach((c, i) => {
    if (esComodinRemigio(c)) return;
    const n = numeroRemigio(c);
    porNumero[n]!.push(i);
    porPaloYNumero[indicePaloYNumero(paloContinental(c)!, n)]!.push(i);
  });
  return { porNumero, porPaloYNumero };
}

/** Cuántas cartas da `cartasPara` para el objetivo, sin crear la lista. */
function cuantasPara(o: Objetivo, leida: ManoLeida, usada: readonly boolean[]) {
  let n = 0;
  if (o.tipo === 'T') {
    for (const i of leida.porNumero[o.numero]!) if (!usada[i] && ++n === 3) break;
    return n;
  }
  // Los cuatro puestos son de números distintos: basta con que haya una libre en cada uno.
  for (const p of o.puestos) if (leida.porPaloYNumero[p]!.some((x) => !usada[x])) n++;
  return n;
}

/**
 * Las posiciones de las cartas naturales de la mano que sirven para un objetivo, sin las ya
 * usadas, por orden de la mano.
 */
function cartasPara(o: Objetivo, leida: ManoLeida, usada: readonly boolean[]) {
  const elegidas: number[] = [];
  if (o.tipo === 'T') {
    for (const i of leida.porNumero[o.numero]!) {
      if (elegidas.length === 3) break;
      if (!usada[i]) elegidas.push(i);
    }
    return elegidas;
  }
  for (const p of o.puestos) {
    const i = leida.porPaloYNumero[p]!.find((x) => !usada[x]);
    if (i !== undefined) elegidas.push(i);
  }
  return elegidas;
}

const OBJETIVOS_TRIO: readonly Objetivo[] = Array.from({ length: 13 }, (_, i) => ({
  tipo: 'T',
  numero: i + 1,
}));
const objetivosEscalera = (vuelta: boolean): readonly Objetivo[] =>
  PALOS_FRANCESES.flatMap((palo) =>
    Array.from({ length: vuelta ? 13 : 11 }, (_, i): Objetivo => ({
      tipo: 'E',
      puestos: [0, 1, 2, 3].map((k) => indicePaloYNumero(palo, numeroPuesto(i + 1 + k, vuelta))),
    })),
  );
const OBJETIVOS_ESCALERA_CON_VUELTA = objetivosEscalera(true);
const OBJETIVOS_ESCALERA_SIN_VUELTA = objetivosEscalera(false);

function objetivos(tipo: TipoContrato, vuelta: boolean): readonly Objetivo[] {
  if (tipo === 'T') return OBJETIVOS_TRIO;
  return vuelta ? OBJETIVOS_ESCALERA_CON_VUELTA : OBJETIVOS_ESCALERA_SIN_VUELTA;
}

/**
 * El mejor plan para el contrato con la mano: a cada combinación del contrato le busca el objetivo
 * con más cartas propias (sin compartirlas), y los comodines tapan huecos.
 */
export function planContinental(
  mano: readonly CartaRemigio[],
  contrato: readonly TipoContrato[],
  reglas: ReglasContinental,
): PlanContinental {
  // La IA difícil planea las mismas manos una y otra vez en sus simulaciones.
  const clave = `${reglas}|${contrato.join('')}|${mano.join(',')}`;
  const guardado = PLANES.get(clave);
  if (guardado) return guardado;
  const vuelta = reglas === 'continental';
  const comodines = mano.filter(esComodinRemigio).length;
  const tamanio = (t: TipoContrato) => (t === 'T' ? 3 : 4);
  const orden = [...contrato].sort((a, b) => (a === b ? 0 : a === 'E' ? -1 : 1));
  const leida = leerMano(mano);
  const usada = new Array<boolean>(mano.length).fill(false);
  let mejor = { faltan: Infinity, usadas: 0, marcadas: [] as boolean[] };
  const buscar = (i: number, cuantas: number, huecos: number) => {
    if (i === orden.length) {
      const faltan = Math.max(0, huecos - comodines);
      if (faltan < mejor.faltan || (faltan === mejor.faltan && cuantas > mejor.usadas)) {
        mejor = { faltan, usadas: cuantas, marcadas: [...usada] };
      }
      return;
    }
    const tipo = orden[i]!;
    // Los objetivos con más cartas (a igualdad, por su orden), como una ordenación estable.
    const todos = objetivos(tipo, vuelta);
    const largos = todos.map((o) => cuantasPara(o, leida, usada));
    const candidatos: number[][] = [];
    for (let n = 4; n >= 0 && candidatos.length < OBJETIVOS_POR_COMBINACION; n--) {
      for (let k = 0; k < todos.length && candidatos.length < OBJETIVOS_POR_COMBINACION; k++) {
        if (largos[k] === n) candidatos.push(cartasPara(todos[k]!, leida, usada));
      }
    }
    for (const cartas of candidatos) {
      for (const k of cartas) usada[k] = true;
      buscar(i + 1, cuantas + cartas.length, huecos + tamanio(tipo) - cartas.length);
      for (const k of cartas) usada[k] = false;
    }
  };
  buscar(0, 0, 0);
  // Los comodines que tapan huecos también se usan.
  const usadas = new Set(mano.filter((c, i) => mejor.marcadas[i] || esComodinRemigio(c)));
  const plan = { faltan: mejor.faltan, usadas };
  if (PLANES.size >= MAXIMO_PLANES) PLANES.clear();
  PLANES.set(clave, plan);
  return plan;
}

/** Planes ya hechos, por reglas, contrato y mano (en su orden: decide qué copia se usa). */
const PLANES = new Map<string, PlanContinental>();
const MAXIMO_PLANES = 20_000;

/** La carta le acerca al contrato. */
export function leSirveContinental(
  carta: CartaRemigio,
  mano: readonly CartaRemigio[],
  contrato: readonly TipoContrato[],
  reglas: ReglasContinental,
): boolean {
  if (esComodinRemigio(carta)) return true;
  const antes = planContinental(mano, contrato, reglas).faltan;
  return planContinental([...mano, carta], contrato, reglas).faltan < antes;
}

type Descarte = Extract<AccionContinental, { tipo: 'descartar' }>;

/**
 * Los descartes legales, del mejor al peor para la IA básica: primero las cartas fuera del plan y
 * que más valen; los comodines, al final.
 */
export function descartesContinental(
  vista: VistaContinental,
  acciones: readonly AccionContinental[],
): Descarte[] {
  const mano = vista.miMano ?? [];
  const reglas = vista.config.reglas;
  const yo = vista.asiento!;
  const plan = vista.bajados[yo] ? null : planContinental(mano, vista.contrato, reglas);
  // Tras bajarse, lo que se pueda colocar más tarde vale más quedárselo.
  const colocables = new Set(
    vista.bajados[yo]
      ? colocacionesContinental(mano, vista.combinaciones, reglas).map((c) => c.carta)
      : [],
  );
  const coste = (c: CartaRemigio) =>
    (esComodinRemigio(c) ? 1e6 : 0) +
    (plan?.usadas.has(c) ? 1000 : 0) +
    (colocables.has(c) ? 500 : 0) -
    puntosCartaContinental(c, reglas);
  return acciones
    .filter((a): a is Descarte => a.tipo === 'descartar')
    .map((a, i) => ({ a, i, coste: coste(a.carta) }))
    .sort((x, y) => x.coste - y.coste || x.i - y.i)
    .map((x) => x.a);
}

type Bajar = Extract<AccionContinental, { tipo: 'bajar' }>;

/** La bajada que deja en la mano menos puntos. */
function mejorBajada(vista: VistaContinental, bajadas: readonly Bajar[]): Bajar {
  const mano = vista.miMano ?? [];
  const reglas = vista.config.reglas;
  const resto = (b: Bajar) => {
    const salen = b.combinaciones.flatMap(cartasCombinacionContinental);
    return mano
      .filter((c) => !salen.includes(c))
      .reduce((s, c) => s + puntosCartaContinental(c, reglas), 0);
  };
  return [...bajadas].sort((a, b) => resto(a) - resto(b))[0]!;
}

function elegir(
  vista: VistaContinental,
  acciones: readonly AccionContinental[],
): AccionContinental {
  const mano = vista.miMano ?? [];
  const yo = vista.asiento!;
  const reglas = vista.config.reglas;
  const de = (tipo: AccionContinental['tipo']) => acciones.find((a) => a.tipo === tipo);
  const arriba = vista.pozoArriba;

  if (vista.fase === 'contra') {
    const sirve =
      arriba !== null && !esComodinRemigio(arriba)
        ? leSirveContinental(arriba, mano, vista.contrato, reglas)
        : arriba !== null;
    return (sirve ? de('comprar') : de('pasar')) ?? acciones[0]!;
  }

  if (vista.fase === 'robar') {
    const pozo = de('robarPozo');
    if (!pozo || arriba === null) return de('robarMazo') ?? acciones[0]!;
    const sirve = vista.bajados[yo]
      ? colocacionesContinental([arriba], vista.combinaciones, reglas).length > 0
      : leSirveContinental(arriba, mano, vista.contrato, reglas);
    return sirve ? pozo : (de('robarMazo') ?? pozo);
  }

  const bajadas = acciones.filter((a): a is Bajar => a.tipo === 'bajar');
  if (bajadas.length > 0) return mejorBajada(vista, bajadas);

  // Coloca todo lo que pueda: primero las cartas naturales, el comodín después.
  const colocar = acciones
    .filter((a) => a.tipo === 'colocar')
    .sort(
      (a, b) =>
        Number(a.tipo === 'colocar' && esComodinRemigio(a.carta)) -
        Number(b.tipo === 'colocar' && esComodinRemigio(b.carta)),
    )[0];
  if (colocar) return colocar;

  return descartesContinental(vista, acciones)[0] ?? acciones[0]!;
}

/**
 * IA básica del Continental (spec ia-jugadores): planea el contrato con su mano, roba o compra de
 * contra solo lo que le acerca a él, se baja en cuanto puede, coloca todo lo que puede y descarta
 * la carta fuera del plan que más vale. Es determinista y solo usa su vista.
 */
export const iaContinentalBasica: Agente<VistaContinental, AccionContinental> = {
  id: 'continental-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    return { accion: elegir(vista, acciones), azar };
  },
};
