/**
 * Hiashatar: la variante mongola de ajedrez en tablero ampliado de 10×10.
 * Casi todas las piezas son las del ajedrez clásico con otro nombre —rey,
 * dama, alfil, caballo y torre se mueven exactamente igual, sin enroque—;
 * se reescriben acá, con los primitivos de `rayos.js`/`saltos.js`, en vez de
 * importarlas de `ajedrez-estandar.js`, para no heredar el enroque ni la
 * captura al paso, ninguno de los dos aplicable acá —mismo criterio que ya
 * usaron Xiangqi, Shatranj y Makruk—.
 *
 * El peón avanza 1, 2 o 3 casillas en su propio primer movimiento —no sólo
 * dos, y no sólo el de dama o el de rey, como en el Shatar del que viene
 * esta variante—; después, una sola casilla, como siempre. Captura en
 * diagonal-adelante de una sola casilla, sin cambios. Al llegar a la última
 * fila corona a dama, sin ninguna elección.
 *
 * La pieza propia de esta variante es el Guardaespaldas: se mueve como una
 * dama de corto alcance —máximo dos casillas—, y proyecta una zona sobre
 * las ocho casillas a un paso de rey de distancia suyo, de cualquier
 * bando. Una pieza que desliza —torre, alfil, dama, el propio
 * Guardaespaldas, o el avance inicial del peón— y cuyo camino pasa por una
 * casilla de esa zona se detiene ahí mismo, sin poder seguir más allá,
 * aunque la casilla esté vacía y el camino siguiera despejado; una pieza ya
 * parada en una casilla de la zona sólo puede moverse una casilla, en
 * cualquier dirección, aunque normalmente llegara más lejos. El caballo
 * —salta, no desliza— no se ve afectado por ninguna zona: forzarle "como
 * máximo una casilla" lo inmovilizaría del todo, ya que ningún salto suyo
 * es de una sola casilla.
 *
 * Las cuatro piezas deslizantes (torre, alfil, dama, Guardaespaldas) y el
 * avance del peón comparten un único punto de paso para esta regla:
 * `rayoConZona`, en vez de reimplementar el freno de zona cuatro o cinco
 * veces.
 */

import { dentroDelTablero } from '../tablero.js';
import {
  DIAGONALES, RECTAS, RECTAS_Y_DIAGONALES,
} from '../rayos.js';
import { casillasDeSalto, PASOS_DE_REY, SALTOS_DE_CABALLO } from '../saltos.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezasReemplazando, piezasSinLaDe, siguienteBando,
} from '../partida.js';

const ANCHO = 10;
const ALTO = 10;
const AVANCE = Object.freeze({ BLANCO: 1, NEGRO: -1 });
const FILA_CORONACION = Object.freeze({ BLANCO: ALTO - 1, NEGRO: 0 });

// -------------------------------------------------------- la zona del Guardaespaldas
/** La unión de las ocho casillas a un paso de rey de cada Guardaespaldas del tablero, de cualquier bando. */
function casillasBajoZona(piezas) {
  const zona = new Set();
  for (const pieza of piezas) {
    if (pieza.tipo !== 'GUARDAESPALDAS') continue;
    for (const [dc, df] of PASOS_DE_REY) {
      zona.add(`${pieza.columna + dc},${pieza.fila + df}`);
    }
  }
  return zona;
}

/**
 * Un rayo consciente de la zona: recorre cada dirección hasta `pasoMaximo` pasos —o 1, si el propio origen ya
 * está bajo zona—, deteniéndose ante la primera pieza del camino (capturándola si es rival), y deteniéndose
 * también, sin seguir más allá en esa dirección, apenas entra a una casilla bajo zona —aunque esté vacía y el
 * camino siguiera despejado—.
 */
