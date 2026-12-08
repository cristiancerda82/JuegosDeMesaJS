import { expect, test, type Browser, type Page } from '@playwright/test';
import {
  crearAzar,
  iaTamalouBasica,
  tamalou,
  valorTamalou,
  VERSION_MOTOR,
  type AccionTamalou,
  type EstadoTamalou,
  type Jugada,
} from '@juegos/engine';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Tamalou (spec juego-tamalou y mesa-cliente).

async function empezar(page: Page, query = 'rapido', opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'tamalou');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('fila-0')).toBeVisible();
}

const CONFIG = { jugadores: 2, igualar: true, recordar: false } as const;

/**
 * Juega con la IA en todos los asientos hasta que `parar` diga que el estado está listo, y
 * devuelve la semilla y las jugadas para dejarlo guardado.
 */
function partidaHasta(parar: (e: EstadoTamalou) => boolean) {
  for (let s = 0; s < 300; s++) {
    const semilla = `e2e-tamalou-${s}`;
    const r = tamalou.crear(CONFIG, semilla);
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    const jugadas: Jugada<AccionTamalou>[] = [];
    for (let paso = 0; paso < 300 && e.resultadosRondas.length === 0; paso++) {
      if (parar(e)) return { semilla, jugadas, estado: e };
      const asiento = tamalou.vistaDe(e, 0).turno!;
      const accion = iaTamalouBasica.decidir(
        tamalou.vistaDe(e, asiento),
        tamalou.accionesLegales(e, asiento),
        crearAzar('x'),
      ).accion;
      jugadas.push({ asiento, accion });
      e = tamalou.transicion(e, asiento, accion);
    }
  }
  throw new Error('No se llegó al estado buscado');
}

async function retomar(page: Page, guardada: ReturnType<typeof partidaHasta>) {
  await page.goto('./?rapido');
  await page.evaluate((g) => localStorage.setItem('juegos-de-mesa/partida', JSON.stringify(g)), {
    version: 1,
    motor: VERSION_MOTOR,
    juego: 'tamalou',
    config: CONFIG,
    semilla: guardada.semilla,
    jugadas: guardada.jugadas,
    tiempoMs: 0,
    nivel: 'normal',
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('fila-0')).toBeVisible();
}

const puesto = (page: Page, jugador: number, n: number) =>
  page.getByTestId(`puesto-${jugador}-${n}`);

test('el Tamalou está en «Descarte»', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-descarte').click();
  await expect(page.getByTestId('juego-tamalou')).toBeVisible();
});

test('al empezar se ven un momento las 2 cartas del centro', async ({ page }) => {
  await empezar(page, 'rapido&semilla=tam-centro');
  await expect(page.getByTestId('fila-0').locator('.puesto')).toHaveCount(4);
  for (const n of [1, 2]) await expect(puesto(page, 0, n)).not.toHaveAttribute('data-cara', '');
  for (const n of [0, 3]) await expect(puesto(page, 0, n)).toHaveAttribute('data-cara', '');
  await page.screenshot({ path: `test-results/tamalou-mesa-${page.viewportSize()!.width}.png` });
  // Después vuelven a quedar boca abajo.
  for (const n of [1, 2]) {
    await expect(puesto(page, 0, n)).toHaveAttribute('data-cara', '', { timeout: 8_000 });
  }
});

test('robar y cambiar la carta robada', async ({ page }) => {
  await empezar(page, 'rapido&semilla=tam-robar');
  await page.getByTestId('mazo').click();
  const robada = page.getByTestId('robada');
  await expect(robada).toBeVisible();
  await expect(page.getByTestId('descartar')).toBeVisible();
  await puesto(page, 0, 0).click();
  await expect(robada).toHaveCount(0);
  await expect(page.getByTestId('turno')).not.toContainText('cambiarla');
});

test('tomar la carta del pozo la deja boca arriba', async ({ page }) => {
  await empezar(page, 'rapido&semilla=tam-pozo');
  await page.getByTestId('pozo').click();
  await expect(page.getByTestId('turno')).toContainText('pozo');
  await puesto(page, 0, 3).click();
  await expect(puesto(page, 0, 3)).toHaveAttribute('data-estado', 'arriba');
});

test('usar el poder de mirar', async ({ page }) => {
  const guardada = partidaHasta(
    (e) =>
      e.turno === 0 &&
      e.fase === 'turno' &&
      [7, 8].includes(valorTamalou(e.mazo[0]!)) &&
      e.filas[0]!.some((p) => p && !p.arriba && !p.conocen[0]),
  );
  await retomar(page, guardada);
  await page.getByTestId('mazo').click();
  await page.getByTestId('descartar').click();
  await expect(page.getByTestId('sin-poder')).toBeVisible();
  const n = guardada.estado.filas[0]!.findIndex((p) => p && !p.arriba && !p.conocen[0]);
  await puesto(page, 0, n).click();
  await expect(puesto(page, 0, n)).toHaveAttribute(
    'data-cara',
    guardada.estado.filas[0]![n]!.carta,
  );
  await expect(puesto(page, 0, n)).toHaveAttribute('data-cara', '', { timeout: 8_000 });
});

