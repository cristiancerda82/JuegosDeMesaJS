/**
 * Ajedrez Pierde-Gana: la posición inicial estándar de 32 piezas, con dos
 * reglas propias que invierten el ajedrez de siempre. Primero, capturar es
 * obligatorio en cada jugada en la que sea posible —mismo criterio, por
 * bando, que Ajedrez Masacre (ver su `design.md`): si cualquiera de las
 * piezas de un bando puede capturar, ese turno sólo son legales las jugadas
 * que capturan, con cualquiera de sus piezas—. Segundo, no existe el jaque:
 * ninguna jugada se filtra por dejar a un rey, propio o rival, atacado, el
 * rey se captura como cualquier otra pieza y no hay enroque —una regla
 * pensada enteramente para evitar el jaque, que acá no tiene sentido—.
 *
 * Por eso `jugadasLegalesDe` no envuelve el de `ajedrez-estandar.js` como
 * hacen las demás variantes de familia A: se construye sobre `jugadasDe`, el
 * generador crudo de `plano/partida.js`, sin ningún filtro de jaque. `jugar`,
 * `piezaEn` y `coronarPieza` sí se reutilizan sin cambios: ya remueven
 * cualquier pieza capturada por columna/fila sin mirar su tipo, así que
 * capturar un rey no necesita ningún caso especial.
 *
 * `enJaque` se reexporta como no-op —siempre `false`—: el jaque no es una
 * condición de este juego, así que el cartel "En jaque" de la interfaz no
 * debe aparecer nunca en esta variante.
 *
 * Condición de victoria invertida respecto de Ajedrez Masacre: ahí, quien se
 * queda sin jugadas pierde; acá, quien se queda sin jugadas —sin piezas, o
 * bloqueado con piezas en el tablero— gana. Nunca hay tablas.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { mismaCasilla } from '../tablero.js';
import { jugadasDe } from '../partida.js';
import {
  PIEZAS, coronarPieza as coronar, crearPartidaEstandar, jugar, piezaEn, POSICION_INICIAL_ESTANDAR,
} from './ajedrez-estandar.js';

export {
  coronar, jugar, piezaEn,
};
/** Como en el Antichess, un peón también puede coronar en rey: acá el rey es una pieza más. */
export const CORONACIONES = Object.freeze(['DAMA', 'TORRE', 'ALFIL', 'CABALLO', 'REY']);

/** El jaque no es una regla de esta variante: nunca restringe nada, así que nunca hay nada que mostrar. */
export function enJaque() {
  return false;
}

function esCaptura(partida, destino) {
  return piezaEn(partida, destino.columna, destino.fila) !== null;
}

/** Si `bando` tiene, con cualquiera de sus piezas, alguna jugada que captura. */
function hayCapturaDisponible(partida, bando) {
  return partida.piezas.some((pieza) => pieza.bando === bando
    && jugadasDe(partida, pieza).some((destino) => esCaptura(partida, destino)));
}

function jugadasCandidatasDe(partida, pieza) {
  if (partida.acabada || partida.coronando !== null) return [];
  return jugadasDe(partida, pieza);
}

/**
 * Las jugadas legales de `pieza`: sus destinos de siempre, sin ningún filtro
 * de jaque ni enroque, salvo que su bando tenga alguna captura disponible en
 * cualquiera de sus piezas —ahí, sólo las que capturan—.
 */
export function jugadasLegalesDe(partida, pieza) {
  const candidatas = jugadasCandidatasDe(partida, pieza);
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
 * Gana el bando en turno que se queda sin ninguna jugada legal —sin piezas,
 * o bloqueado con piezas en el tablero—: es el objetivo invertido de esta
 * variante. Nunca hay tablas.
 */
function condicionDeVictoria(partida) {
  const bando = partida.turno;
  if (tieneJugadas(partida, bando)) return { acabada: false, ganador: null };
  return { acabada: true, ganador: bando };
}

export const VARIANTE_AJEDREZ_PIERDE_GANA = Object.freeze({
  id: 'AJEDREZ_PIERDE_GANA',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_ESTANDAR,
  condicionDeVictoria,
});

/** Arma Ajedrez Pierde-Gana en la posición inicial estándar. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_PIERDE_GANA);
}
