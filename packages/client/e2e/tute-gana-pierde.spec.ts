import { expect, test, type Page } from '@playwright/test';
import { abrirJuego, elegir } from './menu';

async function empezar(page: Page, query: string, limite = 6, cabron: 3 | 4 | null = null) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'tuteGanaPierde');
  if (cabron !== null) {
    await elegir(page.getByTestId('tute-gana-pierde-reglas-cabron'));
    await elegir(page.getByTestId(`tute-gana-pierde-jugadores-${cabron}`));
  }
  if (limite !== 6) await elegir(page.getByTestId(`tute-gana-pierde-limite-${limite}`));
  await page.getByTestId('empezar').click();
}

/** Las cartas se solapan: se tocan por la esquina visible. */
const ESQUINA = { position: { x: 6, y: 6 } };
const mano = (page: Page) => page.locator('[data-testid="mano"] .carta-mano');
const jugables = (page: Page) => page.locator('[data-testid="mano"] .carta-mano.jugable');

/** Juega la primera carta permitida hasta que sale el resumen de la mano (o el fin). */
async function hastaElResumen(page: Page) {
  for (let i = 0; i < 200; i++) {
    await page
      .locator('.carta-mano.jugable, [data-testid="panel-mano"], [data-testid="fin"]')
      .first()
      .waitFor({ timeout: 30_000 });
    if (await page.getByTestId('panel-mano').isVisible()) return;
    if (await page.getByTestId('fin').isVisible()) return;
    await jugables(page)
      .first()
      .click(ESQUINA)
      .then(() => page.getByTestId('mesa').click())
      .catch(() => {});
  }
}

test('empieza sin triunfo y el resumen dice quién se queda en medio', async ({ page }) => {
  test.setTimeout(300_000);
  await empezar(page, 'rapido&semilla=gana-pierde-mano');
  await expect(mano(page)).toHaveCount(12);
  await expect(page.getByTestId('triunfo-gana-pierde')).toContainText('Sin triunfo');
  await expect(page.getByTestId('asiento-1')).toContainText('0 tantos');
  await page.screenshot({
    path: `test-results/gana-pierde-mesa-${page.viewportSize()!.width}.png`,
  });
  await hastaElResumen(page);
  await expect(page.getByTestId('resumen-tute-gana-pierde')).toBeVisible();
  await expect(page.getByTestId('resumen-medio')).toContainText('penalización');
  // Los tantos de los tres suman 130 con los cantes de 40 y 20 que haya habido.
  const tantos = await Promise.all(
    [0, 1, 2].map(async (i) => Number(await page.getByTestId(`tantos-${i}`).textContent())),
  );
  expect((tantos.reduce((s, t) => s + t, 0) - 130) % 20).toBe(0);
  await page.screenshot({
    path: `test-results/gana-pierde-resumen-${page.viewportSize()!.width}.png`,
  });
  await page.getByTestId('siguiente-mano').click();
  await expect(page.getByTestId('panel-mano')).toBeHidden();
  await expect(mano(page)).toHaveCount(12);
  await expect(page.getByTestId('triunfo-gana-pierde')).toContainText('Sin triunfo');
});

test('partida de Tute gana-pierde completa a 3 penalizaciones contra la IA', async ({ page }) => {
  test.setTimeout(900_000);
  await empezar(page, 'rapido&semilla=gana-pierde-completa', 3);
  for (let i = 0; i < 60 && !(await page.getByTestId('fin').isVisible()); i++) {
    await hastaElResumen(page);
    if (await page.getByTestId('panel-mano').isVisible()) {
      await page.getByTestId('siguiente-mano').click();
    }
  }
  const fin = page.getByTestId('fin');
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('resumen-tute-gana-pierde')).toBeVisible();
  await expect(fin.getByTestId('penalizaciones-tute-gana-pierde')).toBeVisible();
  await expect(fin.getByTestId('penalizaciones-fin-2')).toHaveText('3');
  await expect(fin.getByTestId('fin-tute-gana-pierde')).toBeVisible();
  await page.waitForFunction(() => document.getAnimations().length === 0);
  await page.screenshot({ path: `test-results/gana-pierde-fin-${page.viewportSize()!.width}.png` });
});

