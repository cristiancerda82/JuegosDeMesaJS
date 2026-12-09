import { describe, expect, it } from 'vitest';
import type { IdCarta } from '../../src/baraja/cartas';
import {
  BARAJA_GILEY,
  CONFIG_GILEY_POR_DEFECTO,
  descartesPosiblesGiley,
  esGiley,
  giley,
  puntosGiley,
  type AccionGiley,
  type ConfigGiley,
  type EstadoGiley,
} from '../../src/juegos/giley';
import { aplicar } from '../../src/motor/aplicar';
import { describirContrato } from '../contrato/verificar-contrato';

/** Cartas en notación corta: «1o» es el As de oros; c, e y b, copas, espadas y bastos. */
function c(texto: string): IdCarta[] {
  const palos: Record<string, string> = { o: 'oros', c: 'copas', e: 'espadas', b: 'bastos' };
  return texto.split(' ').map((t) => `${palos[t.at(-1)!]}-${t.slice(0, -1)}` as IdCarta);
}

function nueva(config: Partial<ConfigGiley> = {}, semilla = 'giley'): EstadoGiley {
  const r = giley.crear({ ...CONFIG_GILEY_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

function hacer(e: EstadoGiley, accion: AccionGiley): EstadoGiley {
  const r = aplicar(giley, e, e.turno, accion);
  if (!r.ok) throw new Error(`${JSON.stringify(accion)} de ${e.turno}: ${r.error}`);
  return r.valor;
}

const legales = (e: EstadoGiley) => giley.accionesLegales(e, e.turno);
const pasar: AccionGiley = { tipo: 'pasar' };
const servido: AccionGiley = { tipo: 'cambiar', cartas: [] };

/** Pasan todos hasta el descarte. */
function hastaElDescarte(e: EstadoGiley): EstadoGiley {
  while (e.fase === 'envite1' || e.fase === 'envite2') e = hacer(e, pasar);
  return e;
}

describe('baraja y puntos', () => {
  it('28 cartas sin cuatros, cincos ni seises', () => {
    expect(BARAJA_GILEY).toHaveLength(28);
    expect(BARAJA_GILEY.filter((x) => /-(4|5|6)$/.test(x))).toEqual([]);
  });

  it('un giley de 41', () => {
    const m = c('1o 12o 3o 2o');
    expect(puntosGiley(m)).toBe(41);
    expect(esGiley(m)).toBe(true);
  });

  it('tres del mismo palo: 28', () => {
    const m = c('1c 10c 7c 12b');
    expect(puntosGiley(m)).toBe(28);
    expect(esGiley(m)).toBe(false);
  });

  it('cuatro palos distintos: 11', () => {
    expect(puntosGiley(c('7o 2c 12e 1b'))).toBe(11);
  });

  it('las demás jugadas de los libros', () => {
    expect(puntosGiley(c('12o 11o 10o 3o'))).toBe(40);
    expect(puntosGiley(c('1o 12o 3o 7o'))).toBe(38);
    expect(puntosGiley(c('12o 11o 3o 7o'))).toBe(37);
    expect(puntosGiley(c('1o 12o 3o 7b'))).toBe(31);
    expect(puntosGiley(c('12o 11o 3o 7b'))).toBe(30);
    expect(puntosGiley(c('12o 11o 7o 7b'))).toBe(27);
  });
});

describe('torneo y postura', () => {
  it('con 4: el 0 da y pone 2, cada uno tiene 2 cartas y habla el 1', () => {
    const e = nueva();
    expect(e.manos.map((m) => m.length)).toEqual([2, 2, 2, 2]);
    expect(e.dador).toBe(0);
    expect(e.fondo).toBe(2);
    expect(e.fichas).toEqual([98, 100, 100, 100]);
    expect(e.fase).toBe('envite1');
    expect(e.turno).toBe(1);
    expect(giley.vistaDe(e, 1).botes).toEqual([{ cantidad: 2, participantes: [0, 1, 2, 3] }]);
  });

  it('la postura sube en la mano 11', () => {
    let e = nueva({ jugadores: 2 });
    while (e.numeroMano < 11) {
      // Envida el que habla y el otro no quiere: manos rápidas sin eliminar a nadie.
      e = hacer(
        e,
        legales(e).find((a) => a.tipo === 'subir')!,
      );
      e = hacer(e, { tipo: 'retirarse' });
    }
    expect(e.postura).toBe(4);
    expect(e.fondo).toBe(4);
  });

  it('el turno de dar pasa al siguiente', () => {
    let e = nueva();
    e = hacer(e, { tipo: 'subir', hasta: 2 });
    for (let i = 0; i < 3; i++) e = hacer(e, { tipo: 'retirarse' });
    expect(e.numeroMano).toBe(2);
    expect(e.dador).toBe(1);
    expect(e.turno).toBe(2);
  });

  it('rechaza 1 o 6 jugadores', () => {
    for (const jugadores of [1, 6]) {
      expect(giley.crear({ jugadores } as never, 'x').ok).toBe(false);
    }
  });
});

describe('envites', () => {
  it('pasan todos: siguen todos y reciben 2 cartas más', () => {
    let e = nueva();
    for (let i = 0; i < 4; i++) e = hacer(e, pasar);
    expect(e.fase).toBe('envite2');
    expect(e.manos.map((m) => m.length)).toEqual([4, 4, 4, 4]);
    expect(e.turno).toBe(1);
  });

  it('nadie acepta: el que envida se lleva el bote sin enseñar', () => {
    let e = nueva();
    e = hacer(e, { tipo: 'subir', hasta: 4 }); // 1
    for (let i = 0; i < 3; i++) e = hacer(e, { tipo: 'retirarse' });
    const r = e.resultadosManos[0]!;
    expect(r.sinEnsenar).toBe(1);
    expect(r.ensenadas).toEqual([]);
    expect(r.fichasTras).toEqual([98, 102, 100, 100]);
    expect(e.numeroMano).toBe(2);
  });

  it('el primer envite es al menos la postura y el reenvite sube al menos lo mismo', () => {
    let e = nueva();
    const minimo = (x: EstadoGiley) =>
      Math.min(...legales(x).flatMap((a) => (a.tipo === 'subir' ? [a.hasta] : [])));
    expect(minimo(e)).toBe(2);
    e = hacer(e, { tipo: 'subir', hasta: 4 });
    expect(minimo(e)).toBe(8);
  });

  it('solo siguen los que aceptan', () => {
    let e = nueva();
    e = hacer(e, { tipo: 'subir', hasta: 4 }); // 1
    e = hacer(e, { tipo: 'igualar' }); // 2
    e = hacer(e, { tipo: 'retirarse' }); // 3
    e = hacer(e, { tipo: 'retirarse' }); // 0
    expect(e.fase).toBe('envite2');
    expect(e.manos.map((m) => m.length)).toEqual([2, 4, 4, 2]);
    expect(e.turno).toBe(1);
  });

  it('solo se pasa si nadie ha envidado', () => {
    let e = nueva();
    expect(legales(e).map((a) => a.tipo)).toContain('pasar');
    e = hacer(e, { tipo: 'subir', hasta: 2 });
    const tipos = legales(e).map((a) => a.tipo);
    expect(tipos).not.toContain('pasar');
    expect(tipos).toContain('igualar');
  });
});

describe('descarte', () => {
  it('se descartan por turno empezando por la mano', () => {
    const e = hastaElDescarte(nueva());
    expect(e.fase).toBe('descarte');
    expect(e.turno).toBe(1);
    expect(legales(e)).toHaveLength(16);
  });

  it('cambiar dos: sigue con 4 y los demás ven cuántas cambió', () => {
    let e = hastaElDescarte(nueva());
    const quien = e.turno;
    const cartas = [...e.manos[quien]!.slice(0, 2)].sort();
    e = hacer(e, { tipo: 'cambiar', cartas });
    expect(e.manos[quien]).toHaveLength(4);
    expect(e.manos[quien]!.filter((x) => cartas.includes(x))).toEqual([]);
    expect(giley.vistaDe(e, 2).cambiadas[quien]).toBe(2);
  });

  it('cambiar las cuatro', () => {
    let e = hastaElDescarte(nueva());
    const quien = e.turno;
    const antes = e.manos[quien]!;
    e = hacer(e, { tipo: 'cambiar', cartas: [...antes].sort() });
    expect(e.manos[quien]).toHaveLength(4);
    expect(e.manos[quien]!.some((x) => antes.includes(x))).toBe(false);
  });

  it('tras el descarte viene el envite final', () => {
    let e = hastaElDescarte(nueva());
    for (let i = 0; i < 4; i++) e = hacer(e, servido);
    expect(e.fase).toBe('envite3');
    expect(e.turno).toBe(1);
  });

  it('si el mazo no alcanza, se barajan los descartes de los anteriores', () => {
    let e = hastaElDescarte(nueva({ jugadores: 5 }));
    e = { ...e, mazo: e.mazo.slice(0, 2), descartes: e.mazo.slice(2) };
    const quien = e.turno;
    e = hacer(e, { tipo: 'cambiar', cartas: [...e.manos[quien]!.slice(0, 3)].sort() });
    expect(e.manos[quien]).toHaveLength(4);
    expect(new Set(e.manos.flat()).size).toBe(20);
  });

  it('todos los descartes posibles: 16 con 4 cartas', () => {
    expect(descartesPosiblesGiley(c('1o 2o 3o 7o'))).toHaveLength(16);
  });
});

describe('quién gana el bote', () => {
  /** Llega al envite final con estas manos y pasan todos. */
  function ensenarCon(manos: string[], config: Partial<ConfigGiley> = {}) {
    let e = hastaElDescarte(nueva(config));
    e = { ...e, manos: manos.map(c) };
    while (e.fase === 'descarte') e = hacer(e, servido);
    while (e.resultadosManos.length === 0) e = hacer(e, pasar);
    return e.resultadosManos[0]!;
  }

  it('gana el giley, también si pasan todos', () => {
    const r = ensenarCon(['12o 11o 3o 7o', '1c 12c 3c 7b'], { jugadores: 2 });
    expect(r.ensenadas.map((m) => m.puntos)).toEqual([31, 37]);
    expect(r.botes[0]!.ganadores).toEqual([0]);
    expect(r.fichasTras).toEqual([100, 100]);
  });

  it('a igualdad de puntos gana el más cercano a la mano', () => {
    const r = ensenarCon(['1b 7b 2c 3e', '7o 2b 7c 7e', '12o 11o 10o 3o', '12c 11c 10c 3c']);
    expect(r.botes[0]!.ganadores).toEqual([2]);
  });

  it('bote secundario: cada bote al mejor de quienes participan', () => {
    let e = hastaElDescarte(nueva({ jugadores: 3 }, 'secundario'));
    e = {
      ...e,
      fichas: [80, 20, 80],
      manos: [c('1o 12o 3o 2o'), c('7c 2c 3c 10c'), c('1e 12e 3e 7e')],
    };
    while (e.fase === 'descarte') e = hacer(e, servido);
    // Habla el 1 (la mano): va con todo con 20; el 2 y el 0 ponen 50.
    e = hacer(e, { tipo: 'subir', hasta: 20 });
    e = hacer(e, { tipo: 'subir', hasta: 50 });
    e = hacer(e, { tipo: 'igualar' });
    const r = e.resultadosManos[0]!;
    // Principal: 20 de cada uno y la postura; secundario: 30 del 0 y del 2.
    expect(r.botes.map((b) => [b.cantidad, b.ganadores])).toEqual([
      [62, [0]],
      [60, [0]],
    ]);
  });

  it('el principal para el que va con todo si tiene más puntos', () => {
    let e = hastaElDescarte(nueva({ jugadores: 3 }, 'secundario2'));
    e = {
      ...e,
      fichas: [80, 20, 80],
      manos: [c('1e 12e 3e 7e'), c('1o 12o 3o 2o'), c('7c 2c 3c 10c')],
    };
    while (e.fase === 'descarte') e = hacer(e, servido);
    e = hacer(e, { tipo: 'subir', hasta: 20 }); // 1, con todo
    e = hacer(e, { tipo: 'subir', hasta: 50 }); // 2
    e = hacer(e, { tipo: 'igualar' }); // 0
    const r = e.resultadosManos[0]!;
    expect(r.botes.map((b) => [b.cantidad, b.ganadores])).toEqual([
      [62, [1]],
      [60, [0]],
    ]);
  });

  it('también se descarta y enseña quien va con todo', () => {
    let e = nueva({ jugadores: 2 });
    e = hacer(e, { tipo: 'subir', hasta: 100 }); // 1, con todo
    e = hacer(e, { tipo: 'igualar' }); // 0, con todo
    expect(e.fase).toBe('descarte');
    expect(e.manos.map((m) => m.length)).toEqual([4, 4]);
    e = hacer(e, servido);
    e = hacer(e, servido);
    expect(e.resultadosManos[0]!.ensenadas).toHaveLength(2);
  });
});

describe('eliminación y fin', () => {
  it('partidas completas de 2 a 5 jugadores terminan con un ganador', () => {
    for (const jugadores of [2, 3, 4, 5] as const) {
      let e = nueva({ jugadores }, `completa-${jugadores}`);
      for (let i = 0; giley.resultado(e) === null && i < 20_000; i++) {
        e = hacer(e, legales(e).at(-1)!);
      }
      const fin = giley.resultado(e)!;
      expect(fin.ganadores).toHaveLength(1);
      expect(e.fichas.reduce((s, f) => s + f, 0)).toBe(100 * jugadores);
    }
  });
});

describe('vista', () => {
  it('no enseña las cartas ajenas ni los descartes', () => {
    let e = hastaElDescarte(nueva());
    e = hacer(e, { tipo: 'cambiar', cartas: [...e.manos[e.turno]!.slice(0, 2)].sort() });
    const v = giley.vistaDe(e, 0);
    const texto = JSON.stringify(v);
    for (const x of e.descartes) expect(texto).not.toContain(x);
    for (const x of e.manos[1]!) expect(texto).not.toContain(x);
    expect(v.miMano).toEqual(e.manos[0]);
    expect(v.misPuntos).toBe(puntosGiley(e.manos[0]!));
    expect(v.cambiadas[1]).toBe(2);
  });
});

describirContrato(giley, {
  configs: [CONFIG_GILEY_POR_DEFECTO, { jugadores: 2 }, { jugadores: 5 }],
  // Cada mano se baraja entera: lo enseñado en manos anteriores vuelve al mazo.
  cartasOcultas: (e, asiento) => {
    const vistas = new Set<string>(
      e.resultadosManos.flatMap((r) => r.ensenadas.flatMap((m) => m.cartas)),
    );
    const ocultas = [
      ...e.mazo,
      ...e.descartes,
      ...e.manos.flatMap((m, a) => (a === asiento ? [] : m)),
    ];
    const mias = asiento === null ? [] : e.manos[asiento]!;
    return ocultas.filter((x) => !vistas.has(x) && !mias.includes(x));
  },
  pasosMaximos: 300,
  ejecuciones: 30,
});
