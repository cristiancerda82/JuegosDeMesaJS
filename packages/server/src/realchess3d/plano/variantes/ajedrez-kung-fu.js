/**
 * Ajedrez Kung Fu: la posición inicial estándar de 32 piezas, sin turno.
 * Cualquiera de los dos bandos puede mover cualquiera de sus piezas propias
 * en cualquier momento, salvo que esté en enfriamiento tras haberse movido
 * hace poco — el enfriamiento depende del tipo de pieza (`DURACION`), no del
 * bando. No hay jaque ni jaque mate: el rey se captura como cualquier otra
 * pieza, y capturarlo termina la partida de inmediato. No hay enroque ni
 * captura al paso, y un peón que llega a la última fila corona en dama sin
 * preguntar.
 *
 * Por eso ni `jugadasLegalesDe` ni `jugar` envuelven los de
 * `ajedrez-estandar.js`: no hay `partida.turno` que filtrar ni pasar, no hay
 * `coronando` que pausar la partida, y `alPaso` queda siempre en `null`. Sólo
 * se reutilizan `PIEZAS` —el generador de movimiento crudo de cada tipo— y
 * `piezasTrasJugada`, que ya quita la pieza capturada y mueve la que jugó.
 *
 * `jugadasLegalesDe` y `jugar` reciben `ahora` como parámetro, con
 * `Date.now()` como valor por defecto, para seguir siendo funciones puras —
 * misma entrada, misma salida— en vez de leer el reloj por su cuenta.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { jugadasDe, piezasReemplazando } from '../partida.js';
import { mismaCasilla } from '../tablero.js';
import {
  CORONACIONES, PIEZAS, crearPartidaEstandar, piezaEn, piezasTrasJugada, POSICION_INICIAL_ESTANDAR,
} from './ajedrez-estandar.js';

export { CORONACIONES, PIEZAS, piezaEn };

/** El jaque no es una regla de esta variante: nunca restringe nada, así que nunca hay nada que mostrar. */
export function enJaque() {
  return false;
}

/** Enfriamiento, en milisegundos, según el tipo de pieza que se movió. */
export const DURACION = Object.freeze({
  PEON: 1000, CABALLO: 2500, ALFIL: 2500, TORRE: 4000, DAMA: 5000, REY: 2500,
});

function ultimaFilaDe(bando, alto) {
  return bando === 'BLANCO' ? alto - 1 : 0;
}

/**
 * Las jugadas legales de `pieza` a la hora `ahora`: lista vacía si la partida
 * ya se acabó o si la pieza todavía está en enfriamiento; si no, sus destinos
 * de siempre, sin filtro de jaque ni enroque.
 */
export function jugadasLegalesDe(partida, pieza, ahora = Date.now()) {
  if (partida.acabada) return [];
  if ((pieza.cooldownHasta ?? 0) > ahora) return [];
  return jugadasDe(partida, pieza);
}

/** Si `destino` es una de las jugadas legales de `pieza` a la hora `ahora`. */
export function sePuede(partida, pieza, destino, ahora = Date.now()) {
  return jugadasLegalesDe(partida, pieza, ahora).some((c) => mismaCasilla(c, destino));
}

function condicionDeVictoria(partida) {
  const bandosConRey = partida.variante.bandos.filter(
    (bando) => partida.piezas.some((p) => p.bando === bando && p.tipo === 'REY'),
  );
  if (bandosConRey.length === partida.variante.bandos.length) return { acabada: false, ganador: null };
  return { acabada: true, ganador: bandosConRey[0] ?? null };
}

/**
 * Mueve `pieza` a `destino` a la hora `ahora`: si es un peón que llega a la
 * última fila, corona en dama en el acto. Deja a la pieza movida —con su
 * tipo final— en enfriamiento hasta `ahora + DURACION[tipoFinal]`. `alPaso` y
 * `coronando` quedan siempre en `null`.
 */
export function jugar(partida, pieza, destino, ahora = Date.now()) {
  let piezas = piezasTrasJugada(partida, pieza, destino);
  const corona = pieza.tipo === 'PEON' && destino.fila === ultimaFilaDe(pieza.bando, partida.variante.alto);
  const tipoFinal = corona ? 'DAMA' : pieza.tipo;
  piezas = piezasReemplazando(piezas, pieza.id, {
    tipo: tipoFinal, seMovio: true, cooldownHasta: ahora + DURACION[tipoFinal],
  });
  const provisional = { ...partida, piezas, alPaso: null, coronando: null };
  const { acabada, ganador } = partida.variante.condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

export const VARIANTE_AJEDREZ_KUNG_FU = Object.freeze({
  id: 'AJEDREZ_KUNG_FU',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_ESTANDAR,
  condicionDeVictoria,
});

/** Arma Ajedrez Kung Fu en la posición inicial estándar. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_KUNG_FU);
}
