import { expect, test, type Browser, type Page } from '@playwright/test';
import {
  CONFIG_DOMINO_POR_DEFECTO,
  crearAzar,
  domino,
  Generador,
  numerosFicha,
  VERSION_MOTOR,
  type AccionDomino,
  type ConfigDomino,
  type EstadoDomino,
  type Jugada,
} from '@juegos/engine';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Dominó (spec juego-domino y mesa-cliente).

const mano = (page: Page) => page.getByTestId('mano-domino').locator('.ficha-mano');

async function empezar(page: Page, query = 'rapido', opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'domino');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('linea-domino')).toBeVisible();
}

/** Una semilla en la que el jugador (asiento 0) sale con el doble seis. */
function semillaQueSale(prefijo: string) {
  for (let i = 0; i < 500; i++) {
    const r = domino.crear(CONFIG_DOMINO_POR_DEFECTO, `${prefijo}-${i}`);
    if (r.ok && r.valor.turno === 0) return `${prefijo}-${i}`;
  }
  throw new Error('Sin semilla');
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

/** Hace una jugada sencilla: la primera ficha que se pueda (junto al extremo izquierdo), o robar o pasar. */
async function jugar(page: Page) {
  const ficha = page.locator('.ficha-mano.jugable').first();
  if (await ficha.isVisible()) {
    await ficha.click({ timeout: 10_000 });
    const izq = page.getByTestId('extremo-izq');
    if (await izq.isVisible()) await izq.click();
    return;
  }
  const accion = page.locator('[data-testid="robar"], [data-testid="pasar"]').first();
  await accion.click();
}

test('el Dominó está en la familia «Tablero» con su miniatura', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-tablero').click();
  const juego = page.getByTestId('juego-domino');
  await expect(juego.getByTestId('miniatura-domino')).toBeVisible();
  await juego.click();
  await expect(page.getByTestId('fila-domino-jugadores')).toContainText('4 jugadores en parejas');
});

test('salir con el doble seis', async ({ page }) => {
  await empezar(page, `rapido&semilla=${semillaQueSale('domino-sale')}`);
  await expect(mano(page)).toHaveCount(7);
  await expect(page.getByTestId('turno')).toContainText('Sales tú');
  await expect(page.locator('.ficha-mano.jugable')).toHaveCount(1);
  await page.getByTestId('mano-6-6').click();
  await expect(page.getByTestId('linea-6-6')).toBeVisible();
  await expect(mano(page)).toHaveCount(6);
  // Los rivales responden y le vuelve a tocar (o pasa) al jugador.
  await expect(page.getByTestId('fichas-1')).toHaveText('6 fichas');
  await page.screenshot({ path: `test-results/domino-mesa-${page.viewportSize()!.width}.png` });
});

test('una ficha que casa por los dos lados deja elegir el extremo', async ({ page }) => {
  test.setTimeout(300_000);
  await empezar(page, 'rapido&semilla=domino-extremo');
  for (let i = 0; i < 200; i++) {
    const estado = await esperar(page);
    if (estado === 'fin') break;
    if (estado === 'mano') {
      await page.getByTestId('siguiente-mano').click();
      continue;
    }
    // Una ficha con dos jugadas lleva dentro la segunda.
    const doble = page.locator('.ficha-mano.jugable:has(.otra)').first();
    if (await doble.isVisible()) {
      const antes = await page.locator('.en-linea').count();
      await doble.click();
      await expect(page.getByTestId('extremo-izq')).toBeVisible();
      await expect(page.getByTestId('turno')).toContainText('Elige en qué extremo');
      await page.screenshot({
        path: `test-results/domino-extremo-${page.viewportSize()!.width}.png`,
      });
      await page.getByTestId('extremo-der').click();
      await expect(page.locator('.en-linea')).toHaveCount(antes + 1);
      await expect(page.getByTestId('extremo-izq')).toBeHidden();
      return;
    }
    await jugar(page);
  }
  throw new Error('No salió ninguna ficha que casara por los dos lados');
});

