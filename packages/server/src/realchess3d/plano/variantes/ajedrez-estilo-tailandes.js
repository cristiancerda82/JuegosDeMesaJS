/**
 * Ajedrez estilo tailandés: el ajedrez estándar completo —de
 * `ajedrez-estandar.js`, igual que `ajedrez-clasico.js`— con la posición
 * inicial de `ajedrez-wild.js` —el rey, la dama, las torres, los alfiles y los
 * caballos en su casilla de siempre, y los ocho peones de cada bando un paso
 * más cerca del centro: la tercera fila para Blancas, la sexta para Negras—
 * más la regla que distingue al ajedrez tailandés histórico (Makruk): los
 * peones nunca tienen doble avance, sólo dan un paso por jugada. Sin esa
 * regla esta variante sería Ajedrez Wild con otro nombre.
 *
 * El doble avance no hace falta quitarlo con código: `movimientoDePeon` lo
 * decide por `!pieza.seMovio`, así que basta con que los peones arranquen con
 * `seMovio: true` —y como ninguna jugada lo vuelve a poner en `false`, ningún
 * peón lo tiene nunca—. Y sin doble avance no hay captura al paso:
 * `alPaso` sólo se fija en `jugar` cuando un peón salta dos filas, y ninguno
 * puede, así que queda siempre en `null`.
 *
 * El rey y las torres quedan en sus casillas de siempre, así que el enroque
 * sigue disponible sin ningún cambio de código. La coronación tampoco cambia:
 * el ajedrez tailandés histórico corona en una pieza propia, el Met, pero
 * aquí no hay piezas nuevas y se corona en dama, torre, alfil o caballo.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  AVANCE, CORONACIONES, FILA_INICIAL_PEON, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar,
  enJaque, jugadasLegalesDe, jugar, piezaEn, POSICION_INICIAL_ESTANDAR, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, condicionDeVictoria, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

const POSICION_INICIAL_ESTILO_TAILANDES = Object.freeze(
  POSICION_INICIAL_ESTANDAR.map((datos) => {
    if (datos.tipo !== 'PEON') return datos;
    return { ...datos, fila: FILA_INICIAL_PEON[datos.bando] + AVANCE[datos.bando], seMovio: true };
  }),
);

export const VARIANTE_AJEDREZ_ESTILO_TAILANDES = Object.freeze({
  id: 'AJEDREZ_ESTILO_TAILANDES',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_ESTILO_TAILANDES,
  condicionDeVictoria,
});

/** Arma Ajedrez estilo tailandés en su posición inicial: peones un paso adelantados y sin doble avance. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_ESTILO_TAILANDES);
}
