import { crearBaraja, type IdCarta } from '../baraja/cartas';
import {
  poderTamalou,
  valorTamalou,
  type AccionTamalou,
  type PuestoVistoTamalou,
  type VistaTamalou,
} from '../juegos/tamalou';
import type { Asiento } from '../motor/contrato';
import type { Agente } from './agente';

/** Coge la carta del pozo solo si vale esto o menos (y menos que su peor puesto). */
const POZO_MAXIMO = 4;
/** Canta solo si su suma estimada no pasa de esto. */
const CANTA_CON = 10;
/** Puntos que tiene que ganar como mínimo para cambiar una carta con un rival. */
const GANANCIA_INTERCAMBIO = 3;
/** Con una carta con poder, prefiere usarlo salvo que el cambio gane más que esto. */
const VALOR_DEL_PODER = 2;

/** Lo que vale una carta de la que se sabe qué es, o `null`. */
const conocida = (p: PuestoVistoTamalou): IdCarta | null => (p.estado === 'vacio' ? null : p.carta);

/**
 * Lo que la IA sabe de la mesa: el valor esperado de cada puesto (el de la carta si la conoce; si
 * no, la media de las cartas que no ha visto).
 */
export interface EstimacionTamalou {
  /** Media de las cartas que no ha visto. */
  readonly media: number;
  /** Por jugador y puesto, el valor esperado (`null` en un puesto vacío). */
  readonly valores: readonly (readonly (number | null)[])[];
  /** La suma esperada de cada fila. */
  readonly sumas: readonly number[];
}

export function estimarTamalou(vista: VistaTamalou): EstimacionTamalou {
  const vistas = new Set<IdCarta>();
  for (const f of vista.filas) for (const p of f) if (conocida(p)) vistas.add(conocida(p)!);
  if (vista.pozoArriba) vistas.add(vista.pozoArriba);
  if (vista.robada) vistas.add(vista.robada);
  const sinVer = crearBaraja('francesa52').filter((c) => !vistas.has(c));
  const media =
    sinVer.length > 0 ? sinVer.reduce((s, c) => s + valorTamalou(c), 0) / sinVer.length : 7;
  const valores = vista.filas.map((f) =>
    f.map((p) => {
      if (p.estado === 'vacio') return null;
      const c = conocida(p);
      return c ? valorTamalou(c) : media;
    }),
  );
  const sumas = valores.map((f) => f.reduce<number>((s, v) => s + (v ?? 0), 0));
  return { media, valores, sumas };
}

/** El puesto propio de más valor esperado (a igualdad, el primero), o `null` sin cartas. */
function peorPuesto(valores: readonly (number | null)[]): number | null {
  let peor: number | null = null;
  valores.forEach((v, i) => {
    if (v !== null && (peor === null || v > valores[peor]!)) peor = i;
  });
  return peor;
}

/** El rival que parece ir mejor: el de menos suma esperada. */
function rivalQueVaMejor(vista: VistaTamalou, est: EstimacionTamalou): Asiento {
  const yo = vista.asiento!;
  let mejor = -1;
  est.sumas.forEach((s, a) => {
    if (a !== yo && (mejor === -1 || s < est.sumas[mejor]!)) mejor = a;
  });
  return mejor;
}

function elegir(vista: VistaTamalou, acciones: readonly AccionTamalou[]): AccionTamalou {
  const yo = vista.asiento!;
  const est = estimarTamalou(vista);
  const mios = est.valores[yo]!;
  const peor = peorPuesto(mios);
  const de = <T extends AccionTamalou['tipo']>(tipo: T) =>
    acciones.filter((a): a is Extract<AccionTamalou, { tipo: T }> => a.tipo === tipo);

  switch (vista.fase) {
    case 'turno': {
      const suya = est.sumas[yo]!;
      const rivales = est.sumas.filter((_, a) => a !== yo);
      const cantar = de('cantar')[0];
      if (cantar && suya <= CANTA_CON && rivales.every((s) => suya < s)) return cantar;
      const arriba = vista.pozoArriba;
      if (arriba && peor !== null) {
        const v = valorTamalou(arriba);
        const coger = de('cogerPozo').find((a) => a.puesto === peor);
        if (coger && v <= POZO_MAXIMO && v < mios[peor]!) return coger;
      }
      return de('robarMazo')[0] ?? acciones[0]!;
    }
    case 'robada': {
      const robada = vista.robada!;
      const v = valorTamalou(robada);
      const margen = poderTamalou(robada) ? VALOR_DEL_PODER : 0;
      if (peor !== null && v < mios[peor]! - margen) {
        const cambiar = de('cambiar').find((a) => a.puesto === peor);
        if (cambiar) return cambiar;
      }
      return de('descartar')[0] ?? acciones[0]!;
    }
    case 'poder': {
      const sin = de('sinPoder')[0] ?? acciones[0]!;
      const fila = vista.filas[yo]!;
      if (vista.poder === 'mirar') {
        // Una carta propia que no conoce.
        return de('mirar').find((a) => conocida(fila[a.puesto]!) === null) ?? sin;
      }
      if (vista.poder === 'espiar') {
        const espiar = de('espiar').filter(
          (a) => conocida(vista.filas[a.jugador]![a.puesto]!) === null,
        );
        const rival = rivalQueVaMejor(vista, est);
        return espiar.find((a) => a.jugador === rival) ?? espiar[0] ?? sin;
      }
      // Cambiar su carta conocida más alta por una conocida más baja de un rival.
      let mejor: AccionTamalou = sin;
      let ganancia = GANANCIA_INTERCAMBIO - 1;
      for (const a of de('intercambiar')) {
        const mia = conocida(fila[a.puesto]!);
        const suya = conocida(vista.filas[a.jugador]![a.suyo]!);
        if (!mia || !suya) continue;
        const g = valorTamalou(mia) - valorTamalou(suya);
        if (g > ganancia) {
          mejor = a;
          ganancia = g;
        }
      }
      return mejor;
    }
    case 'igualar': {
      const arriba = vista.pozoArriba;
      const fila = vista.filas[yo]!;
      const igualar = de('igualar').find((a) => {
        const c = conocida(fila[a.puesto]!);
        return c !== null && arriba !== null && valorTamalou(c) === valorTamalou(arriba);
      });
      return igualar ?? de('pasar')[0] ?? acciones[0]!;
    }
  }
}

/**
 * IA básica del Tamalou (spec ia-jugadores): recuerda lo que le enseña su vista y valora las
 * cartas que no conoce por la media de las que no ha visto. Coge del pozo una carta baja que
 * mejore su peor puesto, cambia la robada por su peor puesto si vale menos (si no, la descarta y
 * usa su poder), iguala solo con cartas que conoce y canta con una suma baja y menor que la que
 * estima de cada rival. Es determinista y solo usa su vista.
 */
export const iaTamalouBasica: Agente<VistaTamalou, AccionTamalou> = {
  id: 'tamalou-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    return { accion: elegir(vista, acciones), azar };
  },
};
