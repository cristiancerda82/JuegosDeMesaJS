/**
 * Juego de Ajedrez para 4 Jugadores: el modo "Free For All" de Chess.com para
 * "Four-player chess" (Wikipedia), en el mismo tablero en cruz de 14×14 y con
 * la misma posición inicial que ya usa `ajedrez-4-personas-cruz.js` —pero con
 * un final completamente distinto—. Esa variante hermana no tiene jaque real
 * (el rey se captura como cualquier pieza, gana el último en pie); acá el
 * jaque y el jaque mate SON reales, el ahogado también elimina —no es una
 * pérdida de turno recuperable, a diferencia de Ajedrez para Tres
 * Jugadores—, y en vez de "gana el último en pie" hay un sistema de puntos
 * propio: por captura, por dar jaque mate, por quedar ahogado (a quien lo
 * sufre y a cada rival todavía activo), y por amenazar con una sola pieza al
 * rey de dos o tres rivales a la vez. Gana quien tenga más puntos cuando
 * queda un solo bando activo, o cuando quedan dos y la diferencia ya es de
 * 21 puntos o más.
 *
 * Las piezas de un bando eliminado quedan en el tablero, «muertas» como dice
 * chess.com: estorban el paso y se pueden capturar —sin dar puntos por eso—,
 * pero ya no amenazan a nadie ni dan jaque, y su dueño nunca vuelve a tener
 * turno.
 *
 * El tablero, la posición de chess.com, el orden de turno (Rojo, Azul,
 * Amarillo, Verde, en el sentido de las agujas del reloj), el peón con su
 * doble paso y su captura al paso, y el enroque por la fila trasera de cada
 * brazo vienen de `cruz-de-cuatro.js`. Torre, alfil, dama, caballo y rey
 * reutilizan los generadores de `ajedrez-estandar.js` tal cual —geometría
 * pura, sin jaque adentro—.
 *
 * Como `plano/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { PIEZAS as PIEZAS_ESTANDAR, reyDe } from './ajedrez-estandar.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezasReemplazando, siguienteBando,
} from '../partida.js';
import {
  ALTO, ANCHO, BANDOS_DE_LA_CRUZ, alPasoTrasJugada, amenazaDePeon, avanceDe, crearPeonDeLaCruz, destinosDeEnroque,
  esAgujero, filaDeAvance, piezaCapturada, piezasTrasJugadaEnLaCruz, posicionInicialDeLaCruz,
} from './cruz-de-cuatro.js';

/** El turno empieza en Rojo y sigue en el sentido de las agujas del reloj, como en chess.com. */
const BANDOS = BANDOS_DE_LA_CRUZ;

const PIEZAS = Object.freeze({
  TORRE: PIEZAS_ESTANDAR.TORRE,
  ALFIL: PIEZAS_ESTANDAR.ALFIL,
  DAMA: PIEZAS_ESTANDAR.DAMA,
  CABALLO: PIEZAS_ESTANDAR.CABALLO,
  REY: PIEZAS_ESTANDAR.REY,
  PEON: crearPeonDeLaCruz(),
});

const POSICION_INICIAL = Object.freeze(posicionInicialDeLaCruz('REY'));

const esRey = (pieza) => pieza.tipo === 'REY';

// ------------------------------------------------------------------- amenazas
/** Lo que amenaza una pieza: igual que sus jugadas, salvo el peón, que amenaza en diagonal aunque esté vacía. */
function casillasAmenazadasPor(partida, pieza) {
  if (pieza.tipo === 'PEON') return amenazaDePeon(pieza);
  return jugadasDe({ ...partida, alPaso: null }, pieza);
}

/** Si `(columna, fila)` está amenazada por alguna pieza viva de un bando distinto de `bando`: las de un eliminado ya no amenazan. */
function estaAtacada(piezas, columna, fila, bando, variante, eliminados) {
  const partidaMinima = { variante, piezas };
  return piezas.some((pieza) => pieza.bando !== bando && !eliminados.includes(pieza.bando)
    && casillasAmenazadasPor(partidaMinima, pieza).some((c) => c.columna === columna && c.fila === fila));
}

function enJaqueConPiezas(piezas, bando, variante, eliminados) {
  const rey = reyDe(piezas, bando);
  if (rey === null) return false;
  return estaAtacada(piezas, rey.columna, rey.fila, bando, variante, eliminados);
}

export function enJaque(partida, bando) {
  return enJaqueConPiezas(partida.piezas, bando, partida.variante, partida.eliminados);
}

