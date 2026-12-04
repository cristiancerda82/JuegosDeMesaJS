import { expect, test, type Page } from '@playwright/test';
import { abrirJuego, elegir as elegirOpcion } from './menu';
import {
  bajadasCuarenta,
  cartasCombinacionCuarenta,
  CONFIG_ESCALERA_CUARENTA_POR_DEFECTO,
  escaleraACuarenta,
  esComodinRemigio,
  mejorBajadaCuarenta,
  puedeTirarConCuarenta,
  puntosCombinacionCuarenta,
  type CartaRemigio,
  type EstadoEscaleraCuarenta,
} from '@juegos/engine';

async function empezar(page: Page, query: string, jugadores = 2) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'escaleraCuarenta');
  await elegirOpcion(page.getByTestId(`escalera-jugadores-${jugadores}`));
  await page.getByTestId('empezar').click();
}

const estadoDe = (semilla: string): EstadoEscaleraCuarenta => {
  const r = escaleraACuarenta.crear(CONFIG_ESCALERA_CUARENTA_POR_DEFECTO, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
};

const manoActual = async (page: Page) =>
  (await page
    .locator('[data-testid="mano"] .carta-mano')
    .evaluateAll((els) => els.map((el) => el.getAttribute('data-carta')!))) as CartaRemigio[];

async function elegir(page: Page, cartas: readonly CartaRemigio[]) {
  for (const c of cartas) await page.getByTestId(`mano-${c}`).click({ position: { x: 6, y: 6 } });
}

const terminada = async (page: Page) =>
  (await page.getByTestId('fin').isVisible()) || (await page.getByTestId('panel-mano').isVisible());

/** Elige las cartas y las baja; con varias formas, la primera. Devuelve si se pudo. */
async function bajar(page: Page, cartas: readonly CartaRemigio[]): Promise<boolean> {
  // Las copias son iguales: se eligen por la carta, con las copias que queden en la mano.
  const quedan = await manoActual(page);
  const base = (c: string) => c.slice(0, c.lastIndexOf('#'));
  const elegidas = cartas.map(
    (c) =>
      quedan.splice(
        quedan.findIndex((q) => base(q) === base(c)),
        1,
      )[0]!,
  );
  await elegir(page, elegidas);
  if (!(await page.getByTestId('bajar').isEnabled())) {
    await page.getByTestId('limpiar').click();
    return false;
  }
  await page.getByTestId('bajar').click();
  if (await page.getByTestId('opciones-bajada').isVisible()) {
    await page.getByTestId('opcion-0').click();
  }
  return true;
}

/**
 * Un turno propio: roba del mazo; tira si llega a 40 (si no, retira lo bajado), tras tirar baja
 * lo que puede, y descarta.
 */
async function turno(page: Page): Promise<void> {
  await page.getByTestId('mazo').click();
  await expect(page.getByTestId('descartar')).toBeVisible();
  const sinTirar = () => page.getByTestId('para-tirar').isVisible();
  const mejor = mejorBajadaCuarenta(await manoActual(page), 1);
  if (!(await sinTirar()) || mejor.puntos >= 40) {
    for (const b of mejor.combinaciones) {
      await bajar(page, cartasCombinacionCuarenta(b));
      if (await terminada(page)) return;
    }
    if ((await sinTirar()) && (await page.getByTestId('retirar').isVisible())) {
      await page.getByTestId('retirar').click();
    }
  }
  if (await terminada(page)) return;
  const mano = await manoActual(page);
  await elegir(page, [mano.find((c) => !esComodinRemigio(c)) ?? mano[0]!]);
  await page.getByTestId('descartar').click();
}

/** Juega turnos hasta que acaba la mano o la partida. */
async function jugarMano(page: Page) {
  for (let t = 0; t < 300; t++) {
    await page
      .locator('[data-testid="mazo"].robable, [data-testid="fin"], [data-testid="panel-mano"]')
      .first()
      .waitFor({ timeout: 30_000 });
    if (await terminada(page)) return;
    await turno(page);
  }
}

test('tirar: lo bajado sin llegar a 40 queda provisional y se puede retirar', async ({ page }) => {
  // Una semilla con una combinación sin comodín en la mano y sin poder tirar.
  let semilla = '';
  let cartas: readonly CartaRemigio[] = [];
  let puntos = 0;
  for (let i = 0; i < 500 && semilla === ''; i++) {
    const e = estadoDe(`escalera-retirar-${i}`);
    const mano = [...e.manos[0]!, e.mazo[0]!];
    if (mejorBajadaCuarenta(mano, 1).puntos >= 40) continue;
    const b = bajadasCuarenta(mano).find(
      (x) => !cartasCombinacionCuarenta(x).some(esComodinRemigio),
    );
    if (!b) continue;
    semilla = `escalera-retirar-${i}`;
    cartas = cartasCombinacionCuarenta(b);
    puntos = puntosCombinacionCuarenta(b);
  }
  await empezar(page, `rapido&semilla=${semilla}`);
  await expect(page.locator('[data-testid="mano"] .carta-mano')).toHaveCount(13);
  await expect(page.getByTestId('para-tirar')).toHaveText('Para tirar: 0 de 40');
  await page.getByTestId('mazo').click();
  await bajar(page, cartas);
  await expect(page.getByTestId('para-tirar')).toHaveText(`Para tirar: ${puntos} de 40`);
  await expect(page.locator('.combi.provisional')).toHaveCount(1);
  await elegir(page, [(await manoActual(page))[0]!]);
  await expect(page.getByTestId('descartar')).toBeDisabled();
  await page.screenshot({
    path: `test-results/escalera-provisional-${page.viewportSize()!.width}.png`,
  });
  await page.getByTestId('retirar').click();
  await expect(page.getByTestId('para-tirar')).toHaveText('Para tirar: 0 de 40');
  await expect(page.locator('.combi')).toHaveCount(0);
  await expect(page.locator('[data-testid="mano"] .carta-mano')).toHaveCount(14);
});

test('coger el montón para tirar con esa carta', async ({ page }) => {
  let semilla = '';
  let combinaciones: (readonly CartaRemigio[])[] = [];
  for (let i = 0; i < 3000 && semilla === ''; i++) {
    const e = estadoDe(`escalera-monton-${i}`);
    const carta = e.monton.at(-1)!;
    if (!puedeTirarConCuarenta(e.manos[0]!, carta)) continue;
    const mejor = mejorBajadaCuarenta([carta, ...e.manos[0]!], 1, carta);
    const cartas = mejor.combinaciones.map(cartasCombinacionCuarenta);
    if (cartas.flat().some(esComodinRemigio)) continue;
    semilla = `escalera-monton-${i}`;
    combinaciones = cartas;
  }
  expect(semilla).not.toBe('');
  await empezar(page, `rapido&semilla=${semilla}`);
  await expect(page.getByTestId('monton')).toHaveClass(/robable/);
  await page.getByTestId('monton').click();
  await expect(page.getByTestId('turno')).toContainText('tira usando esa carta');
  await expect(page.locator('.carta-mano.obligada')).toHaveCount(1);
  for (const cartas of combinaciones) expect(await bajar(page, cartas)).toBe(true);
  await expect(page.getByTestId('para-tirar')).toHaveCount(0);
  await expect(page.getByTestId('combis-0').locator('.combi')).toHaveCount(combinaciones.length);
  await elegir(page, [(await manoActual(page))[0]!]);
  await expect(page.getByTestId('descartar')).toBeEnabled();
  await page.getByTestId('descartar').click();
  await expect(page.getByTestId('asiento-1')).toBeVisible();
});

test('partida de Escalera a cuarenta: el resumen de cada mano y el fin', async ({ page }) => {
  test.setTimeout(1_200_000);
  await empezar(page, 'rapido&semilla=escalera-partida');
  let resumenes = 0;
  for (let m = 0; m < 40 && !(await page.getByTestId('fin').isVisible()); m++) {
    await jugarMano(page);
    const panel = page.getByTestId('panel-mano');
    if (await panel.isVisible()) {
      await expect(panel.getByTestId('resumen-remigio')).toBeVisible();
      await expect(panel.getByTestId('quien-cierra')).not.toBeEmpty();
      if (resumenes++ === 0) {
        await page.screenshot({
          path: `test-results/escalera-resumen-${page.viewportSize()!.width}.png`,
        });
      }
      await page.getByTestId('siguiente-mano').click();
      await expect(page.locator('[data-testid="mano"] .carta-mano')).toHaveCount(13);
    }
  }
  expect(resumenes).toBeGreaterThan(0);
  const fin = page.getByTestId('fin');
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('clasificacion-escalera')).toBeVisible();
  await expect(fin.getByTestId('clasificacion-escalera')).toContainText('eliminado');
  await page.waitForFunction(() => document.getAnimations().length === 0);
  // Las manos de 13 cartas del resumen caben sin scroll horizontal.
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await expect(fin.getByTestId('resumen-remigio')).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: `test-results/escalera-fin-${page.viewportSize()!.width}.png` });
});

test('al recargar una partida de Escalera a cuarenta se continúa en el mismo punto', async ({
  page,
}) => {
  await empezar(page, 'rapido&semilla=escalera-retomar');
  await page.getByTestId('mazo').click();
  await expect(page.getByTestId('descartar')).toBeVisible();
  const mano = await manoActual(page);
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('descartar')).toBeVisible();
  expect((await manoActual(page)).sort()).toEqual([...mano].sort());
});

test('la Escalera a cuarenta con 4 entra en 360 × 640 sin scroll horizontal', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=escalera-pequena', 4);
  for (let a = 1; a <= 3; a++) await expect(page.getByTestId(`asiento-${a}`)).toBeVisible();
  await page.getByTestId('mazo').waitFor();
  await page.waitForFunction(() => document.getAnimations().length === 0);
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await page.screenshot({ path: 'test-results/escalera-360.png' });
});

test('la guía explica las combinaciones, tirar y el cierre', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'escaleraCuarenta');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Las combinaciones');
  await expect(guia).toContainText('Después de tirar');
  await expect(guia).toContainText('El cierre y los puntos');
});
