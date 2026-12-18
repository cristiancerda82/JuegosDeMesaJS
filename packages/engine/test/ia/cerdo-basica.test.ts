import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { iaCerdoBasica } from '../../src/ia/cerdo-basica';
import { iaCerdoDificil } from '../../src/ia/cerdo-dificil';
import { IAS } from '../../src/ia/ias';
import {
  CONFIG_CERDO_POR_DEFECTO,
  cerdo,
  type AccionCerdo,
  type ConfigCerdo,
  type EstadoCerdo,
  type VistaCerdo,
} from '../../src/juegos/cerdo';
import { duelo, unoContraTodos } from './duelo';

/** Variable de entorno sin depender de los tipos de Node (el motor no los usa). */
const entorno = (globalThis as { process?: { env: Record<string, string | undefined> } }).process
  ?.env;

/** El turno del asiento 0, ya tirado, con esos puntos. */
function estado(
  cambios: Partial<EstadoCerdo> = {},
  config: Partial<ConfigCerdo> = {},
): EstadoCerdo {
  const r = cerdo.crear({ ...CONFIG_CERDO_POR_DEFECTO, ...config }, 'ia-cerdo');
  if (!r.ok) throw new Error(r.error);
  return { ...r.valor, tirado: true, ...cambios };
}

const decidir = (e: EstadoCerdo, ia = iaCerdoBasica) =>
  ia.decidir(cerdo.vistaDe(e, e.turno), cerdo.accionesLegales(e, e.turno), crearAzar('d')).accion
    .tipo;

describe('IA del Cerdo', () => {
  it('al empezar el turno tira', () => {
    expect(decidir(estado({ tirado: false }))).toBe('tirar');
    expect(decidir(estado({ tirado: false }), iaCerdoDificil)).toBe('tirar');
  });

  it('se planta con 20 (con 15 a dos dados)', () => {
    expect(decidir(estado({ puntosTurno: 19 }))).toBe('tirar');
    expect(decidir(estado({ puntosTurno: 21 }))).toBe('plantarse');
    expect(decidir(estado({ puntosTurno: 14 }, { dados: 2 }))).toBe('tirar');
    expect(decidir(estado({ puntosTurno: 15 }, { dados: 2 }))).toBe('plantarse');
  });

  it('se planta si llega a la meta', () => {
    expect(decidir(estado({ puntosTurno: 6, marcador: [95, 0] }))).toBe('plantarse');
    expect(decidir(estado({ puntosTurno: 6, marcador: [95, 0] }), iaCerdoDificil)).toBe(
      'plantarse',
    );
  });

  it('en la última ronda persigue al primero', () => {
    const ultima = { turno: 1, marcador: [103, 80], llegada: [0] };
    for (const ia of [iaCerdoBasica, iaCerdoDificil]) {
      expect(decidir(estado({ ...ultima, puntosTurno: 20 }), ia)).toBe('tirar');
      // Con un empate gana quien llegó antes: hay que pasarle.
      expect(decidir(estado({ ...ultima, puntosTurno: 23 }), ia)).toBe('tirar');
      expect(decidir(estado({ ...ultima, puntosTurno: 24 }), ia)).toBe('plantarse');
    }
  });

  it('la difícil cierra la carrera si un rival está cerca de la meta', () => {
    expect(decidir(estado({ puntosTurno: 25, marcador: [50, 80] }), iaCerdoDificil)).toBe('tirar');
    expect(decidir(estado({ puntosTurno: 25, marcador: [50, 40] }), iaCerdoDificil)).toBe(
      'plantarse',
    );
  });

  it('la difícil arriesga más cuanto más por detrás va', () => {
    expect(decidir(estado({ puntosTurno: 26, marcador: [20, 60] }), iaCerdoDificil)).toBe('tirar');
    expect(decidir(estado({ puntosTurno: 22, marcador: [60, 20] }), iaCerdoDificil)).toBe(
      'plantarse',
    );
  });

  it('gana a la aleatoria a 2', () => {
    const r = duelo(
      cerdo,
      { jugadores: 2, meta: 100 },
      IAS.cerdo.normal,
      aleatorio<VistaCerdo, AccionCerdo>(),
      200,
      unoContraTodos(2),
      'azar-cerdo',
    );
    expect(r.ganadas).toBeGreaterThan(150);
  });

  it.each<[string, ConfigCerdo]>([
    ['a 2', { jugadores: 2, meta: 100 }],
    ['a 4 con dos dados', { jugadores: 4, meta: 50, dados: 2 }],
    ['a 6', { jugadores: 6, meta: 50 }],
  ])('las partidas terminan %s con todos los niveles', (_, config) => {
    for (const ia of [IAS.cerdo.facil, IAS.cerdo.normal, IAS.cerdo.dificil]) {
      const r = duelo(
        cerdo,
        config,
        ia,
        IAS.cerdo.normal,
        3,
        unoContraTodos(config.jugadores),
        `fin-cerdo-${config.jugadores}`,
      );
      expect(r.partidas).toBe(3);
    }
  });
});

/**
 * Fuerza de la difícil contra la normal (spec niveles-ia): la ventaja es pequeña, así que hacen
 * falta 1.000 partidas a 2, cambiando quién empieza. Solo con `FUERZA=1`, como fuerza.test.ts.
 */
describe.runIf(entorno?.FUERZA)('Cerdo: difícil contra normal', () => {
  it.each<[string, ConfigCerdo, number, number]>([
    ['a 2 y a 100', { jugadores: 2, meta: 100 }, 1000, 2],
    ['a 2 y a 50', { jugadores: 2, meta: 50 }, 1000, 2],
    ['a 2 con dos dados', { jugadores: 2, meta: 100, dados: 2 }, 1000, 2],
    ['a 6', { jugadores: 6, meta: 50 }, 500, 6],
  ])('%s', { timeout: 600_000 }, (_, config, partidas, n) => {
    const r = duelo(
      cerdo,
      config,
      IAS.cerdo.dificil,
      IAS.cerdo.normal,
      partidas,
      unoContraTodos(n),
      'fuerza',
    );
    expect(r.ganadas, `${r.ganadas} de ${r.partidas}`).toBeGreaterThan(partidas / n);
  });
});
