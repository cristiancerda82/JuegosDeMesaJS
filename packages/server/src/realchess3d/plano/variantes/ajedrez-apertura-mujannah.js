/**
 * Ajedrez Apertura Mujannah: el ajedrez estándar completo —de
 * `ajedrez-estandar.js`, igual que `ajedrez-clasico.js`— que no arranca en la
 * posición habitual sino en una tabiya fija, como si ya se hubieran jugado
 * varias jugadas de apertura. Es una reconstrucción simplificada de la
 * Mujannah del shatranj, no una transcripción de una fuente primaria:
 *
 * - los peones de las columnas b y g avanzan dos casillas;
 * - los peones de las columnas c y f avanzan una casilla;
 * - los caballos de b y g saltan a la columna de la torre vecina —a3 y h3
 *   para Blancas, a6 y h6 para Negras—, la única casilla libre que les queda
 *   una vez adelantados los peones de c y f.
 *
 * Todo lo que ya «se jugó» sale con `seMovio: true`: `movimientoDePeon` decide
 * el doble avance por `!pieza.seMovio`, no por la fila, y ese es el único
 * cambio que hace falta para que los peones adelantados no tengan un doble
 * avance de más. El resto del ejército queda en su casilla de siempre.
 *
 * Sólo cambia la posición inicial: el rey y las torres de cada bando no se
 * mueven, así que el enroque sigue disponible sin ningún cambio de código
 * —`destinosDeEnroque` sólo mira al rey, la torre y las casillas entre ambos—.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  AVANCE, CORONACIONES, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque,
  jugadasLegalesDe, jugar, piezaEn, POSICION_INICIAL_ESTANDAR, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, condicionDeVictoria, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

/** Cuántas casillas avanza el peón de cada columna en la tabiya; las demás columnas no se mueven. */
const AVANCE_DE_PEON = Object.freeze({ 1: 2, 2: 1, 5: 1, 6: 2 });

/** A qué columna salta el caballo de cada columna: al lado de la torre vecina. */
const COLUMNA_DEL_CABALLO = Object.freeze({ 1: 0, 6: 7 });

function desarrollar(datos) {
  if (datos.tipo === 'PEON' && datos.columna in AVANCE_DE_PEON) {
    return { ...datos, fila: datos.fila + AVANCE_DE_PEON[datos.columna] * AVANCE[datos.bando], seMovio: true };
  }
  if (datos.tipo === 'CABALLO') {
    return {
      ...datos, columna: COLUMNA_DEL_CABALLO[datos.columna], fila: datos.fila + 2 * AVANCE[datos.bando], seMovio: true,
    };
  }
  return datos;
}

const POSICION_INICIAL_MUJANNAH = Object.freeze(POSICION_INICIAL_ESTANDAR.map(desarrollar));

export const VARIANTE_AJEDREZ_APERTURA_MUJANNAH = Object.freeze({
  id: 'AJEDREZ_APERTURA_MUJANNAH',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_MUJANNAH,
  condicionDeVictoria,
});

/** Arma Apertura Mujannah en su tabiya: peones b, c, f y g adelantados y los caballos desarrollados. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_APERTURA_MUJANNAH);
}