test('igualar: pasar o tirar una carta', async ({ page }) => {
  const guardada = partidaHasta((e) => e.fase === 'igualar' && e.pendientes[0] === 0);
  await retomar(page, guardada);
  await expect(page.getByTestId('pasar')).toBeVisible();
  const n = guardada.estado.filas[0]!.findIndex((p) => p !== null);
  await puesto(page, 0, n).click();
  // Con acierto el puesto queda vacío; con error, boca arriba.
  await expect(puesto(page, 0, n)).toHaveAttribute('data-estado', /vacio|arriba/);
});

test('cantar «¡Tamalou!» y el resumen de la ronda', async ({ page }) => {
  await empezar(page, 'rapido&semilla=tam-cantar', (p) =>
    elegir(p.getByTestId('tamalou-jugadores-2')),
  );
  await page.getByTestId('cantar').click();
  await expect(page.getByTestId('canto')).toBeVisible();
  const panel = page.getByTestId('panel-mano');
  // Tras el último turno del rival, puede tocarle igualar al jugador.
  const pasar = page.getByTestId('pasar');
  await panel.or(pasar).first().waitFor({ timeout: 20_000 });
  if (await pasar.isVisible()) await pasar.click();
  await expect(panel).toBeVisible({ timeout: 20_000 });
  await expect(panel.getByTestId('resumen-0')).toBeVisible();
  await page.getByTestId('siguiente-mano').click();
  await expect(page.getByTestId('ronda')).toContainText('Ronda 2 de 2');
});

test('una partida completa a 2', async ({ page }) => {
  test.setTimeout(600_000);
  await empezar(page, 'rapido&semilla=tam-partida', (p) =>
    elegir(p.getByTestId('tamalou-jugadores-2')),
  );
  const fin = page.getByTestId('fin');
  for (let i = 0; i < 1500 && !(await fin.isVisible()); i++) {
    const siguiente = page.getByTestId('siguiente-mano');
    const pasar = page.getByTestId('pasar');
    const sinPoder = page.getByTestId('sin-poder');
    const descartar = page.getByTestId('descartar');
    const cantar = page.getByTestId('cantar');
    const mazo = page.locator('[data-testid="mazo"].robable');
    await siguiente
      .or(pasar)
      .or(sinPoder)
      .or(descartar)
      .or(mazo)
      .or(fin)
      .first()
      .waitFor({ timeout: 30_000 });
    if (await fin.isVisible()) break;
    if (await siguiente.isVisible()) await siguiente.click();
    else if (await pasar.isVisible()) await pasar.click();
    else if (await sinPoder.isVisible()) await sinPoder.click();
    else if (await descartar.isVisible()) await descartar.click();
    else if (i % 8 === 7 && (await cantar.isVisible())) await cantar.click();
    else if (await mazo.isVisible()) await mazo.click();
  }
  await expect(fin).toBeVisible();
  await expect(fin.getByTestId('tabla-tamalou')).toBeVisible();
});

test('al recargar una partida de Tamalou se continúa en el mismo punto', async ({ page }) => {
  await empezar(page, 'semilla=tam-retomar');
  await page.getByTestId('mazo').click();
  const robada = await page.getByTestId('robada').getAttribute('aria-label');
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('robada')).toHaveAttribute('aria-label', robada!);
});

test('la mesa del Tamalou cabe en 360 × 640', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 360, 'solo en el perfil móvil');
  await empezar(page, 'semilla=tam-pequena', (p) => elegir(p.getByTestId('tamalou-jugadores-6')));
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await expect(page.getByTestId('mazo')).toBeInViewport();
  await expect(page.getByTestId('fila-0')).toBeInViewport();
  await page.screenshot({ path: 'test-results/tamalou-360.png' });
});

test('la guía explica los poderes con su ejemplo', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'tamalou');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('Igualar');
  await expect(guia.getByTestId('ejemplo-poderes')).toContainText('Espiar');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Tamalou en red: el otro ve que se roba', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'tamalou');
  await elegir(ana.getByTestId('tamalou-jugadores-2'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) await expect(p.getByTestId('fila-0')).toBeVisible();
  const anaEmpieza = await ana.locator('[data-testid="mazo"].robable').isVisible();
  const [empieza, otro] = anaEmpieza ? [ana, luis] : [luis, ana];
  await empieza.getByTestId('mazo').click();
  await expect(otro.getByTestId('aviso')).toBeVisible();
});