test('a 2 jugadores, sin ficha que case se roba del pozo', async ({ page }) => {
  test.setTimeout(300_000);
  await empezar(page, 'rapido&semilla=domino-robar', (p) => elegir(p.getByTestId('domino-2')));
  await expect(page.getByTestId('pozo')).toContainText('14');
  for (let i = 0; i < 200; i++) {
    const estado = await esperar(page);
    if (estado !== 'turno') {
      if (estado === 'mano') await page.getByTestId('siguiente-mano').click();
      else break;
      continue;
    }
    const robar = page.getByTestId('robar');
    if (await robar.isVisible()) {
      const antes = await mano(page).count();
      await robar.click();
      await expect(mano(page)).toHaveCount(antes + 1);
      return;
    }
    await jugar(page);
  }
  throw new Error('No hubo que robar');
});

test('una mano completa termina con su resumen', async ({ page }) => {
  test.setTimeout(300_000);
  await empezar(page, 'rapido&semilla=domino-mano');
  for (let i = 0; i < 100; i++) {
    const estado = await esperar(page);
    if (estado !== 'turno') break;
    await jugar(page);
  }
  const panel = page.getByTestId('panel-mano');
  await expect(panel).toBeVisible();
  await expect(page.getByTestId('motivo-mano')).toContainText(/Dominó de|Cierre/);
  await page.screenshot({ path: `test-results/domino-resumen-${page.viewportSize()!.width}.png` });
  await page.getByTestId('siguiente-mano').click();
  await expect(panel).toBeHidden();
  await expect(mano(page)).toHaveCount(7);
});

test('al recargar una partida de Dominó se continúa en el mismo punto', async ({ page }) => {
  await empezar(page, `semilla=${semillaQueSale('domino-retomar')}`);
  await page.getByTestId('mano-6-6').click();
  await expect(page.getByTestId('linea-6-6')).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('linea-6-6')).toBeVisible();
  await expect(page.getByTestId('mano-6-6')).toHaveCount(0);
});

test('la mesa del Dominó cabe en 360 × 640', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, `semilla=${semillaQueSale('domino-pequena')}`);
  await page.getByTestId('mano-6-6').click();
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await expect(mano(page).first()).toBeInViewport();
  await expect(mano(page).last()).toBeInViewport();
  await page.screenshot({ path: 'test-results/domino-360.png' });
});

test('la guía explica el dominó y el cierre con sus ejemplos', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'domino');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Dominó y cierre');
  await expect(guia.getByTestId('ejemplo-puntos')).toContainText('12 puntos');
  await expect(guia.getByTestId('ejemplo-cierre')).toContainText('28');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Dominó en red: los dos ven su mano y la línea', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'domino');
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) {
    await expect(p.getByTestId('linea-domino')).toBeVisible();
    await expect(p.getByTestId('marcador-domino')).toBeVisible();
  }
  // Si sale uno de los dos, pone su doble seis; si sale la IA, ya está en la línea. Los dos la ven.
  for (const p of [ana, luis]) {
    const doble = p.getByTestId('mano-6-6');
    if ((await doble.count()) > 0 && (await doble.isEnabled())) await doble.click();
  }
  for (const p of [ana, luis])
    await expect(p.getByTestId('linea-6-6')).toBeVisible({ timeout: 30_000 });
});

// ── Change opciones-domino: doble 9, modos de robo y capicúa ─────────────────

/**
 * Busca una partida que llegue a un estado en el que le toca al jugador (asiento 0) y `parar` se
 * cumple, jugando al azar con la semilla; devuelve lo necesario para dejarla guardada.
 */
function partidaHasta(config: ConfigDomino, parar: (e: EstadoDomino) => boolean) {
  for (let s = 0; s < 3000; s++) {
    const semilla = `e2e-dom-${s}`;
    const r = domino.crear(config, semilla);
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    const g = new Generador(crearAzar(semilla));
    const jugadas: Jugada<AccionDomino>[] = [];
    for (let paso = 0; paso < 200 && e.resultadosManos.length === 0; paso++) {
      if (e.turno === 0 && parar(e)) return { config, semilla, jugadas };
      const acciones = domino.accionesLegales(e, e.turno);
      const accion = acciones[g.enteroHasta(acciones.length)]!;
      jugadas.push({ asiento: e.turno, accion });
      e = domino.transicion(e, e.turno, accion);
    }
  }
  throw new Error('No se llegó al estado buscado');
}

