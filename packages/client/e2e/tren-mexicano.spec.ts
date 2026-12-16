import { expect, test, type Browser, type Page } from '@playwright/test';
import {
  crearAzar,
  Generador,
  numerosFicha,
  trenMexicano,
  VERSION_MOTOR,
  type AccionTrenMexicano,
  type ConfigTrenMexicano,
  type EstadoTrenMexicano,
  type Jugada,
  type PonerTren,
} from '@juegos/engine';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Tren mexicano (spec juego-tren-mexicano y mesa-cliente).

const mano = (page: Page) => page.getByTestId('mano-tren').locator('.ficha-mano');
const CORTA: ConfigTrenMexicano = { jugadores: 2, manos: 7 };

async function empezar(page: Page, query = 'rapido', opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'trenMexicano');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('estacion')).toBeVisible();
}

/** Espera a que le toque al jugador, salga el resumen o termine; dice cuál. */
async function esperar(page: Page): Promise<'turno' | 'mano' | 'fin'> {
  const turno = page.locator('.ficha-mano.jugable, [data-testid="robar"], [data-testid="pasar"]');
  const resumen = page.getByTestId('siguiente-mano');
  const fin = page.getByTestId('fin');
  await turno.first().or(resumen).or(fin).first().waitFor({ timeout: 30_000 });
  if (await fin.isVisible()) return 'fin';
  if (await resumen.isVisible()) return 'mano';
  return 'turno';
}

/** Hace una jugada sencilla: la primera ficha que se pueda (en el primer tren), o robar o pasar. */
async function jugar(page: Page) {
  const ficha = page.locator('.ficha-mano.jugable').first();
  if (await ficha.isVisible()) {
    await ficha.click();
    const puesta = page.locator('.puestas button').first();
    if (await puesta.isVisible()) await puesta.click();
    return;
  }
  await page.locator('[data-testid="robar"], [data-testid="pasar"]').first().click();
}

/**
 * Busca una partida que llegue a un estado en el que le toca al jugador (asiento 0) y `parar` se
 * cumple, jugando al azar con la semilla; devuelve lo necesario para dejarla guardada.
 */
function partidaHasta(config: ConfigTrenMexicano, parar: (e: EstadoTrenMexicano) => boolean) {
  for (let s = 0; s < 3000; s++) {
    const semilla = `e2e-tren-${s}`;
    const r = trenMexicano.crear(config, semilla);
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    const g = new Generador(crearAzar(semilla));
    const jugadas: Jugada<AccionTrenMexicano>[] = [];
    for (let paso = 0; paso < 300 && e.resultadosManos.length === 0; paso++) {
      if (e.turno === 0 && parar(e)) return { config, semilla, jugadas, estado: e };
      const acciones = trenMexicano.accionesLegales(e, e.turno);
      const accion = acciones[g.enteroHasta(acciones.length)]!;
      jugadas.push({ asiento: e.turno, accion });
      e = trenMexicano.transicion(e, e.turno, accion);
    }
  }
  throw new Error('No se llegó al estado buscado');
}

async function retomar(page: Page, guardada: ReturnType<typeof partidaHasta>) {
  await page.goto('./?rapido');
  await page.evaluate((g) => localStorage.setItem('juegos-de-mesa/partida', JSON.stringify(g)), {
    version: 1,
    motor: VERSION_MOTOR,
    juego: 'trenMexicano',
    config: guardada.config,
    semilla: guardada.semilla,
    jugadas: guardada.jugadas,
    tiempoMs: 0,
    nivel: 'normal',
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('estacion')).toBeVisible();
}

const puestasDe = (e: EstadoTrenMexicano, ficha: string) =>
  trenMexicano
    .accionesLegales(e, 0)
    .filter((a): a is PonerTren => a.tipo === 'poner')
    .filter((a) => a.ficha === ficha);

const esDoble = (f: string) => {
  const [a, b] = numerosFicha(f);
  return a === b;
};

test('el Tren mexicano está en la familia «Tablero» con su miniatura', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-tablero').click();
  const juego = page.getByTestId('juego-trenMexicano');
  await expect(juego.getByTestId('miniatura-trenMexicano')).toBeVisible();
  await juego.click();
  await expect(page.getByTestId('fila-tren-manos')).toContainText('13 manos');
  await expect(page.getByTestId('tren-4')).toBeChecked();
});

