/**
 * Mini ajedrez: lo que tienen en común las variantes de ajedrez sobre un
 * tablero más chico que el de 8×8 —Gardner, Baby, Los Álamos, Silverman,
 * Microchess, Speed Chess, Petty, Demi—. Todas se juegan con el movimiento, el
 * jaque, el jaque mate y el ahogado de `ajedrez-estandar.js`, y sólo cambian
 * el tamaño del tablero, las piezas, cómo se coloca Negras y unas pocas reglas
 * del peón y del enroque. Este módulo arma una variante a partir de esos datos,
 * para que cada mini ajedrez sea un archivo corto que sólo los declara.
 *
 * El motor estándar ya generaliza el tamaño: usa `variante.ancho` y
 * `variante.alto` para la fila de coronación y para buscar las torres del
 * enroque, y la escena, la cámara y la selección de casillas del tablero plano
 * toman esas dos medidas de la variante. Lo que sí hace falta resolver aquí son
 * dos reglas que se logran sin código de reglas, marcando piezas como ya
 * movidas desde el arranque:
 *
 * - **Peón de un solo paso** (`pasoSimple`): `movimientoDePeon` ofrece el doble
 *   avance sólo si `!pieza.seMovio`, así que con `seMovio: true` ningún peón lo
 *   tiene. Y sin doble avance no hay captura al paso: `alPaso` sólo se fija
 *   cuando un peón salta dos filas.
 * - **Sin enroque** (`sinEnroque`): `destinosDeEnroque` devuelve vacío para un
 *   rey que ya se movió, y `seMovio` del rey no se lee para nada más.
 *
 * Las dos son `true` por defecto porque son lo normal en los mini ajedrez;
 * las variantes que juegan con el peón o el enroque de siempre —Demi— las pasan
 * en `false`.
 *
 * Negras se coloca a partir de Blancas de una de dos formas: `'ESPEJO'`, el
 * espejo vertical en las mismas columnas —cada pieza frente a su igual—, o
 * `'GIRO'`, el giro de 180°, que deja el rey negro en la columna opuesta.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque, jugadasLegalesDe, jugar, piezaEn,
  sePuede,
} from './ajedrez-estandar.js';

export {
  PIEZAS, condicionDeVictoria, coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

/** Cómo pasa una casilla de Blancas a la casilla de la pieza negra que le corresponde. */
const COLOCACIONES_DE_NEGRAS = Object.freeze({
  ESPEJO: (columna, fila, { alto }) => [columna, alto - 1 - fila],
  GIRO: (columna, fila, { ancho, alto }) => [ancho - 1 - columna, alto - 1 - fila],
});

/**
 * Arma una variante de mini ajedrez.
 *
 * @param {object} datos
 * @param {string} datos.id el id del catálogo
 * @param {number} datos.ancho columnas del tablero
 * @param {number} datos.alto filas del tablero
 * @param {Array<[string, number, number]>} datos.blancas las piezas de Blancas como `[tipo, columna, fila]`
 * @param {'ESPEJO'|'GIRO'} datos.negras cómo se coloca Negras a partir de Blancas
 * @param {string[]} datos.coronaciones en qué puede coronar un peón, con la primera opción como la que elige la CPU
 * @param {boolean} [datos.pasoSimple=true] si los peones avanzan una sola casilla, y por lo tanto no hay captura al paso
 * @param {boolean} [datos.sinEnroque=true] si ningún bando puede enrocar
 * @returns {{ variante: object, crearPartida: () => object, CORONACIONES: readonly string[] }}
 */
export function crearVarianteMini({
  id, ancho, alto, blancas, negras, coronaciones, pasoSimple = true, sinEnroque = true,
}) {
  if (!Object.hasOwn(COLOCACIONES_DE_NEGRAS, negras)) {
    throw new Error(`Mini ajedrez ${id}: «${negras}» no es una colocación de Negras; usar 'ESPEJO' o 'GIRO'`);
  }
  const colocar = COLOCACIONES_DE_NEGRAS[negras];

  const pieza = (tipo, bando, columna, fila) => {
    if (columna < 0 || columna >= ancho || fila < 0 || fila >= alto) {
      throw new Error(`Mini ajedrez ${id}: ${tipo} de ${bando} en (${columna},${fila}) queda fuera del tablero de ${ancho}×${alto}`);
    }
    return {
      tipo, bando, columna, fila, seMovio: (tipo === 'PEON' && pasoSimple) || (tipo === 'REY' && sinEnroque),
    };
  };

  const posicionInicial = Object.freeze([
    ...blancas.map(([tipo, columna, fila]) => pieza(tipo, 'BLANCO', columna, fila)),
    ...blancas.map(([tipo, columna, fila]) => pieza(tipo, 'NEGRO', ...colocar(columna, fila, { ancho, alto }))),
  ]);

  const variante = Object.freeze({
    id,
    ancho,
    alto,
    bandos: Object.freeze(['BLANCO', 'NEGRO']),
    piezas: PIEZAS,
    posicionInicial,
    condicionDeVictoria,
  });

  return {
    variante,
    crearPartida: () => crearPartidaEstandar(variante),
    CORONACIONES: Object.freeze([...coronaciones]),
  };
}
