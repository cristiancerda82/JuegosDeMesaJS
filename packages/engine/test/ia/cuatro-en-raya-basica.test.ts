import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import {
  iaCuatroEnRayaBasica,
  iaCuatroEnRayaDificil,
  valorarCuatro,
} from '../../src/ia/cuatro-en-raya-basica';
import { IAS } from '../../src/ia/ias';
import {
  casillaCuatro,
  CONFIG_CUATRO_EN_RAYA_POR_DEFECTO,
  cuatroEnRaya,
  tableroVacioCuatro,
  type AccionCuatroEnRaya,
  type EstadoCuatroEnRaya,
  type VistaCuatroEnRaya,
} from '../../src/juegos/cuatro-en-raya';
import type { Agente } from '../../src/ia/agente';
import { duelo, unoContraTodos } from './duelo';

function nueva(): EstadoCuatroEnRaya {
  const r = cuatroEnRaya.crear(CONFIG_CUATRO_EN_RAYA_POR_DEFECTO, 'ia-c4');
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

function jugar(e: EstadoCuatroEnRaya, columnas: readonly number[]): EstadoCuatroEnRaya {
  for (const columna of columnas)
    e = cuatroEnRaya.transicion(e, e.turno, { tipo: 'soltar', columna });
  return e;
}

const decide = (
  ia: Agente<VistaCuatroEnRaya, AccionCuatroEnRaya>,
  e: EstadoCuatroEnRaya,
  semilla = 'd',
) =>
  ia.decidir(
    cuatroEnRaya.vistaDe(e, e.turno),
    cuatroEnRaya.accionesLegales(e, e.turno),
    crearAzar(semilla),
  ).accion.columna;

const AGENTES = [
  ['normal', iaCuatroEnRayaBasica],
  ['difícil', iaCuatroEnRayaDificil],
] as const;

describe('IA del 4 en raya', () => {
  it.each(AGENTES)('%s: gana en el acto', (_n, ia) => {
    // El que juega (0) tiene tres en la fila de abajo, de la 0 a la 2.
    const e = jugar(nueva(), [0, 0, 1, 1, 2, 6]);
    expect(decide(ia, e)).toBe(3);
  });

  it.each(AGENTES)('%s: bloquea la amenaza del rival', (_n, ia) => {
    // El 1 tiene tres en vertical en la columna 6; le toca al 0, que no gana en el acto.
    const e = jugar(nueva(), [0, 6, 2, 6, 4, 6]);
    expect(e.turno).toBe(0);
    expect(decide(ia, e)).toBe(6);
  });

  it.each(AGENTES)('%s: con el tablero vacío empieza por el centro', (_n, ia) => {
    for (const semilla of ['a', 'b', 'c']) expect(decide(ia, nueva(), semilla)).toBe(3);
  });

  it('la valoración premia las líneas propias y castiga las del rival', () => {
    const t = [...tableroVacioCuatro()];
    t[casillaCuatro(0, 0)] = 0;
    t[casillaCuatro(0, 1)] = 0;
    t[casillaCuatro(0, 2)] = 0;
    expect(valorarCuatro(t, 0)).toBeGreaterThan(0);
    expect(valorarCuatro(t, 1)).toBe(-valorarCuatro(t, 0));
  });

  it('es reproducible y decide rápido en cualquier momento', () => {
    let e = nueva();
    let maxMs = 0;
    for (
      let paso = 0;
      paso < 20 && cuatroEnRaya.resultado(e) === null && e.rondas.length === 0;
      paso++
    ) {
      const inicio = Date.now();
      const a = decide(iaCuatroEnRayaDificil, e, `r${paso}`);
      maxMs = Math.max(maxMs, Date.now() - inicio);
      expect(decide(iaCuatroEnRayaDificil, e, `r${paso}`)).toBe(a);
      e = jugar(e, [a]);
    }
    expect(maxMs).toBeLessThan(500);
  });

  it('la básica gana casi siempre a la aleatoria', () => {
    const r = duelo(
      cuatroEnRaya,
      CONFIG_CUATRO_EN_RAYA_POR_DEFECTO,
      IAS.cuatroEnRaya.normal,
      aleatorio<VistaCuatroEnRaya, AccionCuatroEnRaya>(),
      100,
      unoContraTodos(2),
      'azar-c4',
    );
    expect(r.ganadas).toBeGreaterThanOrEqual(95);
  });
});
