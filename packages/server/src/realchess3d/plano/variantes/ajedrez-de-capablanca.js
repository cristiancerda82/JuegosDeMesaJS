/**
 * Ajedrez de Capablanca: la revisión final que promovió José Raúl Capablanca,
 * un tablero de 10×8 —más ancho que el ajedrez clásico, mismo alto— con dos
 * piezas nuevas: el Arzobispo (alfil + caballo) y el Canciller (torre +
 * caballo). Todo lo demás —jaque, jaque mate, ahogado, captura al paso y
 * coronación— es el ajedrez estándar de siempre, heredado entero de
 * `ajedrez-estandar.js`, salvo el enroque: acá el rey se mueve tres casillas
 * en vez de dos, la única regla que de verdad cambia (ver el `design.md` de
 * este change, que generaliza esa distancia en el motor compartido en vez de
 * copiarlo entero).
 *
 * El Arzobispo y el Canciller no necesitan ningún primitivo nuevo: su
 * movimiento es la unión literal de dos generadores ya cargados —alfil y
 * caballo, torre y caballo—, consultados a través de `PIEZAS`, que es donde
 * el motor ya busca el movimiento de cada tipo.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES as CORONACIONES_ESTANDAR, FILA_INICIAL_PEON, PIEZAS as PIEZAS_ESTANDAR,
  condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque, jugadasLegalesDe, jugar, piezaEn,
  sePuede,
} from './ajedrez-estandar.js';

export {
  coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

/** El Arzobispo (alfil + caballo) y el Canciller (torre + caballo): la unión literal de dos generadores ya cargados. */
export const PIEZAS = Object.freeze({
  ...PIEZAS_ESTANDAR,
  ARZOBISPO: (c) => [...PIEZAS_ESTANDAR.ALFIL(c), ...PIEZAS_ESTANDAR.CABALLO(c)],
  CANCILLER: (c) => [...PIEZAS_ESTANDAR.TORRE(c), ...PIEZAS_ESTANDAR.CABALLO(c)],
});

/** Dama, Canciller y Arzobispo primero —las piezas fuertes—, después las cuatro de siempre. */
export const CORONACIONES = Object.freeze(['DAMA', 'CANCILLER', 'ARZOBISPO', ...CORONACIONES_ESTANDAR.slice(1)]);

const FILA_BASE = Object.freeze({ BLANCO: 0, NEGRO: 7 });
const ANCHO = 10;
const ALTO = 8;

/** La fila base de la revisión final de Capablanca: Torre, Caballo, Arzobispo, Alfil, Dama, Rey, Alfil, Canciller, Caballo, Torre. */
const ORDEN_PRIMERA_FILA = Object.freeze(['TORRE', 'CABALLO', 'ARZOBISPO', 'ALFIL', 'DAMA', 'REY', 'ALFIL', 'CANCILLER', 'CABALLO', 'TORRE']);

function filaBaseDe(bando) {
  return ORDEN_PRIMERA_FILA.map((tipo, columna) => ({ tipo, bando, columna, fila: FILA_BASE[bando], seMovio: false }));
}
function filaDePeonesDe(bando) {
  return Array.from({ length: ANCHO }, (_, columna) => (
    { tipo: 'PEON', bando, columna, fila: FILA_INICIAL_PEON[bando], seMovio: false }
  ));
}

/** La posición inicial: 40 piezas, veinte por bando. */
export const POSICION_INICIAL = Object.freeze([
  ...filaBaseDe('BLANCO'), ...filaDePeonesDe('BLANCO'),
  ...filaDePeonesDe('NEGRO'), ...filaBaseDe('NEGRO'),
]);

export const VARIANTE_AJEDREZ_DE_CAPABLANCA = Object.freeze({
  id: 'AJEDREZ_DE_CAPABLANCA',
  ancho: ANCHO,
  alto: ALTO,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  distanciaDeEnroque: 3,
  condicionDeVictoria,
});

/** Arma Ajedrez de Capablanca en su posición inicial. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_DE_CAPABLANCA);
}
