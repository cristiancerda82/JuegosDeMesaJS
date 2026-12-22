import { expect, test } from 'vitest';
import { codigoServiceWorker, esDeLaApp } from './service-worker';

/** Ejecuta el service worker con un `self` falso y devuelve qué hace con cada petición. */
function simular() {
  const oyentes: Record<string, (e: unknown) => void> = {};
  const self = {
    location: new URL('https://ejemplo.test/juegos/sw.js'),
    addEventListener: (tipo: string, f: (e: unknown) => void) => (oyentes[tipo] = f),
  };
  const cache = { match: () => Promise.resolve('index') };
  const caches = { open: () => Promise.resolve(cache) };
  new Function('self', 'caches', 'fetch', codigoServiceWorker('v1', ['index.html']))(
    self,
    caches,
    () => Promise.resolve('red'),
  );
  return (url: string, mode = 'navigate') => {
    let respondio = false;
    oyentes.fetch!({
      request: { url, mode, method: 'GET' },
      respondWith: () => (respondio = true),
    });
    return respondio;
  };
}

test('solo la navegación a la aplicación se responde con ella', () => {
  const responde = simular();
  expect(responde('https://ejemplo.test/juegos/')).toBe(true);
  expect(responde('https://ejemplo.test/juegos/?juego=tute&idioma=en')).toBe(true);
  expect(responde('https://ejemplo.test/juegos/index.html')).toBe(true);
  expect(responde('https://ejemplo.test/juegos/reglas/tute/')).toBe(false);
  expect(responde('https://ejemplo.test/juegos/en/rules/')).toBe(false);
  expect(responde('https://ejemplo.test/juegos/privacidad.html')).toBe(false);
  // Los archivos de la aplicación siguen saliendo de la caché.
  expect(responde('https://ejemplo.test/juegos/assets/index.js', 'cors')).toBe(true);
});

test('las páginas de reglas y el sitemap no se precargan', () => {
  for (const n of ['index.html', 'assets/index-1.js', 'icono.svg', 'privacidad.html']) {
    expect(esDeLaApp(n)).toBe(true);
  }
  for (const n of [
    'reglas/tute/index.html',
    'reglas/estilos.css',
    'en/rules/index.html',
    'pt/regras/damas/index.html',
    'sitemap.xml',
    'robots.txt',
    'ads.txt',
  ]) {
    expect(esDeLaApp(n)).toBe(false);
  }
});