async function retomar(page: Page, guardada: ReturnType<typeof partidaHasta>, query = 'rapido') {
  await page.goto(`./?${query}`);
  await page.evaluate((g) => localStorage.setItem('juegos-de-mesa/partida', JSON.stringify(g)), {
    version: 1,
    motor: VERSION_MOTOR,
    juego: 'domino',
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

test('dominó cubano de 6: 9 fichas, cinco rivales y una en el pozo', async ({ page }) => {
  await empezar(page, 'rapido&semilla=cubano-6', async (p) => {
    await elegir(p.getByTestId('domino-fichas-9'));
    await elegir(p.getByTestId('domino-6'));
  });
  await expect(mano(page)).toHaveCount(9);
  await expect(page.locator('[data-testid^="fichas-"]')).toHaveCount(5);
  await expect(page.getByTestId('pozo')).toContainText('1');
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await page.screenshot({ path: `test-results/domino-cubano-${page.viewportSize()!.width}.png` });
});

test('el modo de robo solo sale si hay pozo, y con doble 6 se vuelve a 4 en parejas', async ({
  page,
}) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'domino');
  await expect(page.getByTestId('fila-domino-robo')).toHaveCount(0);
  await elegir(page.getByTestId('domino-fichas-9'));
  await expect(page.getByTestId('fila-domino-robo')).toBeVisible();
  await elegir(page.getByTestId('domino-6'));
  await elegir(page.getByTestId('domino-fichas-6'));
  await expect(page.getByTestId('fila-domino-jugadores')).toContainText('4 jugadores en parejas');
  await expect(page.getByTestId('fila-domino-robo')).toHaveCount(0);
});

test('con «robar una», la ficha robada que casa es la única que se puede poner', async ({
  page,
}) => {
  const config: ConfigDomino = { jugadores: 2, parejas: false, puntosPartida: 100, robo: 'una' };
  const guardada = partidaHasta(config, (e) => {
    const acciones = domino.accionesLegales(e, 0);
    const arriba = e.pozo[0];
    if (acciones[0]?.tipo !== 'robar' || arriba === undefined) return false;
    const ext = [e.linea[0]!.izq, e.linea.at(-1)!.der];
    return numerosFicha(arriba).some((n) => ext.includes(n));
  });
  await retomar(page, guardada);
  await page.getByTestId('robar').click();
  await expect(page.getByTestId('turno')).toContainText('La ficha que has robado casa');
  await expect(page.locator('.ficha-mano.jugable')).toHaveCount(1);
  await page.locator('.ficha-mano.jugable').click();
  const izq = page.getByTestId('extremo-izq');
  if (await izq.isVisible()) await izq.click();
  await expect(page.getByTestId('turno')).not.toContainText('La ficha que has robado casa');
});

test('dominar con capicúa: el resumen lo avisa y los puntos valen el doble', async ({ page }) => {
  const config: ConfigDomino = {
    jugadores: 2,
    parejas: false,
    puntosPartida: 200,
    capicua: true,
  };
  const guardada = partidaHasta(config, (e) => {
    const mia = e.manos[0]!;
    if (mia.length !== 1 || e.linea.length === 0) return false;
    const ext = [e.linea[0]!.izq, e.linea.at(-1)!.der];
    const ns = numerosFicha(mia[0]!);
    return ext[0] !== ext[1] && ns.includes(ext[0]!) && ns.includes(ext[1]!);
  });
  await retomar(page, guardada);
  await page.locator('.ficha-mano.jugable').click();
  await page.getByTestId('extremo-izq').click();
  await expect(page.getByTestId('panel-mano')).toBeVisible();
  await expect(page.getByTestId('capicua')).toContainText('Capicúa');
});

// ── Change puntuacion-domino: Siempre cinco, Treses y cincos y Bergen ────────

test('con Bergen cambian los puntos, el robo y desaparece la capicúa', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'domino');
  await expect(page.getByTestId('domino-capicua')).toBeVisible();
  await expect(page.getByTestId('domino-puntos-100')).toBeChecked();
  await elegir(page.getByTestId('domino-puntuacion-bergen'));
  await expect(page.getByTestId('domino-capicua')).toHaveCount(0);
  await expect(page.getByTestId('domino-puntos-15')).toBeChecked();
  await expect(page.getByTestId('domino-puntos-100')).toHaveCount(0);
  await expect(page.getByTestId('domino-puntos-21')).toBeAttached();
  // Con 6 fichas a cada uno queda pozo también a 4, y Bergen roba una.
  await expect(page.getByTestId('domino-robo-una')).toBeChecked();
  await page.screenshot({
    path: `test-results/domino-opciones-bergen-${page.viewportSize()!.width}.png`,
  });
  await elegir(page.getByTestId('domino-puntuacion-clasica'));
  await expect(page.getByTestId('domino-capicua')).toBeVisible();
  await expect(page.getByTestId('domino-puntos-100')).toBeChecked();
  await expect(page.getByTestId('fila-domino-robo')).toHaveCount(0);
});

