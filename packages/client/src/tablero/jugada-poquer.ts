import { valorJugadaPoquer } from '@juegos/engine';
import { T } from '../textos';

/** La figura de un dado de póquer: 9, 10, J, Q, K o A. */
export const figuraPoquer = (valor: number) => T.poquerDados.figuras[valor - 1] ?? '';

/** Unos dados de póquer escritos con sus figuras: «K K K A 9». */
export const textoDadosPoquer = (dados: readonly number[]) => dados.map(figuraPoquer).join(' ');

/** La jugada de unos dados con sus figuras: «Trío de K», «Full de A y 9»… */
export function textoJugadaPoquer(dados: readonly number[], comodin: boolean): string {
  const { jugada, clave } = valorJugadaPoquer(dados, comodin);
  return T.poquerDados.jugada(jugada, figuraPoquer(clave[1] ?? 0), figuraPoquer(clave[2] ?? 0));
}
