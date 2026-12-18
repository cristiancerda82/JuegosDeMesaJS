/**
 * Carga de la Brigada Ligera: el ajedrez estándar completo —de
 * `ajedrez-estandar.js`, igual que `ajedrez-clasico.js`— con una posición
 * inicial asimétrica: Blancas arranca con su rey, sus ocho peones y siete
 * caballos llenando el resto de su fila trasera; Negras arranca con su rey,
 * sus ocho peones y tres damas —en a8, d8 y h8, confirmado con el usuario
 * durante el propose de este change—, con el resto de su fila trasera vacío.
 *
 * Sin torres de fábrica en ningún bando, ninguno de los dos puede enrocar,
 * pero no hace falta ningún código para eso: `destinosDeEnroque` ya devuelve
 * una lista vacía en cuanto no encuentra una torre propia sin mover en la
 * esquina, mismo razonamiento ya usado en Ajedrez Jubilado, Revuelta de
 * Campesinos y Variante de Ajedrez Débil.
 *
 * La disposición exacta de Negras —tres damas para ocho casillas, dejando
 * las demás vacías— es una decisión de este change, no un dato relevado: ver
 * el `design.md` de `carga-de-la-brigada-ligera` por qué se eligió así.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque, jugadasLegalesDe,
  jugar, piezaEn, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, condicionDeVictoria, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

function pieza(tipo, bando, columna, fila) {
  return {
    tipo, bando, columna, fila, seMovio: false,
  };
}

const REY_Y_CABALLOS_BLANCAS = Object.freeze(
  Array.from({ length: 8 }, (_, columna) => pieza(columna === 4 ? 'REY' : 'CABALLO', 'BLANCO', columna, 0)),
);

const PEONES_BLANCAS = Object.freeze(
  Array.from({ length: 8 }, (_, columna) => pieza('PEON', 'BLANCO', columna, 1)),
);

const REY_Y_DAMAS_NEGRAS = Object.freeze([
  pieza('DAMA', 'NEGRO', 0, 7),
  pieza('REY', 'NEGRO', 4, 7),
  pieza('DAMA', 'NEGRO', 3, 7),
  pieza('DAMA', 'NEGRO', 7, 7),
]);

const PEONES_NEGRAS = Object.freeze(
  Array.from({ length: 8 }, (_, columna) => pieza('PEON', 'NEGRO', columna, 6)),
);

const POSICION_INICIAL_BRIGADA_LIGERA = Object.freeze([
  ...REY_Y_CABALLOS_BLANCAS,
  ...PEONES_BLANCAS,
  ...REY_Y_DAMAS_NEGRAS,
  ...PEONES_NEGRAS,
]);

export const VARIANTE_CARGA_DE_LA_BRIGADA_LIGERA = Object.freeze({
  id: 'CARGA_DE_LA_BRIGADA_LIGERA',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_BRIGADA_LIGERA,
  condicionDeVictoria,
});

/** Arma Carga de la Brigada Ligera en su posición inicial asimétrica: siete caballos contra tres damas. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_CARGA_DE_LA_BRIGADA_LIGERA);
}
