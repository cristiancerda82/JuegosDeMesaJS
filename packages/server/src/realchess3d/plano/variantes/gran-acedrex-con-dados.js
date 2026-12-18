/**
 * Gran Acedrex con dados: el Grant Acedrex de Alfonso X —el mismo tablero de 12×12, las mismas piezas y la
 * misma coronación por columna que El Ajedrez Unicornio (`ajedrez-unicornio.js`)— jugado como el propio
 * *Libro de los Juegos* dice que se juega «mas ayna», con un dado de ocho caras (fol. 82r): «el Rey… ha los
 * viij puntos. E la Aanca los siete puntos. E ell Vnicornio los seys. E el Roque los cinco. E el Leon los
 * quatro puntos. E la Cocatriz los tres. E la Zaraffa los dos. E los Peones ell un punto».
 *
 * Como en el Ajedrez de los dados, no hay jaque: gana quien captura al rey rival, y si ninguna pieza del tipo
 * que salió puede moverse se pierde el turno (ver `plano/dados.js`). Sin dado, el Grant Acedrex además se
 * ganaba dejando al rival con el rey solo; con el rey capturable esa regla no hace falta.
 */

import { crearPartida as crearPartidaGenerica, jugadasDe, siguienteBando } from '../partida.js';
import {
  CORONACIONES, PIEZAS, POSICION_INICIAL, coronar as coronarUnicornio, enJaque, jugar as jugarUnicornio, piezaEn,
} from './ajedrez-unicornio.js';
import { condicionDeVictoriaConDados, crearMotorConDados, motivoDelFinalConDados } from '../dados.js';

export { CORONACIONES, enJaque, piezaEn };

/** Qué pieza mueve cada cara del dado de ocho, la del códice. La cocatriz es el alfil de este motor. */
export const TIPO_POR_CARA = Object.freeze({
  8: 'REY', 7: 'AANCA', 6: 'UNICORNIO', 5: 'TORRE', 4: 'LEON', 3: 'ALFIL', 2: 'JIRAFA', 1: 'PEON',
});
/** Cómo se llama la pieza de cada cara, para el cartel del dado: los nombres del códice. */
export const NOMBRE_POR_CARA = Object.freeze({
  8: 'rey', 7: 'aanca', 6: 'unicornio', 5: 'roque', 4: 'león', 3: 'cocatriz', 2: 'jirafa', 1: 'peón',
});

export const VARIANTE_GRAN_ACEDREX_CON_DADOS = Object.freeze({
  id: 'GRAN_ACEDREX_CON_DADOS',
  ancho: 12,
  alto: 12,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria: condicionDeVictoriaConDados,
  motivoDelFinal: motivoDelFinalConDados,
});

/** Las jugadas de una pieza sin mirar el dado ni el jaque. La CPU las usa para medir qué arriesga. */
export function jugadasCrudasDe(partida, pieza) {
  if (partida.acabada || partida.coronando !== null) return [];
  return jugadasDe(partida, pieza);
}

const motor = crearMotorConDados({
  caras: 8,
  tipoDeCara: TIPO_POR_CARA,
  siguienteBando,
  base: {
    crearPartida: () => ({
      ...crearPartidaGenerica(VARIANTE_GRAN_ACEDREX_CON_DADOS), alPaso: null, coronando: null,
    }),
    jugadasCrudasDe,
    jugar: jugarUnicornio,
    coronar: coronarUnicornio,
  },
});

export const {
  jugadasLegalesDe, sePuede, jugar, coronar, crearPartida,
} = motor;
