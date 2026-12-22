import { describe, expect, test } from 'vitest';
import {
  absoluta,
  datosEstructurados,
  escapar,
  haciaLaRaiz,
  MARCA_ANUNCIO,
  paginaHtml,
  type DatosPagina,
} from './plantilla';

const URL = 'https://ejemplo.test/juegos/';

const TUTE_EN: DatosPagina = {
  idioma: 'en',
  ruta: 'en/rules/tute/',
  titulo: 'How to play Tute',
  descripcion: 'The Spanish trick-taking game <with> “cantes”.',
  alternas: [
    { idioma: 'es', nombre: 'Español', ruta: 'reglas/tute/' },
    { idioma: 'en', nombre: 'English', ruta: 'en/rules/tute/' },
    { idioma: 'pt', nombre: 'Português', ruta: 'pt/regras/tute/' },
  ],
  migas: [
    { nombre: 'All the rules', ruta: 'en/rules/' },
    { nombre: 'Tute', ruta: 'en/rules/tute/' },
  ],
  cuerpo: `<section><h2>The goal</h2></section>${MARCA_ANUNCIO}<section><h2>Tips</h2></section>`,
  head: '<style>.x{}</style>',
  juego: 'tute',
  familia: { nombre: 'Trick-taking', juegos: [{ nombre: 'Brisca', ruta: 'en/rules/brisca/' }] },
  indice: { nombre: 'All the rules', ruta: 'en/rules/' },
  textos: {
    app: 'Card Games',
    jugarAhora: 'Play now',
    descargarApp: 'Get it on Google Play',
    todasLasReglas: 'All the rules',
    otrosDeLaFamilia: 'Other games in this family',
    idiomas: 'Language',
    inicio: 'Home',
  },
  urlPublica: URL,
  enlacePlay: 'https://play.google.com/store/apps/details?id=x',
};

test('caminos y direcciones', () => {
  expect(haciaLaRaiz('reglas/tute/')).toBe('../../');
  expect(haciaLaRaiz('en/rules/tute/')).toBe('../../../');
  expect(haciaLaRaiz('pt/regras/')).toBe('../../');
  expect(absoluta('en/rules/tute/', URL)).toBe('https://ejemplo.test/juegos/en/rules/tute/');
  expect(escapar(`<a href="x">'&'</a>`)).toBe(
    '&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;',
  );
});

describe('la página del Tute en inglés', () => {
  const html = paginaHtml(TUTE_EN);

  test('idioma, título, descripción y canonical', () => {
    expect(html).toContain('<html lang="en">');
    expect(html).toContain('<title>How to play Tute · Card Games</title>');
    expect(html).toContain(
      '<meta name="description" content="The Spanish trick-taking game &lt;with&gt; “cantes”.">',
    );
    expect(html).toContain(
      '<link rel="canonical" href="https://ejemplo.test/juegos/en/rules/tute/">',
    );
  });

  test('hreflang a los tres idiomas y x-default al inglés', () => {
    for (const [lang, ruta] of [
      ['es', 'reglas/tute/'],
      ['en', 'en/rules/tute/'],
      ['pt', 'pt/regras/tute/'],
      ['x-default', 'en/rules/tute/'],
    ]) {
      expect(html).toContain(`<link rel="alternate" hreflang="${lang}" href="${URL}${ruta}">`);
    }
  });

  test('datos estructurados válidos', () => {
    const bloques = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(
      (m) => JSON.parse(m[1]!) as { '@type': string },
    );
    expect(bloques.map((b) => b['@type'])).toEqual(['Article', 'BreadcrumbList']);
    expect(bloques).toEqual(datosEstructurados(TUTE_EN));
    const migas = bloques[1] as unknown as { itemListElement: { item: string; name: string }[] };
    expect(migas.itemListElement.map((m) => [m.name, m.item])).toEqual([
      ['Home', URL],
      ['All the rules', `${URL}en/rules/`],
      ['Tute', `${URL}en/rules/tute/`],
    ]);
  });

  test('enlaces relativos: jugar, idiomas, migas, familia e índice', () => {
    expect(html).toContain('href="../../../?juego=tute&amp;idioma=en"');
    expect(html).toContain('href="https://play.google.com/store/apps/details?id=x"');
    expect(html).toContain('<a lang="es" hreflang="es" href="../../../reglas/tute/">Español</a>');
    expect(html).toContain('<span lang="en" aria-current="true">English</span>');
    expect(html).toContain('<li><a href="../../../en/rules/">All the rules</a></li>');
    expect(html).toContain('<li aria-current="page">Tute</li>');
    expect(html).toContain('<li><a href="../../../en/rules/brisca/">Brisca</a></li>');
    expect(html).toContain('href="../../../reglas/estilos.css"');
  });

  test('sin AdSense no hay nada de Google ni marcas de anuncio', () => {
    expect(html).not.toContain('googlesyndication');
    expect(html).not.toContain('adsbygoogle');
    expect(html).not.toContain('data-anuncio');
    expect(html).not.toMatch(/<script>/);
  });
});

test('con ID de editor, el script; con bloque, también los huecos', () => {
  const solo = paginaHtml({ ...TUTE_EN, anuncios: { cliente: 'ca-pub-123' } });
  expect(solo).toContain(
    'src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-123"',
  );
  expect(solo).not.toContain('<ins');
  const conBloque = paginaHtml({ ...TUTE_EN, anuncios: { cliente: 'ca-pub-123', bloque: '456' } });
  expect(conBloque.match(/<ins class="adsbygoogle/g)).toHaveLength(1);
  expect(conBloque).toContain('data-ad-slot="456"');
});

test('el índice: sin «Jugar ahora» ni Article, y con otra dirección pública', () => {
  const html = paginaHtml({
    ...TUTE_EN,
    ruta: 'en/rules/',
    titulo: 'Rules of every game',
    juego: undefined,
    familia: undefined,
    migas: [{ nombre: 'Rules of every game', ruta: 'en/rules/' }],
    urlPublica: 'https://juegosdemesa.app/',
  });
  expect(html).not.toContain('jugar-ahora');
  expect(html).toContain('<link rel="canonical" href="https://juegosdemesa.app/en/rules/">');
  expect(html).toContain('<a class="marca" href="../../">');
  expect(html).not.toContain('"Article"');
});