function rayoConZona(tablero, piezaEn, origen, direcciones, bando, pasoMaximo, zona) {
  const resultado = [];
  const limite = zona.has(`${origen.columna},${origen.fila}`) ? 1 : pasoMaximo;
  for (const [dc, df] of direcciones) {
    for (let paso = 1; paso <= limite; paso += 1) {
      const columna = origen.columna + dc * paso;
      const fila = origen.fila + df * paso;
      if (!dentroDelTablero(tablero, columna, fila)) break;
      const ocupante = piezaEn(columna, fila);
      if (ocupante !== null) {
        if (ocupante.bando !== bando) resultado.push({ columna, fila });
        break;
      }
      resultado.push({ columna, fila });
      if (zona.has(`${columna},${fila}`)) break;
    }
  }
  return resultado;
}

// -------------------------------------------------------------------- piezas
function torre(c) {
  return rayoConZona(c.tablero, c.piezaEn, c.origen, RECTAS, c.bando, Infinity, casillasBajoZona(c.partida.piezas));
}
function alfil(c) {
  return rayoConZona(c.tablero, c.piezaEn, c.origen, DIAGONALES, c.bando, Infinity, casillasBajoZona(c.partida.piezas));
}
function dama(c) {
  return rayoConZona(c.tablero, c.piezaEn, c.origen, RECTAS_Y_DIAGONALES, c.bando, Infinity, casillasBajoZona(c.partida.piezas));
}
/**
 * Una dama de corto alcance: las mismas ocho direcciones, como máximo dos casillas. Su propia zona no lo
 * afecta a él mismo —si lo hiciera, nunca podría llegar a la segunda casilla, porque la primera siempre está
 * a un paso de rey de sí mismo—: la zona que lo frena es sólo la de cualquier OTRO Guardaespaldas del tablero.
 */
function guardaespaldas(c) {
  const otrasPiezas = c.partida.piezas.filter((p) => p.id !== c.pieza.id);
  return rayoConZona(c.tablero, c.piezaEn, c.origen, RECTAS_Y_DIAGONALES, c.bando, 2, casillasBajoZona(otrasPiezas));
}
function rey(c) {
  return casillasDeSalto(c.tablero, c.piezaEn, c.origen, PASOS_DE_REY, c.bando);
}
function caballo(c) {
  return casillasDeSalto(c.tablero, c.piezaEn, c.origen, SALTOS_DE_CABALLO, c.bando);
}

/** El avance: 1 a 3 casillas en el primer movimiento, 1 después; nunca captura; se detiene al entrar a la zona. */
function avancePeon(c, zona) {
  const avance = AVANCE[c.bando];
  const limiteNormal = c.pieza.seMovio ? 1 : 3;
  const limite = zona.has(`${c.origen.columna},${c.origen.fila}`) ? 1 : limiteNormal;
  const resultado = [];
  for (let paso = 1; paso <= limite; paso += 1) {
    const columna = c.origen.columna;
    const fila = c.origen.fila + avance * paso;
    if (!dentroDelTablero(c.tablero, columna, fila)) break;
    if (c.piezaEn(columna, fila) !== null) break;
    resultado.push({ columna, fila });
    if (zona.has(`${columna},${fila}`)) break;
  }
  return resultado;
}
/** La captura: siempre una sola casilla en diagonal-adelante, sin que el primer movimiento la cambie en nada. */
function capturaPeon(c) {
  const avance = AVANCE[c.bando];
  const resultado = [];
  for (const dc of [-1, 1]) {
    const destino = { columna: c.origen.columna + dc, fila: c.origen.fila + avance };
    if (!dentroDelTablero(c.tablero, destino.columna, destino.fila)) continue;
    const ocupante = c.piezaEn(destino.columna, destino.fila);
    if (ocupante !== null && ocupante.bando !== c.bando) resultado.push(destino);
  }
  return resultado;
}
function peon(c) {
  const zona = casillasBajoZona(c.partida.piezas);
  return [...avancePeon(c, zona), ...capturaPeon(c)];
}

const PIEZAS = Object.freeze({
  REY: rey,
  DAMA: dama,
  ALFIL: alfil,
  CABALLO: caballo,
  TORRE: torre,
  GUARDAESPALDAS: guardaespaldas,
  PEON: peon,
});

