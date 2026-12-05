import { soltarFicha, tableroVacioCuatro, type TableroCuatro } from '@juegos/engine';
import type { EjemploTablero } from './tipos';

/**
 * La posición de un ejemplo de tablero: sus jugadas desde el tablero vacío, empezando las
 * rojas (asiento 0), con las reglas del motor; `turno` es a quien le toca la jugada marcada.
 */
export function posicionEjemplo(e: EjemploTablero): {
  tablero: TableroCuatro;
  turno: number;
  ultima: number | null;
} {
  let tablero = tableroVacioCuatro();
  let ultima: number | null = null;
  e.jugadas.forEach((columna, i) => {
    const r = soltarFicha(tablero, columna, i % 2);
    tablero = r.tablero;
    ultima = r.casilla;
  });
  return { tablero, turno: e.jugadas.length % 2, ultima };
}
