import { describe, expect, test, vi } from 'vitest';
import { IDIOMAS_DISPONIBLES, type Idioma } from '../textos';
import { RUTAS_FUERA_DE_LA_APP, rutaIndice, rutaJuego, slugJuego } from './rutas';
import { RUTAS_GUARDADAS } from './rutas-guardadas';

/** Las rutas de todos los juegos en un idioma, con los nombres de ese idioma. */
async function rutasDe(idioma: Idioma): Promise<Record<string, string>> {
  vi.resetModules();
  const { cargarIdioma } = await import('../textos');
  await cargarIdioma(idioma);
  const { JUEGOS } = await import('../sesion/juegos');
  const { rutaJuego: ruta } = await import('./rutas');
  return Object.fromEntries(
    Object.entries(JUEGOS).map(([id, def]) => [id, ruta(idioma, def.nombre)]),
  );
}

test('el nombre de un juego en una dirección', () => {
  expect(slugJuego('Póquer de dados')).toBe('poquer-de-dados');
  expect(slugJuego('Guiñote')).toBe('guinote');
  expect(slugJuego("Texas Hold'em")).toBe('texas-hold-em');
  expect(slugJuego('  4 en raya ')).toBe('4-en-raya');
  expect(rutaJuego('es', 'Damas')).toBe('reglas/damas/');
  expect(rutaJuego('en', 'Draughts')).toBe('en/rules/draughts/');
  expect(rutaJuego('pt', 'Damas')).toBe('pt/regras/damas/');
  expect(rutaIndice('pt')).toBe('pt/regras/');
  expect(RUTAS_FUERA_DE_LA_APP).toEqual([
    'reglas/',
    'en/',
    'pt/',
    'sitemap.xml',
    'robots.txt',
    'ads.txt',
  ]);
});

describe.each(IDIOMAS_DISPONIBLES.map((i) => i.id))('rutas en %s', (idioma) => {
  test(
    'son únicas, con solo letras, números y guiones, y las mismas que las guardadas',
    { timeout: 120_000 },
    async () => {
      const rutas = await rutasDe(idioma);
      const valores = Object.values(rutas);
      expect(new Set(valores).size).toBe(valores.length);
      for (const r of valores) expect(r).toMatch(/^[a-z/]+\/[a-z0-9]+(-[a-z0-9]+)*\/$/);
      // Cambiar el nombre de un juego cambia su dirección y pierde lo que tenía en los buscadores:
      // si es a propósito, se actualiza `rutas-guardadas.ts`.
      expect(rutas).toEqual(RUTAS_GUARDADAS[idioma]);
    },
  );
});
