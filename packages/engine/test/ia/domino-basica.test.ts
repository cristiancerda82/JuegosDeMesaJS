import { describe, expect, it } from 'vitest';
import { crearAzar, Generador } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { iaDominoBasica } from '../../src/ia/domino-basica';
import { IAS } from '../../src/ia/ias';
import { reconstruirDomino } from '../../src/ia/reconstruir/domino';
import {
  CONFIG_DOMINO_POR_DEFECTO,
  domino,
  numerosFicha,
  ponerFicha,
  PUNTOS_PARTIDA_DOMINO,
  type AccionDomino,
  type ConfigDomino,
  type EnLinea,
  type EstadoDomino,
  type FichaDomino,
  type PuntuacionDomino,
  type VistaDomino,
} from '../../src/juegos/domino';
import { duelo, unoContraTodos } from './duelo';

const f = (texto: string) => texto.split(' ') as FichaDomino[];
const linea = (fichas: string) =>
  f(fichas).reduce((l, x) => ponerFicha(l, x, 'der'), [] as EnLinea[]);

function estado(cambios: Partial<EstadoDomino>): EstadoDomino {
  const r = domino.crear(CONFIG_DOMINO_POR_DEFECTO, 'ia-dom');
  if (!r.ok) throw new Error(r.error);
  return { ...r.valor, salidaObligada: null, turno: 0, ...cambios };
}

const decide = (e: EstadoDomino) =>
  iaDominoBasica.decidir(
    domino.vistaDe(e, e.turno),
    domino.accionesLegales(e, e.turno),
    crearAzar('d'),
  ).accion;

