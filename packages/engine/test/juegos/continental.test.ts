import { describe, expect, it } from 'vitest';
import {
  bajadasContrato,
  colocacionesContinental,
  CONFIG_CONTINENTAL_POR_DEFECTO,
  continental,
  escaleraValida,
  trioValido,
  type AccionContinental,
  type CombinacionContinental,
  type ConfigContinental,
  type EstadoContinental,
} from '../../src/juegos/continental';
import type { CartaRemigio } from '../../src/juegos/remigio-combinaciones';
import { describirContrato } from '../contrato/verificar-contrato';

const PALOS: Record<string, string> = { p: 'picas', c: 'corazones', d: 'diamantes', t: 'treboles' };

/** «13c» es el Rey de corazones (copia 0), «13c1» su copia 1 y «W» un comodín («W1», otro). */
function c(texto: string): CartaRemigio[] {
  if (texto === '') return [];
  return texto.split(' ').map((t) => {
    if (t.startsWith('W')) return `comodin-1#${Number(t.slice(1) || 0)}` as CartaRemigio;
    const m = /^(\d+)([pcdt])(\d?)$/.exec(t)!;
    return `${PALOS[m[2]!]}-${m[1]}#${Number(m[3] || 0)}` as CartaRemigio;
  });
}

function nueva(config: Partial<ConfigContinental> = {}, semilla = 'cont'): EstadoContinental {
  const r = continental.crear({ ...CONFIG_CONTINENTAL_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/** Un estado en la fase de jugar con la mano dada para el asiento 0. */
function con(mano: string, cambios: Partial<EstadoContinental> = {}): EstadoContinental {
  const e = nueva({ jugadores: 2 });
  return { ...e, manos: [c(mano), e.manos[1]!], turno: 0, fase: 'jugar', ...cambios };
}

const legales = (e: EstadoContinental, asiento = e.turno) =>
  continental.accionesLegales(e, asiento);
const jugar = (e: EstadoContinental, a: AccionContinental, asiento = e.turno) =>
  continental.transicion(e, asiento, a);

describirContrato(continental, {
  configs: [
    CONFIG_CONTINENTAL_POR_DEFECTO,
    { jugadores: 2, reglas: 'continental' },
    { jugadores: 5, reglas: 'carioca' },
  ],
  // Las cartas de las manos al cerrar se enseñan en el resultado; las que cada uno se llevó del
  // pozo las vieron todos; la última jugada nombra su carta.
  cartasOcultas: (e, asiento) => {
    const vistas = new Set<string>([
      ...e.resultadosManos.flatMap((r) => r.manos.flat()),
      ...e.conocidas.flat(),
    ]);
    if (e.ultimaAccion?.carta) vistas.add(e.ultimaAccion.carta);
    return [
      ...e.mazo,
      ...e.pozo.slice(0, -1),
      ...e.manos.flatMap((m, a) => (a === asiento ? [] : m)),
    ].filter((x) => !vistas.has(x));
  },
  pasosMaximos: 250,
});

describe('Cartas y combinaciones del Continental', () => {
  it('una escalera puede pasar por el As con las reglas Continental, no con las del Carioca', () => {
    expect(escaleraValida('corazones', 12, c('12c 13c 1c 2c'), true)).toBe(true);
    expect(escaleraValida('corazones', 12, c('12c 13c 1c 2c'), false)).toBe(false);
    expect(escaleraValida('corazones', 11, c('11c 12c 13c 1c'), false)).toBe(true);
  });

  it('no puede haber dos comodines seguidos ni un trío solo de comodines', () => {
    expect(escaleraValida('picas', 3, c('3p W W1 6p'), true)).toBe(false);
    expect(escaleraValida('picas', 3, c('3p W 5p W1'), true)).toBe(true);
    expect(trioValido(c('W W1 W2'))).toBe(false);
    expect(trioValido(c('7p W W1'))).toBe(true);
    expect(trioValido(c('7p 7p1 7c'))).toBe(true);
  });
});

describe('Contratos y reparto', () => {
  it('primera mano: 7 cartas, dos tríos y una carta en el pozo', () => {
    const e = nueva();
    expect(e.manos.every((m) => m.length === 7)).toBe(true);
    expect(continental.vistaDe(e, 0).contrato).toEqual(['T', 'T']);
    expect(e.pozo).toHaveLength(1);
    expect(e.turno).toBe(0);
  });

  it('con 5 jugadores se juega con tres barajas', () => {
    const e = nueva({ jugadores: 5 });
    const total = e.manos.flat().length + e.mazo.length + e.pozo.length;
    expect(total).toBe(162);
  });

  it('Carioca: 12 cartas y la última ronda con cuatro tríos', () => {
    const e = nueva({ reglas: 'carioca' });
    expect(e.manos.every((m) => m.length === 12)).toBe(true);
    expect(continental.vistaDe({ ...e, numeroMano: 7 }, 0).contrato).toEqual(['T', 'T', 'T', 'T']);
  });
});

describe('Turno, bajarse y colocar', () => {
  it('con dos tríos se puede bajar, y después descartar', () => {
    const e = con('7p 7c 7d 9t 9p 9c 2d 5c');
    const bajar = legales(e).find((a) => a.tipo === 'bajar');
    expect(bajar).toBeDefined();
    const tras = jugar(e, bajar!);
    expect(tras.bajados[0]).toBe(true);
    expect(tras.combinaciones).toHaveLength(2);
    expect(legales(tras).some((a) => a.tipo === 'descartar')).toBe(true);
  });

  it('sin el contrato no hay bajada', () => {
    expect(legales(con('7p 7c 9t 9p 2d 5c 11p 12d')).some((a) => a.tipo === 'bajar')).toBe(false);
  });

  it('las bajadas del contrato no comparten cartas', () => {
    for (const b of bajadasContrato(c('7p 7c 7d W 9t 9p 2d'), ['T', 'T'], 'continental')) {
      const cartas = b.flatMap((x) => (x.tipo === 'T' ? x.cartas : x.puestos));
      expect(new Set(cartas).size).toBe(cartas.length);
    }
  });

  it('quien se ha bajado coloca en una combinación ajena; quien no, no', () => {
    const escalera: CombinacionContinental = {
      tipo: 'E',
      id: 0,
      duenio: 1,
      palo: 'picas',
      desde: 5,
      puestos: c('5p 6p 7p 8p'),
    };
    expect(colocacionesContinental(c('9p'), [escalera], 'continental')).toContainEqual({
      carta: c('9p')[0],
      combinacion: 0,
      puesto: 9,
    });
    const sinBajar = con('9p 2d', { combinaciones: [escalera] });
    expect(legales(sinBajar).some((a) => a.tipo === 'colocar')).toBe(false);
    const bajado = { ...sinBajar, bajados: [true, true] };
    expect(legales(bajado).some((a) => a.tipo === 'colocar')).toBe(true);
  });

  it('cambiar el comodín de una escalera lo devuelve a la mano', () => {
    const escalera: CombinacionContinental = {
      tipo: 'E',
      id: 0,
      duenio: 1,
      palo: 'picas',
      desde: 5,
      puestos: c('5p W 7p 8p'),
    };
    const e = con('6p 2d', { combinaciones: [escalera], bajados: [true, true] });
    const cambio = legales(e).find((a) => a.tipo === 'cambiar');
    expect(cambio).toBeDefined();
    const tras = jugar(e, cambio!);
    expect(tras.manos[0]).toContain(c('W')[0]);
    expect(tras.combinaciones[0]!.tipo === 'E' && tras.combinaciones[0]!.puestos).toEqual(
      c('5p 6p 7p 8p'),
    );
  });
});

describe('Robar de contra', () => {
  it('si el de turno roba del mazo, el siguiente puede comprar el descarte con castigo', () => {
    const e = { ...nueva({ jugadores: 3 }), turno: 0 };
    const arriba = e.pozo.at(-1)!;
    const tras = jugar(e, { tipo: 'robarMazo' }, 0);
    expect(tras.fase).toBe('contra');
    expect(continental.vistaDe(tras, 0).turno).toBe(1);
    const antes = tras.manos[1]!.length;
    const compra = jugar(tras, { tipo: 'comprar' }, 1);
    expect(compra.manos[1]).toContain(arriba);
    expect(compra.manos[1]).toHaveLength(antes + 2);
    expect(compra.compras[1]).toBe(1);
    expect(compra.fase).toBe('jugar');
    expect(compra.turno).toBe(0);
  });

  it('si todos pasan, juega el de turno', () => {
    let e = jugar({ ...nueva({ jugadores: 3 }), turno: 0 }, { tipo: 'robarMazo' }, 0);
    e = jugar(e, { tipo: 'pasar' }, 1);
    e = jugar(e, { tipo: 'pasar' }, 2);
    expect(e.fase).toBe('jugar');
    expect(legales(e, 0).some((a) => a.tipo === 'descartar')).toBe(true);
  });

  it('ya bajado o con tres compras no se compra', () => {
    const base = { ...nueva({ jugadores: 3 }), turno: 0 };
    const bajado = jugar({ ...base, bajados: [false, true, false] }, { tipo: 'robarMazo' }, 0);
    expect(bajado.pendientes).toEqual([2]);
    const agotado = jugar({ ...base, compras: [0, 3, 3] }, { tipo: 'robarMazo' }, 0);
    expect(agotado.fase).toBe('jugar');
  });
});

describe('Cerrar y puntuar', () => {
  it('bajarse y cerrar en el mismo turno: −10, y los demás se apuntan sus cartas', () => {
    const e = con('7p 7c 7d 9t 9p 9c 2d', { manos: [c('7p 7c 7d 9t 9p 9c 2d'), c('1c 13d W')] });
    const tras = jugar(
      jugar(
        e,
        legales(e).find((a) => a.tipo === 'bajar')!,
      ),
      {
        tipo: 'descartar',
        carta: c('2d')[0]!,
      },
    );
    const r = tras.resultadosManos[0]!;
    expect(r.cerro).toBe(0);
    expect(r.deGolpe).toBe(true);
    // As 20, Rey 10 y comodín 50.
    expect(r.puntosMano).toEqual([-10, 80]);
  });

  it('quien se bajó antes cierra con 0', () => {
    const e = con('2d', { manos: [c('2d'), c('3c')], bajados: [true, false] });
    const tras = jugar(e, { tipo: 'descartar', carta: c('2d')[0]! });
    expect(tras.resultadosManos[0]!.puntosMano).toEqual([0, 3]);
  });

  it('tras la séptima mano gana quien tiene menos puntos', () => {
    const e = con('2d', {
      manos: [c('2d'), c('3c')],
      bajados: [true, false],
      numeroMano: 6,
      puntos: [40, 20],
      resultadosManos: Array.from({ length: 6 }, () => ({
        contrato: ['T', 'T'],
        cerro: null,
        deGolpe: false,
        manos: [],
        puntosMano: [0, 0],
        totalesTras: [40, 20],
      })),
    });
    const tras = jugar(e, { tipo: 'descartar', carta: c('2d')[0]! });
    expect(continental.resultado(tras)).toEqual({
      ganadores: [1],
      empate: false,
      puntos: [40, 23],
    });
  });
});

describe('Vista del Continental', () => {
  it('no enseña las manos ajenas ni el mazo ni las cartas de debajo del pozo', () => {
    const e = nueva();
    const v = continental.vistaDe(e, 0);
    const texto = JSON.stringify(v);
    for (const carta of [...e.manos[1]!, ...e.mazo]) expect(texto).not.toContain(`"${carta}"`);
    expect(v.miMano).toEqual(e.manos[0]);
    expect(v.cartasEnMano).toEqual([7, 7, 7, 7]);
  });
});
