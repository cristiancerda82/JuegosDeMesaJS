import { describe, expect, it } from 'vitest';
import { crearAzar, Generador } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { iaGarrafinaBasica } from '../../src/ia/garrafina-basica';
import { IAS } from '../../src/ia/ias';
import { reconstruirGarrafina } from '../../src/ia/reconstruir/garrafina';
import { numerosFicha, type EnLinea, type FichaDomino } from '../../src/juegos/domino';
import {
  garrafina,
  type AccionGarrafina,
  type Brazo,
  type ConfigGarrafina,
  type EstadoGarrafina,
  type VistaGarrafina,
} from '../../src/juegos/garrafina';
import { duelo, unoContraTodos } from './duelo';

const f = (texto: string) => texto.split(' ') as FichaDomino[];
const brazo = (fichas: EnLinea[] = [], libre = false): Brazo => ({ fichas, libre });

function estado(
  cambios: Partial<EstadoGarrafina>,
  config: ConfigGarrafina = { jugadores: 3, puntosPartida: 100 },
): EstadoGarrafina {
  const r = garrafina.crear(config, 'ia-garrafina');
  if (!r.ok) throw new Error(r.error);
  return {
    ...r.valor,
    centro: '6-6',
    brazos: [brazo(), brazo(), brazo()],
    fase: 'jugar',
    turno: 0,
    yaJugo: [true, true, true],
    ...cambios,
  };
}

const decide = (e: EstadoGarrafina) =>
  iaGarrafinaBasica.decidir(
    garrafina.vistaDe(e, e.turno),
    garrafina.accionesLegales(e, e.turno),
    crearAzar('g'),
  ).accion;

describe('IA de la Garrafina', () => {
  it('suelta la pesada', () => {
    const e = estado({ manos: [f('6-5 6-1'), f('0-0'), f('1-1')] });
    expect(decide(e)).toEqual({ tipo: 'poner', ficha: '6-5', brazo: 0 });
  });

  it('cambia si no puede empezar su brazo', () => {
    const e = estado(
      { manos: [f('0-1 2-3 4-5 1-1 2-2 0-0'), f('0-2'), f('1-3')], yaJugo: [false, true, true] },
      { jugadores: 3, puntosPartida: 100, trueque: true },
    );
    expect(decide(e)).toEqual({ tipo: 'cambiar' });
  });

  it('se queda con sus fichas si puede empezar su brazo', () => {
    const e = estado(
      {
        manos: [f('6-1 2-3 4-5 1-1 2-2 0-0'), f('0-2'), f('1-3')],
        fase: 'cambiar',
      },
      { jugadores: 3, puntosPartida: 100, trueque: true },
    );
    expect(decide(e)).toEqual({ tipo: 'quedarse' });
  });

  it('pone en el brazo libre del vecino en lugar de pasar', () => {
    const e = estado({
      manos: [f('5-1 0-0'), f('0-2'), f('1-3')],
      brazos: [brazo([{ ficha: '6-2', izq: 6, der: 2 }]), brazo(), brazo([], true)],
      centro: '5-5',
    });
    expect(decide(e)).toEqual({ tipo: 'poner', ficha: '5-1', brazo: 2 });
  });

  it('gana a la aleatoria a 3', () => {
    const r = duelo(
      garrafina,
      { jugadores: 3, puntosPartida: 50 },
      IAS.garrafina.normal,
      aleatorio<VistaGarrafina, AccionGarrafina>(),
      200,
      unoContraTodos(3),
      'azar-garrafina',
    );
    expect(r.ganadas).toBeGreaterThan(90);
  });

  it.each<[string, ConfigGarrafina]>([
    ['a 3', { jugadores: 3, puntosPartida: 50 }],
    ['a 3 con el trueque', { jugadores: 3, puntosPartida: 50, trueque: true }],
    ['a 4', { jugadores: 4, puntosPartida: 50 }],
  ])('las partidas terminan %s con todos los niveles', (_, config) => {
    for (const ia of [IAS.garrafina.facil, IAS.garrafina.normal, IAS.garrafina.dificil]) {
      const r = duelo(
        garrafina,
        config,
        ia,
        IAS.garrafina.normal,
        1,
        unoContraTodos(config.jugadores),
        `fin-garrafina-${config.jugadores}`,
      );
      expect(r.partidas).toBe(1);
    }
  });
});

describe('Reconstrucción de la Garrafina', () => {
  it('respeta los pases', () => {
    const r = garrafina.crear({ jugadores: 3, puntosPartida: 100 }, 'rec-garrafina');
    if (!r.ok) throw new Error(r.error);
    const e = { ...r.valor, noTiene: [[], [4], []] };
    const vista = garrafina.vistaDe(e, 0);
    for (let i = 0; i < 20; i++) {
      const rec = reconstruirGarrafina(vista, crearAzar(`r${i}`));
      expect(rec.manos[1]!.some((x) => numerosFicha(x).includes(4))).toBe(false);
      expect(rec.manos.map((m) => m.length)).toEqual([7, 7, 7]);
      expect(rec.monton).toHaveLength(7);
      expect(garrafina.vistaDe(rec, 0)).toEqual(vista);
    }
  });

  it('quien cambió conserva el montón que conoce', () => {
    const r = garrafina.crear({ jugadores: 3, puntosPartida: 100, trueque: true }, 'rec-cambio');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    e = garrafina.transicion(e, e.turno, garrafina.accionesLegales(e, e.turno)[0]!);
    e = garrafina.transicion(e, e.turno, { tipo: 'cambiar' });
    const vista = garrafina.vistaDe(e, e.cambio!);
    const rec = reconstruirGarrafina(vista, crearAzar('c'));
    expect(rec.monton).toEqual(e.monton);
    expect(garrafina.vistaDe(rec, e.cambio!)).toEqual(vista);
  });

  it.each<[string, ConfigGarrafina]>([
    ['a 3 con el trueque', { jugadores: 3, puntosPartida: 100, trueque: true }],
    ['a 4', { jugadores: 4, puntosPartida: 100 }],
  ])('%s da la misma vista en mitad de la mano y se puede acabar', (_, config) => {
    const r = garrafina.crear(config, 'rec-mitad');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    const g = new Generador(crearAzar('mitad'));
    let vistas = 0;
    for (let paso = 0; paso < 300 && garrafina.resultado(e) === null; paso++) {
      if (paso % 5 === 2) {
        const vista = garrafina.vistaDe(e, e.turno);
        const rec = reconstruirGarrafina(vista, crearAzar(`p${paso}`));
        expect(garrafina.vistaDe(rec, e.turno)).toEqual(vista);
        expect(garrafina.accionesLegales(rec, e.turno)).toEqual(
          garrafina.accionesLegales(e, e.turno),
        );
        let s = rec;
        for (let k = 0; k < 20000 && garrafina.resultado(s) === null; k++) {
          const acciones = garrafina.accionesLegales(s, s.turno);
          s = garrafina.transicion(s, s.turno, acciones[k % acciones.length]!);
        }
        expect(garrafina.resultado(s)).not.toBeNull();
        vistas++;
      }
      const acciones = garrafina.accionesLegales(e, e.turno);
      e = garrafina.transicion(e, e.turno, acciones[g.enteroHasta(acciones.length)]!);
    }
    expect(vistas).toBeGreaterThan(3);
  });
});