test('poner una ficha en el propio tren', async ({ page }) => {
  const sola = (e: EstadoTrenMexicano) =>
    e.dobleAbierto === null
      ? e.manos[0]!.find((f) => {
          const p = puestasDe(e, f);
          return !esDoble(f) && p.length === 1 && p[0]!.tren === 0;
        })
      : undefined;
  const guardada = partidaHasta(CORTA, (e) => sola(e) !== undefined);
  const ficha = sola(guardada.estado)!;
  await retomar(page, guardada);
  await expect(page.getByTestId('turno')).toContainText('Tu turno');
  await page.getByTestId(`mano-${ficha}`).click();
  await expect(page.getByTestId(`tren-0-${ficha}`)).toBeVisible();
  await expect(page.getByTestId(`mano-${ficha}`)).toHaveCount(0);
});

test('con varias puestas se elige entre el propio tren y el mexicano', async ({ page }) => {
  const doble = (e: EstadoTrenMexicano) =>
    e.manos[0]!.find((f) => {
      const trenes = puestasDe(e, f).map((a) => a.tren);
      return !esDoble(f) && trenes.includes(0) && trenes.includes('mexicano');
    });
  const guardada = partidaHasta(CORTA, (e) => doble(e) !== undefined);
  const ficha = doble(guardada.estado)!;
  await retomar(page, guardada);
  await page.getByTestId(`mano-${ficha}`).click();
  await expect(page.getByTestId('turno')).toContainText('Elige en qué tren');
  await expect(page.getByTestId('puesta-0')).toContainText('Tu tren');
  await expect(page.getByTestId('tren-mexicano')).toHaveClass(/destino/);
  await page.screenshot({ path: `test-results/tren-puestas-${page.viewportSize()!.width}.png` });
  await page.getByTestId('puesta-mexicano').click();
  await expect(page.getByTestId(`tren-mexicano-${ficha}`)).toBeVisible();
});

test('un doble hay que cubrirlo en su tren', async ({ page }) => {
  const doble = (e: EstadoTrenMexicano) =>
    e.dobleAbierto === null
      ? e.manos[0]!.find((f) => esDoble(f) && puestasDe(e, f).length === 1)
      : undefined;
  const guardada = partidaHasta(CORTA, (e) => doble(e) !== undefined);
  const ficha = doble(guardada.estado)!;
  const tren = puestasDe(guardada.estado, ficha)[0]!.tren;
  await retomar(page, guardada);
  await page.getByTestId(`mano-${ficha}`).click();
  await expect(page.getByTestId(`tren-${tren}`)).toHaveClass(/por-cubrir/);
  // Vuelve a jugar: cubre el doble, o roba si no tiene con qué.
  await expect(page.getByTestId('turno')).toContainText(new RegExp(`cubre el ${ficha}|roba`));
  for (const jugable of await page.locator('.ficha-mano.jugable').all()) {
    const accion = JSON.parse((await jugable.getAttribute('data-jugada'))!) as PonerTren;
    expect(accion.tren).toBe(tren);
  }
});

test('robar sin poder poner y pasar deja el tren abierto', async ({ page }) => {
  const guardada = partidaHasta(CORTA, (e) => {
    const acciones = trenMexicano.accionesLegales(e, 0);
    if (acciones.length !== 1 || acciones[0]!.tipo !== 'robar' || e.trenes[0]!.abierto)
      return false;
    const tras = trenMexicano.transicion(e, 0, { tipo: 'robar' });
    return trenMexicano.accionesLegales(tras, 0)[0]!.tipo === 'pasar';
  });
  await retomar(page, guardada);
  await expect(page.getByTestId('abierto-0')).toHaveCount(0);
  const antes = await mano(page).count();
  await page.getByTestId('robar').click();
  await expect(mano(page)).toHaveCount(antes + 1);
  await expect(page.getByTestId('turno')).toContainText('pasa');
  await page.getByTestId('pasar').click();
  await expect(page.getByTestId('abierto-0')).toBeVisible();
});

