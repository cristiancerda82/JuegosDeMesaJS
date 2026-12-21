import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import {
  CONFIG_DAMAS_POR_DEFECTO,
  damas,
  jugadasDamas,
  oscuraDamas,
  type AccionDamas,
  type ConfigDamas,
  type EstadoDamas,
  type PiezaDamas,
} from '../../src/juegos/damas';
import { describirContrato } from '../contrato/verificar-contrato';
import { jugadasDamasAnterior } from './damas-anterior';

function nueva(config: Partial<ConfigDamas> = {}, semilla = 'dam'): EstadoDamas {
  const r = damas.crear({ ...CONFIG_DAMAS_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/** Casilla de 8 × 8 por su nombre: «c3». */
const c = (nombre: string, n = 8) => (Number(nombre.slice(1)) - 1) * n + nombre.charCodeAt(0) - 97;
const B = (dama = false): PiezaDamas => ({ duenio: 0, dama });
const N = (dama = false): PiezaDamas => ({ duenio: 1, dama });

/** Un estado de 8 × 8 con solo las piezas dadas; las blancas son el asiento 0 y les toca. */
function con(piezas: Record<string, PiezaDamas>, cambios: Partial<EstadoDamas> = {}): EstadoDamas {
  const tablero = new Array<PiezaDamas | null>(64).fill(null);
  for (const [nombre, p] of Object.entries(piezas)) tablero[c(nombre)] = p;
  return { ...nueva(), tablero, turno: 0, ...cambios };
}

describirContrato(damas, {
  configs: [
    CONFIG_DAMAS_POR_DEFECTO,
    { variante: 'internacional', blancas: 1 },
    { variante: 'espanola', blancas: 'azar' },
    { variante: 'brasilena', blancas: 0 },
    { variante: 'rusa', blancas: 'azar' },
  ],
  cartasOcultas: () => [],
  pasosMaximos: 300,
});

describe('Tablero y piezas de las Damas', () => {
  it('españolas: 12 peones cada uno y 7 jugadas para las blancas', () => {
    const e = nueva();
    expect(e.tablero.filter((p) => p?.duenio === 0)).toHaveLength(12);
    expect(e.tablero.filter((p) => p?.duenio === 1)).toHaveLength(12);
    expect(e.tablero.every((p) => p === null || !p.dama)).toBe(true);
    expect(damas.accionesLegales(e, 0)).toHaveLength(7);
  });

  it('internacionales: 10 × 10 y 20 peones cada uno', () => {
    const e = nueva({ variante: 'internacional' });
    expect(e.tablero).toHaveLength(100);
    expect(e.tablero.filter((p) => p?.duenio === 1)).toHaveLength(20);
    expect(damas.accionesLegales(e, 0)).toHaveLength(9);
  });

  it('con las blancas en el segundo asiento, empieza el segundo', () => {
    expect(nueva({ blancas: 1 }).turno).toBe(1);
  });
});

describe('Mover en las Damas', () => {
  it('el peón mueve a una vecina hacia delante', () => {
    const e = con({ c3: B(), h8: N() });
    expect(damas.accionesLegales(e, 0).map((a) => a.camino)).toEqual([
      [c('c3'), c('d4')],
      [c('c3'), c('b4')],
    ]);
  });

  it('la dama vuela por la diagonal libre', () => {
    const e = con({ a1: B(true), h2: N() });
    const destinos = damas.accionesLegales(e, 0).map((a) => a.camino[1]);
    expect(destinos).toContain(c('h8'));
    expect(destinos).toHaveLength(7);
  });
});

describe('Capturas en las Damas', () => {
  it('capturar es obligatorio', () => {
    const e = con({ c3: B(), d4: N(), a1: B() });
    const legales = damas.accionesLegales(e, 0);
    expect(legales).toEqual([{ tipo: 'mover', camino: [c('c3'), c('e5')], capturadas: [c('d4')] }]);
  });

  it('las capturas se encadenan', () => {
    const e = con({ c3: B(), d4: N(), f6: N() });
    const [a] = damas.accionesLegales(e, 0);
    expect(a).toEqual({
      tipo: 'mover',
      camino: [c('c3'), c('e5'), c('g7')],
      capturadas: [c('d4'), c('f6')],
    });
    const tras = damas.transicion(e, 0, a!);
    expect(tras.tablero[c('d4')]).toBeNull();
    expect(tras.tablero[c('f6')]).toBeNull();
    expect(tras.tablero[c('g7')]).toEqual(B());
  });

  it('ley de la mayoría: solo la captura de más piezas', () => {
    const e = con({ c3: B(), d4: N(), f6: N(), a5: B(), b6: N() });
    const legales = damas.accionesLegales(e, 0);
    expect(legales).toHaveLength(1);
    expect(legales[0]!.capturadas).toHaveLength(2);
  });

  it('en las españolas el peón no captura hacia atrás; en las internacionales, sí', () => {
    const e = con({ e5: B(), d4: N(), h8: N() });
    expect(damas.accionesLegales(e, 0).every((a) => a.capturadas.length === 0)).toBe(true);
    const n = 10;
    const tablero = new Array<PiezaDamas | null>(100).fill(null);
    tablero[c('e5', n)] = B();
    tablero[c('d4', n)] = N();
    tablero[c('j10', n)] = N();
    const int: EstadoDamas = { ...nueva({ variante: 'internacional' }), tablero, turno: 0 };
    expect(damas.accionesLegales(int, 0)).toEqual([
      { tipo: 'mover', camino: [c('e5', n), c('c3', n)], capturadas: [c('d4', n)] },
    ]);
  });

  it('la dama captura a distancia', () => {
    const e = con({ a1: B(true), d4: N(), h2: N() });
    const legales = damas.accionesLegales(e, 0);
    expect(legales.every((a) => a.capturadas[0] === c('d4'))).toBe(true);
    expect(legales.map((a) => a.camino.at(-1))).toEqual([c('e5'), c('f6'), c('g7'), c('h8')]);
  });
});

describe('Coronación en las Damas', () => {
  it('el peón que termina en la última fila corona', () => {
    const e = con({ c7: B(), a1: N() });
    const tras = damas.transicion(e, 0, {
      tipo: 'mover',
      camino: [c('c7'), c('d8')],
      capturadas: [],
    });
    expect(tras.tablero[c('d8')]).toEqual(B(true));
    expect(tras.ultima?.corona).toBe(true);
  });
});

describe('Fin y tablas en las Damas', () => {
  it('sin piezas, pierde', () => {
    const e = con({ c3: B(), d4: N() });
    const tras = damas.transicion(e, 0, damas.accionesLegales(e, 0)[0]!);
    expect(damas.resultado(tras)).toEqual({ ganadores: [0], empate: false, puntos: [1, 0] });
    expect(damas.vistaDe(tras, 1).turno).toBeNull();
  });

  it('50 jugadas sin capturas ni peones son tablas', () => {
    const e = con({ a1: B(true), h8: N(true) }, { sinAvance: 50 });
    expect(damas.resultado(e)).toMatchObject({ empate: true });
  });

  it('mover un peón reinicia la cuenta; mover una dama la sube', () => {
    const e = con({ a1: B(true), c3: B(), h8: N(true) }, { sinAvance: 10 });
    const peon = damas.transicion(e, 0, {
      tipo: 'mover',
      camino: [c('c3'), c('d4')],
      capturadas: [],
    });
    expect(peon.sinAvance).toBe(0);
    const dama = damas.transicion(e, 0, {
      tipo: 'mover',
      camino: [c('a1'), c('b2')],
      capturadas: [],
    });
    expect(dama.sinAvance).toBe(11);
  });
});

describe('Vista de las Damas', () => {
  it('muestra la última jugada con sus capturadas y el recuento', () => {
    const e = con({ c3: B(), d4: N(), f6: N(), h8: N() });
    const tras = damas.transicion(e, 0, damas.accionesLegales(e, 0)[0]!);
    const v = damas.vistaDe(tras, null);
    expect(v.ultima?.accion.capturadas).toEqual([c('d4'), c('f6')]);
    expect(v.piezas).toEqual([1, 1]);
    expect(v).not.toHaveProperty('azar');
  });
});

/** Un estado de 8 × 8 de la variante con solo las piezas dadas. */
const en = (variante: ConfigDamas['variante'], piezas: Record<string, PiezaDamas>) =>
  con(piezas, { config: { variante, blancas: 0 } });

describe('Damas brasileñas', () => {
  it('8 × 8, 12 peones cada uno y 7 jugadas para las blancas', () => {
    const e = nueva({ variante: 'brasilena' });
    expect(e.tablero).toHaveLength(64);
    expect(e.tablero.filter((p) => p?.duenio === 0)).toHaveLength(12);
    expect(e.tablero.filter((p) => p?.duenio === 1)).toHaveLength(12);
    expect(damas.accionesLegales(e, 0)).toHaveLength(7);
  });

  it('el peón captura hacia atrás', () => {
    expect(damas.accionesLegales(en('brasilena', { e5: B(), d4: N(), h8: N() }), 0)).toEqual([
      { tipo: 'mover', camino: [c('e5'), c('c3')], capturadas: [c('d4')] },
    ]);
  });

  it('ley de la mayoría por número de piezas, sin preferencia por las damas', () => {
    const mayoria = damas.accionesLegales(
      en('brasilena', { c3: B(), d4: N(), f6: N(), a5: B(), b6: N() }),
      0,
    );
    expect(mayoria.map((a) => a.capturadas.length)).toEqual([2]);
    const piezas = { c3: B(), d4: N(true), g3: B(), f4: N(), a7: N() };
    expect(damas.accionesLegales(en('brasilena', piezas), 0)).toHaveLength(2);
    expect(damas.accionesLegales(en('espanola', piezas), 0).map((a) => a.camino[0])).toEqual([
      c('c3'),
    ]);
  });

  it('el peón que pasa por la última fila y sigue saltando no corona', () => {
    const e = en('brasilena', { c6: B(), d7: N(), f7: N(), a1: N() });
    const legales = damas.accionesLegales(e, 0);
    expect(legales.map((a) => a.camino)).toEqual([[c('c6'), c('e8'), c('g6')]]);
    const tras = damas.transicion(e, 0, legales[0]!);
    expect(tras.tablero[c('g6')]).toEqual(B());
    expect(tras.ultima?.corona).toBe(false);
  });
});

describe('Damas rusas', () => {
  it('8 × 8 y 12 peones cada uno', () => {
    const e = nueva({ variante: 'rusa' });
    expect(e.tablero).toHaveLength(64);
    expect(e.tablero.filter((p) => p?.duenio === 1)).toHaveLength(12);
  });

  it('captura libre: valen la de una pieza y la de dos', () => {
    const e = en('rusa', { c3: B(), d4: N(), f6: N(), a5: B(), b6: N() });
    expect(
      damas
        .accionesLegales(e, 0)
        .map((a) => a.capturadas.length)
        .sort(),
    ).toEqual([1, 2]);
  });

  it('el peón captura hacia atrás', () => {
    expect(damas.accionesLegales(en('rusa', { e5: B(), d4: N(), h8: N() }), 0)).toHaveLength(1);
  });

  it('la dama cae donde sigue capturando', () => {
    const e = en('rusa', { a1: B(true), c3: N(), f4: N() });
    const legales = damas.accionesLegales(e, 0);
    expect(legales.map((a) => a.camino)).toEqual([
      [c('a1'), c('e5'), c('g3')],
      [c('a1'), c('e5'), c('h2')],
    ]);
  });

  it('el peón corona en mitad de la captura y sigue como dama', () => {
    const e = en('rusa', { c6: B(), d7: N(), g6: N() });
    const legales = damas.accionesLegales(e, 0);
    expect(legales).toEqual([
      { tipo: 'mover', camino: [c('c6'), c('e8'), c('h5')], capturadas: [c('d7'), c('g6')] },
    ]);
    const tras = damas.transicion(e, 0, legales[0]!);
    expect(tras.tablero[c('h5')]).toEqual(B(true));
    expect(tras.ultima?.corona).toBe(true);
  });

  it('en las brasileñas, la misma posición solo se lleva una pieza y corona al final', () => {
    const e = en('brasilena', { c6: B(), d7: N(), g6: N() });
    const legales = damas.accionesLegales(e, 0);
    expect(legales.map((a) => a.camino)).toEqual([[c('c6'), c('e8')]]);
    expect(damas.transicion(e, 0, legales[0]!).ultima?.corona).toBe(true);
  });
});

/** Un tablero al azar con piezas en las casillas oscuras. */
const tableroAlAzar = (n: number) =>
  fc
    .array(fc.constantFrom<PiezaDamas | null>(null, null, null, B(), N(), B(true), N(true)), {
      minLength: n * n,
      maxLength: n * n,
    })
    .map((t) => t.map((p, i) => (oscuraDamas(n, i) ? p : null)));

const ordenadas = (as: readonly AccionDamas[]) => as.map((a) => JSON.stringify(a)).sort();

describe('Propiedades de las variantes', () => {
  it('las españolas y las internacionales tienen las mismas jugadas que antes', () => {
    for (const variante of ['espanola', 'internacional'] as const) {
      const n = variante === 'espanola' ? 8 : 10;
      fc.assert(
        fc.property(
          tableroAlAzar(n),
          fc.integer({ min: 0, max: 1 }),
          fc.integer({ min: 0, max: 1 }),
          (t, asiento, blancas) => {
            expect(ordenadas(jugadasDamas(t, asiento, variante, blancas))).toEqual(
              ordenadas(jugadasDamasAnterior(t, asiento, variante, blancas)),
            );
          },
        ),
        { numRuns: 300 },
      );
    }
  });

  it('en las rusas, ninguna captura legal se queda a medias', () => {
    fc.assert(
      fc.property(tableroAlAzar(8), fc.integer({ min: 0, max: 1 }), (t, asiento) => {
        const legales = jugadasDamas(t, asiento, 'rusa', 0);
        for (const a of legales) {
          const sigue = legales.some(
            (b) => b.camino.length > a.camino.length && a.camino.every((s, i) => b.camino[i] === s),
          );
          expect(sigue).toBe(false);
        }
      }),
      { numRuns: 300 },
    );
  });
});
