/**
 * Ajedrez de los dados: el ajedrez que el *Libro de los Juegos* de Alfonso X (1283) cuenta que se jugaba
 * «más ayna» con un dado de seis caras, que decide qué pieza mueve cada turno. La equivalencia es la del
 * propio códice (fol. 4v): «pusieron el seys que es la mayor suerte del dado al Rey… el cinco all alfferza,
 * el quatro al Roque, el tres al cauallo, el dos all alffil, ell un punto que llaman as al peon».
 *
 * Se juega con las piezas y la posición del ajedrez de hoy —la alferza es la dama, el alfil es el alfil
 * moderno—: el dado ya alcanza para hacerlo distinto, y las piezas medievales lo harían muy lento. Hay
 * enroque (con el 6 del rey), captura al paso y coronación a elección.
 *
 * Con un dado no se puede exigir salir del jaque —la pieza que sale puede no servir para eso—, así que no
 * hay jaque ni jaque mate: el rey se puede dejar atacado, y gana quien lo captura. Si ninguna pieza del tipo
 * que salió puede moverse, se pierde el turno (ver `plano/dados.js`). Siguen las tablas por triple
 * repetición y por cincuenta jugadas; no la de material insuficiente, porque con el rey capturable siempre
 * se puede ganar.
 */

import { jugadasDe, siguienteBando } from '../partida.js';
import {
  CORONACIONES, PIEZAS, POSICION_INICIAL_ESTANDAR, coronarPieza, crearPartidaEstandar, enJaque,
  jugar as jugarEstandar, piezaEn,
} from './ajedrez-estandar.js';
import { condicionDeVictoriaConDados, crearMotorConDados, motivoDelFinalConDados } from '../dados.js';

export { CORONACIONES, enJaque, piezaEn };

/** Qué pieza mueve cada cara del dado, la del códice. */
export const TIPO_POR_CARA = Object.freeze({
  6: 'REY', 5: 'DAMA', 4: 'TORRE', 3: 'CABALLO', 2: 'ALFIL', 1: 'PEON',
});
/** Cómo se llama la pieza de cada cara, para el cartel del dado. */
export const NOMBRE_POR_CARA = Object.freeze({
  6: 'rey', 5: 'dama', 4: 'torre', 3: 'caballo', 2: 'alfil', 1: 'peón',
});

export const VARIANTE_AJEDREZ_DE_LOS_DADOS = Object.freeze({
  id: 'AJEDREZ_DE_LOS_DADOS',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_ESTANDAR,
  condicionDeVictoria: condicionDeVictoriaConDados,
  motivoDelFinal: motivoDelFinalConDados,
});

/** El enroque sin la condición de no pasar por casillas atacadas: acá el jaque no restringe nada. */
function destinosDeEnroque(partida, rey) {
  if (rey.seMovio) return [];
  const resultado = [];
  for (const [columnaTorre, paso] of [[7, 1], [0, -1]]) {
    const torre = piezaEn(partida, columnaTorre, rey.fila);
    if (torre === null || torre.tipo !== 'TORRE' || torre.bando !== rey.bando || torre.seMovio) continue;
    let libre = true;
    for (let c = rey.columna + paso; c !== columnaTorre; c += paso) {
      if (piezaEn(partida, c, rey.fila) !== null) libre = false;
    }
    if (libre) resultado.push({ columna: rey.columna + 2 * paso, fila: rey.fila });
  }
  return resultado;
}

/** Las jugadas de una pieza sin mirar el dado ni el jaque. La CPU las usa para medir qué arriesga. */
export function jugadasCrudasDe(partida, pieza) {
  if (partida.acabada || partida.coronando !== null) return [];
  const destinos = jugadasDe(partida, pieza);
  return pieza.tipo === 'REY' ? [...destinos, ...destinosDeEnroque(partida, pieza)] : destinos;
}

const motor = crearMotorConDados({
  caras: 6,
  tipoDeCara: TIPO_POR_CARA,
  siguienteBando,
  base: {
    crearPartida: () => crearPartidaEstandar(VARIANTE_AJEDREZ_DE_LOS_DADOS),
    jugadasCrudasDe,
    jugar: jugarEstandar,
    coronar: coronarPieza,
  },
});

export const {
  jugadasLegalesDe, sePuede, jugar, coronar, crearPartida,
} = motor;