test('una mano completa termina con su resumen', async ({ page }) => {
  test.setTimeout(300_000);
  await empezar(page, 'rapido&semilla=tren-mano', async (p) => {
    await elegir(p.getByTestId('tren-2'));
    await elegir(p.getByTestId('tren-manos-7'));
  });
  await expect(mano(page)).toHaveCount(15);
  await expect(page.getByTestId('marcador-tren')).toContainText('Mano 1 de 7');
  for (let i = 0; i < 200; i++) {
    const estado = await esperar(page);
    if (estado !== 'turno') break;
    await jugar(page);
  }
  const panel = page.getByTestId('panel-mano');
  await expect(panel).toBeVisible();
  await expect(page.getByTestId('motivo-mano')).toContainText(/Dominó|Nadie puede poner/);
  await page.screenshot({ path: `test-results/tren-resumen-${page.viewportSize()!.width}.png` });
  // Mientras se ve el resumen no se puede jugar la mano siguiente.
  await expect(page.locator('.ficha-mano.jugable')).toHaveCount(0);
  await page.getByTestId('siguiente-mano').click();
  await expect(panel).toBeHidden();
  await expect(mano(page)).toHaveCount(15);
  await expect(page.getByTestId('marcador-tren')).toContainText('Mano 2 de 7');
  await expect(page.getByTestId('estacion')).toHaveAttribute('aria-label', /11/);
});

test('al recargar una partida de Tren mexicano se continúa en el mismo punto', async ({ page }) => {
  const guardada = partidaHasta(
    CORTA,
    (e) => e.trenes[0]!.fichas.length >= 6 && e.mexicano.fichas.length >= 2,
  );
  await retomar(page, guardada);
  const fichas = [
    ...guardada.estado.trenes[0]!.fichas.map((l) => `tren-0-${l.ficha}`),
    ...guardada.estado.mexicano.fichas.map((l) => `tren-mexicano-${l.ficha}`),
  ];
  for (const f of fichas.slice(-3)) await expect(page.getByTestId(f)).toBeVisible();
  await page.screenshot({ path: `test-results/tren-retomar-${page.viewportSize()!.width}.png` });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  for (const f of fichas.slice(-3)) await expect(page.getByTestId(f)).toBeVisible();
});

test('a 8 jugadores los 9 trenes caben a lo ancho', async ({ page }) => {
  await empezar(page, 'semilla=tren-8', async (p) => {
    await elegir(p.getByTestId('tren-8'));
  });
  await expect(page.locator('.trenes .fila')).toHaveCount(9);
  await expect(mano(page)).toHaveCount(10);
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await page.screenshot({
    path: `test-results/tren-8-${page.viewportSize()!.width}.png`,
    fullPage: true,
  });
});

test('la guía explica los trenes y los dobles con sus ejemplos', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'trenMexicano');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Los dobles');
  await expect(guia.getByTestId('ejemplo-donde')).toContainText('5-8');
  await expect(guia.getByTestId('ejemplo-donde')).toContainText('Ninguna');
  await expect(guia.getByTestId('ejemplo-doble')).toContainText('Vuelves a jugar');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Tren mexicano en red: los dos ven su mano y los trenes', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'trenMexicano');
  await elegir(ana.getByTestId('tren-2'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) {
    await expect(p.locator('.trenes .fila')).toHaveCount(3);
    await expect(mano(p)).toHaveCount(15);
  }
  // Quien empieza pone su ficha y los dos la ven en un tren.
  for (const p of [ana, luis]) {
    const ficha = p.locator('.ficha-mano.jugable').first();
    if ((await ficha.count()) > 0) {
      await ficha.click();
      const puesta = p.locator('.puestas button').first();
      if (await puesta.isVisible()) await puesta.click();
      break;
    }
  }
  for (const p of [ana, luis])
    await expect(p.locator('.en-tren')).toHaveCount(1, { timeout: 30_000 });
});
