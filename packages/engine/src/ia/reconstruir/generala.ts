import type { EstadoAzar } from '../../baraja/azar';
import {
  generala,
  totalGenerala,
  type AccionGenerala,
  type CategoriaGenerala,
  type ConfigGenerala,
  type EstadoGenerala,
  type VistaGenerala,
} from '../../juegos/generala';
import type { Asiento } from '../../motor/contrato';
import { guardarGenerala, valorMedioGenerala } from '../generala-basica';
import type { Simulable } from '../niveles';
import { bonoPartida } from './comun';

/**
 * En la Generala no hay nada oculto: reconstruir es darle a la vista un azar nuevo, del que
 * saldrán los dados que faltan por tirar (design de juego-generala, decisión 4).
 */
export function reconstruirGenerala(vista: VistaGenerala, azar: EstadoAzar): EstadoGenerala {
  const { asiento: _asiento, turno, ...resto } = vista;
  return { ...resto, azar, turno: turno ?? 0 };
}

const igual = (a: readonly number[], b: readonly number[]) =>
  a.length === b.length && a.every((x, i) => x === b[i]);

/** Las formas de guardar dados que merece la pena probar. */
function guardadosRazonables(vista: VistaGenerala): number[][] {
  const hoja = vista.hojas[vista.turno ?? 0]!;
  const opciones: number[][] = [[], guardarGenerala(vista.dados, hoja)];
  for (let v = 1; v <= 6; v++) {
    const indices = vista.dados.flatMap((d, i) => (d === v ? [i] : []));
    if (indices.length > 0 && indices.length < 5) opciones.push(indices);
  }
  for (const tramo of [
    [1, 2, 3, 4, 5],
    [2, 3, 4, 5, 6],
  ]) {
    const usados = new Set<number>();
    const indices = vista.dados.flatMap((d, i) =>
      tramo.includes(d) && !usados.has(d) && usados.add(d) ? [i] : [],
    );
    if (indices.length >= 3 && indices.length < 5) opciones.push(indices);
  }
  return opciones.filter((o, i) => opciones.findIndex((x) => igual(x, o)) === i);
}

export const SIMULABLE_GENERALA: Simulable<
  ConfigGenerala,
  EstadoGenerala,
  AccionGenerala,
  VistaGenerala
> = {
  juego: generala,
  reconstruir: reconstruirGenerala,
  // El turno termina al apuntar: le toca a otro (o la partida terminó).
  manoTerminada: (inicio, e) => e.turno !== inicio.turno || e.tiradas < inicio.tiradas,
  valorar(inicio, final, asiento: Asiento) {
    const antes = inicio.hojas[asiento]!;
    const despues = final.hojas[asiento]!;
    const gastada = (Object.keys(despues) as CategoriaGenerala[]).find(
      (c) => antes[c] === null && despues[c] !== null,
    );
    const ganado = totalGenerala(despues) - totalGenerala(antes);
    return (
      ganado -
      (gastada ? valorMedioGenerala(inicio.config, gastada) : 0) +
      bonoPartida(generala.resultado(final), asiento)
    );
  },
  candidatas(vista, acciones) {
    const guardados = guardadosRazonables(vista);
    return acciones.filter(
      (a) => a.tipo === 'anotar' || guardados.some((g) => igual(g, a.guardar)),
    );
  },
  reconstrucciones: 12,
  presupuesto: 200,
};
