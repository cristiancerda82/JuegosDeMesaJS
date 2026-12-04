## Context

- **Opciones:** `Opciones.svelte` tiene un `<fieldset>` con su `<legend>` y sus radios para cada opción de cada juego, y las variantes de sí o no como `fieldset` con una casilla y su explicación: decenas de grupos en unas 1500 líneas. Las pruebas E2E eligen valores con `getByLabel(...).check()` o `getByTestId(...).check()`, unas 127 llamadas.
- **Menú** (`Menu.svelte`): cabecera, tarjeta de red, búsqueda, filtros, cuadrícula de `TarjetaFamilia`, tarjetas de juego dentro de la familia, botones flotantes ★ y ↺ con sus hojas, y un pie con tres `select`, enlaces y el desplegable «Diseño de las cartas».

## Goals / Non-Goals

**Goals:**

- pantallas cortas y vistosas;
- el mismo estado y los mismos valores por defecto;
- los mismos `data-testid` donde se pueda;
- sin tocar la lógica de los juegos.

**Non-Goals:**

- cambiar qué opciones tiene cada juego;
- cambiar las mesas, que van en `mesas-movil`;
- cambiar los temas de naipes.

## Decisions

1. **`Eleccion`.** Recibe el título y, como contenido, los mismos `<label><input type="radio">` de hoy, de modo que los `bind:group` no cambian.
   - **Plegado:** un botón de fila con el título y el texto del valor elegido. El texto se lee del `<b>` del `label` marcado, o de su texto, y se actualiza en `change`.
   - **Abierto:** la lista en una hoja anclada abajo en el móvil y en un desplegable bajo la fila en pantallas anchas. Se cierra al elegir, con «Escape», al tocar fuera o con «Atrás» (`abrirCapa`).
   - **Accesibilidad:** la fila es un `button` con `aria-expanded`, y la lista sigue siendo un `fieldset` con su `legend`.
2. **`Interruptor`.** Un `<input type="checkbox" role="switch">` con el nombre corto y un botón «i» que despliega la descripción. Se usa para el modo asistido, para «Permitir el modo asistido» y para las variantes de sí o no, cuyo título pasa a ser el nombre y su explicación la descripción. El `data-testid` se queda en el `input`.
3. **Opciones:** la cabecera lleva el título, «¿Cómo se juega?» (icono 📖) y la estrella. Los botones van en una barra fija abajo (`position: sticky; bottom: 0`), con la zona del sistema.
4. **Menú:**
   - una barra con la búsqueda y los botones ★, ↺ y ⚙, que reutilizan las hojas de favoritos y últimos jugados;
   - «Jugar en red» y «Continuar» como botones de una línea;
   - `TarjetaFamilia` más baja, con un color de acento por familia en un borde y en la insignia del número de juegos;
   - la tarjeta de juego dentro de la familia pasa a fila;
   - una hoja nueva, `Ajustes.svelte`, con los tres `select` y «Diseño de las cartas» (el componente de temas que ya existe);
   - el pie, una fila de enlaces con iconos.
5. **Red y estadísticas:** se quita el hueco de `PantallaRed`, que es un `min-height` o un `justify-content` sobrante, y la cabecera pasa a ser «← Volver» y el título en una fila, como en las opciones.
6. **E2E:**
   - una ayuda `elegir(page, locator)` en `e2e/menu.ts`: si el `input` no se ve, abre la fila que lo contiene y hace `check()`. Las llamadas se sustituyen con un script;
   - una ayuda `abrirAjustes(page)` para las pruebas del dorso, la velocidad, el idioma y los temas.

## Risks / Trade-offs

- **Grupos especiales de las opciones,** como opciones que dependen de otras o textos largos, pueden necesitar un ajuste a mano. El inventario es una tarea.
- **Muchas pruebas E2E cambian,** pero de forma mecánica.
- **Cambio visual grande:** se revisa con capturas antes y después a 360, 390 y 1280 px, y el usuario lo revisa antes de publicar.
