import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import type { IdCarta } from '../../src/baraja/cartas';
import {
  barajaMagia,
  barajaMezclada,
  cartaDeletreada,
  cartasAfinidad,
  claveAfinidad,
  claveHazLoMismo,
  contarParejas,
  contarYPasar,
  cortar,
  cuentaAfinidad,
  deletrearMago,
  echarSobre,
  ensenarTransmision,
  esconderElegida,
  esconderPensada,
  guiaSiemprePosible,
  juntas,
  letrasFrase,
  magoAfinidad,
  magoHazLoMismo,
  magoSiemprePosible,
  magoTransmision,
  magoTresPaquetes,
  meterEnElCorte,
  montonesPiano,
  pasarAbajo,
  ponerSuelta,
  prepararFrase,
  repartirEnMonton,
  repartirViendo,
  sacar,
  subirCarta,
  tercio,
  tresPaquetes,
  valorAfinidad,
  valorCarta,
  type BarajaMagia,
} from '../../src/magia';

const barajas = fc.constantFrom<BarajaMagia>('espanola', 'francesa');
const semilla = fc.string({ maxLength: 12 });
/** Una lista de cortes: cada uno levanta una fracción de la baraja. */
const cortes = fc.array(fc.double({ min: 0, max: 1, noNaN: true, maxExcluded: true }), {
  maxLength: 5,
});
const aplicarCortes = (mazo: readonly IdCarta[], fracciones: readonly number[]) =>
  fracciones.reduce<IdCarta[]>((m, f) => cortar(m, Math.floor(f * m.length)), [...mazo]);
const entre = (f: number, min: number, max: number) => min + Math.floor(f * (max - min + 1));
const fraccion = fc.double({ min: 0, max: 1, noNaN: true, maxExcluded: true });

describe('operaciones de la baraja', () => {
  it('40 españolas y 52 francesas', () => {
    expect(barajaMagia('espanola')).toHaveLength(40);
    expect(barajaMagia('francesa')).toHaveLength(52);
  });

  it('repartir en un montón invierte, pasar abajo y cortar no', () => {
    const m: IdCarta[] = ['oros-1', 'oros-2', 'oros-3', 'oros-4'];
    expect(repartirEnMonton(m, 3)).toEqual({
      monton: ['oros-3', 'oros-2', 'oros-1'],
      resto: ['oros-4'],
    });
    expect(pasarAbajo(m, 1)).toEqual(['oros-2', 'oros-3', 'oros-4', 'oros-1']);
    expect(juntas(m, 'oros-1', 'oros-4')).toBe(true);
    expect(juntas(m, 'oros-1', 'oros-3')).toBe(false);
    expect(() => pasarAbajo(m, 5)).toThrow();
  });
});

describe('Afinidad de números', () => {
  it('un 4 y un 8 dan 48', () => {
    expect(cuentaAfinidad(4, claveAfinidad('picas-8'))).toBe(48);
    expect(magoAfinidad('picas-8', 48)).toEqual({ espectador: 4, mago: 8 });
    expect(magoAfinidad('picas-8', 47)).toBeNull();
  });

  it('el mago lee siempre la carta del espectador, sin verla', () => {
    fc.assert(
      fc.property(barajas, semilla, (b, s) => {
        const { mago, espectador } = cartasAfinidad(barajaMezclada(b, crearAzar(s)), b);
        const resultado = cuentaAfinidad(valorCarta(espectador), claveAfinidad(mago));
        expect(magoAfinidad(mago, resultado)).toEqual({
          espectador: valorAfinidad(espectador, b),
          mago: valorAfinidad(mago, b),
        });
      }),
    );
  });

  it('las figuras no sirven', () => {
    expect(valorAfinidad('oros-10', 'espanola')).toBeNull();
    expect(valorAfinidad('picas-10', 'francesa')).toBeNull();
    expect(valorAfinidad('picas-9', 'francesa')).toBe(9);
  });
});

describe('El piano', () => {
  it('donde se pone la suelta salen parejas justas, y en el otro sobra una', () => {
    fc.assert(
      fc.property(barajas, semilla, fc.constantFrom<0 | 1>(0, 1), (b, s, lado) => {
        const { montones, suelta } = montonesPiano(barajaMezclada(b, crearAzar(s)));
        expect(montones.map((m) => m.length)).toEqual([7, 7]);
        const tras = ponerSuelta(montones, suelta, lado);
        expect(contarParejas(tras[lado])).toEqual({ parejas: 4, sobra: false });
        expect(contarParejas(tras[1 - lado]!)).toEqual({ parejas: 3, sobra: true });
      }),
    );
  });
});

describe('Cartas simpáticas', () => {
  it('las dos elegidas acaban juntas', () => {
    fc.assert(
      fc.property(
        barajas,
        semilla,
        fc.record({ corte: fraccion, a: fraccion, b: fraccion, echa: fraccion, cortes }),
        fc.integer({ min: 1, max: 12 }),
        fc.integer({ min: 1, max: 12 }),
        fc.boolean(),
        (b, s, f, na, nb, alReves) => {
          const mazo = barajaMezclada(b, crearAzar(s));
          const k = entre(f.corte, 13, mazo.length - 13);
          const pa = mazo.slice(0, k);
          const pb = mazo.slice(k);
          const ea = pa[entre(f.a, 0, pa.length - 1)]!;
          const eb = pb[entre(f.b, 0, pb.length - 1)]!;
          const a = contarYPasar(esconderElegida(pa, ea, na), na);
          const bb = contarYPasar(esconderElegida(pb, eb, nb), nb);
          expect(a[0]).toBe(ea);
          expect(bb[0]).toBe(eb);
          const [de, sobre] = alReves ? [bb, a] : [a, bb];
          const juntado = echarSobre(de, sobre, entre(f.echa, 1, de.length));
          expect(juntas(aplicarCortes(juntado, f.cortes), ea, eb)).toBe(true);
        },
      ),
    );
  });
});