test('en Siempre cinco una jugada de 10 muestra «+10» y suma al marcador', async ({ page }) => {
  const config: ConfigDomino = {
    jugadores: 2,
    parejas: false,
    puntosPartida: 100,
    puntuacion: 'cinco',
  };
  /** La jugada del jugador que hace 10, la única de su ficha, sin acabar la mano. */
  const diez = (e: EstadoDomino) =>
    domino.accionesLegales(e, 0).find((a) => {
      if (a.tipo !== 'poner' || e.manos[0]!.length < 2) return false;
      const deLaFicha = domino
        .accionesLegales(e, 0)
        .filter((b) => b.tipo === 'poner' && b.ficha === a.ficha);
      const tras = domino.transicion(e, 0, a);
      return deLaFicha.length === 1 && tras.marcador[0]! - e.marcador[0]! === 10;
    });
  const guardada = partidaHasta(config, (e) => e.marcador[0] === 0 && diez(e) !== undefined);
  // Sin «rapido»: la IA tarda en contestar y se ve el globo de la jugada.
  await retomar(page, guardada, '');
  await expect(page.locator('.ficha-mano.jugable').first()).toBeVisible();
  // Se toca la ficha cuya única jugada hace 10.
  const r = domino.crear(guardada.config, guardada.semilla);
  if (!r.ok) throw new Error(r.error);
  const e = guardada.jugadas.reduce((s, j) => domino.transicion(s, j.asiento, j.accion), r.valor);
  const jugada = diez(e)!;
  if (jugada.tipo !== 'poner') throw new Error('Se esperaba poner');
  await page.getByTestId(`mano-${jugada.ficha}`).click();
  await expect(page.getByTestId('puntos-jugada')).toHaveText('+10');
  await expect(page.getByTestId('marcador-domino').locator('span').first()).toHaveText(/\s10$/);
  await page.screenshot({
    path: `test-results/domino-cinco-${page.viewportSize()!.width}.png`,
  });
});

test('en Siempre cinco el resumen separa los puntos de la mano y los del final', async ({
  page,
}) => {
  test.setTimeout(300_000);
  await empezar(page, 'rapido&semilla=domino-cinco-mano', (p) =>
    elegir(p.getByTestId('domino-puntuacion-cinco')),
  );
  for (let i = 0; i < 100; i++) {
    const estado = await esperar(page);
    if (estado !== 'turno') break;
    await jugar(page);
  }
  await expect(page.getByTestId('panel-mano')).toBeVisible();
  await expect(page.getByTestId('tantos-mano')).toContainText('Durante la mano');
  await expect(page.getByTestId('final-mano')).toContainText('Al final');
  await page.screenshot({
    path: `test-results/domino-cinco-resumen-${page.viewportSize()!.width}.png`,
  });
});

