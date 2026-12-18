/**
 * Variante de Ajedrez Débil: el ajedrez estándar completo —de
 * `ajedrez-estandar.js`, igual que `ajedrez-clasico.js`— con una posición
 * inicial asimétrica: Blancas arranca con el ejército completo de Ajedrez
 * Clásico; Negras arranca sólo con su rey, siete caballos y dieciséis
 * peones —sin dama, sin torres, sin alfiles—.
 *
 * A diferencia de Horda Ajedrecista, los dos bandos tienen rey acá, así que
 * el jaque mate y el ahogado funcionan exactamente como en Ajedrez Clásico,
 * sin ninguna condición de victoria propia. Sin torres, Negras nunca puede
 * enrocar, pero no hace falta ningún código para eso: `destinosDeEnroque`
 * ya devuelve una lista vacía en cuanto no encuentra una torre propia sin
 * mover en la esquina, mismo razonamiento ya usado en Ajedrez Jubilado y
 * Revuelta de Campesinos.
 *
 * La disposición exacta de Negras —rey y caballos llenando la octava fila,
 * peones llenando la séptima y la sexta— es una decisión de este change, no
 * un dato relevado: ver el `design.md` de `ajedrez-debil` por qué se eligió
 * así.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import {
  CORONACIONES, PIEZAS, condicionDeVictoria, coronarPieza as coronar, crearPartidaEstandar, enJaque, jugadasLegalesDe,
  jugar, piezaEn, POSICION_INICIAL_ESTANDAR, sePuede,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};

function pieza(tipo, bando, columna, fila) {
  return {
    tipo, bando, columna, fila, seMovio: false,
  };
}

const REY_Y_CABALLOS_NEGRAS = Object.freeze(
  Array.from({ length: 8 }, (_, columna) => pieza(columna === 4 ? 'REY' : 'CABALLO', 'NEGRO', columna, 7)),
);

const PEONES_NEGRAS = Object.freeze([
  ...Array.from({ length: 8 }, (_, columna) => pieza('PEON', 'NEGRO', columna, 6)),
  ...Array.from({ length: 8 }, (_, columna) => pieza('PEON', 'NEGRO', columna, 5)),
]);

const POSICION_INICIAL_DEBIL = Object.freeze([
  ...POSICION_INICIAL_ESTANDAR.filter((datos) => datos.bando === 'BLANCO'),
  ...REY_Y_CABALLOS_NEGRAS,
  ...PEONES_NEGRAS,
]);

export const VARIANTE_AJEDREZ_DEBIL = Object.freeze({
  id: 'AJEDREZ_DEBIL',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_DEBIL,
  condicionDeVictoria,
});

/** Arma Variante de Ajedrez Débil en su posición inicial asimétrica. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_DEBIL);
}
