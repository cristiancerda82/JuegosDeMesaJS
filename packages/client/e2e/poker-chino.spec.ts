import { expect, test, type Browser, type Page } from '@playwright/test';
import {
  planBasicoPokerChino,
  valorFila,
  type FilaPokerChino,
  type FilasPokerChino,
  type IdCarta,
} from '@juegos/engine';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Póker chino (spec juego-poker-chino y mesa-cliente).

async function empezar(page: Page, query: string, opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'pokerChino');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('fila-abajo')).toBeVisible();
}

const sinNaturales = (p: Page) => elegir(p.getByTestId('poker-chino-naturales'));

/** Las cartas de la mano, tal como las enseña la mesa. */
const cartasMano = (page: Page) =>
  page
    .getByTestId('mano')
    .locator('[data-carta]')
    .evaluateAll((els) => els.map((e) => e.getAttribute('data-carta') as IdCarta));

async function poner(page: Page, carta: IdCarta, fila: FilaPokerChino) {
  await page.getByTestId(`carta-${carta}`).click();
  await page.getByTestId(`fila-${fila}`).click();
  await expect(page.getByTestId(`puesta-${carta}`)).toBeVisible();
}

async function colocar(page: Page, filas: FilasPokerChino) {
  for (const fila of ['arriba', 'medio', 'abajo'] as const) {
    for (const carta of filas[fila]) await poner(page, carta, fila);
  }
}

test('el Póker chino está en «Envite y apuestas»', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-envite').click();
  await expect(page.getByTestId('juego-pokerChino')).toBeVisible();
});

test('empieza con 13 cartas y las tres filas vacías', async ({ page }) => {
  await empezar(page, 'rapido&semilla=chino-empezar', sinNaturales);
  await expect(page.getByTestId('mano').locator('[data-carta]')).toHaveCount(13);
  for (const fila of ['arriba', 'medio', 'abajo']) {
    await expect(page.getByTestId(`fila-${fila}`).locator('[data-carta]')).toHaveCount(0);
  }
  await expect(page.getByTestId('confirmar')).toBeDisabled();
  await page.screenshot({
    path: `test-results/poker-chino-mesa-${page.viewportSize()!.width}.png`,
  });
});

test('colocar una carta y devolverla a la mano', async ({ page }) => {
  await empezar(page, 'rapido&semilla=chino-poner', sinNaturales);
  const [carta] = await cartasMano(page);
  await poner(page, carta!, 'arriba');
  await expect(page.getByTestId('mano').locator('[data-carta]')).toHaveCount(12);
  await page.getByTestId(`puesta-${carta}`).click();
  await expect(page.getByTestId(`carta-${carta}`)).toBeVisible();
  await expect(page.getByTestId('fila-arriba').locator('[data-carta]')).toHaveCount(0);
});

test('la mesa avisa de la falta', async ({ page }) => {
  await empezar(page, 'rapido&semilla=chino-falta', sinNaturales);
  const plan = planBasicoPokerChino(await cartasMano(page), false);
  // Lo de abajo en medio y lo del medio abajo: falta si abajo valía más.
  expect(valorFila(plan.abajo)).toBeGreaterThan(valorFila(plan.medio));
  await colocar(page, { ...plan, medio: plan.abajo, abajo: plan.medio });
  await expect(page.getByTestId('aviso-falta')).toBeVisible();
  await expect(page.getByTestId('confirmar')).toBeEnabled();
});

test('confirmar y ver la comparación de la mano', async ({ page }) => {
  await empezar(page, 'rapido&semilla=chino-comparar', sinNaturales);
  await colocar(page, planBasicoPokerChino(await cartasMano(page), false));
  await expect(page.getByTestId('jugada-abajo')).not.toHaveText('');
  await page.getByTestId('confirmar').click();
  const panel = page.getByTestId('panel-mano');
  await expect(panel.getByTestId('resumen-poker-chino')).toBeVisible({ timeout: 60_000 });
  await expect(panel.getByTestId('puntos-mano')).toBeVisible();
  await page.screenshot({
    path: `test-results/poker-chino-resumen-${page.viewportSize()!.width}.png`,
  });
  await page.getByTestId('siguiente-mano').click();
  await expect(page.getByTestId('info-mano')).toContainText('Mano 2 de 8');
});

test('una partida completa de Póker chino a 2', async ({ page }) => {
  test.setTimeout(300_000);
  await empezar(page, 'rapido&semilla=chino-partida', async (p) => {
    await elegir(p.getByTestId('poker-chino-jugadores-2'));
    await elegir(p.getByLabel('4 manos', { exact: true }));
  });
  const fin = page.getByTestId('fin');
  for (let mano = 0; mano < 4; mano++) {
    const cartas = await cartasMano(page);
    if (cartas.length > 0 && (await page.getByTestId(`carta-${cartas[0]}`).isEnabled())) {
      await colocar(page, planBasicoPokerChino(cartas, true));
    }
    await page.getByTestId('confirmar').click();
    await page.getByTestId('siguiente-mano').or(fin).first().waitFor({ timeout: 60_000 });
    if (await fin.isVisible()) break;
    await page.getByTestId('siguiente-mano').click();
  }
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('clasificacion-poker-chino')).toBeVisible();
});

test('al recargar se continúa con las cartas colocadas', async ({ page }) => {
  await empezar(page, 'semilla=chino-retomar', sinNaturales);
  const [a, b] = await cartasMano(page);
  await poner(page, a!, 'abajo');
  await poner(page, b!, 'medio');
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('fila-abajo').locator(`[data-carta="${a}"]`)).toBeVisible();
  await expect(page.getByTestId('fila-medio').locator(`[data-carta="${b}"]`)).toBeVisible();
});

test('la mesa del Póker chino cabe en 360 × 640', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=chino-pequena', sinNaturales);
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await expect(page.getByTestId('fila-abajo')).toBeInViewport();
  await page.screenshot({ path: 'test-results/poker-chino-360.png' });
});

test('la guía explica las filas y el scoop con sus ejemplos', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'pokerChino');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Las tres filas');
  await expect(guia.getByTestId('ejemplo-puntos')).toContainText('scoop: +6');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Póker chino en red: el otro ve que has confirmado', async ({ browser }) => {
  test.setTimeout(120_000);
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'pokerChino');
  await elegir(ana.getByTestId('poker-chino-jugadores-2'));
  await elegir(ana.getByTestId('poker-chino-naturales'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) await expect(p.getByTestId('fila-abajo')).toBeVisible();
  await expect(luis.getByTestId('rival-0')).toContainText('Colocando');
  await colocar(ana, planBasicoPokerChino(await cartasMano(ana), false));
  await ana.getByTestId('confirmar').click();
  await expect(luis.getByTestId('rival-0')).toContainText('Listo');
});
