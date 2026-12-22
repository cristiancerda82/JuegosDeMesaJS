# Tasks

## 1. Base: dirección pública, rutas y textos

- [x] 1.1 `src/sitio.ts` con `URL_PUBLICA`, y `sesion/invitacion.ts` importándola de ahí. Pasan los tests de `invitacion`.
- [x] 1.2 `reglas/rutas.ts`:
  - `slugJuego`, `rutaJuego` y `rutaIndice`.
  - Tests:
    - «Póquer de dados» → `poquer-de-dados`;
    - las Damas → `reglas/damas/` y `en/rules/draughts/`;
    - rutas únicas y solo `[a-z0-9-]` en cada idioma;
    - la lista guardada de rutas actuales.
- [x] 1.3 Textos `T.reglas` en español, inglés y portugués:
  - el título y la descripción del índice;
  - «Jugar ahora», «Descárgala en Google Play», «Ver las reglas en la web», «Todas las reglas» y «Otros juegos de la familia»;
  - el cambio de idioma.
  - Pasa el test de completitud de idiomas.

## 2. Las páginas

- [x] 2.1 `seccionesGuia`, común a `ComoSeJuega.svelte` y a la página. La guía se ve igual: pasan sus tests y el E2E de la guía.
- [x] 2.2 `reglas/plantilla.ts`, función pura con:
  - `lang`, `title`, `description` y `canonical`;
  - `hreflang` y `x-default`;
  - JSON-LD `Article` y `BreadcrumbList`;
  - las migas, el cambio de idioma, «Jugar ahora» con `?juego=&idioma=`, el enlace a Play y el pie con los otros juegos de la familia y el índice;
  - lo de AdSense solo con el ID de editor, y los huecos solo con el bloque.
  - Tests unitarios de cada punto, también con otra `URL_PUBLICA` y sin AdSense (ningún `googlesyndication`).
- [x] 2.3 `reglas/PaginaReglas.svelte` e `IndiceReglas.svelte`:
  - con `Ejemplo.svelte` y la historia en `<details open>`;
  - el índice por familias, en el orden de `FAMILIAS`, con nombre, descripción y enlace;
  - `reglas/estilos.css` con las variables de `estilos.css`.
- [x] 2.4 `reglas/generar.ts`: `generar(idioma)` carga el idioma, importa los ejemplos y devuelve las rutas y las páginas. Test: pinta en los tres idiomas un juego de cada tipo de ejemplo (cartas, jugadas, baza, antes y después, tabla y tablero), sin errores y con el texto de la guía de ese idioma.

## 3. El build

- [x] 3.1 `reglas/plugin.ts`, `paginasReglas()` en `vite.config.ts`:
  - un servidor SSR por idioma;
  - escribe las páginas, `reglas/estilos.css`, `sitemap.xml` con `xhtml:link` alternos, `robots.txt` y, con `VITE_ADSENSE_CLIENTE`, `ads.txt`;
  - no hace nada con `SIN_REGLAS=1`.
  - Se comprueba con `vite build`: una página por juego e idioma en `dist`, y el tiempo del build, apuntado aquí. Si pasa de unos 60 s, generar los idiomas en paralelo.
  - Medido: 357 páginas (118 juegos y un índice en cada idioma) en 15 s, con los tres idiomas ya en paralelo.
- [x] 3.2 `pwa/service-worker.ts`:
  - solo responde con `index.html` a la navegación de la raíz de la app;
  - filtra las rutas de reglas, el sitemap, `robots.txt` y `ads.txt` de `ARCHIVOS`.
  - Test unitario del código generado y del filtro.
- [x] 3.3 `packages/movil/scripts/construir.mjs` con `SIN_REGLAS=1`, y `pages.yml` con `VITE_ADSENSE_CLIENTE` y `VITE_ADSENSE_BLOQUE` desde variables del repositorio. Se comprueba que el build de la app no tiene `reglas/` ni `sitemap.xml`.

## 4. La app

- [x] 4.1 `App.svelte`: `?juego=<id>` abre las opciones de ese juego si no hay invitación, y quita el parámetro con `history.replaceState`; con un `id` desconocido, el menú. Tests del lector del parámetro.
- [x] 4.2 `ComoSeJuega.svelte`: el enlace «Ver las reglas en la web» a la página del juego en el idioma activo, con `URL_PUBLICA`, salvo en la ayuda de red.

## 5. Documentación

- [x] 5.1 `docs/web-seo.md`:
  - dar de alta la web en Search Console y enviar el sitemap;
  - pedir AdSense y configurar su mensaje de privacidad;
  - crear las variables del repositorio;
  - qué cambiar al hacer `dominio-propio`.

## 6. Verificación

- [x] 6.1 E2E `reglas.spec.ts` sobre el build:
  - la página del Tute con JavaScript desactivado, con sus secciones, sus ejemplos y la historia;
  - las Damas en inglés en `en/rules/draughts/`;
  - el índice en portugués;
  - los metadatos (`canonical`, `hreflang` y JSON-LD válido);
  - «Jugar ahora» abre las opciones en el idioma de la página;
  - el enlace desde la guía;
  - sin desplazamiento horizontal a 360 px;
  - `sitemap.xml` y `robots.txt`.
- [x] 6.2 E2E en `pwa.spec.ts`: con el service worker instalado, una página de reglas llega del servidor y no es el menú.
- [x] 6.3 Ejecutar:
  - todos los tests (motor, servidor y cliente);
  - los E2E de reglas, PWA, menú, guía e invitaciones;
  - la comprobación de tipos, svelte-check, el lint y el formato;
  - `openspec validate --strict`.
