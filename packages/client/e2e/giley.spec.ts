import { expect, test, type Browser, type Page } from '@playwright/test';
import { cartaDeId, giley, valorGiley, VERSION_MOTOR, type IdCarta } from '@juegos/engine';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Giley (spec juego-giley y mesa-cliente).

async function empezar(page: Page, query: string, jugadores?: number) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'giley');
  if (jugadores) await elegir(page.getByTestId(`giley-jugadores-${jugadores}`));
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('mano')).toBeVisible();
}

const mano = (page: Page) => page.locator('[data-testid="mano"] [data-carta]');

/** La primera semilla con la que el rival (asiento 1, que habla primero) tiene esas dos cartas. */
function semillaCon(prefijo: string, cumple: (cartas: readonly IdCarta[]) => boolean): string {
  for (let i = 0; ; i++) {
    const r = giley.crear({ jugadores: 2 }, `${prefijo}-${i}`);
    if (r.ok && cumple(r.valor.manos[1]!)) return `${prefijo}-${i}`;
  }
}
const mismoPalo = (c: readonly IdCarta[]) => cartaDeId(c[0]!)!.palo === cartaDeId(c[1]!)!.palo;
const conAs = (c: readonly IdCarta[]) => c.some((x) => valorGiley(x) === 11);

/** Deja guardada una partida de 2 recién empezada con esa semilla y la abre. */
async function abrirGuardada(page: Page, semilla: string) {
  await page.goto('./?rapido');
  await page.evaluate((g) => localStorage.setItem('juegos-de-mesa/partida', JSON.stringify(g)), {
    version: 1,
    motor: VERSION_MOTOR,
    juego: 'giley',
    config: { jugadores: 2 },
    semilla,
    jugadas: [],
    tiempoMs: 0,
    nivel: 'normal',
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('mano')).toBeVisible();
}

/** Espera a que le toque al jugador, termine la mano o la partida. */
async function esperar(page: Page) {
  await page
    .locator(
      '[data-testid="fin"], [data-testid="siguiente-mano"], [data-testid="retirarse"], [data-testid="cambiar"]',
    )
    .first()
    .waitFor({ timeout: 30_000 });
}

/** Pasa o acepta hasta el descarte. */
async function hastaElDescarte(page: Page) {
  for (let i = 0; i < 20 && !(await page.getByTestId('cambiar').isVisible()); i++) {
    await esperar(page);
    if (await page.getByTestId('cambiar').isVisible()) break;
    if (await page.getByTestId('siguiente-mano').isVisible())
      await page.getByTestId('siguiente-mano').click();
    else if (await page.getByTestId('pasar').isVisible()) await page.getByTestId('pasar').click();
    else if (await page.getByTestId('igualar').isVisible())
      await page.getByTestId('igualar').click();
  }
  await expect(page.getByTestId('cambiar')).toBeVisible();
}

test('el Giley está en «Envite y apuestas»', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-envite').click();
  await expect(page.getByTestId('juego-giley')).toBeVisible();
});

test('empieza con 2 cartas, la postura en el bote y los puntos a la vista', async ({ page }) => {
  await empezar(page, 'rapido&semilla=giley-empezar');
  await expect(mano(page)).toHaveCount(2);
  await expect(page.getByTestId('info-mano')).toContainText('Postura: 2');
  await expect(page.getByTestId('fase')).toHaveText('Primer envite');
  await expect(page.getByTestId('botes')).toContainText('2');
  await expect(page.getByTestId('mis-puntos')).toBeVisible();
  await page.screenshot({ path: `test-results/giley-mesa-${page.viewportSize()!.width}.png` });
});

test('si pasan los dos, cada uno recibe 2 cartas más', async ({ page }) => {
  // Sin dos del mismo palo ni As, el rival pasa.
  await abrirGuardada(
    page,
    semillaCon('giley-pasan', (c) => !mismoPalo(c) && !conAs(c)),
  );
  await expect(page.getByTestId('pasar')).toBeVisible();
  await expect(page.getByTestId('aviso')).toContainText('pasa');
  await page.getByTestId('pasar').click();
  await expect(mano(page)).toHaveCount(4);
  await expect(page.getByTestId('fase')).toHaveText('Segundo envite');
});

test('envidar y que el rival no quiera: el bote sin enseñar', async ({ page }) => {
  await abrirGuardada(
    page,
    semillaCon('giley-envidar', (c) => !mismoPalo(c) && !conAs(c)),
  );
  await expect(page.getByTestId('subir')).toHaveText('Envido 2');
  await page.getByTestId('subir').click();
  const panel = page.getByTestId('panel-mano');
  await expect(panel.getByTestId('sin-ensenar')).toContainText('Te llevas el bote (4)');
});

