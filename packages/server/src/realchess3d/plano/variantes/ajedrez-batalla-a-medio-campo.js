/**
 * Batalla a Medio Campo: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`— con una posición inicial distinta: cada
 * bando pierde el caballo de la columna g y todo el resto de su ejército —el
 * rey, la dama, las torres, los alfiles, el caballo que queda y los ocho
 * peones— arranca una fila más cerca del centro. La fila se calcula con
 * `AVANCE`, como en `ajedrez-wild.js`, pero aplicada a todas las piezas y no
 * sólo a los peones.
 *
 * Sólo cambia la posición inicial: el rey y las torres de cada bando se
 * desplazan juntos a la misma fila, así que el enroque sigue disponible sin
 * ningún cambio de código —`destinosDeEnroque` sólo mira al rey, la torre y
 * las casillas entre ambos—. El doble avance del peón tampoco necesita
 * ningún cambio: `movimientoDePeon` lo decide por `!pieza.seMovio`, no por la
 * fila en la que arranca.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  AVANCE, CORONACIONES, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque,
  jugadasLegalesDe, jugar, piezaEn, POSICION_INICIAL_ESTANDAR, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, condicionDeVictoria, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

/** La columna del caballo que cada bando pierde: la g. */
const COLUMNA_DEL_CABALLO_QUITADO = 6;

const POSICION_INICIAL_BATALLA_A_MEDIO_CAMPO = Object.freeze(
  POSICION_INICIAL_ESTANDAR
    .filter((datos) => !(datos.tipo === 'CABALLO' && datos.columna === COLUMNA_DEL_CABALLO_QUITADO))
    .map((datos) => ({ ...datos, fila: datos.fila + AVANCE[datos.bando] })),
);

export const VARIANTE_AJEDREZ_BATALLA_A_MEDIO_CAMPO = Object.freeze({
  id: 'AJEDREZ_BATALLA_A_MEDIO_CAMPO',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_BATALLA_A_MEDIO_CAMPO,
  condicionDeVictoria,
});

/** Arma Batalla a Medio Campo en su posición inicial: un caballo menos por bando y el ejército una fila más adelante. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_BATALLA_A_MEDIO_CAMPO);
}
