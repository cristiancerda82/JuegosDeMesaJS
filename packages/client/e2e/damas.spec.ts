import { expect, test, type Browser, type Page } from '@playwright/test';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Damas (spec juego-damas y mesa-cliente).

const c = (nombre: string, n = 8) => (Number(nombre.slice(1)) - 1) * n + nombre.charCodeAt(0) - 97;
const casilla = (page: Page, i: number) => page.getByTestId(`tablero-damas-${i}`);
const jugables = (page: Page) => page.locator('[data-testid="tablero-damas"] .casilla.jugable');

async function empezar(page: Page, query = 'rapido', opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'damas');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('tablero-damas')).toBeVisible();
}

/** Espera a que el jugador pueda tocar algo, o a que termine la partida. */
async function esperar(page: Page): Promise<'turno' | 'fin'> {
  const fin = page.getByTestId('fin');
  await jugables(page).first().or(fin).first().waitFor({ timeout: 30_000 });
  return (await fin.isVisible()) ? 'fin' : 'turno';
}

/** Una jugada sencilla: la primera pieza que se pueda y su primer destino. */
async function jugar(page: Page) {
  const antes = await page.getByTestId('turno').innerText();
  // Si ya hay una pieza elegida (una sola posible), sus destinos son las casillas vacías marcadas.
  const destinos = page.locator('[data-testid="tablero-damas"] .casilla.jugable:not(:has(.pieza))');
  if ((await destinos.count()) === 0) await jugables(page).first().click();
  await destinos.first().click();
  await expect(page.getByTestId('turno')).not.toHaveText(antes);
}

test('las Damas están en la familia «Tablero» con su miniatura', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-tablero').click();
  await expect(page.getByTestId('juego-damas').getByTestId('miniatura-damas')).toBeVisible();
});

test('mover un peón', async ({ page }) => {
  await empezar(page);
  await expect(page.getByTestId('piezas-0')).toHaveText('12');
  await expect(jugables(page)).toHaveCount(4);
  await casilla(page, c('c3')).click();
  await casilla(page, c('d4')).click();
  await expect(page.getByTestId(`ficha-${c('d4')}`)).toBeVisible();
  await expect(page.getByTestId(`ficha-${c('c3')}`)).toHaveCount(0);
  await expect(page.getByTestId('aviso')).toContainText('juega', { timeout: 20_000 });
  await page.screenshot({ path: `test-results/damas-mesa-${page.viewportSize()!.width}.png` });
});

test('capturar cuando toca', async ({ page }) => {
  test.setTimeout(600_000);
  await empezar(page, 'rapido&semilla=damas-captura');
  for (let i = 0; i < 80; i++) {
    if ((await esperar(page)) === 'fin') break;
    if (await page.getByTestId('turno').filter({ hasText: 'Tienes que capturar' }).isVisible()) {
      const antes = Number(await page.getByTestId('piezas-1').innerText());
      await jugar(page);
      await expect(page.getByTestId('piezas-1')).not.toHaveText(String(antes));
      return;
    }
    await jugar(page);
  }
  throw new Error('No llegó a haber ninguna captura');
});

test('partida completa de Damas', async ({ page }) => {
  test.setTimeout(900_000);
  await empezar(page, 'rapido&semilla=damas-partida');
  for (let i = 0; i < 300; i++) {
    if ((await esperar(page)) === 'fin') break;
    await jugar(page);
  }
  const fin = page.getByTestId('fin');
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('clasificacion-damas')).toContainText('pieza');
});

test('las internacionales se juegan en 10 × 10 con 20 piezas', async ({ page }) => {
  await empezar(page, 'rapido', (p) => elegir(p.getByTestId('damas-internacional')));
  await expect(page.locator('[data-testid="tablero-damas"] .casilla')).toHaveCount(100);
  await expect(page.getByTestId('piezas-0')).toHaveText('20');
  await expect(jugables(page)).toHaveCount(5);
});

test('al recargar una partida de Damas se continúa en el mismo punto', async ({ page }) => {
  await empezar(page, 'semilla=damas-retomar');
  await casilla(page, c('c3')).click();
  await casilla(page, c('d4')).click();
  await expect(page.getByTestId('aviso')).toContainText('juega', { timeout: 20_000 });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId(`ficha-${c('d4')}`)).toBeVisible();
});

test('el tablero de las Damas cabe en 360 × 640, de pie y de lado', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=damas-pequena');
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
    for (const n of ['a1', 'h1', 'a8', 'h8']) await expect(casilla(page, c(n))).toBeInViewport();
    await page.screenshot({ path: `test-results/damas-${tam.width}x${tam.height}.png` });
  }
});

test('la guía explica las capturas con su ejemplo', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'damas');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Capturar');
  await expect(guia.getByTestId('ejemplo-mayoria')).toContainText('Obligatoria');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Damas en red: cada uno ve sus piezas abajo y la jugada del otro', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'damas');
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) await expect(p.getByTestId('tablero-damas')).toBeVisible();
  const anaEmpieza = (await ana.getByTestId('turno').innerText()).startsWith('Tu turno');
  const [empieza, otro] = anaEmpieza ? [ana, luis] : [luis, ana];
  await casilla(empieza, c('c3')).click();
  await casilla(empieza, c('d4')).click();
  await expect(otro.getByTestId(`ficha-${c('d4')}`)).toBeVisible();
  await expect(otro.getByTestId('aviso')).toContainText('c3');
});
