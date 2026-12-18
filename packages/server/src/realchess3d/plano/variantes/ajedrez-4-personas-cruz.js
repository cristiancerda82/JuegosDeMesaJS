/**
 * Ajedrez para Cuatro Personas: el ajedrez de cuatro jugadores libre —sin
 * alianzas, cada quien por su cuenta—, en un tablero con forma de cruz: un
 * cuadrado central de 8×8 con un brazo de 8×3 en cada lado, uno por ejército.
 * El tablero, la posición inicial de chess.com, el orden de turno (Rojo, Azul,
 * Amarillo, Verde, en el sentido de las agujas del reloj), el peón con su
 * doble paso y su captura al paso, y el enroque por la fila trasera de cada
 * brazo vienen de `cruz-de-cuatro.js`, compartido con los otros dos ajedreces
 * de la cruz.
 *
 * Es la modalidad que la fuente ofrece para jugar sin anotar puntos: no hay
 * jaque ni jaque mate, el rey se captura como cualquier otra pieza, y gana el
 * último bando que conserva el suyo. Torre, alfil, dama y caballo se mueven
 * exactamente como en ajedrez clásico —se reutilizan los generadores de
 * `ajedrez-estandar.js`, que no tienen ninguna lógica de jaque adentro—. El
 * rey, `REY_4_PERSONAS`, salta igual que el rey clásico, y necesita su propio
 * tipo porque acá sí se captura: `REY`, en el resto del catálogo, es una cota
 * alta intocable para la CPU. Como no hay jaque, el enroque sólo pide que ni
 * el rey ni las casillas que recorre estén amenazadas por ninguna pieza rival.
 * El peón corona solo, en dama, en su octava fila, en el medio del tablero.
 *
 * Como `plano/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { PIEZAS as PIEZAS_ESTANDAR } from './ajedrez-estandar.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezasReemplazando, siguienteBando,
} from '../partida.js';
import {
  ALTO, ANCHO, BANDOS_DE_LA_CRUZ, alPasoTrasJugada, amenazaDePeon, avanceDe, crearPeonDeLaCruz, destinosDeEnroque,
  esAgujero, filaDeAvance, piezasTrasJugadaEnLaCruz, posicionInicialDeLaCruz,
} from './cruz-de-cuatro.js';

const BANDOS = BANDOS_DE_LA_CRUZ;

const PIEZAS = Object.freeze({
  TORRE: PIEZAS_ESTANDAR.TORRE,
  ALFIL: PIEZAS_ESTANDAR.ALFIL,
  DAMA: PIEZAS_ESTANDAR.DAMA,
  CABALLO: PIEZAS_ESTANDAR.CABALLO,
  REY_4_PERSONAS: PIEZAS_ESTANDAR.REY,
  PEON: crearPeonDeLaCruz(),
});

const POSICION_INICIAL = Object.freeze(posicionInicialDeLaCruz('REY_4_PERSONAS'));

const esRey = (pieza) => pieza.tipo === 'REY_4_PERSONAS';

// -------------------------------------------------------- turno, rey y victoria
function reyVivo(piezas, bando) {
  return piezas.some((pieza) => esRey(pieza) && pieza.bando === bando);
}

/**
 * El siguiente bando con rey en la rueda, saltando a los eliminados. En una partida real esto siempre encuentra
 * uno: `condicionDeVictoria` ya termina la partida apenas queda un solo rey.
 */
function siguienteBandoActivo(partida) {
  let bando = siguienteBando(partida.variante, partida.turno);
  for (let vueltas = 0; vueltas < BANDOS.length; vueltas += 1) {
    if (reyVivo(partida.piezas, bando)) return bando;
    bando = siguienteBando(partida.variante, bando);
  }
  throw new RangeError('Ajedrez para Cuatro Personas: no queda ningún bando activo al que pasarle el turno.');
}

function condicionDeVictoria(partida) {
  const vivos = BANDOS.filter((bando) => reyVivo(partida.piezas, bando));
  if (vivos.length > 1) return { acabada: false, ganador: null };
  return { acabada: true, ganador: vivos[0] ?? null };
}

// -------------------------------------------------------------------- jugar
/** Si alguna pieza de otro bando amenaza `casilla`: el peón, en sus diagonales-adelante aunque estén vacías. */
function amenazadaPorOtro(partida, casilla, bando) {
  const sinAlPaso = { ...partida, alPaso: null };
  return partida.piezas.some((pieza) => pieza.bando !== bando
    && (pieza.tipo === 'PEON' ? amenazaDePeon(pieza) : jugadasDe(sinAlPaso, pieza))
      .some((c) => c.columna === casilla.columna && c.fila === casilla.fila));
}

export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada) return [];
  const jugadas = [...jugadasDe(partida, pieza)];
  if (esRey(pieza)) jugadas.push(...destinosDeEnroque(partida, pieza, (c) => amenazadaPorOtro(partida, c, pieza.bando)));
  return jugadas;
}

/** Mueve `pieza` a `destino`: captura (también al paso), enroque, coronación automática en dama y el final. */
export function jugar(partida, pieza, destino) {
  let piezas = piezasTrasJugadaEnLaCruz(partida, pieza, destino, esRey);
  if (pieza.tipo === 'PEON' && avanceDe(pieza.bando, destino) === filaDeAvance(pieza.bando, 8)) {
    piezas = piezasReemplazando(piezas, pieza.id, { tipo: 'DAMA' });
  }
  const turno = siguienteBandoActivo({ ...partida, piezas });
  const provisional = {
    ...partida, piezas, turno, alPaso: alPasoTrasJugada(pieza, destino), coronando: null,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

export const VARIANTE_AJEDREZ_4_PERSONAS_CRUZ = Object.freeze({
  id: 'AJEDREZ_4_PERSONAS_CRUZ',
  ancho: ANCHO,
  alto: ALTO,
  bandos: BANDOS,
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  esAgujero,
  condicionDeVictoria,
});

export function crearPartida() {
  return { ...crearPartidaGenerica(VARIANTE_AJEDREZ_4_PERSONAS_CRUZ), alPaso: null, coronando: null };
}

/** Sin jaque: siempre `false`, para que `main-plano.js` no necesite ninguna rama nueva ahí. */
export function enJaque() {
  return false;
}
export const CORONACIONES = Object.freeze([]);
/** La coronación es automática, dentro de `jugar`: esto nunca debería llamarse. */
export function coronar() {
  throw new Error('Ajedrez para Cuatro Personas corona en dama automáticamente, nunca por elección.');
}
export { piezaEn } from '../partida.js';
