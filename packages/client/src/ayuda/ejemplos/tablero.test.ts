import {
  columnasLibres,
  filaLibre,
  lineaDesde,
  soltarFicha,
  tableroVacioCuatro,
  type TableroCuatro,
} from '@juegos/engine';
import { expect, test } from 'vitest';
import { posicionEjemplo } from '../posicion-tablero';
import { verificador } from './comprobar';
import { TABLERO } from './tablero';

const tablero = verificador(TABLERO);

/** ¿Gana en el acto quien juega `asiento` en alguna columna? */
const ganaEnElActo = (t: TableroCuatro, asiento: number) =>
  columnasLibres(t).some((c) => {
    const { tablero: nuevo, casilla } = soltarFicha(t, c, asiento);
    return lineaDesde(nuevo, casilla).length > 0;
  });

test('4 en raya: la jugada que gana y la que tapa la línea del rival', () => {
  const linea = tablero.ejemplo('cuatroEnRaya', 'linea', 'tablero');
  const p1 = posicionEjemplo(linea);
  expect(p1.turno).toBe(0);
  const gana = soltarFicha(p1.tablero, linea.marcada, p1.turno);
  expect(lineaDesde(gana.tablero, gana.casilla)).toHaveLength(4);

  const bloquear = tablero.ejemplo('cuatroEnRaya', 'bloquear', 'tablero');
  const p2 = posicionEjemplo(bloquear);
  // Las rojas no ganan en el acto, las amarillas sí ganarían en la columna marcada.
  expect(ganaEnElActo(p2.tablero, p2.turno)).toBe(false);
  const suya = soltarFicha(p2.tablero, bloquear.marcada, 1 - p2.turno);
  expect(lineaDesde(suya.tablero, suya.casilla).length).toBeGreaterThan(0);
  // Tras taparla, las amarillas ya no ganan en el acto.
  const tapada = soltarFicha(p2.tablero, bloquear.marcada, p2.turno).tablero;
  expect(ganaEnElActo(tapada, 1 - p2.turno)).toBe(false);
});

test('las posiciones de los ejemplos son de partida: sin líneas y con la ficha en su sitio', () => {
  for (const ejemplo of [
    tablero.ejemplo('cuatroEnRaya', 'linea', 'tablero'),
    tablero.ejemplo('cuatroEnRaya', 'bloquear', 'tablero'),
  ]) {
    const { tablero: t } = posicionEjemplo(ejemplo);
    expect(t).not.toEqual(tableroVacioCuatro());
    expect(filaLibre(t, ejemplo.marcada)).not.toBeNull();
    for (let i = 0; i < t.length; i++) if (t[i] !== null) expect(lineaDesde(t, i)).toEqual([]);
  }
});

test('todos los ejemplos de tablero están comprobados', () => {
  expect(tablero.sinComprobar()).toEqual([]);
});
