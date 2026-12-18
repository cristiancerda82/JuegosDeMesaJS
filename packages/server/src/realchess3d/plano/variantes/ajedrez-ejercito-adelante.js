/**
 * Ajedrez Ejército Adelante: el ajedrez estándar completo —de
 * `ajedrez-estandar.js`, igual que `ajedrez-clasico.js`— con una posición
 * inicial distinta: el rey y la dama de cada bando se quedan en su fila
 * trasera y los ocho peones en su fila de siempre, pero las otras seis piezas
 * —las dos torres, los dos alfiles y los dos caballos— se adelantan una fila,
 * delante de los peones y en su misma columna: la tercera fila para Blancas, la
 * sexta para Negras. El rey y la dama quedan así detrás de la línea de peones,
 * protegidos. La fila sale de `FILA_INICIAL_PEON` y `AVANCE`, no de números
 * escritos a mano.
 *
 * Sólo cambia la posición inicial. Los peones no se tocan ni se marcan como
 * movidos, como en `ajedrez-wild.js`: `movimientoDePeon` decide el doble avance
 * por `!pieza.seMovio`, así que los de las columnas d y e conservan sus dos
 * avances, y los de las otras seis columnas, que quedan de frente contra su
 * propia pieza, los recuperan en cuanto ésa se mueve. Sin ningún código nuevo.
 *
 * Tampoco hace falta código para apagar el enroque: `destinosDeEnroque` sólo
 * busca torres en las dos esquinas de la fila del rey, y con las torres
 * adelantadas no hay ninguna. Una torre que vuelva a esa esquina ya habrá
 * jugado, y con eso pierde el derecho.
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

/** Las seis piezas que se adelantan: todas las mayores menos el rey y la dama. */
const TIPOS_ADELANTADOS = Object.freeze(['TORRE', 'ALFIL', 'CABALLO']);

const POSICION_INICIAL_EJERCITO_ADELANTE = Object.freeze(
  POSICION_INICIAL_ESTANDAR.map((datos) => {
    if (!TIPOS_ADELANTADOS.includes(datos.tipo)) return datos;
    return { ...datos, fila: FILA_INICIAL_PEON[datos.bando] + AVANCE[datos.bando] };
  }),
);

export const VARIANTE_AJEDREZ_EJERCITO_ADELANTE = Object.freeze({
  id: 'AJEDREZ_EJERCITO_ADELANTE',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_EJERCITO_ADELANTE,
  condicionDeVictoria,
});

/** Arma Ajedrez Ejército Adelante en su posición inicial: torres, alfiles y caballos delante de los peones. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_EJERCITO_ADELANTE);
}
