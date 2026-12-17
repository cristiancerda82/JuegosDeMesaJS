import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import {
  apartablesFarkle,
  CONFIG_FARKLE_POR_DEFECTO,
  farkle,
  puntosFarkle,
  puntuaFarkle,
  type AccionFarkle,
  type ConfigFarkle,
  type EstadoFarkle,
} from '../../src/juegos/farkle';
import { aplicar } from '../../src/motor/aplicar';
import { describirContrato } from '../contrato/verificar-contrato';

// Farkle (spec juego-farkle).

function nueva(config: Partial<ConfigFarkle> = {}, semilla = 'farkle'): EstadoFarkle {
  const r = farkle.crear({ ...CONFIG_FARKLE_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

const d = (texto: string) => [...texto].map(Number);
const jugar = (e: EstadoFarkle, accion: AccionFarkle) => farkle.transicion(e, e.turno, accion);
/** El turno en curso con esa tirada. */
const conTirada = (e: EstadoFarkle, tirada: string, cambios: Partial<EstadoFarkle> = {}) => ({
  ...e,
  dados: d(tirada),
  ...cambios,
});

describirContrato(farkle, {
  configs: [
    { jugadores: 2, meta: 5000 },
    { jugadores: 3, meta: 5000, robar: true },
    { jugadores: 6, meta: 5000 },
  ],
  cartasOcultas: () => [],
  pasosMaximos: 600,
});

describe('Dados y jugadores del Farkle', () => {
  it('valida jugadores, meta y la opción', () => {
    expect(farkle.crear({ jugadores: 7 as 6, meta: 10000 }, 's').ok).toBe(false);
    expect(farkle.crear({ jugadores: 1 as 2, meta: 10000 }, 's').ok).toBe(false);
    expect(farkle.crear({ jugadores: 2, meta: 3000 as 5000 }, 's').ok).toBe(false);
    expect(farkle.crear({ jugadores: 2, meta: 5000, robar: 1 as unknown as boolean }, 's').ok).toBe(
      false,
    );
    expect(farkle.crear({ jugadores: 6, meta: 5000 }, 's').ok).toBe(true);
  });

  it('misma semilla, mismos dados', () => {
    const a = jugar(nueva({}, 'x'), { tipo: 'tirar' });
    const b = jugar(nueva({}, 'x'), { tipo: 'tirar' });
    expect(a.ultimaAccion!.tirada).toEqual(b.ultimaAccion!.tirada);
    expect(a.ultimaAccion!.tirada).toHaveLength(6);
  });
});

describe('El turno del Farkle', () => {
  it('al empezar solo se puede tirar', () => {
    expect(farkle.accionesLegales(nueva(), 0)).toEqual([{ tipo: 'tirar' }]);
    expect(farkle.accionesLegales(nueva(), 1)).toEqual([]);
  });

  it('seguir tirando aparta y tira los demás', () => {
    const e = conTirada(nueva(), '134662');
    const tras = jugar(e, { tipo: 'seguir', apartar: [0] });
    if (!tras.ultimaAccion!.farkle) {
      expect(tras.puntosTurno).toBe(100);
      expect(tras.dados).toHaveLength(5);
      expect(tras.apartados).toEqual([[1]]);
    }
    expect(tras.ultimaAccion!.tirada).toHaveLength(5);
  });

  it('con todos apartados se tiran los seis de nuevo', () => {
    const e = conTirada(nueva(), '15', {
      puntosTurno: 600,
      apartados: [
        [2, 2, 2],
        [1, 5],
      ],
    });
    const tras = jugar(e, { tipo: 'seguir', apartar: [0, 1] });
    expect(tras.ultimaAccion!.tirada).toHaveLength(6);
    if (!tras.ultimaAccion!.farkle) expect(tras.puntosTurno).toBe(750);
  });
});

describe('Puntuación del Farkle', () => {
  it('suma como el libro', () => {
    expect(puntosFarkle(d('2225'))).toBe(250);
    expect(puntosFarkle(d('1111'))).toBe(1100);
    expect(puntosFarkle(d('111'))).toBe(1000);
    expect(puntosFarkle(d('444'))).toBe(400);
    expect(puntosFarkle(d('123456'))).toBe(1000);
    expect(puntosFarkle(d('15'))).toBe(150);
    expect(puntosFarkle(d('555555'))).toBe(650);
    expect(puntosFarkle(d('53'))).toBe(null);
    expect(puntosFarkle(d('2222'))).toBe(null);
    expect(puntosFarkle([])).toBe(null);
  });

  it('un dado que no puntúa no se puede apartar', () => {
    const e = conTirada(nueva(), '536624');
    const legales = farkle.accionesLegales(e, 0);
    expect(legales).toContainEqual({ tipo: 'seguir', apartar: [0] });
    expect(legales).not.toContainEqual({ tipo: 'seguir', apartar: [0, 1] });
  });

  it('el ejemplo del libro: 3-3-3-2 da 300', () => {
    expect(apartablesFarkle(d('3332')).map((a) => a.length)).toEqual([3]);
    expect(puntosFarkle(d('333'))).toBe(300);
  });

  it('todo lo apartable puntúa, y una tirada es farkle si no hay nada apartable', () => {
    fc.assert(
      fc.property(
        fc.array(fc.integer({ min: 1, max: 6 }), { minLength: 1, maxLength: 6 }),
        (tirada) => {
          const apartables = apartablesFarkle(tirada);
          for (const a of apartables) {
            expect(puntosFarkle(a.map((i) => tirada[i]!))).toBeGreaterThan(0);
          }
          expect(apartables.length > 0).toBe(puntuaFarkle(tirada));
        },
      ),
    );
  });
});

describe('Farkle', () => {
  it('una tirada sin puntos termina el turno y pierde lo del turno', () => {
    const base = conTirada(nueva(), '15', { puntosTurno: 600, entrado: [true, false, false] });
    // Aparta el 5 y tira un dado: si sale farkle, pierde 750.
    for (let s = 0; s < 200; s++) {
      const e = { ...base, azar: nueva({}, `f-${s}`).azar };
      const tras = jugar(e, { tipo: 'seguir', apartar: [1] });
      if (tras.ultimaAccion!.farkle) {
        expect(tras.ultimaAccion!.perdidos).toBe(650);
        expect(tras.turno).toBe(1);
        expect(tras.marcador[0]).toBe(0);
        expect(tras.farklesSeguidos[0]).toBe(1);
        expect(tras.bote).toBe(0);
        return;
      }
    }
    throw new Error('Nunca salió farkle');
  });

  it('tres farkles seguidos quitan 1.000, sin bajar de 0', () => {
    const base = conTirada(nueva(), '15', {
      puntosTurno: 0,
      marcador: [2500, 0, 0],
      farklesSeguidos: [2, 0, 0],
    });
    for (let s = 0; s < 200; s++) {
      const e = { ...base, azar: nueva({}, `p-${s}`).azar };
      const tras = jugar(e, { tipo: 'seguir', apartar: [0] });
      if (tras.ultimaAccion!.farkle) {
        expect(tras.ultimaAccion!.penalizacion).toBe(true);
        expect(tras.marcador[0]).toBe(1500);
        expect(tras.farklesSeguidos[0]).toBe(0);
        const pobre = jugar({ ...e, marcador: [300, 0, 0] }, { tipo: 'seguir', apartar: [0] });
        expect(pobre.marcador[0]).toBe(0);
        return;
      }
    }
    throw new Error('Nunca salió farkle');
  });
});

describe('Entrada en el Farkle', () => {
  it('sin entrar no se planta con menos de 500', () => {
    const e = conTirada(nueva(), '155234', { puntosTurno: 250 });
    const legales = farkle.accionesLegales(e, 0);
    // 250 + 100 = 350: solo seguir.
    expect(legales).not.toContainEqual({ tipo: 'plantarse', apartar: [0] });
    // 250 + 200 = 450: tampoco; con 600 de turno, sí.
    expect(legales.some((a) => a.tipo === 'plantarse')).toBe(false);
    const mas = farkle.accionesLegales({ ...e, puntosTurno: 400 }, 0);
    expect(mas).toContainEqual({ tipo: 'plantarse', apartar: [0] });
    expect(mas).not.toContainEqual({ tipo: 'plantarse', apartar: [1] });
  });

  it('ya entrado se planta con lo que sea', () => {
    const e = conTirada(nueva(), '523346', { entrado: [true, false, false] });
    expect(farkle.accionesLegales(e, 0)).toContainEqual({ tipo: 'plantarse', apartar: [0] });
  });

  it('plantarse apunta, entra y pasa el turno', () => {
    const e = conTirada(nueva(), '111234', { puntosTurno: 0 });
    const tras = jugar(e, { tipo: 'plantarse', apartar: [0, 1, 2] });
    expect(tras.marcador).toEqual([1000, 0, 0]);
    expect(tras.entrado).toEqual([true, false, false]);
    expect(tras.turno).toBe(1);
    expect(tras.dados).toEqual([]);
    expect(tras.ultimaAccion!.apunta).toBe(1000);
  });
});

describe('Quedarse con los puntos en el Farkle', () => {
  it('sin la opción, los puntos del farkle se pierden', () => {
    const base = conTirada(nueva(), '15', { puntosTurno: 500 });
    for (let s = 0; s < 200; s++) {
      const tras = jugar(
        { ...base, azar: nueva({}, `b-${s}`).azar },
        { tipo: 'seguir', apartar: [0] },
      );
      if (tras.ultimaAccion!.farkle) {
        expect(tras.bote).toBe(0);
        return;
      }
    }
  });

  it('con la opción, el siguiente se los queda si su primera tirada puntúa', () => {
    const base = conTirada(nueva({ robar: true }), '15', { puntosTurno: 500 });
    let probado = { cobra: false, pierde: false };
    for (let s = 0; s < 400 && !(probado.cobra && probado.pierde); s++) {
      const tras = jugar(
        { ...base, azar: nueva({}, `r-${s}`).azar },
        { tipo: 'seguir', apartar: [0] },
      );
      if (!tras.ultimaAccion!.farkle) continue;
      expect(tras.bote).toBe(600);
      const siguiente = jugar(tras, { tipo: 'tirar' });
      if (siguiente.ultimaAccion!.farkle) {
        expect(siguiente.bote).toBe(0);
        expect(siguiente.turno).toBe(2);
        probado = { ...probado, pierde: true };
      } else {
        expect(siguiente.puntosTurno).toBe(600);
        expect(siguiente.ultimaAccion!.cobrado).toBe(600);
        probado = { ...probado, cobra: true };
      }
    }
    expect(probado).toEqual({ cobra: true, pierde: true });
  });
});

describe('Fin de la partida del Farkle', () => {
  it('termina al llegar a la meta', () => {
    const e = conTirada(nueva(), '155234', {
      puntosTurno: 300,
      marcador: [9600, 0, 0],
      entrado: [true, false, false],
    });
    const tras = jugar(e, { tipo: 'plantarse', apartar: [0, 1, 2] });
    expect(tras.marcador[0]).toBe(10100);
    expect(farkle.resultado(tras)).toEqual({
      ganadores: [0],
      empate: false,
      puntos: [10100, 0, 0],
    });
    expect(farkle.accionesLegales(tras, 0)).toEqual([]);
    expect(farkle.vistaDe(tras, 1).turno).toBe(null);
  });

  it('las partidas aleatorias terminan y ningún marcador baja de 0', () => {
    fc.assert(
      fc.property(fc.string(), fc.boolean(), (semilla, robar) => {
        let e = nueva({ jugadores: 2, meta: 5000, robar }, semilla);
        for (let paso = 0; paso < 20000 && farkle.resultado(e) === null; paso++) {
          const acciones = farkle.accionesLegales(e, e.turno);
          // Plantarse a menudo para que la partida avance.
          const accion =
            acciones.find((a) => a.tipo === 'plantarse') ?? acciones[paso % acciones.length]!;
          const r = aplicar(farkle, e, e.turno, accion);
          if (!r.ok) throw new Error(r.error);
          e = r.valor;
          expect(e.marcador.every((m) => m >= 0)).toBe(true);
        }
        expect(farkle.resultado(e)).not.toBe(null);
      }),
      { numRuns: 20 },
    );
  });
});

describe('Vista del Farkle', () => {
  it('todos ven los dados y los puntos del turno', () => {
    const e = conTirada(nueva(), '155234', { puntosTurno: 300, turno: 1 });
    const v = farkle.vistaDe(e, 0);
    expect(v.dados).toEqual(d('155234'));
    expect(v.puntosTurno).toBe(300);
    expect(v.turno).toBe(1);
    expect('azar' in v).toBe(false);
  });
});
