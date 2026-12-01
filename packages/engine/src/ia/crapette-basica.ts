import type { AccionCrapette, VistaCrapette } from '../juegos/crapette';
import type { Agente } from './agente';

/**
 * IA básica del Crapette (spec ia-jugadores): sube a las bases, juega la crapette, carga al
 * rival, libera casillas y solo después vuelve cartas del mazo. Es determinista y solo usa su
 * vista.
 */
export const iaCrapetteBasica: Agente<VistaCrapette, AccionCrapette> = {
  id: 'crapette-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    return { accion: ordenCrapette(vista, acciones)[0]!, azar };
  },
};

type Mover = Extract<AccionCrapette, { tipo: 'mover' }>;
const esCarga = (m: Mover) => m.hacia.tipo === 'crapetteRival' || m.hacia.tipo === 'pozoRival';

/**
 * Lo que vale cada acción para la IA básica (menos es mejor); las que no le interesan (pasar
 * cartas de una casilla a otra sin vaciar ninguna) van al final.
 */
function prioridad(vista: VistaCrapette, a: AccionCrapette): number {
  if (a.tipo === 'volver') return 80;
  if (a.tipo === 'alPozo') return 90;
  if (a.tipo === 'pasar') return 95;
  const vacia = (i: number) => vista.casillas[i]!.length === 0;
  const { desde, hacia } = a;
  if (hacia.tipo === 'base') return desde.tipo === 'crapette' ? 0 : 1;
  if (desde.tipo === 'crapette') {
    if (esCarga(a)) return 10;
    return hacia.tipo === 'casilla' && !vacia(hacia.i) ? 11 : 12;
  }
  if (desde.tipo === 'vuelta') {
    if (esCarga(a)) return 20;
    if (hacia.tipo === 'casilla' && !vacia(hacia.i)) return 21;
    return 60;
  }
  // Desde una casilla.
  if (esCarga(a)) return 30;
  if (hacia.tipo === 'casilla' && vista.casillas[desde.i]!.length === 1 && !vacia(hacia.i)) {
    // Vaciarla solo sirve si la crapette o la vuelta pueden ocupar el hueco.
    const propia = vista.crapettes[vista.asiento!]!.cartas > 0;
    return propia || vista.vuelta !== null ? 40 : 100;
  }
  return 100;
}

/** Las acciones de la mejor a la peor para la IA básica; en un empate, el orden del motor. */
export function ordenCrapette(
  vista: VistaCrapette,
  acciones: readonly AccionCrapette[],
): AccionCrapette[] {
  return acciones
    .map((a, i) => ({ a, i, p: prioridad(vista, a) }))
    .sort((x, y) => x.p - y.p || x.i - y.i)
    .map((x) => x.a);
}
