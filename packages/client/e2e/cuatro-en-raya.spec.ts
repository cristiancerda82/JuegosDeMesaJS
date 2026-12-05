import { expect, test, type Browser, type Page } from '@playwright/test';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// 4 en raya y la base de los juegos de tablero (specs juego-cuatro-en-raya y base-tablero).

const fichas = (page: Page) =>
  page.getByTestId('tablero-cuatro').locator('[data-testid^="ficha-"]');
const casilla = (page: Page, n: number) => page.getByTestId(`tablero-cuatro-${n}`);

async function empezar(page: Page, query = 'rapido', opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'cuatroEnRaya');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('tablero-cuatro')).toBeVisible();
}

/** Espera a que le toque al jugador, termine la ronda o la partida; dice cuál. */
async function esperarTurno(page: Page): Promise<'turno' | 'ronda' | 'fin'> {
  const turno = page.getByTestId('turno').filter({ hasText: 'Tu turno' });
  const ronda = page.getByTestId('siguiente-ronda');
  const fin = page.getByTestId('fin');
  await turno.or(ronda).or(fin).first().waitFor({ timeout: 30_000 });
  if (await fin.isVisible()) return 'fin';
  if (await ronda.isVisible()) return 'ronda';
  return 'turno';
}

/** Suelta en la primera columna con hueco empezando por la izquierda. */
async function soltarIzquierda(page: Page) {
  await page.locator('[data-testid="tablero-cuatro"] .casilla.jugable').first().click();
}

test('la familia «Tablero» enseña el 4 en raya y el filtro por baraja la oculta', async ({
  page,
}) => {
  await page.goto('./?rapido');
  const familia = page.getByTestId('familia-tablero');
  await expect(familia).toBeVisible();
  await expect(familia.getByTestId('miniatura-cuatroEnRaya')).toBeVisible();
  await page.getByTestId('filtro-francesa').click();
  await expect(familia).toBeHidden();
  await page.getByTestId('filtro-todas').click();
  await familia.click();
  const juego = page.getByTestId('juego-cuatroEnRaya');
  await expect(juego).toContainText('4 en raya');
  await expect(juego.getByTestId('miniatura-cuatroEnRaya')).toBeVisible();
  await page.screenshot({ path: `test-results/cuatro-menu-${page.viewportSize()!.width}.png` });
  await juego.click();
  await expect(page.getByTestId('empezar')).toBeVisible();
});

test('soltar una ficha: cae a su sitio y la IA responde', async ({ page }) => {
  await empezar(page);
  await expect(page.locator('[data-testid="tablero-cuatro"] .casilla')).toHaveCount(42);
  await expect(page.locator('[data-testid="tablero-cuatro"] .casilla.jugable')).toHaveCount(42);
  await expect(page.getByTestId('turno')).toContainText('Tu turno');
  // Tocar la casilla de arriba de la columna 4 suelta la ficha hasta abajo.
  await casilla(page, 38).click();
  await expect(page.getByTestId('ficha-3')).toBeVisible();
  await expect(fichas(page)).toHaveCount(2);
  await expect(page.getByTestId('aviso')).toContainText('suelta su ficha en la columna');
  await expect(page.getByTestId('turno')).toContainText('Tu turno');
  await page.screenshot({ path: `test-results/cuatro-mesa-${page.viewportSize()!.width}.png` });
  // Una casilla ocupada no hace nada por sí misma: juega su columna, que aún tiene hueco.
  const antes = await fichas(page).count();
  await casilla(page, 3).click();
  await expect(fichas(page)).toHaveCount(antes + 2);
});

test('la IA gana una ronda: la línea se resalta y sigue la ronda siguiente', async ({ page }) => {
  await empezar(page, 'rapido&semilla=cuatro-ronda', (p) =>
    elegir(p.getByTestId('cuatro-rondas-3')),
  );
  await expect(page.getByTestId('a-rondas')).toContainText('3');
  for (let i = 0; i < 30; i++) {
    const estado = await esperarTurno(page);
    if (estado !== 'turno') break;
    await soltarIzquierda(page);
  }
  await expect(page.getByTestId('fin-ronda')).toContainText('gana la ronda');
  await expect(page.locator('[data-testid="tablero-cuatro"] .ganadora').nth(3)).toBeVisible();
  await expect(page.getByTestId('rondas-1')).toHaveText('1');
  await page.screenshot({
    path: `test-results/cuatro-fin-ronda-${page.viewportSize()!.width}.png`,
  });
  await page.getByTestId('siguiente-ronda').click();
  await expect(page.getByTestId('fin-ronda')).toBeHidden();
  // En la segunda ronda empieza la IA: ya ha soltado su primera ficha.
  await expect(fichas(page)).toHaveCount(1);
  await expect(page.getByTestId('turno')).toContainText('Tu turno');
});

