/**
 * El Rey Invertido: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`— con una posición inicial distinta: el rey
 * de Blancas arranca en d6, dos casillas delante de la dama de Negras, en vez
 * de en su casilla de siempre.
 *
 * d7 —la primera casilla que se probó, justo delante de la dama— es la
 * casilla de salida del peón d de Negras en Ajedrez Clásico: dos piezas no
 * pueden compartir casilla, y de todos modos ese peón bloquearía la línea de
 * la dama por la columna d, dejando al rey fuera de jaque. Quitar sólo el
 * peón tampoco alcanza: con el rey en d7, rodeado por el rey, el alfil (c8) y
 * el caballo (b8) de Negras además de sus peones vecinos, Blancas no tiene
 * ninguna jugada legal —mate antes de la primera jugada, confirmado
 * recorriendo `jugadasLegalesDe` de cada pieza en esa posición—. Ambos
 * hallazgos, y por qué se resolvieron así, están documentados en el
 * `design.md` de este change.
 *
 * La solución: se quita el peón d de Negras (la columna d queda despejada) y
 * el rey de Blancas arranca en d6, una casilla más atrás. Sigue en jaque —la
 * dama en d8 lo amenaza a lo largo de la columna despejada, sin necesitar
 * ningún código nuevo: `enJaqueConPiezas` de `ajedrez-estandar.js` ya recorre
 * las piezas rivales buscando quién amenaza al rey, sea cual sea la posición
 * inicial—, pero lejos del cúmulo de piezas defensoras de Negras como para
 * tener jugadas legales.
 *
 * El resto de las reglas —movimiento de cada pieza, jaque mate, ahogado,
 * captura al paso, coronación— se reutiliza sin ningún cambio, mismo patrón
 * que Carga de la Brigada Ligera o Ajedrez Wild: sólo cambia `posicionInicial`.
 * El enroque de Blancas se pierde en la práctica —su rey ya no está junto a
 * sus torres—, pero `destinosDeEnroque` no necesita ningún cambio: simplemente
 * no encuentra al rey donde lo busca.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque, jugadasLegalesDe,
  jugar, piezaEn, POSICION_INICIAL_ESTANDAR, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, condicionDeVictoria, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

const POSICION_INICIAL_REY_INVERTIDO = Object.freeze(
  POSICION_INICIAL_ESTANDAR
    .filter((datos) => !(datos.tipo === 'PEON' && datos.bando === 'NEGRO' && datos.columna === 3))
    .map((datos) => (datos.tipo === 'REY' && datos.bando === 'BLANCO' ? { ...datos, columna: 3, fila: 5 } : datos)),
);

export const VARIANTE_REY_INVERTIDO = Object.freeze({
  id: 'REY_INVERTIDO',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_REY_INVERTIDO,
  condicionDeVictoria,
});

/** Arma El Rey Invertido en su posición inicial: el rey de Blancas en d6, en jaque desde el arranque. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_REY_INVERTIDO);
}
