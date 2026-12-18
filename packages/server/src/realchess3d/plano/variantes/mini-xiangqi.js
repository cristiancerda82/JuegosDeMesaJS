/**
 * Mini Xiangqi: un Xiangqi reducido a un tablero liso de 7×7, sin río, sin
 * elefante ni asesor. Reutiliza los cinco tipos internos de pieza que ya
 * cargó Xiangqi —`GENERAL`, `CARRO`, `CORCEL`, `CANON`, `SOLDADO_CRUZADO`—,
 * con sus siluetas y sus valores de CPU ya cargados: este módulo no toca
 * `perfiles-propios.js`, `piezas.js` ni `cpu.js`.
 *
 * Los generadores de movimiento de `xiangqi.js` son funciones internas, no
 * exportadas, cerradas sobre las constantes de SU tablero (9×10, palacio en
 * columnas 3 a 5): no se pueden importar tal cual para este tablero de 7×7,
 * con el palacio en columnas 2 a 4. Se reescriben acá, con la misma lógica
 * pero las constantes propias, reutilizando los mismos nombres de tipo para
 * que la silueta y el valor de CPU salgan solos de lo que ya cargó Xiangqi
 * —el mismo patrón que ya usó Makruk con el ferz de Shatranj—.
 *
 * Sin río, el soldado tiene desde su primera jugada el mismo movimiento que
 * el soldado cruzado de Xiangqi grande —al frente y a los costados, nunca
 * atrás—: se coloca directamente como `SOLDADO_CRUZADO` en la posición
 * inicial, sin ningún tipo `SOLDADO` propio ni ninguna transformación.
 *
 * La posición inicial —fila trasera carro, cañón, corcel, general, corcel,
 * cañón, carro, y los soldados en las columnas a, c, d, e, g, pegados a la
 * fila trasera, sin ninguna fila vacía de por medio— se toma literal de la
 * fuente (el FEN de `minixiangqi_variant()` en Fairy-Stockfish), no es una
 * simple compresión del patrón de Xiangqi grande.
 *
 * Los dos generales no pueden quedar enfrentados en la misma columna sin
 * ninguna pieza en el medio, y el que se queda sin ninguna jugada legal
 * pierde, jaque o no —el mismo final que Xiangqi grande—.
 */

import { dentroDelTablero, mismaCasilla } from '../tablero.js';
import { casillasDeRayo, RECTAS } from '../rayos.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezasReemplazando, piezasSinLaDe, siguienteBando,
} from '../partida.js';

const ANCHO = 7;
const ALTO = 7;
const COLUMNAS_PALACIO = Object.freeze([2, 3, 4]);
const FILAS_PALACIO = Object.freeze({ ROJO: Object.freeze([0, 1, 2]), NEGRO: Object.freeze([4, 5, 6]) });
const AVANCE = Object.freeze({ ROJO: 1, NEGRO: -1 });

function estaEnElPalacioDe(columna, fila, bando) {
  return COLUMNAS_PALACIO.includes(columna) && FILAS_PALACIO[bando].includes(fila);
}

// ------------------------------------------------------------------- piezas
function general(c) {
  return RECTAS
    .map(([dc, df]) => ({ columna: c.origen.columna + dc, fila: c.origen.fila + df }))
    .filter((d) => estaEnElPalacioDe(d.columna, d.fila, c.bando))
    .filter((d) => c.piezaEn(d.columna, d.fila)?.bando !== c.bando);
}

