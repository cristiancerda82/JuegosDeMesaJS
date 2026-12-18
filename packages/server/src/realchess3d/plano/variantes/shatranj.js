/**
 * Shatranj: el antecesor persa y árabe del ajedrez moderno, de la época del
 * Imperio sasánida. Un tablero de 8×8: Blancas lleva en la primera fila, de a1
 * a h1, torre, caballo, pil, shah, ferz, pil, caballo y torre, y ocho peones en
 * la segunda; Negras es el espejo vertical, en las mismas columnas —el shah
 * negro frente al blanco, en la columna d, y el ferz negro frente al blanco,
 * en la e—.
 *
 * Dos piezas no existen en el ajedrez moderno: el **ferz**, que se mueve una
 * sola casilla en diagonal, y el **pil** —el elefante—, que se mueve dos
 * casillas en diagonal saltando por encima de la del medio, sin que le
 * importe qué haya ahí. `casillasDeSalto` ya ignora lo intermedio y sólo mira
 * el destino, así que basta con darle los desplazamientos de dos casillas: con
 * esos cuatro fijos, cada pil sólo alcanza un octavo de las casillas del
 * tablero, y dos pil nunca pueden capturarse entre sí. El shah, la torre y el
 * caballo se mueven como el rey, la torre y el caballo del ajedrez.
 *
 * El peón avanza una sola casilla, también en la primera jugada, y no hay
 * captura al paso ni enroque: peones y shah salen con `seMovio: true`, el
 * mismo truco de `mini-ajedrez.js`. Un peón que llega a la última fila corona
 * en ferz, sin elegir: `jugar` envuelve al del motor estándar y aplica la
 * coronación sola, así que la partida nunca queda a la espera de una
 * elección.
 *
 * El final es propio, no el del ajedrez: el jaque mate gana; dejar ahogado al
 * rival también gana —no es tablas—; y dejar al rival con sólo el shah
 * («rey desnudo») gana, salvo que ese rival pueda capturar en el acto la
 * única pieza —sin el shah— que le queda a quien lo desnudó, caso en el que
 * la partida sigue. `motivoDelFinal` deja el porqué para el cartel.
 */

import {
  PIEZAS as PIEZAS_ESTANDAR, coronarPieza, crearPartidaEstandar, enJaque, jugadasLegalesDe, jugar as jugarEstandar,
  piezaEn, sePuede,
} from './ajedrez-estandar.js';
import { casillasDeSalto } from '../saltos.js';
import { siguienteBando } from '../partida.js';

const DIAGONALES_DE_UNA = Object.freeze([[1, 1], [1, -1], [-1, 1], [-1, -1]]);
const DIAGONALES_DE_DOS = Object.freeze([[2, 2], [2, -2], [-2, 2], [-2, -2]]);

const PIEZAS = Object.freeze({
  TORRE: PIEZAS_ESTANDAR.TORRE,
  CABALLO: PIEZAS_ESTANDAR.CABALLO,
  REY: PIEZAS_ESTANDAR.REY,
  PEON: PIEZAS_ESTANDAR.PEON,
  FERZ: (c) => casillasDeSalto(c.tablero, c.piezaEn, c.origen, DIAGONALES_DE_UNA, c.bando),
  PIL: (c) => casillasDeSalto(c.tablero, c.piezaEn, c.origen, DIAGONALES_DE_DOS, c.bando),
});

const FILA_TRASERA = Object.freeze(['TORRE', 'CABALLO', 'PIL', 'REY', 'FERZ', 'PIL', 'CABALLO', 'TORRE']);

function filaDe(bando, fila) {
  return FILA_TRASERA.map((tipo, columna) => ({
    tipo, bando, columna, fila, seMovio: tipo === 'REY',
  }));
}
function peonesDe(bando, fila) {
  return Array.from({ length: 8 }, (_, columna) => ({
    tipo: 'PEON', bando, columna, fila, seMovio: true,
  }));
}

const POSICION_INICIAL = Object.freeze([
  ...filaDe('BLANCO', 0), ...peonesDe('BLANCO', 1),
  ...peonesDe('NEGRO', 6), ...filaDe('NEGRO', 7),
]);

/** Si a `bando` sólo le queda el shah sobre el tablero. */
function soloElShah(piezas, bando) {
  return piezas.every((pieza) => pieza.bando !== bando || pieza.tipo === 'REY');
}

/** La única pieza de `bando` que no es el shah, o `null` si no hay exactamente una. */
function unicaPiezaSinShah(piezas, bando) {
  const otras = piezas.filter((pieza) => pieza.bando === bando && pieza.tipo !== 'REY');
  return otras.length === 1 ? otras[0] : null;
}

function shahDe(piezas, bando) {
  return piezas.find((pieza) => pieza.bando === bando && pieza.tipo === 'REY');
}

/**
 * El final de Shatranj: jaque mate y ahogado ganan los dos —a diferencia del
 * ajedrez, el ahogado no es tablas—, y dejar al rival con sólo el shah
 * («rey desnudo») también gana, salvo que ese rival pueda capturar en esa
 * misma jugada la última pieza —sin el shah— que le queda a quien lo dejó
 * así, caso en el que la partida sigue.
 */
function condicionDeVictoria(partida) {
  const bando = partida.turno;
  const rival = siguienteBando(partida.variante, bando);
  if (soloElShah(partida.piezas, bando) && soloElShah(partida.piezas, rival)) {
    return { acabada: true, ganador: null };
  }
  const tieneJugadas = partida.piezas.some(
    (pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0,
  );
  if (!tieneJugadas) return { acabada: true, ganador: rival };
  if (soloElShah(partida.piezas, rival)) return { acabada: true, ganador: bando };
  if (soloElShah(partida.piezas, bando)) {
    const unica = unicaPiezaSinShah(partida.piezas, rival);
    const shah = shahDe(partida.piezas, bando);
    const puedeCapturarla = unica !== null
      && jugadasLegalesDe(partida, shah).some((d) => d.columna === unica.columna && d.fila === unica.fila);
    if (!puedeCapturarla) return { acabada: true, ganador: rival };
  }
  return { acabada: false, ganador: null };
}

/** Por qué terminó una partida de Shatranj, para el cartel; `null` mientras sigue. */
function motivoDelFinal(partida) {
  if (!partida.acabada) return null;
  if (partida.ganador === null) return 'los dos reyes desnudos';
  const perdedor = siguienteBando(partida.variante, partida.ganador);
  if (soloElShah(partida.piezas, perdedor) && !soloElShah(partida.piezas, partida.ganador)) return 'rey desnudo';
  return enJaque(partida, perdedor) ? 'jaque mate' : 'rey ahogado';
}

export const VARIANTE_SHATRANJ = Object.freeze({
  id: 'SHATRANJ',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria,
  motivoDelFinal,
});

export const CORONACIONES = Object.freeze(['FERZ']);

/** Arma Shatranj en su posición inicial. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_SHATRANJ);
}

/** Mueve `pieza` a `destino`; si la jugada corona un peón, corona sola en ferz: la partida nunca pregunta. */
export function jugar(partida, pieza, destino) {
  const tras = jugarEstandar(partida, pieza, destino);
  return tras.coronando === null ? tras : coronarPieza(tras, 'FERZ');
}

export {
  enJaque, jugadasLegalesDe, piezaEn, sePuede,
};
