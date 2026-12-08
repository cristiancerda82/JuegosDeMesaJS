import { expect, test, type Browser, type Page } from '@playwright/test';
import { CONFIG_ELEUSIS_POR_DEFECTO, cumpleEleusis, eleusis, VERSION_MOTOR } from '@juegos/engine';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Eleusis (spec juego-eleusis y mesa-cliente).

async function empezar(page: Page, query = 'rapido', opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'eleusis');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('mano')).toBeVisible();
}

/** Deja guardada una partida recién empezada con esa semilla y la abre: se sabe la regla. */
async function abrirGuardada(page: Page, semilla: string) {
  const r = eleusis.crear(CONFIG_ELEUSIS_POR_DEFECTO, semilla);
  if (!r.ok) throw new Error(r.error);
  await page.goto('./?rapido');
  await page.evaluate((g) => localStorage.setItem('juegos-de-mesa/partida', JSON.stringify(g)), {
    version: 1,
    motor: VERSION_MOTOR,
    juego: 'eleusis',
    config: CONFIG_ELEUSIS_POR_DEFECTO,
    semilla,
    jugadas: [],
    tiempoMs: 0,
    nivel: 'normal',
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('mano')).toBeVisible();
  return r.valor;
}

test('el Eleusis está en «Descarte»', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-descarte').click();
  await expect(page.getByTestId('juego-eleusis')).toBeVisible();
});

test('una carta correcta va a la fila', async ({ page }) => {
  const e = await abrirGuardada(page, 'e2e-eleusis-bien');
  const anterior = e.fila[0]!.carta;
  const buena = e.manos[0]!.find((c) => cumpleEleusis(e.regla, anterior, c))!;
  await page.getByTestId(`mano-${buena}`).first().click();
  await expect(page.getByTestId('posicion-1').locator('.carta-fila')).toHaveAttribute(
    'data-carta',
    buena,
  );
  await page.screenshot({ path: `test-results/eleusis-mesa-${page.viewportSize()!.width}.png` });
});

test('una carta rechazada queda debajo y se roban 2', async ({ page }) => {
  const e = await abrirGuardada(page, 'e2e-eleusis-mal');
  const anterior = e.fila[0]!.carta;
  const mala = e.manos[0]!.find((c) => !cumpleEleusis(e.regla, anterior, c))!;
  await page.getByTestId(`mano-${mala}`).first().click();
  await expect(page.getByTestId('rechazada-0-0')).toHaveAttribute('data-carta', mala);
  await expect(page.getByTestId('mano').locator('.carta-mano')).toHaveCount(13);
});

test('«No tengo jugada»', async ({ page }) => {
  await abrirGuardada(page, 'e2e-eleusis-sin');
  await page.getByTestId('sin-jugada').click();
  await expect(page.getByTestId('aviso')).toContainText(/jugada/);
});

test('adivinar la regla acaba la ronda y la desvela', async ({ page }) => {
  const e = await abrirGuardada(page, 'e2e-eleusis-adivinar');
  await page.getByTestId('adivinar').click();
  await expect(page.getByTestId('lista-reglas').getByRole('button')).toHaveCount(9);
  await page.getByTestId(`regla-${e.regla}`).click();
  const panel = page.getByTestId('panel-mano');
  await expect(panel).toBeVisible();
  await expect(panel.getByTestId('regla-desvelada')).toBeVisible();
  await expect(panel.getByTestId('resumen-0')).toContainText('0');
  await page.getByTestId('siguiente-mano').click();
  await expect(page.getByTestId('ronda')).toContainText('Ronda 2 de 3');
});

test('con todas las reglas, la lista tiene las 16', async ({ page }) => {
  await empezar(page, 'rapido&semilla=eleusis-todas', (p) =>
    elegir(p.getByTestId('eleusis-reglas-todas')),
  );
  await page.getByTestId('adivinar').click();
  await expect(page.getByTestId('lista-reglas').locator('.regla')).toHaveCount(16);
  await page.getByTestId('cancelar').click();
  await expect(page.getByTestId('lista-reglas')).toHaveCount(0);
});

test('una partida completa a 2', async ({ page }) => {
  test.setTimeout(600_000);
  await empezar(page, 'rapido&semilla=eleusis-partida', (p) =>
    elegir(p.getByTestId('eleusis-jugadores-2')),
  );
  const fin = page.getByTestId('fin');
  for (let i = 0; i < 400 && !(await fin.isVisible()); i++) {
    const siguiente = page.getByTestId('siguiente-mano');
    const adivinar = page.getByTestId('adivinar');
    await siguiente.or(adivinar).or(fin).first().waitFor({ timeout: 30_000 });
    if (await fin.isVisible()) break;
    if (await siguiente.isVisible()) {
      await siguiente.click();
      continue;
    }
    // Adivina la primera regla que no esté descartada: acaba la ronda en pocos turnos.
    await adivinar.click();
    await page.getByTestId('lista-reglas').locator('.regla:not(:disabled)').first().click();
  }
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('tabla-eleusis')).toBeVisible();
});

test('al recargar una partida de Eleusis se continúa en el mismo punto', async ({ page }) => {
  await empezar(page, 'semilla=eleusis-retomar');
  await page.getByTestId('mano').locator('.carta-mano').first().click();
  await expect(page.getByTestId('aviso')).toBeVisible();
  const fila = await page
    .getByTestId('fila')
    .locator('[data-carta]')
    .evaluateAll((els) => els.map((e) => e.getAttribute('data-carta')));
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect
    .poll(() =>
      page
        .getByTestId('fila')
        .locator('[data-carta]')
        .evaluateAll((els) => els.map((e) => e.getAttribute('data-carta')))
        .then((cartas) => cartas.slice(0, fila.length)),
    )
    .toEqual(fila);
});

test('la mesa del Eleusis cabe en 360 × 640', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=eleusis-pequena', (p) =>
    elegir(p.getByTestId('eleusis-jugadores-6')),
  );
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await expect(page.getByTestId('fila')).toBeInViewport();
  await page.screenshot({ path: 'test-results/eleusis-360.png' });
});

test('la guía explica cómo deducir la regla con su ejemplo', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'eleusis');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Deducir la regla');
  await expect(guia.getByTestId('ejemplo-deducir')).toContainText('Sigue siendo posible');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Eleusis en red: el otro ve la carta jugada', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'eleusis');
  await elegir(ana.getByTestId('eleusis-jugadores-2'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) await expect(p.getByTestId('mano')).toBeVisible();
  const anaEmpieza = await ana.getByTestId('sin-jugada').isVisible();
  const [empieza, otro] = anaEmpieza ? [ana, luis] : [luis, ana];
  await empieza.getByTestId('mano').locator('.carta-mano').first().click();
  await expect(otro.getByTestId('aviso')).toBeVisible();
});
