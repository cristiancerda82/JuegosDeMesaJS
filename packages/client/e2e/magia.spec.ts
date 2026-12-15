import { expect, test, type Page } from '@playwright/test';

// Change trucos-magia: la familia «Magia», cada truco en «Hazme magia» de principio a fin y
// «Aprende el truco» (specs trucos-magia y menu-juegos).

async function abrirTruco(page: Page, truco: string) {
  await page.goto('./?rapido');
  await page.getByTestId('familia-magia').click();
  await page.getByTestId(`truco-${truco}`).click();
  await expect(page.getByTestId('pantalla-truco')).toBeVisible();
}

const sigue = (page: Page) => page.getByTestId('sigue').click();
const carta = async (page: Page, testid: string) =>
  (await page.getByTestId(testid).getAttribute('data-carta')) ?? '';
async function tocarVeces(page: Page, testid: string, veces: number) {
  for (let i = 0; i < veces; i++) await page.getByTestId(testid).click();
}

test.describe('la familia «Magia»', () => {
  test('va la última, con sus ocho trucos y con cualquier filtro', async ({ page }) => {
    await page.goto('./?rapido');
    const familias = page.locator('[data-testid^="familia-"]');
    await expect(familias.last()).toHaveAttribute('data-testid', 'familia-magia');
    await expect(page.getByTestId('familia-magia')).toContainText('8 trucos');
    await page.getByTestId('filtro-francesa').click();
    await expect(page.getByTestId('familia-magia')).toBeVisible();
    await page.getByTestId('familia-magia').click();
    await expect(page.locator('[data-testid^="truco-"]')).toHaveCount(8);
    await expect(page.locator('[data-testid^="truco-"]').first()).toContainText(
      'Afinidad de números',
    );
  });

  test('el buscador encuentra los trucos por su nombre y por «magia»', async ({ page }) => {
    await page.goto('./?rapido');
    await page.getByTestId('buscar').fill('piano');
    await expect(page.getByTestId('truco-piano')).toBeVisible();
    await page.getByTestId('buscar').fill('magia');
    await expect(page.locator('[data-testid^="truco-"]')).toHaveCount(8);
  });

  test('al volver de un truco, el menú sigue en la familia «Magia»', async ({ page }) => {
    await abrirTruco(page, 'piano');
    await expect(page.getByTestId('hazme-magia')).toBeVisible();
    await expect(page.getByTestId('aprende')).toBeVisible();
    await page.getByTestId('volver').click();
    await expect(page.getByTestId('truco-piano')).toBeVisible();
  });
});

for (const baraja of ['espanola', 'francesa'] as const) {
  test(`Afinidad de números con la baraja ${baraja}`, async ({ page }) => {
    await abrirTruco(page, 'afinidad');
    await page.getByTestId(`baraja-${baraja}`).click();
    await page.getByTestId('hazme-magia').click();
    await page.getByTestId('carta-secreta').click();
    const mia = await carta(page, 'carta-secreta');
    expect(mia).toMatch(
      baraja === 'espanola'
        ? /^(oros|copas|espadas|bastos)-/
        : /^(picas|corazones|diamantes|treboles)-/,
    );
    const valor = Number(mia.split('-')[1]);
    await sigue(page);
    const clave = Number(
      /réstale (\d+)/.exec((await page.getByTestId('instruccion').textContent())!)![1],
    );
    await page.getByTestId('numero').fill(String((valor * 2 + 2) * 5 - clave));
    await sigue(page);
    await expect(page.getByTestId('instruccion')).toContainText(`tu carta es un ${valor}`);
    expect(await carta(page, 'descubierta-0')).toBe(mia);
    // «No era mi carta» explica qué paso suele fallar.
    await page.getByTestId('no-era').click();
    await expect(page.getByTestId('fallo')).toBeVisible();
    await page.getByTestId('otra-vez').click();
    await expect(page.getByTestId('carta-secreta')).toBeVisible();
  });
}

test('El piano: la carta suelta pasa al otro montón', async ({ page }) => {
  await abrirTruco(page, 'piano');
  await page.getByTestId('hazme-magia').click();
  await sigue(page);
  await page.getByTestId('monton-0-tocar').click();
  await sigue(page);
  await expect(page.getByTestId('resultado-0')).toHaveText('4 parejas justas');
  await expect(page.getByTestId('resultado-1')).toHaveText('3 parejas y sobra una');
});

test('Cartas simpáticas: las dos cartas acaban juntas', async ({ page }) => {
  await abrirTruco(page, 'simpaticas');
  await page.getByTestId('hazme-magia').click();
  await page.getByTestId('baraja-cortar').click();
  await page.getByTestId('paquete-0-4').click();
  await page.getByTestId('paquete-1-2').click();
  const elegidas = [await carta(page, 'paquete-0-4'), await carta(page, 'paquete-1-2')];
  await sigue(page);
  for (const numero of [3, 7]) {
    await tocarVeces(page, 'pasar-una', numero);
    await sigue(page);
    await sigue(page);
    await tocarVeces(page, 'pasar-una', numero);
    await sigue(page);
  }
  await tocarVeces(page, 'echar-una', 4);
  await sigue(page);
  await page.getByTestId('baraja-cortar').click();
  await sigue(page);
  const extendida = await page
    .locator('[data-testid^="extendida-"]')
    .evaluateAll((cartas) => cartas.map((c) => c.getAttribute('data-carta')));
  const [i, j] = elegidas.map((c) => extendida.indexOf(c));
  expect(i).toBeGreaterThanOrEqual(0);
  expect(j).toBeGreaterThanOrEqual(0);
  const distancia = Math.abs(i! - j!);
  expect([1, extendida.length - 1]).toContain(distancia);
});

