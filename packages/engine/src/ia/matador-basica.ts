import { Generador } from '../baraja/azar';
import { numerosFicha, puntosFicha } from '../juegos/domino';
import {
  esMatadora,
  fichasMatador,
  ponerMatador,
  type AccionMatador,
  type PonerMatador,
  type VistaMatador,
} from '../juegos/matador';
import type { Agente } from './agente';

/** Pesos de cada jugada (design de juego-matador, decisión 8). */
const MATADORA = 12;
const BLANCO = 4;
const BLANCO_SIN_MATADORAS = 8;
const AHOGA = 8;
const CONTROL = 2;

/**
 * Lo que vale para la IA básica poner esa ficha así: soltar las pesadas, guardar las matadoras,
 * dejar un blanco o un número que el siguiente no tiene, y quedarse con fichas que sigan.
 */
export function valorPuestaMatador(vista: VistaMatador, accion: PonerMatador): number {
  const fichas = fichasMatador(vista.config);
  const objetivo = fichas + 1;
  const yo = vista.asiento ?? 0;
  const siguiente = (yo + 1) % vista.config.jugadores;
  const resto = (vista.miMano ?? []).filter((f) => f !== accion.ficha);
  const linea = ponerMatador(vista.linea, accion, fichas);
  const nuevo = accion.lado === 'izq' ? linea[0]!.izq : linea.at(-1)!.der;
  let valor = puntosFicha(accion.ficha);
  if (esMatadora(accion.ficha, fichas)) valor -= MATADORA;
  // Un blanco solo se cubre con una matadora.
  if (nuevo === 0) valor += vista.sinMatadoras[siguiente] ? BLANCO_SIN_MATADORAS : BLANCO;
  else if (vista.noTiene[siguiente]?.includes(objetivo - nuevo)) valor += AHOGA;
  // Las fichas propias (no matadoras) que podrían seguir en el extremo nuevo.
  valor +=
    CONTROL *
    resto.filter((f) => !esMatadora(f, fichas) && numerosFicha(f).includes(objetivo - nuevo))
      .length;
  return valor;
}

/**
 * IA básica del Matador (spec ia-jugadores): pone la jugada que más vale según
 * `valorPuestaMatador`, desempatando con su azar. Solo roba si no puede poner, y si tampoco
 * puede robar, pasa.
 */
export const iaMatadorBasica: Agente<VistaMatador, AccionMatador> = {
  id: 'matador-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    const puestas = acciones.filter((a): a is PonerMatador => a.tipo === 'poner');
    if (puestas.length === 0) return { accion: acciones[0]!, azar };
    const valores = puestas.map((a) => valorPuestaMatador(vista, a));
    const max = Math.max(...valores);
    const mejores = puestas.filter((_, i) => valores[i] === max);
    const g = new Generador(azar);
    return { accion: mejores[g.enteroHasta(mejores.length)]!, azar: g.estado() };
  },
};
