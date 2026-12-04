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