test('La frase mágica: la última letra cae en la carta vista', async ({ page }) => {
  await abrirTruco(page, 'frase');
  await page.getByTestId('hazme-magia').click();
  await tocarVeces(page, 'repartir-dos', 6);
  await sigue(page);
  await page.getByTestId('carta-secreta').click();
  const vista = await carta(page, 'carta-secreta');
  await sigue(page);
  await page.getByTestId('frase').fill('Madrid');
  await expect(page.getByTestId('letras')).toContainText('más larga');
  await expect(page.getByTestId('sigue')).toBeDisabled();
  await page.getByTestId('frase').fill('Diálogo de carmelitas');
  await sigue(page);
  await sigue(page);
  await tocarVeces(page, 'siguiente-letra', 19);
  expect(await carta(page, 'descubierta-0')).toBe(vista);
});

test('Los tres paquetes: la carta pensada sale con la clave y su lugar', async ({ page }) => {
  await abrirTruco(page, 'tresPaquetes');
  await page.getByTestId('hazme-magia').click();
  await page.getByTestId('baraja-cortar').click();
  await page.getByTestId('baraja-cortar').click();
  await page.getByTestId('paquete-1-tocar').click();
  const pensada = await carta(page, 'pensar-2');
  await page.getByTestId('mezclar').click();
  await sigue(page);
  while (await page.getByTestId('dar-una').isVisible()) await page.getByTestId('dar-una').click();
  const dadas = await page
    .locator('[data-testid^="dadas-"]')
    .evaluateAll((cartas) => cartas.map((c) => c.getAttribute('data-carta')));
  const lugar = dadas.indexOf(pensada) + 1;
  expect(lugar).toBeGreaterThan(0);
  await sigue(page);
  await page.getByTestId('baraja-cortar').click();
  await page.getByTestId('baraja-cortar').click();
  await sigue(page);
  await page.getByTestId('numero').fill(String(lugar));
  await sigue(page);
  expect(await carta(page, 'descubierta-0')).toBe(pensada);
});

test('Un truco siempre posible: la carta pensada aparece en un extremo', async ({ page }) => {
  await abrirTruco(page, 'siemprePosible');
  await page.getByTestId('hazme-magia').click();
  const pensada = await carta(page, 'baraja-extendida-7');
  await page.getByTestId('baraja-extendida-7').click();
  await sigue(page);
  await sigue(page);
  await sigue(page);
  await page.getByTestId('baraja-cortar').click();
  await sigue(page);
  await page.locator(`[data-testid^="baraja-ordenada-"][data-carta="${pensada}"]`).click();
  await expect(page.getByTestId('instruccion')).toContainText(/arriba|abajo/);
  expect(await carta(page, 'descubierta-0')).toBe(pensada);
});

test('Haz lo mismo que yo: las dos cartas son iguales', async ({ page }) => {
  await abrirTruco(page, 'hazLoMismo');
  await page.getByTestId('hazme-magia').click();
  await page.getByTestId('mezclar').click();
  await sigue(page);
  await page.getByTestId('centro-3').click();
  const mirada = await carta(page, 'centro-3');
  await sigue(page);
  await page.getByTestId('roja-cortar').click();
  await sigue(page);
  await page.locator(`[data-testid^="azul-extendida-"][data-carta="${mirada}"]`).click();
  await expect(page.getByTestId('instruccion')).toContainText('iguales');
  expect(await carta(page, 'descubierta-0')).toBe(mirada);
});

test('Transmisión mental: el mago se para en la carta pensada', async ({ page }) => {
  await abrirTruco(page, 'transmision');
  await page.getByTestId('hazme-magia').click();
  await page.getByTestId('paquete-20').click();
  let pensada = '';
  for (let lugar = 1; lugar <= 20; lugar++) {
    if (lugar === 6) pensada = await carta(page, 'ensenada-0');
    if (lugar < 20) await page.getByTestId('siguiente').click();
  }
  await sigue(page);
  await tocarVeces(page, 'pasar-una', 6);
  await sigue(page);
  while (await page.getByTestId('dar-una').isVisible()) await page.getByTestId('dar-una').click();
  await expect(page.getByTestId('instruccion')).toContainText('Esta es tu carta');
  expect(await carta(page, 'descubierta-0')).toBe(pensada);
});

test('Aprende el truco: la explicación de «Los tres paquetes» por secciones', async ({ page }) => {
  await abrirTruco(page, 'tresPaquetes');
  await page.getByTestId('aprende').click();
  for (const seccion of ['efecto', 'necesario', 'pasos', 'secreto', 'consejos'])
    await expect(page.getByTestId(`seccion-${seccion}`)).toBeVisible();
  await expect(page.getByTestId('seccion-secreto')).toContainText('lugar 5');
  // Volver cierra la explicación y deja el truco abierto.
  await page.getByTestId('volver').click();
  await expect(page.getByTestId('hazme-magia')).toBeVisible();
});
