/**
 * Rayos: lo que ve una pieza que se desliza por la superficie del cubo.
 *
 * Como el resto del modelo, no importa Three.js. Vive aparte de `moves.js`
 * porque la torre y el alfil son este mismo módulo con un subconjunto de las
 * direcciones, y el caballo no lo usará: si estuviera dentro de `moves.js`, ése
 * acabaría siendo el sitio donde vive todo. Las dos entraron sin tocar una línea
 * de aquí —la torre con las cuatro rectas, el alfil con las cuatro diagonales—,
 * y entre las dos dan la reina entera.
 *
 * Un rayo, recto o diagonal, es un camino. En un vértice del cubo la línea se
 * bifurca, y ahí el camino se acaba: la pieza llega al cubito del vértice y
 * elige rama en el movimiento siguiente, no en éste.
 */

import { TOTAL_CASILLAS } from './model.js';
import { SENTIDOS, GIROS, pasoRecto, pasosDiagonales, casillasDelMismoCubito, contiguasDe } from './surface.js';

/**
 * Las ocho direcciones de un rayo: cuatro rectas y cuatro diagonales.
 *
 * Una diagonal se nombra con un sentido base y un giro. Basta con las bases
 * `ESTE` y `OESTE` para tener las cuatro: cada diagonal se puede describir de
 * dos formas —«este girando a la izquierda» es lo mismo que «norte girando a la
 * derecha»— y tomar sólo dos bases evita contarlas por duplicado.
 */
export const DIRECCIONES = Object.freeze([
  ...SENTIDOS.map((sentido) => Object.freeze({ tipo: 'RECTA', sentido })),
  ...['ESTE', 'OESTE'].flatMap((sentido) =>
    GIROS.map((giro) => Object.freeze({ tipo: 'DIAGONAL', sentido, giro })),
  ),
]);

/** Las cuatro rectas. */
export const RECTAS = Object.freeze(DIRECCIONES.filter((d) => d.tipo === 'RECTA'));

/** Las cuatro diagonales. */
export const DIAGONALES = Object.freeze(DIRECCIONES.filter((d) => d.tipo === 'DIAGONAL'));

// ------------------------------------------------ la red de pasos diagonales

const clave = (casilla, sentido, giro) => `${casilla}|${sentido}|${giro}`;

/**
 * Todos los pasos diagonales que existen.
 *
 * Un «estado» es dónde se está y hacia dónde se va: casilla, sentido y giro.
 * Son 384 × 4 × 2 = 3072, y de cada uno sale un paso, o dos si se está en un
 * vértice. Se calcula una vez al cargar el módulo y se consulta después, igual
 * que la vecindad de `surface.js`.
 */
function construirRamas() {
  const adelante = new Map();
  for (let casilla = 0; casilla < TOTAL_CASILLAS; casilla += 1) {
    for (const sentido of SENTIDOS) {
      for (const giro of GIROS) {
        adelante.set(clave(casilla, sentido, giro), pasosDiagonales(casilla, sentido, giro));
      }
    }
  }
  return adelante;
}

const PASOS = construirRamas();

/** Las 24 casillas de un cubito de esquina: las tres caras de cada vértice. */
const esDeVertice = (indice) => casillasDelMismoCubito(indice).length === 3;

/** ¿Se tocan estas dos casillas, aunque sea por una esquina? */
const seTocan = (a, b) => a === b || contiguasDe(a).includes(b);

/**
 * El doblez: las caras que hay que encender para que la línea no salte un hueco.
 *
 * Un paso recto que cruza una arista pasa por las dos caras del mismo cubito, y
 * por eso se ve continuo. El paso diagonal no: se come ese doblez —tiene que
 * comérselo, o cambiaría de color— y entonces la casilla en la que cae **no toca**
 * a la de la que sale. Pasa en el 25,6 % de los pasos diagonales, y en pantalla
 * se ve como un círculo que falta justo en el cambio de plano.
 *
 * Lo que falta es siempre la otra cara del cubito del que se sale — el mismo
 * doblez que da la recta, medido en los 3648 huecos que hay—, y es del mismo
 * color, porque es el mismo cubito. Así que se enciende y la línea se lee
 * entera. No añade sitio nuevo: es la misma casilla de la que ya se venía,
 * enseñada por su otra cara.
 */
function doblez(desde, hasta) {
  if (seTocan(desde, hasta)) return [];
  return casillasDelMismoCubito(desde).filter((cara) => cara !== desde && seTocan(cara, hasta));
}

/** El paso siguiente, o `null` si la diagonal se bifurca. */
function paso(actual, direccion) {
  if (direccion.tipo === 'RECTA') return pasoRecto(actual.casilla, actual.sentido);
  const salidas = PASOS.get(clave(actual.casilla, actual.sentido, actual.giro)) ?? [];
  return salidas.length === 1 ? salidas[0] : null;
}

