import { expect, test, type Browser, type Page } from '@playwright/test';
import {
  crearAzar,
  dudo,
  Generador,
  VERSION_MOTOR,
  type AccionDudo,
  type ConfigDudo,
  type EstadoDudo,
  type Jugada,
} from '@juegos/engine';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Dudo (spec juego-dudo y mesa-cliente).

const A_CUATRO: ConfigDudo = { jugadores: 4 };

async function empezar(page: Page, query = 'rapido', opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'dudo');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('marcador-dudo')).toBeVisible();
}

/**
 * Busca una partida que llegue a un estado en el que le toca al jugador (asiento 0) y `parar` se
 * cumple, jugando al azar con la semilla (dudando a menudo, para que haya rondas cortas).
 */
function partidaHasta(config: ConfigDudo, parar: (e: EstadoDudo) => boolean) {
  for (let s = 0; s < 3000; s++) {
    const semilla = `e2e-dudo-${s}`;
    const r = dudo.crear(config, semilla);
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    const g = new Generador(crearAzar(semilla));
    const jugadas: Jugada<AccionDudo>[] = [];
    for (let paso = 0; paso < 400 && dudo.resultado(e) === null; paso++) {
      const turno = e.turno;
      if (turno === 0 && parar(e)) return { config, semilla, jugadas, estado: e };
      const acciones = dudo.accionesLegales(e, turno);
      const otras = acciones.filter((a) => a.tipo !== 'apostar');
      const baja = acciones.slice(0, 6);
      const accion =
        otras.length > 0 && g.enteroHasta(3) === 0
          ? otras[g.enteroHasta(otras.length)]!
          : baja[g.enteroHasta(baja.length)]!;
      jugadas.push({ asiento: turno, accion });
      e = dudo.transicion(e, turno, accion);
    }
  }
  throw new Error('No se llegó al estado buscado');
}

async function retomar(page: Page, guardada: ReturnType<typeof partidaHasta>) {
  await page.goto('./?rapido');
  await page.evaluate((g) => localStorage.setItem('juegos-de-mesa/partida', JSON.stringify(g)), {
    version: 1,
    motor: VERSION_MOTOR,
    juego: 'dudo',
    config: guardada.config,
    semilla: guardada.semilla,
    jugadas: guardada.jugadas,
    tiempoMs: 0,
    nivel: 'normal',
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('marcador-dudo')).toBeVisible();
}

test('el Dudo está en la familia «Dados» con su miniatura', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-dados').click();
  const juego = page.getByTestId('juego-dudo');
  await expect(juego.getByTestId('miniatura-dudo')).toBeVisible();
  await juego.click();
  await expect(page.getByTestId('dudo-jugadores-4')).toBeChecked();
  await expect(page.getByTestId('dudo-calzar')).not.toBeChecked();
});

test('abrir la ronda con el selector, sin ases', async ({ page }) => {
  await empezar(page, 'rapido&semilla=dudo-abrir');
  await expect(page.getByTestId('turno')).toContainText('abre la ronda');
  await expect(page.getByTestId('abre')).toContainText('Abres tú');
  await expect(page.getByTestId('total')).toContainText('20 dados');
  await expect(page.locator('[data-testid="mis-dados"] [data-testid^="dado-"]')).toHaveCount(5);
  // Quien abre no puede empezar con ases, ni dudar.
  await expect(page.getByTestId('cara-1')).toBeDisabled();
  await expect(page.getByTestId('dudar')).toHaveCount(0);
  await page.getByTestId('cara-5').click();
  await expect(page.getByTestId('cantidad')).toHaveText('1');
  await expect(page.getByTestId('menos')).toBeDisabled();
  await page.getByTestId('mas').click();
  await page.getByTestId('mas').click();
  await expect(page.getByTestId('apostar')).toContainText('3 cincos');
  await page.screenshot({ path: `test-results/dudo-abrir-${page.viewportSize()!.width}.png` });
  await page.getByTestId('apostar').click();
  await expect(page.getByTestId('apuesta-0')).toHaveText('3 cincos');
  await expect(page.getByTestId('apuesta-actual')).toContainText(
    /cinco|seis|ases|doses|treses|cuatros/,
  );
});

