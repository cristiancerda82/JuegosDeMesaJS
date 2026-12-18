/**
 * Blancas comienzan sin piezas: Negras arranca con el ejército completo de
 * Ajedrez Clásico, en sus casillas de siempre. Blancas arranca sin ninguna
 * pieza en el tablero: en cada uno de sus turnos, mientras le falten piezas
 * por colocar, coloca una —el rey primero y obligatoriamente en el primer
 * turno, después cualquiera de las que le queden, a elección del jugador— en
 * una casilla vacía de su primera o segunda fila, sin dejar a su propio rey
 * en jaque. Completada la colocación, Blancas juega el resto de la partida
 * con las mismas reglas que Ajedrez Clásico, igual que Negras desde el
 * principio.
 *
 * `colocacionesLegalesDe` reutiliza `enJaqueConPiezas` de
 * `ajedrez-estandar.js` tal cual —una función pura sobre una lista de
 * piezas—, así que no hace falta ninguna lógica de jaque propia: alcanza con
 * probar la pieza candidata sobre la lista actual. `jugar` y `coronarPieza`
 * de `ajedrez-estandar.js` se reexportan sin cambios porque ya buscan
 * `partida.variante.condicionDeVictoria` de manera dinámica, así que la
 * condición de victoria propia de esta variante —que evalúa colocaciones en
 * vez de jugadas mientras a Blancas le falten piezas— queda enganchada
 * automáticamente en cualquier jugada posterior a la colocación, sin tocar
 * `ajedrez-estandar.js`. La condición de victoria estándar no se puede
 * reutilizar tal cual durante la fase de colocación porque su jaque
 * mate/ahogado llama a su propio `jugadasLegalesDe` —que no sabe que una
 * pieza de Blancas todavía sin colocar no se puede mover—, así que esta
 * variante tiene la suya propia, aunque con la misma forma.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada —o
 * colocación— devuelve otra.
 */

import { mismaCasilla } from '../tablero.js';
import { siguienteBando } from '../partida.js';
import {
  CORONACIONES, PIEZAS, coronarPieza as coronar, crearPartidaEstandar, enJaque, enJaqueConPiezas,
  jugadasLegalesDe as jugadasLegalesDeEstandar, jugar, piezaEn, POSICION_INICIAL_ESTANDAR,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, enJaque, jugar, piezaEn,
};

const POSICION_INICIAL_BLANCAS_SIN_PIEZAS = Object.freeze(
  POSICION_INICIAL_ESTANDAR.filter((datos) => datos.bando === 'NEGRO'),
);

const PIEZAS_POR_COLOCAR_INICIAL = Object.freeze({
  REY: 1, DAMA: 1, TORRE: 2, ALFIL: 2, CABALLO: 2, PEON: 8,
});

function algunoPorColocar(partida) {
  return Object.values(partida.blancasRestantes).some((cantidad) => cantidad > 0);
}

/**
 * ['REY'] hasta que se coloca; después, todos los tipos que todavía le quedan a Blancas. Con una
 * casilla, como en Shōgi y Sittuyin, sólo los que se pueden colocar ahí de verdad: en el turno de
 * Blancas, en una casilla libre de sus dos primeras filas y sin dejar a su rey en jaque.
 */
export function tiposDisponiblesParaColocar(partida, columna, fila) {
  const tipos = partida.blancasRestantes.REY > 0
    ? ['REY']
    : Object.keys(partida.blancasRestantes).filter((tipo) => partida.blancasRestantes[tipo] > 0);
  if (columna === undefined) return tipos;
  if (partida.acabada || partida.turno !== 'BLANCO') return [];
  return tipos.filter((tipo) => colocacionesLegalesDe(partida, tipo)
    .some((destino) => destino.columna === columna && destino.fila === fila));
}

