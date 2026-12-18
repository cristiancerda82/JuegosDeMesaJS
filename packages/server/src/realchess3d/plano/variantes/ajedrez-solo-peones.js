/**
 * Ajedrez de Solo Peones: los dos bandos arrancan únicamente con sus ocho
 * peones —en las mismas casillas que en Ajedrez Clásico—, sin ningún rey ni
 * ninguna otra pieza. Es la primera variante de esta serie sin rey en ningún
 * bando —Horda de Damas vs Caballos comparte ese rasgo— y la primera donde
 * coronar un peón termina la partida en el acto.
 *
 * El movimiento del peón se reutiliza sin ningún cambio: `movimientoDePeon`
 * de `ajedrez-estandar.js` no depende de que haya un rey en el tablero, y
 * `jugadasDe` (el despachador genérico de `plano/partida.js`) lo invoca según
 * el tipo de pieza sin ninguna otra suposición. Sin rey, el filtro de "no
 * dejar al propio rey en jaque" de `jugadasLegalesDe` de `ajedrez-estandar.js`
 * no tiene nada que proteger —`enJaqueConPiezas` ya da `false` sin rey—, así
 * que esta variante define su propia versión mínima, sin ese filtro, para
 * dejar explícita la ausencia del concepto de jaque en vez de depender de que
 * el filtro no tenga efecto por casualidad (mismo criterio que usará Horda de
 * Damas vs Caballos).
 *
 * Coronar gana de inmediato: se reutiliza `jugar` de `ajedrez-estandar.js` sin
 * cambios (el peón llega a la última fila y la partida queda `coronando`,
 * esperando la elección de pieza), pero se reemplaza `coronarPieza`: en vez de
 * sólo cambiar el tipo de la pieza y consultar `condicionDeVictoria` sobre la
 * partida con el turno ya pasado al rival, declara ganador directo al bando
 * de la pieza que se estaba coronando. El jugador sigue eligiendo en qué
 * pieza corona —la UI no cambia—, pero el resultado ya está decidido apenas
 * confirma la elección, sin importar cuál haya sido.
 *
 * `condicionDeVictoria` es propia: victoria de quien mueve cuando al rival no
 * le queda ninguna jugada legal —nunca tablas, sin rey no hay ahogado—. Un
 * bando sin peones automáticamente no tiene ninguna jugada legal, así que
 * "captura total" y "sin jugadas por bloqueo" quedan cubiertos por la misma
 * comprobación.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { jugadasDe, piezasReemplazando, siguienteBando } from '../partida.js';
import {
  CORONACIONES, PIEZAS, crearPartidaEstandar, enJaque, jugar, piezaEn, POSICION_INICIAL_ESTANDAR,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, enJaque, jugar, piezaEn,
};

const POSICION_INICIAL_SOLO_PEONES = Object.freeze(
  POSICION_INICIAL_ESTANDAR.filter((datos) => datos.tipo === 'PEON'),
);

/** Las candidatas de `jugadasDe`, sin ningún filtro de jaque: no hay rey que proteger. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada || partida.coronando !== null) return [];
  return jugadasDe(partida, pieza);
}

export function sePuede(partida, pieza, destino) {
  return jugadasLegalesDe(partida, pieza).some((c) => c.columna === destino.columna && c.fila === destino.fila);
}

/** Corona la pieza que estaba esperando, y declara ganador de inmediato al bando que acaba de coronar. */
export function coronar(partida, tipo) {
  const ganador = partida.coronando.bando;
  const piezas = piezasReemplazando(partida.piezas, partida.coronando.id, { tipo });
  return {
    ...partida, piezas, coronando: null, acabada: true, ganador,
  };
}

function tieneJugadas(partida, bando) {
  return partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
}

/** Victoria de quien mueve cuando al rival no le queda ninguna jugada legal: sin peones o bloqueado, nunca tablas. */
export function condicionDeVictoria(partida) {
  const bando = partida.turno;
  if (tieneJugadas(partida, bando)) return { acabada: false, ganador: null };
  return { acabada: true, ganador: siguienteBando(partida.variante, bando) };
}

export const VARIANTE_AJEDREZ_SOLO_PEONES = Object.freeze({
  id: 'AJEDREZ_SOLO_PEONES',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_SOLO_PEONES,
  condicionDeVictoria,
});

/** Arma Ajedrez de Solo Peones en su posición inicial: sólo los dieciséis peones de siempre. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_SOLO_PEONES);
}