test('el selector solo deja apuestas legales', async ({ page }) => {
  const guardada = partidaHasta(A_CUATRO, (e) => {
    const ultima = e.apuestas.at(-1);
    return e.palafico === null && ultima !== undefined && ultima.cara === 5 && ultima.cantidad < 8;
  });
  await retomar(page, guardada);
  const q = guardada.estado.apuestas.at(-1)!.cantidad;
  await expect(page.getByTestId('apuesta-actual')).toContainText(`${q} cinco`);
  // El selector empieza en la subida más baja sin ases: la misma cantidad de seises.
  await expect(page.getByTestId('cantidad')).toHaveText(String(q));
  await expect(page.getByTestId('cara-6')).toHaveAttribute('aria-pressed', 'true');
  // A treses hay que subir la cantidad, y no se puede bajar de ahí.
  await page.getByTestId('cara-3').click();
  await expect(page.getByTestId('cantidad')).toHaveText(String(q + 1));
  await expect(page.getByTestId('menos')).toBeDisabled();
  // A ases basta la mitad: se puede bajar hasta ella.
  await page.getByTestId('cara-1').click();
  await expect(page.getByTestId('cantidad')).toHaveText(String(q + 1));
  for (let k = q + 1; k > Math.ceil(q / 2); k--) await page.getByTestId('menos').click();
  await expect(page.getByTestId('cantidad')).toHaveText(String(Math.ceil(q / 2)));
  await expect(page.getByTestId('menos')).toBeDisabled();
  await expect(page.getByTestId('apostar')).toContainText(/ase?s?/);
});

test('dudar descubre los dados y sale el resumen de la ronda', async ({ page }) => {
  const guardada = partidaHasta(
    A_CUATRO,
    (e) => e.apuestas.length > 0 && e.resultadosRondas.length === 0,
  );
  await retomar(page, guardada);
  await page.getByTestId('dudar').click();
  const panel = page.getByTestId('panel-ronda');
  await expect(panel).toBeVisible();
  await expect(page.getByTestId('quien')).toContainText('Dudas de');
  await expect(page.getByTestId('hay')).toContainText(/Había|No había/);
  await expect(page.getByTestId('resultado-ronda')).toContainText(/pierde|Pierdes/);
  await expect(panel.locator('tr')).toHaveCount(4);
  await page.screenshot({ path: `test-results/dudo-resumen-${page.viewportSize()!.width}.png` });
  // Mientras se ve el resumen no se puede jugar la ronda siguiente.
  await expect(page.getByTestId('apostar')).toHaveCount(0);
  await page.getByTestId('siguiente-ronda').click();
  await expect(panel).toBeHidden();
  await expect(page.getByTestId('ronda')).toContainText('Ronda 2');
});

test('con la opción se puede calzar', async ({ page }) => {
  const guardada = partidaHasta({ jugadores: 4, calzar: true }, (e) => e.apuestas.length > 0);
  await retomar(page, guardada);
  await expect(page.getByTestId('turno')).toContainText('calza');
  await page.getByTestId('calzar').click();
  await expect(page.getByTestId('panel-ronda')).toBeVisible();
  await expect(page.getByTestId('quien')).toContainText('Calzas');
  await expect(page.getByTestId('resultado-ronda')).toContainText(/Aciertas|Pierdes/);
});

test('sin la opción no hay botón de calzar', async ({ page }) => {
  const guardada = partidaHasta(A_CUATRO, (e) => e.apuestas.length > 0);
  await retomar(page, guardada);
  await expect(page.getByTestId('dudar')).toBeVisible();
  await expect(page.getByTestId('calzar')).toHaveCount(0);
});