// Cada salto del corcel, con la casilla ortogonal («la pata») que lo puede trabar.
const SALTOS_DE_CORCEL = Object.freeze([
  Object.freeze({ salto: [1, 2], pata: [0, 1] }), Object.freeze({ salto: [2, 1], pata: [1, 0] }),
  Object.freeze({ salto: [2, -1], pata: [1, 0] }), Object.freeze({ salto: [1, -2], pata: [0, -1] }),
  Object.freeze({ salto: [-1, -2], pata: [0, -1] }), Object.freeze({ salto: [-2, -1], pata: [-1, 0] }),
  Object.freeze({ salto: [-2, 1], pata: [-1, 0] }), Object.freeze({ salto: [-1, 2], pata: [0, 1] }),
]);
function corcel(c) {
  const resultado = [];
  for (const { salto: [dc, df], pata: [pc, pf] } of SALTOS_DE_CORCEL) {
    if (c.piezaEn(c.origen.columna + pc, c.origen.fila + pf) !== null) continue;
    const destino = { columna: c.origen.columna + dc, fila: c.origen.fila + df };
    if (!dentroDelTablero(c.tablero, destino.columna, destino.fila)) continue;
    const ocupante = c.piezaEn(destino.columna, destino.fila);
    if (ocupante === null || ocupante.bando !== c.bando) resultado.push(destino);
  }
  return resultado;
}

function carro(c) {
  return casillasDeRayo(c.tablero, c.piezaEn, c.origen, RECTAS, c.bando);
}

/** Como una torre para las jugadas sin captura; para capturar, salta exactamente una pieza (la «pantalla»). */
function canon(c) {
  const resultado = [];
  for (const [dc, df] of RECTAS) {
    let columna = c.origen.columna + dc;
    let fila = c.origen.fila + df;
    while (dentroDelTablero(c.tablero, columna, fila) && c.piezaEn(columna, fila) === null) {
      resultado.push({ columna, fila });
      columna += dc;
      fila += df;
    }
    if (!dentroDelTablero(c.tablero, columna, fila)) continue; // se acabó el tablero sin ninguna pantalla
    columna += dc; // saltar la pantalla, sin importar de qué bando es
    fila += df;
    while (dentroDelTablero(c.tablero, columna, fila) && c.piezaEn(columna, fila) === null) {
      columna += dc;
      fila += df;
    }
    if (dentroDelTablero(c.tablero, columna, fila)) {
      const ocupante = c.piezaEn(columna, fila);
      if (ocupante !== null && ocupante.bando !== c.bando) resultado.push({ columna, fila });
    }
  }
  return resultado;
}

/** Al frente o a los costados, nunca atrás: el mismo movimiento que el soldado cruzado de Xiangqi grande. */
function soldadoCruzado(c) {
  const resultado = [];
  for (const [dc, df] of [[0, AVANCE[c.bando]], [1, 0], [-1, 0]]) {
    const destino = { columna: c.origen.columna + dc, fila: c.origen.fila + df };
    if (!dentroDelTablero(c.tablero, destino.columna, destino.fila)) continue;
    const ocupante = c.piezaEn(destino.columna, destino.fila);
    if (ocupante === null || ocupante.bando !== c.bando) resultado.push(destino);
  }
  return resultado;
}

const PIEZAS = Object.freeze({
  GENERAL: general,
  CORCEL: corcel,
  CARRO: carro,
  CANON: canon,
  SOLDADO_CRUZADO: soldadoCruzado,
});

// --------------------------------------------------------------- posición inicial
// De columna 0 a 6: carro, cañón, corcel, general, corcel, cañón, carro.
const FILA_TRASERA = Object.freeze(['CARRO', 'CANON', 'CORCEL', 'GENERAL', 'CORCEL', 'CANON', 'CARRO']);
// Los soldados van pegados a la fila trasera, en las columnas 0, 2, 3, 4 y 6 —salteando las de los cañones—.
const COLUMNAS_DE_SOLDADOS = Object.freeze([0, 2, 3, 4, 6]);

function filaTraseraDe(bando, fila) {
  return FILA_TRASERA.map((tipo, columna) => ({
    tipo, bando, columna, fila, seMovio: false,
  }));
}
function soldadosDe(bando, fila) {
  return COLUMNAS_DE_SOLDADOS.map((columna) => ({
    tipo: 'SOLDADO_CRUZADO', bando, columna, fila, seMovio: false,
  }));
}

