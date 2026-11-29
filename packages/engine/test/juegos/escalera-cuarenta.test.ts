import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import {
  anadidosCuarenta,
  bajadasCuarenta,
  CONFIG_ESCALERA_CUARENTA_POR_DEFECTO,
  escaleraACuarenta,
  mejorBajadaCuarenta,
  puntosCombinacionCuarenta,
  type AccionEscaleraCuarenta,
  type CombinacionCuarenta,
  type ConfigEscaleraCuarenta,
  type EstadoEscaleraCuarenta,
  type NuevaCombinacionCuarenta,
} from '../../src/juegos/escalera-cuarenta';
import type { CartaRemigio } from '../../src/juegos/remigio-combinaciones';
import { aplicar } from '../../src/motor/aplicar';
import { describirContrato } from '../contrato/verificar-contrato';

// ── Utilidades ───────────────────────────────────────────────────────────────

const PALOS: Record<string, string> = { p: 'picas', c: 'corazones', d: 'diamantes', t: 'treboles' };

/**
 * Cartas en notación corta: «13c» es el Rey de corazones (copia 0), «13c1» su copia 1 y «W» un
 * comodín («W1», otro).
 */
function c(texto: string): CartaRemigio[] {
  if (texto === '') return [];
  return texto.split(' ').map((t) => {
    if (t.startsWith('W')) return `comodin-1#${Number(t.slice(1) || 0)}` as CartaRemigio;
    const m = /^(\d+)([pcdt])(\d?)$/.exec(t)!;
    return `${PALOS[m[2]!]}-${Number(m[1])}#${Number(m[3] || 0)}` as CartaRemigio;
  });
}

