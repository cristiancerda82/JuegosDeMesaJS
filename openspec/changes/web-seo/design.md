# Design

## Context

- **La web.** Es una SPA de Svelte 5 compilada con Vite (`base: './'`) y publicada por `pages.yml` en GitHub Pages. La app Android usa el mismo build: `packages/movil/scripts/construir.mjs` llama a `pnpm --filter @juegos/client build` y copia `dist`.
- **Los textos.** Están en `textos.ts`: `T` es un enlace vivo que `cargarIdioma` cambia antes de montar la app. Los módulos de ejemplos de la guía (`ayuda/ejemplos/*.ts`) calculan sus datos al cargarse con el `T` de ese momento, por ejemplo `const E = T.ayuda.ejemplos`. Así, un mismo grafo de módulos solo sirve para un idioma.
- **La guía.** `ComoSeJuega.svelte` pinta las secciones de `T.ayuda[juego]`, y `Ejemplo.svelte` reparte cada ejemplo a su componente (cartas, jugadas, baza, antes y después, tabla, tablero). Las cartas son SVG generados por código; sin tema elegido, se dibujan con Minimal.
- **El service worker.** Lo genera `pwa/service-worker.ts`. Precarga el bundle y `public/`, y responde a cualquier navegación con `index.html`. Por eso, quien ya tiene el service worker no vería una página de reglas.
- **La dirección pública.** Es `URL_PUBLICA`, en `sesion/invitacion.ts`. Vale `VITE_URL_PUBLICA` o la dirección de GitHub Pages.
- **Los nombres y las familias.** Los nombres de los juegos salen de `T.menu[id]` y las descripciones de `T.menu[id + 'Desc']`. Las familias y su orden, de `FAMILIAS` y `CATALOGO` en `menu/catalogo.ts`.

## Goals / Non-Goals

**Goals:**

- Generar las páginas en el mismo `vite build`, sin un paso aparte que se pueda olvidar.
- Reutilizar los componentes de la guía y sus ejemplos, sin una segunda copia del contenido.
- Que cambiar la dirección pública sea cambiar una constante.

**Non-Goals:**

- Los trucos de magia, que no son juegos del catálogo, y la ayuda de jugar en red.
- Renderizar en el servidor la aplicación del juego. La SPA sigue igual.
- El dominio propio y la configuración de Search Console o AdSense: son pasos del usuario, explicados en la documentación.
- Páginas de variantes sueltas. Las variantes ya están en la guía de su juego.

## Decisions

### 1. Un plugin de Vite que genera las páginas al acabar el build

`reglas/plugin.ts` exporta `paginasReglas()`, un plugin con `apply: 'build'` que actúa en `closeBundle`, cuando `dist` ya está escrito. Para cada idioma:

1. crea un servidor de Vite en modo SSR (`createServer` con `appType: 'custom'` y `server.middlewareMode`), con la misma configuración del cliente, el plugin de Svelte en modo servidor y `css: 'injected'`;
2. carga con `ssrLoadModule` el módulo `src/reglas/generar.ts`, que exporta `generar(idioma)`;
3. `generar` hace `await cargarIdioma(idioma)` y después importa de forma dinámica el módulo que reúne los ejemplos y la plantilla. Así, los ejemplos se evalúan con el `T` de ese idioma;
4. el servidor se cierra.

Cada idioma tiene su servidor y por tanto su grafo de módulos: no se mezclan idiomas.

`generar` devuelve la lista de páginas `{ ruta, html }`, y el plugin las escribe en `dist`. Con las listas de los tres idiomas, el plugin escribe también `sitemap.xml`, `robots.txt` y, si hay ID de editor, `ads.txt`.

**Alternativas descartadas:**

- *`vite build --ssr` tres veces:* más lento y con más configuración.
- *Hacer perezosos todos los módulos de ejemplos (funciones en lugar de constantes):* toca más de 15 ficheros y sus tests, sin ganar nada para la app.
- *Un script aparte después del build:* se puede olvidar, y el E2E no lo ejecutaría (su `webServer` hace `vite build`).

