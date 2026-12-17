import type { EstadoAzar } from '../../baraja/azar';
import {
  comodinPoquer,
  poquerDados,
  type AccionPoquerDados,
  type ConfigPoquerDados,
  type EstadoPoquerDados,
  type VistaPoquerDados,
} from '../../juegos/poquer-dados';
import type { Asiento } from '../../motor/contrato';
import type { Simulable } from '../niveles';
import { abreLaVuelta, ganaALaMesa, guardarPoquer } from '../poquer-dados-basica';
import { bonoPartida } from './comun';

/**
 * En el Póquer de dados no hay nada oculto: reconstruir es darle a la vista un azar nuevo, del que
 * saldrán los dados que faltan por tirar (design de juego-poquer-dados, decisión 7).
 */
export function reconstruirPoquerDados(
  vista: VistaPoquerDados,
  azar: EstadoAzar,
): EstadoPoquerDados {
  const { asiento: _asiento, turno: _turno, ...resto } = vista;
  return { ...resto, azar };
}

const igual = (a: readonly number[], b: readonly number[]) =>
  a.length === b.length && a.every((x, i) => x === b[i]);

/** Las formas de guardar dados que merece la pena probar. */
function guardadosRazonables(vista: VistaPoquerDados): number[][] {
  const { dados } = vista;
  const opciones: number[][] = [[], guardarPoquer(dados, comodinPoquer(vista.config))];
  for (let v = 1; v <= 6; v++) {
    const indices = dados.flatMap((d, i) => (d === v ? [i] : []));
    if (indices.length > 0 && indices.length < 5) opciones.push(indices);
  }
  for (const tramo of [
    [1, 2, 3, 4, 5],
    [2, 3, 4, 5, 6],
  ]) {
    const usados = new Set<number>();
    const indices = dados.flatMap((d, i) =>
      tramo.includes(d) && !usados.has(d) && usados.add(d) ? [i] : [],
    );
    if (indices.length === 4) opciones.push(indices);
  }
  return opciones.filter((o, i) => opciones.findIndex((x) => igual(x, o)) === i);
}

export const SIMULABLE_POQUER_DADOS: Simulable<
  ConfigPoquerDados,
  EstadoPoquerDados,
  AccionPoquerDados,
  VistaPoquerDados
> = {
  juego: poquerDados,
  reconstruir: reconstruirPoquerDados,
  // La simulación llega hasta el cierre de la ronda, con sus desempates.
  manoTerminada: (inicio, e) => e.resultadosRondas.length > inicio.resultadosRondas.length,
  valorar(inicio, final, asiento: Asiento) {
    const ronda = final.resultadosRondas[inicio.resultadosRondas.length];
    return (
      (ronda?.ganador === asiento ? 1 : 0) + bonoPartida(poquerDados.resultado(final), asiento)
    );
  },
  // Siendo el último y ganando ya a todos, plantarse es ganar seguro.
  decideLaBase: (vista) =>
    !abreLaVuelta(vista) && vista.posicion === vista.orden.length - 1 && ganaALaMesa(vista),
  candidatas(vista, acciones) {
    const guardados = guardadosRazonables(vista);
    return acciones.filter(
      (a) => a.tipo === 'plantarse' || guardados.some((g) => igual(g, a.guardar)),
    );
  },
  reconstrucciones: 16,
  presupuesto: 160,
};
