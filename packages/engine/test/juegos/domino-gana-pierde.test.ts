import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { crearAzar, Generador } from '../../src/baraja/azar';
import {
  domino,
  ponerFicha,
  puntosMano,
  type ConfigDomino,
  type EstadoDomino,
  type FichaDomino,
} from '../../src/juegos/domino';
import { describirContrato } from '../contrato/verificar-contrato';

// Change gana-pierde-domino: gana la mano quien se queda con más puntos.

const GP3: ConfigDomino = {
  jugadores: 3,
  parejas: false,
  puntosPartida: 100,
  puntuacion: 'ganaPierde',
};
const GP4: ConfigDomino = { ...GP3, jugadores: 4 };

function nueva(config: ConfigDomino = GP3, semilla = 'gp'): EstadoDomino {
  const r = domino.crear(config, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

const f = (texto: string) => texto.split(' ').filter(Boolean) as FichaDomino[];
const linea = (fichas: string) =>
  f(fichas).reduce((l, ficha) => ponerFicha(l, ficha, 'der'), [] as ReturnType<typeof ponerFicha>);

describirContrato(domino, {
  configs: [
    { ...GP3, puntosPartida: 50 },
    { ...GP4, puntosPartida: 50 },
    { ...GP3, puntosPartida: 50, robo: 'una' },
    { ...GP3, puntosPartida: 50, robo: 'sinRobo' },
  ],
  cartasOcultas: (e, asiento) => {
    const vistas = new Set(e.resultadosManos.flatMap((r) => r.manos.flat()));
    return [...e.manos.flatMap((m, a) => (a === asiento ? [] : m)), ...e.pozo].filter(
      (x) => !vistas.has(x),
    );
  },
  pasosMaximos: 400,
});

describe('Jugadores y reparto del Gana-pierde', () => {
  it('a 3, 7 fichas a cada uno y 7 en el pozo; a 4, sin pozo', () => {
    const a3 = nueva();
    expect(a3.manos.map((m) => m.length)).toEqual([7, 7, 7]);
    expect(a3.pozo).toHaveLength(7);
    expect(nueva(GP4).pozo).toEqual([]);
  });

  it('rechaza las parejas, los 2 jugadores, el doble 9, la capicúa y los puntos de otra lista', () => {
    const malas: ConfigDomino[] = [
      { ...GP4, parejas: true },
      { ...GP3, jugadores: 2 },
      { ...GP3, fichas: 9 },
      { ...GP3, capicua: true },
      { ...GP3, puntosPartida: 150 },
    ];
    for (const c of malas) expect(domino.crear(c, 's').ok).toBe(false);
  });

  it('la primera mano sale con el doble más alto', () => {
    const e = nueva(GP4);
    expect(e.manos[e.turno]).toContain('6-6');
  });
});

describe('Quién gana la mano en el Gana-pierde', () => {
  it('quien domina no gana: gana el de más puntos y suma lo de los demás', () => {
    const e0 = nueva();
    // Al 1 le quedan 12 (6-6) y al 2, 20 (5-5 4-6).
    const e: EstadoDomino = {
      ...e0,
      manos: [f('6-4'), f('6-6'), f('5-5 4-6')],
      linea: linea('6-5 5-4'),
      turno: 0,
      salidaObligada: null,
    };
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '6-4', lado: 'izq' });
    expect(tras.resultadosManos[0]).toMatchObject({
      ganador: 2,
      motivo: 'domino',
      quien: 0,
      puntos: 12,
    });
    expect(tras.marcador).toEqual([0, 0, 12]);
    // La mano siguiente la sale el ganador, no quien dominó.
    expect(tras.turno).toBe(2);
    expect(tras.salidaObligada).toBeNull();
  });

  it('con cierre, gana el de más puntos y suma lo de los demás', () => {
    const e0 = nueva(GP4);
    // Los siete seises en la línea: al poner el 0-6 nadie puede seguir.
    const e: EstadoDomino = {
      ...e0,
      manos: [f('0-6 1-4'), f('5-5 4-4'), f('0-2 3-4'), f('2-2 2-5')],
      linea: linea('6-5 5-4 4-6 6-3 3-2 2-6 6-6 6-1 1-0'),
      turno: 0,
      salidaObligada: null,
    };
    // Quedan 5, 18, 9 y 11.
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '0-6', lado: 'der' });
    expect(tras.resultadosManos[0]).toMatchObject({ ganador: 1, motivo: 'cierre', puntos: 25 });
    expect(tras.resultadosManos[0]!.tantos).toBeUndefined();
  });

  it('con empate en lo más, nadie suma', () => {
    const e0 = nueva();
    const e: EstadoDomino = {
      ...e0,
      manos: [f('6-4'), f('5-5 2-3'), f('6-6 1-2')],
      linea: linea('6-5 5-4'),
      turno: 0,
      salidaObligada: null,
    };
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '6-4', lado: 'izq' });
    expect(tras.resultadosManos[0]).toMatchObject({ ganador: null, puntos: 0 });
    expect(tras.marcador).toEqual([0, 0, 0]);
  });

  it('nadie suma durante la mano', () => {
    const e0 = nueva();
    const e: EstadoDomino = {
      ...e0,
      manos: [f('5-0 1-1'), f('2-2 3-3'), f('4-4 1-2')],
      linea: linea('5-5'),
      turno: 0,
      salidaObligada: null,
    };
    const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '5-0', lado: 'der' });
    expect(tras.ultimaAccion?.puntos).toBeUndefined();
    expect(tras.marcador).toEqual([0, 0, 0]);
  });
});

describe('Propiedades del Gana-pierde', () => {
  it('cada mano la gana el de más puntos, que suma lo de los demás, y la partida termina', () => {
    fc.assert(
      fc.property(
        fc.constantFrom(
          GP3,
          GP4,
          { ...GP3, robo: 'una' as const },
          { ...GP3, robo: 'sinRobo' as const },
        ),
        fc.string(),
        (config, semilla) => {
          let e = nueva(config, semilla);
          const g = new Generador(crearAzar(semilla));
          for (let paso = 0; paso < 6000 && domino.resultado(e) === null; paso++) {
            const acciones = domino.accionesLegales(e, e.turno);
            e = domino.transicion(e, e.turno, acciones[g.enteroHasta(acciones.length)]!);
          }
          expect(domino.resultado(e)).not.toBeNull();
          for (const r of e.resultadosManos) {
            const puntos = r.manos.map(puntosMano);
            const mayor = Math.max(...puntos);
            const con = puntos.filter((p) => p === mayor).length;
            if (con > 1) expect(r.ganador).toBeNull();
            else {
              expect(r.ganador).toBe(puntos.indexOf(mayor));
              expect(r.puntos).toBe(puntos.reduce((s, p) => s + p, 0) - mayor);
            }
          }
        },
      ),
      { numRuns: 60 },
    );
  });
});
