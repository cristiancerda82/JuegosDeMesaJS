import { expect, test, type Browser, type Page } from '@playwright/test';
import {
  apartablesFarkle,
  crearAzar,
  farkle,
  Generador,
  puntosFarkle,
  VERSION_MOTOR,
  type AccionFarkle,
  type ConfigFarkle,
  type EstadoFarkle,
  type Jugada,
} from '@juegos/engine';
import { abrirJuego, elegir, elegirJuegoDeSala, empezarRed } from './menu';

// Farkle (spec juego-farkle y mesa-cliente).

const A_TRES: ConfigFarkle = { jugadores: 3, meta: 10000 };

async function empezar(page: Page, query = 'rapido', opciones?: (p: Page) => Promise<void>) {
  await page.goto(`./?${query}`);
  await abrirJuego(page, 'farkle');
  await opciones?.(page);
  await page.getByTestId('empezar').click();
  await expect(page.getByTestId('marcador-farkle')).toBeVisible();
}

/**
 * Busca una partida que llegue a un estado en el que le toca al jugador (asiento 0) y `parar` se
 * cumple, jugando al azar con la semilla (plantándose a menudo, para que la partida avance).
 */
function partidaHasta(config: ConfigFarkle, parar: (e: EstadoFarkle) => boolean) {
  for (let s = 0; s < 3000; s++) {
    const semilla = `e2e-farkle-${s}`;
    const r = farkle.crear(config, semilla);
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    const g = new Generador(crearAzar(semilla));
    const jugadas: Jugada<AccionFarkle>[] = [];
    for (let paso = 0; paso < 300 && farkle.resultado(e) === null; paso++) {
      const turno = e.turno;
      if (turno === 0 && parar(e)) return { config, semilla, jugadas, estado: e };
      const acciones = farkle.accionesLegales(e, turno);
      const plantarse = acciones.filter((a) => a.tipo === 'plantarse');
      const accion =
        plantarse.length > 0 && g.enteroHasta(2) === 0
          ? plantarse[g.enteroHasta(plantarse.length)]!
          : acciones[g.enteroHasta(acciones.length)]!;
      jugadas.push({ asiento: turno, accion });
      e = farkle.transicion(e, turno, accion);
    }
  }
  throw new Error('No se llegó al estado buscado');
}