// ------------------------------------------------------------ posición inicial
const FILA_TRASERA = Object.freeze([
  'TORRE', 'CABALLO', 'ALFIL', 'GUARDAESPALDAS', 'REY', 'DAMA', 'GUARDAESPALDAS', 'ALFIL', 'CABALLO', 'TORRE',
]);

function filaTraseraDe(bando, fila) {
  return FILA_TRASERA.map((tipo, columna) => ({
    tipo, bando, columna, fila, seMovio: true,
  }));
}
function peonesDe(bando, fila) {
  return Array.from({ length: ANCHO }, (_, columna) => ({
    tipo: 'PEON', bando, columna, fila, seMovio: false,
  }));
}

const POSICION_INICIAL = Object.freeze([
  ...filaTraseraDe('BLANCO', 0),
  ...peonesDe('BLANCO', 1),
  ...peonesDe('NEGRO', ALTO - 2),
  ...filaTraseraDe('NEGRO', ALTO - 1),
]);

// -------------------------------------------------------------------- jaque
function reyDe(piezas, bando) {
  return piezas.find((pieza) => pieza.tipo === 'REY' && pieza.bando === bando);
}

function enJaqueConPiezas(piezas, bando, variante) {
  const propio = reyDe(piezas, bando);
  if (propio === undefined) return false;
  const rival = siguienteBando(variante, bando);
  const partidaMinima = { variante, piezas };
  return piezas.some((pieza) => pieza.bando === rival
    && jugadasDe(partidaMinima, pieza).some((d) => d.columna === propio.columna && d.fila === propio.fila));
}

/** Si el rey de `bando` está en jaque en esta partida. */
export function enJaque(partida, bando) {
  return enJaqueConPiezas(partida.piezas, bando, partida.variante);
}

function piezasTrasJugada(piezas, pieza, destino) {
  const sinLaCapturada = piezasSinLaDe(piezas, destino.columna, destino.fila);
  return piezasReemplazando(sinLaCapturada, pieza.id, { columna: destino.columna, fila: destino.fila });
}

/** Las jugadas legales de `pieza`: las crudas, sin las que dejan al propio rey en jaque. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada) return [];
  return jugadasDe(partida, pieza).filter(
    (destino) => !enJaqueConPiezas(piezasTrasJugada(partida.piezas, pieza, destino), pieza.bando, partida.variante),
  );
}

/** Mueve `pieza` a `destino`; un peón que llega a la última fila corona a dama, sin elección. */
export function jugar(partida, pieza, destino) {
  let piezas = piezasTrasJugada(partida.piezas, pieza, destino);
  const cambios = { seMovio: true };
  if (pieza.tipo === 'PEON' && destino.fila === FILA_CORONACION[pieza.bando]) cambios.tipo = 'DAMA';
  piezas = piezasReemplazando(piezas, pieza.id, cambios);
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = {
    ...partida, piezas, coronando: null, turno,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

// -------------------------------------------------------------------- el final
function tieneAlgunaJugadaLegal(partida, bando) {
  return partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
}

/** Jaque mate gana; un ahogado, sin jaque, es tablas —igual criterio que Ajedrez Clásico—. */
function condicionDeVictoria(partida) {
  const bando = partida.turno;
  if (tieneAlgunaJugadaLegal(partida, bando)) return { acabada: false, ganador: null };
  if (enJaqueConPiezas(partida.piezas, bando, partida.variante)) {
    return { acabada: true, ganador: siguienteBando(partida.variante, bando) };
  }
  return { acabada: true, ganador: null };
}

export const VARIANTE_HIASHATAR = Object.freeze({
  id: 'HIASHATAR',
  ancho: ANCHO,
  alto: ALTO,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria,
});

/** Arma Hiashatar en su posición inicial. */
export function crearPartida() {
  return { ...crearPartidaGenerica(VARIANTE_HIASHATAR), coronando: null };
}

export { piezaEn } from '../partida.js';
