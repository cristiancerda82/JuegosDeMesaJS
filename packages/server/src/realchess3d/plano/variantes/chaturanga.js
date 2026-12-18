/**
 * Chaturanga: el antecesor indio del ajedrez moderno, de donde descienden
 * casi todas las demás variantes de esta familia —Shatranj, Makruk, y más
 * allá xiangqi, janggi, shōgi y sittuyin—. Un tablero de 8×8: Blancas lleva
 * en la primera fila, de a1 a h1, torre, caballo, gaja, mantri, raja, gaja,
 * caballo y torre, y ocho peones en la segunda; Negras lleva en la octava,
 * de a8 a h8, torre, caballo, gaja, raja, mantri, gaja, caballo y torre, y
 * ocho peones en la séptima. El raja y el mantri NO comparten columna entre
 * los dos bandos —la propia fuente lo dice: «the raja do not face each
 * other»—, la misma disposición cruzada que hereda Makruk de esta tradición;
 * el resto de las piezas sí comparte columna, así que las dos filas traseras
 * se escriben literales, sin `crearVarianteMini` ni ningún helper de espejo.
 *
 * Dos piezas no existen en el ajedrez moderno, pero tampoco son nuevas para
 * el catálogo: el **mantri** se mueve una sola casilla en diagonal, «like
 * the ferz in shatranj» según la propia fuente, así que reutiliza ese mismo
 * tipo interno, `FERZ`. El **gaja** —el elefante— tiene tres movimientos
 * distintos documentados en fuentes antiguas; este módulo implementa el de
 * dos casillas en diagonal, saltando la del medio sin que importe qué haya
 * ahí, porque es el que da continuidad directa con el `PIL` del Shatranj ya
 * implementado —esa misma pieza, uno o dos siglos después—; las otras dos
 * variantes históricas (un paso al frente o diagonal, como el khon de
 * Makruk; o dos casillas en ortogonal, el salto «dabbabah») quedan afuera,
 * documentadas en el design de este change. Ni el mantri ni el gaja suman
 * silueta ni valor de CPU nuevos: los de `FERZ` y `PIL` ya están cargados.
 *
 * El raja se mueve como el rey del ajedrez, sin enroque; se coloca con
 * `seMovio: true` para apagarlo sin tocar el motor estándar, el mismo truco
 * que ya usan Shatranj y mini-ajedrez. El peón avanza una sola casilla,
 * también en la primera jugada —sin captura al paso—; se coloca con
 * `seMovio: true` por la misma razón, así que reutiliza el generador
 * `PEON` tal cual, sin ninguna copia propia. Un peón que llega a la última
 * fila del rival —el borde del tablero, igual que el ajedrez clásico y a
 * diferencia de Makruk— corona en mantri, sin elegir: como esa fila SÍ es
 * la que ya calcula `ajedrez-estandar.js`, `jugar` envuelve el `jugarEstandar`
 * del motor, la misma estructura de una línea que usa `shatranj.js`.
 *
 * El final tiene tres reglas propias, ninguna reutilizable tal cual de
 * `ajedrez-estandar.js` ni de `shatranj.js`: el jaque mate gana; dejar al
 * rival con sólo el raja («rey desnudo») también gana, salvo que ese rival
 * pueda desnudar de vuelta en su jugada inmediata siguiente, en cuyo caso la
 * partida sigue —el mismo mecanismo de Shatranj, con sus mismas cuatro
 * funciones auxiliares, renombradas de shah a raja—; y el ahogado —quedarse
 * sin ninguna jugada legal sin estar en jaque— gana para el bando QUE QUEDÓ
 * AHOGADO, la regla opuesta a la de Shatranj (donde también gana, pero para
 * el rival) y a la del ajedrez clásico (donde es tablas), atribuida a
 * al-Adli: «Stalemate was a win for the stalemated player». `motivoDelFinal`
 * deja el porqué para el cartel.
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

// a..h: torre, caballo, gaja, {mantri|raja}, {raja|mantri}, gaja, caballo, torre — el raja y el mantri van
// cruzados entre los dos bandos; el resto comparte columna.
const FILA_BLANCA = Object.freeze(['TORRE', 'CABALLO', 'PIL', 'FERZ', 'REY', 'PIL', 'CABALLO', 'TORRE']);
const FILA_NEGRA = Object.freeze(['TORRE', 'CABALLO', 'PIL', 'REY', 'FERZ', 'PIL', 'CABALLO', 'TORRE']);

function filaTraseraDe(bando, fila, piezas) {
  return piezas.map((tipo, columna) => ({
    tipo, bando, columna, fila, seMovio: tipo === 'REY',
  }));
}
function peonesDe(bando, fila) {
  return Array.from({ length: 8 }, (_, columna) => ({
    tipo: 'PEON', bando, columna, fila, seMovio: true,
  }));
}

const POSICION_INICIAL = Object.freeze([
  ...filaTraseraDe('BLANCO', 0, FILA_BLANCA), ...peonesDe('BLANCO', 1),
  ...peonesDe('NEGRO', 6), ...filaTraseraDe('NEGRO', 7, FILA_NEGRA),
]);

/** Si a `bando` sólo le queda el raja sobre el tablero. */
function soloElRaja(piezas, bando) {
  return piezas.every((pieza) => pieza.bando !== bando || pieza.tipo === 'REY');
}

