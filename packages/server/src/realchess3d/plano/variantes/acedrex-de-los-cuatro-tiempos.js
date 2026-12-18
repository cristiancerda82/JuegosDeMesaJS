/**
 * Acedrex de los cuatro tiempos: el ajedrez para cuatro jugadores del *Libro de los Juegos* de Alfonso X
 * (1283, fols. 87v–88v). Cada jugador es una estación del año, con su elemento y su humor: Verde la
 * primavera, Rojo el verano, Negro el otoño y Blanco el invierno.
 *
 * Tablero de 8×8 con un ejército chico en cada esquina —rey, roque, caballo, alfil y cuatro peones—, en la
 * posición que reconstruyen Murray y Gollon (chessvariants.com, «Four seasons chess»): el rey en la esquina,
 * el roque y el caballo a sus lados —los roques de Rojo y Negro mirándose por la primera fila, los de Verde
 * y Blanco por la última—, el alfil en la diagonal, y dos pares de peones que avanzan en direcciones
 * perpendiculares: los que miran a la orilla de arriba o de abajo avanzan en vertical, los otros en
 * horizontal. El códice dice que las dos líneas en aspa del tablero «departen a qual parte han de mouer» los
 * peones; acá se dibujan sólo por su dirección inicial, sin ningún otro efecto, como sugiere Murray.
 *
 * Las piezas son las del ajedrez del códice: el alfil salta dos casillas en diagonal (el `PIL` del
 * Shatranj), el peón avanza de a una, sin paso doble, y al llegar al borde corona en alferza —una casilla en
 * diagonal, el `FERZ`—, porque «en este Açedrex no ha alfferza ninguna fasta que se faga delos peones».
 *
 * Juega primero Verde y el turno sigue Rojo, Negro, Blanco. Hay jaque: nadie puede dejar a su propio rey
 * atacado por ninguno de los otros tres. Quien se queda sin jugadas —con jaque mate o ahogado— queda fuera, y
 * como dice el códice del vencido por mate, «saque sus trebeios»: sus piezas se retiran del tablero (Murray,
 * en cambio, se las da al que dio el mate). Un rey en jaque todavía puede ser capturado por otro jugador
 * que mueva antes que su dueño; eso también deja fuera a su bando. Gana el último que queda.
 */

import { dentroDelTablero } from '../tablero.js';
import { casillasDeSalto } from '../saltos.js';
import { PIEZAS as PIEZAS_ESTANDAR } from './ajedrez-estandar.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezaEn, piezasReemplazando, piezasSinLaDe, siguienteBando,
} from '../partida.js';

export { piezaEn };

const ANCHO = 8;
const ALTO = 8;
/** El orden del turno: Verde abre, y sigue en sentido antihorario por las esquinas. */
const BANDOS = Object.freeze(['VERDE', 'ROJO', 'NEGRO', 'BLANCO']);

const DIAGONALES_DE_UNA = Object.freeze([[1, 1], [1, -1], [-1, 1], [-1, -1]]);
const DIAGONALES_DE_DOS = Object.freeze([[2, 2], [2, -2], [-2, 2], [-2, -2]]);

/** Un paso hacia `avance` si está vacío, y la captura en las dos casillas que flanquean ese paso. */
function peon(c) {
  const { columna: dc, fila: df } = c.pieza.avance;
  const resultado = [];
  const frente = { columna: c.origen.columna + dc, fila: c.origen.fila + df };
  if (dentroDelTablero(c.tablero, frente.columna, frente.fila) && c.piezaEn(frente.columna, frente.fila) === null) {
    resultado.push(frente);
  }
  const lados = dc === 0 ? [[1, 0], [-1, 0]] : [[0, 1], [0, -1]];
  for (const [lc, lf] of lados) {
    const destino = { columna: frente.columna + lc, fila: frente.fila + lf };
    if (!dentroDelTablero(c.tablero, destino.columna, destino.fila)) continue;
    const ocupante = c.piezaEn(destino.columna, destino.fila);
    if (ocupante !== null && ocupante.bando !== c.bando) resultado.push(destino);
  }
  return resultado;
}

const PIEZAS = Object.freeze({
  REY: PIEZAS_ESTANDAR.REY,
  TORRE: PIEZAS_ESTANDAR.TORRE,
  CABALLO: PIEZAS_ESTANDAR.CABALLO,
  PIL: (c) => casillasDeSalto(c.tablero, c.piezaEn, c.origen, DIAGONALES_DE_DOS, c.bando),
  FERZ: (c) => casillasDeSalto(c.tablero, c.piezaEn, c.origen, DIAGONALES_DE_UNA, c.bando),
  PEON: peon,
});

