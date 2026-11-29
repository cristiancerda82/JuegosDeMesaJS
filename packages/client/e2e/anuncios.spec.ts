import { expect, test, type Page } from '@playwright/test';
import { abrirJuego, elegirJuegoDeSala } from './menu';

/**
 * Anuncios con el proveedor falso (`?anuncios=falso`), que apunta en `data-anuncios` de `<body>`
 * cada anuncio pedido (spec anuncios y mesa-cliente; change anuncios).
 */

async function empezarKlondike(page: Page) {
  await abrirJuego(page, 'klondike');
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('movimientos')).toHaveText('0');
}

/** Abandona el Klondike en curso, que lleva directamente a la pantalla de fin. */
async function abandonar(page: Page) {
  await page.getByRole('button', { name: 'Abandonar' }).click();
  await expect(page.getByTestId('fin')).toBeVisible();
}

async function revancha(page: Page) {
  await page.getByTestId('revancha').click();
  await expect(page.getByTestId('fin')).toBeHidden();
  await expect(page.getByTestId('movimientos')).toHaveText('0');
}

function anunciosPedidos(page: Page) {
  return page.locator('body').getAttribute('data-anuncios');
}

test.beforeEach(({ page }) => {
  page.on('dialog', (d) => void d.accept());
});

test('el intersticial llega desde la tercera partida y no se repite antes de 3 minutos', async ({
  page,
}) => {
  await page.clock.install();
  await page.goto('./?rapido&anuncios=falso&semilla=anuncios-1');
  await empezarKlondike(page);

  // Las dos primeras partidas terminadas, sin anuncio.
  for (let i = 0; i < 2; i++) {
    await abandonar(page);
    await revancha(page);
    expect(await anunciosPedidos(page)).toBeNull();
  }
  // Tercera: el anuncio va entre el botón y la revancha, nunca al aparecer el fin.
  await abandonar(page);
  expect(await anunciosPedidos(page)).toBeNull();
  await revancha(page);
  expect(await anunciosPedidos(page)).toBe('intersticial');

  // Un minuto después, volver al menú no pide otro.
  await page.clock.fastForward('01:00');
  await abandonar(page);
  await page.getByTestId('fin-menu').click();
  await expect(page.getByTestId('buscar')).toBeVisible();
  expect(await anunciosPedidos(page)).toBe('intersticial');

  // Pasados los 3 minutos, sí.
  await page.clock.fastForward('02:01');
  await empezarKlondike(page);
  await abandonar(page);
  await page.getByTestId('fin-menu').click();
  await expect(page.getByTestId('buscar')).toBeVisible();
  expect(await anunciosPedidos(page)).toBe('intersticial,intersticial');
});

test('sin el proveedor falso (la web sin AdSense) no se pide ningún anuncio', async ({ page }) => {
  await page.goto('./?rapido&semilla=anuncios-2');
  await empezarKlondike(page);
  for (let i = 0; i < 4; i++) {
    await abandonar(page);
    await revancha(page);
  }
  expect(await anunciosPedidos(page)).toBeNull();
  // Las pistas siguen siendo gratis y sin panel.
  for (let i = 0; i < 5; i++) await page.getByTestId('pista').click();
  await expect(page.getByTestId('pista')).toHaveText('Pista');
  await expect(page.getByTestId('pista-anuncio')).toBeHidden();
});

/** Juega la Brisca en red contra la IA hasta el fin. */
async function jugarBriscaHastaElFin(page: Page) {
  for (let jugadas = 0; jugadas < 60; jugadas++) {
    const turno = page.locator('.carta-mano.jugable, [data-testid="fin"]').first();
    await expect(turno).toBeVisible({ timeout: 20_000 });
    if (await page.getByTestId('fin').isVisible()) return;
    await page.locator('.carta-mano.jugable').first().click();
    await page.getByTestId('mesa').click();
  }
  throw new Error('La Brisca no terminó');
}

test('en red, la revancha no pide intersticial y salir de la sala sí, si toca', async ({
  page,
}) => {
  test.setTimeout(240_000);
  await page.clock.install();
  await page.goto('./?rapido&anuncios=falso&semilla=anuncios-3');
  // Tres partidas locales: la tercera revancha ya pide el intersticial.
  await empezarKlondike(page);
  for (let i = 0; i < 3; i++) {
    await abandonar(page);
    await revancha(page);
  }
  expect(await anunciosPedidos(page)).toBe('intersticial');
  await page.getByTestId('volver-menu').click();

  // Sala de Brisca con la IA en el otro asiento; el reloj salta los 3 minutos.
  await page.clock.fastForward('03:01');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill('Ana');
  await page.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(page, 'brisca');
  await page.getByTestId('empezar').click();
  await page.getByTestId('empezar-red').click();

  await jugarBriscaHastaElFin(page);
  await page.getByTestId('revancha').click();
  await expect(page.getByTestId('fin')).toBeHidden();
  expect(await anunciosPedidos(page)).toBe('intersticial');

  await jugarBriscaHastaElFin(page);
  await page.getByTestId('fin-menu').click();
  await expect(page.getByTestId('buscar')).toBeVisible();
  expect(await anunciosPedidos(page)).toBe('intersticial,intersticial');
});

