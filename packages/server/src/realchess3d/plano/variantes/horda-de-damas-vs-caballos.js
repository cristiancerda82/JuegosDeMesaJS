/**
 * Horda de Damas vs Horda de Caballos: Blancas arranca con 28 damas y Negras
 * con 34 caballos, sin ningún rey en ningún bando. Son 62 piezas en un
 * tablero de 64 casillas: cada bando llena su mitad en bloque, desde su
 * propio borde hacia el centro.
 *
 * El movimiento de la dama y del caballo, y la captura, se reutilizan sin
 * ningún cambio: `jugadasDe` —el despachador genérico de `plano/partida.js`—
 * invoca el movimiento según el tipo de pieza y no supone que haya un rey. Con
 * ningún rey en el tablero el filtro de «no dejar al propio rey en jaque» de
 * `jugadasLegalesDe` de `ajedrez-estandar.js` no tendría nada que proteger
 * —`enJaqueConPiezas` ya da `false` sin rey—, y tampoco hay enroque. Aun así
 * esta variante define su propia `jugadasLegalesDe`, mínima, para dejar
 * explícito que el concepto de jaque no aplica, en vez de depender de que el
 * filtro no tenga efecto por casualidad; es el mismo criterio de
 * `ajedrez-solo-peones.js`, que es la otra variante sin reyes.
 *
 * La condición de victoria también es propia y es la de `ajedrez-solo-peones.js`:
 * gana el rival cuando al bando en turno no le queda ninguna jugada legal, y
 * nunca hay tablas —sin rey no hay ahogado—. Un bando sin piezas no tiene
 * ninguna jugada, así que la captura total y el bloqueo total quedan cubiertos
 * por la misma comprobación.
 *
 * Sin peones no hay coronación ni captura al paso, y no hace falta código para
 * eso: se disparan por un peón y aquí no hay ninguno.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { jugadasDe, siguienteBando } from '../partida.js';
import {
  CORONACIONES, PIEZAS, coronarPieza as coronar, crearPartidaEstandar, enJaque, jugar, piezaEn,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, enJaque, jugar, piezaEn,
};

const ANCHO = 8;
const ALTO = 8;

/** Desde qué fila llena cada bando, y hacia dónde avanza (+1 hacia arriba, -1 hacia abajo). */
const BORDE = Object.freeze({
  BLANCO: Object.freeze({ fila: 0, paso: 1 }),
  NEGRO: Object.freeze({ fila: ALTO - 1, paso: -1 }),
});

/**
 * `cantidad` piezas de `tipo` de `bando`, llenando el tablero en bloque desde el borde de su bando hacia el
 * centro, de fila en fila. Las filas completas se llenan de izquierda a derecha; la última, si queda a
 * medias, se llena desde el lado propio del bando —Blancas por la izquierda, Negras por la derecha—, de modo
 * que los dos bloques encajan sin pisarse y las casillas que sobran quedan juntas en el medio.
 */
function posicionEnBloque(bando, tipo, cantidad) {
  const { fila: filaBorde, paso } = BORDE[bando];
  const filasCompletas = Math.floor(cantidad / ANCHO);
  const resto = cantidad % ANCHO;
  const piezas = [];
  const poner = (columna, fila) => piezas.push({
    tipo, bando, columna, fila, seMovio: false,
  });
  for (let indice = 0; indice < filasCompletas; indice += 1) {
    for (let columna = 0; columna < ANCHO; columna += 1) poner(columna, filaBorde + indice * paso);
  }
  const filaParcial = filaBorde + filasCompletas * paso;
  for (let indice = 0; indice < resto; indice += 1) {
    poner(bando === 'BLANCO' ? indice : ANCHO - 1 - indice, filaParcial);
  }
  return piezas;
}

const POSICION_INICIAL_HORDA_DAMAS_VS_CABALLOS = Object.freeze([
  ...posicionEnBloque('BLANCO', 'DAMA', 28),
  ...posicionEnBloque('NEGRO', 'CABALLO', 34),
]);

/** Las candidatas de `jugadasDe`, sin ningún filtro de jaque ni enroque: no hay rey ni torres. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada || partida.coronando !== null) return [];
  return jugadasDe(partida, pieza);
}

export function sePuede(partida, pieza, destino) {
  return jugadasLegalesDe(partida, pieza).some((c) => c.columna === destino.columna && c.fila === destino.fila);
}

function tieneJugadas(partida, bando) {
  return partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
}

/** Victoria del rival cuando al bando en turno no le queda ninguna jugada legal: sin piezas o bloqueado, nunca tablas. */
export function condicionDeVictoria(partida) {
  const bando = partida.turno;
  if (tieneJugadas(partida, bando)) return { acabada: false, ganador: null };
  return { acabada: true, ganador: siguienteBando(partida.variante, bando) };
}

export const VARIANTE_HORDA_DAMAS_VS_CABALLOS = Object.freeze({
  id: 'HORDA_DAMAS_VS_CABALLOS',
  ancho: ANCHO,
  alto: ALTO,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_HORDA_DAMAS_VS_CABALLOS,
  condicionDeVictoria,
});

/** Arma Horda de Damas vs Horda de Caballos en su posición inicial: 28 damas contra 34 caballos, sin reyes. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_HORDA_DAMAS_VS_CABALLOS);
}
