import { expect, test, type Browser, type Page } from '@playwright/test';
import { abrirJuego, elegirJuegoDeSala } from './menu';

/** Terminar la partida antes (spec terminar-partida-antes). */

test('Escoba contra la IA: cancelar sigue la partida; confirmar la termina con el marcador', async ({
  page,
}) => {
  await page.goto('./?rapido&semilla=terminar');
  await abrirJuego(page, 'escoba');
  await page.getByTestId('empezar').click();
  await expect(page.locator('.carta-mano')).toHaveCount(3);

  await page.getByTestId('terminar-partida').click();
  const dialogo = page.getByTestId('dialogo-terminar');
  await expect(dialogo).toContainText('¿Terminar la partida ahora?');
  // Sin manos terminadas, el marcador está empatado.
  await expect(page.getByTestId('marcador-terminar')).toHaveText('Si terminas ahora, es empate.');
  await page.getByTestId('cancelar-terminar').click();
  await expect(dialogo).toBeHidden();
  await expect(page.getByTestId('fin')).toBeHidden();

  await page.getByTestId('terminar-partida').click();
  await page.getByTestId('confirmar-terminar').click();
  const fin = page.getByTestId('fin');
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('fin-anticipado')).toContainText(
    'Partida terminada antes de tiempo',
  );
  await expect(fin).toContainText('Empate');

  // En las estadísticas va aparte.
  await fin.getByTestId('fin-menu').click();
  await page.getByTestId('ver-estadisticas').click();
  await expect(page.getByTestId('estadisticas-escoba').getByTestId('terminadas-antes')).toHaveText(
    '1',
  );
  await expect(page.getByTestId('estadisticas-escoba').getByTestId('jugadas')).toHaveText('0');
});

test('un solitario y una Brisca a una mano no ofrecen terminar antes', async ({ page }) => {
  await page.goto('./?rapido&semilla=terminar');
  await abrirJuego(page, 'klondike');
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('ver-ayuda')).toBeVisible();
  await expect(page.getByTestId('terminar-partida')).toHaveCount(0);

  await page.goto('./?rapido&semilla=terminar');
  await abrirJuego(page, 'brisca');
  await page.getByTestId('empezar').click();
  await expect(page.locator('.carta-mano')).toHaveCount(3);
  await expect(page.getByTestId('terminar-partida')).toHaveCount(0);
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

test('Escoba en red: uno propone y el otro rechaza; luego propone y el otro acepta', async ({
  browser,
}) => {
  test.setTimeout(120_000);
  const ana = await jugador(browser);
  const luis = await jugador(browser);
  await abrirRed(ana, 'Ana');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'escoba');
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await abrirRed(luis, 'Luis');
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await ana.getByTestId('empezar-red').click();
  for (const p of [ana, luis]) await expect(p.locator('.carta-mano')).toHaveCount(3);

  // Ana propone; Luis ve la votación y rechaza.
  await ana.getByTestId('terminar-partida').click();
  await expect(ana.getByTestId('dialogo-terminar')).toContainText('¿Proponer terminar la partida?');
  await ana.getByTestId('confirmar-terminar').click();
  await expect(ana.getByTestId('votacion')).toContainText('Esperando a los demás');
  await expect(luis.getByTestId('votacion')).toContainText('Ana propone terminar la partida');
  await luis.getByTestId('votar-no').click();
  for (const p of [ana, luis]) {
    await expect(p.getByTestId('votacion-rechazada')).toBeVisible();
    await expect(p.getByTestId('fin')).toBeHidden();
  }

  // Luis propone (Ana aún tiene que esperar para repetir) y Ana acepta.
  await luis.getByTestId('terminar-partida').click();
  await luis.getByTestId('confirmar-terminar').click();
  await expect(ana.getByTestId('votacion')).toContainText('Luis propone terminar la partida');
  await ana.getByTestId('votar-si').click();
  for (const p of [ana, luis]) {
    await expect(p.getByTestId('fin').getByTestId('fin-anticipado')).toBeVisible();
  }
});
