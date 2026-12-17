import type { EstadoAzar } from '../../baraja/azar';
import {
  farkle,
  puntosFarkle,
  terminadaFarkle,
  type AccionFarkle,
  type ConfigFarkle,
  type EstadoFarkle,
  type VistaFarkle,
} from '../../juegos/farkle';
import type { Asiento } from '../../motor/contrato';
import { apartarFarkle, plantaseFarkle } from '../farkle-basica';
import type { Simulable } from '../niveles';

/**
 * En el Farkle no hay nada oculto: reconstruir es darle a la vista un azar nuevo, del que saldrán
 * los dados que faltan por tirar (design de juego-farkle, decisión 6).
 */
export function reconstruirFarkle(vista: VistaFarkle, azar: EstadoAzar): EstadoFarkle {
  const { asiento: _asiento, turno, ...resto } = vista;
  return { ...resto, turno: turno ?? 0, azar };
}

/** Los valores apartados por una acción, ordenados, para comparar formas de apartar. */
const clave = (vista: VistaFarkle, apartar: readonly number[]) =>
  apartar
    .map((i) => vista.dados[i]!)
    .sort((a, b) => a - b)
    .join();

/**
 * Las formas de apartar que merece la pena probar: la de la básica (todo lo que puntúa), el mejor
 * dado suelto (un 1 o, si no, un 5) y cada trío o escalera.
 */
function apartadosRazonables(vista: VistaFarkle): Set<string> {
  const { dados } = vista;
  const opciones = new Set<string>([clave(vista, apartarFarkle(vista))]);
  const uno = dados.indexOf(1);
  const cinco = dados.indexOf(5);
  if (uno >= 0) opciones.add('1');
  else if (cinco >= 0) opciones.add('5');
  for (let v = 1; v <= 6; v++) {
    if (dados.filter((d) => d === v).length >= 3) opciones.add([v, v, v].join());
  }
  if (dados.length === 6 && puntosFarkle(dados) === 1000 && new Set(dados).size === 6) {
    opciones.add('1,2,3,4,5,6');
  }
  return opciones;
}

export const SIMULABLE_FARKLE: Simulable<ConfigFarkle, EstadoFarkle, AccionFarkle, VistaFarkle> = {
  juego: farkle,
  reconstruir: reconstruirFarkle,
  // La simulación llega hasta el final del turno.
  manoTerminada: (inicio, e) => e.turno !== inicio.turno || terminadaFarkle(e),
  // Solo cuentan los puntos: premiar la meta haría que la difícil arriesgara el turno entero
  // por llegar a ella de golpe. Si plantarse la alcanza, ya lo decide la base.
  valorar: (inicio, final, asiento: Asiento) =>
    final.marcador[asiento]! - inicio.marcador[asiento]!,
  // La primera tirada no decide nada, y si plantarse gana la partida, no hay más que pensar.
  decideLaBase: (vista) =>
    vista.dados.length === 0 ||
    (plantaseFarkle(vista, apartarFarkle(vista)) &&
      vista.marcador[vista.turno!]! +
        vista.puntosTurno +
        puntosFarkle(apartarFarkle(vista).map((i) => vista.dados[i]!))! >=
        vista.config.meta),
  candidatas(vista, acciones) {
    const razonables = apartadosRazonables(vista);
    return acciones.filter((a) => a.tipo !== 'tirar' && razonables.has(clave(vista, a.apartar)));
  },
  // Simular un turno cuesta poco y los dados varían mucho: hacen falta muchas tiradas.
  reconstrucciones: 150,
  presupuesto: 1500,
};
