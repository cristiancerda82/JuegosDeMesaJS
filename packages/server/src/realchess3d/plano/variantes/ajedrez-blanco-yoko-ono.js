/**
 * Ajedrez Blanco (Yoko Ono): el "White Chess Set" ("Play It by Trust") de
 * Yoko Ono, 1966 —documentado por el museo mumok de Viena—. Ajedrez clásico
 * sin ningún cambio de reglas: mismo tablero de 8×8, misma posición inicial,
 * mismo movimiento, mismo enroque, misma captura al paso, misma coronación
 * por elección, mismo jaque mate real. Lo único propio de esta variante es la
 * presentación —ver `scene-plano/escena.js` y `scene-plano/piezas.js`—: el
 * tablero y las piezas de los dos bandos se ven todos del mismo tono, en vez
 * del contraste de siempre. La fuente lo describe así: "With her chess set,
 * created in 1966, which included both board and pieces, all in uniform
 * white, she produced a paradoxical situation that demonstrated the
 * absurdity of traditional dualistic thinking in categories of winners and
 * losers, victors and vanquished."
 *
 * Mismo patrón que `ajedrez-clasico.js`: no se reutiliza ese módulo
 * directamente porque su `VARIANTE` lleva el `id` de Ajedrez Clásico fijo
 * adentro —ver `design.md`—.
 *
 * Como `plano/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, POSICION_INICIAL_ESTANDAR, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar,
  enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

export const VARIANTE_AJEDREZ_BLANCO_YOKO_ONO = Object.freeze({
  id: 'AJEDREZ_BLANCO_YOKO_ONO',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_ESTANDAR,
  condicionDeVictoria,
});

/** Arma Ajedrez Blanco (Yoko Ono) en su posición inicial. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_BLANCO_YOKO_ONO);
}
