/**
 * Ajedrez Masacre: un tablero de 8×8 que arranca completamente lleno —ocho
 * damas, ocho alfiles, ocho caballos y ocho torres por bando, sin rey ni
 * peón—, con una regla propia: si el bando en turno tiene, con cualquiera de
 * sus piezas, alguna jugada que captura, ese turno sólo son legales las
 * jugadas que capturan —con cualquiera de sus piezas—. Si ninguna puede
 * capturar, se juega con las reglas de movimiento de siempre.
 *
 * A diferencia de las demás variantes de familia A, acá `jugadasLegalesDe` y
 * `sePuede` no se reexportan tal cual de `ajedrez-estandar.js`: la captura
 * obligatoria cambia qué jugadas son legales, así que este archivo envuelve
 * el `jugadasLegalesDe` de ese motor con el filtro. El movimiento de cada
 * tipo de pieza (`PIEZAS`), `jugar`, `piezaEn`, `enJaque` y la coronación sí
 * se reutilizan sin cambios: sin rey en ningún bando, `enJaque` ya es un
 * no-op —ver el `design.md` de Ajedrez Republicano—, y sin peón, `jugar`
 * nunca corona ni captura al paso.
 *
 * Condición de victoria propia, sin rey, igual en espíritu a la de Ajedrez
 * Republicano: gana quien captura todas las piezas rivales o deja al rival
 * sin ninguna jugada legal. Nunca hay tablas.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { mismaCasilla } from '../tablero.js';
import { siguienteBando } from '../partida.js';
import {
  PIEZAS, coronarPieza as coronar, crearPartidaEstandar, enJaque, jugadasLegalesDe as jugadasLegalesEstandar, jugar,
  piezaEn,
} from './ajedrez-estandar.js';

export {
  coronar, enJaque, jugar, piezaEn,
};

/** Coronaciones de siempre: nunca se usan —sin peón, ningún peón corona—, pero se exportan por consistencia con las demás variantes. */
export { CORONACIONES } from './ajedrez-estandar.js';

function esCaptura(partida, destino) {
  return piezaEn(partida, destino.columna, destino.fila) !== null;
}

/** Si `bando` tiene, con cualquiera de sus piezas, alguna jugada legal que captura. */
function hayCapturaDisponible(partida, bando) {
  return partida.piezas.some((pieza) => pieza.bando === bando
    && jugadasLegalesEstandar(partida, pieza).some((destino) => esCaptura(partida, destino)));
}

/**
 * Las jugadas legales de `pieza`: las de siempre, salvo que su bando tenga
 * alguna captura disponible en cualquiera de sus piezas —ahí, sólo las que
 * capturan—, aunque esta pieza en particular no sea la que tiene la captura.
 */
export function jugadasLegalesDe(partida, pieza) {
  const candidatas = jugadasLegalesEstandar(partida, pieza);
  if (!hayCapturaDisponible(partida, pieza.bando)) return candidatas;
  return candidatas.filter((destino) => esCaptura(partida, destino));
}

/** Si `destino` es una de las jugadas legales de `pieza`, con la captura obligatoria ya aplicada. */
export function sePuede(partida, pieza, destino) {
  return jugadasLegalesDe(partida, pieza).some((c) => mismaCasilla(c, destino));
}

/** Si `bando` todavía tiene alguna jugada legal, con cualquiera de sus piezas. */
function tieneJugadas(partida, bando) {
  return partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
}

/**
 * Gana quien deja al rival sin ninguna jugada legal —capturando todas sus
 * piezas, o simplemente bloqueándolo—. Nunca hay tablas: quedarse sin
 * jugadas es una derrota, no un empate.
 */
function condicionDeVictoria(partida) {
  const bando = partida.turno;
  const rival = siguienteBando(partida.variante, bando);
  if (tieneJugadas(partida, bando)) return { acabada: false, ganador: null };
  return { acabada: true, ganador: rival };
}

function pieza(tipo, bando, columna, fila) {
  return {
    tipo, bando, columna, fila, seMovio: false,
  };
}

/** Una fila entera del mismo tipo de pieza, para el bando y la fila dados. */
function filaDe(tipo, bando, fila) {
  return Array.from({ length: 8 }, (_, columna) => pieza(tipo, bando, columna, fila));
}

/**
 * Cuatro filas por bando, una por tipo, de atrás hacia el centro: torres,
 * caballos, alfiles, damas. Las dos filas de damas —la más avanzada de cada
 * bando— quedan adyacentes en el centro del tablero.
 */
function piezasDe(bando, filaFondo, hacia) {
  return [
    ...filaDe('TORRE', bando, filaFondo),
    ...filaDe('CABALLO', bando, filaFondo + hacia),
    ...filaDe('ALFIL', bando, filaFondo + 2 * hacia),
    ...filaDe('DAMA', bando, filaFondo + 3 * hacia),
  ];
}

const POSICION_INICIAL_MASACRE = Object.freeze([
  ...piezasDe('BLANCO', 0, 1),
  ...piezasDe('NEGRO', 7, -1),
]);

export const VARIANTE_AJEDREZ_MASACRE = Object.freeze({
  id: 'AJEDREZ_MASACRE',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_MASACRE,
  condicionDeVictoria,
});

/** Arma Ajedrez Masacre en su posición inicial, con el tablero completamente lleno. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_MASACRE);
}