describe('IA del Dominó', () => {
  it('suelta el doble antes que una ficha ligera', () => {
    const e = estado({
      manos: [f('5-5 0-5'), f('1-1'), f('2-2'), f('3-3')],
      linea: linea('6-5'),
    });
    expect(decide(e)).toEqual({ tipo: 'poner', ficha: '5-5', lado: 'der' });
  });

  it('deja el número que el rival siguiente no tiene', () => {
    // Extremo 2: puede dejar un 4 (2-4) o un 6 (2-6); el 1 no tiene cuatros.
    const e = estado({
      manos: [f('2-4 2-6'), f('1-1'), f('0-0'), f('3-3')],
      linea: linea('5-2'),
      noTiene: [[], [4], [], []],
    });
    expect(decide(e)).toEqual({ tipo: 'poner', ficha: '2-4', lado: 'der' });
  });

  it('sin ficha que poner, pasa', () => {
    const e = estado({ manos: [f('0-0'), f('1-1'), f('2-2'), f('3-3')], linea: linea('6-5') });
    expect(decide(e)).toEqual({ tipo: 'pasar' });
  });

  it('gana a la aleatoria', () => {
    const config = { jugadores: 2, parejas: false, puntosPartida: 50 } as const;
    const r = duelo(
      domino,
      config,
      IAS.domino.normal,
      aleatorio<VistaDomino, AccionDomino>(),
      200,
      unoContraTodos(2),
      'azar-dom',
    );
    expect(r.ganadas).toBeGreaterThan(130);
  });

  it('con «robar una», pone la ficha robada que casa', () => {
    const base = estado({});
    const e: EstadoDomino = {
      ...base,
      config: { ...base.config, jugadores: 2, parejas: false, robo: 'una' },
      manos: [f('0-0 0-1 6-5'), f('1-1')],
      noTiene: [[], []],
      linea: linea('6-6'),
      robada: '6-5',
    };
    expect(decide(e)).toEqual({ tipo: 'poner', ficha: '6-5', lado: 'izq' });
  });

  it.each([
    // A 200 puntos: con doble 9 una mano pasa a menudo de 50 y la partida sería casi solo suerte.
    ['doble 9 a 6', { jugadores: 6, parejas: false, puntosPartida: 200, fichas: 9 }, 6, 55],
    ['doble 9 a 2', { jugadores: 2, parejas: false, puntosPartida: 200, fichas: 9 }, 2, 130],
  ] as const)('con %s gana claramente al azar', (_, config, n, minimo) => {
    const r = duelo(
      domino,
      config,
      IAS.domino.normal,
      aleatorio<VistaDomino, AccionDomino>(),
      200,
      unoContraTodos(n),
      `azar-cubano-${n}`,
    );
    expect(r.ganadas).toBeGreaterThan(minimo);
  });

  describe('Hace los puntos', () => {
    const con = (puntuacion: PuntuacionDomino, manos: string, lineaTexto: string) => {
      const base = estado({});
      return {
        ...base,
        config: {
          ...base.config,
          puntuacion,
          puntosPartida: PUNTOS_PARTIDA_DOMINO[puntuacion][1]!,
        },
        manos: [f(manos), f('1-1'), f('2-2'), f('4-4')],
        linea: linea(lineaTexto),
      };
    };

    it('en Siempre cinco pone la que deja 5 antes que el doble', () => {
      expect(decide(con('cinco', '3-3 5-2', '5-3'))).toEqual({
        tipo: 'poner',
        ficha: '5-2',
        lado: 'izq',
      });
      expect(decide(con('clasica', '3-3 5-2', '5-3'))).toMatchObject({ ficha: '3-3' });
    });

    it('en Bergen iguala los extremos antes que soltar el doble', () => {
      expect(decide(con('bergen', '5-5 5-3', '3-1 1-5'))).toMatchObject({ ficha: '5-3' });
      expect(decide(con('clasica', '5-5 5-3', '3-1 1-5'))).toMatchObject({ ficha: '5-5' });
    });
  });

  it.each([
    ['clasica', 50, 130],
    ['cinco', 100, 130],
    ['tresCinco', 31, 130],
    ['bergen', 10, 120],
  ] as const)('con la puntuación %s a %i gana claramente al azar', (puntuacion, puntos, minimo) => {
    const r = duelo(
      domino,
      { jugadores: 2, parejas: false, puntosPartida: puntos, puntuacion },
      IAS.domino.normal,
      aleatorio<VistaDomino, AccionDomino>(),
      200,
      unoContraTodos(2),
      `azar-${puntuacion}`,
    );
    expect(r.ganadas).toBeGreaterThan(minimo);
  });

  it('las partidas terminan con todas las puntuaciones, opciones y niveles', () => {
    const configs: ConfigDomino[] = [];
    for (const puntuacion of ['cinco', 'tresCinco', 'bergen'] as const)
      for (const fichas of [6, 9] as const)
        for (const robo of ['hastaPoder', 'una', 'sinRobo'] as const)
          for (const jugadores of fichas === 6 ? ([2, 3, 4] as const) : ([2, 4, 6] as const))
            configs.push({
              jugadores,
              parejas: jugadores === 4,
              puntosPartida: PUNTOS_PARTIDA_DOMINO[puntuacion][0]!,
              fichas,
              robo,
              puntuacion,
            });
    for (const config of configs) {
      for (const ia of [IAS.domino.facil, IAS.domino.normal]) {
        const r = duelo(
          domino,
          config,
          ia,
          IAS.domino.normal,
          1,
          unoContraTodos(config.jugadores),
          `fin-${JSON.stringify(config)}`,
        );
        expect(r.partidas).toBe(1);
      }
    }
  });

  describe('Gana-pierde', () => {
    const GP = {
      jugadores: 3,
      parejas: false,
      puntosPartida: 100,
      puntuacion: 'ganaPierde',
    } as const;

    it('se guarda la pesada', () => {
      const base = estado({});
      const e: EstadoDomino = {
        ...base,
        config: GP,
        manos: [f('5-5 0-5'), f('1-1'), f('2-2')],
        noTiene: [[], [], []],
        linea: linea('6-5'),
      };
      expect(decide(e)).toEqual({ tipo: 'poner', ficha: '0-5', lado: 'der' });
    });

    it('a 3 gana claramente al azar', () => {
      const r = duelo(
        domino,
        GP,
        IAS.domino.normal,
        aleatorio<VistaDomino, AccionDomino>(),
        200,
        unoContraTodos(3),
        'azar-gana-pierde',
      );
      expect(r.ganadas).toBeGreaterThan(90);
    });

    it('las partidas terminan a 3 y a 4, con cada modo de robo y nivel', () => {
      for (const jugadores of [3, 4] as const)
        for (const robo of ['hastaPoder', 'una', 'sinRobo'] as const)
          for (const ia of [IAS.domino.facil, IAS.domino.normal, IAS.domino.dificil]) {
            const config: ConfigDomino = { ...GP, jugadores, puntosPartida: 50, robo };
            const r = duelo(
              domino,
              config,
              ia,
              IAS.domino.normal,
              1,
              unoContraTodos(jugadores),
              `fin-gp-${JSON.stringify(config)}`,
            );
            expect(r.partidas).toBe(1);
          }
    });
  });

  it('las partidas terminan con todas las opciones y niveles', () => {
    const configs: ConfigDomino[] = [];
    for (const fichas of [6, 9] as const)
      for (const robo of ['hastaPoder', 'una', 'sinRobo'] as const)
        for (const jugadores of fichas === 6 ? ([2, 3, 4] as const) : ([2, 4, 5, 6] as const))
          configs.push({
            jugadores,
            parejas: jugadores === 4,
            puntosPartida: 50,
            fichas,
            robo,
            capicua: robo !== 'sinRobo',
          });
    for (const config of configs) {
      for (const ia of [IAS.domino.facil, IAS.domino.normal]) {
        const r = duelo(
          domino,
          config,
          ia,
          IAS.domino.normal,
          2,
          unoContraTodos(config.jugadores),
          `fin-${JSON.stringify(config)}`,
        );
        expect(r.partidas).toBe(2);
      }
    }
  });
});

