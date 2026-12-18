import { expect, test, type Browser, type Page } from '@playwright/test';
import {
  cerdo,
  crearAzar,
  Generador,
  VERSION_MOTOR,
  type AccionCerdo,
  type ConfigCerdo,
  type EstadoCerdo,
  type Jugada,
} from '@juegos/engine';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Cerdo (spec juego-cerdo y mesa-cliente).

const A_DOS: ConfigCerdo = { jugadores: 2, meta: 100 };

async function empezar(page: Page, query = 'rapido', opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'cerdo');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('marcador-cerdo')).toBeVisible();
}

/**
 * Busca una partida que llegue a un estado en el que le toca al jugador (asiento 0) y `parar` se
 * cumple, jugando al azar con la semilla (plantándose a menudo, para que la partida avance).
 */
function partidaHasta(config: ConfigCerdo, parar: (e: EstadoCerdo) => boolean) {
  for (let s = 0; s < 3000; s++) {
    const semilla = `e2e-cerdo-${s}`;
    const r = cerdo.crear(config, semilla);
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    const g = new Generador(crearAzar(semilla));
    const jugadas: Jugada<AccionCerdo>[] = [];
    for (let paso = 0; paso < 600 && cerdo.resultado(e) === null; paso++) {
      const turno = e.turno;
      if (turno === 0 && parar(e)) return { config, semilla, jugadas, estado: e };
      const acciones = cerdo.accionesLegales(e, turno);
      const accion = acciones.length > 1 && g.enteroHasta(3) === 0 ? acciones[1]! : acciones[0]!;
      jugadas.push({ asiento: turno, accion });
      e = cerdo.transicion(e, turno, accion);
    }
  }
  throw new Error('No se llegó al estado buscado');
}

async function retomar(page: Page, guardada: ReturnType<typeof partidaHasta>) {
  await page.goto('./?rapido');
  await page.evaluate((g) => localStorage.setItem('juegos-de-mesa/partida', JSON.stringify(g)), {
    version: 1,
    motor: VERSION_MOTOR,
    juego: 'cerdo',
    config: guardada.config,
    semilla: guardada.semilla,
    jugadas: guardada.jugadas,
    tiempoMs: 0,
    nivel: 'normal',
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('marcador-cerdo')).toBeVisible();
}

const tirar = (e: EstadoCerdo) => cerdo.transicion(e, e.turno, { tipo: 'tirar' });
const dados = (page: Page) => page.locator('[data-testid="tirada"] [data-testid^="dado-"]');

test('el Cerdo está en la familia «Dados» con su miniatura', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-dados').click();
  const juego = page.getByTestId('juego-cerdo');
  await expect(juego.getByTestId('miniatura-cerdo')).toBeVisible();
  await juego.click();
  await expect(page.getByTestId('cerdo-jugadores-2')).toBeChecked();
  await expect(page.getByTestId('cerdo-meta-100')).toBeChecked();
  await expect(page.getByTestId('cerdo-dados-1')).toBeChecked();
});

test('tirar y plantarse, que solo se puede tras tirar', async ({ page }) => {
  const guardada = partidaHasta(
    A_DOS,
    (e) => !e.tirado && !tirar(e).ultimaAccion!.uno && e.marcador[0]! < 80,
  );
  await retomar(page, guardada);
  const { marcador } = guardada.estado;
  const dado = tirar(guardada.estado).ultimaAccion!.tirada[0]!;
  await expect(page.getByTestId('turno')).toContainText('empieza tirando');
  await expect(page.getByTestId('plantarse')).toBeDisabled();
  await page.getByTestId('tirar').click();
  await expect(dados(page)).toHaveCount(1);
  await expect(page.getByTestId('puntos-turno')).toHaveText(`Turno: ${dado}`);
  await expect(page.getByTestId('tendria')).toContainText(String(marcador[0]! + dado));
  await expect(page.getByTestId('plantarse')).toHaveText(`Plantarse (+${dado})`);
  await page.screenshot({ path: `test-results/cerdo-tirar-${page.viewportSize()!.width}.png` });
  await page.getByTestId('plantarse').click();
  await expect(page.getByTestId('puntos-0')).toHaveText(String(marcador[0]! + dado));
});

