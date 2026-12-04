import { expect, test, type Browser, type Page } from '@playwright/test';
import { elegirJuegoDeSala } from './menu';

// Change jugadores-conectados: la lista de «Jugar en red», invitar desde la app y pedir partida
// desde la web. En las pruebas, quien entra con ?rapido puede crear salas y cuenta como de la app.

async function jugador(browser: Browser, nombre: string, app: boolean): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto(app ? './?rapido' : './');
  await page.getByTestId('jugar-en-red').click();
  await page.getByTestId('nombre').fill(nombre);
  return page;
}

test.describe.configure({ mode: 'serial' });

/** Nombres únicos: las pruebas de cada proyecto comparten el servidor. */
let n = 0;
const nombres = () => {
  const s = `${process.pid % 1000}${++n}${Math.floor(Math.random() * 90 + 10)}`;
  return { A: `Ana${s}`, L: `Luis${s}` };
};

test('los dos se ven en la lista, con su plataforma', async ({ browser }) => {
  const { A, L } = nombres();
  const ana = await jugador(browser, A, true);
  const luis = await jugador(browser, L, false);
  await expect(ana.getByTestId(`conectado-${L}`)).toContainText('Web');
  await expect(luis.getByTestId(`conectado-${A}`)).toContainText('App');
  // Desde la web solo se pide partida; desde la app se invita.
  await expect(luis.getByTestId(`pedir-${A}`)).toBeVisible();
  await expect(ana.getByTestId(`invitar-${L}`)).toBeVisible();
  // Quien desactiva «Aparecer en la lista» desaparece para los demás.
  await luis.getByTestId('aparecer').uncheck();
  await expect(ana.getByTestId(`conectado-${L}`)).toHaveCount(0);
  await luis.getByTestId('aparecer').check();
  await expect(ana.getByTestId(`conectado-${L}`)).toBeVisible();
  await ana.close();
  await luis.close();
});

test('Ana invita desde la app a una Escoba y Luis acepta', async ({ browser }) => {
  const { A, L } = nombres();
  const ana = await jugador(browser, A, true);
  const luis = await jugador(browser, L, false);
  await ana.getByTestId(`invitar-${L}`).click();
  await expect(ana.getByRole('heading', { name: `¿A qué quieres jugar con ${L}?` })).toBeVisible();
  await elegirJuegoDeSala(ana, 'escoba');
  await ana.getByTestId('empezar').click();
  await expect(ana.getByTestId('codigo-sala')).toBeVisible();

  const aviso = luis.getByTestId('aviso-vestibulo');
  await expect(aviso).toContainText(`${A} te invita a jugar a Escoba`);
  await luis.getByTestId('aceptar-aviso').click();
  await expect(luis.getByTestId('sala-espera')).toBeVisible();
  await expect(ana.getByTestId('sala-espera')).toContainText(L);
  await expect(ana.getByTestId('respuesta-invitacion')).toContainText(`${L} ha aceptado`);
  await ana.close();
  await luis.close();
});

test('si Luis rechaza, Ana lo ve en la sala de espera', async ({ browser }) => {
  const { A, L } = nombres();
  const ana = await jugador(browser, A, true);
  const luis = await jugador(browser, L, false);
  await ana.getByTestId(`invitar-${L}`).click();
  await elegirJuegoDeSala(ana, 'escoba');
  await ana.getByTestId('empezar').click();
  await luis.getByTestId('rechazar-aviso').click();
  await expect(luis.getByTestId('aviso-vestibulo')).toHaveCount(0);
  await expect(ana.getByTestId('respuesta-invitacion')).toContainText(`${L} no ha aceptado`);
  await ana.close();
  await luis.close();
});

test('Luis pide desde la web una Brisca a Ana y entran los dos en la sala', async ({ browser }) => {
  const { A, L } = nombres();
  const ana = await jugador(browser, A, true);
  const luis = await jugador(browser, L, false);
  await luis.getByTestId(`pedir-${A}`).click();
  await elegirJuegoDeSala(luis, 'brisca');
  await expect(luis.getByTestId('esperando')).toContainText(
    `Esperando a que ${A} acepte la Brisca`,
  );
  await expect(ana.getByTestId('aviso-vestibulo')).toContainText(`${L} quiere jugar a Brisca`);
  await ana.getByTestId('aceptar-aviso').click();
  await expect(ana.getByTestId('sala-espera')).toContainText('Brisca');
  await expect(luis.getByTestId('sala-espera')).toContainText('Brisca');
  await expect(ana.getByTestId('sala-espera')).toContainText(L);
  await ana.close();
  await luis.close();
});

test('quien silencia deja de ver al otro, y el otro a él', async ({ browser }) => {
  const { A, L } = nombres();
  const ana = await jugador(browser, A, true);
  const luis = await jugador(browser, L, false);
  await expect(ana.getByTestId(`conectado-${L}`)).toBeVisible();
  await ana.getByTestId(`silenciar-${L}`).click();
  await expect(ana.getByTestId(`conectado-${L}`)).toHaveCount(0);
  await expect(luis.getByTestId(`conectado-${A}`)).toHaveCount(0);
  // Se puede deshacer.
  await ana.getByText('Silenciados (1)').click();
  await ana.getByTestId(`quitar-silencio-${L}`).click();
  await expect(ana.getByTestId(`conectado-${L}`)).toBeVisible();
  await ana.close();
  await luis.close();
});
