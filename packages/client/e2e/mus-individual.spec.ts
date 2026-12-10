import { expect, test, type Page } from '@playwright/test';
import { abrirJuego, elegir } from './menu';
import {
  aplicar,
  CONFIG_MUS_POR_DEFECTO,
  crearAzar,
  iaMusBasica,
  mus,
  type AccionMus,
  type EstadoMus,
} from '@juegos/engine';

async function empezar(page: Page, query: string, jugadores: 2 | 3 | 4, corta = false) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'mus');
  if (jugadores !== 4) await elegir(page.getByTestId(`mus-jugadores-${jugadores}`));
  if (corta) {
    await elegir(page.getByLabel('A un juego'));
    await elegir(page.getByLabel('A 30 piedras'));
  }
  await page.getByTestId('empezar').click();
}

const SIGUIENTE =
  '[data-testid^="accion-"], [data-testid="descartar"], [data-testid="panel-mano"], [data-testid="fin"]';

/** Juega desde la UI cortando el mus, envidando a veces y queriendo o no alternando. */
async function jugar(page: Page, columnas: number): Promise<number> {
  let conteos = 0;
  for (let paso = 0; paso < 800; paso++) {
    await page.locator(SIGUIENTE).first().waitFor();
    if (await page.getByTestId('fin').isVisible()) return conteos;
    const visible = (id: string) => page.getByTestId(id).isVisible();
    if (await visible('panel-mano')) {
      const panel = page.getByTestId('panel-mano');
      // Lance, Gana y una columna por jugador.
      await expect(panel.locator('thead th')).toHaveCount(2 + columnas);
      await expect(panel.getByTestId(`piedras-${columnas - 1}`)).toBeVisible();
      await expect(panel.locator('[data-testid^="cartas-"]')).toHaveCount(columnas);
      await page.getByTestId('siguiente-mano').click();
      conteos++;
    } else if (await visible('descartar')) {
      await page.locator('.carta-mus').first().click();
      await page.getByTestId('descartar').click();
    } else if (await visible('accion-cortar')) {
      await page.getByTestId('accion-cortar').click();
    } else if (await visible('accion-quiero')) {
      await page.getByTestId(paso % 2 === 0 ? 'accion-quiero' : 'accion-no-quiero').click();
    } else if ((await visible('accion-envidar-2')) && paso % 3 === 0) {
      await page.getByTestId('accion-envidar-2').click();
    } else {
      await page.getByTestId('accion-paso').click();
    }
  }
  throw new Error('La partida de Mus no terminó');
}

const decideIa = (e: EstadoMus): AccionMus =>
  iaMusBasica.decidir(mus.vistaDe(e, e.turno), mus.accionesLegales(e, e.turno), crearAzar('x'))
    .accion;
const avanzar = (e: EstadoMus, accion: AccionMus) =>
  (aplicar(mus, e, e.turno, accion) as { valor: EstadoMus }).valor;

/**
 * Semilla del Mus de 3 en la que, si el jugador corta y envida 2 a Grande, un rival lo quiere y el
 * otro no; devuelve también el asiento del que se retira.
 */
function semillaConRetirada(): { semilla: string; retirado: number } {
  for (let i = 0; i < 1000; i++) {
    const semilla = `retirada-${i}`;
    const r = mus.crear({ ...CONFIG_MUS_POR_DEFECTO, jugadores: 3 }, semilla);
    if (!r.ok) throw new Error(r.error);
    let e = avanzar(r.valor, { tipo: 'cortar' });
    if (e.turno !== 0 || e.lance !== 'grande') continue;
    e = avanzar(e, { tipo: 'envidar', piedras: 2 });
    const respuestas: [number, AccionMus['tipo']][] = [];
    while (e.lance === 'grande' && e.turno !== 0 && respuestas.length < 2) {
      const a = decideIa(e);
      respuestas.push([e.turno, a.tipo]);
      e = avanzar(e, a);
    }
    const tipos = respuestas.map(([, t]) => t).sort();
    if (tipos.join() === 'noQuiero,quiero') {
      return { semilla, retirado: respuestas.find(([, t]) => t === 'noQuiero')![0] };
    }
  }
  throw new Error('Ninguna semilla de prueba lleva a una retirada');
}

