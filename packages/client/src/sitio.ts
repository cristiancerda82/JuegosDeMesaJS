/**
 * Dirección pública de la web (change web-seo, design, decisión 3): la que se comparte desde la
 * app (que vive en https://localhost) y la de las páginas de reglas para los buscadores. Es la
 * única que hay que cambiar al pasar a un dominio propio.
 */
export const URL_PUBLICA: string =
  (import.meta.env.VITE_URL_PUBLICA as string | undefined) ??
  'https://cristiancerda82.github.io/JuegosDeMesaJS/';
