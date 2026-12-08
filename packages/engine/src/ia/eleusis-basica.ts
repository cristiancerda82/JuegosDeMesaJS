import type { IdCarta } from '../baraja/cartas';
import {
  anteriorEleusis,
  cumpleEleusis,
  reglasDelCatalogo,
  type AccionEleusis,
  type IdReglaEleusis,
  type PosicionEleusis,
  type VistaEleusis,
} from '../juegos/eleusis';
import type { Agente } from './agente';

/**
 * Las reglas del catálogo que siguen siendo posibles con lo que se ve: las que cumplen todas las
 * cartas de la fila con su anterior, que no cumple ninguna rechazada con la carta bajo la que
 * está, y que nadie ha descartado al adivinar.
 */
export function reglasPosiblesEleusis(
  fila: readonly PosicionEleusis[],
  catalogo: readonly IdReglaEleusis[],
  descartadas: readonly IdReglaEleusis[],
): IdReglaEleusis[] {
  return catalogo.filter(
    (r) =>
      !descartadas.includes(r) &&
      fila.every((p, i) => i === 0 || cumpleEleusis(r, fila[i - 1]!.carta, p.carta)) &&
      fila.every((p) => p.rechazadas.every((x) => !cumpleEleusis(r, p.carta, x))),
  );
}

/** Cuántas de las reglas posibles cumple la carta tras la anterior. */
const seguridad = (posibles: readonly IdReglaEleusis[], anterior: IdCarta, carta: IdCarta) =>
  posibles.filter((r) => cumpleEleusis(r, anterior, carta)).length;

/** Con cuántas reglas posibles como mucho se arriesga a adivinar. */
function elegir(
  vista: VistaEleusis,
  acciones: readonly AccionEleusis[],
  adivinaCon: number,
): AccionEleusis {
  const posibles = reglasPosiblesEleusis(
    vista.fila,
    reglasDelCatalogo(vista.config.reglas),
    vista.descartadas,
  );
  if (posibles.length > 0 && posibles.length <= adivinaCon) {
    const adivinar = acciones.find((a) => a.tipo === 'adivinar' && a.regla === posibles[0]);
    if (adivinar) return adivinar;
  }
  const anterior = anteriorEleusis(vista.fila);
  let mejor: AccionEleusis | null = null;
  let mejorSeguridad = 0;
  for (const a of acciones) {
    if (a.tipo !== 'jugar') continue;
    const s = seguridad(posibles, anterior, a.carta);
    if (s > mejorSeguridad) {
      mejor = a;
      mejorSeguridad = s;
    }
  }
  if (mejor) return mejor;
  return acciones.find((a) => a.tipo === 'sinJugada') ?? acciones[0]!;
}

/**
 * IA básica del Eleusis (spec ia-jugadores): deduce las reglas posibles con la fila y las
 * rechazadas, adivina cuando solo queda una, juega la carta que más reglas posibles cumple y dice
 * «No tengo jugada» cuando ninguna cumple ninguna. Es determinista y solo usa su vista.
 */
export const iaEleusisBasica: Agente<VistaEleusis, AccionEleusis> = {
  id: 'eleusis-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    return { accion: elegir(vista, acciones, 1), azar };
  },
};

/** Reglas posibles con las que la difícil ya se arriesga a adivinar. */
export const ADIVINA_DIFICIL_ELEUSIS = 3;

/**
 * IA difícil del Eleusis (spec niveles-ia): juega como la básica, pero se arriesga a adivinar en
 * cuanto quedan pocas reglas posibles. Acertar acaba la ronda con la mano a 0, y fallar solo cuesta
 * 3 cartas y descarta una regla.
 */
export const iaEleusisDificil: Agente<VistaEleusis, AccionEleusis> = {
  id: 'eleusis-dificil',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    return { accion: elegir(vista, acciones, ADIVINA_DIFICIL_ELEUSIS), azar };
  },
};
