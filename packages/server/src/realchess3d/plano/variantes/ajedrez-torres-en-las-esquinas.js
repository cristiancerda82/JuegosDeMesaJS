/**
 * Ajedrez con Torres en las Esquinas: el ajedrez estándar completo —de
 * `ajedrez-estandar.js`, igual que `ajedrez-clasico.js`— con una posición
 * inicial distinta: las torres de cada bando quedan en sus esquinas de
 * siempre, y todo el resto del ejército —rey, dama, alfiles, caballos y
 * peones— se adelanta una fila hacia el centro del tablero.
 *
 * Sólo cambia la posición inicial. El enroque queda inhabilitado sin ningún
 * código nuevo: `destinosDeEnroque` busca la torre en la fila del rey, y con
 * el rey ya en la segunda o séptima fila —mientras las torres siguen en la
 * primera u octava— esa búsqueda nunca encuentra una torre propia, y la
 * función devuelve una lista vacía por su cuenta.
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

const TORRES = Object.freeze(
  POSICION_INICIAL_ESTANDAR.filter((datos) => datos.tipo === 'TORRE'),
);

const RESTO_DEL_EJERCITO = Object.freeze(
  POSICION_INICIAL_ESTANDAR
    .filter((datos) => datos.tipo !== 'TORRE' && datos.tipo !== 'PEON')
    .map((datos) => ({ ...datos, fila: datos.fila + AVANCE[datos.bando] })),
);

const PEONES = Object.freeze(
  POSICION_INICIAL_ESTANDAR
    .filter((datos) => datos.tipo === 'PEON')
    .map((datos) => ({ ...datos, fila: datos.fila + AVANCE[datos.bando] })),
);

const POSICION_INICIAL_TORRES_EN_LAS_ESQUINAS = Object.freeze([...TORRES, ...RESTO_DEL_EJERCITO, ...PEONES]);

export const VARIANTE_TORRES_EN_LAS_ESQUINAS = Object.freeze({
  id: 'TORRES_EN_LAS_ESQUINAS',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_TORRES_EN_LAS_ESQUINAS,
  condicionDeVictoria,
});

/** Arma Ajedrez con Torres en las Esquinas: torres de siempre, resto del ejército una fila más adelante. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_TORRES_EN_LAS_ESQUINAS);
}
