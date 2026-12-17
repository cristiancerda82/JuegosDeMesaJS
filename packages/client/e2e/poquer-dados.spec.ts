import { expect, test, type Browser, type Page } from '@playwright/test';
import {
  crearAzar,
  Generador,
  poquerDados,
  turnoPoquer,
  VERSION_MOTOR,
  type AccionPoquerDados,
  type ConfigPoquerDados,
  type EstadoPoquerDados,
  type Jugada,
} from '@juegos/engine';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Póquer de dados (spec juego-poquer-dados y mesa-cliente).

const A_TRES: ConfigPoquerDados = { jugadores: 3, rondas: 3 };
const valor = (page: Page, i: number) =>
  page.getByTestId(`dado-${i}`).locator('svg').getAttribute('data-valor');

async function empezar(page: Page, query = 'rapido', opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'poquerDados');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('marcador-poquer')).toBeVisible();
}

/** Espera a que le toque al jugador, salga el resumen o termine; dice cuál. */
async function esperar(page: Page): Promise<'turno' | 'ronda' | 'fin'> {
  const turno = page.locator('[data-testid="tirar"]:enabled');
  const resumen = page.getByTestId('siguiente-ronda');
  const fin = page.getByTestId('fin');
  await turno.or(resumen).or(fin).first().waitFor({ timeout: 30_000 });
  if (await fin.isVisible()) return 'fin';
  if (await resumen.isVisible()) return 'ronda';
  return 'turno';
}

/**
 * Busca una partida que llegue a un estado en el que le toca al jugador (asiento 0) y `parar` se
 * cumple, jugando al azar con la semilla; devuelve lo necesario para dejarla guardada.
 */
function partidaHasta(config: ConfigPoquerDados, parar: (e: EstadoPoquerDados) => boolean) {
  for (let s = 0; s < 3000; s++) {
    const semilla = `e2e-poquer-${s}`;
    const r = poquerDados.crear(config, semilla);
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    const g = new Generador(crearAzar(semilla));
    const jugadas: Jugada<AccionPoquerDados>[] = [];
    for (let paso = 0; paso < 300 && poquerDados.resultado(e) === null; paso++) {
      const turno = turnoPoquer(e);
      if (turno === 0 && parar(e)) return { config, semilla, jugadas, estado: e };
      const acciones = poquerDados.accionesLegales(e, turno);
      // Más a menudo tirar que plantarse, para que haya de todo.
      const accion = acciones[g.enteroHasta(acciones.length)]!;
      jugadas.push({ asiento: turno, accion });
      e = poquerDados.transicion(e, turno, accion);
    }
  }
  throw new Error('No se llegó al estado buscado');
}

async function retomar(page: Page, guardada: ReturnType<typeof partidaHasta>) {
  await page.goto('./?rapido');
  await page.evaluate((g) => localStorage.setItem('juegos-de-mesa/partida', JSON.stringify(g)), {
    version: 1,
    motor: VERSION_MOTOR,
    juego: 'poquerDados',
    config: guardada.config,
    semilla: guardada.semilla,
    jugadas: guardada.jugadas,
    tiempoMs: 0,
    nivel: 'normal',
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('marcador-poquer')).toBeVisible();
}

test('el Póquer de dados está en la familia «Dados» con su miniatura', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-dados').click();
  const juego = page.getByTestId('juego-poquerDados');
  await expect(juego.getByTestId('miniatura-poquerDados')).toBeVisible();
  await juego.click();
  await expect(page.getByTestId('poquer-jugadores-3')).toBeChecked();
  await expect(page.getByTestId('poquer-rondas-3')).toBeChecked();
  await expect(page.getByTestId('poquer-comodin')).not.toBeChecked();
});

test('tirar, guardar dos dados y volver a tirar', async ({ page }) => {
  await empezar(page, 'rapido&semilla=poquer-tirar');
  await expect(page.getByTestId('turno')).toContainText('Tu turno');
  await expect(page.getByTestId('abre')).toContainText('Abres tú');
  await page.getByTestId('tirar').click();
  await expect(page.getByTestId('jugada-actual')).toBeVisible();
  for (let i = 0; i < 5; i++) expect(Number(await valor(page, i))).toBeGreaterThan(0);
  const guardados = [await valor(page, 0), await valor(page, 1)];
  await page.getByTestId('dado-0').click();
  await page.getByTestId('dado-1').click();
  await expect(page.getByTestId('dado-0')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('tirar')).toContainText('quedan 2');
  await page.getByTestId('tirar').click();
  await expect(page.getByTestId('tirar')).toContainText('queda 1');
  expect([await valor(page, 0), await valor(page, 1)]).toEqual(guardados);
  await page.screenshot({ path: `test-results/poquer-tirar-${page.viewportSize()!.width}.png` });
});

test('quien abre y se planta en la primera deja a los demás una tirada', async ({ page }) => {
  await empezar(page, 'rapido&semilla=poquer-plantarse');
  await page.getByTestId('tirar').click();
  await page.getByTestId('plantarse').click();
  await expect(page.getByTestId('limite')).toContainText('Una tirada');
  await expect(page.getByTestId('jugada-0')).not.toContainText('Sin tirar');
  // Los rivales tiran una vez cada uno y su turno termina solo.
  await expect(page.getByTestId('aviso')).toContainText(/termina con/, { timeout: 15_000 });
});