### 2. La página se pinta con `svelte/server`

`reglas/PaginaReglas.svelte` y `reglas/IndiceReglas.svelte` se pintan con `render()` de `svelte/server`. La página de un juego reutiliza `Ejemplo.svelte` y la misma lógica de secciones de `ComoSeJuega.svelte`. Esa lógica se saca a una función común, `seccionesGuia`, para que la guía y la página no se desvíen.

«Un poco de historia» se pinta como `<details>` abierto, para que su texto esté a la vista. Los estilos de los componentes llegan en el `head` del render (con `css: 'injected'`). Las variables de color y la tipografía de `estilos.css` van en una hoja común, `reglas/estilos.css`, que el plugin copia una vez a `dist/reglas/estilos.css`.

La plantilla HTML (`reglas/plantilla.ts`) es una función pura de los datos de la página, y es lo que prueban los tests unitarios. Pone:

- `lang` en el documento, `title`, `description` y `canonical`;
- los `hreflang` a los tres idiomas y `x-default` a la de inglés;
- el JSON-LD;
- la cabecera, con el nombre de la app, las migas, el cambio de idioma (enlaces a la misma página en los otros dos) y los botones;
- el pie, con los otros juegos de la familia y el enlace al índice.

Las páginas no llevan ningún script propio.

### 3. Direcciones: relativas dentro de la web, absolutas para los buscadores

`reglas/rutas.ts`:

- `slugJuego(nombre)`: normaliza a NFD, quita las marcas diacríticas, pasa a minúsculas y convierte lo que no es letra o número en guiones, sin guiones al principio ni al final.
- `rutaJuego(idioma, id)`: `reglas/<slug>/`, `en/rules/<slug>/` o `pt/regras/<slug>/`, con el nombre de `T.menu[id]` de ese idioma.
- `rutaIndice(idioma)`.

Los enlaces entre páginas son relativos (`../../reglas/tute/`), así que el build funciona en `vite preview` y en cualquier carpeta. `canonical`, `hreflang`, JSON-LD, el sitemap y `robots.txt` usan direcciones absolutas: `new URL(ruta, URL_PUBLICA)`.

`URL_PUBLICA` pasa a `src/sitio.ts`, y `invitacion.ts` la importa de ahí. Sigue siendo una sola constante.

Como el generador necesita los nombres de los tres idiomas a la vez para los `hreflang`, cada idioma devuelve también su tabla `id → ruta`. El plugin las junta antes de escribir: primero pide las rutas de los tres y después las páginas, y a cada página le pasa las tablas de los demás.

Un test comprueba que las rutas son únicas en cada idioma y que solo llevan `[a-z0-9-]`. Otro test guarda las rutas actuales en una lista: así, cambiar el nombre de un juego, que cambia su dirección, es una decisión visible.

### 4. «Jugar ahora» con `?juego=` e `?idioma=`

La página enlaza a la raíz de la web con `?juego=<id>&idioma=<idioma>`, por ruta relativa (`../../?juego=tute&idioma=es`). En `App.svelte`, al arrancar:

- si no hay invitación y el `id` es de `CATALOGO`, se abre `{ tipo: 'opciones', juego }`;
- después, se quita `juego` de la dirección con `history.replaceState`.

`idioma` ya lo lee `elegirIdioma`. El parámetro `idioma` de la dirección no se guarda; lo que sí se guarda sigue igual. La partida guardada no se toca: sigue en el menú para retomarla.

El enlace a Play usa `ENLACE_PLAY`, de `plataforma.ts`.

### 5. El enlace desde la guía de la app

`ComoSeJuega.svelte` añade al final, salvo en la guía de `red`, un enlace `<a target="_blank" rel="noopener">`. Su dirección es `new URL(rutaJuego(idiomaActivo, juego), URL_PUBLICA)`.

En la app Android, `target="_blank"` ya abre el navegador del sistema. Si hiciera falta, se usaría la misma vía que el enlace a la política de privacidad. `rutaJuego` solo necesita el nombre del juego en el idioma activo, y ese está en `T`.

