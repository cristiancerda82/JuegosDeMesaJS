import { VERSION_MOTOR } from '@juegos/engine';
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
  // Si varias capturas acaban en esa casilla, la mesa pregunta por dónde.
  if (await page.getByTestId('recorridos').isVisible())
    await page.getByTestId('recorrido-0').click();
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

test('las rusas: el nombre y el tablero de 8 × 8 con 12 piezas', async ({ page }) => {
  await empezar(page, 'rapido', (p) => elegir(p.getByTestId('damas-rusa')));
  await expect(page.getByTestId('damas-nombre')).toHaveText('Damas rusas');
  await expect(page.locator('[data-testid="tablero-damas"] .casilla')).toHaveCount(64);
  await expect(page.getByTestId('piezas-0')).toHaveText('12');
  await expect(page.getByTestId('piezas-1')).toHaveText('12');
});

test('las españolas no muestran nombre de variante', async ({ page }) => {
  await empezar(page);
  await expect(page.getByTestId('damas-nombre')).toHaveCount(0);
});

test('partida completa de damas brasileñas', async ({ page }) => {
  test.setTimeout(900_000);
  await empezar(page, 'rapido&semilla=damas-brasilenas', (p) =>
    elegir(p.getByTestId('damas-brasilena')),
  );
  await expect(page.getByTestId('damas-nombre')).toHaveText('Damas brasileñas');
  for (let i = 0; i < 300; i++) {
    if ((await esperar(page)) === 'fin') break;
    await jugar(page);
  }
  await expect(page.getByTestId('fin').getByTestId('clasificacion-damas')).toContainText('pieza');
});

/**
 * 22 jugadas de damas rusas tras las que el peón blanco de h6 captura g7, corona en f8 y sigue como
 * dama hasta a3 por dos caminos (por d6 o por c5), llevándose las mismas tres piezas.
 */
const HASTA_DOS_RECORRIDOS: number[][] = [
  [18, 27],
  [41, 34],
  [27, 41, 34],
  [48, 34, 41],
  [20, 27],
  [34, 20, 27],
  [11, 29, 20],
  [47, 38],
  [29, 47, 38],
  [43, 36],
  [16, 25],
  [50, 41],
  [22, 29],
  [36, 22, 29],
  [13, 31, 22],
  [41, 34],
  [25, 43, 34],
  [52, 34, 43],
  [2, 11],
  [34, 25],
  [4, 13],
  [61, 52],
];

test('las rusas: si dos capturas acaban en la misma casilla, la mesa pregunta por dónde', async ({
  page,
}) => {
  await page.goto('./?rapido');
  await page.evaluate((g) => localStorage.setItem('juegos-de-mesa/partida', JSON.stringify(g)), {
    version: 1,
    motor: VERSION_MOTOR,
    juego: 'damas',
    config: { variante: 'rusa', blancas: 0 },
    semilla: 'e2e-recorrido',
    jugadas: HASTA_DOS_RECORRIDOS.map(([desde, hasta, capturada], i) => ({
      asiento: i % 2,
      accion: {
        tipo: 'mover',
        camino: [desde, hasta],
        capturadas: capturada === undefined ? [] : [capturada],
      },
    })),
    tiempoMs: 0,
    nivel: 'normal',
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('turno')).toContainText('Tienes que capturar');
  await expect(page.getByTestId('piezas-1')).toHaveText('7');
  // Solo puede capturar el peón de h6, que queda elegido: se toca la casilla final, a3.
  await casilla(page, c('a3')).click();
  const recorridos = page.getByTestId('recorridos');
  await expect(recorridos).toBeVisible();
  await expect(page.getByTestId('recorrido-0')).toHaveText('h6 → f8 → d6 → a3 (3 piezas)');
  await expect(page.getByTestId('recorrido-1')).toHaveText('h6 → f8 → c5 → a3 (3 piezas)');
  await page.getByTestId('recorrido-cancelar').click();
  await expect(recorridos).toHaveCount(0);
  await casilla(page, c('a3')).click();
  await page.getByTestId('recorrido-1').click();
  await expect(page.getByTestId(`ficha-${c('a3')}`).locator('.corona')).toHaveCount(1);
  await expect(page.getByTestId('piezas-1')).toHaveText('4');
});

test('el buscador encuentra las Damas por «shashki» y «rusas»', async ({ page }) => {
  await page.goto('./?rapido');
  for (const texto of ['shashki', 'rusas', 'brasileñas']) {
    await page.getByTestId('buscar').fill(texto);
    await expect(page.getByTestId('juego-damas')).toBeVisible();
  }
});

test('la guía explica las brasileñas y las rusas con su ejemplo', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'damas');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Brasileñas y rusas');
  await expect(guia.getByTestId('ejemplo-alPaso')).toContainText('c6 → e8 → h5');
});

test('damas rusas en red: los dos ven el nombre', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'damas');
  await elegir(ana.getByTestId('damas-rusa'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) {
    await expect(p.getByTestId('damas-nombre')).toHaveText('Damas rusas');
    await expect(p.locator('[data-testid="tablero-damas"] .casilla')).toHaveCount(64);
  }
});
