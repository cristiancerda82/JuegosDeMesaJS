import { expect, test, type Browser, type Page } from '@playwright/test';
import {
  crearAzar,
  garrafina,
  Generador,
  vecinoGarrafina,
  VERSION_MOTOR,
  type AccionGarrafina,
  type ConfigGarrafina,
  type EstadoGarrafina,
  type Jugada,
  type PonerGarrafina,
} from '@juegos/engine';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Garrafina (spec juego-garrafina y mesa-cliente).

const mano = (page: Page) => page.getByTestId('mano-garrafina').locator('.ficha-mano');
const A_CUATRO: ConfigGarrafina = { jugadores: 4, puntosPartida: 100 };
const CON_TRUEQUE: ConfigGarrafina = { jugadores: 3, puntosPartida: 100, trueque: true };

async function empezar(page: Page, query = 'rapido', opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'garrafina');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('marcador-garrafina')).toBeVisible();
}

/** Espera a que le toque al jugador, salga el resumen o termine; dice cuál. */
async function esperar(page: Page): Promise<'turno' | 'mano' | 'fin'> {
  const turno = page.locator(
    '.ficha-mano.jugable, [data-testid="pasar"], [data-testid="quedarse"], [data-testid="cambiar"]',
  );
  const resumen = page.getByTestId('siguiente-mano');
  const fin = page.getByTestId('fin');
  await turno.first().or(resumen).or(fin).first().waitFor({ timeout: 30_000 });
  if (await fin.isVisible()) return 'fin';
  if (await resumen.isVisible()) return 'mano';
  return 'turno';
}

/** Hace una jugada sencilla: la primera ficha que se pueda (en el primer brazo), quedarse o pasar. */
async function jugar(page: Page) {
  const ficha = page.locator('.ficha-mano.jugable').first();
  if (await ficha.isVisible()) {
    await ficha.click();
    const puesta = page.locator('.puestas button').first();
    if (await puesta.isVisible()) await puesta.click();
    return;
  }
  await page.locator('[data-testid="quedarse"], [data-testid="pasar"]').first().click();
}

/**
 * Busca una partida que llegue a un estado en el que le toca al jugador (asiento 0) y `parar` se
 * cumple, jugando al azar con la semilla; devuelve lo necesario para dejarla guardada.
 */
function partidaHasta(config: ConfigGarrafina, parar: (e: EstadoGarrafina) => boolean) {
  for (let s = 0; s < 3000; s++) {
    const semilla = `e2e-garrafina-${s}`;
    const r = garrafina.crear(config, semilla);
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    const g = new Generador(crearAzar(semilla));
    const jugadas: Jugada<AccionGarrafina>[] = [];
    for (let paso = 0; paso < 300 && e.resultadosManos.length === 0; paso++) {
      if (e.turno === 0 && parar(e)) return { config, semilla, jugadas, estado: e };
      const acciones = garrafina.accionesLegales(e, e.turno);
      const accion = acciones[g.enteroHasta(acciones.length)]!;
      jugadas.push({ asiento: e.turno, accion });
      e = garrafina.transicion(e, e.turno, accion);
    }
  }
  throw new Error('No se llegó al estado buscado');
}

async function retomar(page: Page, guardada: ReturnType<typeof partidaHasta>) {
  await page.goto('./?rapido');
  await page.evaluate((g) => localStorage.setItem('juegos-de-mesa/partida', JSON.stringify(g)), {
    version: 1,
    motor: VERSION_MOTOR,
    juego: 'garrafina',
    config: guardada.config,
    semilla: guardada.semilla,
    jugadas: guardada.jugadas,
    tiempoMs: 0,
    nivel: 'normal',
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('marcador-garrafina')).toBeVisible();
}

const puestasDe = (e: EstadoGarrafina, ficha: string) =>
  garrafina
    .accionesLegales(e, 0)
    .filter((a): a is PonerGarrafina => a.tipo === 'poner')
    .filter((a) => a.ficha === ficha);

test('la Garrafina está en la familia «Tablero» y el trueque solo sale a 3', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-tablero').click();
  const juego = page.getByTestId('juego-garrafina');
  await expect(juego.getByTestId('miniatura-garrafina')).toBeVisible();
  await juego.click();
  await expect(page.getByTestId('garrafina-4')).toBeChecked();
  await expect(page.getByTestId('garrafina-trueque')).toHaveCount(0);
  await elegir(page.getByTestId('garrafina-3'));
  await expect(page.getByTestId('garrafina-trueque')).toBeAttached();
  await elegir(page.getByTestId('garrafina-4'));
  await expect(page.getByTestId('garrafina-trueque')).toHaveCount(0);
});

test('a 4 se sale con el 6-6 y cada uno tiene su brazo', async ({ page }) => {
  const guardada = partidaHasta(A_CUATRO, (e) => e.fase === 'salir');
  await retomar(page, guardada);
  await expect(page.getByTestId('sin-salir')).toBeVisible();
  await expect(page.getByTestId('turno')).toContainText('Sales tú');
  await expect(mano(page)).toHaveCount(7);
  await expect(page.locator('.ficha-mano.jugable')).toHaveCount(1);
  await page.getByTestId('mano-6-6').click();
  await expect(page.getByTestId('centro')).toHaveAttribute('aria-label', /6/);
  await expect(page.locator('.brazos .fila')).toHaveCount(4);
  await expect(mano(page)).toHaveCount(6);
});

