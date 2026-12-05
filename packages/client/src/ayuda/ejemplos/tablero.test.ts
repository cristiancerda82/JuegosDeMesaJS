import {
  CONFIG_DOMINO_POR_DEFECTO,
  domino,
  ponerFicha,
  puntosFicha,
  type EnLinea,
  type EstadoDomino,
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
import { CIERRE_ELLOS, CIERRE_NOSOTROS, FICHAS_PUNTOS, TABLERO } from './tablero';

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

test('Dominó: los puntos de las fichas y el cierre se calculan como en el motor', () => {
  const puntos = tablero.ejemplo('domino', 'puntos', 'tabla');
  expect(puntos.filas.map(([f]) => f)).toEqual(FICHAS_PUNTOS);
  FICHAS_PUNTOS.forEach((f, i) => expect(puntos.filas[i]![1]).toContain(String(puntosFicha(f))));

  // El mismo cierre en el motor: el 0 pone el 0-6 y nadie puede seguir.
  const tablero0 = tablero.ejemplo('domino', 'cierre', 'tabla');
  const r = domino.crear(CONFIG_DOMINO_POR_DEFECTO, 'ejemplo-cierre');
  if (!r.ok) throw new Error(r.error);
  const linea = (['6-5', '5-4', '4-6', '6-3', '3-2', '2-6', '6-6', '6-1', '1-0'] as const).reduce(
    (l, f) => ponerFicha(l, f, 'der'),
    [] as EnLinea[],
  );
  const e: EstadoDomino = {
    ...r.valor,
    manos: [
      ['0-6', CIERRE_NOSOTROS[0]!],
      CIERRE_ELLOS.slice(0, 2),
      [CIERRE_NOSOTROS[1]!],
      CIERRE_ELLOS.slice(2),
    ],
    linea,
    turno: 0,
    salidaObligada: null,
  };
  const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '0-6', lado: 'der' });
  const res = tras.resultadosManos[0]!;
  expect(res.motivo).toBe('cierre');
  expect(res.ganador).toBe(0);
  expect(tablero0.filas[2]![1]).toContain(String(res.puntos));
});

test('todos los ejemplos de tablero están comprobados', () => {
  expect(tablero.sinComprobar()).toEqual([]);
});
