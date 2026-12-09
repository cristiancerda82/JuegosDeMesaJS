import { expect, test, type Browser, type Page } from '@playwright/test';
import {
  CONFIG_TOMATE_POR_DEFECTO,
  crearAzar,
  iaTomateBasica,
  tomate,
  VERSION_MOTOR,
  type EstadoTomate,
  type IdCarta,
} from '@juegos/engine';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Tomate (spec juego-tomate y mesa-cliente).

/** Toca la esquina superior izquierda, que queda a la vista aunque las cartas se solapen. */
const ESQUINA = { position: { x: 8, y: 8 } };

async function empezar(page: Page, query: string, opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'tomate');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.locator('.carta-mano').first()).toBeVisible();
}

/** Deja guardada una partida recién empezada con esa semilla y la abre. */
async function abrirGuardada(page: Page, semilla: string) {
  await page.goto('./?rapido');
  await page.evaluate((g) => localStorage.setItem('juegos-de-mesa/partida', JSON.stringify(g)), {
    version: 1,
    motor: VERSION_MOTOR,
    juego: 'tomate',
    config: CONFIG_TOMATE_POR_DEFECTO,
    semilla,
    jugadas: [],
    tiempoMs: 0,
    nivel: 'normal',
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.locator('.carta-mano').first()).toBeVisible();
}

/** Lo que decide la IA normal en el asiento que le toca. */
function decideIA(e: EstadoTomate): EstadoTomate {
  const accion = iaTomateBasica.decidir(
    tomate.vistaDe(e, e.turno),
    tomate.accionesLegales(e, e.turno),
    crearAzar('e2e'),
  ).accion;
  return tomate.transicion(e, e.turno, accion);
}

/** La primera semilla en la que, si el jugador (asiento 0) pasa, juega un solo rival. */
function semillaConUnoSolo(): string {
  for (let i = 0; ; i++) {
    const r = tomate.crear(CONFIG_TOMATE_POR_DEFECTO, `tomate-baceta-${i}`);
    if (!r.ok) continue;
    let e = decideIA(r.valor); // Quien da (el asiento 4) decide si toma la muestra.
    if (e.tomoMuestra) continue;
    e = tomate.transicion(e, 0, { tipo: 'pasar' });
    while (e.fase === 'decidir') e = decideIA(e);
    if (e.fase === 'baceta' && e.turno === 0) return `tomate-baceta-${i}`;
  }
}

/** Juega la carta jugable menor de la mano. */
async function jugarCarta(page: Page) {
  const jugables = (await page
    .locator('.carta-mano.jugable')
    .evaluateAll((els) => els.map((el) => el.getAttribute('data-carta')!))) as IdCarta[];
  if (jugables.length === 0) return;
  const carta = [...jugables].sort()[0]!;
  await page.locator(`[data-testid="mano-${carta}"]`).click(ESQUINA);
  await page.getByTestId('mesa').click();
}

const ESPERA = [
  '.carta-mano.jugable',
  '[data-testid="fin"]',
  '[data-testid="panel-mano"]',
  '[data-testid="tomate-jugar"]',
  '[data-testid="tomate-mirar"]',
  '[data-testid="tomate-tomar-baceta"]',
  '[data-testid="panel-descarte"]',
].join(', ');

/** Juega desde la UI: mira, juega todas las manos, toma la baceta y cierra cada resumen. */
async function jugarTomate(page: Page, parar: () => Promise<boolean> = async () => false) {
  const fin = page.getByTestId('fin');
  const panel = page.getByTestId('panel-mano');
  for (let jugadas = 0; jugadas < 1500; jugadas++) {
    await page.locator(ESPERA).first().waitFor();
    if ((await fin.isVisible()) || (await parar())) return;
    if (await panel.isVisible()) {
      await expect(panel.getByTestId('resumen-tomate')).toBeVisible();
      await page.getByTestId('siguiente-mano').click();
    } else if (await page.getByTestId('tomate-mirar').isVisible()) {
      await page.getByTestId('tomate-mirar').click();
    } else if (await page.getByTestId('tomate-jugar').isVisible()) {
      await page.getByTestId('tomate-jugar').click();
    } else if (await page.getByTestId('tomate-tomar-baceta').isVisible()) {
      await page.getByTestId('tomate-tomar-baceta').click();
    } else if (await page.getByTestId('panel-descarte').isVisible()) {
      await page.getByTestId('panel-descarte').locator('button').first().click();
    } else {
      await jugarCarta(page);
    }
  }
  throw new Error('La partida de Tomate no terminó');
}

test('el Tomate está en «Bazas con contrato o subasta»', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-bazasContrato').click();
  await expect(page.getByTestId('juego-tomate')).toBeVisible();
});