test('el 1 de un rival se avisa con su dado', async ({ page }) => {
  const guardada = partidaHasta(
    A_DOS,
    (e) => !e.tirado && e.ultimaAccion?.uno === true && e.ultimaAccion.asiento !== 0,
  );
  await retomar(page, guardada);
  await expect(page.getByTestId('aviso').first()).toContainText('¡Un 1!');
  await expect(dados(page)).toHaveCount(1);
  await expect(page.getByTestId('tirar')).toBeEnabled();
});

test('con dos dados, dos unos dejan el marcador a 0', async ({ page }) => {
  const guardada = partidaHasta(
    { jugadores: 2, meta: 100, dados: 2 },
    (e) => !e.tirado && e.ultimaAccion?.dosUnos === true && e.ultimaAccion.asiento !== 0,
  );
  await retomar(page, guardada);
  await expect(page.getByTestId('dos-dados')).toBeVisible();
  await expect(page.getByTestId('aviso').first()).toContainText('¡Dos unos!');
  await expect(dados(page)).toHaveCount(2);
  await expect(page.getByTestId('puntos-1')).toHaveText('0');
  await page.screenshot({ path: `test-results/cerdo-dos-unos-${page.viewportSize()!.width}.png` });
});

test('al llegar a la meta los demás juegan su último turno y termina', async ({ page }) => {
  const guardada = partidaHasta(
    { jugadores: 3, meta: 50 },
    (e) => e.tirado && e.marcador[0]! + e.puntosTurno >= 50 && e.llegada.length === 0,
  );
  await retomar(page, guardada);
  await page.getByTestId('plantarse').click();
  await expect(page.getByTestId('en-meta-0')).toBeVisible();
  await expect(page.getByTestId('aviso').filter({ hasText: 'Llegaste a la meta' })).toBeVisible();
  await expect(page.getByTestId('clasificacion-cerdo')).toBeVisible({ timeout: 60_000 });
});

test('al recargar una partida de Cerdo se continúa en el mismo punto', async ({ page }) => {
  const guardada = partidaHasta(
    A_DOS,
    (e) => e.marcador.every((m) => m > 0) && e.tirado && e.puntosTurno > 0,
  );
  await retomar(page, guardada);
  const { marcador, puntosTurno } = guardada.estado;
  await expect(page.getByTestId('puntos-1')).toHaveText(String(marcador[1]));
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('puntos-0')).toHaveText(String(marcador[0]));
  await expect(page.getByTestId('puntos-turno')).toHaveText(`Turno: ${puntosTurno}`);
});

test('a 6 jugadores con dos dados la mesa cabe a lo ancho', async ({ page }) => {
  await empezar(page, 'semilla=cerdo-6', async (p) => {
    await elegir(p.getByTestId('cerdo-jugadores-6'));
    await elegir(p.getByTestId('cerdo-meta-50'));
    await elegir(p.getByTestId('cerdo-dados-2'));
  });
  await expect(page.locator('.lista .fila')).toHaveCount(6);
  await expect(page.getByTestId('meta')).toContainText('50');
  await page.getByTestId('tirar').click();
  await expect(dados(page)).toHaveCount(2);
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await page.screenshot({
    path: `test-results/cerdo-6-${page.viewportSize()!.width}.png`,
    fullPage: true,
  });
});

test('la guía explica el turno y el final con sus ejemplos', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'cerdo');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Con dos dados');
  await expect(guia.getByTestId('ejemplo-turno')).toContainText('¡Un 1! Pierde los 13');
  await expect(guia.getByTestId('ejemplo-final')).toContainText('Jugador 3');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Cerdo en red: los dos ven la tirada de quien juega', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'cerdo');
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) await expect(p.locator('.lista .fila')).toHaveCount(2);
  const tira = (await ana.getByTestId('tirar').count()) > 0 ? ana : luis;
  const otro = tira === ana ? luis : ana;
  await tira.getByTestId('tirar').click();
  await expect(dados(otro)).toHaveCount(1, { timeout: 15_000 });
});