describe('La frase mágica', () => {
  it('«Diálogo de carmelitas» tiene 19 letras', () => {
    expect(letrasFrase('Diálogo de carmelitas')).toBe(19);
    expect(letrasFrase('¡Sí, 3 veces!')).toBe(7);
  });

  it('al deletrear sale la carta vista', () => {
    fc.assert(
      fc.property(
        barajas,
        semilla,
        fc.integer({ min: 1, max: 10 }),
        fc.integer({ min: 11, max: 30 }),
        (b, s, n, letras) => {
          const frase = 'a'.repeat(letras);
          const { apartado, paquete, vista } = prepararFrase(barajaMezclada(b, crearAzar(s)), n);
          expect(cartaDeletreada(deletrearMago(paquete, frase, apartado), frase)).toBe(vista);
        },
      ),
    );
  });

  it('una frase corta o larga no sirve', () => {
    const { apartado, paquete } = prepararFrase(barajaMagia('francesa'), 6);
    expect(() => deletrearMago(paquete, 'Madrid', apartado)).toThrow();
    expect(() => deletrearMago(paquete, 'a'.repeat(31), apartado)).toThrow();
  });
});

describe('Los tres paquetes', () => {
  it('la carta clave y el lugar descubren la carta pensada', () => {
    fc.assert(
      fc.property(
        barajas,
        semilla,
        fc.record({
          a: fraccion,
          b: fraccion,
          elegido: fc.integer({ min: 0, max: 2 }),
          pensada: fraccion,
          corte: fraccion,
          cortes,
        }),
        (b, s, f) => {
          const mazo = barajaMezclada(b, crearAzar(s));
          const a = entre(f.a, 8, 16);
          const bb = entre(f.b, 8, 16);
          const paquetes = tresPaquetes(mazo, a, bb);
          const elegido = paquetes[f.elegido]!;
          const otros = paquetes.filter((_, i) => i !== f.elegido).flat();
          const mezclado = barajaMezclada(b, crearAzar(`${s}/x`)).filter((c) =>
            elegido.includes(c),
          );
          const pensada = mezclado[entre(f.pensada, 0, mezclado.length - 1)]!;
          const lugar = mezclado.indexOf(pensada) + 1;
          const { monton, clave } = repartirViendo(mezclado);
          const final = aplicarCortes(
            meterEnElCorte(otros, monton, entre(f.corte, 0, otros.length), crearAzar(`${s}/y`)),
            f.cortes,
          );
          expect(magoTresPaquetes(final, clave, lugar)).toBe(pensada);
        },
      ),
    );
  });
});

describe('Un truco siempre posible', () => {
  it('la pensada queda arriba o abajo y el mago la enseña', () => {
    fc.assert(
      fc.property(barajas, semilla, fraccion, cortes, (b, s, fp, fc2) => {
        const mazo = barajaMezclada(b, crearAzar(s));
        const { guia, lugar } = guiaSiemprePosible(mazo);
        const otras = mazo.filter((c) => c !== guia);
        const pensada = otras[entre(fp, 0, otras.length - 1)]!;
        const t = tercio(mazo.length);
        const final = aplicarCortes(
          esconderPensada(mazo, pensada, t, t, crearAzar(`${s}/1`), crearAzar(`${s}/2`)),
          fc2,
        );
        const r = magoSiemprePosible(final, guia, lugar, pensada);
        expect(r).not.toBeNull();
        expect(r!.donde === 'arriba' ? r!.mazo[0] : r!.mazo.at(-1)).toBe(pensada);
      }),
    );
  });

  it('la guía es la 26 de 52 y la 20 de 40, contando desde abajo', () => {
    const f = barajaMagia('francesa');
    expect(guiaSiemprePosible(f)).toEqual({ guia: f[26], lugar: 26 });
    const e = barajaMagia('espanola');
    expect(guiaSiemprePosible(e)).toEqual({ guia: e[20], lugar: 20 });
  });
});

describe('Haz lo mismo que yo', () => {
  it('el mago saca la carta que miró el espectador', () => {
    fc.assert(
      fc.property(barajas, semilla, fraccion, cortes, (b, s, fm, fc2) => {
        const mazo = barajaMezclada(b, crearAzar(s));
        const clave = claveHazLoMismo(mazo);
        // Una carta del centro: nunca la de abajo.
        const mirada = mazo[entre(fm, 1, mazo.length - 2)]!;
        const final = aplicarCortes(subirCarta(mazo, mirada), fc2);
        expect(magoHazLoMismo(final, clave)).toBe(mirada);
      }),
    );
  });
});

describe('Transmisión mental', () => {
  it('el mago se para en la carta pensada, sin saber cuál es', () => {
    fc.assert(
      fc.property(
        barajas,
        semilla,
        fc.constantFrom(15, 20, 25),
        fc.constantFrom(7, 8, 9),
        fraccion,
        (b, s, n, antes, fq) => {
          const original = barajaMezclada(b, crearAzar(s)).slice(0, n);
          const lugar = entre(fq, 1, n);
          const { paquete, cuenta } = ensenarTransmision(original, antes);
          expect(magoTransmision(pasarAbajo(paquete, lugar), cuenta)).toBe(original[lugar - 1]);
        },
      ),
    );
  });
});

it('sacar una carta que no está falla', () => {
  expect(() => sacar(['oros-1'], 'oros-2')).toThrow();
});
