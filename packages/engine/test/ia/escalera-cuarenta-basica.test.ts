import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { iaEscaleraCuarentaBasica } from '../../src/ia/escalera-cuarenta-basica';
import { IAS } from '../../src/ia/ias';
import {
  CONFIG_ESCALERA_CUARENTA_POR_DEFECTO,
  escaleraACuarenta,
  type AccionEscaleraCuarenta,
  type CombinacionCuarenta,
  type EstadoEscaleraCuarenta,
  type VistaEscaleraCuarenta,
} from '../../src/juegos/escalera-cuarenta';
import type { CartaRemigio } from '../../src/juegos/remigio-combinaciones';
import { duelo, unoContraTodos } from './duelo';

const PALOS: Record<string, string> = { p: 'picas', c: 'corazones', d: 'diamantes', t: 'treboles' };

/** Cartas en notación corta: «13c» es el Rey de corazones (copia 0) y «W» un comodín. */
function c(texto: string): CartaRemigio[] {
  return texto.split(' ').map((t) => {
    if (t === 'W') return 'comodin-1#0' as CartaRemigio;
    return `${PALOS[t.at(-1)!]}-${Number(t.slice(0, -1))}#0` as CartaRemigio;
  });
}

function estado(parcial: Partial<EstadoEscaleraCuarenta>): EstadoEscaleraCuarenta {
  const r = escaleraACuarenta.crear(CONFIG_ESCALERA_CUARENTA_POR_DEFECTO, 'ia');
  if (!r.ok) throw new Error(r.error);
  return { ...r.valor, turno: 0, ...parcial };
}

const decide = (e: EstadoEscaleraCuarenta) =>
  iaEscaleraCuarentaBasica.decidir(
    escaleraACuarenta.vistaDe(e, e.turno),
    escaleraACuarenta.accionesLegales(e, e.turno),
    crearAzar('x'),
  ).accion;

/** Juega las decisiones de la IA en su turno hasta que pase el turno; devuelve el estado. */
function turnoEntero(e: EstadoEscaleraCuarenta): EstadoEscaleraCuarenta {
  const yo = e.turno;
  for (let i = 0; i < 40 && e.turno === yo && escaleraACuarenta.resultado(e) === null; i++) {
    e = escaleraACuarenta.transicion(e, yo, decide(e));
  }
  return e;
}

describe('IA básica de la Escalera a cuarenta', () => {
  it('tira en cuanto puede, y lo baja todo en el turno', () => {
    const e = estado({
      fase: 'bajar',
      manos: [c('5p 5c 5d 11p 11c 11d 2t 8c 9d 4p 4c 13t 3d 6d'), c('2p 3p')],
    });
    expect(decide(e)).toMatchObject({ tipo: 'bajar' });
    const tras = turnoEntero(e);
    expect(tras.tirado[0]).toBe(true);
    expect(tras.combinaciones).toHaveLength(2);
    expect(tras.turno).toBe(1);
  });

  it('coge el montón si con él puede tirar', () => {
    const e = estado({
      fase: 'robar',
      manos: [c('5p 5c 5d 11p 11c 2t 3d 8p 9c 4t 6d 7p 12c'), c('2p 3p')],
      monton: c('11d'),
    });
    expect(decide(e)).toEqual({ tipo: 'robarMonton' });
  });

  it('tras tirar, coge el montón si encaja en la mesa; si no, el mazo', () => {
    const mesa: CombinacionCuarenta[] = [
      { tipo: 'escalera', id: 0, duenio: 1, palo: 'diamantes', desde: 6, puestos: c('6d 7d 8d') },
    ];
    const base = { fase: 'robar' as const, tirado: [true, false], combinaciones: mesa };
    const sirve = estado({ ...base, manos: [c('2t 4p 13c'), c('2p')], monton: c('9d') });
    expect(decide(sirve)).toEqual({ tipo: 'robarMonton' });
    const no = estado({ ...base, manos: [c('2t 4p 13c'), c('2p')], monton: c('9t') });
    expect(decide(no)).toEqual({ tipo: 'robarMazo' });
  });

  it('cambia un comodín si con él forma una combinación', () => {
    const e = estado({
      fase: 'bajar',
      tirado: [true, false],
      manos: [c('5c 9t 10t 2p'), c('2p')],
      combinaciones: [
        { tipo: 'escalera', id: 0, duenio: 1, palo: 'corazones', desde: 4, puestos: c('4c W 6c') },
      ],
    });
    expect(decide(e)).toMatchObject({ tipo: 'cambiar', combinacion: 0 });
  });

  it('no descarta comodines', () => {
    const e = estado({
      fase: 'bajar',
      tirado: [true, false],
      manos: [c('W 2t 9d'), c('2p')],
    });
    const a = decide(e);
    expect(a.tipo).toBe('descartar');
    expect(a).not.toEqual({ tipo: 'descartar', carta: 'comodin-1#0' });
  });

  it('decide lo mismo con la misma vista', () => {
    const r = escaleraACuarenta.crear({ jugadores: 3 }, 'repro');
    if (!r.ok) throw new Error(r.error);
    const v = escaleraACuarenta.vistaDe(r.valor, 0);
    const acciones = escaleraACuarenta.accionesLegales(r.valor, 0);
    const a = iaEscaleraCuarentaBasica.decidir(v, acciones, crearAzar('s'));
    const b = iaEscaleraCuarentaBasica.decidir(
      JSON.parse(JSON.stringify(v)) as VistaEscaleraCuarenta,
      acciones,
      crearAzar('s'),
    );
    expect(a.accion).toEqual(b.accion);
  });
});

describe('IA de la Escalera a cuarenta en partidas', () => {
  const azar = aleatorio<VistaEscaleraCuarenta, AccionEscaleraCuarenta>();

  it('partidas entre IAs terminan sin acciones ilegales y rápidas, de 2 a 4', () => {
    for (const jugadores of [2, 3, 4] as const) {
      const r = duelo(
        escaleraACuarenta,
        { jugadores },
        iaEscaleraCuarentaBasica,
        IAS.escaleraCuarenta.facil,
        6,
        unoContraTodos(jugadores),
        `sim-${jugadores}`,
      );
      expect(r.partidas).toBe(6);
      expect(r.maxMs).toBeLessThan(500);
    }
  });

  it('gana más partidas de las que le tocarían contra el azar', () => {
    const r = duelo(
      escaleraACuarenta,
      { jugadores: 2 },
      iaEscaleraCuarentaBasica,
      azar,
      30,
      unoContraTodos(2),
      'azar',
    );
    expect(r.ganadas).toBeGreaterThan(24);
  });

  it('la difícil decide en menos de 500 ms', () => {
    const r = duelo(
      escaleraACuarenta,
      { jugadores: 2 },
      IAS.escaleraCuarenta.dificil,
      iaEscaleraCuarentaBasica,
      1,
      unoContraTodos(2),
      'tiempo',
    );
    expect(r.maxMs).toBeLessThan(500);
  });
});