// ------------------------------------------------------------ posición inicial
const ARRIBA = Object.freeze({ columna: 0, fila: 1 });
const ABAJO = Object.freeze({ columna: 0, fila: -1 });
const DERECHA = Object.freeze({ columna: 1, fila: 0 });
const IZQUIERDA = Object.freeze({ columna: -1, fila: 0 });

/**
 * Cada esquina, en coordenadas (columna, fila) con a1 = (0, 0). Rojo: rey a1, roque b1, caballo a2, alfil b2,
 * peones a3 y b3 hacia arriba, c1 y c2 hacia la derecha; los demás son su reflejo.
 */
function esquina(bando, [ce, fe], [sc, sf], vertical, horizontal) {
  const en = (dc, df) => ({ columna: ce + sc * dc, fila: fe + sf * df });
  const pieza = (tipo, [dc, df], extra = {}) => ({ tipo, bando, ...en(dc, df), ...extra });
  return [
    pieza('REY', [0, 0]), pieza('TORRE', [1, 0]), pieza('CABALLO', [0, 1]), pieza('PIL', [1, 1]),
    pieza('PEON', [0, 2], { avance: vertical }), pieza('PEON', [1, 2], { avance: vertical }),
    pieza('PEON', [2, 0], { avance: horizontal }), pieza('PEON', [2, 1], { avance: horizontal }),
  ];
}

const POSICION_INICIAL = Object.freeze([
  ...esquina('VERDE', [0, 7], [1, -1], ABAJO, DERECHA),
  ...esquina('ROJO', [0, 0], [1, 1], ARRIBA, DERECHA),
  ...esquina('NEGRO', [7, 0], [-1, 1], ARRIBA, IZQUIERDA),
  ...esquina('BLANCO', [7, 7], [-1, -1], ABAJO, IZQUIERDA),
]);

// -------------------------------------------------------------------- jaque
function reyDe(piezas, bando) {
  return piezas.find((pieza) => pieza.tipo === 'REY' && pieza.bando === bando) ?? null;
}

function enJaqueConPiezas(piezas, bando, variante) {
  const rey = reyDe(piezas, bando);
  if (rey === null) return false;
  const partidaMinima = { variante, piezas };
  return piezas.some((pieza) => pieza.bando !== bando
    && jugadasDe(partidaMinima, pieza).some((d) => d.columna === rey.columna && d.fila === rey.fila));
}

/** Si el rey de `bando` está atacado por alguno de los otros tres. */
export function enJaque(partida, bando) {
  return enJaqueConPiezas(partida.piezas, bando, partida.variante);
}

// ------------------------------------------------------------------- jugadas
function ultimaCasillaDelAvance(pieza, destino) {
  const { columna: dc, fila: df } = pieza.avance;
  return !dentroDelTablero({ ancho: ANCHO, alto: ALTO }, destino.columna + dc, destino.fila + df);
}

function piezasTrasJugada(piezas, pieza, destino) {
  let resultado = piezasReemplazando(piezasSinLaDe(piezas, destino.columna, destino.fila), pieza.id, {
    columna: destino.columna, fila: destino.fila,
  });
  if (pieza.tipo === 'PEON' && ultimaCasillaDelAvance(pieza, destino)) {
    resultado = piezasReemplazando(resultado, pieza.id, { tipo: 'FERZ' });
  }
  return resultado;
}

/** Las jugadas de `pieza` que no dejan a su propio rey atacado. Vale para cualquier bando, no sólo el que juega. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada) return [];
  return jugadasDe(partida, pieza).filter(
    (destino) => !enJaqueConPiezas(piezasTrasJugada(partida.piezas, pieza, destino), pieza.bando, partida.variante),
  );
}

export function sePuede(partida, pieza, destino) {
  return jugadasLegalesDe(partida, pieza).some((d) => d.columna === destino.columna && d.fila === destino.fila);
}

function tieneJugadas(partida, bando) {
  return partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
}

// -------------------------------------------------------------------- turno
function sigueEnJuego(piezas, bando) {
  return reyDe(piezas, bando) !== null;
}

function sacarDelTablero(partida, bando, motivo) {
  return {
    ...partida,
    piezas: partida.piezas.filter((pieza) => pieza.bando !== bando),
    eliminados: [...partida.eliminados, { bando, motivo }],
  };
}

/**
 * Le pasa el turno al siguiente bando que siga en juego. Antes saca del tablero a los que perdieron el rey en
 * esta jugada, y después a cada uno que, cuando le toca, no tiene ninguna jugada: con jaque es jaque mate,
 * sin jaque es ahogado, y los dos lo dejan fuera.
 */
