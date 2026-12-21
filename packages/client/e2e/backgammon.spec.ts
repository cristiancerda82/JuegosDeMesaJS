import { expect, test, type Browser, type Page } from '@playwright/test';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Backgammon (spec juego-backgammon y mesa-cliente).

const tablero = (page: Page) => page.getByTestId('tablero-backgammon');
const punto = (page: Page, p: number) => page.getByTestId(`tablero-backgammon-punto-${p}`);
const elegibles = (page: Page) => tablero(page).locator('button.jugable:not(.destino)');
const destinos = (page: Page) => tablero(page).locator('button.destino');

async function empezar(page: Page, query = 'rapido', opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'backgammon');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(tablero(page)).toBeVisible();
}

type Momento = 'mover' | 'tirar' | 'doble' | 'partida' | 'fin';

/** Espera a que el jugador tenga algo que hacer, o a que termine el match. */
async function esperar(page: Page): Promise<Momento> {
  const fin = page.getByTestId('fin');
  const tirar = page.getByTestId('tirar');
  const aceptar = page.getByTestId('aceptar');
  const siguiente = page.getByTestId('siguiente-partida');
  await elegibles(page)
    .first()
    .or(destinos(page).first())
    .or(tirar)
    .or(aceptar)
    .or(siguiente)
    .or(fin)
    .first()
    .waitFor({ timeout: 60_000 });
  if (await fin.isVisible()) return 'fin';
  if (await siguiente.isVisible()) return 'partida';
  if (await aceptar.isVisible()) return 'doble';
  if (await tirar.isVisible()) return 'tirar';
  return 'mover';
}

/** Juega el turno entero: cada vez, la primera ficha que se pueda y su primer destino. */
async function moverTurno(page: Page) {
  const turno = page.getByTestId('turno');
  for (let i = 0; i < 12; i++) {
    if (!(await turno.innerText()).startsWith('Tu turno')) return;
    if ((await destinos(page).count()) === 0) {
      if ((await elegibles(page).count()) === 0) return;
      await elegibles(page).first().click();
    }
    if ((await destinos(page).count()) > 0) await destinos(page).first().click();
  }
}

/** Juega lo que toque hasta que termine el match. */
async function jugarHastaElFin(page: Page) {
  for (let i = 0; i < 600; i++) {
    const momento = await esperar(page);
    if (momento === 'fin') return;
    if (momento === 'partida') await page.getByTestId('siguiente-partida').click();
    else if (momento === 'doble') await page.getByTestId('aceptar').click();
    else if (momento === 'tirar') await page.getByTestId('tirar').click();
    else await moverTurno(page);
  }
}

test('el Backgammon está en la familia «Tablero» con su miniatura', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-tablero').click();
  await expect(
    page.getByTestId('juego-backgammon').getByTestId('miniatura-backgammon'),
  ).toBeVisible();
});

test('mover una ficha y deshacerla', async ({ page }) => {
  test.setTimeout(120_000);
  await empezar(page, 'rapido&semilla=bg-mover');
  await expect(page.getByTestId('a-puntos')).toContainText('Match a 5 puntos');
  for (let i = 0; i < 20 && (await esperar(page)) !== 'mover'; i++) {
    await page.getByTestId('tirar').click();
  }
  await expect(page.getByTestId('turno')).toContainText('toca una ficha');
  const desde = elegibles(page).first();
  const p = Number((await desde.getAttribute('data-testid'))!.split('-').at(-1));
  const antes = Number(await punto(page, p).getAttribute('data-fichas'));
  await desde.click();
  await destinos(page).first().click();
  await expect(punto(page, p)).toHaveAttribute('data-fichas', String(antes - 1));
  await expect(page.locator('[data-testid^="dado-"][data-usado="true"]')).toHaveCount(1);
  await page.getByTestId('deshacer').click();
  await expect(punto(page, p)).toHaveAttribute('data-fichas', String(antes));
  await expect(page.locator('[data-testid^="dado-"][data-usado="true"]')).toHaveCount(0);
  await page.screenshot({ path: `test-results/backgammon-mesa-${page.viewportSize()!.width}.png` });
  await moverTurno(page);
  await expect(page.getByTestId('turno')).not.toContainText('Tu turno');
});

