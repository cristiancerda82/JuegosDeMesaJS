/**
 * Ajedrez Esquinas: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`— con una posición inicial distinta: el
 * ejército convencional completo de cada bando, repartido en dos bloques de
 * 2×4 por las esquinas del tablero más cercanas a ese bando, en vez de
 * extendido por las dos filas de siempre. Las columnas centrales (2 a 5)
 * quedan vacías. Una disposición propuesta por el British Chess Magazine en
 * 1886, según el catálogo.
 *
 * Ninguna regla cambia: es jaque, jaque mate y ahogado exactamente como en
 * Ajedrez Clásico. Ninguna torre queda en la fila base de ningún bando —cada
 * una está en la segunda fila de su esquina—, así que el enroque nunca está
 * disponible acá: `destinosDeEnroque` busca la torre en la fila exacta del
 * rey y nunca la encuentra. Eso también evita a propósito un caso límite del
 * código de enroque compartido —ver el `design.md` de este change— en vez de
 * depender de que lo maneje bien.
 *
 * Las casillas exactas son una decisión de este change, no un dato relevado:
 * ver el `design.md` de `ajedrez-esquinas` por qué se eligieron así.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque, jugadasLegalesDe,
  jugar, piezaEn, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

function pieza(tipo, bando, columna, fila) {
  return {
    tipo, bando, columna, fila, seMovio: false,
  };
}

/**
 * El bloque de un bando en una esquina: la mitad de la fila base en las dos
 * filas más próximas al fondo, los cuatro peones de ese bloque en las dos
 * filas siguientes, hacia el centro.
 *
 * `filaFondo` es la fila base del bando (0 para Blancas, 7 para Negras) y
 * `hacia` es +1 si las filas del bloque crecen desde ahí (Blancas) o -1 si
 * decrecen (Negras).
 */
function bloqueDeEsquina(bando, columnas, filaFondo, hacia, [piezaExterior, piezaInterior]) {
  const [colExterior, colInterior] = columnas;
  return [
    pieza(piezaExterior, bando, colExterior, filaFondo),
    pieza(piezaInterior, bando, colInterior, filaFondo),
    pieza('TORRE', bando, colExterior, filaFondo + hacia),
    pieza('ALFIL', bando, colInterior, filaFondo + hacia),
    pieza('PEON', bando, colExterior, filaFondo + 2 * hacia),
    pieza('PEON', bando, colInterior, filaFondo + 2 * hacia),
    pieza('PEON', bando, colExterior, filaFondo + 3 * hacia),
    pieza('PEON', bando, colInterior, filaFondo + 3 * hacia),
  ];
}

function piezasDe(bando, filaFondo, hacia) {
  return [
    ...bloqueDeEsquina(bando, [0, 1], filaFondo, hacia, ['DAMA', 'CABALLO']),
    ...bloqueDeEsquina(bando, [7, 6], filaFondo, hacia, ['REY', 'CABALLO']),
  ];
}

const POSICION_INICIAL_ESQUINAS = Object.freeze([
  ...piezasDe('BLANCO', 0, 1),
  ...piezasDe('NEGRO', 7, -1),
]);

export const VARIANTE_AJEDREZ_ESQUINAS = Object.freeze({
  id: 'AJEDREZ_ESQUINAS',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_ESQUINAS,
  condicionDeVictoria,
});

/** Arma Ajedrez Esquinas en su posición inicial agrupada en las cuatro esquinas. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_ESQUINAS);
}
