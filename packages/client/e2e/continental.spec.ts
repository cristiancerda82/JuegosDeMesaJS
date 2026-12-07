import { expect, test, type Browser, type Page } from '@playwright/test';
import {
  continental,
  crearAzar,
  iaContinentalBasica,
  VERSION_MOTOR,
  type AccionContinental,
  type EstadoContinental,
  type Jugada,
} from '@juegos/engine';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Continental (spec juego-continental y mesa-cliente).

async function empezar(page: Page, query = 'rapido', opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'continental');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('mano')).toBeVisible();
}

/**
 * Juega con la IA en todos los asientos hasta que `parar` diga que el estado está listo, y
 * devuelve la semilla y las jugadas para dejarlo guardado.
 */
function partidaHasta(parar: (e: EstadoContinental) => boolean) {
  const config = { jugadores: 2, reglas: 'continental' } as const;
  for (let s = 0; s < 200; s++) {
    const semilla = `e2e-cont-${s}`;
    const r = continental.crear(config, semilla);
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    const jugadas: Jugada<AccionContinental>[] = [];
    for (let paso = 0; paso < 400 && e.resultadosManos.length === 0; paso++) {
      if (parar(e)) return { config, semilla, jugadas };
      const asiento = continental.vistaDe(e, 0).turno!;
      const accion = iaContinentalBasica.decidir(
        continental.vistaDe(e, asiento),
        continental.accionesLegales(e, asiento),
        crearAzar('x'),
      ).accion;
      jugadas.push({ asiento, accion });
      e = continental.transicion(e, asiento, accion);
    }
  }
  throw new Error('No se llegó al estado buscado');
}

async function retomar(page: Page, guardada: ReturnType<typeof partidaHasta>) {
  await page.goto('./?rapido');
  await page.evaluate((g) => localStorage.setItem('juegos-de-mesa/partida', JSON.stringify(g)), {
    version: 1,
    motor: VERSION_MOTOR,
    juego: 'continental',
    config: guardada.config,
    semilla: guardada.semilla,
    jugadas: guardada.jugadas,
    tiempoMs: 0,
    nivel: 'normal',
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('mano')).toBeVisible();
}

const cartasMano = (page: Page) => page.getByTestId('mano').locator('.carta-mano');

test('el Continental está en «Combinaciones»', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-combinaciones').click();
  await expect(page.getByTestId('juego-continental')).toBeVisible();
});

test('robar y descartar', async ({ page }) => {
  await empezar(page, 'rapido&semilla=cont-robar');
  await expect(page.getByTestId('contrato')).toContainText('dos tríos');
  await expect(cartasMano(page)).toHaveCount(7);
  await page.getByTestId('mazo').click();
  await expect(cartasMano(page)).toHaveCount(8, { timeout: 20_000 });
  await expect(page.getByTestId('descartar')).toBeVisible({ timeout: 20_000 });
  await cartasMano(page).first().click();
  await page.getByTestId('descartar').click();
  await expect(cartasMano(page)).toHaveCount(7);
  await expect(page.getByTestId('turno')).not.toContainText('Coloca');
  await page.screenshot({
    path: `test-results/continental-mesa-${page.viewportSize()!.width}.png`,
  });
});

test('bajarse con el contrato', async ({ page }) => {
  const guardada = partidaHasta(
    (e) =>
      e.turno === 0 &&
      e.fase === 'jugar' &&
      continental.accionesLegales(e, 0).some((a) => a.tipo === 'bajar'),
  );
  await retomar(page, guardada);
  // Las cartas de la primera bajada posible, elegidas en la mano.
  const e = guardada.jugadas.reduce(
    (s, j) => continental.transicion(s, j.asiento, j.accion),
    (() => {
      const r = continental.crear(guardada.config, guardada.semilla);
      if (!r.ok) throw new Error(r.error);
      return r.valor;
    })(),
  );
  const bajar = continental.accionesLegales(e, 0).find((a) => a.tipo === 'bajar')!;
  if (bajar.tipo !== 'bajar') throw new Error('sin bajada');
  for (const c of bajar.combinaciones.flatMap((x) => (x.tipo === 'T' ? x.cartas : x.puestos))) {
    await page.getByTestId(`mano-${c}`).click();
  }
  await page.getByTestId('bajar').click();
  if (await page.getByTestId('opciones-bajada').isVisible())
    await page.getByTestId('opcion-0').click();
  await expect(page.getByTestId('combis-0').locator('.combi')).toHaveCount(2);
  await expect(page.getByTestId('turno')).toContainText('Coloca');
});

