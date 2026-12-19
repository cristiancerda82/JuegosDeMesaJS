import { expect, test, type Browser, type Page } from '@playwright/test';
import { VERSION_MOTOR } from '@juegos/engine';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Ajedrez (spec juego-ajedrez y mesa-cliente).

const c = (nombre: string) => (Number(nombre[1]) - 1) * 8 + nombre.charCodeAt(0) - 97;
const casilla = (page: Page, n: string) => page.getByTestId(`tablero-ajedrez-${c(n)}`);
const jugables = (page: Page) => page.locator('[data-testid="tablero-ajedrez"] .casilla.jugable');
const jugadas = (page: Page) => page.getByTestId('jugadas');

async function empezar(page: Page, query = 'rapido', opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'ajedrez');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('tablero-ajedrez')).toBeVisible();
}

/** Deja guardada una partida con esas jugadas (alternando blancas y negras) y la retoma. */
async function retomar(
  page: Page,
  lista: string[],
  reloj = 0,
  relojes?: number[],
  partida: { variante?: '960'; semilla?: string } = {},
) {
  await page.goto('./?rapido');
  await page.evaluate((g) => localStorage.setItem('juegos-de-mesa/partida', JSON.stringify(g)), {
    version: 1,
    motor: VERSION_MOTOR,
    juego: 'ajedrez',
    config: { blancas: 0, reloj, ...(partida.variante ? { variante: partida.variante } : {}) },
    semilla: partida.semilla ?? 'e2e-ajedrez',
    jugadas: lista.map((j, i) => ({
      asiento: i % 2,
      accion: { tipo: 'mover', desde: c(j.slice(0, 2)), hasta: c(j.slice(2, 4)) },
    })),
    tiempoMs: 0,
    nivel: 'normal',
    ...(relojes ? { relojes } : {}),
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('tablero-ajedrez')).toBeVisible();
}

/** Espera a que el jugador pueda tocar algo, o a que termine la partida. */
async function esperar(page: Page): Promise<'turno' | 'fin'> {
  const fin = page.getByTestId('fin');
  await jugables(page).first().or(fin).first().waitFor({ timeout: 30_000 });
  return (await fin.isVisible()) ? 'fin' : 'turno';
}

/** Una jugada: la primera pieza que se pueda y su primer destino (dama si corona). */
async function jugar(page: Page) {
  const n = await jugadas(page).locator('li').count();
  const antes = await jugadas(page)
    .innerText()
    .catch(() => '');
  await jugables(page).first().click();
  const destinos = page.locator(
    '[data-testid="tablero-ajedrez"] .casilla.jugable[data-jugada*="mover"]',
  );
  await destinos.last().click();
  if (await page.getByTestId('promocion').isVisible())
    await page.getByTestId('promocion-D').click();
  await expect
    .poll(
      async () =>
        (await jugadas(page)
          .innerText()
          .catch(() => '')) !== antes || (await jugadas(page).locator('li').count()) !== n,
    )
    .toBe(true);
}

test('el Ajedrez está en la familia «Tablero» con su miniatura', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-tablero').click();
  await expect(page.getByTestId('juego-ajedrez').getByTestId('miniatura-ajedrez')).toBeVisible();
});

test('mover un peón: la jugada se apunta y responde la IA', async ({ page }) => {
  await empezar(page);
  await expect(jugables(page)).toHaveCount(10);
  await casilla(page, 'e2').click();
  await casilla(page, 'e4').click();
  await expect(page.getByTestId(`ficha-${c('e4')}`)).toBeVisible();
  await expect(jugadas(page)).toContainText('1. e4');
  await expect(page.getByTestId('aviso')).toContainText('juega', { timeout: 20_000 });
  await page.screenshot({ path: `test-results/ajedrez-mesa-${page.viewportSize()!.width}.png` });
});

test('al coronar se elige la pieza', async ({ page }) => {
  await retomar(page, ['a2a4', 'b7b5', 'a4b5', 'a7a6', 'b5a6', 'c8b7', 'a6b7', 'b8c6']);
  await casilla(page, 'b7').click();
  await casilla(page, 'b8').click();
  await expect(page.getByTestId('promocion')).toBeVisible();
  await page.getByTestId('promocion-C').click();
  await expect(jugadas(page)).toContainText('b8=C');
});

test('deshacer contra la IA vuelve a antes de la jugada', async ({ page }) => {
  await empezar(page);
  await expect(page.getByTestId('deshacer')).toBeDisabled();
  await casilla(page, 'e2').click();
  await casilla(page, 'e4').click();
  await expect(page.getByTestId('aviso')).toContainText('juega', { timeout: 20_000 });
  await page.getByTestId('deshacer').click();
  await expect(page.getByTestId(`ficha-${c('e2')}`)).toBeVisible();
  await expect(page.getByTestId(`ficha-${c('e4')}`)).toHaveCount(0);
  await expect(jugadas(page).locator('li')).toHaveCount(0);
});

