import type { Locator, Page } from '@playwright/test';
import { CATALOGO } from '../src/menu/catalogo';
import type { IdJuego } from '../src/sesion/juegos';

/**
 * Abre las opciones de un juego desde el menú, pasando por su familia (design, decisión 8).
 * Si el menú está en otra familia o con una búsqueda, vuelve antes a las familias.
 */
export async function abrirJuego(page: Page, juego: IdJuego): Promise<void> {
  if (await page.getByTestId('panel-ajustes').isVisible()) await page.keyboard.press('Escape');
  const buscar = page.getByTestId('buscar');
  if (await buscar.inputValue()) await buscar.fill('');
  const volver = page.getByTestId('volver-familias');
  if (await volver.isVisible()) await volver.click();
  await page.getByTestId(`familia-${CATALOGO[juego].familia}`).click();
  await page.getByTestId(`juego-${juego}`).click();
}

/** Elige el juego de una sala nueva en la pantalla de red, pasando por su familia. */
export async function elegirJuegoDeSala(page: Page, juego: IdJuego): Promise<void> {
  await page.getByTestId(`familia-${CATALOGO[juego].familia}`).click();
  await page.getByTestId(`red-juego-${juego}`).click();
}

/**
 * Marca un valor de las opciones (change opciones-compactas). Los radios de una opción están
 * plegados en su fila: si no se ve, se abre la fila antes de marcarlo. Las casillas y los
 * interruptores, que se ven, se marcan sin más.
 */
export async function elegir(opcion: Locator): Promise<void> {
  await opcion.waitFor({ state: 'attached' });
  if (!(await opcion.isVisible())) {
    await opcion
      .locator(
        'xpath=ancestor::div[contains(concat(" ", @class, " "), " eleccion ")][1]/button[contains(@class, "fila")]',
      )
      .click();
  }
  await opcion.check();
  // Si ya estaba marcado no hay `change` ni clic: la lista sigue abierta y se cierra a mano.
  const fila = opcion.locator(
    'xpath=ancestor::div[contains(concat(" ", @class, " "), " eleccion ")][1]/button[contains(@class, "fila")]',
  );
  if ((await fila.count()) > 0 && (await fila.getAttribute('aria-expanded')) === 'true') {
    await opcion.page().keyboard.press('Escape');
  }
}

/** Abre la hoja de ajustes del menú (dorso, velocidad, idioma y diseño de las cartas). */
export async function abrirAjustes(page: Page): Promise<void> {
  if (!(await page.getByTestId('panel-ajustes').isVisible()))
    await page.getByTestId('abrir-ajustes').click();
}

/**
 * El anfitrión empieza la partida en red (change salas-abiertas). Si la sala se llenó, ya
 * empezó sola al entrar el último y no hay botón: entonces no hace nada.
 */
export async function empezarRed(page: Page): Promise<void> {
  const boton = page.getByTestId('empezar-red');
  await boton.or(page.getByTestId('volver-menu')).first().waitFor();
  // Si desaparece justo antes del clic (la sala se llenó y empezó sola), no se espera a que vuelva.
  if (await boton.isVisible()) await boton.click({ timeout: 3000 }).catch(() => {});
}