/** La única pieza de `bando` que no es el raja, o `null` si no hay exactamente una. */
function unicaPiezaSinRaja(piezas, bando) {
  const otras = piezas.filter((pieza) => pieza.bando === bando && pieza.tipo !== 'REY');
  return otras.length === 1 ? otras[0] : null;
}

function rajaDe(piezas, bando) {
  return piezas.find((pieza) => pieza.bando === bando && pieza.tipo === 'REY');
}

/**
 * El final de Chaturanga: el jaque mate gana; dejar al rival con sólo el
 * raja («rey desnudo») también gana, salvo que ese rival pueda desnudar de
 * vuelta en su misma jugada, caso en el que la partida sigue; y el ahogado
 * —sin jugada legal y sin jaque— gana para el bando que se quedó ahogado,
 * al revés que Shatranj y que Ajedrez Clásico.
 */
function condicionDeVictoria(partida) {
  const bando = partida.turno;
  const rival = siguienteBando(partida.variante, bando);
  if (soloElRaja(partida.piezas, bando) && soloElRaja(partida.piezas, rival)) {
    return { acabada: true, ganador: null };
  }
  const tieneJugadas = partida.piezas.some(
    (pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0,
  );
  if (!tieneJugadas) {
    return { acabada: true, ganador: enJaque(partida, bando) ? rival : bando };
  }
  if (soloElRaja(partida.piezas, rival)) return { acabada: true, ganador: bando };
  if (soloElRaja(partida.piezas, bando)) {
    const unica = unicaPiezaSinRaja(partida.piezas, rival);
    const raja = rajaDe(partida.piezas, bando);
    const puedeCapturarla = unica !== null
      && jugadasLegalesDe(partida, raja).some((d) => d.columna === unica.columna && d.fila === unica.fila);
    if (!puedeCapturarla) return { acabada: true, ganador: rival };
  }
  return { acabada: false, ganador: null };
}

/** Por qué terminó una partida de Chaturanga, para el cartel; `null` mientras sigue. */
function motivoDelFinal(partida) {
  if (!partida.acabada) return null;
  if (partida.ganador === null) return 'los dos rajás desnudos';
  const perdedor = siguienteBando(partida.variante, partida.ganador);
  if (soloElRaja(partida.piezas, perdedor) && !soloElRaja(partida.piezas, partida.ganador)) return 'rajá desnudo';
  if (partida.turno === partida.ganador) return 'ahogado';
  return 'jaque mate';
}

export const VARIANTE_CHATURANGA = Object.freeze({
  id: 'CHATURANGA',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria,
  motivoDelFinal,
});

export const CORONACIONES = Object.freeze(['FERZ']);

/** Arma Chaturanga en su posición inicial. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_CHATURANGA);
}

/** Mueve `pieza` a `destino`; si la jugada corona un peón, corona sola en mantri: la partida nunca pregunta. */
export function jugar(partida, pieza, destino) {
  const tras = jugarEstandar(partida, pieza, destino);
  return tras.coronando === null ? tras : coronarPieza(tras, 'FERZ');
}

export {
  enJaque, jugadasLegalesDe, piezaEn, sePuede,
};