test('partida completa a 3 rondas', async ({ page }) => {
  test.setTimeout(600_000);
  await empezar(page, 'rapido&semilla=cuatro-partida', (p) =>
    elegir(p.getByTestId('cuatro-rondas-3')),
  );
  for (let i = 0; i < 400; i++) {
    const estado = await esperarTurno(page);
    if (estado === 'fin') break;
    if (estado === 'ronda') await page.getByTestId('siguiente-ronda').click();
    else await soltarIzquierda(page);
  }
  const fin = page.getByTestId('fin');
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('clasificacion-cuatro')).toContainText('3 rondas');
  // La línea ganadora brilla sin parar: se espera solo a las animaciones que terminan.
  await page.waitForFunction(() =>
    document
      .getAnimations()
      .every((a) => a.playState !== 'running' || a.effect?.getTiming().iterations === Infinity),
  );
  await page.screenshot({ path: `test-results/cuatro-fin-${page.viewportSize()!.width}.png` });
});

test('se juega con el teclado', async ({ page }) => {
  await empezar(page);
  // La casilla con foco es la de arriba a la izquierda; tres a la derecha y abajo del todo.
  await page.locator('[data-testid="tablero-cuatro"] .casilla[tabindex="0"]').focus();
  for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowRight');
  await expect(casilla(page, 38)).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('ficha-3')).toBeVisible();
});

test('el modo asistido resalta la columna sugerida', async ({ page }) => {
  await empezar(page, 'rapido', (p) => elegir(p.getByTestId('modo-asistido')));
  await expect(page.getByTestId('sugerencia')).toContainText('Suelta tu ficha', {
    timeout: 15_000,
  });
  const resaltadas = page.locator('[data-testid="tablero-cuatro"] .pista-resaltada');
  await expect(resaltadas.first()).toBeVisible();
  const columnas = await resaltadas.evaluateAll((els) =>
    els.map((el) => Number(el.getAttribute('data-casilla')) % 7),
  );
  expect(new Set(columnas)).toEqual(new Set([3]));
});

test('al recargar una partida de 4 en raya se continúa en el mismo punto', async ({ page }) => {
  await empezar(page, 'semilla=cuatro-retomar');
  await casilla(page, 3).click();
  await expect(fichas(page)).toHaveCount(2);
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(fichas(page)).toHaveCount(2);
  await expect(page.getByTestId('ficha-3')).toBeVisible();
});

test('el tablero cabe en 360 × 640, de pie y de lado', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=cuatro-pequena');
  for (const tam of [
    { width: 360, height: 640 },
    { width: 640, height: 360 },
  ]) {
    await page.setViewportSize(tam);
    await page.waitForFunction(() => document.getAnimations().length === 0);
    const anchos = await page.evaluate(() => ({
      pagina: document.documentElement.scrollWidth,
      ventana: window.innerWidth,
    }));
    expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
    for (const n of [35, 41, 0, 6]) await expect(casilla(page, n)).toBeInViewport();
    await page.screenshot({ path: `test-results/cuatro-${tam.width}x${tam.height}.png` });
  }
});

test('la guía explica la línea con sus ejemplos de tablero', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'cuatroEnRaya');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Cuatro en línea');
  await expect(guia.getByTestId('ejemplo-linea').getByTestId('tablero-ejemplo')).toBeVisible();
  await expect(guia.getByTestId('ejemplo-bloquear').getByTestId('tablero-ejemplo')).toBeVisible();
  await guia.getByTestId('ejemplo-linea').scrollIntoViewIfNeeded();
  await page.screenshot({ path: `test-results/cuatro-guia-${page.viewportSize()!.width}.png` });
});

// ── En red ───────────────────────────────────────────────────────────────────

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('4 en raya en red: los dos ven el tablero y la ficha del otro', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'cuatroEnRaya');
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) {
    await expect(p.locator('[data-testid="tablero-cuatro"] .casilla')).toHaveCount(42);
  }
  const anaEmpieza = (await ana.getByTestId('turno').innerText()).startsWith('Tu turno');
  const [empieza, otro] = anaEmpieza ? [ana, luis] : [luis, ana];
  await casilla(empieza, 3).click();
  await expect(otro.getByTestId('ficha-3')).toBeVisible();
  await expect(otro.getByTestId('aviso')).toContainText('suelta su ficha en la columna 4');
  await expect(otro.getByTestId('turno')).toContainText('Tu turno');
});
