/**
 * Ajedrez Pecho a Pecho: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`— con una posición inicial distinta: todo el
 * ejército de cada bando —fila trasera y peones— arranca dos filas más cerca
 * del centro del tablero, calculado a partir de `AVANCE` en vez de
 * hardcodeado, conservando la misma columna y el mismo orden relativo que en
 * Ajedrez Clásico. Blancas arranca con su fila trasera en la tercera fila y
 * sus peones en la cuarta; Negras arranca con su fila trasera en la sexta
 * fila y sus peones en la quinta —las dos filas centrales, donde los peones
 * de los dos bandos quedan tocándose, igual que en Ajedrez Salvaje, pero acá
 * también la fila trasera queda mucho más cerca del centro—.
 *
 * Sólo cambia la posición inicial: el rey y las torres de cada bando se
 * desplazan juntos a la misma fila nueva, así que el enroque sigue
 * disponible sin ningún cambio de código —`destinosDeEnroque` sigue
 * encontrando la torre en la fila del rey—. El bloqueo del avance de frente
 * de los peones y la disponibilidad de la captura diagonal tampoco necesitan
 * ningún cambio: son consecuencia directa de `movimientoDePeon`, mismo
 * razonamiento que Ajedrez Salvaje.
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

const POSICION_INICIAL_PECHO_A_PECHO = Object.freeze(
  POSICION_INICIAL_ESTANDAR.map((datos) => ({ ...datos, fila: datos.fila + 2 * AVANCE[datos.bando] })),
);

export const VARIANTE_AJEDREZ_PECHO_A_PECHO = Object.freeze({
  id: 'AJEDREZ_PECHO_A_PECHO',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_PECHO_A_PECHO,
  condicionDeVictoria,
});

/** Arma Ajedrez Pecho a Pecho en su posición inicial: todo el ejército desplazado dos filas hacia el centro. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_PECHO_A_PECHO);
}
