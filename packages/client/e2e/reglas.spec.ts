import { expect, test } from '@playwright/test';
import { abrirJuego } from './menu';

// Páginas de reglas de la web (spec paginas-reglas, menu-juegos y mesa-cliente; change web-seo).

test.describe('sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('la página del Tute se lee entera, con sus ejemplos y la historia', async ({ page }) => {
    await page.goto('./reglas/tute/');
    await expect(page).toHaveTitle('Cómo se juega al Tute · Juegos de mesa');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('h1')).toHaveText('Cómo se juega al Tute');
    await expect(page.locator('main h2').first()).toHaveText('El objetivo');
    expect(await page.locator('main section.seccion').count()).toBeGreaterThan(5);
    // Las cartas de los ejemplos, dibujadas, con su descripción para los lectores de pantalla.
    expect(await page.locator('main svg.carta').count()).toBeGreaterThan(4);
    await expect(page.getByTestId('historia')).toHaveAttribute('open', '');
    await expect(page.getByTestId('historia')).toContainText('Un poco de historia');
    await expect(page.locator('script:not([type="application/ld+json"])')).toHaveCount(0);
    await page.screenshot({ path: `test-results/reglas-tute-${page.viewportSize()!.width}.png` });
  });

  test('las Damas en inglés, con sus metadatos', async ({ page }) => {
    await page.goto('./en/rules/draughts/');
    await expect(page.locator('h1')).toHaveText('How to play Draughts');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    const base = 'https://cristiancerda82.github.io/JuegosDeMesaJS/';
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `${base}en/rules/draughts/`,
    );
    for (const [lang, ruta] of [
      ['es', 'reglas/damas/'],
      ['en', 'en/rules/draughts/'],
      ['pt', 'pt/regras/damas/'],
      ['x-default', 'en/rules/draughts/'],
    ]) {
      await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveAttribute(
        'href',
        `${base}${ruta}`,
      );
    }
    const datos = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((s) =>
        s.map((e) => (JSON.parse(e.textContent!) as { '@type': string })['@type']),
      );
    expect(datos).toEqual(['Article', 'BreadcrumbList']);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
  });

  test('el índice en portugués, por familias, enlaza a cada juego', async ({ page }) => {
    await page.goto('./pt/regras/');
    await expect(page.locator('h1')).toHaveText('Regras de todos os jogos');
    expect(await page.getByTestId('familia-indice').count()).toBe(10);
    await page.getByRole('link', { name: 'Damas', exact: true }).click();
    await expect(page).toHaveURL(/\/pt\/regras\/damas\/$/);
    await expect(page.locator('h1')).toHaveText('Como jogar Damas');
    await page.getByTestId('todas-las-reglas').click();
    await expect(page).toHaveURL(/\/pt\/regras\/$/);
  });

  test('la página no se desplaza de lado en 360 px', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    for (const ruta of ['reglas/bridge/', 'reglas/damas/', 'en/rules/']) {
      await page.goto(`./${ruta}`);
      const anchos = await page.evaluate(() => ({
        pagina: document.documentElement.scrollWidth,
        ventana: window.innerWidth,
      }));
      expect(anchos.pagina, ruta).toBeLessThanOrEqual(anchos.ventana);
    }
  });

  test('sitemap.xml y robots.txt', async ({ page }) => {
    const sitemap = await (await page.request.get('./sitemap.xml')).text();
    expect(sitemap.match(/<url>/g)!.length).toBeGreaterThan(300);
    expect(sitemap).toContain('/reglas/tute/</loc>');
    expect(sitemap).toContain('hreflang="pt"');
    const robots = await (await page.request.get('./robots.txt')).text();
    expect(robots).toContain(
      'Sitemap: https://cristiancerda82.github.io/JuegosDeMesaJS/sitemap.xml',
    );
    // Sin ID de editor no hay ads.txt (el servidor de pruebas responde con la app a lo que no existe).
    expect(await (await page.request.get('./ads.txt')).text()).not.toContain('google.com');
  });
});

test('«Jugar ahora» abre las opciones del juego en el idioma de la página', async ({ page }) => {
  await page.goto('./en/rules/plakoto/');
  await page.getByTestId('jugar-ahora').first().click();
  await expect(page.locator('h1')).toContainText('Plakoto');
  await expect(page.getByTestId('empezar')).toBeVisible();
  await expect(page.getByTestId('ver-ayuda')).toBeVisible();
  // En inglés, y la dirección sin `?juego=`.
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  expect(new URL(page.url()).searchParams.has('juego')).toBe(false);
});

test('un juego que no existe abre el menú', async ({ page }) => {
  await page.goto('./?juego=no-existe&rapido');
  await expect(page.getByTestId('familia-tablero')).toBeVisible();
  expect(new URL(page.url()).searchParams.has('juego')).toBe(false);
});

test('la guía enlaza a su página en la web', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'damas');
  await page.getByTestId('ver-ayuda').click();
  await expect(page.getByTestId('reglas-en-la-web')).toHaveAttribute(
    'href',
    'https://cristiancerda82.github.io/JuegosDeMesaJS/reglas/damas/',
  );
  await page.getByTestId('cerrar-ayuda').click();
});
