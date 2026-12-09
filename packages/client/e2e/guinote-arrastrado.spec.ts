import { expect, test, type Page } from '@playwright/test';
import { abrirJuego, elegir } from './menu';
import {
  CONFIG_GUINOTE_POR_DEFECTO,
  estadoArrastrado,
  guinote,
  type EstadoGuinoteArrastrado,
} from '@juegos/engine';

/** Las cartas se solapan: se tocan por la esquina visible. */
const ESQUINA = { position: { x: 6, y: 6 } };
const mano = (page: Page) => page.locator('[data-testid="mano"] .carta-mano');

async function empezar(page: Page, query: string, jugadores: 3 | 4 | 5, meta = 101) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'guinote');
  await elegir(page.getByTestId('guinote-arrastrado'));
  await elegir(page.getByTestId(`guinote-jugadores-${jugadores}`));
  if (meta !== 101) await elegir(page.getByLabel(`A ${meta} puntos`));
  await page.getByTestId('empezar').click();
}

/** El arrastrado de 3 recién repartido con esa semilla. */
function repartoDeTres(semilla: string): EstadoGuinoteArrastrado {
  const r = guinote.crear(
    { ...CONFIG_GUINOTE_POR_DEFECTO, jugadores: 3, modalidad: 'arrastrado' },
    semilla,
  );
  if (!r.ok || !estadoArrastrado(r.valor)) throw new Error('No es el arrastrado');
  return r.valor;
}

/** Una semilla en la que el jugador sale primero y puede cambiar el pinte. */
function semillaConCambio(): string {
  for (let i = 0; i < 500; i++) {
    const semilla = `pinte-${i}`;
    const e = repartoDeTres(semilla);
    const cambia = guinote.accionesLegales(e, 0).some((a) => a.tipo === 'cambiarSiete');
    if (e.turno === 0 && cambia) return semilla;
  }
  throw new Error('Ninguna semilla de prueba permite cambiar el pinte');
}

/** Una semilla en la que el jugador recibe dos parejas de Rey y Sota. */
function semillaConParejas(): string {
  for (let i = 0; i < 500; i++) {
    const semilla = `parejas-${i}`;
    const mia = repartoDeTres(semilla).manos[0]!;
    const parejas = ['oros', 'copas', 'espadas', 'bastos'].filter(
      (p) => mia.includes(`${p}-12`) && mia.includes(`${p}-10`),
    );
    if (parejas.length >= 2) return semilla;
  }
  throw new Error('Ninguna semilla de prueba da dos parejas');
}

/**
 * Juega desde la UI: canta el tute o una pareja si puede y, si no, la primera carta permitida;
 * cierra el resumen de cada mano. Para cuando `parar` se cumple o al acabar la partida.
 */
async function jugar(page: Page, parar: () => Promise<boolean> = async () => false) {
  const fin = page.getByTestId('fin');
  const panel = page.getByTestId('panel-mano');
  for (let jugadas = 0; jugadas < 1500; jugadas++) {
    await page
      .locator(
        '.carta-mano.jugable, [data-testid="fin"], [data-testid^="cantar-"], [data-testid="panel-mano"]',
      )
      .first()
      .waitFor({ timeout: 30_000 });
    if ((await fin.isVisible()) || (await parar())) return;
    if (await panel.isVisible()) {
      await expect(panel.getByTestId('resumen-guinote-arrastrado')).toBeVisible();
      await page.getByTestId('siguiente-mano').click();
      continue;
    }
    const cantar = page.locator('[data-testid^="cantar-"]').first();
    if (await cantar.isVisible()) {
      await cantar.click();
      continue;
    }
    await page
      .locator('[data-testid="mano"] .carta-mano.jugable')
      .first()
      .click(ESQUINA)
      .then(() => page.getByTestId('mesa').click())
      .catch(() => {});
  }
  throw new Error('La partida del Guiñote arrastrado no terminó');
}

