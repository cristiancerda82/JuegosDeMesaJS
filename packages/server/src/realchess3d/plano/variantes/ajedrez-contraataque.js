/**
 * Contraataque: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`— con una posición inicial distinta: los
 * cuatro peones del flanco izquierdo de cada bando —las columnas a, b, c y
 * d— arrancan dos pasos más adelante, en la casilla a la que llegarían con su
 * doble avance inicial; los cuatro del flanco derecho y el resto del ejército
 * quedan en su casilla de siempre. La fila se calcula a partir de `AVANCE` en
 * vez de hardcodearla.
 *
 * Los peones adelantados salen con `seMovio: true`: llegan «como si» ya
 * hubieran gastado su doble avance, así que no deben tener otro desde su nueva
 * fila. `movimientoDePeon` decide el doble avance por `!pieza.seMovio`, no por
 * la fila, y ese es el único cambio que hace falta.
 *
 * Sólo cambia la posición inicial: el rey y las torres de cada bando quedan
 * en sus casillas de siempre, así que el enroque sigue disponible sin ningún
 * cambio de código —`destinosDeEnroque` sólo mira al rey, la torre y las
 * casillas entre ambos, nunca la fila de los peones—.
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

/** Las columnas del flanco izquierdo —a, b, c y d—: las que arrancan adelantadas. */
const COLUMNAS_ADELANTADAS = 4;

const POSICION_INICIAL_CONTRAATAQUE = Object.freeze(
  POSICION_INICIAL_ESTANDAR.map((datos) => {
    if (datos.tipo !== 'PEON' || datos.columna >= COLUMNAS_ADELANTADAS) return datos;
    return { ...datos, fila: datos.fila + 2 * AVANCE[datos.bando], seMovio: true };
  }),
);

export const VARIANTE_AJEDREZ_CONTRAATAQUE = Object.freeze({
  id: 'AJEDREZ_CONTRAATAQUE',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_CONTRAATAQUE,
  condicionDeVictoria,
});

/** Arma Contraataque en su posición inicial: los peones a-d de cada bando adelantados dos pasos. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_CONTRAATAQUE);
}
