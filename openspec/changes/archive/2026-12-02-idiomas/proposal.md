## Why

La app ya está en la prueba cerrada de Google Play y el objetivo es que dé ingresos. Hoy todo el texto está en español, así que no sirve para el público en inglés ni en portugués, que es la mayor parte del mercado de juegos de cartas en Play y de los anuncios mejor pagados. Además, parte del español es de España («coger», «vosotros»), lo que suena mal o incluso vulgar en Latinoamérica. Es el segundo paso de la hoja de ruta, detrás de los anuncios y antes de la web con SEO, que necesita las páginas en cada idioma.

## What Changes

- **Tres idiomas**:
  - español, uno solo y neutro para España y Latinoamérica;
  - inglés;
  - portugués, escrito como en Brasil.
- **Elección del idioma**:
  - la primera vez se elige según el idioma del dispositivo, y si no es ninguno de los tres se usa el inglés;
  - hay un selector de idioma en el menú y la elección se recuerda en el dispositivo;
  - `?idioma=` en la dirección fuerza un idioma, para los E2E y para enlazar.
- **Toda la interfaz traducida**:
  - menú, opciones, mesas, resúmenes y fin de partida;
  - nombres de las cartas, también los accesibles;
  - las guías de reglas, con sus ejemplos;
  - las explicaciones del modo asistido;
  - el muestrario, la red y los anuncios.
- **Nombres de los juegos en cada idioma**:
  - los juegos con nombre propio lo conservan (Brisca, Tute, Mus, Chinchón, Skat);
  - los que tienen un nombre establecido en el idioma lo usan (Corazones → Hearts, Picas → Spades, Ocho loco → Crazy Eights).
  - El buscador del menú encuentra cada juego por su nombre en el idioma activo y también por el español.
- **Mensajes de error traducibles**:
  - los del servidor de salas se muestran a partir de su código;
  - los del motor dejan de mostrarse tal cual: la interfaz muestra un aviso traducido;
  - los nombres de las manos del póker salen del motor y pasan a los textos del cliente.
- **Español neutro**: se repasan los textos en español para quitar las expresiones que no sirven en Latinoamérica («coger», el «vosotros»).
- **Fuera de la interfaz**:
  - `lang` del documento y título de la página en el idioma activo;
  - nombre de la app Android bajo el icono en inglés y portugués;
  - política de privacidad también en inglés y portugués.
- **Ficha de Google Play en inglés (en-US) y portugués (pt-BR)**, con capturas en cada idioma generadas con la app.

## Capabilities

### New Capabilities
- `idiomas`: idiomas disponibles, detección y elección del idioma, cobertura de la traducción (interfaz, guías, cartas, errores), formato de números, nombre de la app y comportamiento en red con jugadores de distintos idiomas.

### Modified Capabilities
- `menu-juegos`: el buscador encuentra los juegos por su nombre en el idioma activo y por el nombre en español.

## Impact

- **Cliente**:
  - `src/textos.ts` pasa a ser el punto de carga del idioma;
  - el contenido actual se mueve a un diccionario español y se añaden el inglés y el portugués, con la misma forma comprobada por TypeScript;
  - también cambian `main.ts` (carga del idioma antes de montar), `pantallas/Menu.svelte` (selector) y `menu/catalogo.ts` (búsqueda);
  - los ejemplos de las guías (`ayuda/ejemplos/*.ts`) toman sus textos del diccionario;
  - los textos del asistente (`asistente/textos.ts`) y su worker;
  - `public/privacidad.html`.
- **Motor**:
  - `NOMBRES_MANO_POKER` deja de tener texto visible;
  - los mensajes de `Resultado` siguen en español solo para depurar y para las pruebas.
- **Servidor**: ninguno. Ya envía un código con cada error.
- **App Android**: `res/values-en` y `res/values-pt` con el nombre de la app.
- **Tamaño**: casi 14.000 líneas de texto por idioma. Solo el español va en el bundle principal; el inglés y el portugués se descargan aparte, uno u otro según el idioma.
- **Pruebas**:
  - unitarias que comprueban que cada diccionario está completo;
  - E2E de humo en inglés y portugués, con la comprobación de que no hay scroll horizontal a 360 px.
- **Proceso**:
  - depende de que `juego-boston` esté integrado, porque los dos tocan `textos.ts`;
  - desde este change, cada juego nuevo debe traer sus textos en los tres idiomas.
- **Play Console, que gestiona el usuario**: añadir las fichas en-US y pt-BR con los textos y capturas que prepara este change.
