import type { Page } from '@playwright/test';
import type { Idioma } from '../src/textos';

/** Abre la página con un idioma ya elegido, como si se hubiera elegido en el menú. */
export async function conIdioma(page: Page, id: Idioma): Promise<void> {
  await page.addInitScript((idioma) => {
    localStorage.setItem('juegos-de-mesa/idioma', idioma);
  }, id);
}