async function pedirPistasGratis(page: Page) {
  for (let i = 0; i < 3; i++) {
    await expect(page.getByTestId('pista')).toHaveText('Pista');
    await page.getByTestId('pista').click();
    await expect(page.locator('.pista-resaltada').first()).toBeVisible();
  }
  await expect(page.getByTestId('pista')).toHaveText('Pista ▶');
}

async function pistasUsadas(page: Page) {
  await abandonar(page);
  return page.getByTestId('pistas-usadas').textContent();
}

test('la cuarta pista pide un anuncio y se da al verlo entero', async ({ page }) => {
  await page.goto('./?rapido&anuncios=falso&semilla=e2e-1');
  await empezarKlondike(page);
  await pedirPistasGratis(page);
  await page.getByTestId('pista').click();
  await expect(page.getByTestId('pista-anuncio')).toBeVisible();
  await page.screenshot({ path: `test-results/pista-anuncio-${page.viewportSize()!.width}.png` });

  // «Ahora no» cierra el panel sin anuncio ni pista.
  await page.getByTestId('pista-cancelar').click();
  await expect(page.getByTestId('pista-anuncio')).toBeHidden();
  expect(await anunciosPedidos(page)).toBeNull();

  await page.getByTestId('pista').click();
  await page.getByTestId('pista-ver').click();
  await expect(page.locator('.pista-resaltada').first()).toBeVisible();
  expect(await anunciosPedidos(page)).toBe('recompensado');
  expect(await pistasUsadas(page)).toBe('Pistas usadas: 4');
});

test('si se cierra el anuncio antes de tiempo no hay pista', async ({ page }) => {
  await page.goto('./?rapido&anuncios=falso&recompensa=cancelado&semilla=e2e-1');
  await empezarKlondike(page);
  await pedirPistasGratis(page);
  await expect(page.locator('.pista-resaltada')).toHaveCount(0, { timeout: 5000 });
  await page.getByTestId('pista').click();
  await page.getByTestId('pista-ver').click();
  expect(await anunciosPedidos(page)).toBe('recompensado');
  await expect(page.locator('.pista-resaltada')).toHaveCount(0);
  expect(await pistasUsadas(page)).toBe('Pistas usadas: 3');
});

test('sin anuncio disponible, la pista se da gratis', async ({ page }) => {
  await page.goto('./?rapido&anuncios=falso&recompensa=sin-anuncio&semilla=e2e-1');
  await empezarKlondike(page);
  await pedirPistasGratis(page);
  await page.getByTestId('pista').click();
  await page.getByTestId('pista-ver').click();
  await expect(page.locator('.pista-resaltada').first()).toBeVisible();
  expect(await pistasUsadas(page)).toBe('Pistas usadas: 4');
});

test('retomar la partida no devuelve las pistas gratis', async ({ page }) => {
  await page.goto('./?rapido&anuncios=falso&semilla=e2e-1');
  await empezarKlondike(page);
  await pedirPistasGratis(page);
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('pista')).toHaveText('Pista ▶');
  await page.getByTestId('pista').click();
  await expect(page.getByTestId('pista-anuncio')).toBeVisible();
});

test('con «Quitar anuncios» comprado no se pide ningún anuncio', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('juegos-de-mesa/sin-anuncios', 'si'));
  await page.goto('./?rapido&anuncios=falso&semilla=e2e-1');
  await empezarKlondike(page);
  for (let i = 0; i < 5; i++) await page.getByTestId('pista').click();
  await expect(page.getByTestId('pista')).toHaveText('Pista');
  await expect(page.getByTestId('pista-anuncio')).toBeHidden();
  for (let i = 0; i < 4; i++) {
    await abandonar(page);
    await revancha(page);
  }
  expect(await anunciosPedidos(page)).toBeNull();
  // En la web no se ofrece la compra.
  await page.getByTestId('volver-menu').click();
  await expect(page.getByTestId('quitar-anuncios')).toBeHidden();
});
