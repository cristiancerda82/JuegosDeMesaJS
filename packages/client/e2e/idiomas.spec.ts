import { expect, test, type Browser, type Page } from '@playwright/test';
import type { IdJuego } from '../src/sesion/juegos';
import { T, type Idioma } from '../src/textos';
import { EN } from '../src/textos/en';
import { PT } from '../src/textos/pt';
import { conIdioma } from './idioma';
import { abrirAjustes, abrirJuego, elegirJuegoDeSala } from './menu';

// Spec idiomas: el inglés y el portugués en el menú, las opciones, las mesas, la guía, el buscador,
// el selector y el juego en red.

/** Palabras de la interfaz en español que no deben aparecer con el inglés activo. */
const ESPANOL =
  /\b(Turno|Mazo|Bazas?|Rival|Puntos|Siguiente|Jugar|Menú|Descartar|Robar|[Oo]ros|[Cc]opas|[Ee]spadas|[Bb]astos|Sota|Caballo)\b/;

/** Las del español que no existen en portugués (copas, espadas o descartar se escriben igual). */
const ESPANOL_EN_PT =
  /\b(Mazo|Bazas?|Rival|Puntos|Siguiente|Jugar|Robar|[Oo]ros|[Bb]astos|Sota|Caballo)\b|Menú/;

/** Un juego de cada familia, todos con nombre en inglés. */
const UNO_POR_FAMILIA: readonly IdJuego[] = [
  'klondike',
  'brisca',
  'tute',
  'manilla',
  'picas',
  'corazones',
  'ginRummy',
  'escoba',
  'ochoLoco',
  'blackjack',
];

async function sinScrollHorizontal(page: Page) {
  await page.waitForFunction(() => document.getAnimations().length === 0);
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
}

test('con ?idioma=en el menú está en inglés y el documento declara lang="en"', async ({ page }) => {
  await page.goto('./?rapido&idioma=en');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page).toHaveTitle(EN.app.titulo);
  await expect(page.getByTestId('familia-bazasEvitar')).toContainText(EN.menu.familias.bazasEvitar);
  await expect(page.locator('body')).not.toContainText(ESPANOL);
});

test('el buscador encuentra Hearts por «hearts» y por «corazones»', async ({ page }) => {
  await page.goto('./?rapido&idioma=en');
  for (const texto of ['hearts', 'corazones']) {
    await page.getByTestId('buscar').fill(texto);
    await expect(page.getByTestId('juego-corazones')).toBeVisible();
    await expect(page.getByTestId('juego-corazones')).toContainText('Hearts');
  }
});

test('una partida de un juego de cada familia, con sus textos en inglés', async ({ page }) => {
  test.setTimeout(240_000);
  await page.goto('./?rapido&idioma=en');
  for (const juego of UNO_POR_FAMILIA) {
    await abrirJuego(page, juego);
    await expect(page.locator('body')).not.toContainText(ESPANOL);
    await page.getByTestId('empezar').click();
    await page.waitForFunction(() => document.getAnimations().length === 0);
    await expect(page.locator('body')).not.toContainText(ESPANOL);
    await page.getByTestId('volver-menu').click();
  }
});

test('la Brisca en inglés: las cartas se anuncian en inglés y la guía también', async ({
  page,
}) => {
  await page.goto('./?rapido&idioma=en');
  await abrirJuego(page, 'brisca');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText(EN.ayuda.titulo.brisca);
  await expect(guia).toContainText('What each card is worth');
  await page.getByRole('button', { name: EN.ayuda.cerrar }).click();
  await page.getByTestId('empezar').click();
  const carta = page.locator('[data-testid="mano"] [aria-label]').first();
  await expect(carta).toHaveAttribute('aria-label', / of (coins|cups|swords|clubs)$/);
});

test('el selector cambia el idioma, se recuerda y la partida guardada sigue', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'brisca');
  await page.getByTestId('empezar').click();
  await page.getByTestId('volver-menu').click();
  await abrirAjustes(page);
  await page.getByTestId('idioma').selectOption('en');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.getByRole('button', { name: EN.menu.continuar }).click();
  await expect(page.getByTestId('turno')).toBeVisible();
  await expect(page.locator('body')).not.toContainText(ESPANOL);
});

