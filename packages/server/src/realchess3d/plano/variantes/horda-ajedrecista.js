/**
 * Horda Ajedrecista: el movimiento del ajedrez estándar —de
 * `ajedrez-estandar.js`, igual que `ajedrez-clasico.js`— con una posición
 * inicial asimétrica y una condición de victoria propia. Un bando (Blancas)
 * no tiene rey: son 32 peones ocupando un bloque compacto de cuatro filas, la
 * horda que da nombre a la variante. El otro (Negras) es el ejército
 * convencional completo, en su posición de siempre.
 *
 * Nada del movimiento cambia —ni el de los peones, ni el del resto de las
 * piezas, ni el enroque, ni la captura al paso, ni la coronación—, así que
 * `jugadasLegalesDe`, `jugar`, `coronarPieza`, `piezaEn`, `sePuede` y `enJaque`
 * se reutilizan de `ajedrez-estandar.js` tal cual. Lo único propio es la
 * condición de victoria: la horda no tiene rey, así que nunca se le puede dar
 * jaque mate —gana si da jaque mate al rey rival, pierde si se queda sin
 * peones—. `jugar` y `coronarPieza`, en `ajedrez-estandar.js`, ya leen la
 * condición de victoria desde `partida.variante.condicionDeVictoria` en vez
 * de tenerla fija, así que basta con que esta variante declare la suya.
 *
 * El bloque de 32 peones y la disposición del ejército convencional —tomada
 * tal cual de `POSICION_INICIAL_ESTANDAR`— son una decisión de este change,
 * no un dato relevado: ver el `design.md` de `horda-ajedrecista` por qué se
 * eligió así.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { siguienteBando } from '../partida.js';
import {
  CORONACIONES, PIEZAS, POSICION_INICIAL_ESTANDAR, coronarPieza as coronar, crearPartidaEstandar, enJaque,
  jugadasLegalesDe, jugar, piezaEn, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

/** El bando que juega la horda: fijo en esta variante, no hace falta que nadie más lo sepa. */
const BANDO_HORDA = 'BLANCO';

function pieza(tipo, bando, columna, fila) {
  return {
    tipo, bando, columna, fila, seMovio: false,
  };
}

const POSICION_INICIAL_HORDA = Object.freeze([
  // La horda: 32 peones sin rey, llenando las filas 0 a 3. Como en la Horda de siempre, sólo los de
  // las dos primeras filas tienen su avance doble: los de la tercera y la cuarta salen como ya movidos.
  ...Array.from({ length: 32 }, (_, indice) => ({
    ...pieza('PEON', BANDO_HORDA, indice % 8, Math.floor(indice / 8)), seMovio: indice >= 16,
  })),
  // El ejército convencional: la posición estándar de Negras, tal cual.
  ...POSICION_INICIAL_ESTANDAR.filter((datos) => datos.bando === 'NEGRO'),
]);

/** Si `bando` todavía tiene alguna jugada legal, con cualquiera de sus piezas. */
function tieneJugadas(partida, bando) {
  return partida.piezas.some((p) => p.bando === bando && jugadasLegalesDe(partida, p).length > 0);
}

/**
 * Gana el bando convencional si a la horda no le queda ningún peón; si no,
 * jaque mate de siempre —pero sólo puede dárselo al bando convencional, la
 * horda no tiene rey—; ahogado —tablas— si no hay jugadas y no se da ninguna
 * de las anteriores.
 */
function condicionDeVictoria(partida) {
  const bando = partida.turno;
  const rival = siguienteBando(partida.variante, bando);
  if (bando === BANDO_HORDA && !partida.piezas.some((p) => p.bando === BANDO_HORDA)) {
    return { acabada: true, ganador: rival };
  }
  if (tieneJugadas(partida, bando)) return { acabada: false, ganador: null };
  if (bando !== BANDO_HORDA && enJaque(partida, bando)) return { acabada: true, ganador: rival };
  return { acabada: true, ganador: null };
}

export const VARIANTE_HORDA_AJEDRECISTA = Object.freeze({
  id: 'HORDA_AJEDRECISTA',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_HORDA,
  condicionDeVictoria,
});

/** Arma Horda Ajedrecista en su posición inicial asimétrica. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_HORDA_AJEDRECISTA);
}