/** Las casillas vacías de la primera o segunda fila de Blancas donde `tipo` se puede colocar sin dejar su rey en jaque. */
export function colocacionesLegalesDe(partida, tipo) {
  if (!tiposDisponiblesParaColocar(partida).includes(tipo)) return [];
  const candidatas = [];
  for (const fila of [0, 1]) {
    for (let columna = 0; columna < partida.variante.ancho; columna += 1) {
      if (piezaEn(partida, columna, fila) === null) candidatas.push({ columna, fila });
    }
  }
  return candidatas.filter((destino) => {
    const piezaCandidata = {
      id: '__candidata__', tipo, bando: 'BLANCO', columna: destino.columna, fila: destino.fila, seMovio: false,
    };
    return !enJaqueConPiezas([...partida.piezas, piezaCandidata], 'BLANCO', partida.variante);
  });
}

/** Coloca `tipo` en `destino`, descuenta lo que le queda a Blancas y pasa el turno a Negras. */
export function colocar(partida, tipo, destino) {
  const id = `bp${partida.blancasSiguienteId}`;
  const piezaNueva = Object.freeze({
    id, tipo, bando: 'BLANCO', columna: destino.columna, fila: destino.fila, seMovio: false,
  });
  const piezas = [...partida.piezas, piezaNueva];
  const blancasRestantes = { ...partida.blancasRestantes, [tipo]: partida.blancasRestantes[tipo] - 1 };
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = {
    ...partida, piezas, blancasRestantes, blancasSiguienteId: partida.blancasSiguienteId + 1, turno,
  };
  const { acabada, ganador } = partida.variante.condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

/** Ninguna pieza de Blancas se mueve mientras le queda algo por colocar; el resto, las jugadas de siempre. */
export function jugadasLegalesDe(partida, pieza) {
  if (pieza.bando === 'BLANCO' && algunoPorColocar(partida)) return [];
  return jugadasLegalesDeEstandar(partida, pieza);
}

export function sePuede(partida, pieza, destino) {
  return jugadasLegalesDe(partida, pieza).some((c) => mismaCasilla(c, destino));
}

function tieneColocacionLegal(partida) {
  return tiposDisponiblesParaColocar(partida).some((tipo) => colocacionesLegalesDe(partida, tipo).length > 0);
}

function tieneJugadas(partida, bando) {
  return partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
}

/**
 * Mientras a Blancas le queda algo por colocar, evalúa si tiene alguna
 * colocación legal en vez de alguna jugada legal: sin ninguna, gana Negras si
 * el rey de Blancas está en jaque, o tablas si no. El resto de los casos es
 * el jaque mate/ahogado de siempre, con el `jugadasLegalesDe` de este módulo.
 */
export function condicionDeVictoria(partida) {
  if (partida.turno === 'BLANCO' && algunoPorColocar(partida)) {
    if (tieneColocacionLegal(partida)) return { acabada: false, ganador: null };
    return enJaque(partida, 'BLANCO')
      ? { acabada: true, ganador: 'NEGRO' }
      : { acabada: true, ganador: null };
  }
  const { turno: bando } = partida;
  if (tieneJugadas(partida, bando)) return { acabada: false, ganador: null };
  return enJaque(partida, bando)
    ? { acabada: true, ganador: siguienteBando(partida.variante, bando) }
    : { acabada: true, ganador: null };
}

export const VARIANTE_BLANCAS_SIN_PIEZAS = Object.freeze({
  id: 'BLANCAS_SIN_PIEZAS',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_BLANCAS_SIN_PIEZAS,
  condicionDeVictoria,
});

/** Arma Blancas comienzan sin piezas: Negras completo, Blancas vacío, lista para que Blancas coloque su rey. */
export function crearPartida() {
  const base = crearPartidaEstandar(VARIANTE_BLANCAS_SIN_PIEZAS);
  return { ...base, blancasRestantes: { ...PIEZAS_POR_COLOCAR_INICIAL }, blancasSiguienteId: 0 };
}
