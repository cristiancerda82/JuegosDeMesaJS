/**
 * Enroques: el ajedrez estándar completo —de `ajedrez-estandar.js`, igual que
 * `ajedrez-clasico.js`— con una posición inicial pensada para enrocar hacia
 * los dos lados desde la primera jugada: en la fila trasera de cada bando
 * quedan sólo el rey y las dos torres, y la dama, los alfiles y los caballos
 * —las columnas b, c, d, f y g— se adelantan a la fila donde arrancaría el
 * peón de esa columna, mientras ese peón sube una fila más. Los peones de las
 * columnas a, e y h, que están debajo del rey y las torres y no tienen a
 * nadie que reubicar, se quedan donde están. Las filas salen de
 * `FILA_INICIAL_PEON` y `AVANCE`, no de números escritos a mano.
 *
 * Ninguna casilla se pisa: cada pieza mayor ocupa la casilla que dejó el peón
 * de su columna, y ese peón sube a otra que estaba libre.
 *
 * Las piezas mayores que se adelantaron salen con `seMovio: true` —ninguna
 * depende de eso—, pero los peones no: sólo se reubicaron, así que conservan
 * su doble avance, como en `ajedrez-wild.js`. El rey y las torres no se tocan
 * —siguen sin moverse, que es lo que les da el enroque— y `destinosDeEnroque`
 * funciona sin ningún cambio: sólo mira al rey, la torre y las casillas entre
 * ambos, y desde el arranque las encuentra vacías.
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

/** Las columnas b, c, d, f y g: las que tienen una pieza mayor que sacar de la fila trasera. */
const COLUMNAS_DESPLAZADAS = Object.freeze([1, 2, 3, 5, 6]);

function desplazar(datos) {
  if (!COLUMNAS_DESPLAZADAS.includes(datos.columna)) return datos;
  const filaDePeones = FILA_INICIAL_PEON[datos.bando];
  // El peón sólo se reubica —no «jugó»—, así que conserva su doble avance, como en `ajedrez-wild.js`.
  if (datos.tipo === 'PEON') return { ...datos, fila: filaDePeones + AVANCE[datos.bando] };
  return { ...datos, fila: filaDePeones, seMovio: true };
}

const POSICION_INICIAL_ENROQUES = Object.freeze(POSICION_INICIAL_ESTANDAR.map(desplazar));

export const VARIANTE_AJEDREZ_ENROQUES = Object.freeze({
  id: 'AJEDREZ_ENROQUES',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_ENROQUES,
  condicionDeVictoria,
});

/** Arma Enroques en su posición inicial: rey y torres solos en la fila trasera, con el camino de enroque libre. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_ENROQUES);
}