test('no querer el envite del rival', async ({ page }) => {
  // Con dos del mismo palo, el rival envida.
  await abrirGuardada(page, semillaCon('giley-noquiero', mismoPalo));
  await expect(page.getByTestId('igualar')).toHaveText('Acepto 2');
  await page.getByTestId('retirarse').click();
  await expect(page.getByTestId('panel-mano').getByTestId('sin-ensenar')).toBeVisible();
});

test('descartarse de dos cartas', async ({ page }) => {
  await empezar(page, 'rapido&semilla=giley-descarte', 2);
  await hastaElDescarte(page);
  await expect(page.getByTestId('fase')).toHaveText('Descarte');
  await expect(page.getByTestId('cambiar')).toHaveText('Me quedo con todas');
  const cartas = await mano(page).evaluateAll((els) =>
    els.map((e) => e.getAttribute('data-carta')!),
  );
  await page.getByTestId(`carta-${cartas[0]}`).click();
  await page.getByTestId(`carta-${cartas[1]}`).click();
  await expect(page.getByTestId('cambiar')).toHaveText('Descartar 2 cartas');
  await page.screenshot({ path: `test-results/giley-descarte-${page.viewportSize()!.width}.png` });
  await page.getByTestId('cambiar').click();
  await expect(page.getByTestId('cambio-0')).toHaveText('Cambia 2');
  await expect(mano(page)).toHaveCount(4);
  for (const c of cartas.slice(0, 2))
    await expect(page.locator(`[data-testid="mano"] [data-carta="${c}"]`)).toHaveCount(0);
});

test('partida de Giley completa contra la IA', async ({ page }) => {
  test.setTimeout(300_000);
  await empezar(page, 'rapido&semilla=giley-completa', 2);
  const fin = page.getByTestId('fin');
  for (let paso = 0; paso < 2_000; paso++) {
    await esperar(page);
    if (await fin.isVisible()) break;
    if (await page.getByTestId('siguiente-mano').isVisible()) {
      await expect(page.getByTestId('resumen-giley')).toBeVisible();
      await page.getByTestId('siguiente-mano').click();
    } else if (await page.getByTestId('cambiar').isVisible()) {
      await page.getByTestId('cambiar').click();
    } else if (await page.getByTestId('subir').isVisible()) {
      await page.getByTestId('atajo-allin').click();
      await page.getByTestId('subir').click();
    } else if (await page.getByTestId('igualar').isVisible()) {
      await page.getByTestId('igualar').click();
    } else {
      await page.getByTestId('pasar').click();
    }
  }
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('clasificacion-giley')).toBeVisible();
  await expect(fin.getByTestId('posicion-0')).toBeVisible();
  await page.screenshot({ path: `test-results/giley-fin-${page.viewportSize()!.width}.png` });
});

test('al recargar una partida de Giley se continúa con la misma mano', async ({ page }) => {
  await empezar(page, 'semilla=giley-retomar', 2);
  await expect(mano(page)).toHaveCount(2);
  const antes = await mano(page).evaluateAll((els) => els.map((e) => e.getAttribute('data-carta')));
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  for (const c of antes) {
    await expect(page.locator(`[data-testid="mano"] [data-carta="${c}"]`)).toBeVisible();
  }
});

test('el Giley de 5 entra en 360 × 640 sin scroll horizontal', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'rapido&semilla=giley-pequena', 5);
  await esperar(page);
  const sinScroll = async () => {
    await page.waitForFunction(() => document.getAnimations().length === 0);
    const anchos = await page.evaluate(() => ({
      pagina: document.documentElement.scrollWidth,
      ventana: window.innerWidth,
    }));
    expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  };
  await sinScroll();
  for (let a = 1; a <= 4; a++) await expect(page.getByTestId(`puesto-${a}`)).toBeVisible();
  await expect(mano(page).last()).toBeInViewport();
  await page.screenshot({ path: 'test-results/giley5-360.png' });
});

test('la guía explica los puntos y el desempate con sus ejemplos', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'giley');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Los puntos');
  await expect(guia.getByTestId('ejemplo-puntos')).toContainText('41: giley');
  await expect(guia.getByTestId('ejemplo-desempate')).toContainText('Gana el Rival 1');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Giley en red: lo que hace uno lo ve el otro', async ({ browser }) => {
  test.setTimeout(120_000);
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'giley');
  await elegir(ana.getByTestId('giley-jugadores-2'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) await expect(mano(p)).toHaveCount(2);
  // Da Ana (el asiento 0): habla primero Luis.
  await luis.getByTestId('pasar').click();
  await expect(ana.getByTestId('aviso')).toContainText('Luis pasa');
  await ana.getByTestId('pasar').click();
  for (const p of [ana, luis]) await expect(mano(p)).toHaveCount(4);
});
