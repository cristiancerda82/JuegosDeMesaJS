import { expect, test, type Browser, type Page } from '@playwright/test';
import { CONFIG_DOMINO_POR_DEFECTO, domino } from '@juegos/engine';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Dominó (spec juego-domino y mesa-cliente).

const mano = (page: Page) => page.getByTestId('mano-domino').locator('.ficha-mano');

async function empezar(page: Page, query = 'rapido', opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'domino');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('linea-domino')).toBeVisible();
}

/** Una semilla en la que el jugador (asiento 0) sale con el doble seis. */
function semillaQueSale(prefijo: string) {
  for (let i = 0; i < 500; i++) {
    const r = domino.crear(CONFIG_DOMINO_POR_DEFECTO, `${prefijo}-${i}`);
    if (r.ok && r.valor.turno === 0) return `${prefijo}-${i}`;
  }
  throw new Error('Sin semilla');
}

/** Espera a que le toque al jugador, salga el resumen o termine; dice cuál. */
async function esperar(page: Page): Promise<'turno' | 'mano' | 'fin'> {
  const turno = page.locator('.ficha-mano.jugable, [data-testid="robar"], [data-testid="pasar"]');
  const resumen = page.getByTestId('siguiente-mano');
  const fin = page.getByTestId('fin');
  await turno.first().or(resumen).or(fin).first().waitFor({ timeout: 30_000 });
  if (await fin.isVisible()) return 'fin';
  if (await resumen.isVisible()) return 'mano';
  return 'turno';
}

/** Hace una jugada sencilla: la primera ficha que se pueda (junto al extremo izquierdo), o robar o pasar. */
async function jugar(page: Page) {
  const ficha = page.locator('.ficha-mano.jugable').first();
  if (await ficha.isVisible()) {
    await ficha.click();
    const izq = page.getByTestId('extremo-izq');
    if (await izq.isVisible()) await izq.click();
    return;
  }
  const accion = page.locator('[data-testid="robar"], [data-testid="pasar"]').first();
  await accion.click();
}

test('el Dominó está en la familia «Tablero» con su miniatura', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-tablero').click();
  const juego = page.getByTestId('juego-domino');
  await expect(juego.getByTestId('miniatura-domino')).toBeVisible();
  await juego.click();
  await expect(page.getByTestId('fila-domino-jugadores')).toContainText('4 jugadores en parejas');
});

test('salir con el doble seis', async ({ page }) => {
  await empezar(page, `rapido&semilla=${semillaQueSale('domino-sale')}`);
  await expect(mano(page)).toHaveCount(7);
  await expect(page.getByTestId('turno')).toContainText('Sales tú');
  await expect(page.locator('.ficha-mano.jugable')).toHaveCount(1);
  await page.getByTestId('mano-6-6').click();
  await expect(page.getByTestId('linea-6-6')).toBeVisible();
  await expect(mano(page)).toHaveCount(6);
  // Los rivales responden y le vuelve a tocar (o pasa) al jugador.
  await expect(page.getByTestId('fichas-1')).toHaveText('6 fichas');
  await page.screenshot({ path: `test-results/domino-mesa-${page.viewportSize()!.width}.png` });
});

test('una ficha que casa por los dos lados deja elegir el extremo', async ({ page }) => {
  test.setTimeout(300_000);
  await empezar(page, 'rapido&semilla=domino-extremo');
  for (let i = 0; i < 200; i++) {
    const estado = await esperar(page);
    if (estado === 'fin') break;
    if (estado === 'mano') {
      await page.getByTestId('siguiente-mano').click();
      continue;
    }
    // Una ficha con dos jugadas lleva dentro la segunda.
    const doble = page.locator('.ficha-mano.jugable:has(.otra)').first();
    if (await doble.isVisible()) {
      const antes = await page.locator('.en-linea').count();
      await doble.click();
      await expect(page.getByTestId('extremo-izq')).toBeVisible();
      await expect(page.getByTestId('turno')).toContainText('Elige en qué extremo');
      await page.screenshot({
        path: `test-results/domino-extremo-${page.viewportSize()!.width}.png`,
      });
      await page.getByTestId('extremo-der').click();
      await expect(page.locator('.en-linea')).toHaveCount(antes + 1);
      await expect(page.getByTestId('extremo-izq')).toBeHidden();
      return;
    }
    await jugar(page);
  }
  throw new Error('No salió ninguna ficha que casara por los dos lados');
});

test('a 2 jugadores, sin ficha que case se roba del pozo', async ({ page }) => {
  test.setTimeout(300_000);
  await empezar(page, 'rapido&semilla=domino-robar', (p) => elegir(p.getByTestId('domino-2')));
  await expect(page.getByTestId('pozo')).toContainText('14');
  for (let i = 0; i < 200; i++) {
    const estado = await esperar(page);
    if (estado !== 'turno') {
      if (estado === 'mano') await page.getByTestId('siguiente-mano').click();
      else break;
      continue;
    }
    const robar = page.getByTestId('robar');
    if (await robar.isVisible()) {
      const antes = await mano(page).count();
      await robar.click();
      await expect(mano(page)).toHaveCount(antes + 1);
      return;
    }
    await jugar(page);
  }
  throw new Error('No hubo que robar');
});

test('una mano completa termina con su resumen', async ({ page }) => {
  test.setTimeout(300_000);
  await empezar(page, 'rapido&semilla=domino-mano');
  for (let i = 0; i < 100; i++) {
    const estado = await esperar(page);
    if (estado !== 'turno') break;
    await jugar(page);
  }
  const panel = page.getByTestId('panel-mano');
  await expect(panel).toBeVisible();
  await expect(page.getByTestId('motivo-mano')).toContainText(/Dominó de|Cierre/);
  await page.screenshot({ path: `test-results/domino-resumen-${page.viewportSize()!.width}.png` });
  await page.getByTestId('siguiente-mano').click();
  await expect(panel).toBeHidden();
  await expect(mano(page)).toHaveCount(7);
});

test('al recargar una partida de Dominó se continúa en el mismo punto', async ({ page }) => {
  await empezar(page, `semilla=${semillaQueSale('domino-retomar')}`);
  await page.getByTestId('mano-6-6').click();
  await expect(page.getByTestId('linea-6-6')).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('linea-6-6')).toBeVisible();
  await expect(page.getByTestId('mano-6-6')).toHaveCount(0);
});

test('la mesa del Dominó cabe en 360 × 640', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, `semilla=${semillaQueSale('domino-pequena')}`);
  await page.getByTestId('mano-6-6').click();
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await expect(mano(page).first()).toBeInViewport();
  await expect(mano(page).last()).toBeInViewport();
  await page.screenshot({ path: 'test-results/domino-360.png' });
});

test('la guía explica el dominó y el cierre con sus ejemplos', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'domino');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Dominó y cierre');
  await expect(guia.getByTestId('ejemplo-puntos')).toContainText('12 puntos');
  await expect(guia.getByTestId('ejemplo-cierre')).toContainText('28');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Dominó en red: los dos ven su mano y la línea', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'domino');
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) {
    await expect(p.getByTestId('linea-domino')).toBeVisible();
    await expect(p.getByTestId('marcador-domino')).toBeVisible();
  }
  // Si sale uno de los dos, pone su doble seis; si sale la IA, ya está en la línea. Los dos la ven.
  for (const p of [ana, luis]) {
    const doble = p.getByTestId('mano-6-6');
    if ((await doble.count()) > 0 && (await doble.isEnabled())) await doble.click();
  }
  for (const p of [ana, luis])
    await expect(p.getByTestId('linea-6-6')).toBeVisible({ timeout: 30_000 });
});