test('partida del Guiñote arrastrado de 5 a 151, con el resumen y la clasificación', async ({
  page,
}) => {
  test.setTimeout(900_000);
  await empezar(page, 'rapido&semilla=arrastrado-5', 5, 151);
  await expect(mano(page)).toHaveCount(8);
  await expect(page.getByTestId('marcador')).toContainText('Tus tantos: 0 (a 151)');
  await expect(page.getByTestId('asiento-4')).toBeVisible();
  await jugar(page, async () => page.getByTestId('panel-mano').isVisible());
  // Nadie llega a 151 en la primera mano sin cantes: sale el resumen, y los tantos de la mano
  // suman 130 más los cantes.
  await expect(page.getByTestId('panel-mano')).toBeVisible();
  const puntos = await Promise.all(
    [0, 1, 2, 3, 4].map(async (i) => Number(await page.getByTestId(`mano-${i}`).textContent())),
  );
  expect(puntos.reduce((s, p) => s + p, 0)).toBeGreaterThanOrEqual(130);
  await page.screenshot({
    path: `test-results/guinote-arrastrado-resumen-${page.viewportSize()!.width}.png`,
  });
  await jugar(page);
  const fin = page.getByTestId('fin');
  await expect(fin).toContainText(/¡Has ganado!|Has perdido|Empate/);
  await expect(fin.getByTestId('clasificacion-guinote-arrastrado')).toBeVisible();
  await expect(fin.getByTestId('tantos-fin-4')).toBeVisible();
  await page.screenshot({
    path: `test-results/guinote-arrastrado-fin-${page.viewportSize()!.width}.png`,
  });
});

test('con 3, el pinte se ve y el jugador lo cambia por su 7 en la primera baza', async ({
  page,
}) => {
  const semilla = semillaConCambio();
  const pinte = repartoDeTres(semilla).pinte!;
  await empezar(page, `rapido&semilla=${semilla}`, 3);
  await expect(mano(page)).toHaveCount(13);
  await expect(page.getByTestId(`mano-${pinte}`)).toHaveCount(0);
  await page.getByTestId('cambiar-pinte').click();
  await expect(page.getByTestId(`mano-${pinte}`)).toHaveCount(1);
  await expect(page.getByTestId('cambiar-pinte')).toHaveCount(0);
  await expect(mano(page)).toHaveCount(13);
});

test('el jugador canta una pareja de Rey y Sota desde la mesa', async ({ page }) => {
  test.setTimeout(600_000);
  await empezar(page, `rapido&semilla=${semillaConParejas()}`, 3);
  const cantes = page.getByTestId('cantes');
  await jugar(page, async () => (await cantes.count()) > 0 && /Tú:/.test(await cantes.innerText()));
  await expect(cantes).toContainText(/Tú: (20|40) en/);
});

test('las opciones de la modalidad, la guía y la mesa de 5 en pantalla pequeña', async ({
  page,
}) => {
  await page.goto('./?rapido');
  await page.getByTestId('buscar').fill('arrastrado');
  await expect(page.getByTestId('juego-guinote')).toBeVisible();
  await expect(page.getByTestId('juego-tute')).toBeVisible();
  await abrirJuego(page, 'guinote');
  await expect(page.getByTestId('guinote-jugadores-5')).toHaveCount(0);
  await elegir(page.getByTestId('guinote-arrastrado'));
  await expect(page.getByTestId('guinote-jugadores-5')).toHaveCount(1);
  await expect(page.getByText('Contrafallo')).toBeVisible();
  await page.screenshot({
    path: `test-results/guinote-arrastrado-opciones-${page.viewportSize()!.width}.png`,
  });
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Variante: el Guiñote arrastrado');
  await expect(guia).toContainText('pisar el fallo');

  await empezar(page, 'semilla=pequena', 5);
  await expect(mano(page)).toHaveCount(8);
  await page.waitForFunction(() => document.getAnimations().length === 0);
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await page.screenshot({
    path: `test-results/guinote-arrastrado-mesa-${page.viewportSize()!.width}.png`,
  });
});
