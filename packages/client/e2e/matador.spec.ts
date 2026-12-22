import { expect, test, type Browser, type Page } from '@playwright/test';
import {
  CONFIG_MATADOR_POR_DEFECTO,
  crearAzar,
  esMatadora,
  Generador,
  matador,
  numerosFicha,
  VERSION_MOTOR,
  type AccionMatador,
  type ConfigMatador,
  type EstadoMatador,
  type Jugada,
} from '@juegos/engine';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Matador (spec juego-matador y mesa-cliente).

const mano = (page: Page) => page.getByTestId('mano-matador').locator('.ficha-mano');

async function empezar(page: Page, query = 'rapido', opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'matador');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('linea-domino')).toBeVisible();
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

/** Hace una jugada sencilla: la primera ficha que se pueda (de la primera forma), o robar o pasar. */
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
function partidaHasta(config: ConfigMatador, parar: (e: EstadoMatador) => boolean) {
  for (let s = 0; s < 3000; s++) {
    const semilla = `e2e-mat-${s}`;
    const r = matador.crear(config, semilla);
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    const g = new Generador(crearAzar(semilla));
    const jugadas: Jugada<AccionMatador>[] = [];
    for (let paso = 0; paso < 200 && e.resultadosManos.length === 0; paso++) {
      if (e.turno === 0 && parar(e)) return { config, semilla, jugadas, estado: e };
      const acciones = matador.accionesLegales(e, e.turno);
      const accion = acciones[g.enteroHasta(acciones.length)]!;
      jugadas.push({ asiento: e.turno, accion });
      e = matador.transicion(e, e.turno, accion);
    }
  }
  throw new Error('No se llegó al estado buscado');
}

async function retomar(page: Page, guardada: ReturnType<typeof partidaHasta>) {
  await page.goto('./?rapido');
  await page.evaluate((g) => localStorage.setItem('juegos-de-mesa/partida', JSON.stringify(g)), {
    version: 1,
    motor: VERSION_MOTOR,
    juego: 'matador',
    config: guardada.config,
    semilla: guardada.semilla,
    jugadas: guardada.jugadas,
    tiempoMs: 0,
    nivel: 'normal',
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('linea-domino')).toBeVisible();
}

const puestasDe = (e: EstadoMatador, ficha: string) =>
  matador
    .accionesLegales(e, 0)
    .filter((a): a is Extract<AccionMatador, { tipo: 'poner' }> => a.tipo === 'poner')
    .filter((a) => a.ficha === ficha);

test('el Matador está en la familia «Tablero» con su miniatura', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-tablero').click();
  const juego = page.getByTestId('juego-matador');
  await expect(juego.getByTestId('miniatura-matador')).toBeVisible();
  await juego.click();
  await expect(page.getByTestId('fila-matador-fichas')).toContainText('se suma 7');
});

test('poner una ficha que suma 7 con el extremo', async ({ page }) => {
  const guardada = partidaHasta(
    CONFIG_MATADOR_POR_DEFECTO,
    (e) =>
      e.linea.length > 0 &&
      e.manos[0]!.some((f) => !esMatadora(f, 6) && puestasDe(e, f).length === 1),
  );
  const e = guardada.estado;
  const ficha = e.manos[0]!.find((f) => !esMatadora(f, 6) && puestasDe(e, f).length === 1)!;
  await retomar(page, guardada);
  await expect(page.getByTestId('turno')).toContainText('sume 7');
  await page.getByTestId(`mano-${ficha}`).click();
  await expect(page.getByTestId(`linea-${ficha}`)).toBeVisible();
  await expect(page.getByTestId(`mano-${ficha}`)).toHaveCount(0);
});

test('una matadora se pone atravesada con el número abierto que se elige', async ({ page }) => {
  const elegible = (e: EstadoMatador) =>
    e.linea.length > 0
      ? e.manos[0]!.find((f) => {
          const [a, b] = numerosFicha(f);
          return esMatadora(f, 6) && a !== b && puestasDe(e, f).length > 1;
        })
      : undefined;
  const guardada = partidaHasta(CONFIG_MATADOR_POR_DEFECTO, (e) => elegible(e) !== undefined);
  const ficha = elegible(guardada.estado)!;
  const [, b] = numerosFicha(ficha);
  await retomar(page, guardada);
  await expect(page.getByTestId(`mano-${ficha}`)).toHaveAttribute('aria-label', /matadora/);
  await page.getByTestId(`mano-${ficha}`).click();
  await expect(page.getByTestId('turno')).toContainText('Elige dónde y cómo');
  await expect(page.getByTestId(`puesta-izq-${b}`)).toContainText(`deja el ${b}`);
  await page.screenshot({ path: `test-results/matador-puestas-${page.viewportSize()!.width}.png` });
  await page.getByTestId(`puesta-izq-${b}`).click();
  await expect(page.getByTestId(`linea-${ficha}`)).toBeVisible();
  await expect(page.getByTestId(`linea-${ficha}`)).toHaveClass(/doble/);
});

