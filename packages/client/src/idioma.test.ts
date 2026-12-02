import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { elegirIdioma } from './idioma';
import type { Idioma } from './textos';

describe('elegirIdioma', () => {
  it('con solo el español disponible, todo se abre en español', () => {
    const solo: { id: Idioma }[] = [{ id: 'es' }];
    expect(elegirIdioma(null, null, ['de-DE', 'fr-FR'], solo)).toBe('es');
    expect(elegirIdioma('en', 'pt', ['pt-BR'], solo)).toBe('es');
  });

  it('con los idiomas disponibles, un dispositivo en alemán abre en inglés', () => {
    expect(elegirIdioma(null, null, ['de-DE'])).toBe('en');
  });

  describe('con los tres idiomas', () => {
    const tres = (['es', 'en', 'pt'] as const).map((id): { id: Idioma } => ({ id }));
    it.each([
      ['pt-BR', ['pt-BR', 'en-US'], 'pt'],
      ['es-MX', ['es-MX'], 'es'],
      ['en-GB', ['en-GB', 'es-ES'], 'en'],
      ['pt-PT', ['pt-PT'], 'pt'],
      ['de-DE y fr-FR, al inglés', ['de-DE', 'fr-FR'], 'en'],
      ['el primero que tenemos', ['de-DE', 'es-AR', 'en-US'], 'es'],
      ['sin preferencias, al inglés', [], 'en'],
    ] as const)('dispositivo %s', (_, navegador, idioma) => {
      expect(elegirIdioma(null, null, navegador, tres)).toBe(idioma);
    });

    it('el parámetro manda sobre lo guardado y el dispositivo', () => {
      expect(elegirIdioma('en', 'es', ['pt-BR'], tres)).toBe('en');
    });

    it('lo guardado manda sobre el dispositivo', () => {
      expect(elegirIdioma(null, 'pt', ['es-ES'], tres)).toBe('pt');
    });

    it('un parámetro o un guardado desconocidos se ignoran', () => {
      expect(elegirIdioma('fr', null, ['es-ES'], tres)).toBe('es');
      expect(elegirIdioma(null, 'klingon', ['pt-BR'], tres)).toBe('pt');
      expect(elegirIdioma('EN', null, [], tres)).toBe('en');
    });
  });
});

describe('main.ts', () => {
  it('importa la aplicación después de cargar el idioma, nunca de forma estática', () => {
    const main = readFileSync(new URL('./main.ts', import.meta.url), 'utf-8');
    const estaticos = [...main.matchAll(/^import .*from '(.+)';$/gm)].map((m) => m[1]);
    expect(estaticos).toEqual(['./idioma', './textos']);
    expect(main).toMatch(/import\('\.\/App\.svelte'\)/);
  });
});
