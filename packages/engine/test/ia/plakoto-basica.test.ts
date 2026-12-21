import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { iaPlakotoBasica, iaPlakotoDificil } from '../../src/ia/plakoto-basica';
import {
  CONFIG_PLAKOTO_POR_DEFECTO,
  plakoto,
  type AccionPlakoto,
  type EstadoPlakoto,
  type VistaPlakoto,
} from '../../src/juegos/plakoto';
import type { Asiento } from '../../src/motor/contrato';
import { duelo, unoContraTodos } from './duelo';

/** Como en los tests del motor: cada lado en su numeración, las libres; el resto, fuera. */
function con(
  propias: Record<number, number>,
  rival: Record<number, number>,
  atrapadas: readonly { lado: Asiento; punto: number }[] = [],
  cambios: Partial<EstadoPlakoto> = {},
): EstadoPlakoto {
  const r = plakoto.crear(CONFIG_PLAKOTO_POR_DEFECTO, 'ia-pk');
  if (!r.ok) throw new Error(r.error);
  const puntos = new Array<number>(24).fill(0);
  const marcas = new Array<Asiento | null>(24).fill(null);
  const cuenta = [0, 0];
  for (const [lado, fichas] of [propias, rival].entries()) {
    for (const [p, n] of Object.entries(fichas)) {
      cuenta[lado]! += n;
      if (lado === 0) puntos[Number(p) - 1] = n;
      else puntos[24 - Number(p)] = -n;
    }
  }
  for (const { lado, punto } of atrapadas) {
    cuenta[lado]!++;
    marcas[lado === 0 ? punto - 1 : 24 - punto] = lado;
  }
  return {
    ...r.valor,
    puntos,
    atrapadas: marcas,
    fuera: [15 - cuenta[0]!, 15 - cuenta[1]!],
    turno: 0,
    fase: 'mover',
    ...cambios,
  };
}

const decide = (e: EstadoPlakoto, ia = iaPlakotoBasica) =>
  ia.decidir(plakoto.vistaDe(e, e.turno), plakoto.accionesLegales(e, e.turno), crearAzar('p'))
    .accion;

const NIVELES = [
  ['normal', iaPlakotoBasica],
  ['difícil', iaPlakotoDificil],
] as const;

describe('IA del Plakoto', () => {
  it.each(NIVELES)('%s: atrapa la madre del rival cuando puede', (_n, ia) => {
    const e = con({ 3: 1, 13: 6, 8: 8 }, { 24: 1, 13: 7, 6: 7 }, [], { dados: [2, 5] });
    const tras = plakoto.transicion(e, 0, decide(e, ia));
    expect(tras.partidas[0]).toMatchObject({ ganador: 0, tipo: 'madre' });
  });

  it.each(NIVELES)(
    '%s: atrapa una ficha lejos de la casa del rival sin quedar a tiro',
    (_n, ia) => {
      // La ficha rival de su punto 20 está en el 5 propio; con 6-1 se atrapa desde el 11 y el 6.
      const e = con({ 11: 1, 6: 4, 4: 2, 13: 8 }, { 20: 1, 24: 14 }, [], { dados: [6, 1] });
      const tras = plakoto.transicion(e, 0, decide(e, ia));
      expect(tras.atrapadas[4]).toBe(1);
    },
  );

  it('la difícil decide rápido en todo un match, también con dobles, y es reproducible', () => {
    const r = plakoto.crear({ puntos: 3 }, 'rapida');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    let max = 0;
    for (let i = 0; i < 400 && plakoto.resultado(e) === null; i++) {
      const inicio = Date.now();
      const a = decide(e, iaPlakotoDificil);
      max = Math.max(max, Date.now() - inicio);
      expect(decide(e, iaPlakotoDificil)).toEqual(a);
      e = plakoto.transicion(e, e.turno, a);
    }
    expect(max).toBeLessThan(500);
  });

  it('gana casi siempre a la aleatoria', () => {
    const r = duelo(
      plakoto,
      { puntos: 1 },
      iaPlakotoBasica,
      aleatorio<VistaPlakoto, AccionPlakoto>(),
      200,
      unoContraTodos(2),
      'azar-pk',
    );
    expect(r.ganadas).toBeGreaterThan(170);
  });
});
