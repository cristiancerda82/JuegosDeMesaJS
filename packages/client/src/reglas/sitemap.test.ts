import { expect, test } from 'vitest';
import { adsTxt, robotsTxt, sitemapXml } from './sitemap';

const URL = 'https://ejemplo.test/juegos/';

test('sitemap con una entrada por página e idioma y sus alternas', () => {
  const xml = sitemapXml(
    [
      { es: 'reglas/tute/', en: 'en/rules/tute/', pt: 'pt/regras/tute/' },
      { es: 'reglas/', en: 'en/rules/', pt: 'pt/regras/' },
    ],
    URL,
  );
  expect(xml.match(/<url>/g)).toHaveLength(6);
  expect(xml).toContain(`<loc>${URL}en/rules/tute/</loc>`);
  expect(xml).toContain(`<xhtml:link rel="alternate" hreflang="pt" href="${URL}pt/regras/tute/"/>`);
  expect(xml).toContain(
    `<xhtml:link rel="alternate" hreflang="x-default" href="${URL}en/rules/"/>`,
  );
  // Cada entrada lleva sus tres idiomas y el x-default.
  expect(xml.match(/hreflang=/g)).toHaveLength(6 * 4);
});

test('robots y ads.txt', () => {
  expect(robotsTxt(URL)).toBe(`User-agent: *\nAllow: /\n\nSitemap: ${URL}sitemap.xml\n`);
  expect(robotsTxt('https://juegosdemesa.app/')).toContain(
    'Sitemap: https://juegosdemesa.app/sitemap.xml',
  );
  expect(adsTxt('ca-pub-123')).toBe('google.com, pub-123, DIRECT, f08c47fec0942fa0\n');
});
