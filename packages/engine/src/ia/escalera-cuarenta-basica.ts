import {
  aplicarJugadaCuarenta,
  bajadasCuarenta,
  cartasCombinacionCuarenta,
  formaCuarenta,
  hastaCuarenta,
  mejorBajadaCuarenta,
  MINIMO_TIRAR,
  paloCuarenta,
  puestosCuarenta,
  puntosEnManoCuarenta,
  puntosProvisionalesCuarenta,
  type AccionEscaleraCuarenta,
  type CombinacionCuarenta,
  type JugadaEscaleraCuarenta,
  type NuevaCombinacionCuarenta,
  type VistaEscaleraCuarenta,
} from '../juegos/escalera-cuarenta';
import {
  esComodinRemigio,
  numeroRemigio,
  type CartaRemigio,
} from '../juegos/remigio-combinaciones';
import type { Agente } from './agente';

/**
 * IA básica de la Escalera a cuarenta (spec ia-jugadores): tira en cuanto puede con la forma de
 * llegar a 40 que más puntos baja, coge el montón si le sirve, después baja y añade lo que puede,
 * cambia comodines si los puede usar, y descarta la carta que menos le sirve y más vale. Es
 * determinista y solo usa su vista.
 */
export const iaEscaleraCuarentaBasica: Agente<VistaEscaleraCuarenta, AccionEscaleraCuarenta> = {
  id: 'escalera-cuarenta-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    return { accion: elegir(vista, acciones), azar };
  },
};

/** La carta encaja en una combinación de la mesa (sin comodín). */
function encaja(carta: CartaRemigio, c: CombinacionCuarenta): boolean {
  if (esComodinRemigio(carta)) return false;
  if (c.tipo === 'grupo') {
    return (
      numeroRemigio(carta) === c.numero &&
      c.cartas.length < 4 &&
      !c.cartas.some((x) => paloCuarenta(x) === paloCuarenta(carta))
    );
  }
  const puestos = puestosCuarenta(carta);
  return (
    paloCuarenta(carta) === c.palo &&
    (puestos.includes(c.desde - 1) || puestos.includes(hastaCuarenta(c) + 1))
  );
}

/** Lo que distan dos cartas del mismo palo en una escalera (el As, en las dos puntas). */
const distancia = (a: CartaRemigio, b: CartaRemigio) =>
  Math.min(...puestosCuarenta(a).flatMap((p) => puestosCuarenta(b).map((q) => Math.abs(p - q))));

/** Cuánto le sirve una carta: comodines, cartas que encajan en la mesa, parejas y escaleras. */
export function utilidadCuarenta(
  carta: CartaRemigio,
  mano: readonly CartaRemigio[],
  mesa: readonly CombinacionCuarenta[],
): number {
  if (esComodinRemigio(carta)) return 100;
  if (mesa.some((c) => encaja(carta, c))) return 60;
  let u = 0;
  for (const otra of mano) {
    if (otra === carta || esComodinRemigio(otra)) continue;
    if (numeroRemigio(otra) === numeroRemigio(carta)) {
      if (paloCuarenta(otra) !== paloCuarenta(carta)) u += 10;
    } else if (paloCuarenta(otra) === paloCuarenta(carta)) {
      const d = distancia(carta, otra);
      if (d === 1) u += 8;
      else if (d === 2) u += 4;
    }
  }
  return u;
}

type Bajar = Extract<AccionEscaleraCuarenta, { tipo: 'bajar' }>;

/** La primera combinación de la bajada que se puede bajar ya (las copias son iguales). */
const bajarLegal = (
  acciones: readonly AccionEscaleraCuarenta[],
  combinaciones: readonly NuevaCombinacionCuarenta[],
) => {
  for (const c of combinaciones) {
    const forma = formaCuarenta(c);
    const a = acciones.find(
      (x): x is Bajar => x.tipo === 'bajar' && formaCuarenta(x.combinacion) === forma,
    );
    if (a) return a;
  }
  return undefined;
};

