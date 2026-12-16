import { describe, expect, it } from 'vitest';
import { crearAzar, Generador } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { IAS } from '../../src/ia/ias';
import { iaMatadorBasica } from '../../src/ia/matador-basica';
import { reconstruirMatador } from '../../src/ia/reconstruir/matador';
import { numerosFicha, ponerFicha, type EnLinea, type FichaDomino } from '../../src/juegos/domino';
import {
  CONFIG_MATADOR_POR_DEFECTO,
  esMatadora,
  matador,
  objetivoMatador,
  type AccionMatador,
  type ConfigMatador,
  type EstadoMatador,
  type VistaMatador,
} from '../../src/juegos/matador';
import { duelo, unoContraTodos } from './duelo';

const f = (texto: string) => texto.split(' ') as FichaDomino[];
const linea = (fichas: string) =>
  f(fichas).reduce((l, x) => ponerFicha(l, x, 'der'), [] as EnLinea[]);

function estado(cambios: Partial<EstadoMatador>): EstadoMatador {
  const r = matador.crear(CONFIG_MATADOR_POR_DEFECTO, 'ia-mat');
  if (!r.ok) throw new Error(r.error);
  return { ...r.valor, salidaObligada: null, turno: 0, ...cambios };
}

const decide = (e: EstadoMatador) =>
  iaMatadorBasica.decidir(
    matador.vistaDe(e, e.turno),
    matador.accionesLegales(e, e.turno),
    crearAzar('m'),
  ).accion;

describe('IA del Matador', () => {
  it('guarda la matadora', () => {
    const e = estado({ manos: [f('6-1 2-4'), f('5-5')], linea: linea('3-3') });
    expect(decide(e)).toEqual({ tipo: 'poner', ficha: '2-4', lado: 'izq' });
  });

  it('cierra con un blanco', () => {
    // Extremo 2: el 5-0 deja un 0 y el 5-3, más pesado, un 3.
    const e = estado({ manos: [f('5-0 5-3'), f('6-6')], linea: linea('2-2') });
    expect(decide(e)).toEqual({ tipo: 'poner', ficha: '5-0', lado: 'izq' });
  });

  it('solo roba si no puede poner', () => {
    const e = estado({ manos: [f('6-6 2-4'), f('5-5')], linea: linea('3-3') });
    expect(matador.accionesLegales(e, 0)).toContainEqual({ tipo: 'robar' });
    expect(decide(e)).toMatchObject({ tipo: 'poner', ficha: '2-4' });
    const sin = estado({ manos: [f('6-6 2-2'), f('5-5')], linea: linea('3-3') });
    expect(decide(sin)).toEqual({ tipo: 'robar' });
    expect(decide({ ...sin, pozo: sin.pozo.slice(0, 2) })).toEqual({ tipo: 'pasar' });
  });

  it.each([
    ['doble 6', CONFIG_MATADOR_POR_DEFECTO, 130],
    ['doble 9', { jugadores: 2, puntosPartida: 200, fichas: 9 }, 130],
  ] as const)('con %s gana claramente al azar', (_, config, minimo) => {
    const r = duelo(
      matador,
      config,
      IAS.matador.normal,
      aleatorio<VistaMatador, AccionMatador>(),
      200,
      unoContraTodos(2),
      `azar-mat-${config.fichas ?? 6}`,
    );
    expect(r.ganadas).toBeGreaterThan(minimo);
  });

  it('las partidas terminan con todas las opciones y niveles', () => {
    const configs: ConfigMatador[] = [];
    for (const fichas of [6, 9] as const)
      for (const jugadores of fichas === 6 ? ([2, 3, 4] as const) : ([2, 4, 6] as const))
        configs.push({ jugadores, puntosPartida: 50, fichas });
    for (const config of configs) {
      for (const ia of [IAS.matador.facil, IAS.matador.normal]) {
        const r = duelo(
          matador,
          config,
          ia,
          IAS.matador.normal,
          2,
          unoContraTodos(config.jugadores),
          `fin-${JSON.stringify(config)}`,
        );
        expect(r.partidas).toBe(2);
      }
    }
  });
});

describe('Reconstrucción del Matador', () => {
  it('respeta los pases: ni los números que faltan ni las matadoras', () => {
    const r = matador.crear({ jugadores: 3, puntosPartida: 100 }, 'rec-mat');
    if (!r.ok) throw new Error(r.error);
    const e = { ...r.valor, noTiene: [[], [3, 5], []], sinMatadoras: [false, true, false] };
    const vista = matador.vistaDe(e, 0);
    for (let i = 0; i < 20; i++) {
      const rec = reconstruirMatador(vista, crearAzar(`r${i}`));
      const mano = rec.manos[1]!;
      expect(mano.some((x) => numerosFicha(x).some((n) => n === 3 || n === 5))).toBe(false);
      expect(mano.some((x) => esMatadora(x, 6))).toBe(false);
      expect(matador.vistaDe(rec, 0)).toEqual(vista);
    }
  });

  it.each([
    ['doble 6 a 2', CONFIG_MATADOR_POR_DEFECTO],
    ['doble 6 a 4', { jugadores: 4, puntosPartida: 50 }],
    ['doble 9 a 6', { jugadores: 6, puntosPartida: 200, fichas: 9 }],
  ] as const satisfies readonly (readonly [string, ConfigMatador])[])(
    'con %s da la misma vista en mitad de la mano y se puede acabar',
    (_, config: ConfigMatador) => {
      const r = matador.crear(config, `rec-${config.jugadores}`);
      if (!r.ok) throw new Error(r.error);
      expect(objetivoMatador(config)).toBe((config.fichas ?? 6) + 1);
      let e = r.valor;
      const g = new Generador(crearAzar('mitad'));
      let vistas = 0;
      for (let paso = 0; paso < 300 && matador.resultado(e) === null; paso++) {
        if (paso % 7 === 3) {
          const vista = matador.vistaDe(e, e.turno);
          const rec = reconstruirMatador(vista, crearAzar(`p${paso}`));
          expect(matador.vistaDe(rec, e.turno)).toEqual(vista);
          expect(matador.accionesLegales(rec, e.turno)).toEqual(
            matador.accionesLegales(e, e.turno),
          );
          let s = rec;
          for (let k = 0; k < 3000 && matador.resultado(s) === null; k++) {
            const acciones = matador.accionesLegales(s, s.turno);
            s = matador.transicion(s, s.turno, acciones[k % acciones.length]!);
          }
          expect(matador.resultado(s)).not.toBeNull();
          vistas++;
        }
        const acciones = matador.accionesLegales(e, e.turno);
        e = matador.transicion(e, e.turno, acciones[g.enteroHasta(acciones.length)]!);
      }
      expect(vistas).toBeGreaterThan(3);
    },
  );
});
