/**
 * Rincón Ajedrez: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`— sobre un tablero ampliado a 10×10, con una
 * posición inicial distinta: el ejército convencional completo de cada
 * bando, repartido en dos bloques de 2×4 por las cuatro esquinas reales del
 * tablero, en vez de extendido por las dos filas de siempre. Mismo
 * agrupamiento que Ajedrez Esquinas, pero en las esquinas de un tablero más
 * grande: las columnas centrales (2 a 7) quedan vacías, más despejadas que
 * las cuatro columnas centrales de Ajedrez Esquinas.
 *
 * Ninguna regla cambia: es jaque, jaque mate y ahogado exactamente como en
 * Ajedrez Clásico —incluido el avance de dos casillas del peón sin mover y
 * la coronación en la fila más lejana del propio bando, que
 * `ajedrez-estandar.js` calcula a partir del tablero en vez de asumir uno de
 * 8×8 (ver el `design.md` de este change)—. Ninguna torre queda en la fila
 * base de ningún bando —cada una está en la segunda fila de su esquina—, así
 * que el enroque nunca está disponible acá: `destinosDeEnroque` busca la
 * torre en la fila exacta del rey y nunca la encuentra.
 *
 * Las casillas exactas son una decisión de este change, no un dato relevado:
 * ver el `design.md` de `rincon-ajedrez` por qué se eligieron así.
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

const ANCHO = 10;
const ALTO = 10;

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
 * `filaFondo` es la fila base del bando (0 para Blancas, 9 para Negras) y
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
    ...bloqueDeEsquina(bando, [ANCHO - 1, ANCHO - 2], filaFondo, hacia, ['REY', 'CABALLO']),
  ];
}

const POSICION_INICIAL_RINCON = Object.freeze([
  ...piezasDe('BLANCO', 0, 1),
  ...piezasDe('NEGRO', ALTO - 1, -1),
]);

export const VARIANTE_RINCON_AJEDREZ = Object.freeze({
  id: 'RINCON_AJEDREZ',
  ancho: ANCHO,
  alto: ALTO,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_RINCON,
  condicionDeVictoria,
});

/** Arma Rincón Ajedrez en su posición inicial agrupada en las cuatro esquinas del tablero de 10×10. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_RINCON_AJEDREZ);
}