function nueva(
  config: Partial<ConfigEscaleraCuarenta> = {},
  semilla = 'e',
): EstadoEscaleraCuarenta {
  const r = escaleraACuarenta.crear(
    { ...CONFIG_ESCALERA_CUARENTA_POR_DEFECTO, ...config },
    semilla,
  );
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

function hacer(e: EstadoEscaleraCuarenta, accion: AccionEscaleraCuarenta): EstadoEscaleraCuarenta {
  const r = aplicar(escaleraACuarenta, e, e.turno, accion);
  if (!r.ok) throw new Error(`${JSON.stringify(accion)} de ${e.turno}: ${r.error}`);
  return r.valor;
}

/** Estado de 2 jugadores en la fase dada del asiento 0, con las manos dadas. */
function mesa(
  manos: CartaRemigio[][],
  parcial: Partial<EstadoEscaleraCuarenta> = {},
): EstadoEscaleraCuarenta {
  return {
    ...nueva({ jugadores: manos.length as 2 | 3 | 4 }),
    azar: crearAzar('mesa'),
    manos,
    mazo: c('2p 3p 4p 5p 6p'),
    monton: c('9t'),
    fase: 'bajar',
    turno: 0,
    ...parcial,
  };
}

const legales = (e: EstadoEscaleraCuarenta) => escaleraACuarenta.accionesLegales(e, e.turno);
const tipos = (e: EstadoEscaleraCuarenta) => new Set(legales(e).map((a) => a.tipo));
const bajarCon = (e: EstadoEscaleraCuarenta, cartas: CartaRemigio[]) =>
  legales(e).find(
    (a): a is Extract<AccionEscaleraCuarenta, { tipo: 'bajar' }> =>
      a.tipo === 'bajar' &&
      [...cartasDe(a.combinacion)].sort().join() === [...cartas].sort().join(),
  );
const cartasDe = (n: NuevaCombinacionCuarenta) => (n.tipo === 'grupo' ? n.cartas : n.puestos);

const escalera = (
  id: number,
  duenio: number,
  palo: 'picas' | 'corazones' | 'diamantes' | 'treboles',
  desde: number,
  puestos: CartaRemigio[],
): CombinacionCuarenta => ({ tipo: 'escalera', id, duenio, palo, desde, puestos });

// ── Combinaciones ────────────────────────────────────────────────────────────

describe('combinaciones', () => {
  it('Dama, Rey y As de picas: escalera con el As arriba de 31 puntos', () => {
    const b = bajadasCuarenta(c('12p 13p 1p'));
    expect(b).toEqual([{ tipo: 'escalera', palo: 'picas', desde: 12, puestos: c('12p 13p 1p') }]);
    expect(puntosCombinacionCuarenta(b[0]!)).toBe(31);
  });

  it('As, 2 y 3 de corazones: escalera con el As abajo de 6 puntos', () => {
    const b = bajadasCuarenta(c('1c 2c 3c'));
    expect(b).toEqual([{ tipo: 'escalera', palo: 'corazones', desde: 1, puestos: c('1c 2c 3c') }]);
    expect(puntosCombinacionCuarenta(b[0]!)).toBe(6);
  });

  it('Rey, As y 2 de tréboles no son escalera: no da la vuelta', () => {
    expect(bajadasCuarenta(c('13t 1t 2t'))).toEqual([]);
  });

  it('un 7 y dos comodines no son combinación: un comodín como mucho', () => {
    expect(bajadasCuarenta(c('7p W W1'))).toEqual([]);
  });

  it('grupos de 3 y 4 de palos distintos, con el comodín en el sitio de uno', () => {
    const b = bajadasCuarenta(c('1p 1c 1d W'));
    const grupos = b.filter((x) => x.tipo === 'grupo').map((x) => cartasDe(x).length);
    // Tres naturales, los cuatro (con comodín), y las tres parejas con comodín.
    expect(grupos.sort()).toEqual([3, 3, 3, 3, 4]);
    // El trío de Ases vale 33.
    expect(puntosCombinacionCuarenta({ tipo: 'grupo', cartas: c('1p 1c 1d') })).toBe(33);
  });

  it('dos cartas del mismo palo no hacen grupo', () => {
    expect(bajadasCuarenta(c('5p 5p1 5c'))).toEqual([]);
  });

  it('el comodín va en un hueco o en una punta, y vale lo que su sitio', () => {
    const b = bajadasCuarenta(c('5c 7c W'));
    expect(b).toEqual([{ tipo: 'escalera', palo: 'corazones', desde: 5, puestos: c('5c W 7c') }]);
    expect(puntosCombinacionCuarenta(b[0]!)).toBe(18);
    const puntas = bajadasCuarenta(c('5c 6c W'));
    expect(puntas.map((x) => x.tipo === 'escalera' && x.desde)).toEqual([4, 5]);
  });

  it('la mejor bajada elige las combinaciones que más suman y deja las cartas pedidas', () => {
    const mano = c('5p 5c 5d 11p 11c 11d 2t');
    expect(mejorBajadaCuarenta(mano).puntos).toBe(45);
    // Con todo combinado, guardar una carta obliga a dejar una fuera.
    expect(mejorBajadaCuarenta(c('5p 5c 5d 11p 11c 11d'), 1).puntos).toBe(30);
    expect(mejorBajadaCuarenta(c('5p 5c 5d 11p 11c 11d'), 0).puntos).toBe(45);
  });
});

// ── Reparto ──────────────────────────────────────────────────────────────────

describe('reparto', () => {
  it('con 3: 13 cartas a cada uno, una al montón y 68 en el mazo; empieza el 0', () => {
    const e = nueva({ jugadores: 3 });
    expect(e.manos.map((m) => m.length)).toEqual([13, 13, 13]);
    expect(e.monton).toHaveLength(1);
    expect(e.mazo).toHaveLength(68);
    expect(e.turno).toBe(0);
    expect(e.fase).toBe('robar');
  });

  it('no admite 5 jugadores', () => {
    expect(escaleraACuarenta.crear({ jugadores: 5 as 4 }, 'x').ok).toBe(false);
  });
});

// ── Turno y tirar ────────────────────────────────────────────────────────────

describe('tirar', () => {
  const mano = c('5p 5c 11p 11c 2t 3d 8p 9c');

  it('con la Jota del montón puede tirar el trío de 5 y el de Jotas: 45', () => {
    let e = mesa([c('5p 5c 5d 11p 11c 2t 3d 8p'), c('4t 4d')], {
      fase: 'robar',
      monton: c('11d'),
    });
    expect(tipos(e).has('robarMonton')).toBe(true);
    e = hacer(e, { tipo: 'robarMonton' });
    expect(e.obligada).toEqual(c('11d')[0]);
    expect(tipos(e).has('descartar')).toBe(false);
    // Primero tiene que bajar la Jota que ha cogido.
    expect(bajarCon(e, c('5p 5c 5d'))).toBeUndefined();
    e = hacer(e, bajarCon(e, c('11p 11c 11d'))!);
    expect(e.provisionales).toEqual([0]);
    expect(tipos(e).has('descartar')).toBe(false);
    e = hacer(e, bajarCon(e, c('5p 5c 5d'))!);
    expect(e.tirado[0]).toBe(true);
    expect(e.provisionales).toEqual([]);
    expect(tipos(e).has('descartar')).toBe(true);
  });

  it('sin llegar a 40 ni con la carta del montón, solo roba del mazo', () => {
    const e = mesa([mano, c('4t 4d')], { fase: 'robar', monton: c('5d') });
    expect(legales(e)).toEqual([{ tipo: 'robarMazo' }]);
  });

  it('con 40 sin la carta del montón no la puede coger: hay que tirar con ella', () => {
    const e = mesa([c('5p 5c 5d 11p 11c 11d 2t 8c'), c('4t 4d')], {
      fase: 'robar',
      monton: c('9d'),
    });
    expect(legales(e)).toEqual([{ tipo: 'robarMazo' }]);
  });

  it('tras tirar, coge el montón si puede poner la carta en la mesa, y la tiene que poner', () => {
    const base = { fase: 'robar' as const, tirado: [true, false] };
    const mesaDe = [escalera(0, 1, 'diamantes', 6, c('6d 7d 8d'))];
    const no = mesa([mano, c('4t 4d')], { ...base, monton: c('6t'), combinaciones: mesaDe });
    expect(tipos(no)).toEqual(new Set(['robarMazo']));
    let e = mesa([mano, c('4t 4d')], { ...base, monton: c('9d'), combinaciones: mesaDe });
    expect(tipos(e)).toEqual(new Set(['robarMazo', 'robarMonton']));
    e = hacer(e, { tipo: 'robarMonton' });
    expect(tipos(e)).toEqual(new Set(['anadir']));
    e = hacer(e, legales(e)[0]!);
    expect(tipos(e).has('descartar')).toBe(true);
  });

  it('un trío de 4 no llega: no se descarta hasta llegar a 40 o retirarlo', () => {
    const antes = mesa([c('4p 4c 4d 8t 9d'), c('2p')]);
    let e = hacer(antes, bajarCon(antes, c('4p 4c 4d'))!);
    expect(e.tirado[0]).toBe(false);
    expect(tipos(e)).toEqual(new Set(['retirar']));
    e = hacer(e, { tipo: 'retirar' });
    expect(e.combinaciones).toEqual([]);
    expect([...e.manos[0]!].sort()).toEqual([...antes.manos[0]!].sort());
    expect(tipos(e).has('descartar')).toBe(true);
  });

  it('sin tirar no se añade ni se cambia', () => {
    const e = mesa([c('9d 4c 2t'), c('2p')], {
      combinaciones: [
        escalera(0, 1, 'diamantes', 6, c('6d 7d 8d')),
        escalera(1, 1, 'corazones', 3, c('3c W 5c')),
      ],
    });
    expect(tipos(e).has('anadir')).toBe(false);
    expect(tipos(e).has('cambiar')).toBe(false);
  });

  it('siempre queda una carta para descartar', () => {
    const e = mesa([c('7p 7c 7d'), c('2p')], { tirado: [true, false] });
    expect(tipos(e).has('bajar')).toBe(false);
  });
});

describe('la carta del montón', () => {
  it('puesta en la mesa tras tirar, ya no obliga aunque vuelva a la mano', () => {
    let e = mesa([c('W 11d'), c('2p')], {
      tirado: [true, false],
      obligada: c('W')[0]!,
      combinaciones: [escalera(0, 1, 'diamantes', 8, c('8d 9d 10d'))],
    });
    e = hacer(e, { tipo: 'anadir', combinacion: 0, carta: c('W')[0]!, puesto: 11 });
    e = hacer(
      e,
      legales(e).find((a) => a.tipo === 'cambiar')!,
    );
    expect(e.manos[0]).toEqual(c('W'));
    expect(tipos(e)).toEqual(new Set(['descartar']));
  });
});

// ── Añadir y cambiar ─────────────────────────────────────────────────────────

describe('añadir y cambiar', () => {
  it('añade el 9 de diamantes a la escalera de un rival', () => {
    const e = mesa([c('9d 2t'), c('2p')], {
      tirado: [true, false],
      combinaciones: [escalera(0, 1, 'diamantes', 6, c('6d 7d 8d'))],
    });
    const anadir = legales(e).find((a) => a.tipo === 'anadir')!;
    expect(anadir).toEqual({ tipo: 'anadir', combinacion: 0, carta: c('9d')[0], puesto: 9 });
    const tras = hacer(e, anadir);
    expect(tras.combinaciones[0]).toMatchObject({ puestos: c('6d 7d 8d 9d') });
  });

  it('el As va arriba de la Dama y el Rey, o abajo del 2 y el 3', () => {
    const mesa1 = [
      escalera(0, 1, 'picas', 11, c('11p 12p 13p')),
      escalera(1, 1, 'picas', 2, c('2p 3p 4p')),
    ];
    expect(anadidosCuarenta(c('1p'), mesa1)).toEqual([
      { tipo: 'anadir', combinacion: 0, carta: c('1p')[0], puesto: 14 },
      { tipo: 'anadir', combinacion: 1, carta: c('1p')[0], puesto: 1 },
    ]);
  });

  it('cambia el comodín de 4, comodín, 6 de corazones por el 5 y se lo lleva', () => {
    const e = mesa([c('5c 2t'), c('2p')], {
      tirado: [true, false],
      combinaciones: [escalera(0, 1, 'corazones', 4, c('4c W 6c'))],
    });
    const cambio = legales(e).find((a) => a.tipo === 'cambiar')!;
    const tras = hacer(e, cambio);
    expect(tras.combinaciones[0]).toMatchObject({ puestos: c('4c 5c 6c') });
    expect([...tras.manos[0]!].sort()).toEqual(c('2t W').sort());
  });

  it('no se añade un comodín a una combinación que ya tiene uno', () => {
    expect(anadidosCuarenta(c('W1'), [escalera(0, 1, 'corazones', 4, c('4c W 6c'))])).toEqual([]);
  });
});

// ── Cierre y puntos ──────────────────────────────────────────────────────────

describe('cierre y puntos', () => {
  it('quien cierra suma −10 y el otro sus cartas', () => {
    const e = mesa([c('8t'), c('1p 13c 4t')], { tirado: [true, false] });
    const tras = hacer(e, { tipo: 'descartar', carta: c('8t')[0]! });
    const r = tras.resultadosManos[0]!;
    expect(r.cerro).toBe(0);
    expect(r.puntosMano).toEqual([-10, 25]);
    expect(tras.puntos).toEqual([-10, 25]);
    expect(tras.numeroMano).toBe(1);
    expect(tras.manos.map((m) => m.length)).toEqual([13, 13]);
  });

  it('el comodín en la mano vale 25', () => {
    const e = mesa([c('8t'), c('W')], { tirado: [true, false] });
    expect(hacer(e, { tipo: 'descartar', carta: c('8t')[0]! }).puntos).toEqual([-10, 25]);
  });

  it('quien pasa de 101 queda eliminado y, con 2, gana el otro', () => {
    const e = mesa([c('8t'), c('5p 7c')], { tirado: [true, false], puntos: [30, 95] });
    const tras = hacer(e, { tipo: 'descartar', carta: c('8t')[0]! });
    expect(tras.puntos).toEqual([20, 107]);
    expect(tras.eliminados).toEqual([false, true]);
    expect(escaleraACuarenta.resultado(tras)).toMatchObject({ ganadores: [0] });
    expect(escaleraACuarenta.accionesLegales(tras, 0)).toEqual([]);
  });

  it('con 3, el eliminado no recibe cartas y la partida sigue', () => {
    const e = mesa([c('8t'), c('5p 7c'), c('2d')], {
      tirado: [true, false, false],
      puntos: [0, 95, 0],
    });
    const tras = hacer(e, { tipo: 'descartar', carta: c('8t')[0]! });
    expect(tras.eliminados).toEqual([false, true, false]);
    expect(tras.manos.map((m) => m.length)).toEqual([13, 0, 13]);
    expect(escaleraACuarenta.resultado(tras)).toBeNull();
  });

  it('sin mazo se rehace con el montón; a la tercera, la mano se anula', () => {
    const e = mesa([c('8t 9t'), c('2p')], {
      fase: 'robar',
      mazo: [],
      monton: c('3d 4d 5d'),
    });
    const rehecho = hacer(e, { tipo: 'robarMazo' });
    expect(rehecho.rehechos).toBe(1);
    expect(rehecho.monton).toEqual(c('5d'));
    expect(rehecho.manos[0]).toHaveLength(3);
    const anulada = hacer({ ...e, rehechos: 2 }, { tipo: 'robarMazo' });
    expect(anulada.resultadosManos[0]).toMatchObject({ cerro: null, puntosMano: [0, 0] });
  });
});

// ── Vista ────────────────────────────────────────────────────────────────────

describe('vista', () => {
  it('ve su mano, el montón y la mesa, y solo cuántas cartas tienen los demás', () => {
    const e = nueva({ jugadores: 3 });
    const v = escaleraACuarenta.vistaDe(e, 1);
    expect(v.miMano).toEqual(e.manos[1]);
    expect(v.cartasEnMano).toEqual([13, 13, 13]);
    expect(v.mazo).toBe(68);
    expect(v.monton).toEqual(e.monton);
    expect(JSON.stringify(v)).not.toContain(e.manos[0]![0]!);
  });
});

describirContrato(escaleraACuarenta, {
  configs: [CONFIG_ESCALERA_CUARENTA_POR_DEFECTO, { jugadores: 3 }, { jugadores: 4 }],
  // Las cartas que quedaron en las manos al cerrar se enseñan en el resultado, y la que se cogió
  // del montón (que todos vieron) sigue en el aviso de lo último que se hizo y en `obligada`.
  cartasOcultas: (e, asiento) => {
    const vistas = new Set<string>(e.resultadosManos.flatMap((r) => r.manos.flat()));
    if (e.ultimaAccion?.carta) vistas.add(e.ultimaAccion.carta);
    if (e.obligada) vistas.add(e.obligada);
    return [...e.mazo, ...e.manos.flatMap((m, a) => (a === asiento ? [] : m))].filter(
      (x) => !vistas.has(x),
    );
  },
  pasosMaximos: 250,
});
