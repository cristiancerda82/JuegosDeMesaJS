import { expect, test } from '@playwright/test';
import type { IdJuego } from '../src/sesion/juegos';
import { abrirJuego, elegir } from './menu';

/**
 * En la app Android la página se dibuja por debajo de la barra de estado y de la de navegación
 * (spec app-android). Se simulan con las zonas del sistema (24 px arriba y 48 px abajo): la mesa
 * no puede salirse de la pantalla, o la mano queda debajo de la barra de navegación.
 */
test.use({ viewport: { width: 360, height: 760 }, isMobile: true, hasTouch: true });

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      const estilo = document.createElement('style');
      estilo.textContent =
        ':root { --zona-arriba: 24px !important; --zona-abajo: 48px !important; }';
      document.head.append(estilo);
    });
  });
});

for (const [juego, opcion] of [
  ['escoba', null],
  ['brisca', null],
  ['scopa', 'scopa-cuatro'],
  ['tute', 'tute-tres'],
  ['chinchon', null],
] as const satisfies readonly (readonly [IdJuego, string | null])[]) {
  test(`${juego}: con las barras del sistema, la mano entera queda por encima de la de navegación`, async ({
    page,
  }) => {
    await page.goto('./?rapido&semilla=barras');
    await abrirJuego(page, juego);
    if (opcion) await elegir(page.getByTestId(opcion));
    await page.getByTestId('empezar').click();
    const ultima = page.locator('.carta-mano').last();
    await expect(ultima).toBeVisible();
    const sobra = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    expect(sobra).toBeLessThanOrEqual(0);
    const caja = (await ultima.boundingBox())!;
    expect(caja.y + caja.height).toBeLessThanOrEqual(760 - 48);
  });
}

/**
 * Con el móvil de lado, la barra de navegación va a un costado (48 px a la derecha): las mesas
 * miden su anchura sin ella y ninguna carta queda debajo.
 */
test.describe('de lado', () => {
  test.use({ viewport: { width: 800, height: 360 } });

  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      document.addEventListener('DOMContentLoaded', () => {
        const estilo = document.createElement('style');
        estilo.textContent =
          ':root { --zona-arriba: 0px !important; --zona-abajo: 0px !important; --zona-derecha: 48px !important; }';
        document.head.append(estilo);
      });
    });
  });

  for (const juego of ['spider', 'klondike', 'freecell', 'escoba', 'culo'] as const) {
    test(`${juego}: ninguna carta queda debajo de la barra de navegación lateral`, async ({
      page,
    }) => {
      await page.goto('./?rapido&semilla=barras');
      await abrirJuego(page, juego);
      await page.getByTestId('empezar').click();
      await expect(page.locator('.carta').first()).toBeVisible();
      const derecha = await page
        .locator('.carta')
        .evaluateAll((cs) => Math.max(...cs.map((c) => c.getBoundingClientRect().right)));
      expect(derecha).toBeLessThanOrEqual(800 - 48);
    });
  }
});

/** Change mesas-movil: tamaños de las cartas con el móvil de lado y en vertical. */
test.describe('mesas en el móvil', () => {
  test.use({ viewport: { width: 800, height: 360 } });

  test('de lado, el Spider tiene cartas más pequeñas que en vertical y sus 10 columnas dentro', async ({
    page,
  }) => {
    await page.goto('./?rapido&semilla=lado');
    await abrirJuego(page, 'spider');
    await page.getByTestId('empezar').click();
    const columnas = page.locator('[data-testid^="c"][data-destino]');
    await expect(columnas).toHaveCount(10);
    const ultima = (await columnas.last().boundingBox())!;
    expect(ultima.x + ultima.width).toBeLessThanOrEqual(800);
    const ancho = (await page.locator('.carta').first().boundingBox())!.width;
    // En vertical con 800 px de ancho las cartas medirían 76 px.
    expect(ancho).toBeLessThan(64);
  });

  test('de lado, las cartas de la Escoba miden al menos 48 px y la página se desplaza', async ({
    page,
  }) => {
    await page.goto('./?rapido&semilla=lado');
    await abrirJuego(page, 'escoba');
    await page.getByTestId('empezar').click();
    const mano = (await page.locator('.carta-mano').first().boundingBox())!;
    expect(mano.width).toBeGreaterThanOrEqual(48);
    const ancho = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
    expect(ancho[0]).toBeLessThanOrEqual(ancho[1]!);
  });
});

test.describe('mesa central en vertical', () => {
  test.use({ viewport: { width: 390, height: 800 } });

  test('en la Brisca, la carta jugada es más grande que un reverso del rival', async ({ page }) => {
    await page.goto('./?rapido&semilla=lado');
    await abrirJuego(page, 'brisca');
    await page.getByTestId('empezar').click();
    await page.locator('.carta-mano.jugable').first().click();
    await page.getByTestId('mesa').click();
    const jugada = page.getByTestId('mesa').locator('[data-carta]').first();
    await expect(jugada).toBeVisible();
    const carta = (await jugada.boundingBox())!.width;
    const reverso = (await page.locator('.mano-rival .dorso').first().boundingBox())!.width;
    expect(carta).toBeGreaterThan(reverso * 1.5);
  });
});

test.describe('escritorio', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('las escalas del móvil no se aplican', async ({ page }) => {
    await page.goto('./?rapido');
    const escalas = await page.evaluate(() => {
      const s = getComputedStyle(document.documentElement);
      return [
        s.getPropertyValue('--escala-mesa').trim(),
        s.getPropertyValue('--escala-rival').trim(),
      ];
    });
    expect(escalas).toEqual(['1', '1']);
  });
});
