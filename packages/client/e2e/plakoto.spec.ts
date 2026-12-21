import { expect, test, type Browser, type Page } from '@playwright/test';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Plakoto (spec juego-plakoto y mesa-cliente).

const tablero = (page: Page) => page.getByTestId('tablero-backgammon');
const punto = (page: Page, p: number) => page.getByTestId(`tablero-backgammon-punto-${p}`);
const elegibles = (page: Page) => tablero(page).locator('button.jugable:not(.destino)');
const destinos = (page: Page) => tablero(page).locator('button.destino');

async function empezar(page: Page, query = 'rapido', opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'plakoto');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(tablero(page)).toBeVisible();
}

type Momento = 'mover' | 'tirar' | 'partida' | 'fin';

/** Espera a que el jugador tenga algo que hacer, o a que termine el match. */
async function esperar(page: Page): Promise<Momento> {
  const fin = page.getByTestId('fin');
  const tirar = page.getByTestId('tirar');
  const siguiente = page.getByTestId('siguiente-partida');
  await elegibles(page)
    .first()
    .or(destinos(page).first())
    .or(tirar)
    .or(siguiente)
    .or(fin)
    .first()
    .waitFor({ timeout: 60_000 });
  if (await fin.isVisible()) return 'fin';
  if (await siguiente.isVisible()) return 'partida';
  if (await tirar.isVisible()) return 'tirar';
  return 'mover';
}

/** Cuántas veces se ha visto una ficha propia atrapada al tener que mover. */
let atrapadasVistas = 0;

/**
 * Juega el turno entero: cada vez, la primera ficha que se pueda y su primer destino. Antes,
 * comprueba que ninguna ficha propia atrapada se puede elegir.
 */
async function moverTurno(page: Page) {
  const turno = page.getByTestId('turno');
  const atrapadas = tablero(page).locator('[data-atrapada="propia"]');
  if ((await atrapadas.count()) > 0 && (await turno.innerText()).startsWith('Tu turno')) {
    atrapadasVistas++;
    for (const p of await atrapadas.all()) await expect(p).not.toHaveClass(/jugable/);
  }
  for (let i = 0; i < 12; i++) {
    if (!(await turno.innerText()).startsWith('Tu turno')) return;
    if ((await destinos(page).count()) === 0) {
      if ((await elegibles(page).count()) === 0) return;
      await elegibles(page).first().click();
    }
    if ((await destinos(page).count()) > 0) await destinos(page).first().click();
  }
}

/** Juega lo que toque hasta que pase `hasta` (el fin de una partida o del match). */
async function jugarHasta(page: Page, hasta: 'partida' | 'fin') {
  for (let i = 0; i < 800; i++) {
    const momento = await esperar(page);
    if (momento === hasta || momento === 'fin') return momento;
    if (momento === 'partida') await page.getByTestId('siguiente-partida').click();
    else if (momento === 'tirar') await page.getByTestId('tirar').click();
    else await moverTurno(page);
  }
  throw new Error(`No se llegó a ${hasta}`);
}

test('el Plakoto está en la familia «Tablero» con su miniatura', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-tablero').click();
  const juego = page.getByTestId('juego-plakoto');
  await expect(juego.getByTestId('miniatura-plakoto')).toBeVisible();
});

test('el buscador encuentra el Plakoto por «tavli»', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('buscar').fill('tavli');
  await expect(page.getByTestId('juego-plakoto')).toBeVisible();
});

test('posición inicial, mover una ficha y deshacerla', async ({ page }) => {
  test.setTimeout(120_000);
  await empezar(page, 'rapido&semilla=pk-mover');
  await expect(page.getByTestId('a-puntos')).toContainText('Match a 5 puntos');
  await expect(page.getByTestId('tablero-backgammon-barra-rival')).toHaveAttribute(
    'data-fichas',
    '0',
  );
  for (let i = 0; i < 20 && (await esperar(page)) !== 'mover'; i++) {
    await page.getByTestId('tirar').click();
  }
  await expect(page.getByTestId('turno')).toContainText('toca una ficha');
  // Al principio todas las fichas propias están en el 24 (la IA solo mueve las suyas).
  await expect(punto(page, 24)).toHaveAttribute('data-fichas', '15');
  const desde = elegibles(page).first();
  await expect(desde).toHaveAttribute('data-testid', 'tablero-backgammon-punto-24');
  await desde.click();
  await destinos(page).first().click();
  await expect(punto(page, 24)).toHaveAttribute('data-fichas', '14');
  await expect(page.locator('[data-testid^="dado-"][data-usado="true"]')).toHaveCount(1);
  await page.getByTestId('deshacer').click();
  await expect(punto(page, 24)).toHaveAttribute('data-fichas', '15');
  await expect(page.locator('[data-testid^="dado-"][data-usado="true"]')).toHaveCount(0);
  await page.screenshot({ path: `test-results/plakoto-mesa-${page.viewportSize()!.width}.png` });
  await moverTurno(page);
  await expect(page.getByTestId('turno')).not.toContainText('Tu turno');
});

