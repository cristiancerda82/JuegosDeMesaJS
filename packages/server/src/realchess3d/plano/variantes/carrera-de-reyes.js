/**
 * Carrera de Reyes: un tablero de 8×8 sin peones donde los dos ejércitos
 * —un rey, una dama, dos torres, dos alfiles, dos caballos por bando—
 * arrancan repartidos por columnas en las filas 0 y 1, en vez de en dos
 * filas propias como en Ajedrez Clásico. Gana el primer bando cuyo rey
 * llega a la fila más lejana (fila `alto - 1`), y está prohibido dar jaque
 * al rey rival, además de la regla de siempre —no dejar al propio rey en
 * jaque—.
 *
 * A diferencia de la mayoría de las variantes de familia A, acá
 * `jugadasLegalesDe` y `sePuede` no se reexportan tal cual de
 * `ajedrez-estandar.js`: la prohibición de dar jaque al rival es una regla
 * de legalidad propia, así que este archivo arma su propio filtro sobre el
 * movimiento crudo de cada pieza (`jugadasDe`, de `partida.js`). El
 * movimiento de cada tipo de pieza (`PIEZAS`), `jugar`, `piezaEn`, `enJaque`
 * y la coronación sí se reutilizan sin cambios: sin peón, `jugar` nunca
 * corona ni captura al paso, y el enroque queda desactivado por la
 * geometría de la posición —el rey de cada bando está en la columna más
 * externa, y su propia torre nunca está en la otra columna externa que
 * `destinosDeEnroque` buscaría—, así que ni siquiera hace falta llamarlo.
 *
 * Con las dos restricciones de jaque combinadas, ningún bando puede
 * terminar su jugada dejando en jaque a ningún rey —ni el propio, ni el
 * rival—, así que nadie arranca nunca su turno en jaque: quedarse sin
 * jugadas legales es siempre como el ahogado de Ajedrez Clásico, nunca como
 * un jaque mate. Por eso la condición de victoria propia declara tablas en
 * ese caso, en vez de una derrota.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { mismaCasilla } from '../tablero.js';
import { jugadasDe, siguienteBando } from '../partida.js';
import {
  PIEZAS, coronarPieza as coronar, crearPartidaEstandar, enJaque, enJaqueConPiezas, jugar, piezaEn, piezasTrasJugada,
} from './ajedrez-estandar.js';

export {
  coronar, enJaque, jugar, piezaEn,
};

/** Coronaciones de siempre: nunca se usan —sin peón, ningún peón corona—, pero se exportan por consistencia con las demás variantes. */
export { CORONACIONES } from './ajedrez-estandar.js';

/**
 * Las jugadas legales de `pieza`: sus candidatas crudas, sin las que
 * dejarían al propio rey en jaque ni las que dejarían al rey rival en
 * jaque —las dos están prohibidas en esta variante—.
 */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada) return [];
  const rival = siguienteBando(partida.variante, pieza.bando);
  return jugadasDe(partida, pieza).filter((destino) => {
    const piezasTrasLaJugada = piezasTrasJugada(partida, pieza, destino);
    if (enJaqueConPiezas(piezasTrasLaJugada, pieza.bando, partida.variante)) return false;
    if (enJaqueConPiezas(piezasTrasLaJugada, rival, partida.variante)) return false;
    return true;
  });
}

/** Si `destino` es una de las jugadas legales de `pieza`. */
export function sePuede(partida, pieza, destino) {
  return jugadasLegalesDe(partida, pieza).some((c) => mismaCasilla(c, destino));
}

/** Si `bando` todavía tiene alguna jugada legal, con cualquiera de sus piezas. */
function tieneJugadas(partida, bando) {
  return partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
}

/**
 * Gana el primer bando cuyo rey está en la fila meta, con la regla del Racing
 * Kings para compensar que Blancas mueve primero: si llega Blancas y el rey de
 * Negras también puede llegar en la jugada siguiente, Negras la juega, y si
 * llega, son tablas. Si no hay ningún rey ahí todavía y al bando en turno no le
 * queda ninguna jugada legal, es tablas —nunca jaque mate: ver la cabecera de
 * este archivo—.
 */
function condicionDeVictoria(partida) {
  const filaMeta = partida.variante.alto - 1;
  const [primero, segundo] = partida.variante.bandos;
  const reyDe = (bando) => partida.piezas.find((p) => p.bando === bando && p.tipo === 'REY');
  const llego = (bando) => reyDe(bando)?.fila === filaMeta;
  if (llego(primero) && llego(segundo)) return { acabada: true, ganador: null };
  if (llego(segundo)) return { acabada: true, ganador: segundo };
  if (llego(primero)) {
    const rey = reyDe(segundo);
    const puedeAlcanzarlo = partida.turno === segundo && rey !== undefined
      && jugadasLegalesDe(partida, rey).some((destino) => destino.fila === filaMeta);
    if (puedeAlcanzarlo) return { acabada: false, ganador: null };
    return { acabada: true, ganador: primero };
  }
  if (tieneJugadas(partida, partida.turno)) return { acabada: false, ganador: null };
  return { acabada: true, ganador: null };
}

function pieza(tipo, bando, columna, fila) {
  return {
    tipo, bando, columna, fila, seMovio: false,
  };
}

/**
 * El ejército de un bando, en su mitad de columnas: dama y rey en las
 * columnas más externas, torre y alfil hacia el centro, los dos caballos
 * más cerca del medio del tablero.
 */
function piezasDe(bando, columnas) {
  const [cExterior, cTorre, cAlfil, cCaballo] = columnas;
  return [
    pieza('DAMA', bando, cExterior, 0),
    pieza('REY', bando, cExterior, 1),
    pieza('TORRE', bando, cTorre, 0),
    pieza('TORRE', bando, cTorre, 1),
    pieza('ALFIL', bando, cAlfil, 0),
    pieza('ALFIL', bando, cAlfil, 1),
    pieza('CABALLO', bando, cCaballo, 0),
    pieza('CABALLO', bando, cCaballo, 1),
  ];
}

const POSICION_INICIAL_CARRERA = Object.freeze([
  ...piezasDe('NEGRO', [0, 1, 2, 3]),
  ...piezasDe('BLANCO', [7, 6, 5, 4]),
]);

export const VARIANTE_CARRERA_DE_REYES = Object.freeze({
  id: 'CARRERA_DE_REYES',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_CARRERA,
  condicionDeVictoria,
});

/** Arma Carrera de Reyes en su posición inicial, dividida por columnas. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_CARRERA_DE_REYES);
}