function pasarTurno(partida) {
  let actual = partida;
  for (const bando of BANDOS) {
    if (!sigueEnJuego(actual.piezas, bando) && actual.piezas.some((pieza) => pieza.bando === bando)) {
      actual = sacarDelTablero(actual, bando, 'rey capturado');
    }
  }
  let turno = actual.turno;
  for (let vueltas = 0; vueltas < BANDOS.length; vueltas += 1) {
    const vivos = BANDOS.filter((bando) => sigueEnJuego(actual.piezas, bando));
    if (vivos.length <= 1) return { ...actual, acabada: true, ganador: vivos[0] ?? null };
    turno = siguienteBando(actual.variante, turno);
    if (!sigueEnJuego(actual.piezas, turno)) continue;
    const conTurno = { ...actual, turno };
    if (tieneJugadas(conTurno, turno)) return conTurno;
    actual = sacarDelTablero(conTurno, turno, enJaque(conTurno, turno) ? 'jaque mate' : 'ahogado');
  }
  const vivos = BANDOS.filter((bando) => sigueEnJuego(actual.piezas, bando));
  return { ...actual, acabada: vivos.length <= 1, ganador: vivos.length === 1 ? vivos[0] : null };
}

/**
 * Cuántas jugadas seguidas sin captura ni movimiento de peón terminan la partida en tablas. El códice no
 * tiene ninguna regla de tablas, pero con alfiles y alferzas tan cortos los finales se estancan: es la
 * regla de las cincuenta jugadas, contada en jugadas sueltas de cualquiera de los cuatro.
 */
export const JUGADAS_SIN_CAMBIO_PARA_TABLAS = 100;

/** Mueve `pieza` a `destino` —con la captura y la coronación en alferza— y pasa el turno. */
export function jugar(partida, pieza, destino) {
  const piezas = piezasTrasJugada(partida.piezas, pieza, destino);
  const irreversible = pieza.tipo === 'PEON' || piezas.length < partida.piezas.length;
  const jugadasSinCambio = irreversible ? 0 : (partida.jugadasSinCambio ?? 0) + 1;
  const tras = pasarTurno({
    ...partida, piezas, coronando: null, jugadasSinCambio,
  });
  if (tras.acabada || jugadasSinCambio < JUGADAS_SIN_CAMBIO_PARA_TABLAS) return tras;
  return {
    ...tras, acabada: true, ganador: null, motivoTablas: 'CINCUENTA',
  };
}

/** El último que queda gana; el cartel cuenta cómo cayó el último en salir. */
function condicionDeVictoria(partida) {
  const vivos = BANDOS.filter((bando) => sigueEnJuego(partida.piezas, bando));
  return vivos.length <= 1 ? { acabada: true, ganador: vivos[0] ?? null } : { acabada: false, ganador: null };
}

function motivoDelFinal(partida) {
  if (!partida.acabada || partida.ganador === null) return null;
  const ultimo = partida.eliminados.at(-1);
  return ultimo === undefined ? null : `último rival fuera por ${ultimo.motivo}`;
}

export const VARIANTE_ACEDREX_DE_LOS_CUATRO_TIEMPOS = Object.freeze({
  id: 'ACEDREX_DE_LOS_CUATRO_TIEMPOS',
  ancho: ANCHO,
  alto: ALTO,
  bandos: BANDOS,
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria,
  motivoDelFinal,
});

/** Cada bando se controla a sí mismo toda la partida: lo usa el selector de humano o CPU por bando. */
const CONTROL_PROPIO = Object.freeze(Object.fromEntries(BANDOS.map((bando) => [bando, bando])));

export function crearPartida() {
  return {
    ...crearPartidaGenerica(VARIANTE_ACEDREX_DE_LOS_CUATRO_TIEMPOS),
    coronando: null,
    jugadasSinCambio: 0,
    eliminados: [],
    controlDe: CONTROL_PROPIO,
  };
}

export const CORONACIONES = Object.freeze([]);
/** La coronación en alferza es automática, dentro de `jugar`: esto nunca debería llamarse. */
export function coronar() {
  throw new Error('Acedrex de los cuatro tiempos corona en alferza automáticamente, nunca por elección.');
}
