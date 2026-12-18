/**
 * Ajedrez Clásico: la variante de siempre, jugada sobre el motor genérico de
 * `plano/partida.js`.
 *
 * Todo el ajedrez estándar —movimiento de piezas, posición inicial, jaque,
 * jaque mate, ahogado, enroque, captura al paso, coronación— está en
 * `ajedrez-estandar.js`, compartido con cualquier otra variante que lo herede
 * sin cambios (ver `revuelta-de-campesinos.js`, que sólo cambia la posición
 * inicial). Lo único propio de Ajedrez Clásico es esa posición: la de
 * siempre.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, POSICION_INICIAL_ESTANDAR, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar,
  enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

export const VARIANTE_AJEDREZ_CLASICO = Object.freeze({
  id: 'AJEDREZ_CLASICO',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_ESTANDAR,
  condicionDeVictoria,
});

/** Arma Ajedrez Clásico en su posición inicial. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_CLASICO);
}
