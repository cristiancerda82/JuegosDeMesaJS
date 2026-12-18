/**
 * Ajedrez Republicano: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`—, con el ejército de cada bando sin rey ni
 * dama, y una condición de victoria propia: gana quien captura todas las
 * piezas rivales o deja al rival sin ninguna jugada legal. No hay tablas por
 * ahogado en esta variante.
 *
 * Sin ningún rey en ningún bando, `enJaqueConPiezas` —en `ajedrez-estandar.js`—
 * nunca encuentra uno y devuelve `false` sin ningún caso especial, así que
 * `jugadasLegalesDe`, `jugar`, `coronarPieza`, `piezaEn`, `sePuede` y `enJaque`
 * se reutilizan tal cual: ninguna jugada se filtra por "dejar al propio rey en
 * jaque" —no hay ninguno que dejar en jaque— y el enroque nunca se ofrece,
 * porque `destinosDeEnroque` sólo se llama para piezas de tipo `REY`.
 *
 * `CORONACIONES` es propia, sin dama: un peón nunca puede coronar en algo que
 * esta variante no tiene.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { siguienteBando } from '../partida.js';
import {
  PIEZAS, POSICION_INICIAL_ESTANDAR, coronarPieza as coronar, crearPartidaEstandar, enJaque, jugadasLegalesDe, jugar,
  piezaEn, sePuede,
} from './ajedrez-estandar.js';

export {
  coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

/** En qué puede coronar un peón acá: nunca en dama, porque esta variante no tiene. */
export const CORONACIONES = Object.freeze(['TORRE', 'ALFIL', 'CABALLO']);

const POSICION_INICIAL_REPUBLICANA = Object.freeze(
  POSICION_INICIAL_ESTANDAR.filter((datos) => datos.tipo !== 'REY' && datos.tipo !== 'DAMA'),
);

/** Si `bando` todavía tiene alguna jugada legal, con cualquiera de sus piezas. */
function tieneJugadas(partida, bando) {
  return partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
}

/**
 * Gana quien deja al rival sin ninguna jugada legal —capturando todas sus
 * piezas, o simplemente bloqueándolo—. Nunca hay tablas: quedarse sin
 * jugadas es una derrota, no un ahogado.
 */
function condicionDeVictoria(partida) {
  const bando = partida.turno;
  const rival = siguienteBando(partida.variante, bando);
  if (tieneJugadas(partida, bando)) return { acabada: false, ganador: null };
  return { acabada: true, ganador: rival };
}

export const VARIANTE_AJEDREZ_REPUBLICANO = Object.freeze({
  id: 'AJEDREZ_REPUBLICANO',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_REPUBLICANA,
  condicionDeVictoria,
});

/** Arma Ajedrez Republicano en su posición inicial, sin rey ni dama. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_REPUBLICANO);
}
