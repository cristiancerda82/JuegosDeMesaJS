/**
 * El tablero plano: un rectángulo de ancho × alto casillas, sin la topología
 * del cubo. Aquí no hay caras ni aristas: una casilla fuera de los límites
 * simplemente no existe, y un rayo que llega al borde se acaba.
 *
 * Una variante puede además declarar `esAgujero(columna, fila)`, opcional: un
 * bloque de casillas, dentro de los límites, que tampoco existen —ver
 * `ajedrez-circunferencial.js`—. Sin `esAgujero`, el tablero es el rectángulo
 * de siempre.
 *
 * Como `board/model.js`, no importa Three.js: es lógica pura.
 */

/** Si la casilla (columna, fila) cae dentro del tablero. */
export function dentroDelTablero({ ancho, alto, esAgujero }, columna, fila) {
  return columna >= 0 && columna < ancho && fila >= 0 && fila < alto && !esAgujero?.(columna, fila);
}

/** Todas las casillas del tablero, como { columna, fila }. */
export function casillasDelTablero({ ancho, alto, esAgujero }) {
  const casillas = [];
  for (let fila = 0; fila < alto; fila += 1) {
    for (let columna = 0; columna < ancho; columna += 1) {
      if (!esAgujero?.(columna, fila)) casillas.push({ columna, fila });
    }
  }
  return casillas;
}

/** Dos casillas son la misma si comparten columna y fila. */
export function mismaCasilla(a, b) {
  return a.columna === b.columna && a.fila === b.fila;
}
