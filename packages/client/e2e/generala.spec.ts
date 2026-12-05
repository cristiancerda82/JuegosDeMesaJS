import { expect, test, type Browser, type Page } from '@playwright/test';
import { abrirJuego, elegirJuegoDeSala, empezarRed } from './menu';

// Generala (spec juego-generala y mesa-cliente).

async function empezar(page: Page, query = 'rapido') {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'generala');
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('hoja-generala')).toBeVisible();
}

const valor = (page: Page, i: number) =>
  page.getByTestId(`dado-${i}`).locator('svg').getAttribute('data-valor');

test('la familia «Dados» enseña la Generala', async ({ page }) => {
  await page.goto('./?rapido');
  const familia = page.getByTestId('familia-dados');
  await expect(familia.getByTestId('miniatura-generala')).toBeVisible();
  await familia.click();
  await page.getByTestId('juego-generala').click();
  await expect(page.getByTestId('opcion-servida')).toBeChecked();
});

test('tirar, guardar dos dados y volver a tirar', async ({ page }) => {
  await empezar(page, 'rapido&semilla=generala-tirar');
  await expect(page.getByTestId('turno')).toContainText('Tu turno');
  await page.getByTestId('tirar').click();
  for (let i = 0; i < 5; i++) expect(Number(await valor(page, i))).toBeGreaterThan(0);
  const guardados = [await valor(page, 0), await valor(page, 1)];
  await page.getByTestId('dado-0').click();
  await page.getByTestId('dado-1').click();
  await expect(page.getByTestId('dado-0')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('tirar')).toContainText('2');
  await page.getByTestId('tirar').click();
  await expect(page.getByTestId('tirar')).toContainText('1');
  expect([await valor(page, 0), await valor(page, 1)]).toEqual(guardados);
  await page.screenshot({ path: `test-results/generala-mesa-${page.viewportSize()!.width}.png` });
});

test('apuntar en una casilla y tachar otra', async ({ page }) => {
  await empezar(page, 'rapido&semilla=generala-apuntar');
  await page.getByTestId('tirar').click();
  const casilla = page.getByTestId('anotar-dobleGenerala');
  await expect(casilla).toHaveText('0');
  await casilla.click();
  await expect(page.getByTestId('hoja-0-dobleGenerala')).toHaveText('0');
  await expect(page.getByTestId('hoja-0-dobleGenerala')).toHaveClass(/tachada/);
  // Le toca a la IA, que tira y apunta; después vuelve a tocarle al jugador.
  await expect(page.getByTestId('turno')).toContainText('Tu turno', { timeout: 20_000 });
  await page.getByTestId('tirar').click();
  const n6 = page.getByTestId('anotar-n6');
  const puntos = await n6.innerText();
  await n6.click();
  await expect(page.getByTestId('hoja-0-n6')).toHaveText(puntos);
});

test('partida completa de Generala', async ({ page }) => {
  test.setTimeout(600_000);
  await empezar(page, 'rapido&semilla=generala-partida');
  for (let i = 0; i < 100; i++) {
    const tirar = page.getByTestId('tirar');
    const fin = page.getByTestId('fin');
    await page
      .getByTestId('turno')
      .filter({ hasText: 'Tu turno' })
      .or(fin)
      .first()
      .waitFor({ timeout: 30_000 });
    if (await fin.isVisible()) break;
    await tirar.click();
    await page.locator('[data-testid^="anotar-"]').first().click();
  }
  const fin = page.getByTestId('fin');
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('clasificacion-generala')).toBeVisible();
  await page.screenshot({ path: `test-results/generala-fin-${page.viewportSize()!.width}.png` });
});

test('al recargar una partida de Generala se continúa en el mismo punto', async ({ page }) => {
  await empezar(page, 'semilla=generala-retomar');
  await page.getByTestId('tirar').click();
  const dados = await Promise.all([0, 1, 2, 3, 4].map((i) => valor(page, i)));
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  expect(await Promise.all([0, 1, 2, 3, 4].map((i) => valor(page, i)))).toEqual(dados);
  await expect(page.getByTestId('tirar')).toContainText('2');
});

test('la mesa de la Generala cabe a lo ancho en 360 × 640', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=generala-pequena');
  await page.getByTestId('tirar').click();
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  for (const id of ['dado-0', 'dado-4', 'tirar'])
    await expect(page.getByTestId(id)).toBeInViewport();
  await page.screenshot({ path: 'test-results/generala-360.png', fullPage: true });
});

test('la guía explica las casillas con sus ejemplos', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'generala');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Las casillas');
  await expect(guia.getByTestId('ejemplo-jugadas')).toContainText('50 puntos');
  await expect(guia.getByTestId('ejemplo-servida')).toContainText('35 puntos');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Generala en red: el otro ve la tirada', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'generala');
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) await expect(p.getByTestId('hoja-generala')).toBeVisible();
  const anaEmpieza = (await ana.getByTestId('turno').innerText()).startsWith('Tu turno');
  const [empieza, otro] = anaEmpieza ? [ana, luis] : [luis, ana];
  await empieza.getByTestId('tirar').click();
  await expect(otro.getByTestId('aviso')).toContainText('tira los dados');
  expect(await valor(otro, 0)).toBe(await valor(empieza, 0));
});