/** La carta forma una combinación con la mano. */
const formaConMano = (carta: CartaRemigio, mano: readonly CartaRemigio[]) =>
  bajadasCuarenta([...mano, carta]).some((b) => cartasCombinacionCuarenta(b).includes(carta));

function elegir(
  vista: VistaEscaleraCuarenta,
  acciones: readonly AccionEscaleraCuarenta[],
): AccionEscaleraCuarenta {
  const mano = vista.miMano ?? [];
  const asiento = vista.asiento!;
  const tirado = vista.tirado[asiento]!;
  const de = (tipo: AccionEscaleraCuarenta['tipo']) => acciones.find((a) => a.tipo === tipo);
  // La carta cogida del montón, si aún no está en la mesa: la bajada tiene que usarla.
  const obligada = vista.obligada !== null && mano.includes(vista.obligada) ? vista.obligada : null;

  if (vista.fase === 'robar') {
    const monton = de('robarMonton');
    const arriba = vista.monton.at(-1);
    if (!monton || !arriba) return de('robarMazo') ?? acciones[0]!;
    // Sin haber tirado, poder coger el montón es poder tirar con él.
    if (!tirado) return monton;
    const sirve = formaConMano(arriba, mano) || vista.combinaciones.some((c) => encaja(arriba, c));
    return sirve ? monton : (de('robarMazo') ?? monton);
  }

  if (!tirado) {
    const mejor = mejorBajadaCuarenta(mano, 1, obligada);
    if (
      mejor.combinaciones.length > 0 &&
      puntosProvisionalesCuarenta(vista) + mejor.puntos >= MINIMO_TIRAR
    ) {
      const bajar = bajarLegal(acciones, mejor.combinaciones);
      if (bajar) return bajar;
    }
    return de('retirar') ?? descartesCuarenta(vista, acciones)[0] ?? acciones[0]!;
  }

  // Un comodín de la mesa, si con él forma una combinación nueva.
  for (const a of acciones) {
    if (a.tipo !== 'cambiar') continue;
    const tras = aplicarJugadaCuarenta(mano, vista.combinaciones, a as JugadaEscaleraCuarenta, {
      id: vista.siguienteId,
      duenio: asiento,
    });
    const comodin = tras.mano.find(esComodinRemigio);
    const usa = bajadasCuarenta(tras.mano).some((b) => {
      const cartas = cartasCombinacionCuarenta(b);
      return comodin !== undefined && cartas.includes(comodin) && cartas.length < tras.mano.length;
    });
    if (usa) return a;
  }

  const mejor = mejorBajadaCuarenta(mano, 1, obligada);
  if (mejor.combinaciones.length > 0) {
    const bajar = bajarLegal(acciones, mejor.combinaciones);
    if (bajar) return bajar;
  }

  // Los comodines no se añaden: así no hay vueltas de cambiar y añadir el mismo.
  const anadido = acciones.find((a) => a.tipo === 'anadir' && !esComodinRemigio(a.carta));
  if (anadido) return anadido;

  return descartesCuarenta(vista, acciones)[0] ?? acciones[0]!;
}

type Descarte = Extract<AccionEscaleraCuarenta, { tipo: 'descartar' }>;

/**
 * Los descartes legales, del mejor al peor para la IA básica: primero los que menos le sirven y
 * más puntos valen; los comodines, al final. En un empate, el orden de las acciones.
 */
export function descartesCuarenta(
  vista: VistaEscaleraCuarenta,
  acciones: readonly AccionEscaleraCuarenta[],
): Descarte[] {
  const mano = vista.miMano ?? [];
  const coste = (c: CartaRemigio) =>
    (esComodinRemigio(c) ? 1e6 : 0) +
    utilidadCuarenta(c, mano, vista.combinaciones) -
    puntosEnManoCuarenta(c) / 3;
  return acciones
    .filter((a): a is Descarte => a.tipo === 'descartar')
    .map((a, i) => ({ a, i, coste: coste(a.carta) }))
    .sort((x, y) => x.coste - y.coste || x.i - y.i)
    .map((x) => x.a);
}