async function retomar(page: Page, guardada: ReturnType<typeof partidaHasta>) {
  await page.goto('./?rapido');
  await page.evaluate((g) => localStorage.setItem('juegos-de-mesa/partida', JSON.stringify(g)), {
    version: 1,
    motor: VERSION_MOTOR,
    juego: 'farkle',
    config: guardada.config,
    semilla: guardada.semilla,
    jugadas: guardada.jugadas,
    tiempoMs: 0,
    nivel: 'normal',
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('marcador-farkle')).toBeVisible();
}

/** Un dado que no puntúa solo: ni 1 ni 5 ni de un trío. */
const suelto = (dados: readonly number[]) =>
  dados.findIndex((d) => d !== 1 && d !== 5 && dados.filter((x) => x === d).length < 3);
/** Lo más que se puede apartar de la tirada. */
const maximo = (dados: readonly number[]) =>
  Math.max(...apartablesFarkle(dados).map((a) => puntosFarkle(a.map((i) => dados[i]!))!));

test('el Farkle está en la familia «Dados» con su miniatura', async ({ page }) => {
  await page.goto('./?rapido');
  await page.getByTestId('familia-dados').click();
  const juego = page.getByTestId('juego-farkle');
  await expect(juego.getByTestId('miniatura-farkle')).toBeVisible();
  await juego.click();
  await expect(page.getByTestId('farkle-jugadores-3')).toBeChecked();
  await expect(page.getByTestId('farkle-meta-10000')).toBeChecked();
  await expect(page.getByTestId('farkle-robar')).not.toBeChecked();
});

test('tirar los seis dados al empezar el turno', async ({ page }) => {
  await empezar(page, 'rapido&semilla=farkle-tirar');
  await expect(page.getByTestId('turno')).toContainText('tira los seis dados');
  await expect(page.getByTestId('meta')).toContainText('10.000');
  await expect(page.getByTestId('sin-entrar-0')).toBeVisible();
  await page.getByTestId('tirar').click();
  await expect(page.locator('[data-testid="tirada"] [data-testid^="dado-"]')).toHaveCount(6);
});

test('apartar lo que puntúa y seguir tirando', async ({ page }) => {
  const guardada = partidaHasta(
    A_TRES,
    (e) => e.dados.length === 6 && e.dados.includes(1) && suelto(e.dados) >= 0,
  );
  await retomar(page, guardada);
  const dados = guardada.estado.dados;
  await expect(page.getByTestId('eleccion')).toContainText('Elige');
  await expect(page.getByTestId('seguir')).toBeDisabled();
  await page.getByTestId(`dado-${dados.indexOf(1)}`).click();
  await expect(page.getByTestId('eleccion')).toContainText('vale 100');
  await expect(page.getByTestId('seguir')).toBeEnabled();
  await expect(page.getByTestId('seguir')).toHaveText('Tirar 5 dados');
  await page.screenshot({ path: `test-results/farkle-elegir-${page.viewportSize()!.width}.png` });
  // Un dado que no puntúa desactiva los botones.
  await page.getByTestId(`dado-${suelto(dados)}`).click();
  await expect(page.getByTestId('eleccion')).toContainText('no puntúa');
  await expect(page.getByTestId('seguir')).toBeDisabled();
  await expect(page.getByTestId('plantarse')).toBeDisabled();
  await page.getByTestId(`dado-${suelto(dados)}`).click();
  // La tirada que sigue es la misma que en el motor, que se repite con la misma semilla.
  const tras = farkle.transicion(guardada.estado, 0, {
    tipo: 'seguir',
    apartar: [dados.indexOf(1)],
  });
  await page.getByTestId('seguir').click();
  if (tras.ultimaAccion!.farkle) {
    await expect(page.getByTestId('aviso').first()).toContainText('¡Farkle! Pierdes');
  } else {
    await expect(page.getByTestId('puntos-turno')).toHaveText('Turno: 100');
    await expect(page.getByTestId('apartados').locator('.grupo')).toHaveCount(1);
    await expect(page.locator('[data-testid="tirada"] [data-testid^="dado-"]')).toHaveCount(5);
  }
});

test('plantarse apunta los puntos del turno', async ({ page }) => {
  const guardada = partidaHasta(
    A_TRES,
    (e) => e.entrado[0]! && e.dados.includes(1) && e.marcador[0]! + e.puntosTurno < 9000,
  );
  await retomar(page, guardada);
  const { marcador, puntosTurno, dados } = guardada.estado;
  await page.getByTestId(`dado-${dados.indexOf(1)}`).click();
  const total = puntosTurno + 100;
  const miles = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  await expect(page.getByTestId('plantarse')).toHaveText(`Plantarse (+${miles(total)})`);
  await page.getByTestId('plantarse').click();
  await expect(page.getByTestId('puntos-0')).toHaveText(miles(marcador[0]! + total));
});

test('sin entrar no se puede plantar con menos de 500', async ({ page }) => {
  const guardada = partidaHasta(
    A_TRES,
    (e) => !e.entrado[0] && e.dados.includes(1) && e.puntosTurno + maximo(e.dados) < 500,
  );
  await retomar(page, guardada);
  await page.getByTestId(`dado-${guardada.estado.dados.indexOf(1)}`).click();
  await expect(page.getByTestId('seguir')).toBeEnabled();
  await expect(page.getByTestId('plantarse')).toBeDisabled();
  await expect(page.getByTestId('falta-entrada')).toContainText('500');
});

test('el farkle de un rival se avisa con sus dados', async ({ page }) => {
  const guardada = partidaHasta(
    A_TRES,
    (e) => e.dados.length === 0 && e.ultimaAccion?.farkle === true && e.ultimaAccion.asiento !== 0,
  );
  await retomar(page, guardada);
  await expect(page.getByTestId('aviso').first()).toContainText('¡Farkle!');
  await expect(page.locator('[data-testid="tirada"] [data-testid^="dado-"]')).toHaveCount(
    guardada.estado.ultimaAccion!.tirada.length,
  );
  await page.screenshot({ path: `test-results/farkle-farkle-${page.viewportSize()!.width}.png` });
  await expect(page.getByTestId('tirar')).toBeVisible();
});

test('con la opción se avisa del bote', async ({ page }) => {
  const guardada = partidaHasta(
    { jugadores: 3, meta: 10000, robar: true },
    (e) => e.dados.length === 0 && e.bote > 0,
  );
  await retomar(page, guardada);
  await expect(page.getByTestId('con-robar')).toBeVisible();
  await expect(page.getByTestId('aviso').filter({ hasText: 'te quedas con esos' })).toBeVisible();
});

test('al recargar una partida de Farkle se continúa en el mismo punto', async ({ page }) => {
  const guardada = partidaHasta(
    A_TRES,
    (e) => e.marcador.filter((m) => m > 0).length >= 2 && e.dados.length > 0,
  );
  await retomar(page, guardada);
  const miles = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  for (let a = 0; a < 3; a++)
    await expect(page.getByTestId(`puntos-${a}`)).toHaveText(miles(guardada.estado.marcador[a]!));
  await page.reload();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByTestId('puntos-1')).toHaveText(miles(guardada.estado.marcador[1]!));
  await expect(page.locator('[data-testid="tirada"] [data-testid^="dado-"]')).toHaveCount(
    guardada.estado.dados.length,
  );
});