test('Treses y cincos en red: los dos juegan a 61', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'domino');
  await elegir(ana.getByTestId('domino-puntuacion-tresCinco'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) {
    await expect(p.getByTestId('marcador-domino')).toContainText('A 61');
    // A 4 en parejas, 5 fichas a cada uno; ninguno de los dos ha puesto todavía.
    await expect(p.getByTestId('mano-domino').locator('.ficha-mano')).toHaveCount(5);
  }
});

test('Dominó cubano en red: los dos tienen 10 fichas y ven la misma línea', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'domino');
  await elegir(ana.getByTestId('domino-fichas-9'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) {
    await expect(p.getByTestId('linea-domino')).toBeVisible();
    await expect(p.getByTestId('pozo')).toContainText('15');
  }
  // Con 4 y doble 9 sale el doble más alto repartido; si le toca a uno de los dos, lo pone.
  for (const p of [ana, luis]) {
    const sale = p.locator('.ficha-mano.jugable');
    if ((await sale.count()) > 0) await sale.first().click();
  }
  await expect(ana.locator('[data-testid^="linea-"].en-linea').first()).toBeVisible({
    timeout: 30_000,
  });
  const primera = await ana.locator('.en-linea').first().getAttribute('data-testid');
  await expect(luis.getByTestId(primera!)).toBeVisible();
});

// ── Change gana-pierde-domino ─────────────────────────────────────────────────

test('con el Gana-pierde se juega con doble 6, de 3 o 4, sin capicúa y a 100', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'domino');
  await elegir(page.getByTestId('domino-fichas-9'));
  await elegir(page.getByTestId('domino-6'));
  await elegir(page.getByTestId('domino-puntuacion-ganaPierde'));
  // Vuelve al doble 6 y a 4 cada uno por su cuenta, sin elegir fichas, parejas ni 2.
  await expect(page.getByTestId('domino-fichas')).toHaveCount(0);
  await expect(page.getByTestId('domino-4p')).toHaveCount(0);
  await expect(page.getByTestId('domino-2')).toHaveCount(0);
  await expect(page.getByTestId('domino-4i')).toBeChecked();
  await expect(page.getByTestId('domino-capicua')).toHaveCount(0);
  await expect(page.getByTestId('domino-puntos-100')).toBeChecked();
  await expect(page.getByTestId('domino-puntos-50')).toBeAttached();
  await page.screenshot({
    path: `test-results/domino-opciones-gana-pierde-${page.viewportSize()!.width}.png`,
  });
});

test('en el Gana-pierde la mano termina con su resumen, y gana quien tiene más puntos', async ({
  page,
}) => {
  test.setTimeout(300_000);
  await empezar(page, 'rapido&semilla=domino-gana-pierde', async (p) => {
    await elegir(p.getByTestId('domino-puntuacion-ganaPierde'));
    await elegir(p.getByTestId('domino-3'));
  });
  await expect(mano(page)).toHaveCount(7);
  // Quien gana la mano sale en la siguiente: si eres tú, tus fichas jugables quedan detrás del
  // resumen, así que se mira antes si ya ha salido.
  const panel = page.getByTestId('panel-mano');
  for (let i = 0; i < 100; i++) {
    const estado = await esperar(page);
    if (estado !== 'turno' || (await panel.isVisible())) break;
    await jugar(page).catch(() => undefined);
  }
  await expect(page.getByTestId('panel-mano')).toBeVisible();
  await expect(page.getByTestId('motivo-mano')).toContainText('Gana-pierde');
  await expect(page.getByTestId('tantos-mano')).toHaveCount(0);
  await page.screenshot({
    path: `test-results/domino-gana-pierde-resumen-${page.viewportSize()!.width}.png`,
  });
});

test('la guía explica el Gana-pierde con su ejemplo', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'domino');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('El Gana-pierde');
  await expect(guia.getByTestId('ejemplo-ganaPierde')).toContainText('0 + 4 = 4');
});
