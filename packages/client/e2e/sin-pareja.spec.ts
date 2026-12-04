import { expect, test, type Browser, type Page } from '@playwright/test';
import { abrirJuego, elegir, elegirJuegoDeSala } from './menu';

/**
 * Jugar sin pareja (change jugar-sin-pareja): 3 jugadores en la Escoba, la Scopa, la Cirulla, el
 * Pishti, la Brisca y el Tute, y 4 cada uno por su cuenta en la Escoba y el Pishti.
 */

/** Toca la esquina superior izquierda, que queda a la vista aunque las cartas se solapen. */
const ESQUINA = { position: { x: 8, y: 8 } };

async function empezar(
  page: Page,
  juego: 'escoba' | 'scopa' | 'cirulla' | 'pishti' | 'brisca' | 'tute',
  opcion: string,
) {
  await page.goto('./?rapido&semilla=sin-pareja');
  await abrirJuego(page, juego);
  await elegir(page.getByTestId(opcion));
  if (juego === 'escoba') await elegir(page.getByLabel('A 15 puntos'));
  await page.getByTestId('empezar').click();
}

/** Toca el fondo de la mesa (el centro del borde superior, libre de cartas). */
async function tocarMesa(page: Page) {
  const mesa = page.getByTestId('mesa');
  const caja = (await mesa.boundingBox())!;
  await mesa.click({ position: { x: caja.width / 2, y: 4 } });
}

/**
 * Juega hasta el final: canta si puede, si no la primera carta jugable a la mesa (con la primera
 * captura del selector), y cierra el resumen de cada mano.
 */
async function jugarHastaElFin(page: Page) {
  const fin = page.getByTestId('fin');
  const panel = page.getByTestId('panel-mano');
  const selector = page.getByTestId('opciones-captura');
  for (let jugadas = 0; jugadas < 800; jugadas++) {
    await page
      .locator(
        '.carta-mano.jugable, [data-testid="fin"], [data-testid="panel-mano"], [data-testid^="cantar-"]',
      )
      .first()
      .waitFor();
    if (await fin.isVisible()) return;
    if (await panel.isVisible()) {
      await page.getByTestId('siguiente-mano').click();
      continue;
    }
    const cantar = page.locator('[data-testid^="cantar-"]').first();
    if (await cantar.isVisible()) {
      await cantar.click();
      continue;
    }
    const carta = page.locator('.carta-mano.jugable').first();
    if (!(await carta.isVisible())) continue;
    await carta.click(ESQUINA);
    await tocarMesa(page);
    if (await selector.isVisible()) await page.getByTestId('opcion-0').click();
  }
  throw new Error('La partida no terminó');
}

test('Escoba de 3: dos rivales, un montón por jugador y una partida entera', async ({ page }) => {
  test.setTimeout(240_000);
  await empezar(page, 'escoba', 'escoba-tres');
  await expect(page.locator('.carta-mano')).toHaveCount(3);
  await expect(page.getByTestId('asiento-1')).toContainText('Rival 1');
  await expect(page.getByTestId('asiento-2')).toContainText('Rival 2');
  await expect(page.getByTestId('monton-2')).toBeVisible();
  await expect(page.getByTestId('puntos-partida')).toHaveText('Puntos: 0 – 0 – 0 (a 15)');
  await jugarHastaElFin(page);
  const fin = page.getByTestId('fin');
  await expect(fin.getByTestId('desglose')).toBeVisible();
  await expect(fin.getByTestId('total-2')).toBeVisible();
  await expect(fin).not.toContainText('Tu pareja');
});

test('Escoba de 4 sin parejas: tres rivales, sin compañero, y una partida entera', async ({
  page,
  isMobile,
}) => {
  test.setTimeout(240_000);
  await empezar(page, 'escoba', 'escoba-cuatro-sin-parejas');
  for (const a of [1, 2, 3]) {
    await expect(page.getByTestId(`asiento-${a}`)).toContainText(`Rival ${a}`);
  }
  await expect(page.getByTestId('monton-3')).toBeVisible();
  // La partida entera, solo en escritorio: con 4 en el móvil emulado pasa del tiempo.
  if (isMobile) return;
  await jugarHastaElFin(page);
  await expect(page.getByTestId('fin').getByTestId('total-3')).toBeVisible();
});

