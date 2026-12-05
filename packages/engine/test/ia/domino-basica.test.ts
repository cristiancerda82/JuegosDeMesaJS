import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { iaDominoBasica } from '../../src/ia/domino-basica';
import { IAS } from '../../src/ia/ias';
import { reconstruirDomino } from '../../src/ia/reconstruir/domino';
import {
  CONFIG_DOMINO_POR_DEFECTO,
  domino,
  numerosFicha,
  ponerFicha,
  type AccionDomino,
  type EnLinea,
  type EstadoDomino,
  type FichaDomino,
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
});
