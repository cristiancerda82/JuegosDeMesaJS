/**
 * Escudos de Caballos: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`— con una posición inicial distinta: cada
 * bando pierde los dos caballos de su fila trasera —esas casillas quedan
 * vacías— y sus ocho peones, y en la fila donde arrancaban los peones pone en
 * cambio ocho caballos. El rey, la dama, las torres y los alfiles quedan en su
 * casilla de siempre. Cada bando arranca con catorce piezas, y la partida con
 * 28.
 *
 * Sólo cambia la posición inicial. Sin peones no hay captura al paso ni
 * coronación, y no hace falta código para eso: `movimientoDePeon` y la
 * coronación se disparan por un peón, y aquí no hay ninguno. El rey y las
 * torres quedan en sus casillas de siempre, así que el enroque sigue
 * disponible sin ningún cambio de código —`destinosDeEnroque` sólo mira al
 * rey, la torre y las casillas entre ambos, y el hueco donde antes había un
 * caballo es una casilla más que ya está libre—.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque,
  jugadasLegalesDe, jugar, piezaEn, POSICION_INICIAL_ESTANDAR, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, condicionDeVictoria, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

// Primero se quitan los caballos de la fila trasera y después los peones se vuelven caballos, no al revés:
// si no, se filtrarían también los caballos nuevos.
const POSICION_INICIAL_ESCUDOS_DE_CABALLOS = Object.freeze(
  POSICION_INICIAL_ESTANDAR
    .filter((datos) => datos.tipo !== 'CABALLO')
    .map((datos) => (datos.tipo === 'PEON' ? { ...datos, tipo: 'CABALLO' } : datos)),
);

export const VARIANTE_AJEDREZ_ESCUDOS_DE_CABALLOS = Object.freeze({
  id: 'AJEDREZ_ESCUDOS_DE_CABALLOS',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_ESCUDOS_DE_CABALLOS,
  condicionDeVictoria,
});

/** Arma Escudos de Caballos en su posición inicial: sin peones, con ocho caballos por bando en la fila delantera. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_ESCUDOS_DE_CABALLOS);
}
