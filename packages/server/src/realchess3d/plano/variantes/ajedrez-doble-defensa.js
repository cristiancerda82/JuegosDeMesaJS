/**
 * Doble Defensa: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`— con una posición inicial distinta: cada
 * bando conserva todo su ejército de siempre y suma ocho peones extra en las
 * dos filas centrales —la cuarta para Blancas, la quinta para Negras—,
 * tocándose entre sí, como los peones de `ajedrez-salvaje.js`. Cada bando
 * arranca con dieciséis peones, y la partida con 48 piezas.
 *
 * Los peones extra son piezas nuevas, no un reemplazo: los ocho de siempre
 * quedan en su fila. Pero el peón de siempre tiene delante, dos casillas más
 * allá, a su peón extra de la misma columna, así que aunque no se haya movido
 * —`seMovio: false`— su doble avance cae en una casilla ocupada y
 * `movimientoDePeon` no lo ofrece: sólo puede dar un paso.
 *
 * Sólo cambia la posición inicial. El bloqueo del avance de frente entre los
 * peones extra y la captura diagonal disponible desde el arranque no necesitan
 * ningún código nuevo: `movimientoDePeon` ya sólo ofrece el avance si la
 * casilla de adelante está libre, y la captura diagonal si hay una pieza rival
 * ahí. El rey y las torres quedan en sus casillas de siempre, así que el
 * enroque sigue disponible sin ningún cambio de código. Los `id` de las piezas
 * salen de su lugar en `posicionInicial`, así que dos peones de la misma
 * columna no chocan.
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

/** Las filas centrales, una junto a la otra: la cuarta para Blancas y la quinta para Negras. */
const FILA_DE_PEONES_EXTRA = Object.freeze({ BLANCO: 3, NEGRO: 4 });

/** Ocho peones de `bando` en `fila`, uno por columna. */
function peonesExtraDe(bando, fila) {
  return Array.from({ length: 8 }, (_, columna) => ({ tipo: 'PEON', bando, columna, fila, seMovio: false }));
}

const POSICION_INICIAL_DOBLE_DEFENSA = Object.freeze([
  ...POSICION_INICIAL_ESTANDAR,
  ...peonesExtraDe('BLANCO', FILA_DE_PEONES_EXTRA.BLANCO),
  ...peonesExtraDe('NEGRO', FILA_DE_PEONES_EXTRA.NEGRO),
]);

export const VARIANTE_AJEDREZ_DOBLE_DEFENSA = Object.freeze({
  id: 'AJEDREZ_DOBLE_DEFENSA',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_DOBLE_DEFENSA,
  condicionDeVictoria,
});

/** Arma Doble Defensa en su posición inicial: el ejército de siempre más ocho peones extra por bando. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_DOBLE_DEFENSA);
}
