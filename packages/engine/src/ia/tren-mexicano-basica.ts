import { Generador } from '../baraja/azar';
import { esDoble, numerosFicha, puntosFicha } from '../juegos/domino';
import {
  extremoTren,
  trenDe,
  type AccionTrenMexicano,
  type PonerTren,
  type VistaTrenMexicano,
} from '../juegos/tren-mexicano';
import type { Agente } from './agente';

/** Pesos de cada jugada (design de juego-tren-mexicano, decisión 5). */
const DOBLE_CUBIERTO = 10;
const DOBLE_SIN_CUBRIR = -10;
const CERRAR_PROPIO = 12;
const FUERA = 3;
const SIGUE = 2;

/**
 * Lo que vale para la IA básica poner esa ficha ahí: soltar las pesadas, poner los dobles que
 * puede cubrir, cerrar su tren si está abierto y, si no, jugar fuera de él guardándose sus fichas.
 */
export function valorPuestaTren(vista: VistaTrenMexicano, accion: PonerTren): number {
  const yo = vista.asiento ?? 0;
  const resto = (vista.miMano ?? []).filter((f) => f !== accion.ficha);
  const x = extremoTren(trenDe(vista, accion.tren), vista.estacion);
  const [a, b] = numerosFicha(accion.ficha);
  const nuevo = a === x ? b : a;
  let valor = puntosFicha(accion.ficha);
  if (esDoble(accion.ficha) && resto.length > 0)
    valor += resto.some((f) => numerosFicha(f).includes(nuevo)) ? DOBLE_CUBIERTO : DOBLE_SIN_CUBRIR;
  const propioAbierto = vista.trenes[yo]!.abierto;
  if (accion.tren === yo) {
    if (propioAbierto) valor += CERRAR_PROPIO;
    // Las fichas propias que seguirían el tren desde el extremo nuevo.
    valor += SIGUE * resto.filter((f) => numerosFicha(f).includes(nuevo)).length;
  } else if (!propioAbierto) valor += FUERA;
  return valor;
}

/**
 * IA básica del Tren mexicano (spec ia-jugadores): pone la jugada que más vale según
 * `valorPuestaTren`, desempatando con su azar; si no puede poner, roba o pasa.
 */
export const iaTrenMexicanoBasica: Agente<VistaTrenMexicano, AccionTrenMexicano> = {
  id: 'tren-mexicano-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    const puestas = acciones.filter((a): a is PonerTren => a.tipo === 'poner');
    if (puestas.length === 0) return { accion: acciones[0]!, azar };
    const valores = puestas.map((a) => valorPuestaTren(vista, a));
    const max = Math.max(...valores);
    const mejores = puestas.filter((_, i) => valores[i] === max);
    const g = new Generador(azar);
    return { accion: mejores[g.enteroHasta(mejores.length)]!, azar: g.estado() };
  },
};
