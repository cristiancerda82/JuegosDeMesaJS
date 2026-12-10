import { expect, test, type Page } from '@playwright/test';
import { abrirJuego, elegir } from './menu';

async function empezar(page: Page, query: string, opciones: ('al-reves' | 'ciegas')[]) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'brisca');
  for (const o of opciones) await elegir(page.getByTestId(`brisca-${o}`));
  await page.getByTestId('empezar').click();
}

/** Juega a ciegas tocando la primera carta boca abajo hasta el fin. */
async function jugarACiegas(page: Page) {
  const fin = page.getByTestId('fin');
  for (let jugadas = 0; jugadas < 200; jugadas++) {
    await page.locator('[data-testid^="ciega-"]:enabled, [data-testid="fin"]').first().waitFor();
    if (await fin.isVisible()) return;
    await page.locator('[data-testid^="ciega-"]:enabled').first().click();
  }
  throw new Error('La Brisca a ciegas no terminó');
}

/** Juega tocando una carta jugable y la mesa, hasta el fin. */
async function jugar(page: Page) {
  const fin = page.getByTestId('fin');
  for (let jugadas = 0; jugadas < 200; jugadas++) {
    await page.locator('.carta-mano.jugable, [data-testid="fin"]').first().waitFor();
    if (await fin.isVisible()) return;
    await page.locator('.carta-mano.jugable').first().click();
    await page.getByTestId('mesa').click();
  }
  throw new Error('La partida de Brisca no terminó');
}

test('Brisca a ciegas: la mano boca abajo, tocar una carta la juega, hasta el final', async ({
  page,
}) => {
  await empezar(page, 'rapido&semilla=ciegas-e2e', ['ciegas']);
  await expect(page.getByTestId('brisca-ciegas-aviso')).toBeVisible();
  await expect(page.locator('.carta-mano')).toHaveCount(0);
  const ciegas = page.locator('[data-testid^="ciega-"]');
  await expect(ciegas).toHaveCount(3);
  await expect(page.locator('[data-carta]')).toHaveCount(1); // solo la muestra
  await ciegas.first().click();
  await expect(page.getByTestId('mesa').locator('[data-carta]').first()).toBeVisible();
  await jugarACiegas(page);
  await expect(page.getByTestId('fin')).toContainText(/¡Has ganado!|Has perdido|Empate/);
});

test('Brisca al revés: gana quien menos tantos se lleva', async ({ page }) => {
  await empezar(page, 'rapido&semilla=reves-e2e', ['al-reves']);
  await expect(page.getByTestId('brisca-al-reves-aviso')).toBeVisible();
  await jugar(page);
  const fin = page.getByTestId('fin');
  await expect(fin.getByTestId('fin-al-reves')).toBeVisible();
  const mios = Number(await fin.getByTestId('puntos-0').textContent());
  const suyos = Number(await fin.getByTestId('puntos-1').textContent());
  expect(mios + suyos).toBe(120);
  await expect(fin).toContainText(
    mios < suyos ? '¡Has ganado!' : mios > suyos ? 'Has perdido' : 'Empate',
  );
});

test('las opciones, la búsqueda y la guía de las variantes', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('buscar').fill('ciegas');
  await expect(page.getByTestId('juego-brisca')).toBeVisible();
  await abrirJuego(page, 'brisca');
  await expect(page.locator('legend', { hasText: 'Cambio de la muestra' })).toHaveCount(1);
  await elegir(page.getByTestId('brisca-ciegas'));
  await expect(page.locator('legend', { hasText: 'Cambio de la muestra' })).toHaveCount(0);
  await expect(page.getByText('Arrastre al acabarse el mazo', { exact: true })).toBeHidden();
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Variantes: al revés y a ciegas');
  await expect(guia).toContainText('la única que pierde');
});

test('la Brisca de siempre sigue con la mano a la vista', async ({ page }) => {
  await empezar(page, 'semilla=normal-e2e', []);
  await expect(page.locator('.carta-mano')).toHaveCount(3);
  await expect(page.getByTestId('mano-ciega')).toHaveCount(0);
  await expect(page.getByTestId('brisca-al-reves-aviso')).toHaveCount(0);
});

test('la mesa a ciegas entra en 360 × 640', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=ciegas-360', ['ciegas', 'al-reves']);
  await expect(page.locator('[data-testid^="ciega-"]')).toHaveCount(3);
  await page.waitForFunction(() => document.getAnimations().length === 0);
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await page.screenshot({ path: 'test-results/brisca-ciegas-360.png' });
});
