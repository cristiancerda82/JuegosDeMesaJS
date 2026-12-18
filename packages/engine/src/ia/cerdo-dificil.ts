import { dadosCerdo, type VistaCerdo } from '../juegos/cerdo';
import { agenteCerdo, llegaCerdo, plantaseUltimaRondaCerdo } from './cerdo-basica';

/**
 * IA difícil del Cerdo (design, decisión 6): «mantener el ritmo y cerrar la carrera» (Neller y
 * Presser), adaptada a la meta, a varios rivales y a la última ronda. Sin simulación: con 300
 * partidas simuladas por decisión, el ruido pesaba más que la diferencia entre tirar y plantarse.
 */

/** Los puntos del turno con los que se planta cuando va igualada con el mejor rival. */
export const UMBRAL_DIFICIL_CERDO = 25;
/** Lo que sube el umbral por cada punto que va por detrás del mejor rival (y baja si va delante). */
export const RITMO_CERDO = 1 / 8;
/** La parte de la meta desde la que un rival está cerca: entonces no se planta hasta llegar. */
export const CIERRE_CERDO = 0.8;

/** Los puntos del turno con los que se planta la difícil cuando nadie está cerca de la meta. */
export function umbralDificilCerdo(vista: VistaCerdo): number {
  const asiento = vista.turno!;
  const mejorRival = Math.max(...vista.marcador.filter((_, a) => a !== asiento));
  const umbral = UMBRAL_DIFICIL_CERDO + (mejorRival - vista.marcador[asiento]!) * RITMO_CERDO;
  // Con dos dados, el riesgo de los unos es mayor: se planta antes.
  return umbral * (dadosCerdo(vista.config) === 2 ? 0.75 : 1);
}

export function plantaseDificilCerdo(vista: VistaCerdo): boolean {
  const ultima = plantaseUltimaRondaCerdo(vista);
  if (ultima !== null) return ultima;
  if (llegaCerdo(vista)) return true;
  const asiento = vista.turno!;
  const cerca = vista.marcador.some(
    (m, a) => a !== asiento && m >= CIERRE_CERDO * vista.config.meta,
  );
  if (cerca) return false;
  return vista.puntosTurno >= umbralDificilCerdo(vista);
}

export const iaCerdoDificil = agenteCerdo('cerdo-dificil', plantaseDificilCerdo);
