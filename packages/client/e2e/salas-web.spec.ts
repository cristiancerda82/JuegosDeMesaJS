import { expect, test } from '@playwright/test';
import { abrirJuego } from './menu';

// Change salas-solo-app: en la web las salas no se crean, se ofrece la app (spec partidas-en-red).
// Las demás pruebas de red crean salas en la web gracias a `?rapido`.

const PLAY = 'https://play.google.com/store/apps/details?id=com.crissdeveloper.juegosdemesa';

test('en la web, «Jugar en red» deja unirse pero no crear, y enlaza a la app', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByTestId('enlace-play')).toHaveAttribute('href', PLAY);
  await page.getByTestId('jugar-en-red').click();
  await expect(page.getByTestId('crear-sala')).toHaveCount(0);
  await expect(page.getByTestId('descargar-app')).toHaveAttribute('href', PLAY);
  await expect(page.getByTestId('codigo')).toBeVisible();
  await expect(page.getByTestId('unirse')).toBeVisible();
});

test('en la web, las opciones de la Escoba no ofrecen «Empezar en red»', async ({ page }) => {
  await page.goto('./');
  await abrirJuego(page, 'escoba');
  await expect(page.getByTestId('empezar')).toBeVisible();
  await expect(page.getByTestId('empezar-en-red')).toHaveCount(0);
  await expect(page.getByTestId('nombre-red')).toHaveCount(0);
  await expect(page.getByTestId('descargar-app')).toBeVisible();
});

test('los solitarios no ofrecen la app en las opciones', async ({ page }) => {
  await page.goto('./');
  await abrirJuego(page, 'klondike');
  await expect(page.getByTestId('descargar-app')).toHaveCount(0);
});

test('una sala creada en la app se abre desde la web con el enlace', async ({ browser }) => {
  const ana = await (await browser.newContext()).newPage();
  await ana.goto('./?salas-web');
  await abrirJuego(ana, 'escoba');
  await ana.getByTestId('nombre-red').fill('Ana');
  await ana.getByTestId('empezar-en-red').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;

  const luis = await (await browser.newContext()).newPage();
  await luis.goto(`./?sala=${codigo}`);
  await luis.getByTestId('nombre').fill('Luis');
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await expect(ana.getByTestId('sala-espera')).toContainText('Luis');
});
