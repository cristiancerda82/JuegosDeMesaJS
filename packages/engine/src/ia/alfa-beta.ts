import type { Generador } from '../baraja/azar';

/**
 * Lo que un juego de tablero con toda la información a la vista da a la búsqueda (design de
 * base-tablero, decisión 4). Los valores son siempre para el jugador al que le toca en ese
 * estado (negamax): positivo, mejor para él.
 */
export interface Busqueda<E, A> {
  /** Jugadas posibles; en buen orden (la mejor primero) se poda mucho más. */
  jugadas(estado: E): readonly A[];
  aplicar(estado: E, jugada: A): E;
  /**
   * `null` si la posición sigue abierta; si no, su valor exacto: `GANADA`, `-GANADA` o 0 en
   * tablas. La búsqueda ajusta las victorias por profundidad.
   */
  terminal(estado: E): number | null;
  /** Heurística entera de una posición abierta, muy por debajo de `GANADA` en valor absoluto. */
  valorar(estado: E): number;
  /**
   * ¿Sigue jugando el mismo jugador tras esta jugada? Por defecto, no: el turno pasa al rival.
   * Sirve para juegos con jugadas encadenadas.
   */
  repite?(antes: E, despues: E): boolean;
}

export interface OpcionesBusqueda {
  /** Profundidad máxima en jugadas. */
  readonly profundidad: number;
  /**
   * Nodos como máximo en toda la decisión. Al llegar, se usa la última profundidad terminada.
   * Es un tope de trabajo, no de tiempo, para que la decisión sea reproducible.
   */
  readonly maxNodos: number;
  /** Desempata entre las jugadas igual de buenas. */
  readonly desempate: Generador;
}

/** Valor de una posición ganada (antes de restar la profundidad a la que se llega). */
export const GANADA = 1_000_000;

class SinNodos extends Error {}

/**
 * La mejor jugada desde `estado` para el jugador al que le toca: negamax con poda alfa-beta y
 * profundización iterativa (1, 2, 3… hasta `profundidad` o hasta agotar `maxNodos`). Prefiere
 * ganar cuanto antes y perder cuanto más tarde. Lanza un error si no hay jugadas.
 */
export function mejorJugada<E, A>(b: Busqueda<E, A>, estado: E, opciones: OpcionesBusqueda): A {
  const raiz = b.jugadas(estado);
  if (raiz.length === 0) throw new Error('No hay jugadas que buscar');
  if (raiz.length === 1) return raiz[0]!;

  let nodos = 0;
  const repite = b.repite ?? (() => false);

  function negamax(e: E, prof: number, ply: number, alfa: number, beta: number): number {
    if (++nodos > opciones.maxNodos) throw new SinNodos();
    const fin = b.terminal(e);
    if (fin !== null) return fin > 0 ? fin - ply : fin < 0 ? fin + ply : 0;
    if (prof === 0) return b.valorar(e);
    let mejor = -Infinity;
    for (const j of b.jugadas(e)) {
      const hijo = b.aplicar(e, j);
      const v = repite(e, hijo)
        ? negamax(hijo, prof - 1, ply + 1, alfa, beta)
        : -negamax(hijo, prof - 1, ply + 1, -beta, -alfa);
      if (v > mejor) mejor = v;
      if (v > alfa) alfa = v;
      if (alfa >= beta) break;
    }
    return mejor;
  }

  /**
   * Valores de cada jugada de la raíz a esa profundidad. Los valores son enteros: con la
   * ventana abierta desde «la mejor hasta ahora menos uno», las que empatan con la mejor salen
   * exactas (para desempatar) y las peores salen por debajo, que es lo único que importa.
   */
  function valoresRaiz(prof: number): number[] {
    let mejor = -Infinity;
    return raiz.map((j) => {
      const hijo = b.aplicar(estado, j);
      const alfa = mejor - 1;
      const v = repite(estado, hijo)
        ? negamax(hijo, prof - 1, 1, alfa, Infinity)
        : -negamax(hijo, prof - 1, 1, -Infinity, -alfa);
      if (v > mejor) mejor = v;
      return v;
    });
  }

  let valores: number[] | null = null;
  for (let prof = 1; prof <= opciones.profundidad; prof++) {
    try {
      valores = valoresRaiz(prof);
    } catch (e) {
      if (e instanceof SinNodos) break;
      throw e;
    }
    // Ya se sabe que gana o que pierde haga lo que haga: buscar más no cambia nada.
    const max = Math.max(...valores);
    if (max > GANADA / 2 || valores.every((v) => v < -GANADA / 2)) break;
  }
  if (valores === null) return raiz[opciones.desempate.enteroHasta(raiz.length)]!;
  const max = Math.max(...valores);
  const mejores = raiz.filter((_, i) => valores[i] === max);
  return mejores[opciones.desempate.enteroHasta(mejores.length)]!;
}