/**
 * Anda un rayo hasta que se acaba.
 *
 * Se acaba por tres razones: llega a un vértice, se muerde la cola —el anillo
 * entero, porque la superficie es cerrada— o se topa con una pieza.
 */
function andar(indice, direccion, vetadas, comibles) {
  const camino = [];
  const emitidas = new Set([indice]);
  const pisadas = new Set([indice]);
  let actual = { casilla: indice, sentido: direccion.sentido, giro: direccion.giro };

  for (let n = 0; n < TOTAL_CASILLAS; n += 1) {
    const siguiente = paso(actual, direccion);
    if (siguiente === null) break;
    if (pisadas.has(siguiente.casilla)) break;
    if (vetadas?.has(siguiente.casilla)) {
      // Delante hay una pieza y el rayo se acaba aquí. La diferencia la pone el
      // bando: ante una propia se para **antes**, y ante una rival se para
      // **en** ella, que es lo que significa comérsela. Y sólo en la casilla en
      // la que está apoyada: por las otras caras de su cubito es un muro, y
      // ésas no están en `comibles`.
      if (comibles?.has(siguiente.casilla)) camino.push(siguiente.casilla);
      break;
    }

    // El doblez va antes que la casilla nueva: la línea se lee en orden.
    for (const cara of doblez(actual.casilla, siguiente.casilla)) {
      if (emitidas.has(cara) || vetadas?.has(cara)) continue;
      camino.push(cara);
      emitidas.add(cara);
    }
    camino.push(siguiente.casilla);
    emitidas.add(siguiente.casilla);
    pisadas.add(siguiente.casilla);

    // **La línea se corta en el cubo de tres planos.** Se llega a él y ahí se
    // acaba: es donde la superficie deja de ser plana y una recta pierde su
    // continuación única. Lo que haya al otro lado se decide en el turno
    // siguiente, ya posado en el vértice.
    if (esDeVertice(siguiente.casilla)) break;
    actual = siguiente;
  }
  return camino;
}

/**
 * Recorre un rayo desde una casilla hasta que se acaba.
 *
 * Un rayo se acaba por una de tres razones, y las tres importan:
 *
 * - **Llega a un cubo de tres planos.** Ahí se corta: el vértice es donde la
 *   superficie deja de ser plana, y una recta que llega a él no tiene una sola
 *   continuación. Se llega al vértice y punto.
 * - **Se topa con una pieza.** El rayo se para ahí — y da igual que llegue a ella
 *   de frente o por la espalda después de haber dado la vuelta al cubo. Si es
 *   propia, se para **antes**, sin incluirla; si es rival y llega a la casilla en
 *   la que está apoyada, esa casilla es el último destino de la línea, porque
 *   se la puede comer.
 * - **Se muerde la cola.** La superficie es cerrada: si no hay nada que lo pare,
 *   el rayo da la vuelta entera y se para antes de repetir su casilla de salida.
 *
 * **Aquí hubo un tope de media vuelta, y se quitó.** Estaba para que una pieza
 * en medio tapase lo que hay detrás: sin él, el rayo que se topa con ella se
 * para, pero el contrario da la vuelta al cubo y llega igual — medido, un rey
 * delante de la reina le quitaba un solo destino, el suyo.
 *
 * El precio era que las líneas se veían cortadas por la mitad, con un trozo del
 * anillo que no alcanzaba ningún rayo: 12 casillas en la posición de salida, un
 * hueco largo justo detrás de la pieza que estorba. Puestas las dos cosas sobre
 * el tablero, se eligió la línea entera. En un anillo, una pieza sola no hace
 * sombra: rodear el cubo por el otro lado no es atravesarla, y la línea se para
 * de verdad al llegar a ella, sólo que llega por detrás.
 *
 * @param {number} indice casilla de partida
 * @param {{ tipo: string, sentido: string, giro?: string }} direccion de {@link DIRECCIONES}
 * @param {{ vetadas?: Set<number>, comibles?: Set<number> }} [opciones] `vetadas` son
 *   las casillas por las que no se puede pasar; `comibles`, las de las piezas
 *   rivales, que sí son destino aunque estén vetadas
 * @returns {number[]} las casillas del rayo, en orden y sin repetir
 */
export function recorrerRayo(indice, direccion, { vetadas, comibles } = {}) {
  return andar(indice, direccion, vetadas, comibles);
}

/**
 * Todas las casillas que pisa una pieza que se desliza en las ocho direcciones.
 *
 * Es lo que se anda desde UNA casilla. Quién puede posarse dónde es otra cosa y
 * la decide `moves.js`: las líneas salen de todas las caras del cubito de la
 * pieza, y cada cubito al que llegan ofrece todas las suyas.
 */
export function casillasEnRayos(indice, opciones) {
  const vistas = new Set();
  for (const direccion of DIRECCIONES) {
    for (const casilla of recorrerRayo(indice, direccion, opciones)) vistas.add(casilla);
  }
  return [...vistas];
}