test('doblar: la IA acepta o rechaza', async ({ page }) => {
  test.setTimeout(180_000);
  await empezar(page, 'rapido&semilla=bg-doblar');
  for (let i = 0; i < 40; i++) {
    const momento = await esperar(page);
    if (momento === 'tirar' && (await page.getByTestId('doblar').isVisible())) {
      await page.getByTestId('doblar').click();
      const respuesta = page
        .getByTestId('fin-partida')
        .or(page.getByTestId('aviso').filter({ hasText: 'acepta' }));
      await expect(respuesta).toBeVisible({ timeout: 20_000 });
      if (await page.getByTestId('fin-partida').isVisible()) {
        await expect(page.getByTestId('fin-partida')).toContainText('rechaza el doble');
      } else {
        await expect(page.getByTestId('cubo')).toHaveText('2');
        await expect(page.getByTestId('cubo')).toHaveAttribute('data-lado', 'rival');
      }
      return;
    }
    if (momento === 'tirar') await page.getByTestId('tirar').click();
    else if (momento === 'mover') await moverTurno(page);
    else if (momento === 'doble') await page.getByTestId('aceptar').click();
    else if (momento === 'partida') await page.getByTestId('siguiente-partida').click();
    else break;
  }
  throw new Error('No llegó a poder doblar');
});

test('un match completo a 1 punto', async ({ page }) => {
  test.setTimeout(900_000);
  await empezar(page, 'rapido&semilla=bg-match', (p) =>
    elegir(p.getByTestId('backgammon-puntos-1')),
  );
  await expect(page.getByTestId('a-puntos')).toContainText('1 punto');
  await jugarHastaElFin(page);
  const fin = page.getByTestId('fin');
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('clasificacion-backgammon')).toContainText('punto');
});

test('al recargar una partida de Backgammon se continúa en el mismo punto', async ({ page }) => {
  test.setTimeout(120_000);
  await empezar(page, 'semilla=bg-retomar');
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

test('el tablero del Backgammon cabe en 360 × 640, de pie y de lado', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=bg-pequena');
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
    for (const p of [1, 12, 13, 24, 0, 25]) await expect(punto(page, p)).toBeInViewport();
    await page.screenshot({ path: `test-results/backgammon-${tam.width}x${tam.height}.png` });
  }
});

test('la guía explica el cubo con su ejemplo', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'backgammon');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Sacar fichas');
  await expect(guia.getByTestId('ejemplo-valor')).toContainText('Gammon');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Backgammon en red: el otro ve los movimientos del que empieza', async ({ browser }) => {
  test.setTimeout(120_000);
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'backgammon');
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

// Nackgammon (change nackgammon).

test('elegir el Nackgammon: su nombre y cuatro fichas atrás', async ({ page }) => {
  await empezar(page, 'rapido', (p) => elegir(p.getByTestId('backgammon-salida-nackgammon')));
  await expect(page.getByTestId('salida-nackgammon')).toHaveText('Nackgammon');
  // Las fichas propias, antes de mover: la IA mueve solo las suyas y al empezar no hay blancos.
  for (const [p, n] of [
    [24, 2],
    [23, 2],
    [13, 4],
    [6, 4],
  ] as const)
    await expect(punto(page, p)).toHaveAttribute('data-fichas', String(n));
  await page.screenshot({ path: `test-results/nackgammon-${page.viewportSize()!.width}.png` });
});

test('sin elegir nada, la salida clásica y sin el nombre del Nackgammon', async ({ page }) => {
  await empezar(page);
  await expect(page.getByTestId('salida-nackgammon')).toHaveCount(0);
  await expect(punto(page, 13)).toHaveAttribute('data-fichas', '5');
});

test('el buscador encuentra el Backgammon por «nackgammon»', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('buscar').fill('nackgammon');
  await expect(page.getByTestId('juego-backgammon')).toBeVisible();
});

test('la guía explica el Nackgammon con las dos salidas', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'backgammon');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('El Nackgammon');
  await expect(guia.getByTestId('ejemplo-salidas')).toContainText('Clásica: 0 · Nackgammon: 2');
});

test('Nackgammon en red: los dos ven el nombre y la misma salida', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'backgammon');
  await elegir(ana.getByTestId('backgammon-salida-nackgammon'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) {
    await expect(p.getByTestId('salida-nackgammon')).toBeVisible();
    await expect(punto(p, 23)).toHaveAttribute('data-fichas', '2');
  }
});