test('a 6 jugadores la mesa cabe a lo ancho', async ({ page }) => {
  await empezar(page, 'semilla=farkle-6', async (p) => {
    await elegir(p.getByTestId('farkle-jugadores-6'));
    await elegir(p.getByTestId('farkle-meta-5000'));
  });
  await expect(page.locator('.lista .fila')).toHaveCount(6);
  await expect(page.getByTestId('meta')).toContainText('5.000');
  const anchos = await page.evaluate(() => ({
    pagina: document.documentElement.scrollWidth,
    ventana: window.innerWidth,
  }));
  expect(anchos.pagina).toBeLessThanOrEqual(anchos.ventana);
  await page.screenshot({
    path: `test-results/farkle-6-${page.viewportSize()!.width}.png`,
    fullPage: true,
  });
});

test('la guía explica la puntuación y el farkle con sus ejemplos', async ({ page }) => {
  await page.goto('./?rapido');
  await abrirJuego(page, 'farkle');
  await page.getByTestId('ver-ayuda').click();
  const guia = page.getByTestId('como-se-juega');
  await expect(guia).toContainText('La entrada');
  await expect(guia.getByTestId('ejemplo-puntuacion')).toContainText('1.100');
  await expect(guia.getByTestId('ejemplo-turno')).toContainText('¡Farkle! Pierde los 350');
});

async function jugador(browser: Browser, nombre: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('./?rapido');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test('Farkle en red: los dos ven la tirada de quien juega', async ({ browser }) => {
  const ana = await jugador(browser, 'Ana');
  const luis = await jugador(browser, 'Luis');
  await ana.getByTestId('crear-sala').click();
  await elegirJuegoDeSala(ana, 'farkle');
  await elegir(ana.getByTestId('farkle-jugadores-2'));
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
  await expect(otro.locator('[data-testid="tirada"] [data-testid^="dado-"]')).not.toHaveCount(0, {
    timeout: 15_000,
  });
  await expect(otro.getByTestId('turno')).toContainText('Turno de');
});