### 6. El service worker solo responde a la navegación de la app

En el `fetch`, solo se responde con `index.html` a las navegaciones a la raíz de la app: la ruta del ámbito del service worker o `index.html`, con cualquier búsqueda. Las demás navegaciones no llaman a `respondWith` y van a la red. Esto arregla también `privacidad.html`, que hoy recibe la app.

La lista `ARCHIVOS` ya deja fuera las páginas, porque se escriben en `closeBundle`, después de `generateBundle`. Aun así, se añade un filtro explícito por si algún día se movieran a `public/`: `reglas/`, `en/`, `pt/`, `sitemap.xml`, `robots.txt` y `ads.txt`.

### 7. AdSense por variables de entorno

El plugin lee con `loadEnv` dos variables:

- `VITE_ADSENSE_CLIENTE` (`ca-pub-…`). Con ella:
  - cada página de reglas lleva en el `head` el script `adsbygoogle.js?client=…`, con `crossorigin`;
  - se escribe `ads.txt` con `google.com, pub-…, DIRECT, f08c47fec0942fa0`.
- `VITE_ADSENSE_BLOQUE`. Con ella, la plantilla pone un `<ins class="adsbygoogle">` adaptable después de la segunda sección y otro al final, cada uno con su `push`. Es el único script en línea de las páginas, y solo existe con anuncios.

Sin la primera variable, la plantilla no emite nada de AdSense. El consentimiento en el EEE y el Reino Unido lo pone el mensaje de privacidad que se configura en AdSense («Privacidad y mensajes»), que carga el mismo script: no hace falta un CMP propio.

`pages.yml` pasa las dos desde variables del repositorio, que hoy no existen.

### 8. La app Android no lleva las páginas

`construir.mjs` compila con `SIN_REGLAS=1`, y el plugin no hace nada con esa variable. Así, la app no pesa más y no publica un sitemap.

### 9. Textos nuevos

Los textos nuevos van en `T.reglas`, en es, en y pt:

- el título y la descripción del índice;
- «Jugar ahora», «Descárgala en Google Play» y «Ver las reglas en la web»;
- «Todas las reglas», «Otros juegos de la familia» y el nombre de los idiomas en el cambio de idioma.

El título de cada página es `T.ayuda.titulo[juego]` seguido de ` · ` y `T.app.titulo`. Su descripción es `T.menu[id + 'Desc']`, que ya existe en los tres idiomas.

## Risks / Trade-offs

- **[El build tarda más: tres servidores SSR y unas 300 páginas.]** → Se mide en la implementación. Si pasa de unos 60 s, los tres idiomas se generan en paralelo.
- **[Algún componente de ejemplo usa APIs del navegador al pintarse.]** → En SSR no corren los `$effect`, y `onMount` no se ejecuta. Si un componente lee `window` o `localStorage` al cargarse, se protege con `typeof`. El test del generador pinta un juego de cada tipo de ejemplo.
- **[Cambiar el nombre de un juego cambia su dirección y pierde posiciones.]** → La lista de rutas guardada en el test lo hace visible. Si hace falta, se añadiría una redirección (fuera de este change).
- **[La dirección `github.io` no es la definitiva.]** → `canonical` y el sitemap salen de `URL_PUBLICA`. Al hacer `dominio-propio`, GitHub redirige con 301 y se vuelve a enviar el sitemap.
- **[Contenido duplicado entre la página y la guía de la app.]** → La app no es indexable: es una SPA sin contenido en su HTML. No compiten.

## Migration Plan

1. Publicar en `main`; `pages.yml` despliega la web con las páginas.
2. El usuario da de alta la web en Search Console (propiedad de prefijo de URL) y envía `sitemap.xml`.
3. Cuando AdSense apruebe la cuenta (seguramente con `dominio-propio`), crear las variables `ADSENSE_CLIENTE` y `ADSENSE_BLOQUE` del repositorio y volver a publicar.

**Marcha atrás:** quitar el plugin de `vite.config.ts`. El service worker nuevo sigue siendo válido para la app sola.
