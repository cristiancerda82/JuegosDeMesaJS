import type { Idioma } from '../textos';

/**
 * Las direcciones de las páginas de reglas (spec paginas-reglas, «Direcciones traducidas»; change
 * web-seo, design, decisión 3): relativas a la raíz de la web, con el nombre del juego en cada
 * idioma.
 */

/** La carpeta de las reglas de cada idioma, que es también la de su índice. */
export const CARPETA_REGLAS: Readonly<Record<Idioma, string>> = {
  es: 'reglas/',
  en: 'en/rules/',
  pt: 'pt/regras/',
};

/** El nombre de un juego en una dirección: minúsculas, sin acentos y con guiones. */
export function slugJuego(nombre: string): string {
  return nombre
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const rutaIndice = (idioma: Idioma): string => CARPETA_REGLAS[idioma];

export const rutaJuego = (idioma: Idioma, nombre: string): string =>
  `${CARPETA_REGLAS[idioma]}${slugJuego(nombre)}/`;

/** Todas las carpetas que no son de la aplicación: las del service worker y el sitemap. */
export const RUTAS_FUERA_DE_LA_APP: readonly string[] = [
  ...new Set(Object.values(CARPETA_REGLAS).map((c) => c.split('/')[0] + '/')),
  'sitemap.xml',
  'robots.txt',
  'ads.txt',
];