test('empieza con 3 cartas, la muestra y el plato, y el jugador decide el primero', async ({
  page,
}) => {
  await empezar(page, 'rapido&semilla=tomate-empezar');
  await expect(page.locator('.carta-mano')).toHaveCount(3);
  await expect(page.getByTestId('muestra')).toBeVisible();
  await expect(page.getByTestId('plato')).toHaveText('Plato: 3');
  await expect(page.getByTestId('mano-tomate')).toHaveText('Mano 1 de 12');
  await expect(page.getByTestId('tomate-jugar')).toBeVisible();
  await page.screenshot({ path: `test-results/tomate-mesa-${page.viewportSize()!.width}.png` });
});

test('pasar: el jugador queda fuera de la mano', async ({ page }) => {
  await empezar(page, 'rapido&semilla=tomate-pasar');
  await page.getByTestId('tomate-pasar').click();
  await expect(page.getByTestId('detalle-propio')).toContainText('pasa');
});

test('jugar la mano y llegar al resumen con el tomate', async ({ page }) => {
  await empezar(page, 'rapido&semilla=tomate-jugar');
  await page.getByTestId('tomate-jugar').click();
  await expect(page.getByTestId('detalle-propio')).toContainText('juega');
  const panel = page.getByTestId('panel-mano');
  await jugarTomate(page, () => panel.isVisible());
  await expect(panel.getByTestId('resumen-tomate')).toBeVisible();
  await page.screenshot({ path: `test-results/tomate-resumen-${page.viewportSize()!.width}.png` });
});

test('tomar la baceta cuando juega uno solo', async ({ page }) => {
  await abrirGuardada(page, semillaConUnoSolo());
  await page.getByTestId('tomate-pasar').click();
  await expect(page.getByTestId('tomate-tomar-baceta')).toBeVisible();
  await page.getByTestId('tomate-tomar-baceta').click();
  await expect(page.getByTestId('marca-tomate')).toHaveText('Juegas con la baceta');
  await expect(page.locator('.carta-mano')).toHaveCount(3);
});

test('tomar la muestra al dar: se suelta una carta', async ({ page }) => {
  test.setTimeout(120_000);
  // En la segunda mano da el jugador.
  await empezar(page, 'rapido&semilla=tomate-muestra');
  await jugarTomate(page, () => page.getByTestId('tomate-tomar-muestra').isVisible());
  await page.getByTestId('tomate-tomar-muestra').click();
  const panel = page.getByTestId('panel-descarte');
  await expect(panel.locator('button')).toHaveCount(4);
  await panel.locator('button').first().click();
  await expect(page.locator('.carta-mano')).toHaveCount(3);
  await expect(page.getByTestId('marca-tomate')).toContainText('necesitas 2 bazas');
});

test('partida de Tomate completa', async ({ page }) => {
  test.setTimeout(300_000);
  await empezar(page, 'rapido&semilla=tomate-completa', async (p) => {
    await elegir(p.getByTestId('tomate-jugadores-3'));
    await elegir(p.getByLabel('6 manos', { exact: true }));
  });
  await jugarTomate(page);
  const fin = page.getByTestId('fin');
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('clasificacion-tomate')).toBeVisible();
});

test('al recargar una partida de Tomate se continúa con la misma mano', async ({ page }) => {
  await empezar(page, 'semilla=tomate-retomar');
  const antes = await page
    .locator('.carta-mano')
    .evaluateAll((els) => els.map((e) => e.getAttribute('data-carta')));
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  for (const c of antes) {
    await expect(page.locator(`.carta-mano[data-carta="${c}"]`)).toBeVisible();
  }
});

test('el Tomate de 6 cabe en 360 × 640', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=tomate-pequena', (p) => elegir(p.getByTestId('tomate-jugadores-6')));
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await expect(page.getByTestId('tomate-jugar')).toBeInViewport();
  await page.screenshot({ path: 'test-results/tomate-360.png' });
});

test('la guía explica la baceta y el cobro con su ejemplo', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'tomate');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('La baceta');
  await expect(guia.getByTestId('ejemplo-cobro')).toContainText('tomate: paga 9');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Tomate en red: lo que decide uno lo ve el otro', async ({ browser }) => {
  test.setTimeout(120_000);
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'tomate');
  await elegir(ana.getByTestId('tomate-jugadores-3'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  // Ana es la mano (asiento 0): decide la primera, y Luis lo ve.
  await expect(ana.getByTestId('tomate-jugar')).toBeVisible();
  await ana.getByTestId('tomate-pasar').click();
  await expect(luis.getByTestId('asiento-0')).toContainText('pasa');
});