test('rendirse pide confirmación y termina la partida', async ({ page }) => {
  await empezar(page);
  await page.getByTestId('rendirse').click();
  await page.getByTestId('cancelar-rendirse').click();
  await page.getByTestId('rendirse').click();
  await page.getByTestId('confirmar-rendirse').click();
  await expect(page.getByTestId('fin')).toBeVisible();
  await expect(page.getByTestId('motivo-ajedrez')).toContainText('Abandono');
});

test('ofrecer tablas al empezar: la IA las rechaza', async ({ page }) => {
  await empezar(page);
  await page.getByTestId('ofrecer-tablas').click();
  await expect(page.getByTestId('aviso')).toContainText('rechaza las tablas', { timeout: 20_000 });
  await expect(page.getByTestId('ofrecer-tablas')).toBeDisabled();
});

test('con reloj, quien se queda sin tiempo pierde', async ({ page }) => {
  await retomar(page, [], 5, [1500, 300_000]);
  await expect(page.getByTestId('reloj-0')).toBeVisible();
  await expect(page.getByTestId('reloj-1')).toHaveText('5:00');
  await expect(page.getByTestId('fin')).toBeVisible({ timeout: 15_000 });
  await expect(page.getByTestId('motivo-ajedrez')).toContainText('Fin del tiempo');
});

test('al recargar una partida con reloj se sigue con el tiempo que quedaba', async ({ page }) => {
  await empezar(page, 'semilla=ajedrez-retomar', (p) => elegir(p.getByTestId('ajedrez-reloj-5')));
  await expect(page.getByTestId('reloj-0')).toBeVisible();
  await casilla(page, 'e2').click();
  await casilla(page, 'e4').click();
  await expect(page.getByTestId('aviso')).toContainText('juega', { timeout: 20_000 });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId(`ficha-${c('e4')}`)).toBeVisible();
  await expect(page.getByTestId('reloj-0')).not.toHaveText('5:00');
});

test('partida completa de Ajedrez', async ({ page }) => {
  test.setTimeout(900_000);
  await empezar(page, 'rapido&semilla=ajedrez-partida');
  for (let i = 0; i < 400; i++) {
    if ((await esperar(page)) === 'fin') break;
    await jugar(page);
  }
  const fin = page.getByTestId('fin');
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('jugadas-final')).toContainText('1. ');
});

test('el tablero de Ajedrez cabe en 360 × 640, de pie y de lado', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=ajedrez-pequena');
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
    await page.screenshot({ path: `test-results/ajedrez-${tam.width}x${tam.height}.png` });
  }
});

test('la guía explica el jaque mate con su ejemplo', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'ajedrez');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Jugadas especiales');
  await expect(guia.getByTestId('ejemplo-pastor')).toContainText('Dxf7#');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Ajedrez en red: cada uno ve sus piezas abajo y la jugada del otro', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'ajedrez');
  await expect(ana.getByTestId('ajedrez-reloj')).toHaveCount(1);
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) await expect(p.getByTestId('tablero-ajedrez')).toBeVisible();
  const anaEmpieza = (await ana.getByTestId('turno').innerText()).startsWith('Tu turno');
  const [empieza, otro] = anaEmpieza ? [ana, luis] : [luis, ana];
  await expect(otro.getByTestId('deshacer')).toHaveCount(0);
  await casilla(empieza, 'e2').click();
  await casilla(empieza, 'e4').click();
  await expect(otro.getByTestId(`ficha-${c('e4')}`)).toBeVisible();
  await expect(otro.getByTestId('aviso')).toContainText('e4');
  // Sin reloj, no se muestra.
  for (const p of [ana, luis]) await expect(p.getByTestId('reloj-0')).toHaveCount(0);
});

test('Ajedrez en red con reloj: lo mide el servidor y pasa al otro al mover', async ({
  browser,
}) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'ajedrez');
  await elegir(ana.getByTestId('ajedrez-reloj-5'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) {
    await expect(p.getByTestId('tablero-ajedrez')).toBeVisible();
    await expect(p.getByTestId('reloj-0')).toBeVisible();
    await expect(p.getByTestId('reloj-1')).toBeVisible();
  }
  const anaEmpieza = (await ana.getByTestId('turno').innerText()).startsWith('Tu turno');
  const [empieza, otro] = anaEmpieza ? [ana, luis] : [luis, ana];
  // Corre el reloj del que lleva las blancas, en las dos mesas.
  const corre = (p: Page) => p.locator('.jugador.activo [data-testid^="reloj-"]');
  for (const p of [empieza, otro]) await expect(corre(p)).toHaveText(/^4:5\d$/, { timeout: 5000 });
  const blancas = await corre(otro).getAttribute('data-testid');
  await casilla(empieza, 'e2').click();
  await casilla(empieza, 'e4').click();
  await expect(otro.getByTestId(`ficha-${c('e4')}`)).toBeVisible();
  // Ahora corre el del otro, y el de las blancas se ha quedado parado por debajo de 5:00.
  for (const p of [empieza, otro]) {
    await expect(corre(p)).not.toHaveAttribute('data-testid', blancas!);
    await expect(corre(p)).toHaveText(/^4:5\d$/, { timeout: 5000 });
    await expect(p.getByTestId(blancas!)).toHaveText(/^4:5\d$/);
  }
});

