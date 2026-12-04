## 1. Cliente

- [x] 1.1 `ajustes.ts`: `SALAS_WEB` con `?rapido` o `?salas-web`; `plataforma.ts`: `puedeCrearSalas()`.
- [x] 1.2 `DescargarApp.svelte`: el texto «Para crear una sala, descarga la app» y el enlace a la ficha de Google Play.
- [x] 1.3 `PantallaRed.svelte`: sin `puedeCrearSalas()`, `DescargarApp` en lugar de «Crear sala».
- [x] 1.4 `App.svelte` y `Opciones.svelte`: sin `puedeCrearSalas()`, no se pasa `empezarEnRed` y las opciones de los juegos en red muestran `DescargarApp`.
- [x] 1.5 `Menu.svelte`: en la web, el enlace «Descarga la app en Google Play» en el pie, junto al idioma y la política de privacidad.
- [x] 1.6 Textos en español, inglés y portugués; test de completitud.

## 2. Pruebas

- [x] 2.1 E2E sin `?rapido`: «Jugar en red» sin «Crear sala» y con el enlace a Play; el enlace en el pie del menú; opciones de la Escoba sin «Empezar en red» y con el enlace; unirse con un código sigue disponible.
- [x] 2.2 E2E: una invitación creada con `?rapido` se abre en otro navegador sin el parámetro y entra en la sala de espera.
- [x] 2.3 Verificación completa: vitest del cliente, Playwright entero, svelte-check, eslint, prettier y `openspec validate --strict`.

## 3. Publicación

- [ ] 3.1 Revisión del usuario en la web publicada y en la app.
