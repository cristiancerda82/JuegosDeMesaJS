import { describe, expect, it } from 'vitest';
import { crearBaraja, type IdCarta } from '../../src/baraja/cartas';
import {
  CONFIG_ELEUSIS_POR_DEFECTO,
  cumpleEleusis,
  eleusis,
  IDS_REGLAS_ELEUSIS,
  REGLAS_SENCILLAS_ELEUSIS,
  type AccionEleusis,
  type ConfigEleusis,
  type EstadoEleusis,
  type IdReglaEleusis,
} from '../../src/juegos/eleusis';
import type { Asiento } from '../../src/motor/contrato';
import { describirContrato } from '../contrato/verificar-contrato';

const PALOS: Record<string, string> = { p: 'picas', c: 'corazones', d: 'diamantes', t: 'treboles' };
/** Cartas abreviadas: `13p` = K de picas. */
const c = (texto: string): IdCarta[] =>
  texto.split(' ').map((t) => `${PALOS[t.at(-1)!]}-${t.slice(0, -1)}` as IdCarta);
const c1 = (texto: string) => c(texto)[0]!;

const crear = (config: Partial<ConfigEleusis> = {}, semilla = 'eleusis') => {
  const r = eleusis.crear({ ...CONFIG_ELEUSIS_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
};

const jugar = (e: EstadoEleusis, asiento: Asiento, a: AccionEleusis) => {
  expect(eleusis.accionesLegales(e, asiento)).toContainEqual(a);
  return eleusis.transicion(e, asiento, a);
};

/** Un estado de 2 jugadores con la regla, la anterior y las manos a medida. */
function con(
  regla: IdReglaEleusis,
  anterior: string,
  manos: readonly string[],
  cambios: Partial<EstadoEleusis> = {},
): EstadoEleusis {
  return {
    ...crear({ jugadores: manos.length as 2, reglas: 'todas' }),
    regla,
    fila: [{ carta: c1(anterior), rechazadas: [] }],
    manos: manos.map((m) => (m ? c(m) : [])),
    turno: 0,
    ...cambios,
  };
}

describirContrato(eleusis, {
  configs: [
    CONFIG_ELEUSIS_POR_DEFECTO,
    { jugadores: 2, reglas: 'todas' },
    { jugadores: 6, reglas: 'sencillas' },
  ],
  // La fila, las rechazadas y lo enseñado en la última acción lo ven todos.
  cartasOcultas: (e, asiento) => {
    const vistas = new Set<string>([
      ...e.fila.flatMap((p) => [p.carta, ...p.rechazadas]),
      ...(e.ultimaAccion?.mano ?? []),
      ...(e.ultimaAccion?.carta ? [e.ultimaAccion.carta] : []),
      ...(asiento === null ? [] : e.manos[asiento]!),
    ]);
    return [...e.mazo, ...e.manos.flatMap((m, a) => (a === asiento ? [] : m))].filter(
      (x) => !vistas.has(x),
    );
  },
  pasosMaximos: 250,
  // Adivinar al azar acaba las rondas enseguida.
  evitar: (a) => a.tipo === 'adivinar',
});

describe('Catálogo de reglas del Eleusis', () => {
  it('alternar color', () => {
    expect(cumpleEleusis('alternarColor', c1('5p'), c1('9c'))).toBe(true);
    expect(cumpleEleusis('alternarColor', c1('5p'), c1('9t'))).toBe(false);
  });

  it('subir dando la vuelta: tras la Q, el 3 está 4 por encima', () => {
    expect(cumpleEleusis('subir', c1('12p'), c1('3c'))).toBe(true);
    expect(cumpleEleusis('subir', c1('12p'), c1('7c'))).toBe(false);
    expect(cumpleEleusis('subir', c1('12p'), c1('12c'))).toBe(false);
  });

  it('cerca: de 1 a 3 de diferencia, dando la vuelta', () => {
    expect(cumpleEleusis('cerca', c1('13p'), c1('2c'))).toBe(true);
    expect(cumpleEleusis('cerca', c1('1p'), c1('11c'))).toBe(true);
    expect(cumpleEleusis('cerca', c1('1p'), c1('5c'))).toBe(false);
  });

  it('el color dice el palo: tras una roja, el mismo palo; tras una negra, roja', () => {
    expect(cumpleEleusis('colorDicePalo', c1('4c'), c1('9c'))).toBe(true);
    expect(cumpleEleusis('colorDicePalo', c1('4c'), c1('9d'))).toBe(false);
    expect(cumpleEleusis('colorDicePalo', c1('4t'), c1('9d'))).toBe(true);
  });

  it('siempre hay al menos 12 de las 52 cartas correctas, y son 8 sencillas de 16', () => {
    const baraja = crearBaraja('francesa52');
    for (const regla of IDS_REGLAS_ELEUSIS) {
      for (const anterior of baraja) {
        const correctas = baraja.filter((x) => cumpleEleusis(regla, anterior, x)).length;
        expect(correctas, `${regla} tras ${anterior}`).toBeGreaterThanOrEqual(12);
      }
    }
    expect(REGLAS_SENCILLAS_ELEUSIS).toHaveLength(8);
    expect(IDS_REGLAS_ELEUSIS).toHaveLength(16);
  });
});

describe('Reparto del Eleusis', () => {
  it('a 3: 12 cartas cada uno, una en la fila y 67 en el mazo, con una regla sencilla', () => {
    const e = crear();
    expect(e.manos.map((m) => m.length)).toEqual([12, 12, 12]);
    expect(e.fila).toHaveLength(1);
    expect(e.mazo).toHaveLength(67);
    expect(REGLAS_SENCILLAS_ELEUSIS).toContain(e.regla);
    expect(e.turno).toBe(0);
  });
});

describe('Jugar una carta en el Eleusis', () => {
  it('una carta correcta va a la fila', () => {
    const e = con('mismoColor', '4c', ['11d 2p', '5p']);
    const s = jugar(e, 0, { tipo: 'jugar', carta: c1('11d') });
    expect(s.fila.map((p) => p.carta)).toEqual(c('4c 11d'));
    expect(s.manos[0]).toEqual(c('2p'));
    expect(s.turno).toBe(1);
  });

  it('una carta rechazada queda debajo de la anterior y se roban 2', () => {
    const e = con('mismoColor', '4c', ['11d 2p', '5p']);
    const s = jugar(e, 0, { tipo: 'jugar', carta: c1('2p') });
    expect(s.fila).toEqual([{ carta: c1('4c'), rechazadas: c('2p') }]);
    expect(s.manos[0]).toHaveLength(3);
    expect(s.ultimaAccion).toMatchObject({ correcta: false, roba: 2 });
  });
});

describe('«No tengo jugada» en el Eleusis', () => {
  it('con razón: se queda con 4 cartas menos', () => {
    const e = con('mismoPalo', '4c', ['1p 2p 3p 5p 6p 7p 8p 9p 10p', '5p']);
    const s = jugar(e, 0, { tipo: 'sinJugada' });
    expect(s.manos[0]).toHaveLength(5);
    expect(s.ultimaAccion).toMatchObject({
      correcta: true,
      mano: c('1p 2p 3p 5p 6p 7p 8p 9p 10p'),
    });
  });

  it('sin razón: la carta correcta va a la fila y roba 3', () => {
    const e = con('mismoPalo', '4c', ['1p 2p 3p 5c 6p 7p 8p 9p 10p', '5p']);
    const s = jugar(e, 0, { tipo: 'sinJugada' });
    expect(s.fila.at(-1)!.carta).toBe(c1('5c'));
    expect(s.manos[0]).toHaveLength(11);
  });

  it('con razón y 4 cartas o menos, se queda sin cartas y termina la ronda', () => {
    const e = con('mismoPalo', '4c', ['1p 2p', '5p 6p 7p']);
    const s = jugar(e, 0, { tipo: 'sinJugada' });
    expect(s.resultadosRondas[0]).toMatchObject({
      termino: 0,
      como: 'sinCartas',
      puntosRonda: [0, 3],
    });
  });
});

describe('Adivinar la regla del Eleusis', () => {
  it('acierta: la ronda termina y se apunta 0', () => {
    const e = con('mismoPalo', '4c', ['1p 2p', '5p 6p 7p']);
    const s = jugar(e, 0, { tipo: 'adivinar', regla: 'mismoPalo' });
    expect(s.resultadosRondas[0]).toMatchObject({
      regla: 'mismoPalo',
      termino: 0,
      como: 'adivino',
      puntosRonda: [0, 3],
    });
  });

  it('falla: roba 3, la regla queda descartada y le toca al siguiente', () => {
    const e = con('mismoPalo', '4c', ['1p 2p', '5p 6p 7p']);
    const s = jugar(e, 0, { tipo: 'adivinar', regla: 'alternarColor' });
    expect(s.manos[0]).toHaveLength(5);
    expect(s.descartadas).toEqual(['alternarColor']);
    expect(s.turno).toBe(1);
    expect(eleusis.accionesLegales(s, 1)).not.toContainEqual({
      tipo: 'adivinar',
      regla: 'alternarColor',
    });
  });
});

describe('Fin de ronda y puntos del Eleusis', () => {
  it('quien juega su última carta correcta termina la ronda', () => {
    const e = con('mismoPalo', '4c', ['9c', '5p 6p 7p']);
    const s = jugar(e, 0, { tipo: 'jugar', carta: c1('9c') });
    expect(s.resultadosRondas[0]).toMatchObject({
      termino: 0,
      como: 'sinCartas',
      puntosRonda: [0, 3],
    });
    // La siguiente ronda la empieza el otro, con otra regla.
    expect(s.turno).toBe(1);
    expect(s.regla).not.toBe('mismoPalo');
  });

  it('se acaba el mazo: cada uno se apunta su mano', () => {
    const e = con('mismoPalo', '4c', ['9t 2c', '5p 6p 7p'], { mazo: c('1d') });
    const s = jugar(e, 0, { tipo: 'jugar', carta: c1('9t') });
    expect(s.resultadosRondas[0]).toMatchObject({
      termino: null,
      como: 'mazo',
      puntosRonda: [2, 3],
    });
  });

  it('la partida tiene tantas rondas como jugadores, cada una con regla distinta', () => {
    let e = crear({}, 'partida');
    const reglas: IdReglaEleusis[] = [e.regla];
    for (let paso = 0; eleusis.resultado(e) === null && paso < 3000; paso++) {
      const acciones = eleusis.accionesLegales(e, e.turno);
      const antes = e.resultadosRondas.length;
      e = eleusis.transicion(
        e,
        e.turno,
        acciones.find((a) => a.tipo === 'sinJugada')!,
      );
      if (e.resultadosRondas.length > antes && eleusis.resultado(e) === null) reglas.push(e.regla);
    }
    expect(e.resultadosRondas).toHaveLength(3);
    expect(new Set(reglas).size).toBe(3);
    const minimo = Math.min(...e.puntos);
    expect(eleusis.resultado(e)!.ganadores).toEqual(
      e.puntos.flatMap((p, i) => (p === minimo ? [i] : [])),
    );
  });
});

describe('Vista del Eleusis', () => {
  it('la regla de la ronda no sale en ninguna vista', () => {
    let e = crear({ reglas: 'todas' }, 'vista');
    for (let paso = 0; paso < 200 && eleusis.resultado(e) === null; paso++) {
      for (const a of [0, 1, 2, null]) {
        expect(JSON.stringify(eleusis.vistaDe(e, a))).not.toContain(`"${e.regla}"`);
      }
      const acciones = eleusis.accionesLegales(e, e.turno).filter((x) => x.tipo === 'jugar');
      e = eleusis.transicion(e, e.turno, acciones[paso % acciones.length]!);
    }
  });
});
