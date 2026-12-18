/**
 * Ajedrez para Cuatro Jugadores (por equipos): la mitad "por parejas" del
 * mismo ajedrez de cuatro jugadores en tablero en cruz que ya implementa
 * `ajedrez-4-personas-cruz.js` (el modo libre) —mismo tablero, misma posición
 * de chess.com—, pero, como dice el catálogo, sin enroque ni captura al paso
 * (y por eso tampoco doble paso del peón, que sin captura al paso sólo
 * sirve para esquivar al peón rival), y con dos alianzas fijas en vez de
 * "cada uno por su cuenta": Rojo (abajo)
 * con Amarillo (arriba), Azul (izquierda) con Verde (derecha) —los brazos
 * opuestos, como en el modo por equipos de chess.com—. Nadie puede capturar
 * las piezas de su compañero.
 *
 * La diferencia real está en cuándo termina la partida: acá alcanza con
 * capturar UN solo rey, no hace falta capturar a los dos de un mismo equipo.
 * Como la captura decisiva sólo se puede identificar mirando qué pieza se
 * movió —no sólo qué piezas quedan—, esta variante resuelve el final dentro
 * de `jugar`, antes del camino genérico, en vez de delegarlo entero a
 * `condicionDeVictoria` (mismo patrón que la esquina de escape del rey en
 * Hnefatafl). El rey nuevo, `REY_EQUIPOS`, necesita su propio tipo —y su
 * propia cota alta de CPU, como `REY`, porque perderlo termina la partida
 * entera de inmediato, a diferencia de `REY_4_PERSONAS`, que sólo elimina a
 * uno de cuatro jugadores independientes—.
 *
 * La coronación también cambia de lugar: en la fila once de cada bando, no
 * en la octava del modo libre.
 *
 * Como `plano/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { PIEZAS as PIEZAS_ESTANDAR } from './ajedrez-estandar.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezasReemplazando, siguienteBando,
} from '../partida.js';
import {
  ALTO, ANCHO, BANDOS_DE_LA_CRUZ, avanceDe, crearPeonDeLaCruz, esAgujero, filaDeAvance, piezaCapturada,
  piezasTrasJugadaEnLaCruz, posicionInicialDeLaCruz,
} from './cruz-de-cuatro.js';

const BANDOS = BANDOS_DE_LA_CRUZ;

/** El aliado de cada bando: el brazo opuesto de la cruz. El servidor de salas lo usa para dar la victoria a los dos. */
export const ALIADO = Object.freeze({
  ROJO: 'AMARILLO', AMARILLO: 'ROJO', AZUL: 'VERDE', VERDE: 'AZUL',
});

/** Si `bando` puede capturar a `ocupante`: de otro bando y no de su compañero. */
const esRival = (ocupante, bando) => ocupante.bando !== bando && ALIADO[bando] !== ocupante.bando;

/** Nombres en plural, sólo para nombrar al aliado en el cartel del final (ver `motivoDelFinal`). */
const NOMBRE_DE_BANDO = Object.freeze({
  AMARILLO: 'Amarillas', AZUL: 'Azules', ROJO: 'Rojas', VERDE: 'Verdes',
});

const PIEZAS = Object.freeze({
  TORRE: PIEZAS_ESTANDAR.TORRE,
  ALFIL: PIEZAS_ESTANDAR.ALFIL,
  DAMA: PIEZAS_ESTANDAR.DAMA,
  CABALLO: PIEZAS_ESTANDAR.CABALLO,
  REY_EQUIPOS: PIEZAS_ESTANDAR.REY,
  PEON: crearPeonDeLaCruz(esRival, { doblePaso: false }),
});

const POSICION_INICIAL = Object.freeze(posicionInicialDeLaCruz('REY_EQUIPOS'));

/** Sin enroque: ninguna jugada del rey es un enroque, así que la torre nunca se mueve con él. */
const NINGUN_REY_ENROCA = () => false;

// -------------------------------------------------------------------- jugar
/** Las candidatas del generador, salvo las que caen sobre una pieza del compañero. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada) return [];
  return jugadasDe(partida, pieza).filter((destino) => {
    const ocupante = partida.piezas.find((p) => p.columna === destino.columna && p.fila === destino.fila);
    return ocupante === undefined || esRival(ocupante, pieza.bando);
  });
}

/**
 * Mueve `pieza` a `destino`. Si captura un `REY_EQUIPOS` rival, la partida termina ahí mismo: el bando que
 * capturó gana, junto con su aliado. Si no, aplica la coronación automática en dama (fila once) y sigue.
 */
export function jugar(partida, pieza, destino) {
  const capturada = piezaCapturada(partida, pieza, destino);
  let piezas = piezasTrasJugadaEnLaCruz(partida, pieza, destino, NINGUN_REY_ENROCA);
  if (pieza.tipo === 'PEON' && avanceDe(pieza.bando, destino) === filaDeAvance(pieza.bando, 11)) {
    piezas = piezasReemplazando(piezas, pieza.id, { tipo: 'DAMA' });
  }
  if (capturada !== null && capturada.tipo === 'REY_EQUIPOS') {
    return {
      ...partida, piezas, coronando: null, acabada: true, ganador: pieza.bando,
    };
  }
  const turno = siguienteBando(partida.variante, partida.turno);
  return {
    ...partida, piezas, turno, coronando: null, acabada: false, ganador: null,
  };
}

/**
 * De respaldo, para cualquier partida armada a mano fuera de `jugar` (pruebas, por ejemplo): si a algún bando le
 * falta el rey, gana el primer bando —en el orden de siempre— del equipo contrario. `jugar` ya resuelve el caso
 * real con precisión, porque conoce qué pieza hizo la captura; esto es sólo una aproximación razonable para
 * cuando esa información ya no está disponible.
 */
function reyVivo(piezas, bando) {
  return piezas.some((pieza) => pieza.tipo === 'REY_EQUIPOS' && pieza.bando === bando);
}
function condicionDeVictoria(partida) {
  const reyFaltante = BANDOS.find((bando) => !reyVivo(partida.piezas, bando));
  if (reyFaltante === undefined) return { acabada: false, ganador: null };
  const equipoDelFaltante = new Set([reyFaltante, ALIADO[reyFaltante]]);
  const ganador = BANDOS.find((bando) => !equipoDelFaltante.has(bando));
  return { acabada: true, ganador };
}

/** Nombra también al aliado del bando ganador: el cartel dice "Ganan <bando>: en pareja con <aliado>." */
function motivoDelFinal(partida) {
  if (partida.ganador === null) return null;
  return `en pareja con ${NOMBRE_DE_BANDO[ALIADO[partida.ganador]]}`;
}

export const VARIANTE_AJEDREZ_4_JUGADORES_EQUIPOS = Object.freeze({
  id: 'AJEDREZ_4_JUGADORES_EQUIPOS',
  ancho: ANCHO,
  alto: ALTO,
  bandos: BANDOS,
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  esAgujero,
  condicionDeVictoria,
  motivoDelFinal,
});

export function crearPartida() {
  return { ...crearPartidaGenerica(VARIANTE_AJEDREZ_4_JUGADORES_EQUIPOS), coronando: null };
}

/** Sin jaque: siempre `false`, para que `main-plano.js` no necesite ninguna rama nueva ahí. */
export function enJaque() {
  return false;
}
export const CORONACIONES = Object.freeze([]);
/** La coronación es automática, dentro de `jugar`: esto nunca debería llamarse. */
export function coronar() {
  throw new Error('Ajedrez para Cuatro Jugadores por equipos corona en dama automáticamente, nunca por elección.');
}
export { piezaEn } from '../partida.js';
