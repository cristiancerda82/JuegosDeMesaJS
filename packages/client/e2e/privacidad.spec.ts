import { expect, test } from '@playwright/test';

test('el menú enlaza la política de privacidad, que explica lo que se envía en red', async ({
  page,
}) => {
  await page.goto('./?rapido');
  await page.getByTestId('privacidad').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Política de privacidad de Juegos de mesa',
  );
  await expect(page.getByText('el servidor recibe el nombre que escribes')).toBeVisible();
  // Anuncios, consentimiento y compras (spec anuncios, «Política de privacidad con anuncios»).
  await expect(page.getByRole('heading', { name: 'Anuncios en la app de Android' })).toBeVisible();
  await expect(page.getByText('identificador de publicidad del dispositivo')).toBeVisible();
  await expect(page.getByText('«Privacidad de los anuncios»')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Compras' })).toBeVisible();
  await expect(page.getByText('no hay cuentas')).toBeVisible();
  const ancho = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(ancho).toBeLessThanOrEqual(0);

  await page.getByRole('link', { name: '← Volver a los juegos' }).click();
  await expect(page.getByTestId('buscar')).toBeVisible();
});

// Spec idiomas, «Nombre de la app y política de privacidad»: el enlace lleva a la versión del
// idioma activo, y desde la página se puede pasar a las otras.
test('la política de privacidad se lee en el idioma activo', async ({ page }) => {
  await page.goto('./?rapido&idioma=en');
  await page.getByTestId('privacidad').click();
  await expect(page).toHaveURL(/privacidad\.html#en$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Card Games privacy policy');
  await expect(page.getByRole('heading', { name: 'Ads in the Android app' })).toBeVisible();
  await expect(page.getByText('Política de privacidad de Juegos de mesa')).toBeHidden();

  await page.getByRole('link', { name: 'Português' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Política de privacidade do Jogos de Cartas',
  );
  await expect(page.getByText('«Privacidade dos anúncios»')).toBeVisible();
  const ancho = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(ancho).toBeLessThanOrEqual(0);

  await page.getByRole('link', { name: '← Voltar aos jogos' }).click();
  await expect(page.getByTestId('buscar')).toBeVisible();
});
