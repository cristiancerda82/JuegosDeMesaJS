import { expect, test, type Page } from '@playwright/test';
import { abrirJuego } from './menu';
import { crapette, type AccionCrapette, type EstadoCrapette } from '@juegos/engine';

async function empezar(page: Page, query: string) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'crapette');
  await page.getByTestId('empezar').click();
}

/** Busca una semilla en la que empieza el jugador y sus jugadas cumplen la condición. */
function semillaCon(
  prefijo: string,
  vale: (acciones: AccionCrapette[], e: EstadoCrapette) => boolean,
) {
  for (let i = 0; i < 2000; i++) {
    const r = crapette.crear({ jugadores: 2 }, `${prefijo}-${i}`);
    if (!r.ok || r.valor.turno !== 0) continue;
    if (vale(crapette.accionesLegales(r.valor, 0), r.valor)) return `${prefijo}-${i}`;
  }
  throw new Error('Sin semilla');
}

const cuenta = (page: Page, testid: string) => page.getByTestId(`${testid}-cuenta`);

test('mover la carta de la crapette a una casilla', async ({ page }) => {
  let destino = -1;
  const semilla = semillaCon('crapette-casilla', (acciones) => {
    const m = acciones.find(
      (a) => a.tipo === 'mover' && a.desde.tipo === 'crapette' && a.hacia.tipo === 'casilla',
    );
    if (m?.tipo === 'mover' && m.hacia.tipo === 'casilla') destino = m.hacia.i;
    return m !== undefined;
  });
  await empezar(page, `rapido&semilla=${semilla}`);
  await expect(cuenta(page, 'crapette-propia')).toHaveText('11');
  await expect(page.locator('[data-testid^="casilla-"]')).toHaveCount(8);
  await page.getByTestId('crapette-propia').click();
  await expect(page.getByTestId(`casilla-${destino}`)).toHaveClass(/destino/);
  await page.screenshot({ path: `test-results/crapette-mesa-${page.viewportSize()!.width}.png` });
  await page.getByTestId(`casilla-${destino}`).click();
  await expect(cuenta(page, 'crapette-propia')).toHaveText('10');
  await expect(page.getByTestId(`casilla-${destino}`).locator('.en-casilla')).toHaveCount(2);
});

test('volver una carta del mazo y dejarla en el pozo', async ({ page }) => {
  const semilla = semillaCon('crapette-pozo', (acciones) =>
    acciones.some((a) => a.tipo === 'volver'),
  );
  await empezar(page, `rapido&semilla=${semilla}`);
  await expect(page.getByTestId('mazo')).toBeEnabled();
  await page.getByTestId('mazo').click();
  await expect(cuenta(page, 'mazo')).toHaveText('36');
  await expect(page.getByTestId('vuelta').locator('.carta').first()).toBeVisible();
  await page.getByTestId('al-pozo').click();
  await expect(cuenta(page, 'pozo-propio')).toHaveText('1');
  await expect(page.getByTestId('turno')).toContainText('Turno de');
});

test('cargar al rival en su crapette', async ({ page }) => {
  let origen: AccionCrapette | undefined;
  const semilla = semillaCon('crapette-cargar', (acciones) => {
    origen = acciones.find((a) => a.tipo === 'mover' && a.hacia.tipo === 'crapetteRival');
    return origen !== undefined;
  });
  await empezar(page, `rapido&semilla=${semilla}`);
  const desde = origen!.tipo === 'mover' ? origen!.desde : null;
  await page
    .getByTestId(
      desde!.tipo === 'crapette'
        ? 'crapette-propia'
        : `casilla-${desde!.tipo === 'casilla' ? desde!.i : 0}`,
    )
    .click();
  await expect(page.getByTestId('crapette-rival')).toHaveClass(/destino/);
  await page.getByTestId('crapette-rival').click();
  await expect(cuenta(page, 'crapette-rival')).toHaveText('12');
});

/** Juega un turno propio sencillo: vuelve del mazo, deja en el pozo, o mueve lo que se pueda. */
async function turno(page: Page) {
  for (let paso = 0; paso < 200; paso++) {
    if (await page.getByTestId('fin').isVisible()) return;
    if (!(await page.getByTestId('turno').innerText()).startsWith('Elige')) {
      if (!(await page.getByTestId('turno').innerText()).startsWith('Coloca')) return;
    }
    if (await page.getByTestId('mazo').isEnabled()) {
      await page.getByTestId('mazo').click();
      continue;
    }
    if (await page.getByTestId('al-pozo').isVisible()) {
      await page.getByTestId('al-pozo').click();
      return;
    }
    if (await page.getByTestId('pasar').isVisible()) {
      await page.getByTestId('pasar').click();
      return;
    }
    const origen = page.locator('.propio .jugable, .casilla.jugable').first();
    await origen.click();
    const destino = page.locator('.destino').first();
    if (await destino.isVisible()) await destino.click();
  }
}

test('partida de Crapette completa', async ({ page }) => {
  test.setTimeout(1_200_000);
  await empezar(page, 'rapido&semilla=crapette-partida');
  for (let t = 0; t < 2000 && !(await page.getByTestId('fin').isVisible()); t++) {
    await page
      .locator('[data-testid="fin"], [data-testid="turno"]:text-matches("^(Elige|Coloca)")')
      .first()
      .waitFor({ timeout: 60_000 });
    await turno(page);
  }
  const fin = page.getByTestId('fin');
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('clasificacion-crapette')).toBeVisible();
  await page.waitForFunction(() => document.getAnimations().length === 0);
  await page.screenshot({ path: `test-results/crapette-fin-${page.viewportSize()!.width}.png` });
});

test('al recargar una partida de Crapette se continúa en el mismo punto', async ({ page }) => {
  const semilla = semillaCon('crapette-retomar', (acciones) =>
    acciones.some((a) => a.tipo === 'volver'),
  );
  await empezar(page, `semilla=${semilla}`);
  await page.getByTestId('mazo').click();
  await expect(cuenta(page, 'mazo')).toHaveText('36');
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(cuenta(page, 'mazo')).toHaveText('36');
  await expect(page.getByTestId('vuelta').locator('.carta').first()).toBeVisible();
});

test('el Crapette entra en 360 × 640 sin scroll horizontal', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=crapette-pequena');
  await page.getByTestId('mesa-crapette').waitFor();
  await page.waitForFunction(() => document.getAnimations().length === 0);
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  for (const id of ['casilla-0', 'casilla-7', 'base-7', 'crapette-rival', 'mazo']) {
    await expect(page.getByTestId(id)).toBeInViewport();
  }
  await page.screenshot({ path: 'test-results/crapette-360.png' });
});

test('la guía explica las casillas, cargar al rival y el turno', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'crapette');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Las bases y las casillas');
  await expect(guia).toContainText('Cargar al rival');
  await expect(guia).toContainText('El turno');
});
