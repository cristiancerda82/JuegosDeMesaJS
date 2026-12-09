import { expect, test, type Browser, type Page } from '@playwright/test';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Omaha (spec juego-omaha y mesa-cliente).

async function empezar(page: Page, query: string, opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'omaha');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('mano')).toBeVisible();
}

const dos = (p: Page) => elegir(p.getByTestId('omaha-jugadores-2'));

/** Espera a que le toque al jugador, termine la mano o la partida. */
async function esperar(page: Page) {
  await page
    .locator('[data-testid="fin"], [data-testid="siguiente-mano"], [data-testid="retirarse"]')
    .first()
    .waitFor({ timeout: 30_000 });
}

test('el Omaha está en «Envite y apuestas»', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-envite').click();
  await expect(page.getByTestId('juego-omaha')).toBeVisible();
});

test('empieza con 4 cartas y el límite del bote', async ({ page }) => {
  await empezar(page, 'rapido&semilla=omaha-empezar', dos);
  await expect(page.locator('[data-testid="mano"] [data-carta]')).toHaveCount(4);
  await expect(page.getByTestId('limite-bote')).toBeVisible();
  await page.screenshot({ path: `test-results/omaha-mesa-${page.viewportSize()!.width}.png` });
});

test('con el límite del bote, ni el atajo de todo pasa del bote', async ({ page }) => {
  await empezar(page, 'rapido&semilla=omaha-bote', dos);
  // Con 1/2 y 2 jugadores, habla el botón: igualar 1 y subir el bote (4) deja la apuesta en 6.
  await page.getByTestId('atajo-bote').click();
  await expect(page.getByTestId('subir')).toHaveText('Subir a 6');
  await page.getByTestId('atajo-allin').click();
  await expect(page.getByTestId('subir')).toHaveText('Subir a 6');
});

test('sin límite, el atajo de todo pone todas las fichas', async ({ page }) => {
  await empezar(page, 'rapido&semilla=omaha-sin', async (p) => {
    await dos(p);
    await elegir(p.getByTestId('omaha-limite-sin'));
  });
  await page.getByTestId('atajo-allin').click();
  await expect(page.getByTestId('subir')).toHaveText('Subir a 100');
});

test('el resumen del showdown atenúa las dos cartas que no se usan', async ({ page }) => {
  test.setTimeout(180_000);
  await empezar(page, 'rapido&semilla=omaha-showdown', dos);
  const panel = page.getByTestId('panel-mano');
  for (let manos = 0; manos < 15; manos++) {
    // Iguala o pasa hasta el final de la mano.
    for (let i = 0; i < 20 && !(await panel.isVisible()); i++) {
      await esperar(page);
      if (await panel.isVisible()) break;
      if (await page.getByTestId('pasar').isVisible()) await page.getByTestId('pasar').click();
      else if (await page.getByTestId('igualar').isVisible())
        await page.getByTestId('igualar').click();
    }
    await expect(panel).toBeVisible();
    if ((await panel.locator('[data-usada="false"]').count()) > 0) break;
    await page.getByTestId('siguiente-mano').click();
  }
  await expect(panel.locator('[data-usada="false"]').first()).toBeVisible();
  const enseñada = panel.locator('[data-testid^="ensenada-"]').first();
  await expect(enseñada.locator('[data-usada="true"]')).toHaveCount(2);
  await expect(enseñada.locator('[data-usada="false"]')).toHaveCount(2);
  await page.screenshot({ path: `test-results/omaha-resumen-${page.viewportSize()!.width}.png` });
});

test('partida de Omaha completa contra la IA', async ({ page }) => {
  test.setTimeout(300_000);
  await empezar(page, 'rapido&semilla=omaha-completa', dos);
  const fin = page.getByTestId('fin');
  for (let paso = 0; paso < 2_000; paso++) {
    await esperar(page);
    if (await fin.isVisible()) break;
    if (await page.getByTestId('siguiente-mano').isVisible()) {
      await page.getByTestId('siguiente-mano').click();
    } else if (await page.getByTestId('subir').isVisible()) {
      await page.getByTestId('atajo-allin').click();
      await page.getByTestId('subir').click();
    } else if (await page.getByTestId('igualar').isVisible()) {
      await page.getByTestId('igualar').click();
    } else {
      await page.getByTestId('pasar').click();
    }
  }
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('clasificacion-omaha')).toBeVisible();
});

test('al recargar una partida de Omaha se continúa con la misma mano', async ({ page }) => {
  await empezar(page, 'semilla=omaha-retomar', dos);
  const antes = await page
    .locator('[data-testid="mano"] [data-carta]')
    .evaluateAll((els) => els.map((e) => e.getAttribute('data-carta')));
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  for (const c of antes) {
    await expect(page.locator(`[data-testid="mano"] [data-carta="${c}"]`)).toBeVisible();
  }
});

test('el Omaha de 6 entra en 360 × 640 sin scroll horizontal', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'rapido&semilla=omaha-pequena', (p) =>
    elegir(p.getByTestId('omaha-jugadores-6')),
  );
  await esperar(page);
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await expect(page.locator('[data-testid="mano"] [data-carta]').last()).toBeInViewport();
  await page.screenshot({ path: 'test-results/omaha6-360.png' });
});

test('la guía explica la regla de dos y tres con su ejemplo', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'omaha');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Dos propias y tres comunes');
  await expect(guia.getByTestId('ejemplo-limite')).toContainText('hasta 400 en total');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Omaha en red: lo que apuesta uno lo ve el otro', async ({ browser }) => {
  test.setTimeout(120_000);
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'omaha');
  await elegir(ana.getByTestId('omaha-jugadores-2'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis])
    await expect(p.locator('[data-testid="mano"] [data-carta]')).toHaveCount(4);
  // Con 2 jugadores, Ana tiene el botón y habla primero: iguala, y Luis lo ve.
  await ana.getByTestId('igualar').click();
  await expect(luis.getByTestId('apuesta-0')).toHaveText('apuesta 2');
});
