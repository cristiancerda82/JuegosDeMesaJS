import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { Generador, crearAzar } from '../../src/baraja/azar';
import {
  barreraProhibida,
  CONFIG_FEVGA_POR_DEFECTO,
  fevga,
  moverFevga,
  pipsFevga,
  puntoDelOtroFevga,
  relativaFevga,
  turnosFevga,
  type AccionFevga,
  type ConfigFevga,
  type EstadoFevga,
  type PasoFevga,
  type RelativaFevga,
} from '../../src/juegos/fevga';
import type { Asiento } from '../../src/motor/contrato';
import { describirContrato } from '../contrato/verificar-contrato';

function nueva(config: Partial<ConfigFevga> = {}, semilla = 'fv'): EstadoFevga {
  const r = fevga.crear({ ...CONFIG_FEVGA_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/**
 * Un estado con solo las fichas dadas, cada lado en su numeración (`propias` del asiento 0 y
 * `rival` del asiento 1). Las que faltan hasta 15 están fuera. Le toca al asiento 0.
 */
function con(
  propias: Record<number, number>,
  rival: Record<number, number>,
  cambios: Partial<EstadoFevga> = {},
): EstadoFevga {
  const puntos = new Array<number>(24).fill(0);
  const cuenta = [0, 0];
  for (const [lado, fichas] of [propias, rival].entries()) {
    for (const [p, n] of Object.entries(fichas)) {
      cuenta[lado]! += n;
      const i = (lado === 0 ? Number(p) : puntoDelOtroFevga(Number(p))) - 1;
      expect(puntos[i]).toBe(0);
      puntos[i] = lado === 0 ? n : -n;
    }
  }
  return {
    ...nueva(),
    puntos,
    fuera: [15 - cuenta[0]!, 15 - cuenta[1]!],
    turno: 0,
    fase: 'mover',
    ...cambios,
  };
}

const movimientos = (e: EstadoFevga) =>
  fevga.accionesLegales(e, e.turno).flatMap((a) => (a.tipo === 'mover' ? [a.pasos] : []));

const mover = (e: EstadoFevga, pasos: readonly PasoFevga[]) =>
  fevga.transicion(e, e.turno, { tipo: 'mover', pasos });

const jugar = (e: EstadoFevga, accion: AccionFevga) => fevga.transicion(e, e.turno, accion);

function fichasDe(e: EstadoFevga, a: Asiento): number {
  let n = e.fuera[a]!;
  for (const v of e.puntos) if (a === 0 ? v > 0 : v < 0) n += Math.abs(v);
  return n;
}

describirContrato(fevga, {
  configs: [CONFIG_FEVGA_POR_DEFECTO, { puntos: 1 }, { puntos: 3 }],
  cartasOcultas: () => [],
  pasosMaximos: 300,
  // Muchas formas de jugar los dobles: «accion-ilegal» prueba cada una con los dos asientos.
  ejecuciones: 30,
});

describe('Tablero y salida del Fevga', () => {
  it('posición inicial: las 15 fichas de cada uno en su punto 24, el 12 del rival', () => {
    const e = nueva();
    expect(e.puntos[23]).toBe(15);
    expect(e.puntos[11]).toBe(-15);
    expect(e.puntos.filter((v) => v !== 0)).toHaveLength(2);
    expect(e.fuera).toEqual([0, 0]);
    for (const a of [0, 1] as const) {
      expect(pipsFevga(e, a)).toBe(360);
      expect(relativaFevga(e, a)[24]).toBe(15);
      expect(relativaFevga(e, a)[12]).toBe(-15);
    }
  });

  it('empieza quien saca más en la salida y juega esos dos dados', () => {
    for (let i = 0; i < 20; i++) {
      const e = nueva({}, `salida-${i}`);
      const [d0, d1] = e.salida as [number, number];
      expect(d0).not.toBe(d1);
      const empieza = d0 > d1 ? 0 : 1;
      expect(e.turno).toBe(empieza);
      expect(e.fase).toBe('mover');
      expect(e.dados).toEqual([e.salida[empieza], e.salida[1 - empieza]]);
    }
  });

  it('el match es a 1, 3, 5 o 7 puntos', () => {
    expect(fevga.crear({ puntos: 2 as 1 }, 'x').ok).toBe(false);
    for (const puntos of [1, 3, 5, 7] as const) expect(fevga.crear({ puntos }, 'x').ok).toBe(true);
  });
});

describe('Mover en el Fevga', () => {
  it('no se cae en un punto con una sola ficha del rival', () => {
    // La ficha del rival en su 19 está en el 7 propio.
    const e = con({ 10: 1, 8: 14 }, { 19: 1, 6: 14 }, { dados: [3, 1] });
    for (const pasos of movimientos(e)) expect(pasos.some((p) => p.hasta === 7)).toBe(false);
  });

  it('si solo se puede usar un dado, el mayor', () => {
    // El 2 propio (el 14 del rival) está cerrado: 13 → 7 → 2 y 13 → 8 → 2 no se pueden.
    const e = con({ 13: 1 }, { 14: 1, 2: 14 }, { dados: [5, 6] });
    expect(movimientos(e)).toEqual([[{ desde: 13, hasta: 7 }]]);
  });

  it('sin jugada, se pierde el turno', () => {
    const e = con({ 13: 1 }, { 19: 1, 20: 1, 2: 13 });
    expect(turnosFevga(relativaFevga(e, 0), [6, 5])).toEqual([]);
  });

  it('dos formas de jugar que dejan la misma posición cuentan como una', () => {
    const e = con({ 18: 1, 24: 14 }, { 3: 15 }, { dados: [4, 2] });
    expect(movimientos(e)).toHaveLength(1);
  });
});

describe('La primera ficha del Fevga', () => {
  it('mientras la primera no llega al punto 12, no sale otra del 24', () => {
    const e = con({ 18: 1, 24: 14 }, { 3: 15 }, { dados: [4, 2] });
    for (const pasos of movimientos(e)) expect(pasos.every((p) => p.desde !== 24)).toBe(true);
  });

  it('con la primera en el punto 11, ya pueden salir otras', () => {
    const e = con({ 11: 1, 24: 14 }, { 3: 15 }, { dados: [4, 2] });
    expect(movimientos(e).some((pasos) => pasos.some((p) => p.desde === 24))).toBe(true);
  });

  it('con dobles, en cuanto la primera llega al 12 las demás salen en el mismo turno', () => {
    const e = con({ 15: 1, 24: 14 }, { 1: 15 }, { dados: [3, 3] });
    const conSalida = movimientos(e).filter((pasos) => pasos.some((p) => p.desde === 24));
    expect(conSalida.length).toBeGreaterThan(0);
    for (const pasos of conSalida) expect(pasos[0]).toEqual({ desde: 15, hasta: 12 });
  });

  it('al empezar la partida solo sale una ficha', () => {
    const e = con({ 24: 15 }, { 24: 15 }, { dados: [3, 5] });
    for (const pasos of movimientos(e)) {
      expect(pasos.filter((p) => p.desde === 24)).toHaveLength(1);
    }
  });
});

describe('Barreras en el Fevga', () => {
  // Fichas en los puntos 18 a 22 (los 6 a 10 del rival) y una en el 3; las del rival, en su 24.
  const cinco = { 22: 2, 21: 2, 20: 2, 19: 2, 18: 2, 3: 1, 24: 4 };

  it('no se puede hacer una barrera de 6 sin fichas del rival delante', () => {
    const e = con(cinco, { 24: 15 }, { dados: [6, 1] });
    expect(movimientos(e).length).toBeGreaterThan(0);
    for (const pasos of movimientos(e)) {
      expect(pasos.some((p) => p.hasta === 17 || p.hasta === 23)).toBe(false);
    }
  });

  it('con una ficha del rival delante, sí', () => {
    // La ficha del rival en su 2 (el 14 propio) ya ha pasado la barrera.
    const e = con(cinco, { 24: 14, 2: 1 }, { dados: [6, 1] });
    expect(movimientos(e).some((pasos) => pasos.some((p) => p.hasta === 17))).toBe(true);
  });

  it('el 1 y el 24 propios son vecinos en el camino del rival', () => {
    const e = con({ 2: 1, 1: 1, 24: 1, 23: 1, 22: 1, 21: 1, 4: 9 }, { 24: 15 });
    expect(barreraProhibida(relativaFevga(e, 0), 24)).toBe(true);
    expect(barreraProhibida(relativaFevga(e, 0), 4)).toBe(false);
  });
});

describe('Sacar fichas en el Fevga', () => {
  it('con todas en casa se saca con el dado exacto', () => {
    const e = con({ 4: 2, 6: 13 }, { 6: 15 }, { dados: [4, 1] });
    expect(movimientos(e).some((pasos) => pasos.some((p) => p.desde === 4 && p.hasta === 0))).toBe(
      true,
    );
  });

  it('con un dado mayor se saca la del punto más alto', () => {
    const e = con({ 3: 1 }, { 6: 15 }, { dados: [6, 5] });
    expect(movimientos(e)).toEqual([[{ desde: 3, hasta: 0 }]]);
  });

  it('una ficha fuera de casa impide sacar', () => {
    const e = con({ 9: 1, 6: 14 }, { 6: 15 }, { dados: [6, 5] });
    for (const pasos of movimientos(e)) expect(pasos[0]!.hasta).not.toBe(0);
  });
});

describe('Valor de la partida y match del Fevga', () => {
  it('simple si el rival sacó alguna y doble si no', () => {
    const fin = (rival: Record<number, number>) =>
      mover(con({ 1: 1 }, rival, { dados: [2, 1] }), [{ desde: 1, hasta: 0 }]).partidas[0]!;
    expect(fin({ 6: 14 })).toMatchObject({ tipo: 'simple', puntos: 1 });
    expect(fin({ 6: 15 })).toMatchObject({ tipo: 'doble', puntos: 2 });
  });

  it('tras una partida empieza la siguiente con la salida', () => {
    const tras = mover(con({ 1: 1 }, { 6: 14 }, { dados: [2, 1] }), [{ desde: 1, hasta: 0 }]);
    expect(tras.marcador).toEqual([1, 0]);
    expect(tras.puntos[23]).toBe(15);
    expect(tras.puntos[11]).toBe(-15);
    expect(tras.fase).toBe('mover');
  });

  it('ganar el match a 3 desde 2', () => {
    const e = con({ 1: 1 }, { 6: 14 }, { dados: [2, 1], config: { puntos: 3 }, marcador: [2, 0] });
    const tras = mover(e, [{ desde: 1, hasta: 0 }]);
    expect(fevga.resultado(tras)).toEqual({ ganadores: [0], empate: false, puntos: [3, 0] });
    expect(fevga.vistaDe(tras, 0).turno).toBeNull();
    expect(fevga.accionesLegales(tras, 0)).toEqual([]);
  });

  it('terminar antes da el marcador del match, salvo a un punto', () => {
    expect(fevga.finAnticipado!({ ...nueva(), marcador: [2, 1] })).toMatchObject({
      ganadores: [0],
      anticipado: true,
    });
    expect(fevga.finAnticipado!(nueva({ puntos: 1 }))).toBeNull();
  });
});

describe('Vista del Fevga', () => {
  it('no enseña el azar y antes de tirar no hay dados', () => {
    const e = con({ 6: 15 }, { 6: 15 }, { fase: 'tirar', dados: [] });
    const v = fevga.vistaDe(e, 1);
    expect(v).not.toHaveProperty('azar');
    expect(v.dados).toEqual([]);
    expect(v.turno).toBe(0);
    expect(fevga.vistaDe(e, null)).toEqual({ ...v, asiento: null });
  });
});

/** Comprobación independiente: ¿hay 6 puntos seguidos propios, en el camino del rival, sin nadie delante? */
function hayBarreraSinNadieDelante(r: RelativaFevga): boolean {
  const mia = (q: number) => r[puntoDelOtroFevga(q)]! > 0;
  const rival = (q: number) => r[puntoDelOtroFevga(q)]! < 0;
  for (let bajo = 1; bajo + 5 <= 24; bajo++) {
    let barrera = true;
    for (let q = bajo; q < bajo + 6; q++) barrera &&= mia(q);
    if (!barrera) continue;
    let delante = false;
    for (let q = 1; q < bajo; q++) delante ||= rival(q);
    if (!delante) return true;
  }
  return false;
}

describe('Propiedades del Fevga', () => {
  /** Juega una partida al azar y comprueba las invariantes en cada paso. */
  function partidaAlAzar(semilla: string, comprobar: (e: EstadoFevga) => void) {
    let e = nueva({ puntos: 1 }, semilla);
    const g = new Generador(crearAzar(`${semilla}-elige`));
    for (let i = 0; i < 3000 && fevga.resultado(e) === null; i++) {
      comprobar(e);
      const acciones = fevga.accionesLegales(e, e.turno);
      e = jugar(e, acciones[g.enteroHasta(acciones.length)]!);
    }
    expect(fevga.resultado(e)).not.toBeNull();
  }

  it('15 fichas, ninguna barrera prohibida y la regla de la primera ficha en cada paso', () => {
    fc.assert(
      fc.property(fc.string({ minLength: 1, maxLength: 8 }), (semilla) => {
        partidaAlAzar(semilla, (e) => {
          for (const a of [0, 1] as const) expect(fichasDe(e, a)).toBe(15);
          if (e.fase !== 'mover') return;
          const r = relativaFevga(e, e.turno);
          for (const t of turnosFevga(r, e.dados)) {
            const pos = r.slice();
            for (const p of t.pasos) {
              expect(pos[p.desde]!).toBeGreaterThan(0);
              expect(pos[p.hasta]!).toBeGreaterThanOrEqual(0);
              const antes = hayBarreraSinNadieDelante(pos);
              moverFevga(pos, p.desde, p.hasta);
              // Un paso no puede crear una barrera sin nadie delante.
              if (!antes) expect(hayBarreraSinNadieDelante(pos)).toBe(false);
              // Mientras ninguna llega al 12 ni sale, como mucho una fuera del 24.
              let llegada = pos[0]! > 0;
              let fueraDel24 = 0;
              for (let i = 1; i <= 23; i++) {
                if (pos[i]! <= 0) continue;
                if (i <= 12) llegada = true;
                else fueraDel24 += pos[i]!;
              }
              if (!llegada && pos[24]! > 0) expect(fueraDel24).toBeLessThanOrEqual(1);
            }
          }
        });
      }),
      { numRuns: 15 },
    );
  });

  it('las jugadas sin repetir dan las mismas posiciones que todos los órdenes', () => {
    fc.assert(
      fc.property(fc.string({ minLength: 1, maxLength: 8 }), (semilla) => {
        partidaAlAzar(semilla, (e) => {
          if (e.fase !== 'mover') return;
          const r = relativaFevga(e, e.turno);
          const claves = (repetidas: boolean) =>
            new Set(turnosFevga(r, e.dados, repetidas).map((t) => t.posicion.join(',')));
          expect(claves(false)).toEqual(claves(true));
        });
      }),
      { numRuns: 15 },
    );
  });
});
