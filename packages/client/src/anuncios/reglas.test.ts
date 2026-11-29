import { describe, expect, it } from 'vitest';
import {
  debeIntersticial,
  MS_ENTRE_INTERSTICIALES,
  pistaNecesitaAnuncio,
  PISTAS_GRATIS,
  VISITA_NUEVA,
  type ContextoIntersticial,
  type EstadoVisita,
} from './reglas';

const AHORA = 1_000_000;

function visita(
  partidasTerminadas: number,
  ultimoIntersticial: number | null = null,
): EstadoVisita {
  return { partidasTerminadas, ultimoIntersticial };
}

function contexto(cambios: Partial<ContextoIntersticial> = {}): ContextoIntersticial {
  return { continuacion: 'revancha', enRed: false, sinAnuncios: false, ahora: AHORA, ...cambios };
}

describe('intersticial entre partidas', () => {
  it('no hay anuncio en las dos primeras partidas de la visita', () => {
    expect(debeIntersticial(VISITA_NUEVA, contexto())).toBe(false);
    expect(debeIntersticial(visita(1), contexto())).toBe(false);
    expect(debeIntersticial(visita(2), contexto())).toBe(false);
  });

  it('a partir de la tercera partida, al pulsar revancha o volver al menú', () => {
    expect(debeIntersticial(visita(3), contexto())).toBe(true);
    expect(debeIntersticial(visita(3), contexto({ continuacion: 'menu' }))).toBe(true);
  });

  it('como mucho uno cada 3 minutos', () => {
    const haceUnMinuto = AHORA - 60_000;
    expect(debeIntersticial(visita(5, haceUnMinuto), contexto({ continuacion: 'menu' }))).toBe(
      false,
    );
    expect(debeIntersticial(visita(5, AHORA - MS_ENTRE_INTERSTICIALES + 1), contexto())).toBe(
      false,
    );
    expect(debeIntersticial(visita(5, AHORA - MS_ENTRE_INTERSTICIALES), contexto())).toBe(true);
  });

  it('en red solo al volver al menú, nunca en la revancha', () => {
    expect(debeIntersticial(visita(4), contexto({ enRed: true }))).toBe(false);
    expect(debeIntersticial(visita(4), contexto({ enRed: true, continuacion: 'menu' }))).toBe(true);
  });

  it('nunca con «Quitar anuncios» comprado', () => {
    expect(debeIntersticial(visita(5), contexto({ sinAnuncios: true }))).toBe(false);
    expect(debeIntersticial(visita(5), contexto({ sinAnuncios: true, continuacion: 'menu' }))).toBe(
      false,
    );
  });
});

describe('pistas con anuncio', () => {
  it('las 3 primeras pistas de la partida son gratis', () => {
    for (let usadas = 0; usadas < PISTAS_GRATIS; usadas++) {
      expect(pistaNecesitaAnuncio(usadas, false, true)).toBe(false);
    }
  });

  it('desde la cuarta piden anuncio', () => {
    expect(pistaNecesitaAnuncio(3, false, true)).toBe(true);
    expect(pistaNecesitaAnuncio(10, false, true)).toBe(true);
  });

  it('sin proveedor de anuncios o con la compra hecha, siempre gratis', () => {
    expect(pistaNecesitaAnuncio(5, false, false)).toBe(false);
    expect(pistaNecesitaAnuncio(5, true, true)).toBe(false);
  });
});
