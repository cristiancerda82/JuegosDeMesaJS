import { expect, test } from '@playwright/test';
import { abrirJuego } from './menu';

// Change opciones-compactas: opciones en filas desplegables con interruptores, menú compacto con
// hoja de ajustes y juegos de una familia en filas (spec mesa-cliente).

test('el nivel de la Brisca se cambia desde su fila y la lista se cierra', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'brisca');
  const fila = page.getByTestId('fila-nivel-ia');
  await expect(fila).toContainText('Normal');
  await fila.click();
  await expect(fila).toHaveAttribute('aria-expanded', 'true');
  await page.getByTestId('nivel-ia').getByText('Difícil').click();
  await expect(fila).toHaveAttribute('aria-expanded', 'false');
  await expect(fila).toContainText('Difícil');
  await page.getByTestId('empezar').click();
  await expect(page.locator('.carta-mano').first()).toBeVisible();
  // El nivel elegido se recuerda para la próxima vez.
  await page.getByTestId('volver-menu').click();
  await page.getByRole('button', { name: 'Descartar' }).click();
  await abrirJuego(page, 'brisca');
  await expect(page.getByTestId('fila-nivel-ia')).toContainText('Difícil');
});

test('el interruptor del modo asistido lo activa y la explicación sale con «i»', async ({
  page,
}) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'escoba');
  const asistido = page.getByTestId('modo-asistido');
  await expect(asistido).toHaveAttribute('role', 'switch');
  await expect(page.getByText('Te sugiere la jugada')).toHaveCount(0);
  await page.getByRole('button', { name: /Más información: Modo asistido/ }).click();
  await expect(page.getByText(/Te sugiere la jugada/)).toBeVisible();
  await asistido.check();
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('alternar-asistido')).toBeVisible();
});

test.describe('en el móvil', () => {
  test.use({ viewport: { width: 360, height: 640 } });

  test('los cuatro botones del filtro caben en una fila sin cortar el texto', async ({ page }) => {
    await page.goto('./?rapido');
    await expect(page.locator('.filtros .filtro')).toHaveCount(4);
    const botones = await page.locator('.filtros .filtro').all();
    const cajas = await Promise.all(botones.map(async (b) => (await b.boundingBox())!));
    for (const caja of cajas) {
      expect(Math.abs(caja.y - cajas[0]!.y)).toBeLessThan(2);
      expect(caja.x + caja.width).toBeLessThanOrEqual(360);
    }
    for (const b of botones)
      expect(await b.evaluate((e) => e.scrollWidth <= e.clientWidth)).toBe(true);
  });

  test('las opciones de la Escoba se ven enteras, con «Empezar partida»', async ({ page }) => {
    await page.goto('./?rapido');
    await abrirJuego(page, 'escoba');
    const empezar = (await page.getByTestId('empezar').boundingBox())!;
    expect(empezar.y + empezar.height).toBeLessThanOrEqual(640);
    // Las filas de las opciones caben en la pantalla, por encima de los botones.
    for (const fila of await page.locator('.fila, [role="switch"]').all()) {
      const caja = (await fila.boundingBox())!;
      expect(caja.y + caja.height).toBeLessThanOrEqual(empezar.y);
    }
  });
});

test.describe('menú en un móvil de 390 × 844', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('se ven sin desplazarse la búsqueda, «Jugar en red» y las once familias, con la de magia', async ({
    page,
  }) => {
    await page.goto('./?rapido');
    await expect(page.getByTestId('buscar')).toBeInViewport();
    await expect(page.getByTestId('jugar-en-red')).toBeInViewport();
    const familias = page.locator('[data-testid^="familia-"]');
    await expect(familias).toHaveCount(11);
    for (let i = 0; i < 11; i++) await expect(familias.nth(i)).toBeInViewport({ ratio: 1 });
  });

  test('en los solitarios se ven al menos seis juegos en filas', async ({ page }) => {
    await page.goto('./?rapido');
    await page.getByTestId('familia-solitarios').click();
    const juegos = page.locator('[data-testid^="juego-"]');
    for (let i = 0; i < 6; i++) await expect(juegos.nth(i)).toBeInViewport({ ratio: 1 });
  });

  test('la hoja de ajustes tiene el dorso, la velocidad, el idioma y el diseño de las cartas', async ({
    page,
  }) => {
    await page.goto('./?rapido');
    await page.getByTestId('abrir-ajustes').click();
    const hoja = page.getByTestId('panel-ajustes');
    for (const id of ['dorso', 'velocidad', 'idioma', 'diseno-cartas']) {
      await expect(hoja.getByTestId(id)).toBeVisible();
    }
    await page.keyboard.press('Escape');
    await expect(hoja).toBeHidden();
  });
});