describe('Reconstrucción del Dominó', () => {
  it('respeta los números que se sabe que no tiene cada uno', () => {
    const r = domino.crear(CONFIG_DOMINO_POR_DEFECTO, 'rec-dom');
    if (!r.ok) throw new Error(r.error);
    const e = { ...r.valor, noTiene: [[], [3, 5], [], []] };
    const vista = domino.vistaDe(e, 0);
    for (let i = 0; i < 20; i++) {
      const rec = reconstruirDomino(vista, crearAzar(`r${i}`));
      expect(rec.manos[1]!.some((x) => numerosFicha(x).some((n) => n === 3 || n === 5))).toBe(
        false,
      );
      expect(rec.manos.map((m) => m.length)).toEqual([7, 7, 7, 7]);
      expect(domino.vistaDe(rec, 0)).toEqual(vista);
    }
  });

  it.each([
    ['doble 9 a 6', { jugadores: 6, parejas: false, puntosPartida: 50, fichas: 9 }],
    ['robar una', { jugadores: 2, parejas: false, puntosPartida: 50, fichas: 9, robo: 'una' }],
    ['sin robar', { jugadores: 3, parejas: false, puntosPartida: 50, robo: 'sinRobo' }],
    ['Siempre cinco', { jugadores: 4, parejas: true, puntosPartida: 100, puntuacion: 'cinco' }],
    [
      'Treses y cincos',
      { jugadores: 3, parejas: false, puntosPartida: 31, puntuacion: 'tresCinco', robo: 'una' },
    ],
    ['Bergen', { jugadores: 2, parejas: false, puntosPartida: 10, puntuacion: 'bergen' }],
    [
      'Gana-pierde',
      { jugadores: 4, parejas: false, puntosPartida: 50, puntuacion: 'ganaPierde', robo: 'una' },
    ],
  ] as const)('con %s da la misma vista en mitad de la mano y se puede acabar', (_, config) => {
    const r = domino.crear(config, `rec-${config.jugadores}`);
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    const g = new Generador(crearAzar('mitad'));
    let vistas = 0;
    for (let paso = 0; paso < 300 && domino.resultado(e) === null; paso++) {
      // Cada pocas jugadas, se reconstruye desde quien tiene el turno y se juega hasta el final.
      if (paso % 7 === 3) {
        const vista = domino.vistaDe(e, e.turno);
        const rec = reconstruirDomino(vista, crearAzar(`p${paso}`));
        expect(domino.vistaDe(rec, e.turno)).toEqual(vista);
        expect(domino.accionesLegales(rec, e.turno)).toEqual(domino.accionesLegales(e, e.turno));
        let s = rec;
        for (let k = 0; k < 2000 && domino.resultado(s) === null; k++) {
          const acciones = domino.accionesLegales(s, s.turno);
          s = domino.transicion(s, s.turno, acciones[k % acciones.length]!);
        }
        expect(domino.resultado(s)).not.toBeNull();
        vistas++;
      }
      const acciones = domino.accionesLegales(e, e.turno);
      e = domino.transicion(e, e.turno, acciones[g.enteroHasta(acciones.length)]!);
    }
    expect(vistas).toBeGreaterThan(3);
  });
});
