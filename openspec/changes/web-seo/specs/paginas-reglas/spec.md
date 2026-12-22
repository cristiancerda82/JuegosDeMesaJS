## Purpose

Páginas de reglas estáticas de cada juego en español, inglés y portugués, generadas desde las mismas guías de la app, para que los buscadores las encuentren y lleven a jugar en la web o en la app.

## ADDED Requirements

### Requirement: Una página de reglas por juego e idioma
El build de la web MUST generar una página HTML por cada juego del catálogo y cada idioma disponible. Cada página MUST tener la guía completa del juego en ese idioma: el título, todas las secciones, los ejemplos y «Un poco de historia». El contenido MUST salir de los mismos textos y ejemplos que la guía de la app, y MUST leerse entero sin JavaScript.

#### Scenario: Reglas del Tute sin JavaScript
- **WHEN** alguien abre la página de reglas del Tute en español con JavaScript desactivado
- **THEN** ve el título «Cómo se juega al Tute», todas las secciones de la guía con sus ejemplos y la historia

#### Scenario: Todos los juegos en los tres idiomas
- **WHEN** se compila la web
- **THEN** hay una página de reglas por cada juego del catálogo en español, en inglés y en portugués

### Requirement: Ejemplos de la guía en HTML
Los ejemplos de cada página MUST verse como en la guía de la app: las cartas dibujadas con el tema Minimal, las tablas, las bazas y los tableros, cada uno con su descripción para los lectores de pantalla. La página MUST verse completa a 360 px de ancho, sin desplazamiento horizontal.

#### Scenario: Ejemplo de cartas
- **WHEN** alguien abre la página de reglas de un juego con un ejemplo de cartas
- **THEN** ve las cartas dibujadas con sus etiquetas, y su descripción está en el texto alternativo

#### Scenario: Página en un móvil
- **WHEN** alguien abre una página de reglas en una pantalla de 360 px de ancho
- **THEN** la página no se desplaza en horizontal

### Requirement: Direcciones traducidas
La página de cada juego MUST estar en `reglas/<juego>/` en español, `en/rules/<juego>/` en inglés y `pt/regras/<juego>/` en portugués, siempre bajo la dirección pública de la web. `<juego>` MUST ser el nombre del juego en ese idioma, en minúsculas, sin acentos y con guiones. Las direcciones de un idioma MUST ser únicas.

#### Scenario: Las Damas en inglés
- **WHEN** se compila la web
- **THEN** la página de las Damas en inglés está en `en/rules/draughts/`, y la española en `reglas/damas/`

#### Scenario: Nombres con acentos y espacios
- **WHEN** un juego se llama «Póquer de dados»
- **THEN** su página en español está en `reglas/poquer-de-dados/`

### Requirement: Índice de reglas
Cada idioma MUST tener un índice de reglas en `reglas/`, `en/rules/` y `pt/regras/`. El índice MUST listar todos los juegos agrupados por las familias del menú, cada uno con su nombre, la descripción del catálogo y un enlace a su página. Cada página de reglas MUST enlazar a su índice y a las de otros juegos de su familia.

#### Scenario: Índice en portugués
- **WHEN** alguien abre `pt/regras/`
- **THEN** ve los juegos agrupados por familia, con su nombre y descripción en portugués, y cada uno enlaza a su página

### Requirement: Metadatos para buscadores
Cada página de reglas y cada índice MUST llevar, en su idioma:
- `lang` en el documento;
- un título y una descripción propios;
- `canonical` con su dirección pública;
- `hreflang` hacia la misma página en los tres idiomas, y `x-default` hacia la de inglés;
- datos estructurados: `Article` en las páginas de juego y `BreadcrumbList` en todas.

#### Scenario: Página del Tute en inglés
- **WHEN** un buscador lee la página de reglas del Tute en inglés
- **THEN** encuentra `lang="en"`, el título «How to play Tute», el `canonical` a su dirección y enlaces `hreflang` a las páginas en español, inglés y portugués

### Requirement: Sitemap y robots
La web MUST publicar un `sitemap.xml` con todas las páginas de reglas y los índices, cada dirección con sus alternativas de idioma, y un `robots.txt` que permita rastrear la web e indique el sitemap. Las direcciones MUST construirse desde la dirección pública de la web, que se define en un solo sitio.

#### Scenario: Sitemap completo
- **WHEN** se compila la web
- **THEN** `sitemap.xml` tiene una entrada por cada página de reglas y cada índice, con sus `hreflang`

#### Scenario: Cambio de dirección pública
- **WHEN** se compila con otra dirección pública
- **THEN** el `canonical`, los `hreflang`, el sitemap y `robots.txt` usan la dirección nueva

### Requirement: Jugar desde las reglas
Cada página de reglas MUST tener un botón «Jugar ahora», que abre las opciones de ese juego en la web, en el idioma de la página. También MUST tener un enlace a la ficha de la app en Google Play.

#### Scenario: Jugar ahora
- **WHEN** alguien pulsa «Jugar ahora» en la página de reglas del Plakoto en inglés
- **THEN** se abre la web en inglés, con las opciones del Plakoto

### Requirement: Anuncios apagados sin ID de editor
Las páginas de reglas MUST llevar anuncios de AdSense solo cuando la web se compila con un ID de editor. Sin ese ID, ninguna página MUST cargar scripts de Google ni tener huecos de anuncios, y el build MUST NOT publicar `ads.txt`. La aplicación del juego no MUST llevar anuncios de AdSense en ningún caso.

#### Scenario: Sin ID de editor
- **WHEN** se compila la web sin ID de editor de AdSense
- **THEN** ninguna página carga scripts de Google ni tiene huecos de anuncios, y no hay `ads.txt`

### Requirement: Anuncios con ID de editor
Con el ID de editor, las páginas de reglas MUST cargar el script de AdSense y el build MUST publicar `ads.txt`, que lo declara. Si además se da el ID de un bloque de anuncios, cada página MUST llevar huecos de ese bloque entre las secciones de la guía. El consentimiento MUST gestionarlo el mensaje de privacidad de Google.

#### Scenario: Con ID de editor
- **WHEN** se compila la web con un ID de editor de AdSense
- **THEN** las páginas de reglas cargan el script de AdSense con ese ID, y `ads.txt` lo declara

#### Scenario: Con bloque de anuncios
- **WHEN** se compila la web con un ID de editor y el ID de un bloque
- **THEN** cada página de reglas tiene huecos de ese bloque entre las secciones de la guía

### Requirement: Solo en la web
Las páginas de reglas, sus índices, el sitemap y `ads.txt` MUST estar solo en el build de la web, no en el de la app Android.

#### Scenario: Build de la app
- **WHEN** se compila la app Android
- **THEN** su contenido no tiene páginas de reglas ni sitemap