// -------------------------------------------------------------- jugadas legales
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada || partida.eliminados.includes(pieza.bando)) return [];
  const candidatas = [...jugadasDe(partida, pieza)];
  if (esRey(pieza)) {
    candidatas.push(...destinosDeEnroque(partida, pieza, (c) => estaAtacada(partida.piezas, c.columna, c.fila, pieza.bando, partida.variante, partida.eliminados)));
  }
  return candidatas.filter((destino) => {
    const piezasTrasLaJugada = piezasTrasJugadaEnLaCruz(partida, pieza, destino, esRey);
    return !enJaqueConPiezas(piezasTrasLaJugada, pieza.bando, partida.variante, partida.eliminados);
  });
}

export function sePuede(partida, pieza, destino) {
  return jugadasLegalesDe(partida, pieza).some((d) => d.columna === destino.columna && d.fila === destino.fila);
}

function tieneJugadas(partida, bando) {
  return partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
}

// -------------------------------------------------------------------- puntaje
/**
 * La tabla de puntos de la fuente (chess.com): peón 1, caballo 3, alfil 5, torre 5, dama 9. Propia de esta
 * variante y separada de `cpu.js` —de hecho no coincide con sus valores genéricos, donde el alfil vale 3, no
 * 5—: es la regla del juego, no la heurística de ninguna CPU.
 */
const PUNTOS_POR_TIPO = Object.freeze({
  PEON: 1, CABALLO: 3, ALFIL: 5, TORRE: 5, DAMA: 9,
});

/** Una dama coronada de un peón vale, al ser capturada, lo mismo que un peón (1), no lo que vale una dama original (9). */
function valorDeCaptura(pieza) {
  if (pieza.tipo === 'DAMA' && pieza.promovida) return 1;
  return PUNTOS_POR_TIPO[pieza.tipo];
}

function sumarPuntos(puntos, bando, cuanto) {
  return { ...puntos, [bando]: puntos[bando] + cuanto };
}

function bandosActivos(eliminados) {
  return BANDOS.filter((bando) => !eliminados.includes(bando));
}

/** Si `piezaQueAmenaza` (ya en su casilla de destino) amenaza al rey de `bandoDelRey`. */
function amenazaAlRey(partida, piezaQueAmenaza, bandoDelRey) {
  const rey = reyDe(partida.piezas, bandoDelRey);
  if (rey === null) return false;
  return casillasAmenazadasPor(partida, piezaQueAmenaza).some((c) => c.columna === rey.columna && c.fila === rey.fila);
}

/** El bono de jaque múltiple: dos reyes activos amenazados a la vez, o los tres otros bandos a la vez. */
function bonoDeJaqueMultiple(cantidadDeReyes, esDama) {
  if (cantidadDeReyes >= 3) return esDama ? 5 : 20;
  if (cantidadDeReyes === 2) return esDama ? 1 : 5;
  return 0;
}

/**
 * Revisa, después de la jugada de `bandoQueMovio`, a cada uno de los otros tres bandos: si alguno de ellos ya
 * no tiene ninguna jugada legal, quedó eliminado por esta jugada —ahora mismo, sin esperar a que le llegue el
 * turno—, porque quién puede mover o no es una función del tablero, no de a quién le toca jugar. Si estaba en
 * jaque es jaque mate, y el crédito es para `bandoQueMovio`, haya pasado por el medio el turno de algún otro
 * bando o no; si no estaba en jaque es ahogado, con sus propios puntos repartidos entre el que lo sufre y cada
 * rival todavía activo.
 */
function procesarEliminaciones(partida, piezas, bandoQueMovio) {
  let { eliminados, puntos } = partida;
  let candidato = siguienteBando(partida.variante, bandoQueMovio);
  for (let vueltas = 0; vueltas < BANDOS.length - 1; vueltas += 1) {
    if (!eliminados.includes(candidato)) {
      const partidaActual = {
        ...partida, piezas, eliminados, puntos,
      };
      if (!tieneJugadas(partidaActual, candidato)) {
        if (enJaqueConPiezas(piezas, candidato, partida.variante, eliminados)) {
          puntos = sumarPuntos(puntos, bandoQueMovio, 20);
        } else {
          puntos = sumarPuntos(puntos, candidato, 20);
          for (const activo of bandosActivos(eliminados)) {
            if (activo !== candidato) puntos = sumarPuntos(puntos, activo, 10);
          }
        }
        eliminados = [...eliminados, candidato];
      }
    }
    candidato = siguienteBando(partida.variante, candidato);
  }
  let turno = siguienteBando(partida.variante, bandoQueMovio);
  for (let vueltas = 0; vueltas < BANDOS.length && eliminados.includes(turno); vueltas += 1) {
    turno = siguienteBando(partida.variante, turno);
  }
  return { turno, eliminados, puntos };
}

