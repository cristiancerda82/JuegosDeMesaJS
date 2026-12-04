## Why

En el móvil, las pantallas antes de la partida son largas y poco directas:

- **Pantalla principal:**
  - el bloque de «Jugar en red» ocupa media pantalla;
  - las familias son tarjetas grandes de dos en dos, y hay que desplazarse para verlas todas;
  - los botones flotantes de favoritos y últimos jugados tapan las tarjetas;
  - la parte inferior es una lista suelta de desplegables y enlaces: dorso, velocidad, idioma, estadísticas, cartas, privacidad, Play y diseño de las cartas.
- **Lista de una familia:** cada juego es una tarjeta de casi 300 px de alto, así que se ven dos juegos por pantalla.
- **Opciones del juego:** cada opción es un bloque con todos sus valores como botones redondos, el modo asistido es un párrafo y cada variante de reglas es un recuadro con su explicación. Para empezar hay que desplazarse por todo, aunque casi siempre se juega con lo que viene puesto.
- **«Jugar en red»:** tiene un hueco vacío entre el nombre y las salas, y bloques sueltos.

Tienen que ser pantallas simples, llamativas e intuitivas: ver lo importante de un vistazo y empezar a jugar enseguida.

## What Changes

- **Pantalla principal:**
  - **Cabecera compacta:** el título, una línea, y una barra con la búsqueda y los botones de favoritos (★), últimos jugados (↺) y ajustes (⚙). Los botones flotantes desaparecen.
  - **«Jugar en red»:** pasa a un botón destacado de una línea, junto a «Continuar» si hay partida guardada, en lugar del bloque con texto.
  - **Familias:** una cuadrícula más compacta, con tarjetas más bajas y vistosas (abanico de cartas más pequeño, color de acento por familia y el número de juegos como insignia). Se ven todas en una pantalla de móvil, y los filtros de baraja quedan como pastillas pequeñas.
  - **Parte inferior:**
    - el dorso, la velocidad, el idioma y el diseño de las cartas pasan a una hoja de ajustes (⚙);
    - el pie queda como una fila de iconos con texto corto: Estadísticas, Cartas, Privacidad y, en la web, Google Play.
- **Lista de una familia:** cada juego, una fila compacta con su abanico pequeño a la izquierda, el nombre y la descripción corta, y a la derecha la estrella y «Jugar». Toda la fila abre el juego.
- **Opciones del juego:**
  - **Cada opción con varios valores, una fila:** su nombre y el valor elegido (por ejemplo «Nivel de la IA · Normal ▾»). Al tocarla se abre una lista con los valores y su descripción; al elegir uno se cierra.
  - **Interruptores de una línea:** el modo asistido, «Permitir el modo asistido» y las variantes de reglas de sí o no (por ejemplo «Recoger es obligatorio»). La explicación queda tras un botón «i».
  - **Botones fijos abajo:** «Empezar partida» (y «Empezar en red» en la app) quedan siempre a la vista; «¿Cómo se juega?» y la estrella van en la cabecera.
  - **Valores por defecto:** el nivel de la IA sigue siendo Normal la primera vez y recuerda el último elegido en cada juego.
- **«Jugar en red»:** sin el hueco vacío, con el nombre, unirse con código y crear sala (o el enlace a la app) en bloques compactos, y «Servidor» dentro de un desplegable discreto.
- **Estadísticas y otras pantallas:** mismas cabeceras compactas, con «Volver» arriba.

## Capabilities

### New Capabilities

### Modified Capabilities

- `mesa-cliente`: el menú, la lista de juegos, las opciones y las pantallas de red y estadísticas pasan a un diseño compacto, con filas desplegables, interruptores, hoja de ajustes y botones fijos.

## Impact

- **Cliente** (`packages/client/src`):
  - `pantallas/Menu.svelte`, `menu/TarjetaFamilia.svelte` y la tarjeta de juego;
  - `pantallas/Opciones.svelte` (unas 1500 líneas y decenas de grupos), con dos componentes nuevos:
    - `Eleccion.svelte`, para las filas desplegables;
    - `Interruptor.svelte`, para las casillas;
  - `PantallaRed.svelte`, `Estadisticas.svelte` y una hoja `Ajustes.svelte`;
  - textos en español, inglés y portugués.
- **E2E:**
  - más de 120 pruebas marcan opciones con `check()`; una ayuda `elegir(page, opción)` abre la fila y marca el valor, y se sustituye en todas;
  - las pruebas del menú que usan el dorso, la velocidad o el idioma abren antes la hoja de ajustes;
  - las de favoritos y últimos jugados usan los botones de la barra.
- **App Android:** hace falta un AAB nuevo para que llegue a la app.
