import { Generador } from '../baraja/azar';
import { esDoble, numerosFicha, puntosFicha } from '../juegos/domino';
import {
  extremoBrazo,
  numeroCentro,
  type AccionGarrafina,
  type PonerGarrafina,
  type VistaGarrafina,
} from '../juegos/garrafina';
import type { Agente } from './agente';

/** Pesos de cada jugada (design de juego-garrafina, decisión 6). */
const DOBLE = 4;
const SIGUE = 3;
const VECINO = 2;

/**
 * Lo que vale para la IA básica poner esa ficha ahí: soltar las pesadas y los dobles, dejar en su
 * brazo un extremo que pueda seguir y, en el brazo del vecino, guardarse las fichas del suyo.
 */
export function valorPuestaGarrafina(vista: VistaGarrafina, accion: PonerGarrafina): number {
  const yo = vista.asiento ?? 0;
  const resto = (vista.miMano ?? []).filter((f) => f !== accion.ficha);
  let valor = puntosFicha(accion.ficha) + (esDoble(accion.ficha) ? DOBLE : 0);
  if (accion.brazo === yo) {
    const x = extremoBrazo(vista.brazos[yo]!, vista.centro);
    const [a, b] = numerosFicha(accion.ficha);
    const nuevo = a === x ? b : a;
    valor += SIGUE * resto.filter((f) => numerosFicha(f).includes(nuevo)).length;
  } else valor += VECINO;
  return valor;
}

/** ¿Le conviene cambiar? Solo si su brazo está vacío y no tiene con qué empezarlo. */
export function quiereCambiarGarrafina(vista: VistaGarrafina): boolean {
  const yo = vista.asiento ?? 0;
  if (vista.brazos[yo]!.fichas.length > 0) return false;
  const centro = numeroCentro(vista.centro);
  return !(vista.miMano ?? []).some((f) => numerosFicha(f).includes(centro));
}

/**
 * IA básica de la Garrafina (spec ia-jugadores): sale con el doble más alto, cambia la mano si no
 * puede empezar su brazo y pone la jugada que más vale según `valorPuestaGarrafina`, desempatando
 * con su azar; nunca pasa si puede poner.
 */
export const iaGarrafinaBasica: Agente<VistaGarrafina, AccionGarrafina> = {
  id: 'garrafina-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    const salidas = acciones.filter((a) => a.tipo === 'salir');
    if (salidas.length > 0) {
      const mejor = salidas.reduce((m, a) => (puntosFicha(a.ficha) > puntosFicha(m.ficha) ? a : m));
      return { accion: mejor, azar };
    }
    const cambiar = acciones.find((a) => a.tipo === 'cambiar');
    if (cambiar && quiereCambiarGarrafina(vista)) return { accion: cambiar, azar };
    const quedarse = acciones.find((a) => a.tipo === 'quedarse');
    if (quedarse) return { accion: quedarse, azar };
    const puestas = acciones.filter((a): a is PonerGarrafina => a.tipo === 'poner');
    if (puestas.length === 0) return { accion: acciones.find((a) => a.tipo === 'pasar')!, azar };
    const valores = puestas.map((a) => valorPuestaGarrafina(vista, a));
    const max = Math.max(...valores);
    const mejores = puestas.filter((_, i) => valores[i] === max);
    const g = new Generador(azar);
    return { accion: mejores[g.enteroHasta(mejores.length)]!, azar: g.estado() };
  },
};