// Ajedrez 960 (change ajedrez-960).

/** Semilla del 960 con la posición 209: B N Q B R K N R, el rey en f1 entre g1 y la torre de h1. */
const SEMILLA_960 = 'e2e-960-22';

test('elegir el 960: la mesa dice su número y las piezas de esa posición', async ({ page }) => {
  await empezar(page, 'rapido', (p) => elegir(p.getByTestId('ajedrez-variante-960')));
  await expect(page.getByTestId('ajedrez-960')).toHaveText(/^Ajedrez 960 · n\.º \d+$/);
  // Las piezas de atrás de las blancas, en la primera fila, y los peones en la segunda.
  for (const col of 'abcdefgh') {
    await expect(page.getByTestId(`ficha-${c(`${col}1`)}`)).toBeVisible();
    await expect(page.getByTestId(`ficha-${c(`${col}2`)}`)).toBeVisible();
  }
  await page.screenshot({ path: `test-results/ajedrez-960-${page.viewportSize()!.width}.png` });
});

test('en el 960, enrocar tocando el rey y su casilla final, con la pregunta', async ({ page }) => {
  await retomar(page, ['g1h3', 'g8h6'], 0, undefined, { variante: '960', semilla: SEMILLA_960 });
  await expect(page.getByTestId('ajedrez-960')).toHaveText('Ajedrez 960 · n.º 209');
  await casilla(page, 'f1').click();
  await casilla(page, 'g1').click();
  await expect(page.getByTestId('duda-enroque')).toBeVisible();
  await expect(page.getByTestId('turno')).toHaveText('¿Enrocas o mueves el rey sin enrocar?');
  await page.getByTestId('duda-enrocar').click();
  await expect(jugadas(page)).toContainText('O-O');
  await expect(page.getByTestId(`ficha-${c('g1')}`)).toBeVisible();
  await expect(page.getByTestId(`ficha-${c('f1')}`)).toBeVisible();
  await expect(page.getByTestId(`ficha-${c('h1')}`)).toHaveCount(0);
});

test('en el 960, la pregunta deja también mover el rey sin enrocar', async ({ page }) => {
  await retomar(page, ['g1h3', 'g8h6'], 0, undefined, { variante: '960', semilla: SEMILLA_960 });
  await casilla(page, 'f1').click();
  await casilla(page, 'g1').click();
  await page.getByTestId('duda-mover-rey').click();
  await expect(jugadas(page)).toContainText('Rg1');
  await expect(page.getByTestId(`ficha-${c('h1')}`)).toBeVisible();
});

test('en el 960, tocar la torre enroca sin preguntar', async ({ page }) => {
  await retomar(page, ['g1h3', 'g8h6'], 0, undefined, { variante: '960', semilla: SEMILLA_960 });
  await casilla(page, 'f1').click();
  await casilla(page, 'h1').click();
  await expect(page.getByTestId('duda-enroque')).toHaveCount(0);
  await expect(jugadas(page)).toContainText('O-O');
});

test('el buscador encuentra el Ajedrez por «960»', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('buscar').fill('960');
  await expect(page.getByTestId('juego-ajedrez')).toBeVisible();
});

test('la guía explica el 960 con sus enroques', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'ajedrez');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('El Ajedrez 960');
  await expect(guia.getByTestId('ejemplo-enroques960')).toContainText('O-O-O con el rey en b1');
});

test('Ajedrez 960 en red: los dos ven la misma posición y el mismo número', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'ajedrez');
  await elegir(ana.getByTestId('ajedrez-variante-960'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) await expect(p.getByTestId('ajedrez-960')).toBeVisible();
  const numero = await ana.getByTestId('ajedrez-960').innerText();
  await expect(luis.getByTestId('ajedrez-960')).toHaveText(numero);
  const fila = async (p: Page) =>
    Promise.all(
      [...'abcdefgh'].map((col) =>
        p.getByTestId(`tablero-ajedrez-${c(`${col}1`)}`).getAttribute('aria-label'),
      ),
    );
  expect(await fila(luis)).toEqual(await fila(ana));
});
