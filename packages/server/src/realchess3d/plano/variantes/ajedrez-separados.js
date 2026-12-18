/**
 * Ajedrez Separados: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`— con dos cambios: cada dama arranca en el
 * campo rival, en la primera casilla de ese lado por su columna —Blancas en d5,
 * Negras en d4—, y ningún bando puede enrocar.
 *
 * Al principio iban en la casilla de la dama rival (d8 y d1), pero ahí cada una
 * quedaba pegada al rey rival: los dos reyes arrancaban en jaque y la única jugada
 * de cada bando era comerse esa dama. En d5 y d4 nadie arranca en jaque
 * (decidido con el usuario en la revisión de las jugadas, diciembre de 2026).
 *
 * El intercambio de damas es sólo posición inicial: reutiliza el movimiento
 * de la dama sin cambios. Apagar el enroque, en cambio, es un cambio de
 * regla, y necesita su propio `jugadasLegalesDe` —calcado del de
 * `ajedrez-estandar.js` salvo la línea que agrega `destinosDeEnroque` para
 * el rey— y su propia `condicionDeVictoria`: la de `ajedrez-estandar.js` no
 * sirve tal cual porque su jaque mate/ahogado llama, puertas adentro, al
 * `jugadasLegalesDe` de ese mismo módulo —que sigue ofreciendo enroque—, no
 * al de acá (mismo problema ya resuelto así en `blancas-sin-piezas.js`). No
 * hace falta tocar `destinosDeEnroque` ni `piezasTrasJugada` de
 * `ajedrez-estandar.js`: como esta variante nunca ofrece un movimiento de
 * rey de dos casillas como jugada legal, ese camino simplemente nunca se
 * ejecuta.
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

const POSICION_INICIAL_SEPARADOS = Object.freeze(
  POSICION_INICIAL_ESTANDAR.map((datos) => {
    if (datos.tipo !== 'DAMA') return datos;
    const filaDelCampoRival = datos.bando === 'BLANCO' ? 4 : 3;
    return { ...datos, fila: filaDelCampoRival };
  }),
);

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

export const VARIANTE_AJEDREZ_SEPARADOS = Object.freeze({
  id: 'AJEDREZ_SEPARADOS',
  ancho: 8,
  alto: 8,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL_SEPARADOS,
  condicionDeVictoria,
  // Se gana dando mate como en el clásico: también hay tablas por material insuficiente.
  tablasPorMaterial: true,
});

/** Arma Ajedrez Separados en su posición inicial: cada dama en el campo rival, resto de siempre. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_SEPARADOS);
}