const POSICION_INICIAL = Object.freeze([
  ...filaTraseraDe('ROJO', 0), ...soldadosDe('ROJO', 1),
  ...soldadosDe('NEGRO', 5), ...filaTraseraDe('NEGRO', 6),
]);

// --------------------------------------------------------------------- jaque
/** Si los dos generales están en la misma columna, sin ninguna pieza entre los dos —el «general volador»—. */
function generalesEnfrentados(piezas) {
  const gr = piezas.find((p) => p.tipo === 'GENERAL' && p.bando === 'ROJO');
  const gn = piezas.find((p) => p.tipo === 'GENERAL' && p.bando === 'NEGRO');
  if (gr === undefined || gn === undefined || gr.columna !== gn.columna) return false;
  const desde = Math.min(gr.fila, gn.fila);
  const hasta = Math.max(gr.fila, gn.fila);
  return !piezas.some((p) => p.columna === gr.columna && p.fila > desde && p.fila < hasta);
}

function enJaqueConPiezas(piezas, bando, variante) {
  if (generalesEnfrentados(piezas)) return true;
  const propio = piezas.find((p) => p.tipo === 'GENERAL' && p.bando === bando);
  if (propio === undefined) return false;
  const rival = siguienteBando(variante, bando);
  const partidaMinima = { variante, piezas };
  return piezas.some((pieza) => pieza.bando === rival
    && jugadasDe(partidaMinima, pieza).some((d) => d.columna === propio.columna && d.fila === propio.fila));
}

/** Si el general de `bando` está en jaque en esta partida —amenazado, o con los dos generales enfrentados—. */
export function enJaque(partida, bando) {
  return enJaqueConPiezas(partida.piezas, bando, partida.variante);
}

// ------------------------------------------------------------ jugadas legales
function piezasTrasJugada(partida, pieza, destino) {
  const sinLaCapturada = piezasSinLaDe(partida.piezas, destino.columna, destino.fila);
  return piezasReemplazando(sinLaCapturada, pieza.id, { columna: destino.columna, fila: destino.fila, seMovio: true });
}

/** Las jugadas legales de `pieza`: sus candidatas, sin ninguna que deje al propio general inseguro. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada) return [];
  return jugadasDe(partida, pieza).filter(
    (destino) => !enJaqueConPiezas(piezasTrasJugada(partida, pieza, destino), pieza.bando, partida.variante),
  );
}

/** Si `destino` es una de las jugadas legales de `pieza`. */
export function sePuede(partida, pieza, destino) {
  return jugadasLegalesDe(partida, pieza).some((d) => mismaCasilla(d, destino));
}

// -------------------------------------------------------------------- el final
/** El que se queda sin ninguna jugada legal pierde, esté o no en jaque: el ahogado no es tablas. */
function condicionDeVictoria(partida) {
  const bando = partida.turno;
  const tieneJugadas = partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
  if (tieneJugadas) return { acabada: false, ganador: null };
  return { acabada: true, ganador: siguienteBando(partida.variante, bando) };
}

export const VARIANTE_MINI_XIANGQI = Object.freeze({
  id: 'MINI_XIANGQI',
  ancho: ANCHO,
  alto: ALTO,
  bandos: Object.freeze(['ROJO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria,
});

export const CORONACIONES = Object.freeze([]);

/** Arma Mini Xiangqi en su posición inicial. */
export function crearPartida() {
  return { ...crearPartidaGenerica(VARIANTE_MINI_XIANGQI), coronando: null };
}

/** Mueve `pieza` a `destino`, pasa el turno y evalúa `condicionDeVictoria`: Mini Xiangqi no corona nunca. */
export function jugar(partida, pieza, destino) {
  const piezas = piezasTrasJugada(partida, pieza, destino);
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = {
    ...partida, piezas, coronando: null, turno,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

export { piezaEn } from '../partida.js';