test('una partida entera: las fichas atrapadas no se eligen y «Siguiente partida»', async ({
  page,
}) => {
  test.setTimeout(900_000);
  atrapadasVistas = 0;
  await empezar(page, 'rapido&semilla=pk-partida', (p) =>
    elegir(p.getByTestId('plakoto-puntos-3')),
  );
  await expect(page.getByTestId('a-puntos')).toContainText('Match a 3 puntos');
  expect(await jugarHasta(page, 'partida')).toBe('partida');
  await expect(page.getByTestId('fin-partida')).toContainText(/partida|doble/);
  await page.screenshot({
    path: `test-results/plakoto-fin-partida-${page.viewportSize()!.width}.png`,
  });
  expect(atrapadasVistas).toBeGreaterThan(0);
  const puntos = Number(await page.getByTestId('puntos-0').innerText());
  const rival = Number(await page.getByTestId('puntos-1').innerText());
  expect(puntos + rival).toBeGreaterThan(0);
  await page.getByTestId('siguiente-partida').click();
  await expect(page.getByTestId('fin-partida')).toHaveCount(0);
  // La partida siguiente empieza con las fichas en el 24.
  await expect
    .poll(async () => Number(await punto(page, 24).getAttribute('data-fichas')))
    .toBeGreaterThanOrEqual(13);
});

test('un match completo a 1 punto', async ({ page }) => {
  test.setTimeout(900_000);
  await empezar(page, 'rapido&semilla=pk-match', (p) => elegir(p.getByTestId('plakoto-puntos-1')));
  await expect(page.getByTestId('a-puntos')).toContainText('1 punto');
  await jugarHasta(page, 'fin');
  const fin = page.getByTestId('fin');
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('clasificacion-backgammon')).toContainText('punto');
});

test('al recargar una partida de Plakoto se continúa en el mismo punto', async ({ page }) => {
  test.setTimeout(120_000);
  await empezar(page, 'semilla=pk-retomar');
  for (let i = 0; i < 20 && (await esperar(page)) !== 'mover'; i++) {
    await page.getByTestId('tirar').click();
  }
  await moverTurno(page);
  await expect(page.getByTestId('turno')).not.toContainText('Tu turno');
  await esperar(page);
  const fichas = await tablero(page)
    .locator('[data-fichas]')
    .evaluateAll((els) => els.map((e) => e.getAttribute('data-fichas')));
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(tablero(page)).toBeVisible();
  await expect
    .poll(() =>
      tablero(page)
        .locator('[data-fichas]')
        .evaluateAll((els) => els.map((e) => e.getAttribute('data-fichas'))),
    )
    .toEqual(fichas);
});

test('el tablero del Plakoto cabe en 360 × 640, de pie y de lado', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=pk-pequena');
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
    for (const p of [1, 12, 13, 24, 0]) await expect(punto(page, p)).toBeInViewport();
    await page.screenshot({ path: `test-results/plakoto-${tam.width}x${tam.height}.png` });
  }
});

test('la guía explica atrapar y la madre con sus ejemplos', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'plakoto');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('La madre');
  await expect(guia.getByTestId('ejemplo-atrapar')).toContainText('10/7*');
  await expect(guia.getByTestId('ejemplo-valor')).toContainText('madre');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Plakoto en red: el otro ve los movimientos del que empieza', async ({ browser }) => {
  test.setTimeout(120_000);
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'plakoto');
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) await expect(tablero(p)).toBeVisible();
  const anaEmpieza = (await ana.getByTestId('turno').innerText()).startsWith('Tu turno');
  const [empieza, otro] = anaEmpieza ? [ana, luis] : [luis, ana];
  await moverTurno(empieza);
  await expect(otro.getByTestId('aviso')).toContainText('mueve');
  await expect(otro.getByTestId('turno')).toContainText('Tu turno');
});
