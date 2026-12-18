/**
 * Ajedrez Mariposa: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`— con una posición inicial distinta sólo en
 * los peones: en vez de la fila recta de siempre, cada bando los tiene en dos
 * líneas diagonales que se abren desde el centro hacia los bordes, con forma
 * de mariposa. El resto del ejército —rey, dama, torres, alfiles y
 * caballos— arranca en las mismas casillas que en Ajedrez Clásico.
 *
 * Ninguna regla de movimiento, jaque, jaque mate, ahogado, enroque, captura
 * al paso o coronación cambia: con el mismo ejército y el mismo rey en los
 * dos bandos, es exactamente Ajedrez Clásico. La disposición exacta de la
 * diagonal —columnas centrales a un paso de la fila de origen, cada columna
 * sucesiva hacia el borde una fila más lejos— es una decisión de este
 * change, no un dato relevado: ver el `design.md` de `ajedrez-mariposa` por
 * qué se eligió así.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque, jugadasLegalesDe,
  jugar, piezaEn, POSICION_INICIAL_ESTANDAR, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

function pieza(tipo, bando, columna, fila) {
  return {
    tipo, bando, columna, fila, seMovio: false,
  };
}

/** A cuántas filas de la fila de origen queda el peón de esta columna: 1 al centro, 4 en los bordes. */
function profundidadDePeonMariposa(columna) {
  const distanciaAlCentro = Math.min(Math.abs(columna - 3), Math.abs(columna - 4));
  return 1 + distanciaAlCentro;
}

function filaDePeonMariposa(bando, columna) {
  const profundidad = profundidadDePeonMariposa(columna);
  return bando === 'BLANCO' ? profundidad : 7 - profundidad;
}

function peonesMariposaDe(bando) {
  return Array.from({ length: 8 }, (_, columna) => pieza('PEON', bando, columna, filaDePeonMariposa(bando, columna)));
}

const POSICION_INICIAL_MARIPOSA = Object.freeze([
  ...POSICION_INICIAL_ESTANDAR.filter((datos) => datos.tipo !== 'PEON'),
  ...peonesMariposaDe('BLANCO'),
  ...peonesMariposaDe('NEGRO'),
]);

export const VARIANTE_AJEDREZ_MARIPOSA = Object.freeze({
  id: 'AJEDREZ_MARIPOSA',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_MARIPOSA,
  condicionDeVictoria,
});

/** Arma Ajedrez Mariposa en su posición inicial, con los peones en diagonal. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_MARIPOSA);
}
