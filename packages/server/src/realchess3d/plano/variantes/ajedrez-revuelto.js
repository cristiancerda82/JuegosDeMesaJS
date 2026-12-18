/**
 * Ajedrez Revuelto: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`—, con el movimiento de la torre, el alfil y
 * el caballo permutado entre sí: la torre se mueve como un alfil (en
 * diagonal), el alfil como un caballo (en salto), y el caballo como una
 * torre (en línea recta). El rey, la dama y el peón se mueven igual que
 * siempre. El intercambio es fijo durante toda la partida —una decisión
 * consultada con el usuario, ver el `design.md` de `ajedrez-revuelto`—, no
 * al azar ni cambiante jugada a jugada.
 *
 * La posición inicial, el jaque, el jaque mate, el ahogado, el enroque, la
 * captura al paso y la coronación no cambian: todo el motor de
 * `ajedrez-estandar.js` consulta el movimiento de una pieza a través de
 * `partida.variante.piezas[pieza.tipo]`, nunca con el nombre del tipo
 * hardcodeado en la lógica, así que alcanza con redefinir a qué generador
 * apunta cada clave de `PIEZAS`. El enroque en particular no llama a ningún
 * generador de movimiento: identifica a la torre por `tipo` y posición, así
 * que sigue funcionando exactamente igual aunque la torre mueva en diagonal.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS as PIEZAS_ESTANDAR, POSICION_INICIAL_ESTANDAR, condicionDeVictoria, coronarPieza as coronar,
  crearPartidaEstandar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

/** El movimiento de torre, alfil y caballo, permutado entre sí; rey, dama y peón, sin cambios. */
export const PIEZAS = Object.freeze({
  ...PIEZAS_ESTANDAR,
  TORRE: PIEZAS_ESTANDAR.ALFIL,
  ALFIL: PIEZAS_ESTANDAR.CABALLO,
  CABALLO: PIEZAS_ESTANDAR.TORRE,
});

export const VARIANTE_AJEDREZ_REVUELTO = Object.freeze({
  id: 'AJEDREZ_REVUELTO',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_ESTANDAR,
  condicionDeVictoria,
});

/** Arma Ajedrez Revuelto en la posición inicial estándar, con el movimiento revuelto. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_REVUELTO);
}
