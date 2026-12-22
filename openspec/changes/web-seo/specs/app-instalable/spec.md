## MODIFIED Requirements

### Requirement: Funcionamiento sin conexión
Después de la primera visita, un service worker MUST tener en caché todos los archivos del build de la aplicación, incluidos HTML, scripts, estilos, iconos y manifiesto. A partir de ahí, la aplicación MUST abrirse y poder jugarse sin conexión. La lista de archivos MUST generarse en el build y cambiar de versión cuando cambia su contenido.

#### Scenario: Abrir sin conexión
- **WHEN** el jugador visitó la aplicación una vez y después la abre sin conexión
- **THEN** se carga el menú y puede empezar y terminar una partida contra la IA

## ADDED Requirements

### Requirement: Las páginas de reglas pasan a la red
Las páginas de reglas, sus índices, el sitemap, `robots.txt` y `ads.txt` MUST quedar fuera de la caché del service worker. El service worker MUST NOT responder a sus visitas con la aplicación: van siempre al servidor.

#### Scenario: Llegar a las reglas con la aplicación instalada
- **WHEN** alguien que ya tiene el service worker de la web abre una página de reglas
- **THEN** ve la página de reglas que da el servidor, no el menú de la aplicación

#### Scenario: Las reglas no se precargan
- **WHEN** se instala el service worker
- **THEN** su lista de archivos no incluye ninguna página de reglas ni el sitemap
