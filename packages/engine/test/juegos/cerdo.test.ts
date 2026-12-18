import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import {
  CONFIG_CERDO_POR_DEFECTO,
  cerdo,
  type AccionCerdo,
  type ConfigCerdo,
  type EstadoCerdo,
} from '../../src/juegos/cerdo';
import { aplicar } from '../../src/motor/aplicar';
import { describirContrato } from '../contrato/verificar-contrato';

// Cerdo (spec juego-cerdo).

function nueva(config: Partial<ConfigCerdo> = {}, semilla = 'cerdo'): EstadoCerdo {
  const r = cerdo.crear({ ...CONFIG_CERDO_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

const jugar = (e: EstadoCerdo, accion: AccionCerdo) => cerdo.transicion(e, e.turno, accion);
const TIRAR: AccionCerdo = { tipo: 'tirar' };
const PLANTARSE: AccionCerdo = { tipo: 'plantarse' };

/** Tira desde `e` con el primer azar que da una tirada que cumple `cumple`. */
function tirarCon(e: EstadoCerdo, cumple: (tirada: readonly number[]) => boolean): EstadoCerdo {
  for (let i = 0; i < 1000; i++) {
    const tras = jugar({ ...e, azar: crearAzar(`t${i}`) }, TIRAR);
    if (cumple(tras.ultimaAccion!.tirada)) return tras;
  }
  throw new Error('No sale esa tirada');
}
const igual = (valores: number[]) => (t: readonly number[]) =>
  t.length === valores.length && t.every((d, i) => d === valores[i]);

describirContrato(cerdo, {
  configs: [
    { jugadores: 2, meta: 50 },
    { jugadores: 3, meta: 50, dados: 2 },
    { jugadores: 6, meta: 50 },
  ],
  cartasOcultas: () => [],
  pasosMaximos: 600,
});

describe('Dados y jugadores del Cerdo', () => {
  it('valida jugadores, meta y dados', () => {
    expect(cerdo.crear({ jugadores: 7 as 6, meta: 100 }, 's').ok).toBe(false);
    expect(cerdo.crear({ jugadores: 1 as 2, meta: 100 }, 's').ok).toBe(false);
    expect(cerdo.crear({ jugadores: 2, meta: 60 as 50 }, 's').ok).toBe(false);
    expect(cerdo.crear({ jugadores: 2, meta: 100, dados: 3 as 2 }, 's').ok).toBe(false);
    expect(cerdo.crear({ jugadores: 6, meta: 50, dados: 2 }, 's').ok).toBe(true);
  });

  it('misma semilla, mismos dados', () => {
    const a = jugar(nueva({ dados: 2 }, 'x'), TIRAR);
    const b = jugar(nueva({ dados: 2 }, 'x'), TIRAR);
    expect(a.ultimaAccion!.tirada).toEqual(b.ultimaAccion!.tirada);
    expect(a.ultimaAccion!.tirada).toHaveLength(2);
  });
});

describe('El turno del Cerdo', () => {
  it('al empezar solo se puede tirar', () => {
    expect(cerdo.accionesLegales(nueva(), 0)).toEqual([TIRAR]);
    expect(cerdo.accionesLegales(nueva(), 1)).toEqual([]);
  });

  it('sumar y plantarse', () => {
    let e = tirarCon(nueva(), igual([4]));
    expect(cerdo.accionesLegales(e, 0)).toEqual([TIRAR, PLANTARSE]);
    e = tirarCon(e, igual([6]));
    expect(e.puntosTurno).toBe(10);
    e = jugar(e, PLANTARSE);
    expect(e.marcador).toEqual([10, 0]);
    expect(e.turno).toBe(1);
    expect(e.puntosTurno).toBe(0);
    expect(cerdo.accionesLegales(e, 1)).toEqual([TIRAR]);
  });
});

describe('El uno en el Cerdo', () => {
  it('un 1 termina el turno y pierde lo del turno', () => {
    const e = tirarCon(
      { ...nueva(), puntosTurno: 15, tirado: true, marcador: [30, 0] },
      igual([1]),
    );
    expect(e.turno).toBe(1);
    expect(e.marcador).toEqual([30, 0]);
    expect(e.puntosTurno).toBe(0);
    expect(e.ultimaAccion).toMatchObject({ uno: true, dosUnos: false, perdidos: 15 });
  });
});

describe('Dos dados en el Cerdo', () => {
  it('suma los dos', () => {
    const e = tirarCon(nueva({ dados: 2 }), igual([3, 5]));
    expect(e.puntosTurno).toBe(8);
  });

  it('un uno pierde el turno', () => {
    const e = tirarCon(
      { ...nueva({ dados: 2 }), puntosTurno: 12, tirado: true, marcador: [40, 0] },
      (t) => t.filter((d) => d === 1).length === 1,
    );
    expect(e.turno).toBe(1);
    expect(e.marcador).toEqual([40, 0]);
    expect(e.ultimaAccion).toMatchObject({ uno: true, dosUnos: false, perdidos: 12 });
  });

  it('dos unos dejan el marcador en 0', () => {
    const e = tirarCon({ ...nueva({ dados: 2 }), marcador: [40, 20] }, igual([1, 1]));
    expect(e.turno).toBe(1);
    expect(e.marcador).toEqual([0, 20]);
    expect(e.ultimaAccion).toMatchObject({ uno: true, dosUnos: true });
  });
});

describe('Fin de la partida del Cerdo', () => {
  const plantarCon = (e: EstadoCerdo, marcador: number[], puntosTurno: number) =>
    jugar({ ...e, marcador, puntosTurno, tirado: true }, PLANTARSE);

  it('cuando alguien llega, los demás juegan su turno', () => {
    let e = plantarCon(nueva({ jugadores: 3 }), [90, 50, 60], 12);
    expect(e.llegada).toEqual([0]);
    expect(e.terminada).toBe(false);
    expect(e.turno).toBe(1);
    e = plantarCon(e, e.marcador as number[], 5);
    expect(e.turno).toBe(2);
    expect(cerdo.resultado(e)).toBe(null);
    e = plantarCon(e, e.marcador as number[], 5);
    expect(e.terminada).toBe(true);
    expect(cerdo.resultado(e)).toEqual({ ganadores: [0], empate: false, puntos: [102, 55, 65] });
    expect(cerdo.accionesLegales(e, 0)).toEqual([]);
    expect(cerdo.vistaDe(e, 1).turno).toBe(null);
  });

  it('le pasan en la última ronda', () => {
    let e = plantarCon(nueva(), [91, 80], 10);
    e = plantarCon(e, e.marcador as number[], 28);
    expect(e.llegada).toEqual([0, 1]);
    expect(cerdo.resultado(e)!.ganadores).toEqual([1]);
  });

  it('con empate gana quien llegó antes', () => {
    let e = plantarCon(nueva(), [94, 80], 10);
    e = plantarCon(e, e.marcador as number[], 24);
    expect(e.marcador).toEqual([104, 104]);
    expect(cerdo.resultado(e)!.ganadores).toEqual([0]);
  });

  it('un 1 del último asiento en la última ronda termina la partida', () => {
    let e = plantarCon(nueva(), [91, 80], 10);
    e = tirarCon(e, igual([1]));
    expect(e.terminada).toBe(true);
    expect(cerdo.resultado(e)!.ganadores).toEqual([0]);
  });

  it('si llega el último asiento, termina enseguida', () => {
    const e = plantarCon({ ...nueva(), turno: 1 }, [60, 90], 10);
    expect(e.terminada).toBe(true);
    expect(cerdo.resultado(e)!.ganadores).toEqual([1]);
  });

  it('las partidas aleatorias terminan, ningún marcador baja de 0 y solo se planta tras tirar', () => {
    fc.assert(
      fc.property(fc.string(), fc.constantFrom<1 | 2>(1, 2), (semilla, dados) => {
        let e = nueva({ jugadores: 3, meta: 50, dados }, semilla);
        for (let paso = 0; paso < 20000 && cerdo.resultado(e) === null; paso++) {
          const acciones = cerdo.accionesLegales(e, e.turno);
          if (!e.tirado) expect(acciones).toEqual([TIRAR]);
          const accion = acciones[paso % 3 === 0 ? acciones.length - 1 : 0]!;
          const r = aplicar(cerdo, e, e.turno, accion);
          if (!r.ok) throw new Error(r.error);
          e = r.valor;
          expect(e.marcador.every((m) => m >= 0)).toBe(true);
        }
        expect(cerdo.resultado(e)).not.toBe(null);
      }),
      { numRuns: 30 },
    );
  });
});

describe('Vista del Cerdo', () => {
  it('todos ven los dados y los puntos del turno', () => {
    const e = tirarCon({ ...nueva(), turno: 1 }, igual([5]));
    const v = cerdo.vistaDe(e, 0);
    expect(v.dados).toEqual([5]);
    expect(v.puntosTurno).toBe(5);
    expect(v.turno).toBe(1);
    expect('azar' in v).toBe(false);
  });
});
