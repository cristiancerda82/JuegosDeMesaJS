import { expect, test, type Browser, type Page } from '@playwright/test';
import { abrirJuego, elegirJuegoDeSala, empezarRed } from './menu';

// Reversi (spec juego-reversi, mesa-cliente y base-tablero).

/** Casilla por su nombre: «d3». */
const c = (nombre: string) => (Number(nombre[1]) - 1) * 8 + nombre.charCodeAt(0) - 97;
const casilla = (page: Page, nombre: string) => page.getByTestId(`tablero-reversi-${c(nombre)}`);
const fichas = (page: Page, asiento: number) => page.getByTestId(`fichas-${asiento}`);

async function empezar(page: Page, query = 'rapido') {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'reversi');
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('tablero-reversi')).toBeVisible();
}

test('el Reversi está en la familia «Tablero» con su miniatura', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-tablero').click();
  await expect(page.getByTestId('juego-reversi').getByTestId('miniatura-reversi')).toBeVisible();
});

test('poner en d3 voltea d4', async ({ page }) => {
  await empezar(page);
  await expect(page.locator('[data-testid="tablero-reversi"] .casilla.jugable')).toHaveCount(4);
  await expect(fichas(page, 0)).toHaveText('2');
  await casilla(page, 'd3').click();
  await expect(page.getByTestId(`ficha-${c('d4')}`)).toHaveAttribute('data-color', 'negra');
  // La IA responde y le vuelve a tocar al jugador.
  await expect(page.getByTestId('aviso')).toContainText('voltea');
  await expect(page.getByTestId('turno')).toContainText('Tu turno');
  await page.screenshot({ path: `test-results/reversi-mesa-${page.viewportSize()!.width}.png` });
});

test('partida completa de Reversi', async ({ page }) => {
  test.setTimeout(600_000);
  await empezar(page, 'rapido&semilla=reversi-partida');
  const fin = page.getByTestId('fin');
  for (let i = 0; i < 80; i++) {
    const turno = page.getByTestId('turno').filter({ hasText: /Tu turno|pasa/ });
    await turno.or(fin).first().waitFor({ timeout: 30_000 });
    if (await fin.isVisible()) break;
    const pasar = page.getByTestId('pasar');
    if (await pasar.isVisible()) await pasar.click();
    else await page.locator('[data-testid="tablero-reversi"] .casilla.jugable').first().click();
  }
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('clasificacion-reversi')).toContainText('fichas');
});

test('al recargar una partida de Reversi se continúa en el mismo punto', async ({ page }) => {
  await empezar(page, 'semilla=reversi-retomar');
  await casilla(page, 'd3').click();
  await expect(page.getByTestId('turno')).toContainText('Tu turno');
  const negras = await fichas(page, 0).innerText();
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(fichas(page, 0)).toHaveText(negras);
  await expect(page.getByTestId(`ficha-${c('d3')}`)).toBeVisible();
});

test('el tablero del Reversi cabe en 360 × 640, de pie y de lado', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=reversi-pequena');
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
    for (const n of ['a1', 'h1', 'a8', 'h8']) await expect(casilla(page, n)).toBeInViewport();
    await page.screenshot({ path: `test-results/reversi-${tam.width}x${tam.height}.png` });
  }
});

test('la guía explica cómo se voltea con su ejemplo', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'reversi');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Poner y voltear');
  await expect(guia.getByTestId('ejemplo-voltear').getByTestId('tablero-ejemplo')).toBeVisible();
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Reversi en red: el otro ve la ficha y lo que voltea', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'reversi');
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) await expect(p.getByTestId('tablero-reversi')).toBeVisible();
  const anaEmpieza = (await ana.getByTestId('turno').innerText()).startsWith('Tu turno');
  const [empieza, otro] = anaEmpieza ? [ana, luis] : [luis, ana];
  await casilla(empieza, 'd3').click();
  await expect(otro.getByTestId(`ficha-${c('d3')}`)).toBeVisible();
  await expect(otro.getByTestId('aviso')).toContainText('d3');
});
