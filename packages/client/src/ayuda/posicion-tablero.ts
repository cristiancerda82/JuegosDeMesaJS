import {
  LINEAS_MOLINO,
  molino,
  reversi,
  soltarFicha,
  tableroVacioCuatro,
  volteadasReversi,
  type TableroCuatro,
} from '@juegos/engine';
import type { EjemploTablero } from './tipos';

/**
 * La posición de un ejemplo de tablero: sus jugadas desde la posición inicial, empezando el
 * asiento 0 (las rojas o las negras), con las reglas del motor; `turno` es a quien le toca la
 * jugada marcada.
 */
export function posicionEjemplo(e: EjemploTablero): {
  tablero: TableroCuatro;
  turno: number;
  ultima: number | null;
} {
  if (e.juego === 'molino') {
    const inicial = molino.crear({ empieza: 0, volar: true }, 'ejemplo');
    if (!inicial.ok) throw new Error(inicial.error);
    let estado = inicial.valor;
    for (const punto of e.jugadas) {
      estado = molino.transicion(estado, estado.turno, { tipo: 'poner', punto });
    }
    return { tablero: estado.puntos, turno: estado.turno, ultima: e.jugadas.at(-1) ?? null };
  }
  if (e.juego === 'reversi') {
    // Las negras las lleva el asiento 0 y empiezan desde la posición inicial.
    const inicial = reversi.crear({ negras: 0 }, 'ejemplo');
    if (!inicial.ok) throw new Error(inicial.error);
    let estado = inicial.valor;
    for (const casilla of e.jugadas) {
      estado = reversi.transicion(estado, estado.turno, { tipo: 'poner', casilla });
    }
    const ultima = e.jugadas.at(-1) ?? null;
    return { tablero: estado.tablero, turno: estado.turno, ultima };
  }
  let tablero = tableroVacioCuatro();
  let ultima: number | null = null;
  e.jugadas.forEach((columna, i) => {
    const r = soltarFicha(tablero, columna, i % 2);
    tablero = r.tablero;
    ultima = r.casilla;
  });
  return { tablero, turno: e.jugadas.length % 2, ultima };
}

/**
 * El tablero de un ejemplo tras su jugada marcada y las casillas que se resaltan: la ficha nueva
 * y, en el Reversi, las que voltea.
 */
export function despuesEjemplo(e: EjemploTablero): {
  tablero: TableroCuatro;
  resaltadas: number[];
} {
  const p = posicionEjemplo(e);
  if (e.juego === 'molino') {
    const tablero = [...p.tablero];
    tablero[e.marcada] = p.turno;
    const linea = LINEAS_MOLINO.find(
      (l) => l.includes(e.marcada) && l.every((q) => tablero[q] === p.turno),
    );
    return { tablero, resaltadas: linea ? [...linea] : [e.marcada] };
  }
  if (e.juego === 'reversi') {
    const volteadas = volteadasReversi(p.tablero, e.marcada, p.turno);
    const tablero = [...p.tablero];
    for (const i of [e.marcada, ...volteadas]) tablero[i] = p.turno;
    return { tablero, resaltadas: [e.marcada, ...volteadas] };
  }
  const r = soltarFicha(p.tablero, e.marcada, p.turno);
  return { tablero: r.tablero, resaltadas: [r.casilla] };
}