test('sin abrir, las tiradas que quedan son las de quien abre', async ({ page }) => {
  const guardada = partidaHasta(
    A_TRES,
    (e) => e.posicion > 0 && !e.desempate && e.limite === 2 && e.tiradas === 1,
  );
  await retomar(page, guardada);
  await expect(page.getByTestId('limite')).toContainText('Hasta 2 tiradas');
  await expect(page.getByTestId('tirar')).toContainText('queda 1');
  await page.getByTestId('tirar').click();
  // Era su última tirada: el turno pasa al siguiente.
  await expect(page.getByTestId('tirar')).toBeDisabled();
  await expect(page.getByTestId('jugada-0')).not.toContainText('Sin tirar');
});

test('una ronda completa termina con su resumen', async ({ page }) => {
  test.setTimeout(120_000);
  await empezar(page, 'rapido&semilla=poquer-ronda', async (p) => {
    await elegir(p.getByTestId('poquer-jugadores-2'));
  });
  for (let i = 0; i < 20; i++) {
    const estado = await esperar(page);
    if (estado !== 'turno') break;
    await page.getByTestId('tirar').click();
  }
  const panel = page.getByTestId('panel-ronda');
  await expect(panel).toBeVisible();
  await expect(page.getByTestId('ganador-ronda')).toContainText(/gana|Ganas/);
  await expect(page.getByTestId('vuelta-0')).toBeVisible();
  await page.screenshot({ path: `test-results/poquer-resumen-${page.viewportSize()!.width}.png` });
  // Mientras se ve el resumen no se puede jugar la ronda siguiente.
  await expect(page.locator('[data-testid="tirar"]:enabled')).toHaveCount(0);
  await page.getByTestId('siguiente-ronda').click();
  await expect(panel).toBeHidden();
  await expect(page.getByTestId('ronda')).toContainText('Ronda 2');
});

test('en un desempate solo tiran los empatados, una vez', async ({ page }) => {
  const guardada = partidaHasta(A_TRES, (e) => e.desempate);
  await retomar(page, guardada);
  await expect(page.getByTestId('desempate')).toContainText('Desempate entre');
  await expect(page.getByTestId('turno')).toContainText('Desempate');
  await expect(page.getByTestId('limite')).toContainText('Una tirada');
  await page.screenshot({
    path: `test-results/poquer-desempate-${page.viewportSize()!.width}.png`,
  });
  await page.getByTestId('tirar').click();
  await expect(page.getByTestId('plantarse')).toHaveCount(0);
});

test('al recargar una partida de Póquer de dados se continúa en el mismo punto', async ({
  page,
}) => {
  const guardada = partidaHasta(
    A_TRES,
    (e) => e.resultadosRondas.length >= 1 && e.posicion === 2 && !e.desempate && e.tiradas === 0,
  );
  await retomar(page, guardada);
  const rondas = guardada.estado.rondasGanadas;
  for (let a = 0; a < 3; a++)
    await expect(page.getByTestId(`rondas-${a}`)).toContainText(String(rondas[a]));
  const otros = [1, 2].filter((a) => guardada.estado.jugadas[a] !== null);
  for (const a of otros)
    await expect(page.getByTestId(`jugada-${a}`)).not.toContainText('Sin tirar');
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  for (const a of otros)
    await expect(page.getByTestId(`jugada-${a}`)).not.toContainText('Sin tirar');
});

test('a 6 jugadores la mesa cabe a lo ancho', async ({ page }) => {
  await empezar(page, 'semilla=poquer-6', async (p) => {
    await elegir(p.getByTestId('poquer-jugadores-6'));
  });
  await expect(page.locator('.lista .fila')).toHaveCount(6);
  await page.getByTestId('tirar').click();
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await page.screenshot({
    path: `test-results/poquer-6-${page.viewportSize()!.width}.png`,
    fullPage: true,
  });
});

test('la guía explica las jugadas y los desempates con sus ejemplos', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'poquerDados');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Ases comodín');
  await expect(guia.getByTestId('ejemplo-jugadas')).toContainText('Repóquer de A');
  await expect(guia.getByTestId('ejemplo-desempate')).toContainText('Empate');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Póquer de dados en red: los dos ven la ronda y las tiradas', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'poquerDados');
  await elegir(ana.getByTestId('poquer-jugadores-2'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) await expect(p.locator('.lista .fila')).toHaveCount(2);
  // Quien abre tira y se planta; los dos ven su jugada en la lista.
  const abre = (await ana.locator('[data-testid="tirar"]:enabled').count()) > 0 ? ana : luis;
  await abre.getByTestId('tirar').click();
  await abre.getByTestId('plantarse').click();
  for (const p of [ana, luis])
    await expect(p.locator('[data-testid="limite"]')).toContainText('Una tirada', {
      timeout: 15_000,
    });
});
