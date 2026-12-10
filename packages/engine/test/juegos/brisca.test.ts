import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { crearBaraja, type IdCarta } from '../../src/baraja/cartas';
import {
  brisca,
  cartaGanadora,
  CONFIG_BRISCA_POR_DEFECTO,
  fuerza,
  puntosDe,
  senasDe,
  type AccionBrisca,
  type ConfigBrisca,
  type EstadoBrisca,
} from '../../src/juegos/brisca';
import { aplicar } from '../../src/motor/aplicar';
import { describirContrato } from '../contrato/verificar-contrato';

// ── Utilidades ───────────────────────────────────────────────────────────────

function nueva(config: Partial<ConfigBrisca> = {}, semilla = 'b'): EstadoBrisca {
  const r = brisca.crear({ ...CONFIG_BRISCA_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/** Estado de 2 jugadores armado a mano; triunfo en oros salvo que se indique otra muestra. */
type Parcial = Omit<Partial<EstadoBrisca>, 'config'> & { config?: Partial<ConfigBrisca> };

function mesa(parcial: Parcial = {}): EstadoBrisca {
  const config = { ...CONFIG_BRISCA_POR_DEFECTO, ...parcial.config };
  const muestra = parcial.muestra === undefined ? 'oros-4' : parcial.muestra;
  const n = config.jugadores;
  return {
    azar: crearAzar('mesa'),
    repartidor: n - 1,
    mazo: ['bastos-5', 'bastos-6'],
    triunfo: muestra === null ? 'oros' : (muestra.split('-')[0] as 'oros'),
    manos: Array.from({ length: n }, () => []),
    mesa: [],
    turno: 0,
    puntos: new Array<number>(n).fill(0),
    bazas: new Array<number>(n).fill(0),
    ultimaBaza: null,
    resultadosManos: [],
    ...parcial,
    muestra,
    config,
  };
}

function jugar(e: EstadoBrisca, asiento: number, accion: AccionBrisca): EstadoBrisca {
  const r = aplicar(brisca, e, asiento, accion);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

const carta = (c: IdCarta): AccionBrisca => ({ tipo: 'jugar', carta: c });
const cartasLegales = (e: EstadoBrisca, a: number) =>
  brisca
    .accionesLegales(e, a)
    .flatMap((x) => (x.tipo === 'jugar' ? [x.carta] : []))
    .sort();
const puedeCambiar = (e: EstadoBrisca, a: number) =>
  brisca.accionesLegales(e, a).some((x) => x.tipo === 'cambiarMuestra');

/** Juega la mano entera eligiendo siempre la primera acción de jugar carta. */
function jugarMano(e: EstadoBrisca): EstadoBrisca {
  const manosAntes = e.resultadosManos.length;
  while (brisca.resultado(e) === null && e.resultadosManos.length === manosAntes) {
    const accion = brisca.accionesLegales(e, e.turno).find((a) => a.tipo === 'jugar')!;
    e = jugar(e, e.turno, accion);
  }
  return e;
}

// ── Valores ──────────────────────────────────────────────────────────────────

describe('orden y valor de las cartas', () => {
  it('la baraja suma 120 puntos', () => {
    expect(crearBaraja('espanola40').reduce((s, c) => s + puntosDe(c), 0)).toBe(120);
  });

  it('orden: as, tres, rey, caballo, sota, 7, 6, 5, 4, 2', () => {
    const orden: IdCarta[] = [1, 3, 12, 11, 10, 7, 6, 5, 4, 2].map((v) => `copas-${v}` as IdCarta);
    const porFuerza = [...orden].sort((a, b) => fuerza(b) - fuerza(a));
    expect(porFuerza).toEqual(orden);
  });

  it('el tres le gana al rey', () => {
    const g = cartaGanadora(
      [
        { asiento: 0, carta: 'copas-12' },
        { asiento: 1, carta: 'copas-3' },
      ],
      'oros',
    );
    expect(g.carta).toBe('copas-3');
  });
});

// ── Preparación y bazas ──────────────────────────────────────────────────────

describe('preparación', () => {
  it('2 jugadores: 3 cartas cada uno, muestra que marca el triunfo y 33 en el mazo', () => {
    const e = nueva();
    expect(e.manos.map((m) => m.length)).toEqual([3, 3]);
    expect(e.muestra).not.toBeNull();
    expect(e.triunfo).toBe(e.muestra!.split('-')[0]);
    expect(e.mazo).toHaveLength(33);
    expect(new Set([...e.manos.flat(), ...e.mazo, e.muestra]).size).toBe(40);
  });

  it('3 jugadores: sin el 2 de oros, 3 cartas cada uno y 29 en el mazo además de la muestra', () => {
    const e = nueva({ jugadores: 3 });
    expect(e.manos.map((m) => m.length)).toEqual([3, 3, 3]);
    expect(e.mazo).toHaveLength(29);
    const todas = [...e.manos.flat(), ...e.mazo, e.muestra!];
    expect(new Set(todas).size).toBe(39);
    expect(todas).not.toContain('oros-2');
  });

  it('3 jugadores: la mano completa reparte los 120 puntos en 13 bazas y gana el que más suma', () => {
    const fin = jugarMano(nueva({ jugadores: 3 }, 'tres'));
    const [r] = fin.resultadosManos;
    expect(r!.puntos).toHaveLength(3);
    expect(r!.puntos.reduce((s, p) => s + p, 0)).toBe(120);
    expect(fin.bazas.reduce((s, b) => s + b, 0)).toBe(13);
    const max = Math.max(...r!.puntos);
    const unico = r!.puntos.filter((p) => p === max).length === 1;
    expect(r!.ganador).toBe(unico ? r!.puntos.indexOf(max) : null);
  });

  it('sale el jugador que no reparte', () => {
    const e = nueva();
    expect(e.turno).not.toBe(e.repartidor);
    expect(e.turno).toBe((e.repartidor + 1) % 2);
  });

  it('rechaza configuraciones inválidas', () => {
    expect(brisca.crear({ ...CONFIG_BRISCA_POR_DEFECTO, jugadores: 5 as 2 }, 'x')).toMatchObject({
      ok: false,
      error: expect.stringMatching(/jugadores/),
    });
    expect(brisca.crear({ ...CONFIG_BRISCA_POR_DEFECTO, manos: 2 }, 'x').ok).toBe(false);
    expect(brisca.crear({ ...CONFIG_BRISCA_POR_DEFECTO, cambioMuestra: 'x' as 'no' }, 'x').ok).toBe(
      false,
    );
  });
});

describe('jugar una baza', () => {
  it('en la variante base cualquier carta de la mano es legal', () => {
    const e = mesa({
      manos: [['copas-1', 'espadas-2', 'oros-7'], ['bastos-1']],
      mesa: [{ asiento: 1, carta: 'copas-3' }],
      turno: 0,
    });
    expect(cartasLegales(e, 0)).toEqual(['copas-1', 'espadas-2', 'oros-7']);
    expect(cartasLegales(e, 1)).toEqual([]);
  });

  it('gana el triunfo: as de copas contra 2 de oros con triunfo en oros', () => {
    const e = mesa({ manos: [['copas-1'], ['oros-2']], mazo: [], muestra: null });
    const fin = jugar(jugar(e, 0, carta('copas-1')), 1, carta('oros-2'));
    expect(fin.ultimaBaza?.ganador).toBe(1);
  });

  it('gana el palo de salida: 4 de espadas contra as de bastos', () => {
    const e = mesa({ manos: [['espadas-4'], ['bastos-1']], mazo: [], muestra: null });
    const fin = jugar(jugar(e, 0, carta('espadas-4')), 1, carta('bastos-1'));
    expect(fin.ultimaBaza?.ganador).toBe(0);
  });
});

describe('robo y siguiente salida', () => {
  it('tras la baza cada uno vuelve a 3 cartas, el ganador roba primero y sale', () => {
    const e = mesa({
      manos: [
        ['copas-2', 'copas-4', 'copas-5'],
        ['copas-1', 'copas-6', 'copas-7'],
      ],
      mazo: ['bastos-2', 'bastos-3', 'bastos-4'],
    });
    const d = jugar(jugar(e, 0, carta('copas-2')), 1, carta('copas-1'));
    expect(d.manos.map((m) => m.length)).toEqual([3, 3]);
    expect(d.manos[1]).toContain('bastos-4'); // la de arriba del mazo, para el ganador
    expect(d.manos[0]).toContain('bastos-3');
    expect(d.turno).toBe(1);
    expect(d.puntos).toEqual([0, 11]);
  });

  it('con una carta oculta y la muestra, el ganador roba la oculta y el otro la muestra', () => {
    const e = mesa({
      manos: [
        ['copas-2', 'copas-4', 'copas-5'],
        ['copas-1', 'copas-6', 'copas-7'],
      ],
      mazo: ['bastos-2'],
      muestra: 'oros-4',
    });
    const d = jugar(jugar(e, 0, carta('copas-2')), 1, carta('copas-1'));
    expect(d.manos[1]).toContain('bastos-2');
    expect(d.manos[0]).toContain('oros-4');
    expect(d.muestra).toBeNull();
    expect(d.mazo).toEqual([]);
  });

  it('con el mazo agotado se juega sin robar', () => {
    const e = mesa({
      manos: [
        ['copas-2', 'copas-4'],
        ['copas-1', 'copas-6'],
      ],
      mazo: [],
      muestra: null,
    });
    const d = jugar(jugar(e, 0, carta('copas-2')), 1, carta('copas-1'));
    expect(d.manos.map((m) => m.length)).toEqual([1, 1]);
  });
});

// ── Cambio de muestra ────────────────────────────────────────────────────────

describe('cambio de la muestra', () => {
  it('con el 7 de triunfo se cambia por una muestra alta', () => {
    const e = mesa({ muestra: 'oros-1', manos: [['oros-7', 'copas-2'], ['copas-3']] });
    expect(puedeCambiar(e, 0)).toBe(true);
    const d = jugar(e, 0, { tipo: 'cambiarMuestra' });
    expect(d.muestra).toBe('oros-7');
    expect(d.manos[0]).toEqual(['copas-2', 'oros-1']);
    expect(d.turno).toBe(0); // sigue siendo su turno: todavía tiene que jugar
  });

  it('con una muestra baja solo cambia el 2 de triunfo', () => {
    const conSiete = mesa({ muestra: 'oros-5', manos: [['oros-7'], ['copas-3']] });
    expect(puedeCambiar(conSiete, 0)).toBe(false);
    const conDos = mesa({ muestra: 'oros-5', manos: [['oros-2'], ['copas-3']] });
    expect(puedeCambiar(conDos, 0)).toBe(true);
    expect(jugar(conDos, 0, { tipo: 'cambiarMuestra' }).muestra).toBe('oros-2');
    // Si la muestra es el propio 7, también se cambia con el 2.
    expect(puedeCambiar(mesa({ muestra: 'oros-7', manos: [['oros-2'], []] }), 0)).toBe(true);
  });

  it('no se cambia si en el mazo solo queda la muestra', () => {
    const e = mesa({ muestra: 'oros-1', mazo: [], manos: [['oros-7'], ['copas-3']] });
    expect(puedeCambiar(e, 0)).toBe(false);
  });

  it('solo en su turno', () => {
    const e = mesa({ muestra: 'oros-1', turno: 1, manos: [['oros-7'], ['copas-3']] });
    expect(puedeCambiar(e, 0)).toBe(false);
  });

  it('variante sin cambio y variante tras ganar una baza', () => {
    const base = { muestra: 'oros-1' as IdCarta, manos: [['oros-7'], ['copas-3']] as IdCarta[][] };
    expect(puedeCambiar(mesa({ ...base, config: { cambioMuestra: 'no' } }), 0)).toBe(false);
    const tras = { ...base, config: { cambioMuestra: 'trasGanarBaza' as const } };
    expect(puedeCambiar(mesa(tras), 0)).toBe(false);
    expect(puedeCambiar(mesa({ ...tras, bazas: [1, 0] }), 0)).toBe(true);
  });
});

// ── Fin de mano y partida ────────────────────────────────────────────────────

describe('fin de la mano', () => {
  function ultimaBaza(puntos: [number, number], c0: IdCarta, c1: IdCarta): EstadoBrisca {
    return mesa({ manos: [[c0], [c1]], mazo: [], muestra: null, puntos });
  }

  it('gana quien suma más de 60', () => {
    // 61 + as (11) = 72 para el asiento 0.
    const fin = jugar(
      jugar(ultimaBaza([61, 48], 'copas-1', 'copas-2'), 0, carta('copas-1')),
      1,
      carta('copas-2'),
    );
    expect(fin.resultadosManos).toEqual([{ puntos: [72, 48], ganador: 0 }]);
    expect(brisca.resultado(fin)).toEqual({ ganadores: [0], empate: false, puntos: [72, 48] });
    expect(brisca.accionesLegales(fin, 0)).toEqual([]);
  });

  it('60 a 60 es empate', () => {
    const fin = jugar(
      jugar(ultimaBaza([60, 60], 'copas-2', 'copas-4'), 0, carta('copas-2')),
      1,
      carta('copas-4'),
    );
    expect(fin.resultadosManos).toEqual([{ puntos: [60, 60], ganador: null }]);
    expect(brisca.resultado(fin)).toEqual({ ganadores: [], empate: true, puntos: [60, 60] });
  });

  it('una mano completa reparte los 120 puntos', () => {
    const fin = jugarMano(nueva({}, 'completa'));
    const [r] = fin.resultadosManos;
    expect(r!.puntos[0]! + r!.puntos[1]!).toBe(120);
    expect(brisca.resultado(fin)).not.toBeNull();
  });
});

describe('partida a varias manos', () => {
  it('al mejor de 3 termina cuando alguien gana su segunda mano', () => {
    const e = mesa({
      config: { manos: 3 },
      manos: [['copas-1'], ['copas-2']],
      mazo: [],
      muestra: null,
      puntos: [55, 54],
      resultadosManos: [{ puntos: [70, 50], ganador: 0 }],
    });
    const fin = jugar(jugar(e, 0, carta('copas-1')), 1, carta('copas-2'));
    expect(brisca.resultado(fin)).toEqual({ ganadores: [0], empate: false, puntos: [2, 0] });
  });

  it('si la partida sigue, se reparte otra mano y cambia el repartidor', () => {
    const e = nueva({ manos: 3 }, 'varias');
    const tras = jugarMano(e);
    expect(tras.resultadosManos).toHaveLength(1);
    expect(brisca.resultado(tras)).toBeNull();
    expect(tras.repartidor).toBe((e.repartidor + 1) % 2);
    expect(tras.manos.map((m) => m.length)).toEqual([3, 3]);
    expect(tras.mazo).toHaveLength(33);
  });

  it('si se juegan las N manos sin mayoría, gana quien ganó más, o es empate', () => {
    const e = mesa({
      config: { manos: 3 },
      manos: [['copas-2'], ['copas-4']],
      mazo: [],
      muestra: null,
      puntos: [60, 60],
      resultadosManos: [
        { puntos: [70, 50], ganador: 0 },
        { puntos: [50, 70], ganador: 1 },
      ],
    });
    const fin = jugar(jugar(e, 0, carta('copas-2')), 1, carta('copas-4'));
    expect(brisca.resultado(fin)).toMatchObject({ ganadores: [], empate: true });
  });
});

// ── Cuatro jugadores ─────────────────────────────────────────────────────────

describe('cuatro jugadores en parejas', () => {
  it('3 cartas cada uno y 27 en el mazo además de la muestra', () => {
    const e = nueva({ jugadores: 4 });
    expect(e.manos.map((m) => m.length)).toEqual([3, 3, 3, 3]);
    expect(e.mazo).toHaveLength(27);
    expect(e.muestra).not.toBeNull();
  });

  it('el turno avanza por orden de asiento y los puntos se suman por pareja', () => {
    const e = mesa({
      config: { jugadores: 4 },
      manos: [['copas-1'], ['copas-2'], ['copas-3'], ['copas-4']],
      mazo: [],
      muestra: null,
      puntos: [30, 20, 25, 20],
    });
    let d = e;
    for (const [a, c] of [
      [0, 'copas-1'],
      [1, 'copas-2'],
      [2, 'copas-3'],
      [3, 'copas-4'],
    ] as const) {
      expect(d.turno).toBe(a);
      d = jugar(d, a, carta(c));
    }
    // Gana el as (asiento 0): 11 + 10 = 21 para la pareja 0-2 → 30+25+21 = 76 contra 40.
    expect(d.resultadosManos).toEqual([{ puntos: [76, 40], ganador: 0 }]);
    expect(brisca.resultado(d)).toEqual({
      ganadores: [0, 2],
      empate: false,
      puntos: [76, 40, 76, 40],
    });
  });

  it('la vista no muestra la mano del compañero', () => {
    const e = nueva({ jugadores: 4 });
    const v = brisca.vistaDe(e, 0);
    expect(v.miMano).toEqual(e.manos[0]);
    expect(JSON.stringify(v)).not.toContain(`"${e.manos[2]![0]}"`);
    expect(v.cartasEnMano).toEqual([3, 3, 3, 3]);
  });
});

// ── Arrastre ─────────────────────────────────────────────────────────────────

describe('arrastre al final', () => {
  const conArrastre = (parcial: Parcial) =>
    mesa({
      mazo: [],
      muestra: null,
      turno: 1,
      ...parcial,
      config: { arrastreFinal: true, ...parcial.config },
    });

  it('desactivado por defecto', () => {
    expect(CONFIG_BRISCA_POR_DEFECTO.arrastreFinal).toBe(false);
  });

  it('obliga a seguir el palo y a ganar si puede', () => {
    const e = conArrastre({
      manos: [[], ['copas-2', 'copas-3', 'oros-1']],
      mesa: [{ asiento: 0, carta: 'copas-12' }],
    });
    expect(cartasLegales(e, 1)).toEqual(['copas-3']);
  });

  it('si no puede ganar con el palo, juega cualquiera del palo', () => {
    const e = conArrastre({
      manos: [[], ['copas-2', 'copas-4', 'oros-1']],
      mesa: [{ asiento: 0, carta: 'copas-1' }],
    });
    expect(cartasLegales(e, 1)).toEqual(['copas-2', 'copas-4']);
  });

  it('sin el palo, obliga a fallar con triunfo y a superar si puede', () => {
    const e = conArrastre({
      config: { arrastreFinal: true, jugadores: 4 },
      manos: [[], [], ['oros-2', 'oros-3', 'bastos-1'], []],
      mesa: [
        { asiento: 0, carta: 'copas-1' },
        { asiento: 1, carta: 'oros-12' },
      ],
      turno: 2,
      puntos: [0, 0, 0, 0],
      bazas: [0, 0, 0, 0],
    });
    expect(cartasLegales(e, 2)).toEqual(['oros-3']);
  });

  it('sin el palo ni triunfo, cualquier carta', () => {
    const e = conArrastre({
      manos: [[], ['bastos-2', 'espadas-1']],
      mesa: [{ asiento: 0, carta: 'copas-1' }],
    });
    expect(cartasLegales(e, 1)).toEqual(['bastos-2', 'espadas-1']);
  });

  it('no aplica mientras quede mazo', () => {
    const e = mesa({
      config: { arrastreFinal: true },
      manos: [[], ['copas-2', 'oros-1']],
      mesa: [{ asiento: 0, carta: 'copas-12' }],
      turno: 1,
    });
    expect(cartasLegales(e, 1)).toEqual(['copas-2', 'oros-1']);
  });
});

// ── Señas ────────────────────────────────────────────────────────────────────

describe('señas entre compañeros', () => {
  const conSenas = (parcial: Parcial = {}) =>
    mesa({ ...parcial, config: { jugadores: 4, senas: true, ...parcial.config } });

  it('la vista incluye los triunfos con puntos del compañero, del más fuerte al más débil', () => {
    const e = conSenas({
      manos: [['copas-2'], ['copas-4'], ['oros-4', 'oros-10', 'oros-1', 'bastos-1'], ['copas-5']],
    });
    expect(brisca.vistaDe(e, 0).senas).toEqual({
      cartas: ['oros-1', 'oros-10'],
      sinTriunfo: false,
    });
  });

  it('con triunfos sin puntos no hay cartas que señalar, pero tampoco dice que no tenga', () => {
    const e = conSenas({ manos: [['copas-2'], [], ['oros-4', 'copas-1'], []] });
    expect(brisca.vistaDe(e, 0).senas).toEqual({ cartas: [], sinTriunfo: false });
  });

  it('dice que el compañero no tiene triunfo', () => {
    const e = conSenas({ manos: [['oros-1'], [], ['copas-1', 'bastos-3'], []] });
    expect(brisca.vistaDe(e, 0).senas).toEqual({ cartas: [], sinTriunfo: true });
    expect(brisca.vistaDe(e, 2).senas).toEqual({ cartas: ['oros-1'], sinTriunfo: false });
  });

  it('los espectadores no ven señas, y sin la opción nadie las ve', () => {
    const manos: IdCarta[][] = [['oros-1'], ['oros-3'], ['oros-12'], ['oros-11']];
    expect(brisca.vistaDe(conSenas({ manos }), null).senas).toBeNull();
    expect(brisca.vistaDe(mesa({ config: { jugadores: 4 }, manos }), 0).senas).toBeNull();
  });

  it('cada uno ve solo las de su compañero, no las de los rivales', () => {
    const e = nueva({ jugadores: 4, senas: true }, 'senas');
    for (const a of [0, 1, 2, 3]) {
      expect(brisca.vistaDe(e, a).senas).toEqual(senasDe(e.manos[(a + 2) % 4]!, e.triunfo));
    }
  });

  it('las señas se ponen al día cuando el compañero roba', () => {
    // Gana el asiento 2 con el As de copas y roba primero: la última del mazo, el Tres de oros.
    let e = conSenas({
      manos: [
        ['copas-4', 'bastos-4'],
        ['copas-5', 'bastos-5'],
        ['copas-1', 'bastos-6'],
        ['copas-6', 'bastos-7'],
      ],
      mazo: ['espadas-4', 'espadas-5', 'espadas-6', 'oros-3'],
    });
    expect(brisca.vistaDe(e, 0).senas!.cartas).toEqual([]);
    for (const [a, c] of [
      [0, 'copas-4'],
      [1, 'copas-5'],
      [2, 'copas-1'],
      [3, 'copas-6'],
    ] as const) {
      e = jugar(e, a, carta(c));
    }
    expect(e.manos[2]).toContain('oros-3');
    expect(brisca.vistaDe(e, 0).senas!.cartas).toEqual(['oros-3']);
  });

  it('con 2 jugadores la opción no se guarda; las partidas antiguas siguen sin ella', () => {
    expect(nueva({ senas: true }).config.senas).toBeUndefined();
    expect(nueva({ jugadores: 4 }).config).toEqual({ ...CONFIG_BRISCA_POR_DEFECTO, jugadores: 4 });
    expect(nueva({ jugadores: 4, senas: true }).config.senas).toBe(true);
  });
});

// ── Vista y contrato ─────────────────────────────────────────────────────────

describe('vista', () => {
  it('muestra la mano propia y solo cuántas tiene el rival', () => {
    const e = nueva();
    const v = brisca.vistaDe(e, 0);
    expect(v.miMano).toEqual(e.manos[0]);
    expect(v.cartasEnMano).toEqual([3, 3]);
    expect(v.mazo).toBe(33);
    expect(v.muestra).toBe(e.muestra);
    expect(brisca.vistaDe(e, null).miMano).toBeNull();
  });
});

describirContrato(brisca, {
  configs: [
    CONFIG_BRISCA_POR_DEFECTO,
    { jugadores: 4, cambioMuestra: 'trasGanarBaza', arrastreFinal: true, manos: 1 },
    { jugadores: 2, cambioMuestra: 'libre', arrastreFinal: true, manos: 3 },
    { jugadores: 3, cambioMuestra: 'libre', arrastreFinal: true, manos: 3 },
    { jugadores: 4, cambioMuestra: 'libre', arrastreFinal: false, manos: 3, senas: true },
    { jugadores: 2, cambioMuestra: 'libre', arrastreFinal: true, manos: 3, alReves: true },
    { jugadores: 4, cambioMuestra: 'libre', arrastreFinal: false, manos: 1, alReves: true },
    { jugadores: 3, cambioMuestra: 'libre', arrastreFinal: true, manos: 3, ciegas: true },
    {
      jugadores: 4,
      cambioMuestra: 'no',
      arrastreFinal: false,
      manos: 1,
      ciegas: true,
      alReves: true,
    },
  ],
  // Con señas, las cartas señaladas del compañero se ven; el resto de su mano, no.
  // A ciegas, ni la propia.
  cartasOcultas: (e, asiento) => [
    ...e.mazo,
    ...e.manos.flatMap((m, a) =>
      a === asiento && e.config.ciegas !== true
        ? []
        : e.config.senas && asiento !== null && a === (asiento + 2) % 4
          ? m.filter((c) => !senasDe(m, e.triunfo).cartas.includes(c))
          : m,
    ),
  ],
  pasosMaximos: 120,
  ejecuciones: 40,
});

// ── Al revés y a ciegas ──────────────────────────────────────────────────────

describe('Brisca al revés', () => {
  const ultimaBaza = (puntos: number[], manos: IdCarta[][]) =>
    mesa({
      manos,
      mazo: [],
      muestra: null,
      puntos,
      bazas: puntos.map(() => 0),
      config: { jugadores: manos.length as 2 | 3, alReves: true },
    });

  it('gana la mano quien menos tantos se lleva', () => {
    // 34 + 11 (el As) = 45 para el 0; el 1 se queda con 75.
    const fin = jugar(
      jugar(ultimaBaza([34, 75], [['copas-1'], ['copas-2']]), 0, carta('copas-1')),
      1,
      carta('copas-2'),
    );
    expect(fin.resultadosManos).toEqual([{ puntos: [45, 75], ganador: 0 }]);
    expect(brisca.resultado(fin)).toEqual({ ganadores: [0], empate: false, puntos: [45, 75] });
  });

  it('con el mínimo empatado no hay ganador', () => {
    let e = ultimaBaza([30, 30, 60], [['copas-2'], ['copas-4'], ['copas-5']]);
    e = jugar(jugar(jugar(e, 0, carta('copas-2')), 1, carta('copas-4')), 2, carta('copas-5'));
    expect(fin3(e)).toEqual({ puntos: [30, 30, 60], ganador: null });
  });

  it('lo demás es igual: la muestra se puede cambiar y se guarda la opción', () => {
    const e = nueva({ alReves: true });
    expect(e.config).toEqual({ ...CONFIG_BRISCA_POR_DEFECTO, alReves: true });
    expect(nueva({ alReves: false }).config).toEqual(CONFIG_BRISCA_POR_DEFECTO);
    const conSiete = mesa({
      manos: [['oros-7'], []],
      muestra: 'oros-12',
      config: { alReves: true },
    });
    expect(puedeCambiar(conSiete, 0)).toBe(true);
  });
});

function fin3(e: EstadoBrisca) {
  return e.resultadosManos[0];
}

describe('Brisca a ciegas', () => {
  it('se juega por posición, sin cartas en las acciones ni en la vista propia', () => {
    const e = nueva({ ciegas: true });
    expect(brisca.accionesLegales(e, 0)).toEqual([
      { tipo: 'jugarCiega', posicion: 0 },
      { tipo: 'jugarCiega', posicion: 1 },
      { tipo: 'jugarCiega', posicion: 2 },
    ]);
    const vista = brisca.vistaDe(e, 0);
    expect(vista.miMano).toEqual([]);
    expect(vista.cartasEnMano).toEqual([3, 3]);
    expect(vista.muestra).toBe(e.muestra);
    const segunda = e.manos[0]![1]!;
    const tras = jugar(e, 0, { tipo: 'jugarCiega', posicion: 1 });
    expect(tras.mesa).toEqual([{ asiento: 0, carta: segunda }]);
    expect(tras.manos[0]).not.toContain(segunda);
    expect(brisca.vistaDe(tras, 1).mesa).toEqual([{ asiento: 0, carta: segunda }]);
  });

  it('no deja jugar una carta por su nombre', () => {
    const e = nueva({ ciegas: true });
    expect(aplicar(brisca, e, 0, carta(e.manos[0]![0]!)).ok).toBe(false);
  });

  it('quita el cambio de la muestra, el arrastre y las señas', () => {
    const e = nueva({
      jugadores: 4,
      ciegas: true,
      cambioMuestra: 'libre',
      arrastreFinal: true,
      senas: true,
    });
    expect(e.config).toEqual({
      jugadores: 4,
      cambioMuestra: 'no',
      arrastreFinal: false,
      manos: 1,
      ciegas: true,
    });
    expect(brisca.vistaDe(e, 0).senas).toBeNull();
  });

  it('una mano entera a ciegas reparte los 120 puntos', () => {
    let e = nueva({ ciegas: true, alReves: true }, 'ciega');
    while (brisca.resultado(e) === null) {
      e = jugar(e, e.turno, brisca.accionesLegales(e, e.turno)[0]!);
    }
    const [r] = e.resultadosManos;
    expect(r!.puntos[0]! + r!.puntos[1]!).toBe(120);
  });
});
