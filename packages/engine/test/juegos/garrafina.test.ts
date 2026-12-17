import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { crearAzar, Generador } from '../../src/baraja/azar';
import type { EnLinea, FichaDomino } from '../../src/juegos/domino';
import {
  CONFIG_GARRAFINA_POR_DEFECTO,
  extremoBrazo,
  FICHAS_GARRAFINA,
  garrafina,
  type Brazo,
  type ConfigGarrafina,
  type EstadoGarrafina,
} from '../../src/juegos/garrafina';
import { describirContrato } from '../contrato/verificar-contrato';

// Garrafina (spec juego-garrafina).

function nueva(config: Partial<ConfigGarrafina> = {}, semilla = 'garrafina'): EstadoGarrafina {
  const r = garrafina.crear({ ...CONFIG_GARRAFINA_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

const f = (texto: string) => texto.split(' ').filter(Boolean) as FichaDomino[];
const l = (ficha: string, izq: number, der: number): EnLinea => ({
  ficha: ficha as FichaDomino,
  izq,
  der,
});
const brazo = (fichas: EnLinea[] = [], libre = false): Brazo => ({ fichas, libre });

/** Un estado en juego con el 6-6 en el centro, las manos dadas y le toca al 0. */
function mesa(
  manos: string[],
  extra: Partial<EstadoGarrafina> = {},
  config: Partial<ConfigGarrafina> = {},
): EstadoGarrafina {
  const e = nueva({ jugadores: manos.length as ConfigGarrafina['jugadores'], ...config });
  return {
    ...e,
    centro: '6-6',
    manos: manos.map(f),
    brazos: manos.map(() => brazo()),
    fase: 'jugar',
    turno: 0,
    salida: 0,
    yaJugo: manos.map(() => true),
    ...extra,
  };
}

const legales = (e: EstadoGarrafina) => garrafina.accionesLegales(e, e.turno);
const crea = (config: ConfigGarrafina) => garrafina.crear(config, 's').ok;

describirContrato(garrafina, {
  configs: [
    { jugadores: 3, puntosPartida: 50 },
    { jugadores: 3, puntosPartida: 50, trueque: true },
    { jugadores: 4, puntosPartida: 50 },
  ],
  // Las manos terminadas se enseñan en su resumen, y quien cambió conoce el montón.
  cartasOcultas: (e, asiento) => {
    const vistas = new Set(e.resultadosManos.flatMap((r) => r.manos.flat()));
    const monton = asiento !== null && asiento === e.cambio ? [] : e.monton;
    return [...e.manos.flatMap((m, a) => (a === asiento ? [] : m)), ...monton].filter(
      (x) => !vistas.has(x),
    );
  },
  pasosMaximos: 4000,
});

describe('Fichas y reparto de la Garrafina', () => {
  it('a 4, 7 fichas cada uno y sin montón', () => {
    const e = nueva({ jugadores: 4 });
    expect(e.manos.map((m) => m.length)).toEqual([7, 7, 7, 7]);
    expect(e.monton).toHaveLength(0);
    expect(new Set(e.manos.flat())).toEqual(new Set(FICHAS_GARRAFINA));
  });

  it('a 3, 7 fichas cada uno y 7 en el montón', () => {
    const e = nueva({ jugadores: 3 });
    expect(e.manos.map((m) => m.length)).toEqual([7, 7, 7]);
    expect(e.monton).toHaveLength(7);
  });

  it('rechaza configuraciones no válidas', () => {
    expect(crea({ jugadores: 2 as 3, puntosPartida: 100 })).toBe(false);
    expect(crea({ jugadores: 5 as 4, puntosPartida: 100 })).toBe(false);
    expect(crea({ jugadores: 4, puntosPartida: 75 as 100 })).toBe(false);
    expect(crea({ jugadores: 4, puntosPartida: 100, trueque: true })).toBe(false);
    expect(crea({ jugadores: 3, puntosPartida: 100, trueque: true })).toBe(true);
  });
});

describe('La salida de la Garrafina', () => {
  it('en la primera mano sale quien tiene el 6-6, solo con él, y después juega el siguiente', () => {
    for (let i = 0; i < 20; i++) {
      const e = nueva({ jugadores: 4 }, `salida-${i}`);
      expect(e.manos[e.turno]).toContain('6-6');
      expect(legales(e)).toEqual([{ tipo: 'salir', ficha: '6-6' }]);
      const tras = garrafina.transicion(e, e.turno, { tipo: 'salir', ficha: '6-6' });
      expect(tras.centro).toBe('6-6');
      expect(tras.turno).toBe((e.turno + 1) % 4);
    }
  });

  it('a 3, sin el 6-6 en las manos, sale el doble más alto', () => {
    for (let i = 0; i < 200; i++) {
      const e = nueva({ jugadores: 3 }, `tres-${i}`);
      if (!e.monton.includes('6-6')) continue;
      const dobles = e.manos.flat().filter((x) => x[0] === x[2]);
      const mayor = dobles.sort((x, y) => Number(y[0]) - Number(x[0]))[0]!;
      expect(legales(e)).toEqual([{ tipo: 'salir', ficha: mayor }]);
      return;
    }
    throw new Error('Sin semilla con el 6-6 en el montón');
  });
});

describe('Los brazos de la Garrafina', () => {
  it('empezar el propio brazo con el número del centro', () => {
    const e = mesa(['6-2 1-1', '0-0 1-0', '3-3 4-0']);
    expect(legales(e)).toEqual([{ tipo: 'poner', ficha: '6-2', brazo: 0 }]);
    const tras = garrafina.transicion(e, 0, { tipo: 'poner', ficha: '6-2', brazo: 0 });
    expect(extremoBrazo(tras.brazos[0]!, tras.centro)).toBe(2);
    expect(tras.turno).toBe(1);
  });

  it('obligado en el propio brazo: no puede pasar', () => {
    const e = mesa(['6-2 1-1', '0-0 1-0', '3-3 4-0']);
    expect(legales(e).some((a) => a.tipo === 'pasar')).toBe(false);
  });

  it('el brazo libre del vecino de la izquierda es voluntario', () => {
    const e = mesa(['5-1 1-1', '0-0 1-0', '3-3 4-0'], {
      brazos: [brazo([l('6-2', 6, 2)]), brazo(), brazo([l('6-5', 6, 5)], true)],
    });
    expect(legales(e)).toEqual([{ tipo: 'poner', ficha: '5-1', brazo: 2 }, { tipo: 'pasar' }]);
  });

  it('no se puede poner en el brazo libre del vecino de la derecha', () => {
    const e = mesa(['5-1 1-1', '0-0 1-0', '3-3 4-0'], {
      brazos: [brazo([l('6-2', 6, 2)]), brazo([l('6-5', 6, 5)], true), brazo()],
    });
    expect(legales(e)).toEqual([{ tipo: 'pasar' }]);
  });
});

describe('Pasar y los brazos libres', () => {
  it('pasar deja el brazo libre y apunta el número', () => {
    const e = mesa(['5-1 1-1', '0-0 1-0', '6-3 4-0'], {
      brazos: [brazo([l('6-2', 6, 2)]), brazo(), brazo()],
    });
    const tras = garrafina.transicion(e, 0, { tipo: 'pasar' });
    expect(tras.brazos[0]!.libre).toBe(true);
    expect(tras.noTiene[0]).toEqual([2]);
    // El jugador de su derecha (el 1) puede poner en él.
    const conDos: EstadoGarrafina = { ...tras, manos: [f('5-1 1-1'), f('2-4 1-0'), f('6-3 4-0')] };
    expect(legales(conDos)).toContainEqual({ tipo: 'poner', ficha: '2-4', brazo: 0 });
  });

  it('el brazo sigue libre cuando su dueño vuelve a poner en él', () => {
    const e = mesa(['2-1 1-1', '0-0 1-0', '6-3 4-0'], {
      brazos: [brazo([l('6-2', 6, 2)], true), brazo(), brazo()],
    });
    const tras = garrafina.transicion(e, 0, { tipo: 'poner', ficha: '2-1', brazo: 0 });
    expect(tras.brazos[0]!.libre).toBe(true);
  });
});

describe('El trueque de la Garrafina', () => {
  /** Un estado a 3 con el trueque y una semilla en la que ya ha tocado salir. */
  function conTrueque(semilla = 'trueque') {
    const e = nueva({ jugadores: 3, trueque: true }, semilla);
    const salir = legales(e)[0]!;
    return { e, tras: garrafina.transicion(e, e.turno, salir) };
  }

  it('tras salir, quien sale decide si cambia, y después le toca al siguiente', () => {
    const { e, tras } = conTrueque();
    expect(tras.fase).toBe('cambiar');
    expect(tras.turno).toBe(e.turno);
    expect(legales(tras)).toEqual([{ tipo: 'cambiar' }, { tipo: 'quedarse' }]);
    const cambiada = garrafina.transicion(tras, tras.turno, { tipo: 'cambiar' });
    expect(cambiada.manos[e.turno]).toEqual(e.monton);
    expect(cambiada.monton).toHaveLength(6);
    expect(cambiada.cambio).toBe(e.turno);
    expect(cambiada.turno).toBe((e.turno + 1) % 3);
    expect(garrafina.vistaDe(cambiada, e.turno).montonConocido).toEqual(cambiada.monton);
    expect(garrafina.vistaDe(cambiada, (e.turno + 1) % 3).montonConocido).toBeNull();
  });

  it('si no cambia, el siguiente puede cambiar en su primer turno, y solo uno por mano', () => {
    const { e, tras } = conTrueque();
    const sigue = garrafina.transicion(tras, tras.turno, { tipo: 'quedarse' });
    const segundo = sigue.turno;
    expect(segundo).toBe((e.turno + 1) % 3);
    expect(legales(sigue)).toContainEqual({ tipo: 'cambiar' });
    const cambiada = garrafina.transicion(sigue, segundo, { tipo: 'cambiar' });
    expect(cambiada.turno).toBe(segundo);
    expect(legales(cambiada)).not.toContainEqual({ tipo: 'cambiar' });
  });

  it('sin el trueque no se cambia', () => {
    const e = nueva({ jugadores: 3 });
    const tras = garrafina.transicion(e, e.turno, legales(e)[0]!);
    expect(tras.fase).toBe('jugar');
    expect(legales(tras)).not.toContainEqual({ tipo: 'cambiar' });
  });

  it('si quien cambió pierde, la mano vale el doble', () => {
    const e = mesa(['6-1', '2-2 3-3', '4-4 1-1'], { cambio: 1 }, { trueque: true });
    const tras = garrafina.transicion(e, 0, { tipo: 'poner', ficha: '6-1', brazo: 0 });
    const r = tras.resultadosManos[0]!;
    expect(r.ganador).toBe(0);
    expect(r.puntos).toBe(2 * (10 + 10));
  });

  it('si quien cambió gana, la mano vale lo normal', () => {
    const e = mesa(['6-1', '2-2 3-3', '4-4 1-1'], { cambio: 0 }, { trueque: true });
    const tras = garrafina.transicion(e, 0, { tipo: 'poner', ficha: '6-1', brazo: 0 });
    expect(tras.resultadosManos[0]!.puntos).toBe(20);
  });
});

describe('Fin de la mano de la Garrafina', () => {
  it('dominó: gana quien pone su última ficha y suma lo de los demás', () => {
    const e = mesa(['6-1', '5-5 0-0', '4-5']);
    const tras = garrafina.transicion(e, 0, { tipo: 'poner', ficha: '6-1', brazo: 0 });
    const r = tras.resultadosManos[0]!;
    expect(r).toMatchObject({ motivo: 'domino', quien: 0, ganador: 0, puntos: 19 });
    expect(tras.marcador).toEqual([19, 0, 0]);
  });

  it('cruz cerrada: gana el de menos puntos y suma lo de los demás', () => {
    const e = mesa(['0-4', '5-5', '0-1 0-2 4-5 2-2'], {
      brazos: [brazo([l('6-1', 6, 1)]), brazo([l('6-2', 6, 2)]), brazo([l('6-3', 6, 3)])],
      pasesSeguidos: 2,
    });
    // El 0 no puede poner (su extremo es 1 y el brazo del vecino no está libre) y pasa: los tres seguidos.
    const tras = garrafina.transicion(e, 0, { tipo: 'pasar' });
    const r = tras.resultadosManos[0]!;
    expect(r.motivo).toBe('cierre');
    expect(r.ganador).toBe(0);
    expect(r.puntos).toBe(10 + 1 + 2 + 9 + 4);
  });

  it('cruz cerrada con empate: nadie suma', () => {
    const e = mesa(['0-4', '1-3', '5-5'], {
      brazos: [brazo([l('6-1', 6, 1)]), brazo([l('6-2', 6, 2)]), brazo([l('6-3', 6, 3)])],
      pasesSeguidos: 2,
    });
    const tras = garrafina.transicion(e, 0, { tipo: 'pasar' });
    expect(tras.resultadosManos[0]!.ganador).toBeNull();
    expect(tras.marcador).toEqual([0, 0, 0]);
  });
});

describe('Partida de la Garrafina', () => {
  it('termina al llegar a los puntos y gana quien tiene más', () => {
    const e = mesa(['6-1', '5-5', '2-3'], { marcador: [90, 40, 0] });
    const tras = garrafina.transicion(e, 0, { tipo: 'poner', ficha: '6-1', brazo: 0 });
    expect(tras.marcador).toEqual([105, 40, 0]);
    expect(garrafina.resultado(tras)?.ganadores).toEqual([0]);
    expect(garrafina.accionesLegales(tras, tras.turno)).toEqual([]);
  });

  it('sin llegar, se reparte y sale el siguiente con dobles', () => {
    const e = mesa(['6-1', '5-5', '2-3'], { salida: 2 });
    const tras = garrafina.transicion(e, 0, { tipo: 'poner', ficha: '6-1', brazo: 0 });
    expect(tras.fase).toBe('salir');
    expect(tras.centro).toBeNull();
    // Desde el 0 (el siguiente al 2), el primero que tenga un doble.
    let a = 0;
    while (!tras.manos[a]!.some((x) => x[0] === x[2])) a = (a + 1) % 3;
    expect(tras.turno).toBe(a);
    const dobles = tras.manos[a]!.filter((x) => x[0] === x[2]);
    expect(legales(tras)).toEqual(dobles.map((ficha) => ({ tipo: 'salir', ficha })));
  });
});

describe('Vista de la Garrafina', () => {
  it('no enseña las fichas de los demás ni el montón', () => {
    const e = nueva({ jugadores: 3 });
    const v = garrafina.vistaDe(e, 0);
    expect(v.miMano).toEqual(e.manos[0]);
    expect(v.fichasEnMano).toEqual([7, 7, 7]);
    expect(v.monton).toBe(7);
    expect(v.montonConocido).toBeNull();
    expect(JSON.stringify(v)).not.toContain(JSON.stringify(e.manos[1]));
  });
});

describe('Propiedades de la Garrafina', () => {
  it('las fichas se conservan y las partidas aleatorias terminan', () => {
    fc.assert(
      fc.property(
        fc.string(),
        fc.constantFrom<ConfigGarrafina>(
          { jugadores: 3, puntosPartida: 50 },
          { jugadores: 3, puntosPartida: 50, trueque: true },
          { jugadores: 4, puntosPartida: 50 },
        ),
        (semilla, config) => {
          let e = nueva(config, semilla);
          let azar = crearAzar(`${semilla}-juego`);
          for (let paso = 0; paso < 5000 && !garrafina.resultado(e); paso++) {
            const todas = [
              ...e.manos.flat(),
              ...e.monton,
              ...(e.centro ? [e.centro] : []),
              ...e.brazos.flatMap((b) => b.fichas.map((x) => x.ficha)),
            ];
            expect(todas.sort()).toEqual([...FICHAS_GARRAFINA].sort());
            const acciones = legales(e);
            const g = new Generador(azar);
            const accion = acciones[g.enteroHasta(acciones.length)]!;
            azar = g.estado();
            e = garrafina.transicion(e, e.turno, accion);
          }
          expect(garrafina.resultado(e)).not.toBeNull();
        },
      ),
      { numRuns: 30 },
    );
  });
});
