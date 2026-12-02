import type { Asiento, Fin } from './contrato';

/** Quién gana con el marcador: el que tiene más puntos, o el que tiene menos (Corazones…). */
export type Sentido = 'mas' | 'menos';

/**
 * El resultado de una partida terminada antes con su marcador por bando (spec
 * terminar-partida-antes): gana el bando con el único mejor valor; si dos o más empatan en lo
 * mejor, es empate. `bandoDe` dice el bando de cada asiento (el propio asiento si no hay parejas).
 */
export function finPorMarcador(
  marcador: readonly number[],
  sentido: Sentido,
  asientos: number,
  bandoDe: (asiento: Asiento) => number = (a) => a,
): Fin {
  const valores = sentido === 'mas' ? marcador : marcador.map((v) => -v);
  const mejor = Math.max(...valores);
  const con = valores.flatMap((v, b) => (v === mejor ? [b] : []));
  const todos = Array.from({ length: asientos }, (_, a) => a);
  const puntos = todos.map((a) => marcador[bandoDe(a)] ?? 0);
  if (con.length !== 1) return { ganadores: [], empate: true, puntos, anticipado: true };
  return {
    ganadores: todos.filter((a) => bandoDe(a) === con[0]),
    empate: false,
    puntos,
    anticipado: true,
  };
}

/**
 * `finAnticipado` de un juego a partir de su marcador tras la última mano terminada: `null` si la
 * partida ya terminó (`fin`); sin manos terminadas (`marcador` ausente), empate. El marcador va por
 * asiento o por pareja (0 y 2 contra 1 y 3).
 */
export function anticipado(
  fin: Fin | null,
  marcador: readonly number[] | undefined,
  sentido: Sentido,
  asientos: number,
): Fin | null {
  if (fin !== null) return null;
  const m = marcador ?? new Array<number>(asientos).fill(0);
  return finPorMarcador(m, sentido, asientos, (a) => (m.length === asientos ? a : a % m.length));
}
