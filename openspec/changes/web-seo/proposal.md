# Proposal

## Why

La web es hoy una sola página que se monta con JavaScript, así que Google no encuentra nada que indexar. Sin embargo, la app ya tiene más de 100 guías completas en español, inglés y portugués, con ejemplos comprobados con el motor. Publicadas como páginas de reglas, serían unas 300 páginas que responden a búsquedas como «reglas del Tute», «how to play Plakoto» o «como jogar Burro». Traerían visitas gratis a la web y a la app de Play, y preparan los ingresos de AdSense (paso 3 de la hoja de ruta de monetización).

## What Changes

- **Una página de reglas por juego e idioma**, generada al compilar desde los mismos textos de la app.
  - Lleva la guía completa: las secciones, los ejemplos y «Un poco de historia».
  - Es HTML estático que se lee sin JavaScript.
  - Las direcciones están traducidas: `/reglas/<juego>/` en español, `/en/rules/<game>/` en inglés y `/pt/regras/<jogo>/` en portugués, con el nombre del juego en cada idioma.
- **Un índice de reglas por idioma**, con los juegos agrupados por familia y la descripción del catálogo.
- **Lo que pide un buscador**:
  - título y descripción propios en cada página;
  - `canonical`;
  - `hreflang` entre los tres idiomas y `x-default`;
  - datos estructurados (`Article` y `BreadcrumbList`);
  - `sitemap.xml` y `robots.txt`.
- **Enlaces entre las páginas y el juego**:
  - cada página tiene un botón «Jugar ahora», que abre ese juego en la web, y un enlace a la app de Play;
  - la web acepta `?juego=<id>` para abrir directamente las opciones de un juego;
  - en la app, la guía de cada juego enlaza a su página en la web.
- **Una sola dirección pública.** Las páginas usan la actual, `https://cristiancerda82.github.io/JuegosDeMesaJS/`, a través de la constante `URL_PUBLICA`, que ya usan las invitaciones. Cuando se haga `dominio-propio`, basta con cambiar esa constante; GitHub redirige las direcciones antiguas.
- **AdSense preparado y apagado.** Los huecos de anuncio de las páginas de reglas y `ads.txt` salen solo si se compila con el ID de editor (`VITE_ADSENSE_CLIENTE`). El consentimiento lo gestiona el mensaje de privacidad de Google, que se configura en la consola de AdSense. Sin la variable, ni el script ni los huecos aparecen.
- **El service worker deja pasar las páginas de reglas.** No las guarda en caché y no responde a sus visitas con la app. Así, quien ya tiene la web instalada sigue viendo las reglas al llegar desde Google.
- La app de Android no lleva las páginas de reglas: solo las tiene el build de la web.

## Capabilities

### New Capabilities

- `paginas-reglas`: las páginas de reglas estáticas por juego e idioma y su índice, sus direcciones, los metadatos para buscadores, el sitemap y `robots.txt`, los enlaces para jugar y los anuncios preparados.

### Modified Capabilities

- `app-instalable`: el service worker sigue guardando la aplicación para usarla sin conexión, pero deja fuera las páginas de reglas y no responde a sus visitas con la aplicación.
- `menu-juegos`: abrir las opciones de un juego desde la dirección con `?juego=<id>`.
- `mesa-cliente`: la guía de cada juego enlaza a su página de reglas en la web.

## Impact

- **Cliente:**
  - un generador de páginas en Node, que se ejecuta al final de `vite build`. Pinta con `svelte/server` los mismos componentes de los ejemplos y carga los textos de cada idioma por separado;
  - una plantilla de página con su hoja de estilos;
  - `pwa/service-worker.ts`;
  - la lectura de `?juego=` en el arranque (`App.svelte`);
  - el enlace de `ComoSeJuega.svelte`;
  - los nombres de las direcciones de cada juego;
  - textos nuevos en español, inglés y portugués para la plantilla, el índice y los enlaces.
- **Build:**
  - `pages.yml` puede pasar `VITE_ADSENSE_CLIENTE` desde una variable del repositorio;
  - el build de `packages/movil` desactiva el generador.
- **Tests:**
  - unitarios de las direcciones (únicas y estables), el sitemap, el `hreflang` y los metadatos;
  - una prueba del generador con algunos juegos;
  - E2E sobre el build: una página sin JavaScript, el índice, «Jugar ahora», el enlace desde la guía y el service worker.
- **Fuera del código (lo hace el usuario):**
  - dar de alta la web en Google Search Console y enviar el sitemap;
  - pedir AdSense, que suele exigir un dominio propio.
- **Sin tocar:** los changes `dominio-propio`, `anuncios`, `temas-naipes`, `salas-de-realchess3d` y `realchess3d-plano`.