test('Mus de 3 completo contra la IA, a un juego de 30', async ({ page }) => {
  await empezar(page, 'rapido&semilla=mus3-e2e', 3, true);
  await expect(page.locator('.carta-mus')).toHaveCount(4);
  await expect(page.getByTestId('asiento-1')).toBeVisible();
  await expect(page.getByTestId('asiento-2')).toBeVisible();
  await expect(page.getByTestId('asiento-3')).toHaveCount(0);
  const marcador = page.getByTestId('marcador-mus');
  for (const a of [0, 1, 2]) await expect(marcador.getByTestId(`piedras-mus-${a}`)).toHaveText('0');
  await expect(marcador).not.toContainText('Tu pareja');
  const conteos = await jugar(page, 3);
  expect(conteos).toBeGreaterThan(0);
  const fin = page.getByTestId('fin');
  await expect(fin).toContainText(/¡Has ganado!|Has perdido/);
  const clasificacion = fin.getByTestId('clasificacion-mus');
  await expect(clasificacion).toContainText('Juegos ganados');
  await expect(clasificacion.locator('tbody tr')).toHaveCount(3);
  await expect(clasificacion.getByTestId('juegos-0')).toHaveText('1');
});

test('Mus de 2: un rival y dos columnas en el conteo', async ({ page }) => {
  await empezar(page, 'rapido&semilla=mus2-e2e', 2, true);
  await expect(page.getByTestId('asiento-1')).toBeVisible();
  await expect(page.getByTestId('asiento-2')).toHaveCount(0);
  await jugar(page, 2);
  await expect(
    page.getByTestId('fin').getByTestId('clasificacion-mus').locator('tbody tr'),
  ).toHaveCount(2);
});

test('en el Mus de 3, el rival que no quiere un envite querido se retira del lance', async ({
  page,
}) => {
  const { semilla, retirado } = semillaConRetirada();
  await empezar(page, `rapido&semilla=${semilla}`, 3);
  await page.getByTestId('accion-cortar').click();
  await page.getByTestId('accion-envidar-2').click();
  await expect(page.getByTestId(`asiento-${retirado}`)).toContainText('Se retira');
  // Cerrado el envite, la Grande queda querida y se pasa a la Chica.
  await expect(page.getByTestId('lance-grande')).toContainText('2 queridas');
  await expect(page.getByTestId('lance-chica')).toHaveClass(/actual/);
});

test('el Mus de 4 sigue siendo en parejas', async ({ page }) => {
  await empezar(page, 'semilla=mus4-e2e', 4);
  await expect(page.getByTestId('marcador-mus')).toContainText('Tu pareja');
  for (const a of [1, 2, 3]) await expect(page.getByTestId(`asiento-${a}`)).toBeVisible();
});

test('la búsqueda, las opciones y la guía del Mus de 2 o de 3', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('buscar').fill('individual');
  await expect(page.getByTestId('juego-mus')).toBeVisible();
  await abrirJuego(page, 'mus');
  for (const n of [2, 3, 4]) await expect(page.getByTestId(`mus-jugadores-${n}`)).toHaveCount(1);
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Mus de 2 o de 3');
  await expect(guia).toContainText('se ha retirado');
});

test('la mesa del Mus de 3 entra en 360 × 640', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=pequena3', 3);
  await expect(page.getByTestId('accion-mus')).toBeVisible();
  await page.waitForFunction(() => document.getAnimations().length === 0);
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  for (const a of [1, 2]) await expect(page.getByTestId(`asiento-${a}`)).toBeVisible();
  await page.screenshot({ path: 'test-results/mus3-360.png' });
});
