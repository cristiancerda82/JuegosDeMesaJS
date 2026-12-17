import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { apartarFarkle, iaFarkleBasica } from '../../src/ia/farkle-basica';
import { IAS } from '../../src/ia/ias';
import {
  CONFIG_FARKLE_POR_DEFECTO,
  farkle,
  type AccionFarkle,
  type ConfigFarkle,
  type EstadoFarkle,
  type VistaFarkle,
} from '../../src/juegos/farkle';
import { duelo, unoContraTodos } from './duelo';

/** El turno del asiento 0 con esa tirada. */
function estado(tirada: string, cambios: Partial<EstadoFarkle> = {}): EstadoFarkle {
  const r = farkle.crear(CONFIG_FARKLE_POR_DEFECTO, 'ia-farkle');
  if (!r.ok) throw new Error(r.error);
  return { ...r.valor, dados: [...tirada].map(Number), ...cambios };
}

const decidir = (e: EstadoFarkle, ia = iaFarkleBasica) =>
  ia.decidir(farkle.vistaDe(e, e.turno), farkle.accionesLegales(e, e.turno), crearAzar('d')).accion;

describe('IA del Farkle', () => {
  it('aparta todo lo que puntúa', () => {
    const e = estado('152226');
    expect(apartarFarkle(farkle.vistaDe(e, 0))).toEqual([0, 1, 2, 3, 4]);
  });

  it('se planta con pocos dados y bastantes puntos', () => {
    const e = estado('1534', { puntosTurno: 300, entrado: [true, false, false] });
    // 450 con dos dados por tirar: se planta.
    expect(decidir(e)).toEqual({ tipo: 'plantarse', apartar: [0, 1] });
  });

  it('sigue con muchos dados por tirar', () => {
    const e = estado('523346', { entrado: [true, false, false] });
    expect(decidir(e)).toEqual({ tipo: 'seguir', apartar: [0] });
  });

  it('con todos los dados apartados vuelve a tirar los seis', () => {
    const e = estado('15', { puntosTurno: 600, entrado: [true, false, false] });
    expect(decidir(e)).toEqual({ tipo: 'seguir', apartar: [0, 1] });
  });

  it('sin entrar no se planta por debajo de 500', () => {
    const e = estado('1534', { puntosTurno: 300 });
    expect(decidir(e)).toEqual({ tipo: 'seguir', apartar: [0, 1] });
  });

  it('se planta si llega a la meta', () => {
    const e = estado('523346', { marcador: [9950, 0, 0], entrado: [true, false, false] });
    expect(decidir(e)).toEqual({ tipo: 'plantarse', apartar: [0] });
  });

  it('la difícil se planta cuando gana la partida', () => {
    const e = estado('523346', { marcador: [9950, 0, 0], entrado: [true, false, false] });
    expect(decidir(e, IAS.farkle.dificil)).toEqual({ tipo: 'plantarse', apartar: [0] });
  });

  it('gana a la aleatoria a 2', () => {
    const r = duelo(
      farkle,
      { jugadores: 2, meta: 5000 },
      IAS.farkle.normal,
      aleatorio<VistaFarkle, AccionFarkle>(),
      200,
      unoContraTodos(2),
      'azar-farkle',
    );
    expect(r.ganadas).toBeGreaterThan(130);
  });

  it.each<[string, ConfigFarkle]>([
    ['a 2', { jugadores: 2, meta: 5000 }],
    ['a 4 con robar', { jugadores: 4, meta: 5000, robar: true }],
    ['a 6', { jugadores: 6, meta: 5000 }],
  ])('las partidas terminan %s con todos los niveles', (_, config) => {
    for (const ia of [IAS.farkle.facil, IAS.farkle.normal, IAS.farkle.dificil]) {
      const r = duelo(
        farkle,
        config,
        ia,
        IAS.farkle.normal,
        1,
        unoContraTodos(config.jugadores),
        `fin-farkle-${config.jugadores}`,
      );
      expect(r.partidas).toBe(1);
    }
  });
});