for (const [juego, opcion, marcador] of [
  ['scopa', 'scopa-tres', 'monton-2'],
  ['cirulla', 'cirulla-tres', 'monton-2'],
  ['pishti', 'pishti-tres', 'recogidas-2'],
] as const) {
  test(`${juego} de 3: dos rivales y lo recogido por cada jugador`, async ({ page }) => {
    await empezar(page, juego, opcion);
    await expect(page.getByTestId('asiento-1')).toBeVisible();
    await expect(page.getByTestId('asiento-2')).toBeVisible();
    await expect(page.getByTestId('asiento-3')).toHaveCount(0);
    await expect(page.getByTestId(marcador)).toBeVisible();
    await expect(page.getByTestId('puntos-partida')).toContainText(/0 – 0 – 0/);
  });
}

test('Pishti de 4 sin parejas: cuatro montones, uno por jugador', async ({ page }) => {
  await empezar(page, 'pishti', 'pishti-cuatro-sin-parejas');
  await expect(page.getByTestId('recogidas-3')).toBeVisible();
  await expect(page.getByTestId('asiento-2')).toContainText('Rival 2');
});

test('Brisca de 3: sin señas en las opciones, sin el 2 de oros y una partida entera', async ({
  page,
}) => {
  test.setTimeout(180_000);
  await page.goto('./?rapido&semilla=sin-pareja');
  await abrirJuego(page, 'brisca');
  await elegir(page.getByTestId('brisca-tres'));
  await expect(page.getByTestId('opcion-senas')).toHaveCount(0);
  await page.getByTestId('empezar').click();
  await expect(page.locator('.carta-mano')).toHaveCount(3);
  // 29 boca abajo y la muestra: 39 cartas menos las 9 repartidas.
  await expect(page.getByTestId('cartas-mazo')).toHaveText('30 cartas en el mazo');
  await expect(page.locator('[data-carta="oros-2"]')).toHaveCount(0);
  await jugarHastaElFin(page);
  await expect(page.getByTestId('fin')).toContainText(/¡Has ganado!|Has perdido|Empate/);
});

test('Tute de 3: 13 cartas, el pinte a la vista y una partida entera', async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto('./?rapido&semilla=sin-pareja');
  await abrirJuego(page, 'tute');
  await elegir(page.getByTestId('tute-tres'));
  await expect(page.getByText('Montar sobre el compañero')).toHaveCount(0);
  await page.getByTestId('empezar').click();
  await expect(page.locator('.carta-mano')).toHaveCount(13);
  await expect(page.getByTestId('muestra')).toBeVisible();
  await expect(page.getByTestId('cartas-mazo')).toHaveText('Pinte');
  await jugarHastaElFin(page);
  await expect(page.getByTestId('fin')).toContainText(/¡Has ganado!|Has perdido|Empate/);
});

// ── En red ───────────────────────────────────────────────────────────────────

async function jugador(browser: Browser): Promise<Page> {
  const contexto = await browser.newContext();
  return contexto.newPage();
}

async function abrirRed(page: Page, nombre: string) {
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
}

test('Escoba de 3 en red: dos humanos y una IA, cada uno por su cuenta', async ({ browser }) => {
  test.setTimeout(120_000);
  const ana = await jugador(browser);
  const luis = await jugador(browser);
  await abrirRed(ana, 'Ana');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'escoba');
  await elegir(ana.getByTestId('escoba-tres'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await abrirRed(luis, 'Luis');
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await ana.getByTestId('empezar-red').click();
  for (const p of [ana, luis]) {
    await expect(p.locator('.carta-mano')).toHaveCount(3);
    await expect(p.getByTestId('monton-2')).toBeVisible();
  }
  await expect(ana.getByTestId('asiento-1')).toContainText('Luis');
  await expect(luis.getByTestId('asiento-0')).toContainText('Ana');
  await expect(ana.getByTestId('asiento-2')).toBeVisible();
});
