import { crearAzar, magia, type IdCarta } from '@juegos/engine';
import { describe, expect, it } from 'vitest';
import { T } from '../textos';
import { EN } from '../textos/en';
import { PT } from '../textos/pt';
import { EJEMPLOS } from './ejemplos';
import { ID_TRUCOS } from './trucos';

/**
 * Los ejemplos del secreto de cada truco («Aprende el truco») salen con el motor (change
 * trucos-magia, tarea 4.3).
 */
describe('los ejemplos del secreto salen con el motor', () => {
  const baraja = magia.barajaMagia('francesa');

  it('Afinidad de números', () => {
    const e = EJEMPLOS.afinidad;
    const mago = `picas-${e.mago}` as IdCarta;
    expect(magia.claveAfinidad(mago)).toBe(e.clave);
    expect(e.espectador * 2).toBe(e.doble);
    expect(e.doble + 2).toBe(e.suma);
    expect(e.suma * 5).toBe(e.por5);
    expect(e.por5 - e.clave).toBe(e.resultado);
    expect(magia.cuentaAfinidad(e.espectador, e.clave)).toBe(e.resultado);
    expect(magia.magoAfinidad(mago, e.resultado)).toEqual({
      espectador: e.espectador,
      mago: e.mago,
    });
  });

  it('El piano', () => {
    const e = EJEMPLOS.piano;
    const { montones, suelta } = magia.montonesPiano(baraja);
    expect(montones.map((m) => m.length)).toEqual([e.monton, e.monton]);
    const [con, sin] = magia.ponerSuelta(montones, suelta, 0);
    expect(con).toHaveLength(e.conSuelta);
    expect(magia.contarParejas(con)).toEqual({ parejas: e.justas, sobra: false });
    expect(magia.contarParejas(sin)).toEqual({ parejas: e.otro, sobra: true });
  });

  it('Cartas simpáticas', () => {
    const e = EJEMPLOS.simpaticas;
    const paquete = baraja.slice(0, 20);
    const elegida = paquete[7]!;
    const escondido = magia.esconderElegida(paquete, elegida, e.numero);
    const contado = magia.contarAlReves(escondido);
    expect(contado.indexOf(elegida) + 1).toBe(e.lugar);
    expect(magia.pasarAbajo(contado, e.numero)[0]).toBe(elegida);
  });

  it('La frase mágica', () => {
    const e = EJEMPLOS.frase;
    const { apartado, paquete, vista } = magia.prepararFrase(baraja, e.apartadas);
    expect(paquete.indexOf(vista) + 1).toBe(e.lugarVista);
    const frase = 'Diálogo de carmelitas';
    expect(magia.letrasFrase(frase)).toBe(e.letras);
    const { monton } = magia.repartirEnMonton(paquete, e.letras);
    expect(monton.indexOf(vista) + 1).toBe(e.tras);
    const final = magia.deletrearMago(paquete, frase, apartado);
    expect(final.indexOf(vista) + 1).toBe(e.letras);
    expect(magia.cartaDeletreada(final, frase)).toBe(vista);
  });

  it('Los tres paquetes', () => {
    const e = EJEMPLOS.tresPaquetes;
    const paquete = baraja.slice(0, 15);
    const { monton, clave } = magia.repartirViendo(paquete);
    const pensada = paquete[e.lugar - 1]!;
    expect(monton.indexOf(clave) - monton.indexOf(pensada)).toBe(e.encima);
    const mazo = magia.meterEnElCorte(baraja.slice(15), monton, 10, crearAzar('ejemplo'));
    expect(magia.magoTresPaquetes(magia.cortar(mazo, 30), clave, e.lugar)).toBe(pensada);
  });

  it('Un truco siempre posible', () => {
    const e = EJEMPLOS.siemprePosible;
    const espanola = magia.barajaMagia('espanola');
    expect(espanola).toHaveLength(e.cartas);
    const { guia, lugar } = magia.guiaSiemprePosible(espanola);
    expect(lugar).toBe(e.lugar);
    expect(espanola.length - 1 - espanola.indexOf(guia)).toBe(e.debajo);
    expect(magia.tercio(e.cartas)).toBe(e.tercio);
    // Una carta pensada por encima de la guía y otra por debajo.
    for (const [pensada, donde] of [
      [espanola[12]!, 'arriba'],
      [espanola[30]!, 'abajo'],
    ] as const) {
      const mazo = magia.cortar(
        magia.esconderPensada(
          espanola,
          pensada,
          e.tercio,
          e.tercio,
          crearAzar(pensada),
          crearAzar('otro'),
        ),
        17,
      );
      const r = magia.magoSiemprePosible(mazo, guia, lugar, pensada);
      expect(r?.donde).toBe(donde);
      // Al cortar, debajo de la guía quedan tantas cartas como al principio.
      expect(r!.mazo.length - 1 - r!.mazo.indexOf(guia)).toBe(e.debajo);
    }
  });

  it('Haz lo mismo que yo', () => {
    const e = EJEMPLOS.hazLoMismo;
    const clave = magia.claveHazLoMismo(baraja);
    let mazo = magia.subirCarta(baraja, baraja[20]!);
    for (let i = 0; i < e.cortes; i++) mazo = magia.cortar(mazo, 7 + 11 * i);
    expect(magia.magoHazLoMismo(mazo, clave)).toBe(baraja[20]);
  });

  it('Transmisión mental', () => {
    const e = EJEMPLOS.transmision;
    const paquete = baraja.slice(0, e.cartas);
    const { paquete: ensenado, cuenta } = magia.ensenarTransmision(paquete, e.antes);
    expect(cuenta).toBe(e.cuenta);
    const pensada = paquete[e.lugar - 1]!;
    const pasado = magia.pasarAbajo(ensenado, e.lugar);
    expect(pasado.indexOf(pensada) + 1).toBe(e.cuenta);
    expect(magia.magoTransmision(pasado, cuenta)).toBe(pensada);
  });
});

describe('las explicaciones', () => {
  it.each([
    ['es', T],
    ['en', EN],
    ['pt', PT],
  ] as const)('en %s llevan los números de su ejemplo', (_, textos) => {
    for (const id of ID_TRUCOS) {
      const secreto = (
        textos.magia.trucos[id].explicacion.secreto as (e: unknown) => readonly string[]
      )(EJEMPLOS[id]).join(' ');
      expect(secreto).not.toContain('undefined');
      for (const n of Object.values(EJEMPLOS[id]))
        expect(secreto, `${id}: ${n}`).toContain(String(n));
    }
  });
});
