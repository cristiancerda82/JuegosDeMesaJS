import { expect, test, type Browser, type Page } from '@playwright/test';
import { LINEAS_MOLINO } from '@juegos/engine';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Molino (spec juego-molino y mesa-cliente).

const punto = (page: Page, p: number) => page.getByTestId(`tablero-molino-${p}`);

async function empezar(page: Page, query = 'rapido', facil = false) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'molino');
  if (facil) await elegir(page.getByTestId('nivel-ia').locator('input[value="facil"]'));
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('tablero-molino')).toBeVisible();
}

/** Dueño de cada punto según la mesa. */
async function puntos(page: Page): Promise<(number | null)[]> {
  return page.evaluate(() =>
    Array.from({ length: 24 }, (_, p) => {
      const f = document.querySelector(`[data-testid="ficha-${p}"]`);
      return f ? Number(f.getAttribute('data-color')) : null;
    }),
  );
}

/** Espera a que el jugador pueda tocar algún punto, o a que termine la partida. */
async function esperar(page: Page): Promise<'turno' | 'fin'> {
  const jugable = page.locator('[data-testid="tablero-molino"] .punto.jugable').first();
  const fin = page.getByTestId('fin');
  await jugable.or(fin).first().waitFor({ timeout: 30_000 });
  return (await fin.isVisible()) ? 'fin' : 'turno';
}

/** Una jugada sencilla: quitar si toca, cerrar un molino si se puede, o la primera posible. */
async function jugar(page: Page) {
  const jugables = page.locator('[data-testid="tablero-molino"] .punto.jugable');
  const p = await puntos(page);
  const indices = await jugables.evaluateAll((els) =>
    els.map((el) => Number(el.getAttribute('data-punto'))),
  );
  const completa = (duenio: number) =>
    indices.find(
      (i) =>
        p[i] === null &&
        LINEAS_MOLINO.some(
          (l) => l.includes(i) && l.filter((q) => q !== i).every((q) => p[q] === duenio),
        ),
    );
  // Cerrar un molino propio y, si no, tapar uno del rival (al poner).
  const cierra = completa(0) ?? completa(1);
  const antes = JSON.stringify(p);
  await punto(page, cierra ?? indices[0]!).click();
  // Si se ha elegido una ficha para mover, ahora se toca un destino.
  if (await page.getByTestId('turno').filter({ hasText: 'Elige' }).isVisible()) {
    const destinos = page.locator(
      '[data-testid="tablero-molino"] .punto.jugable:not(:has(.pieza))',
    );
    await destinos.first().click();
  }
  // La jugada cambia el tablero: hasta verlo, la mesa aún no se ha actualizado.
  await expect.poll(async () => JSON.stringify(await puntos(page))).not.toBe(antes);
}

test('el Molino está en la familia «Tablero» con su miniatura', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-tablero').click();
  await expect(page.getByTestId('juego-molino').getByTestId('miniatura-molino')).toBeVisible();
});

test('poner una ficha', async ({ page }) => {
  await empezar(page);
  await expect(page.getByTestId('por-poner-0')).toContainText('9');
  await expect(page.locator('[data-testid="tablero-molino"] .punto.jugable')).toHaveCount(24);
  await punto(page, 0).click();
  await expect(page.getByTestId('ficha-0')).toBeVisible();
  await expect(page.getByTestId('por-poner-0')).toContainText('8');
  await expect(page.getByTestId('turno')).toContainText('Tu turno', { timeout: 20_000 });
  await page.screenshot({ path: `test-results/molino-mesa-${page.viewportSize()!.width}.png` });
});

test('hacer molino, quitar y mover', async ({ page }) => {
  test.setTimeout(900_000);
  let quito = false;
  let movio = false;
  // Contra la IA fácil, con una estrategia sencilla: en alguna de estas partidas se hace molino.
  for (let partida = 0; partida < 10 && !(quito && movio); partida++) {
    await empezar(page, `rapido&semilla=molino-quitar-${partida}`, true);
    for (let i = 0; i < 200 && !(quito && movio); i++) {
      if ((await esperar(page)) === 'fin') break;
      if (await page.getByTestId('turno').filter({ hasText: 'Molino' }).isVisible()) {
        const antes = await page.getByTestId('quitadas-1').innerText();
        await page.locator('[data-testid="tablero-molino"] .punto.jugable').first().click();
        await expect(page.getByTestId('quitadas-1')).not.toHaveText(antes);
        quito = true;
        continue;
      }
      const moviendo = await page
        .getByTestId('turno')
        .filter({ hasText: /toca una ficha tuya|Te quedan/ })
        .isVisible();
      await jugar(page);
      if (moviendo) movio = true;
    }
    // Para la siguiente partida, se descarta la que queda a medias.
    if (!(quito && movio) && !(await page.getByTestId('fin').isVisible())) {
      await page.getByTestId('volver-menu').click();
      await page.getByRole('button', { name: 'Descartar' }).click();
    }
  }
  expect(quito).toBe(true);
  expect(movio).toBe(true);
});

test('partida completa de Molino', async ({ page }) => {
  test.setTimeout(900_000);
  await empezar(page, 'rapido&semilla=molino-partida');
  for (let i = 0; i < 400; i++) {
    if ((await esperar(page)) === 'fin') break;
    await jugar(page);
  }
  const fin = page.getByTestId('fin');
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('clasificacion-molino')).toContainText('fichas');
});

test('al recargar una partida de Molino se continúa en el mismo punto', async ({ page }) => {
  await empezar(page, 'semilla=molino-retomar');
  await punto(page, 5).click();
  await expect(page.getByTestId('turno')).toContainText('Tu turno', { timeout: 20_000 });
  const antes = await puntos(page);
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('ficha-5')).toBeVisible();
  expect(await puntos(page)).toEqual(antes);
});

test('el tablero del Molino cabe en 360 × 640, de pie y de lado', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=molino-pequena');
  for (const tam of [
    { width: 360, height: 640 },
    { width: 640, height: 360 },
  ]) {
    await page.setViewportSize(tam);
    const anchos = await page.evaluate(() => ({
      pagina: document.documentElement.scrollWidth,
      ventana: window.innerWidth,
    }));
    expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
    for (const p of [0, 2, 4, 6]) await expect(punto(page, p)).toBeInViewport();
    await page.screenshot({ path: `test-results/molino-${tam.width}x${tam.height}.png` });
  }
});

test('la guía explica el molino con su ejemplo', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'molino');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('El molino');
  await expect(guia.getByTestId('ejemplo-molino').getByTestId('tablero-ejemplo')).toBeVisible();
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Molino en red: el otro ve la ficha puesta', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'molino');
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) await expect(p.getByTestId('tablero-molino')).toBeVisible();
  const anaEmpieza = (await ana.getByTestId('turno').innerText()).startsWith('Tu turno');
  const [empieza, otro] = anaEmpieza ? [ana, luis] : [luis, ana];
  await punto(empieza, 7).click();
  await expect(otro.getByTestId('ficha-7')).toBeVisible();
});