test('se puede robar aunque se pueda poner', async ({ page }) => {
  const guardada = partidaHasta(CONFIG_MATADOR_POR_DEFECTO, (e) => {
    const acciones = matador.accionesLegales(e, 0);
    return acciones.some((a) => a.tipo === 'robar') && acciones.some((a) => a.tipo === 'poner');
  });
  await retomar(page, guardada);
  const antes = await mano(page).count();
  await expect(page.locator('.ficha-mano.jugable').first()).toBeVisible();
  await page.getByTestId('robar').click();
  await expect(mano(page)).toHaveCount(antes + 1);
  // Sigue siendo su turno.
  await expect(page.getByTestId('turno')).toContainText('Tu turno');
});

test('una mano completa termina con su resumen', async ({ page }) => {
  test.setTimeout(300_000);
  await empezar(page, 'rapido&semilla=matador-mano');
  for (let i = 0; i < 150; i++) {
    const estado = await esperar(page);
    if (estado !== 'turno') break;
    await jugar(page);
  }
  const panel = page.getByTestId('panel-mano');
  await expect(panel).toBeVisible();
  await expect(page.getByTestId('motivo-mano')).toContainText(/Dominó de|Cierre/);
  await page.screenshot({ path: `test-results/matador-resumen-${page.viewportSize()!.width}.png` });
  await page.getByTestId('siguiente-mano').click();
  await expect(panel).toBeHidden();
  await expect(mano(page)).toHaveCount(7);
});

test('al recargar una partida de Matador se continúa en el mismo punto', async ({ page }) => {
  const guardada = partidaHasta(CONFIG_MATADOR_POR_DEFECTO, (e) => e.linea.length >= 2);
  await retomar(page, guardada);
  const fichas = guardada.estado.linea.map((l) => l.ficha);
  for (const f of fichas) await expect(page.getByTestId(`linea-${f}`)).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  for (const f of fichas) await expect(page.getByTestId(`linea-${f}`)).toBeVisible();
});

test('Matador de doble 9 a 6: 7 fichas, cinco rivales y pozo', async ({ page }) => {
  await empezar(page, 'rapido&semilla=matador-9-6', async (p) => {
    await elegir(p.getByTestId('matador-fichas-9'));
    await elegir(p.getByTestId('matador-6'));
  });
  await expect(mano(page)).toHaveCount(7);
  await expect(page.locator('[data-testid^="fichas-"]')).toHaveCount(5);
  await expect(page.getByTestId('marcador-matador')).toContainText('A 200');
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await page.screenshot({ path: `test-results/matador-9-${page.viewportSize()!.width}.png` });
});

test('con doble 6 no se ofrecen 5 o 6 jugadores y los puntos vuelven a 100', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'matador');
  await expect(page.getByTestId('matador-6')).toHaveCount(0);
  await elegir(page.getByTestId('matador-fichas-9'));
  await expect(page.getByTestId('matador-puntos-200')).toBeChecked();
  await elegir(page.getByTestId('matador-6'));
  await elegir(page.getByTestId('matador-fichas-6'));
  await expect(page.getByTestId('matador-6')).toHaveCount(0);
  await expect(page.getByTestId('matador-2')).toBeChecked();
  await expect(page.getByTestId('matador-puntos-100')).toBeChecked();
});

test('la mesa del Matador cabe en 360 × 640', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=matador-pequena');
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await expect(mano(page).first()).toBeInViewport();
  await expect(mano(page).last()).toBeInViewport();
  await page.screenshot({ path: 'test-results/matador-360.png' });
});

test('la guía explica la suma, las matadoras y el cierre con sus ejemplos', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'matador');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Las matadoras');
  await expect(guia.getByTestId('ejemplo-suma')).toContainText('2-4, 6-1, 0-0');
  await expect(guia.getByTestId('ejemplo-cierre')).toContainText('= 20');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Matador en red: los dos ven su mano y la línea', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'matador');
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) {
    await expect(p.getByTestId('linea-domino')).toBeVisible();
    await expect(p.getByTestId('marcador-matador')).toBeVisible();
    await expect(mano(p)).toHaveCount(7);
  }
  // Quien sale pone su ficha y los dos la ven en la línea.
  for (const p of [ana, luis]) {
    const ficha = p.locator('.ficha-mano.jugable').first();
    if ((await ficha.count()) > 0) {
      await ficha.click();
      break;
    }
  }
  for (const p of [ana, luis])
    await expect(p.locator('.en-linea')).toHaveCount(1, { timeout: 30_000 });
});