test('en inglés, el menú, las opciones y las mesas entran en 360 × 640', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  test.setTimeout(240_000);
  await conIdioma(page, 'en');
  await page.goto('./?rapido');
  await sinScrollHorizontal(page);
  for (const juego of UNO_POR_FAMILIA) {
    await abrirJuego(page, juego);
    await sinScrollHorizontal(page);
    await page.getByTestId('empezar').click();
    await sinScrollHorizontal(page);
    await page.getByTestId('volver-menu').click();
  }
});

test('con ?idioma=pt el menú está en portugués y el documento declara lang="pt-BR"', async ({
  page,
}) => {
  await page.goto('./?rapido&idioma=pt');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page).toHaveTitle(PT.app.titulo);
  await expect(page.getByTestId('familia-bazasEvitar')).toContainText(PT.menu.familias.bazasEvitar);
  await expect(page.locator('body')).not.toContainText(ESPANOL_EN_PT);
});

test('una partida de un juego de cada familia, con sus textos en portugués', async ({ page }) => {
  test.setTimeout(240_000);
  await page.goto('./?rapido&idioma=pt');
  for (const juego of UNO_POR_FAMILIA) {
    await abrirJuego(page, juego);
    await expect(page.locator('body')).not.toContainText(ESPANOL_EN_PT);
    await page.getByTestId('empezar').click();
    await page.waitForFunction(() => document.getAnimations().length === 0);
    await expect(page.locator('body')).not.toContainText(ESPANOL_EN_PT);
    await page.getByTestId('volver-menu').click();
  }
});

test('la Brisca en portugués: las cartas se anuncian en portugués y la guía también', async ({
  page,
}) => {
  await page.goto('./?rapido&idioma=pt');
  await abrirJuego(page, 'brisca');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText(PT.ayuda.titulo.brisca);
  await expect(guia).toContainText('O que vale cada carta');
  await page.getByRole('button', { name: PT.ayuda.cerrar }).click();
  await page.getByTestId('empezar').click();
  const carta = page.locator('[data-testid="mano"] [aria-label]').first();
  await expect(carta).toHaveAttribute('aria-label', / de (ouros|copas|espadas|paus)$/);
});

test('en portugués, el menú, las opciones y las mesas entran en 360 × 640', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  test.setTimeout(240_000);
  await conIdioma(page, 'pt');
  await page.goto('./?rapido');
  await sinScrollHorizontal(page);
  for (const juego of UNO_POR_FAMILIA) {
    await abrirJuego(page, juego);
    await sinScrollHorizontal(page);
    await page.getByTestId('empezar').click();
    await sinScrollHorizontal(page);
    await page.getByTestId('volver-menu').click();
  }
});

/** Un jugador en su propio navegador, con su idioma. */
async function jugadorEn(browser: Browser, idioma: Idioma): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await conIdioma(page, idioma);
  await page.goto('./?rapido');
  return page;
}

async function abrirRed(page: Page, nombre: string) {
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
}

test('una sala con un jugador en inglés y otro en español, y un error del servidor en portugués', async ({
  browser,
}) => {
  const ana = await jugadorEn(browser, 'en');
  const luis = await jugadorEn(browser, 'es');
  const rui = await jugadorEn(browser, 'pt');

  await abrirRed(ana, 'Ana');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'brisca');
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  expect(codigo).toMatch(/^[A-Z]{5}$/);

  await abrirRed(luis, 'Luis');
  await luis.getByTestId('codigo').fill(codigo);
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('esperando-anfitrion')).toHaveText(T.red.esperandoAnfitrion);
  await expect(ana.getByTestId('asiento-sala-1')).toContainText('Luis');
  await expect(ana.getByTestId('sala-espera')).toContainText(EN.red.libresIA);

  await ana.getByTestId('empezar-red').click();
  for (const p of [ana, luis]) await expect(p.locator('.carta-mano')).toHaveCount(3);
  await expect(ana.locator('[data-testid="mano"] [aria-label]').first()).toHaveAttribute(
    'aria-label',
    / of (coins|cups|swords|clubs)$/,
  );
  await expect(luis.locator('[data-testid="mano"] [aria-label]').first()).toHaveAttribute(
    'aria-label',
    / de (oros|copas|espadas|bastos)$/,
  );

  // Una sala que no existe: el servidor responde con su código y el cliente lo dice en portugués.
  await abrirRed(rui, 'Rui');
  await rui.getByTestId('codigo').fill(codigo === 'ZZZZZ' ? 'YYYYY' : 'ZZZZZ');
  await rui.getByTestId('unirse').click();
  await expect(rui.getByTestId('aviso-red')).toHaveText(PT.red.errores['sin-sala']);
});
