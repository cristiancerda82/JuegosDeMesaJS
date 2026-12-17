import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { iaDudoBasica, iaDudoExperta, probabilidadApuestaDudo } from '../../src/ia/dudo-basica';
import { IAS } from '../../src/ia/ias';
import {
  dudo,
  type AccionDudo,
  type ApuestaDudoHecha,
  type ConfigDudo,
  type EstadoDudo,
  type VistaDudo,
} from '../../src/juegos/dudo';
import { duelo, unoContraTodos } from './duelo';

/** Una ronda de 4 jugadores en la que juega el asiento 1, con sus dados y las apuestas dadas. */
function estado(
  mios: string,
  apuestas: ApuestaDudoHecha[],
  config: ConfigDudo = { jugadores: 4 },
): EstadoDudo {
  const r = dudo.crear(config, 'ia-dudo');
  if (!r.ok) throw new Error(r.error);
  const dados = r.valor.dados.map((d, a) => (a === 1 ? [...mios].map(Number) : d));
  return { ...r.valor, dados, apuestas, turno: 1 };
}

const decidir = (e: EstadoDudo, ia = iaDudoBasica) =>
  ia.decidir(dudo.vistaDe(e, e.turno), dudo.accionesLegales(e, e.turno), crearAzar('d')).accion;

describe('IA del Dudo', () => {
  it('duda de una apuesta exagerada', () => {
    const e = estado('22346', [{ asiento: 0, cantidad: 12, cara: 5 }]);
    expect(decidir(e)).toEqual({ tipo: 'dudar' });
  });

  it('sube con su mejor número', () => {
    const e = estado('66613', [{ asiento: 0, cantidad: 4, cara: 2 }]);
    expect(decidir(e)).toEqual({ tipo: 'apostar', cantidad: 4, cara: 6 });
  });

  it('al abrir apuesta su mejor número con lo que espera', () => {
    const e = { ...estado('55514', []), turno: 1, abre: 1 };
    // Cuatro cincos propios con el as y 15 ocultos a un tercio: 9.
    expect(decidir(e)).toEqual({ tipo: 'apostar', cantidad: 9, cara: 5 });
  });

  it('la básica no calza nunca', () => {
    const e = estado('44411', [{ asiento: 0, cantidad: 5, cara: 4 }], {
      jugadores: 4,
      calzar: true,
    });
    expect(decidir(e)).not.toEqual({ tipo: 'calzar' });
  });

  it('la difícil duda de lo imposible', () => {
    // Cinco dados propios sin cincos ni ases y 15 ocultos: 16 cincos no puede haber.
    const e = estado('22346', [{ asiento: 0, cantidad: 16, cara: 5 }]);
    expect(probabilidadApuestaDudo(dudo.vistaDe(e, 1), { cantidad: 16, cara: 5 })).toBe(0);
    expect(decidir(e, iaDudoExperta)).toEqual({ tipo: 'dudar' });
  });

  it('la difícil cuenta con lo que apuestan los demás', () => {
    const sin = estado('22346', [{ asiento: 0, cantidad: 3, cara: 4 }]);
    const con = estado('22346', [
      { asiento: 0, cantidad: 3, cara: 4 },
      { asiento: 1, cantidad: 3, cara: 6 },
      { asiento: 2, cantidad: 6, cara: 5 },
    ]);
    const p = (e: EstadoDudo) =>
      probabilidadApuestaDudo(dudo.vistaDe(e, 1), { cantidad: 7, cara: 5 });
    expect(p(con)).toBeGreaterThan(p(sin));
  });

  it('gana a la aleatoria a 2', () => {
    const r = duelo(
      dudo,
      { jugadores: 2 },
      IAS.dudo.normal,
      aleatorio<VistaDudo, AccionDudo>(),
      200,
      unoContraTodos(2),
      'azar-dudo',
    );
    expect(r.ganadas).toBeGreaterThan(130);
  });

  it.each<[string, ConfigDudo]>([
    ['a 2', { jugadores: 2 }],
    ['a 4 con calzar', { jugadores: 4, calzar: true }],
    ['a 6', { jugadores: 6 }],
  ])('las partidas terminan %s con todos los niveles', (_, config) => {
    for (const ia of [IAS.dudo.facil, IAS.dudo.normal, IAS.dudo.dificil]) {
      const r = duelo(
        dudo,
        config,
        ia,
        IAS.dudo.normal,
        1,
        unoContraTodos(config.jugadores),
        `fin-dudo-${config.jugadores}`,
      );
      expect(r.partidas).toBe(1);
    }
  });
});
