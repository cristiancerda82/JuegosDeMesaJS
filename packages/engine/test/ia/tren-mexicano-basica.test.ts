import { describe, expect, it } from 'vitest';
import { crearAzar, Generador } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { IAS } from '../../src/ia/ias';
import { reconstruirTrenMexicano } from '../../src/ia/reconstruir/tren-mexicano';
import { iaTrenMexicanoBasica } from '../../src/ia/tren-mexicano-basica';
import { numerosFicha, type EnLinea, type FichaDomino } from '../../src/juegos/domino';
import {
  trenMexicano,
  type AccionTrenMexicano,
  type ConfigTrenMexicano,
  type EstadoTrenMexicano,
  type Tren,
  type VistaTrenMexicano,
} from '../../src/juegos/tren-mexicano';
import { duelo, unoContraTodos } from './duelo';

const f = (texto: string) => texto.split(' ') as FichaDomino[];
const tren = (fichas: EnLinea[] = [], abierto = false): Tren => ({ fichas, abierto });

function estado(cambios: Partial<EstadoTrenMexicano>): EstadoTrenMexicano {
  const r = trenMexicano.crear({ jugadores: 2, manos: 7 }, 'ia-tren');
  if (!r.ok) throw new Error(r.error);
  return { ...r.valor, turno: 0, ...cambios };
}

const decide = (e: EstadoTrenMexicano) =>
  iaTrenMexicanoBasica.decidir(
    trenMexicano.vistaDe(e, e.turno),
    trenMexicano.accionesLegales(e, e.turno),
    crearAzar('t'),
  ).accion;

/** Juega al azar desde el principio hasta un estado de la primera mano en el que `parar` se cumple. */
function hasta(config: ConfigTrenMexicano, parar: (e: EstadoTrenMexicano) => boolean) {
  for (let s = 0; s < 500; s++) {
    const r = trenMexicano.crear(config, `hasta-${s}`);
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    const g = new Generador(crearAzar(`h${s}`));
    for (let paso = 0; paso < 400 && e.resultadosManos.length === 0; paso++) {
      if (parar(e)) return e;
      const acciones = trenMexicano.accionesLegales(e, e.turno);
      e = trenMexicano.transicion(e, e.turno, acciones[g.enteroHasta(acciones.length)]!);
    }
  }
  throw new Error('No se llegó al estado buscado');
}

describe('IA del Tren mexicano', () => {
  it('suelta la pesada', () => {
    const e = estado({
      manos: [f('9-8 9-1'), f('0-0')],
      trenes: [tren([{ ficha: '12-9', izq: 12, der: 9 }]), tren()],
    });
    expect(decide(e)).toEqual({ tipo: 'poner', ficha: '9-8', tren: 0 });
  });

  it('cierra su tren abierto', () => {
    // El 12-3 entra en su tren, que está abierto, o en el mexicano.
    const e = estado({ manos: [f('12-3 0-0'), f('0-1')], trenes: [tren([], true), tren()] });
    expect(decide(e)).toEqual({ tipo: 'poner', ficha: '12-3', tren: 0 });
  });

  it('pone el doble que puede cubrir', () => {
    const e = estado({
      manos: [f('9-9 9-4 11-2'), f('0-0')],
      trenes: [tren([{ ficha: '12-9', izq: 12, der: 9 }]), tren()],
    });
    expect(decide(e)).toMatchObject({ ficha: '9-9' });
  });

  it('gana a la aleatoria en partidas cortas a 2', () => {
    const r = duelo(
      trenMexicano,
      { jugadores: 2, manos: 7 },
      IAS.trenMexicano.normal,
      aleatorio<VistaTrenMexicano, AccionTrenMexicano>(),
      200,
      unoContraTodos(2),
      'azar-tren',
    );
    expect(r.ganadas).toBeGreaterThan(130);
  });

  it('las partidas terminan de 2 a 8 jugadores con todos los niveles', () => {
    for (const jugadores of [2, 3, 5, 8] as const) {
      const config: ConfigTrenMexicano = { jugadores, manos: 7 };
      for (const ia of [IAS.trenMexicano.facil, IAS.trenMexicano.normal]) {
        const r = duelo(
          trenMexicano,
          config,
          ia,
          IAS.trenMexicano.normal,
          1,
          unoContraTodos(jugadores),
          `fin-tren-${jugadores}`,
        );
        expect(r.partidas).toBe(1);
      }
    }
  });

  it('la difícil decide en menos de 500 ms a 8', () => {
    const e = hasta({ jugadores: 8, manos: 7 }, (s) => {
      const enTrenes = s.trenes.reduce((n, t) => n + t.fichas.length, 0) + s.mexicano.fichas.length;
      return enTrenes >= 12 && trenMexicano.accionesLegales(s, s.turno).length > 2;
    });
    const vista = trenMexicano.vistaDe(e, e.turno);
    const acciones = trenMexicano.accionesLegales(e, e.turno);
    let peor = 0;
    for (let i = 0; i < 5; i++) {
      const t0 = Date.now();
      IAS.trenMexicano.dificil.decidir(vista, acciones, crearAzar(`rapido-${i}`));
      peor = Math.max(peor, Date.now() - t0);
    }
    expect(peor).toBeLessThan(500);
  });
});

describe('Reconstrucción del Tren mexicano', () => {
  it('respeta los números que se sabe que no tiene cada uno', () => {
    const r = trenMexicano.crear({ jugadores: 3 }, 'rec-tren');
    if (!r.ok) throw new Error(r.error);
    const e = { ...r.valor, noTiene: [[], [4, 9], []] };
    const vista = trenMexicano.vistaDe(e, 0);
    for (let i = 0; i < 20; i++) {
      const rec = reconstruirTrenMexicano(vista, crearAzar(`r${i}`));
      expect(rec.manos[1]!.some((x) => numerosFicha(x).some((n) => n === 4 || n === 9))).toBe(
        false,
      );
      expect(rec.manos.map((m) => m.length)).toEqual([15, 15, 15]);
      expect(rec.pozo).toHaveLength(45);
      expect(trenMexicano.vistaDe(rec, 0)).toEqual(vista);
    }
  });

  it.each([2, 6] as const)('a %i da la misma vista en mitad de la mano y se puede acabar', (n) => {
    const r = trenMexicano.crear({ jugadores: n, manos: 7 }, `rec-${n}`);
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    const g = new Generador(crearAzar('mitad'));
    let vistas = 0;
    for (let paso = 0; paso < 300 && trenMexicano.resultado(e) === null; paso++) {
      if (paso % 11 === 5) {
        const vista = trenMexicano.vistaDe(e, e.turno);
        const rec = reconstruirTrenMexicano(vista, crearAzar(`p${paso}`));
        expect(trenMexicano.vistaDe(rec, e.turno)).toEqual(vista);
        expect(trenMexicano.accionesLegales(rec, e.turno)).toEqual(
          trenMexicano.accionesLegales(e, e.turno),
        );
        let s = rec;
        for (let k = 0; k < 20000 && trenMexicano.resultado(s) === null; k++) {
          const acciones = trenMexicano.accionesLegales(s, s.turno);
          s = trenMexicano.transicion(s, s.turno, acciones[k % acciones.length]!);
        }
        expect(trenMexicano.resultado(s)).not.toBeNull();
        vistas++;
      }
      const acciones = trenMexicano.accionesLegales(e, e.turno);
      e = trenMexicano.transicion(e, e.turno, acciones[g.enteroHasta(acciones.length)]!);
    }
    expect(vistas).toBeGreaterThan(3);
  });
});
