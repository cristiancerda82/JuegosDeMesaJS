import {
  apartablesFarkle,
  puedePlantarseFarkle,
  puntosFarkle,
  type AccionFarkle,
  type VistaFarkle,
} from '../juegos/farkle';
import type { Agente } from './agente';

/**
 * IA básica del Farkle: aparta todo lo que puntúa con la combinación que más vale y se planta
 * cuando los puntos del turno llegan a lo que pide según los dados que le quedarían.
 */

/** Los puntos del turno con los que se planta, según los dados que le quedarían por tirar. */
export const UMBRAL_FARKLE: Readonly<Record<number, number>> = {
  1: 300,
  2: 300,
  3: 500,
  4: 1000,
  5: 2000,
};

const valores = (vista: VistaFarkle, apartar: readonly number[]) =>
  apartar.map((i) => vista.dados[i]!);

/** Los dados que aparta la básica: la combinación que más vale y, a igualdad, la de más dados. */
export function apartarFarkle(vista: VistaFarkle): number[] {
  let mejor: number[] = [];
  let puntos = -1;
  for (const apartar of apartablesFarkle(vista.dados)) {
    const p = puntosFarkle(valores(vista, apartar))!;
    if (p > puntos || (p === puntos && apartar.length > mejor.length)) {
      mejor = apartar;
      puntos = p;
    }
  }
  return mejor;
}

/** ¿Se planta la básica apartando esos dados? */
export function plantaseFarkle(vista: VistaFarkle, apartar: readonly number[]): boolean {
  const asiento = vista.turno!;
  const total = vista.puntosTurno + puntosFarkle(valores(vista, apartar))!;
  if (!puedePlantarseFarkle(vista, asiento, total)) return false;
  if (vista.marcador[asiento]! + total >= vista.config.meta) return true;
  const quedan = vista.dados.length - apartar.length;
  // Con los seis dados de nuevo, se sigue.
  if (quedan === 0) return false;
  return total >= (UMBRAL_FARKLE[quedan] ?? Infinity);
}

export const iaFarkleBasica: Agente<VistaFarkle, AccionFarkle> = {
  id: 'farkle-basica',
  decidir(vista, acciones, azar) {
    if (vista.dados.length === 0) return { accion: acciones[0]!, azar };
    const apartar = apartarFarkle(vista);
    const tipo = plantaseFarkle(vista, apartar) ? 'plantarse' : 'seguir';
    const accion =
      acciones.find(
        (a) =>
          a.tipo === tipo &&
          a.apartar.length === apartar.length &&
          a.apartar.every((x, i) => x === apartar[i]),
      ) ?? acciones[0]!;
    return { accion, azar };
  },
};
