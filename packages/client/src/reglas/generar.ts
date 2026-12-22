import { cargarIdioma, type Idioma } from '../textos';
import type { Anuncios } from './plantilla';

/**
 * La entrada del generador de páginas de reglas (change web-seo, design, decisión 1). El plugin
 * la carga en un servidor de Vite por idioma: primero se carga el idioma y después los módulos de
 * la guía, que calculan sus ejemplos con los textos activos al cargarse.
 */

export interface PaginaGenerada {
  /** Desde la raíz de la web, sin barra inicial: `reglas/tute/index.html`. */
  readonly archivo: string;
  readonly ruta: string;
  readonly html: string;
}

export interface Generador {
  readonly idioma: Idioma;
  /** El nombre del idioma en su propio idioma, para el cambio de idioma. */
  readonly nombreIdioma: string;
  /** La ruta de cada juego y la del índice en este idioma. */
  readonly rutas: Readonly<Record<string, string>>;
  readonly indice: string;
  readonly urlPublica: string;
  /** Pinta las páginas de este idioma, con las rutas de todos para los `hreflang`. */
  pintar(
    todos: readonly Pick<Generador, 'idioma' | 'nombreIdioma' | 'rutas' | 'indice'>[],
    anuncios?: Anuncios,
  ): PaginaGenerada[];
}

export async function generar(idioma: Idioma, juegos?: readonly string[]): Promise<Generador> {
  await cargarIdioma(idioma);
  const { crearGenerador } = await import('./paginas');
  return crearGenerador(idioma, juegos);
}