test('la ronda palafico se avisa', async ({ page }) => {
  const guardada = partidaHasta(A_CUATRO, (e) => e.palafico !== null);
  await retomar(page, guardada);
  await expect(page.getByTestId('palafico')).toContainText('palafico');
  await page.screenshot({ path: `test-results/dudo-palafico-${page.viewportSize()!.width}.png` });
  if (guardada.estado.apuestas.length > 0) {
    // Nadie cambia de número: solo se puede elegir el de la apuesta.
    const cara = guardada.estado.apuestas[0]!.cara;
    for (let c = 1; c <= 6; c++) {
      const boton = page.getByTestId(`cara-${c}`);
      if (c === cara) await expect(boton).toBeEnabled();
      else await expect(boton).toBeDisabled();
    }
  }
});

test('al recargar una partida de Dudo se continúa en el mismo punto', async ({ page }) => {
  const guardada = partidaHasta(
    A_CUATRO,
    (e) => e.resultadosRondas.length >= 2 && e.apuestas.length > 0,
  );
  await retomar(page, guardada);
  const cuantos = guardada.estado.dados.map((d) => d.length);
  for (let a = 0; a < 4; a++)
    await expect(page.getByTestId(`cuantos-${a}`)).toContainText(
      cuantos[a] === 0 ? 'Fuera' : String(cuantos[a]),
    );
  await expect(page.getByTestId('ronda')).toContainText(
    `Ronda ${guardada.estado.resultadosRondas.length + 1}`,
  );
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('ronda')).toContainText(
    `Ronda ${guardada.estado.resultadosRondas.length + 1}`,
  );
  await expect(page.locator('[data-testid="mis-dados"] [data-testid^="dado-"]')).toHaveCount(
    cuantos[0]!,
  );
});

test('a 6 jugadores la mesa cabe a lo ancho', async ({ page }) => {
  await empezar(page, 'semilla=dudo-6', async (p) => {
    await elegir(p.getByTestId('dudo-jugadores-6'));
  });
  await expect(page.locator('.lista .fila')).toHaveCount(6);
  await expect(page.getByTestId('total')).toContainText('30 dados');
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await page.screenshot({
    path: `test-results/dudo-6-${page.viewportSize()!.width}.png`,
    fullPage: true,
  });
});

test('la guía explica las subidas, los ases y dudar con sus ejemplos', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'dudo');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('La ronda palafico');
  await expect(guia.getByTestId('ejemplo-subidas')).toContainText('De 5 cuatros a 3 ases');
  await expect(guia.getByTestId('ejemplo-contar')).toContainText('con los ases');
  await expect(guia.getByTestId('ejemplo-dudar')).toContainText('Pierde un dado quien duda');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Dudo en red: cada uno ve solo sus dados y la apuesta del otro', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'dudo');
  await elegir(ana.getByTestId('dudo-jugadores-2'));
  await ana.getByTestId('empezar').click();
  const codigo = (await ana.getByTestId('codigo-sala').textContent())!;
  await luis.getByTestId('codigo').fill(codigo.toLowerCase());
  await luis.getByTestId('unirse').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await empezarRed(ana);
  for (const p of [ana, luis]) {
    await expect(p.locator('.lista .fila')).toHaveCount(2);
    // Sus cinco dados y, del rival, solo el cubilete.
    await expect(p.locator('[data-testid="mis-dados"] [data-testid^="dado-"]')).toHaveCount(5);
    await expect(p.locator('.cubilete .oculto')).toHaveCount(10);
  }
  const abre = (await ana.getByTestId('apostar').count()) > 0 ? ana : luis;
  const otro = abre === ana ? luis : ana;
  await abre.getByTestId('cara-4').click();
  await abre.getByTestId('apostar').click();
  await expect(otro.getByTestId('apuesta-actual')).toContainText('1 cuatro', { timeout: 15_000 });
  await expect(otro.getByTestId('dudar')).toBeVisible();
});
