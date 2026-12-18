/**
 * Ajedrez Fianchetto: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`— con dos cambios: los alfiles y las torres
 * de cada bando arrancan intercambiados —alfiles en las esquinas, torres en
 * las casillas de siempre de los alfiles—, y ningún bando puede enrocar.
 *
 * El intercambio de alfiles y torres es sólo posición inicial: reutiliza el
 * movimiento de cada pieza sin cambios, mismo patrón ya usado en
 * `ajedrez-mongredian.js` con alfiles y caballos. Apagar el enroque, en
 * cambio, es un cambio de regla: como las torres siguen presentes y sin
 * moverse en la fila del rey, `destinosDeEnroque` de `ajedrez-estandar.js`
 * las seguiría encontrando y ofrecería el enroque igual que siempre si se
 * reutilizara sin cambios. Necesita su propio `jugadasLegalesDe` —calcado del
 * de `ajedrez-estandar.js` salvo la línea que agrega `destinosDeEnroque` para
 * el rey— y su propia `condicionDeVictoria`: la de `ajedrez-estandar.js` no
 * sirve tal cual porque su jaque mate/ahogado llama, puertas adentro, al
 * `jugadasLegalesDe` de ese mismo módulo —que sigue ofreciendo enroque—, no
 * al de acá (mismo patrón ya usado en `ajedrez-separados.js`). No hace falta
 * tocar `destinosDeEnroque` ni `piezasTrasJugada` de `ajedrez-estandar.js`:
 * como esta variante nunca ofrece un movimiento de rey de dos casillas como
 * jugada legal, ese camino simplemente nunca se ejecuta.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { mismaCasilla } from '../tablero.js';
import { jugadasDe, siguienteBando } from '../partida.js';
import {
  CORONACIONES, PIEZAS, coronarPieza as coronar, crearPartidaEstandar, enJaque, enJaqueConPiezas,
  jugar, piezaEn, piezasTrasJugada, POSICION_INICIAL_ESTANDAR,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, enJaque, jugar, piezaEn,
};

const ORDEN_PRIMERA_FILA_FIANCHETTO = Object.freeze(['ALFIL', 'CABALLO', 'TORRE', 'DAMA', 'REY', 'TORRE', 'CABALLO', 'ALFIL']);

function filaTraseraDe(bando) {
  const fila = bando === 'BLANCO' ? 0 : 7;
  return ORDEN_PRIMERA_FILA_FIANCHETTO.map((tipo, columna) => ({
    tipo, bando, columna, fila, seMovio: false,
  }));
}

const POSICION_INICIAL_FIANCHETTO = Object.freeze([
  ...filaTraseraDe('BLANCO'),
  ...filaTraseraDe('NEGRO'),
  ...POSICION_INICIAL_ESTANDAR.filter((datos) => datos.tipo === 'PEON'),
]);

/** Igual que `jugadasLegalesDe` de `ajedrez-estandar.js`, pero sin agregar nunca el enroque. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada || partida.coronando !== null) return [];
  const candidatas = jugadasDe(partida, pieza);
  return candidatas.filter((destino) => {
    const piezasTrasLaJugada = piezasTrasJugada(partida, pieza, destino);
    return !enJaqueConPiezas(piezasTrasLaJugada, pieza.bando, partida.variante);
  });
}

export function sePuede(partida, pieza, destino) {
  return jugadasLegalesDe(partida, pieza).some((c) => mismaCasilla(c, destino));
}

function tieneJugadas(partida, bando) {
  return partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
}

/** Jaque mate si no hay jugadas y el rey está en jaque; ahogado —tablas— si no hay jugadas y no lo está. */
export function condicionDeVictoria(partida) {
  const bando = partida.turno;
  if (tieneJugadas(partida, bando)) return { acabada: false, ganador: null };
  if (enJaque(partida, bando)) return { acabada: true, ganador: siguienteBando(partida.variante, bando) };
  return { acabada: true, ganador: null };
}

export const VARIANTE_AJEDREZ_FIANCHETTO = Object.freeze({
  id: 'AJEDREZ_FIANCHETTO',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_FIANCHETTO,
  condicionDeVictoria,
  // Se gana dando mate como en el clásico: también hay tablas por material insuficiente.
  tablasPorMaterial: true,
});

/** Arma Ajedrez Fianchetto en su posición inicial: alfiles y torres intercambiados, sin enroque. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_FIANCHETTO);
}
