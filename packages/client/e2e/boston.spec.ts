import { expect, test, type Page } from '@playwright/test';
import { abrirJuego, elegir } from './menu';
import { boston, crearAzar, iaBostonBasica, type EstadoBoston } from '@juegos/engine';

async function empezar(page: Page, query: string, manos = 8) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'boston');
  await elegir(page.getByTestId(`boston-manos-${manos}`));
  await page.getByTestId('empezar').click();
}

/** Las cartas se solapan: se tocan por la esquina visible. */
const ESQUINA = { position: { x: 6, y: 6 } };
const mano = (page: Page) => page.locator('[data-testid="mano"] .carta-mano');
const PARADA =
  '.carta-mano.jugable, [data-testid^="hablar-"], [data-testid="panel-mano"], [data-testid="fin"]';

/**
 * Juega hasta el resumen de la mano o el fin: al hablar dice `dicho` si puede (si no, pasa) y
 * juega siempre la primera carta jugable.
 */
async function hastaElResumen(page: Page, dicho: 'pido' | 'paso' = 'paso') {
  for (let pasos = 0; pasos < 400; pasos++) {
    await page.locator(PARADA).first().waitFor({ timeout: 30_000 });
    if (await page.getByTestId('panel-mano').isVisible()) return;
    if (await page.getByTestId('fin').isVisible()) return;
    if (await page.getByTestId('hablar-paso').isVisible()) {
      const boton = page.getByTestId(`hablar-${dicho}`);
      await ((await boton.isVisible()) ? boton : page.getByTestId('hablar-paso')).click();
      continue;
    }
    await page
      .locator('.carta-mano.jugable')
      .first()
      .click(ESQUINA)
      .then(() => page.getByTestId('mesa').click())
      .catch(() => {});
  }
}

test('hablar, jugar la mano y el resumen con las bazas y las fichas', async ({ page }) => {
  test.setTimeout(300_000);
  await empezar(page, 'rapido&semilla=boston-mano');
  await expect(mano(page)).toHaveCount(13);
  await expect(page.getByTestId('plato')).toHaveText('Plato: 20');
  await expect(page.getByTestId('triunfo-boston')).toBeVisible();
  await expect(page.getByTestId('el-boston')).toContainText('Boston:');
  for (const d of ['paso', 'pido', 'independencia']) {
    await expect(page.getByTestId(`hablar-${d}`)).toBeVisible();
  }
  await expect(page.getByTestId('hablar-sostengo')).toHaveCount(0);
  await page.screenshot({ path: `test-results/boston-mesa-${page.viewportSize()!.width}.png` });
  await page.getByTestId('hablar-pido').click();
  await expect(page.getByTestId('contrato')).toContainText('Pides 5 bazas');
  await hastaElResumen(page);
  const resumen = page.getByTestId('panel-mano');
  await expect(resumen.getByTestId('resumen-boston')).toBeVisible();
  await expect(resumen.getByTestId('resumen-contrato')).toContainText('bazas de 5');
  await page.screenshot({ path: `test-results/boston-resumen-${page.viewportSize()!.width}.png` });
  await page.getByTestId('siguiente-mano').click();
  await expect(page.getByTestId('mano-boston')).toHaveText('Mano 2 de 8');
});

test('si todos pasan, se vuelve a repartir', async ({ page }) => {
  // Una semilla en la que, si el jugador pasa, la IA normal también pasa con las tres manos.
  let semilla = '';
  for (let i = 0; i < 300 && semilla === ''; i++) {
    const r = boston.crear({ manos: 8 }, `boston-pasan-${i}`);
    if (!r.ok) continue;
    let e: EstadoBoston = boston.transicion(r.valor, 0, { tipo: 'paso' });
    while (e.fase === 'hablar' && e.repartos === 0) {
      const d = iaBostonBasica.decidir(
        boston.vistaDe(e, e.turno),
        boston.accionesLegales(e, e.turno),
        crearAzar('x'),
      );
      e = boston.transicion(e, e.turno, d.accion);
    }
    if (e.repartos === 1) semilla = `boston-pasan-${i}`;
  }
  expect(semilla).not.toBe('');
  await empezar(page, `rapido&semilla=${semilla}`);
  const antes = await mano(page).evaluateAll((els) => els.map((e) => e.getAttribute('data-carta')));
  await page.getByTestId('hablar-paso').click();
  await expect(page.getByTestId('aviso')).toContainText('se vuelve a repartir');
  await expect(page.getByTestId('hablar-pido')).toBeVisible();
  await expect(page.getByTestId('mano-boston')).toHaveText('Mano 1 de 8');
  await expect(page.getByTestId('plato')).toHaveText('Plato: 20');
  const despues = await mano(page).evaluateAll((els) =>
    els.map((e) => e.getAttribute('data-carta')),
  );
  expect(despues.sort()).not.toEqual(antes.sort());
});

test('partida de Boston completa a 4 manos', async ({ page }) => {
  test.setTimeout(1_200_000);
  await empezar(page, 'rapido&semilla=boston-partida', 4);
  for (let i = 0; i < 20 && !(await page.getByTestId('fin').isVisible()); i++) {
    await hastaElResumen(page, 'pido');
    if (await page.getByTestId('panel-mano').isVisible()) {
      await page.getByTestId('siguiente-mano').click();
    }
  }
  const fin = page.getByTestId('fin');
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('clasificacion-boston')).toBeVisible();
  await expect(fin.getByTestId('resumen-boston')).toBeVisible();
  await page.waitForFunction(() => document.getAnimations().length === 0);
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await page.screenshot({ path: `test-results/boston-fin-${page.viewportSize()!.width}.png` });
});

test('al recargar una partida de Boston se continúa con la misma mano', async ({ page }) => {
  await empezar(page, 'semilla=boston-retomar');
  await expect(mano(page)).toHaveCount(13);
  const antes = await mano(page).evaluateAll((els) => els.map((e) => e.getAttribute('data-carta')));
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  for (const c of antes) await expect(page.locator(`.carta-mano[data-carta="${c}"]`)).toBeVisible();
});

test('el Boston entra en 360 × 640 sin scroll horizontal', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=boston-pequena');
  await expect(mano(page)).toHaveCount(13);
  await page.waitForFunction(() => document.getAnimations().length === 0);
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await expect(page.getByTestId('hablar-independencia')).toBeInViewport();
  await page.screenshot({ path: 'test-results/boston-360.png' });
});

test('la guía explica el boston, el hablar y las fichas', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'boston');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('El boston');
  await expect(guia).toContainText('Hablar');
  await expect(guia).toContainText('Las fichas');
});