test('comprar de contra', async ({ page }) => {
  const guardada = partidaHasta((e) => e.fase === 'contra' && e.pendientes[0] === 0);
  await retomar(page, guardada);
  await expect(page.getByTestId('contra')).toBeVisible();
  const antes = await cartasMano(page).count();
  await page.getByTestId('comprar').click();
  await expect(cartasMano(page)).toHaveCount(antes + 2);
});

test('una partida completa a 2', async ({ page }) => {
  test.setTimeout(900_000);
  await empezar(page, 'rapido&semilla=cont-partida', (p) =>
    elegir(p.getByTestId('continental-jugadores-2')),
  );
  const fin = page.getByTestId('fin');
  for (let i = 0; i < 2000 && !(await fin.isVisible()); i++) {
    const siguiente = page.getByTestId('siguiente-mano');
    const pasar = page.getByTestId('pasar');
    const mazo = page.locator('[data-testid="mazo"].robable');
    const descartar = page.getByTestId('descartar');
    await siguiente.or(pasar).or(mazo).or(descartar).or(fin).first().waitFor({ timeout: 30_000 });
    if (await fin.isVisible()) break;
    if (await siguiente.isVisible()) await siguiente.click();
    else if (await pasar.isVisible()) await pasar.click();
    else if (await mazo.isVisible()) await mazo.click();
    else if (await descartar.isVisible()) {
      await cartasMano(page).first().click();
      await descartar.click();
    }
  }
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('tabla-continental')).toBeVisible();
});

test('con las reglas Carioca se reparten 12 cartas en 8 rondas', async ({ page }) => {
  await empezar(page, 'rapido', (p) => elegir(p.getByTestId('continental-reglas-carioca')));
  await expect(cartasMano(page)).toHaveCount(12);
  await expect(page.getByTestId('contrato')).toContainText('Mano 1 de 8');
});

test('al recargar una partida de Continental se continúa en el mismo punto', async ({ page }) => {
  await empezar(page, 'semilla=cont-retomar');
  await page.getByTestId('mazo').click();
  await expect(page.getByTestId('descartar')).toBeVisible({ timeout: 20_000 });
  const mano = await cartasMano(page).evaluateAll((els) =>
    els.map((e) => e.getAttribute('data-carta')),
  );
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect
    .poll(() => cartasMano(page).evaluateAll((els) => els.map((e) => e.getAttribute('data-carta'))))
    .toEqual(mano);
});

test('la mesa del Continental cabe en 360 × 640', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=cont-pequena');
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await expect(page.getByTestId('mazo')).toBeInViewport();
  await page.screenshot({ path: 'test-results/continental-360.png' });
});

test('la guía explica los contratos con su ejemplo', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'continental');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Robar de contra');
  await expect(guia.getByTestId('ejemplo-contratos')).toContainText('tres escaleras');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Continental en red: el otro ve que se roba', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'continental');
  await elegir(ana.getByTestId('continental-jugadores-2'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) await expect(p.getByTestId('mano')).toBeVisible();
  const anaEmpieza = await ana.locator('[data-testid="mazo"].robable').isVisible();
  const [empieza, otro] = anaEmpieza ? [ana, luis] : [luis, ana];
  await empieza.getByTestId('mazo').click();
  await expect(otro.getByTestId('contra').or(otro.getByTestId('aviso'))).toBeVisible();
});