/** Un solo bando activo, o dos activos con 21 o más puntos de diferencia: gana quien tenga más puntos. */
function condicionDeVictoria(eliminados, puntos) {
  const activos = bandosActivos(eliminados);
  if (activos.length <= 1) return { acabada: true, ganador: activos[0] ?? null };
  if (activos.length === 2) {
    const [a, b] = activos;
    if (Math.abs(puntos[a] - puntos[b]) >= 21) return { acabada: true, ganador: puntos[a] > puntos[b] ? a : b };
  }
  return { acabada: false, ganador: null };
}

// -------------------------------------------------------------------- jugar
export function jugar(partida, pieza, destino) {
  const capturada = piezaCapturada(partida, pieza, destino);
  let piezas = piezasTrasJugadaEnLaCruz(partida, pieza, destino, esRey);
  let puntos = partida.puntos;
  const alPaso = alPasoTrasJugada(pieza, destino);

  if (capturada !== null && !partida.eliminados.includes(capturada.bando)) {
    puntos = sumarPuntos(puntos, pieza.bando, valorDeCaptura(capturada));
  }

  // Corona en la octava fila de avance, contada desde la propia fila trasera: en el medio del tablero.
  if (pieza.tipo === 'PEON' && avanceDe(pieza.bando, destino) === filaDeAvance(pieza.bando, 8)) {
    piezas = piezasReemplazando(piezas, pieza.id, { tipo: 'DAMA', promovida: true });
  }

  const piezaMovida = piezas.find((p) => p.id === pieza.id);
  const partidaTrasMover = {
    ...partida, piezas, eliminados: partida.eliminados, puntos, alPaso,
  };
  const reyesAmenazados = bandosActivos(partida.eliminados)
    .filter((bando) => bando !== pieza.bando && amenazaAlRey(partidaTrasMover, piezaMovida, bando));
  if (reyesAmenazados.length >= 2) {
    puntos = sumarPuntos(puntos, pieza.bando, bonoDeJaqueMultiple(reyesAmenazados.length, piezaMovida.tipo === 'DAMA'));
  }

  const { turno, eliminados, puntos: puntosFinales } = procesarEliminaciones({ ...partida, puntos, alPaso }, piezas, pieza.bando);
  const provisional = {
    ...partida, piezas, eliminados, puntos: puntosFinales, turno, alPaso, coronando: null,
  };
  const { acabada, ganador } = condicionDeVictoria(eliminados, puntosFinales);
  return { ...provisional, acabada, ganador };
}

/** Por qué terminó la partida, para el cartel: el puntaje final de quien ganó. */
function motivoDelFinal(partida) {
  if (!partida.acabada || partida.ganador === null) return null;
  return `${partida.puntos[partida.ganador]} puntos`;
}

// ------------------------------------------------------------------- variante
export const VARIANTE_AJEDREZ_4_JUGADORES_COMPARTIDO = Object.freeze({
  id: 'AJEDREZ_4_JUGADORES_COMPARTIDO',
  ancho: ANCHO,
  alto: ALTO,
  bandos: BANDOS,
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  esAgujero,
  motivoDelFinal,
});

export const CORONACIONES = Object.freeze([]);
/** La coronación es automática, en dama, dentro de `jugar`: esto nunca debería llamarse. */
export function coronar() {
  throw new Error('Ajedrez para 4 Jugadores corona en dama automáticamente, nunca por elección.');
}

/**
 * Arma Ajedrez para 4 Jugadores en su posición inicial. `controlDe` nunca cambia —acá no hay sinhasana—: existe
 * sólo para que `esControladoPorCPU` de `main-plano.js` pueda usar el mismo camino que ya usa para Chaturaji sin
 * necesitar una rama propia.
 */
export function crearPartida() {
  return {
    ...crearPartidaGenerica(VARIANTE_AJEDREZ_4_JUGADORES_COMPARTIDO),
    eliminados: [],
    alPaso: null,
    puntos: Object.freeze(Object.fromEntries(BANDOS.map((bando) => [bando, 0]))),
    controlDe: Object.freeze(Object.fromEntries(BANDOS.map((bando) => [bando, bando]))),
    coronando: null,
  };
}

export { piezaEn } from '../partida.js';
