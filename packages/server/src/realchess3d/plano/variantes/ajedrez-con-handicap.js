/**
 * Ajedrez con Handicap: siempre contra la CPU. Blancas —el humano— arrancan
 * con el ejército completo de Ajedrez Clásico; Negras —la CPU— arrancan con
 * ese mismo ejército menos todos los peones, los dos caballos, las dos
 * torres o la dama, a elección del jugador antes de empezar.
 *
 * Ninguna regla de movimiento, jaque, jaque mate, ahogado o coronación
 * cambia: es exactamente Ajedrez Clásico, salvo qué piezas tiene Negras al
 * empezar. Un bando que arrancó sin torres pierde el enroque sin ningún
 * código propio —`destinosDeEnroque` ya devuelve una lista vacía en cuanto
 * no encuentra una torre suya sin mover en la esquina—, y la coronación no
 * está restringida: un bando sin dama al empezar puede igual coronar en
 * dama, como cualquier otro.
 *
 * A diferencia de las demás variantes, `crearPartida` acepta un argumento
 * opcional —qué le falta a Negras—, porque acá la posición inicial depende
 * de una elección que se hace después de cargar el motor, no de un dato fijo
 * de la variante (ver `design.md`). Sin argumento, arma el ejército completo
 * para los dos bandos: `main-plano.js` la usa así una vez, sólo para conocer
 * las dimensiones del tablero antes de que el jugador elija.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, POSICION_INICIAL_ESTANDAR, coronarPieza as coronar, condicionDeVictoria, crearPartidaEstandar,
  enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

/** Las piezas que Negras puede tener de menos, tal como las ofrece el catálogo. */
export const HANDICAPS = Object.freeze(['PEON', 'CABALLO', 'TORRE', 'DAMA']);

/** El ejército completo para Blancas; para Negras, ese mismo ejército sin ninguna pieza del tipo `faltante`. */
function posicionConHandicap(faltante) {
  return POSICION_INICIAL_ESTANDAR.filter((datos) => datos.bando === 'BLANCO' || datos.tipo !== faltante);
}

function variante(faltante) {
  return Object.freeze({
    id: 'AJEDREZ_CON_HANDICAP',
    ancho: 8,
    alto: 8,
    bandos: Object.freeze(['BLANCO', 'NEGRO']),
    piezas: PIEZAS,
    posicionInicial: Object.freeze(posicionConHandicap(faltante)),
    condicionDeVictoria,
  });
}

/**
 * Arma Ajedrez con Handicap. `faltante` es una de `HANDICAPS`, o `null`
 * —el valor por defecto— para el ejército completo en los dos bandos.
 */
export function crearPartida(faltante = null) {
  return crearPartidaEstandar(variante(faltante));
}