test('con dos brazos posibles se elige entre el propio y el del vecino', async ({ page }) => {
  const doble = (e: EstadoGarrafina) =>
    e.manos[0]!.find((f) => {
      const brazos = puestasDe(e, f).map((a) => a.brazo);
      return brazos.includes(0) && brazos.includes(vecinoGarrafina(0, 4));
    });
  const guardada = partidaHasta(A_CUATRO, (e) => e.fase === 'jugar' && doble(e) !== undefined);
  const ficha = doble(guardada.estado)!;
  const vecino = vecinoGarrafina(0, 4);
  await retomar(page, guardada);
  await expect(page.getByTestId(`brazo-${vecino}`)).toHaveClass(/del-vecino/);
  await page.getByTestId(`mano-${ficha}`).click();
  await expect(page.getByTestId('turno')).toContainText('Elige en qué brazo');
  await expect(page.getByTestId('puesta-0')).toContainText('Tu brazo');
  await expect(page.getByTestId(`brazo-${vecino}`)).toHaveClass(/destino/);
  await page.screenshot({
    path: `test-results/garrafina-puestas-${page.viewportSize()!.width}.png`,
  });
  await page.getByTestId(`puesta-${vecino}`).click();
  await expect(page.getByTestId(`brazo-${vecino}-${ficha}`)).toBeVisible();
});

test('pasar deja el propio brazo libre', async ({ page }) => {
  const guardada = partidaHasta(
    A_CUATRO,
    (e) =>
      e.fase === 'jugar' &&
      !e.brazos[0]!.libre &&
      garrafina.accionesLegales(e, 0).some((a) => a.tipo === 'pasar'),
  );
  await retomar(page, guardada);
  await expect(page.getByTestId('libre-0')).toHaveCount(0);
  await expect(page.getByTestId('turno')).toContainText(/pasa/);
  await page.getByTestId('pasar').click();
  await expect(page.getByTestId('libre-0')).toBeVisible();
});

test('a 3 con el trueque, quien sale puede cambiar sus fichas por el montón', async ({ page }) => {
  const guardada = partidaHasta(CON_TRUEQUE, (e) => e.fase === 'cambiar');
  const antes = [...guardada.estado.manos[0]!];
  const monton = [...guardada.estado.monton];
  await retomar(page, guardada);
  await expect(page.getByTestId('turno')).toContainText('cambiar tus fichas por el montón');
  await expect(page.getByTestId('quedarse')).toBeVisible();
  await page.getByTestId('cambiar').click();
  await expect(page.getByTestId('cambiar')).toHaveCount(0);
  await expect(page.getByTestId('quedarse')).toHaveCount(0);
  for (const f of monton) await expect(page.getByTestId(`mano-${f}`)).toBeVisible();
  for (const f of antes) await expect(page.getByTestId(`mano-${f}`)).toHaveCount(0);
});

test('una mano completa termina con su resumen', async ({ page }) => {
  test.setTimeout(300_000);
  await empezar(page, 'rapido&semilla=garrafina-mano', async (p) => {
    await elegir(p.getByTestId('garrafina-puntos-200'));
  });
  await expect(mano(page)).toHaveCount(7);
  await expect(page.getByTestId('marcador-garrafina')).toContainText('A 200');
  for (let i = 0; i < 200; i++) {
    const estado = await esperar(page);
    if (estado !== 'turno') break;
    await jugar(page);
  }
  const panel = page.getByTestId('panel-mano');
  await expect(panel).toBeVisible();
  await expect(page.getByTestId('motivo-mano')).toContainText(/Dominó|Cruz cerrada/);
  await page.screenshot({
    path: `test-results/garrafina-resumen-${page.viewportSize()!.width}.png`,
  });
  // Mientras se ve el resumen no se puede jugar la mano siguiente.
  await expect(page.locator('.ficha-mano.jugable')).toHaveCount(0);
  await page.getByTestId('siguiente-mano').click();
  await expect(panel).toBeHidden();
  await expect(mano(page)).toHaveCount(7);
});

test('al recargar una partida de Garrafina se continúa en el mismo punto', async ({ page }) => {
  const guardada = partidaHasta(
    A_CUATRO,
    (e) => e.brazos.filter((b) => b.fichas.length >= 2).length >= 2,
  );
  await retomar(page, guardada);
  const fichas = guardada.estado.brazos.flatMap((b, a) =>
    b.fichas.map((l) => `brazo-${a}-${l.ficha}`),
  );
  for (const f of fichas) await expect(page.getByTestId(f)).toBeVisible();
  // Cabe en el ancho del móvil, sin desplazar la página a lo ancho.
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await page.screenshot({
    path: `test-results/garrafina-retomar-${page.viewportSize()!.width}.png`,
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  for (const f of fichas) await expect(page.getByTestId(f)).toBeVisible();
});

test('la guía explica los brazos y la cruz cerrada con sus ejemplos', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'garrafina');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('El trueque');
  await expect(guia.getByTestId('ejemplo-donde')).toContainText('2-3');
  await expect(guia.getByTestId('ejemplo-donde')).toContainText('Ninguna');
  await expect(guia.getByTestId('ejemplo-cierre')).toContainText('= 26');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Garrafina en red: los dos ven su mano y los brazos', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'garrafina');
  await elegir(ana.getByTestId('garrafina-3'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) {
    await expect(p.locator('.brazos .fila')).toHaveCount(3);
    await expect(p.getByTestId('marcador-garrafina')).toBeVisible();
  }
  // En cuanto alguien sale, los dos ven el doble en el centro.
  for (const p of [ana, luis]) {
    const ficha = p.locator('.ficha-mano.jugable').first();
    if ((await ficha.count()) > 0) {
      await ficha.click();
      break;
    }
  }
  for (const p of [ana, luis])
    await expect(p.getByTestId('centro')).toBeVisible({ timeout: 30_000 });
});
