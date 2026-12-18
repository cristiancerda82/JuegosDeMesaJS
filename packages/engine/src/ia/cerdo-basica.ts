import {
  dadosCerdo,
  primeroCerdo,
  ultimaRondaCerdo,
  type AccionCerdo,
  type VistaCerdo,
} from '../juegos/cerdo';
import type { Agente } from './agente';

/**
 * IA básica del Cerdo (design, decisión 5): se planta con 20 en el turno (15 con dos dados) o al
 * llegar a la meta, y en la última ronda sigue hasta pasar al que va primero.
 */

/** Los puntos del turno con los que se planta la básica. */
export const umbralCerdo = (vista: VistaCerdo) => (dadosCerdo(vista.config) === 2 ? 15 : 20);

/**
 * ¿Se planta en la última ronda? Solo cuando pasa al que va primero, porque con un empate gana
 * quien llegó antes. `null` si no se juega la última ronda.
 */
export function plantaseUltimaRondaCerdo(vista: VistaCerdo): boolean | null {
  if (!ultimaRondaCerdo(vista)) return null;
  const asiento = vista.turno!;
  const lider = vista.marcador[primeroCerdo(vista)]!;
  return vista.marcador[asiento]! + vista.puntosTurno > lider;
}

/** ¿Llega a la meta con los puntos del turno? */
export const llegaCerdo = (vista: VistaCerdo) =>
  vista.marcador[vista.turno!]! + vista.puntosTurno >= vista.config.meta;

/** El agente que tira o se planta según `plantarse`, que solo se mira tras la primera tirada. */
export function agenteCerdo(
  id: string,
  plantarse: (vista: VistaCerdo) => boolean,
): Agente<VistaCerdo, AccionCerdo> {
  return {
    id,
    decidir(vista, acciones, azar) {
      const planta = acciones.find((a) => a.tipo === 'plantarse');
      const accion = planta && plantarse(vista) ? planta : acciones[0]!;
      return { accion, azar };
    },
  };
}

export const iaCerdoBasica = agenteCerdo(
  'cerdo-basica',
  (vista) =>
    plantaseUltimaRondaCerdo(vista) ??
    (llegaCerdo(vista) || vista.puntosTurno >= umbralCerdo(vista)),
);
