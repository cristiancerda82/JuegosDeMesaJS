## Context

`esNativa()` (`plataforma.ts`) ya distingue la app de la web. La creación de salas se ofrece en dos sitios: «Crear sala» en `PantallaRed.svelte` y «Empezar en red» en `Opciones.svelte`, que solo aparece si `App.svelte` le pasa `empezarEnRed`. Las pruebas E2E crean salas en Chromium de escritorio, y todas abren la página con `?rapido`.

## Goals / Non-Goals

**Goals:** que en la web solo se pueda entrar como invitado y que el sitio de crear lleve a Google Play.

**Non-Goals:** bloquear en el servidor la creación desde la web. Se puede saltar con las herramientas del navegador, y no protege nada: solo es un empujón hacia la app.

## Decisions

1. **Una sola condición, `puedeCrearSalas()`**, igual a `esNativa() || SALAS_WEB`, en `plataforma.ts`. `SALAS_WEB` viene de `ajustes.ts`: es verdad con `?rapido` o con `?salas-web`, los parámetros de pruebas. Así las pruebas E2E de red no cambian, y queda un parámetro explícito para probar a mano.
2. **`PantallaRed`:** sin `puedeCrearSalas()`, en lugar del botón «Crear sala» se muestra un bloque con el texto y un enlace `<a>` a `https://play.google.com/store/apps/details?id=com.crissdeveloper.juegosdemesa` (`data-testid="descargar-app"`). El formulario de unirse queda igual.
3. **`Opciones`:** `App.svelte` no le pasa `empezarEnRed` fuera de la app, y entonces `Opciones` muestra el mismo aviso con el enlace, sin el campo «Tu nombre en red». El enlace sale a un componente pequeño, `DescargarApp.svelte`, que usan las dos pantallas.
4. **Aviso «Abrir en la app» (AvisoApp):** sigue igual. Con la app instalada, el intent la abre.

## Risks / Trade-offs

- **Mientras la app esté en prueba cerrada,** la ficha de Play solo la ven los testers. Los demás no pueden crear salas hasta que la app salga a producción. Lo acepta el usuario.
- **Quien juega en el ordenador** ya no puede crear salas. Es lo que pidió el usuario.
