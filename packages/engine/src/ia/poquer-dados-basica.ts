import {
  AS_POQUER,
  comodinPoquer,
  compararJugadasPoquer,
  JUGADAS_POQUER,
  mejoresPoquer,
  valorJugadaPoquer,
  type AccionPoquerDados,
  type VistaPoquerDados,
} from '../juegos/poquer-dados';
import type { Agente } from './agente';

/** Los dados de la mejor jugada de la vuelta en curso, o `null` si aún no ha jugado nadie. */
export function mejorDeLaMesa(vista: VistaPoquerDados): readonly number[] | null {
  const mejores = mejoresPoquer(vista.jugadas, comodinPoquer(vista.config));
  return mejores.length > 0 ? vista.jugadas[mejores[0]!]! : null;
}

/** ¿Ganan ya estos dados a la mejor jugada de la mesa? Sin nadie delante, no. */
export function ganaALaMesa(vista: VistaPoquerDados): boolean {
  const mejor = mejorDeLaMesa(vista);
  return (
    mejor !== null && compararJugadasPoquer(vista.dados, mejor, comodinPoquer(vista.config)) > 0
  );
}

/** ¿Abre la vuelta quien juega? (En un desempate no se decide nada: hay una tirada.) */
export const abreLaVuelta = (vista: VistaPoquerDados) => !vista.desempate && vista.posicion === 0;

/** Los cuatro dados distintos de una escalera, si los hay. */
function cuatroDeEscalera(dados: readonly number[]): number[] | null {
  for (const tramo of [
    [2, 3, 4, 5, 6],
    [1, 2, 3, 4, 5],
  ]) {
    const usados = new Set<number>();
    const indices = dados.flatMap((d, i) =>
      tramo.includes(d) && !usados.has(d) && usados.add(d) ? [i] : [],
    );
    if (indices.length >= 4) return indices.slice(0, 4);
  }
  return null;
}

/**
 * Los dados que guarda la básica (spec ia-jugadores): los de su jugada (el grupo más grande y, con
 * doble pareja o full, los dos grupos), o cuatro de una escalera, o el dado más alto. Con
 * comodín, los ases siempre.
 */
export function guardarPoquer(dados: readonly number[], comodin: boolean): number[] {
  const comodines = comodin ? dados.flatMap((d, i) => (d === AS_POQUER ? [i] : [])) : [];
  const resto = comodin ? dados.filter((d) => d !== AS_POQUER) : dados;
  const cuenta = [0, 0, 0, 0, 0, 0, 0];
  for (const d of resto) cuenta[d]!++;
  const grupos = cuenta
    .flatMap((n, v) => (n >= 2 ? [{ n, v }] : []))
    .sort((a, b) => b.n - a.n || b.v - a.v);
  let valores: number[];
  if (grupos.length > 0) {
    valores = grupos.slice(0, 2).map((g) => g.v);
  } else {
    const escalera = comodines.length === 0 ? cuatroDeEscalera(dados) : null;
    if (escalera) return escalera;
    // Con comodines, el más alto de los demás les da su figura; sin ellos, el más alto.
    valores = resto.length > 0 ? [Math.max(...resto)] : [];
  }
  const indices = dados.flatMap((d, i) =>
    !comodines.includes(i) && valores.includes(d) ? [i] : [],
  );
  return [...comodines, ...indices].sort((a, b) => a - b);
}

/** Desde el full se planta quien abre. */
const FUERTE = JUGADAS_POQUER.indexOf('full');

/**
 * IA básica del Póquer de dados (spec ia-jugadores): si no abre, se planta en cuanto gana a la
 * mesa y si no, sigue tirando; si abre, se planta con full o algo mejor. Al tirar, guarda los
 * dados de su jugada. Es determinista y solo usa su vista.
 */
export const iaPoquerDadosBasica: Agente<VistaPoquerDados, AccionPoquerDados> = {
  id: 'poquer-dados-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    if (vista.tiradas === 0) return { accion: acciones[0]!, azar };
    const comodin = comodinPoquer(vista.config);
    const plantarse: AccionPoquerDados = { tipo: 'plantarse' };
    const fuerte = valorJugadaPoquer(vista.dados, comodin).clave[0]! >= FUERTE;
    if (abreLaVuelta(vista) ? fuerte : ganaALaMesa(vista)) return { accion: plantarse, azar };
    const guardar = guardarPoquer(vista.dados, comodin);
    if (guardar.length === 5) return { accion: plantarse, azar };
    return { accion: { tipo: 'tirar', guardar }, azar };
  },
};