test('al recargar una partida de Tute gana-pierde se continúa con la misma mano', async ({
  page,
}) => {
  await empezar(page, 'semilla=gana-pierde-retomar');
  await expect(mano(page)).toHaveCount(12);
  const antes = await mano(page).evaluateAll((els) => els.map((e) => e.getAttribute('data-carta')));
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(mano(page)).toHaveCount(12);
  for (const c of antes) await expect(page.locator(`.carta-mano[data-carta="${c}"]`)).toBeVisible();
});

test('el Tute gana-pierde entra en 360 × 640 sin scroll horizontal', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=gana-pierde-pequena');
  await expect(mano(page)).toHaveCount(12);
  await page.waitForFunction(() => document.getAnimations().length === 0);
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await expect(mano(page).first()).toBeInViewport({ ratio: 0.9 });
  await expect(mano(page).last()).toBeInViewport({ ratio: 0.9 });
  await page.screenshot({ path: 'test-results/gana-pierde-360.png' });
});

test('la guía explica el triunfo, los cantes y la penalización', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'tuteGanaPierde');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('El triunfo y los cantes');
  await expect(guia).toContainText('Quién se lleva la penalización');
});

test('partida del Tute cabrón de 4 a 3 penalizaciones, con las bazas y el motivo', async ({
  page,
}) => {
  test.setTimeout(900_000);
  await empezar(page, 'rapido&semilla=cabron-4', 3, 4);
  await expect(mano(page)).toHaveCount(10);
  await expect(page.getByTestId('asiento-3')).toContainText('0 bazas');
  await hastaElResumen(page);
  const resumen = page.getByTestId('resumen-tute-gana-pierde');
  await expect(resumen).toBeVisible();
  // Las bazas de los cuatro suman 10 y el aviso da el motivo de la penalización.
  const bazas = await Promise.all(
    [0, 1, 2, 3].map(async (i) => Number(await page.getByTestId(`bazas-${i}`).textContent())),
  );
  expect(bazas.reduce((s, b) => s + b, 0)).toBe(10);
  await expect(page.getByTestId('resumen-medio')).toContainText(
    /ninguna baza|pasa(s|n)? de 100|en medio/,
  );
  await page.screenshot({
    path: `test-results/cabron-resumen-${page.viewportSize()!.width}.png`,
  });
  for (let i = 0; i < 80 && !(await page.getByTestId('fin').isVisible()); i++) {
    if (await page.getByTestId('panel-mano').isVisible()) {
      await page.getByTestId('siguiente-mano').click();
    }
    await hastaElResumen(page);
  }
  const fin = page.getByTestId('fin');
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('penalizaciones-fin-3')).toBeVisible();
  await page.screenshot({ path: `test-results/cabron-fin-${page.viewportSize()!.width}.png` });
});

test('las opciones del Tute cabrón: los jugadores solo con sus reglas, y la búsqueda', async ({
  page,
}) => {
  await page.goto('./?rapido');
  await page.getByTestId('buscar').fill('cabrón');
  await expect(page.getByTestId('juego-tuteGanaPierde')).toBeVisible();
  await abrirJuego(page, 'tuteGanaPierde');
  await expect(page.getByTestId('tute-gana-pierde-jugadores-4')).toHaveCount(0);
  await elegir(page.getByTestId('tute-gana-pierde-reglas-cabron'));
  await expect(page.getByTestId('tute-gana-pierde-jugadores-4')).toHaveCount(1);
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await page.screenshot({ path: `test-results/cabron-opciones-${page.viewportSize()!.width}.png` });
  await page.getByTestId('ver-ayuda').click();
  await expect(page.getByTestId('como-se-juega')).toContainText('Variante: el Tute cabrón');
});
