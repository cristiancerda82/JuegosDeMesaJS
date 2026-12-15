# base-tablero Specification

## Purpose
TBD - created by archiving change base-tablero. Update Purpose after archive.

## Requirements

### Requirement: Tablero en la mesa
Los juegos de tablero MUST mostrarse en un tablero de casillas en filas y columnas, con sus fichas dibujadas por la propia app, sin imágenes externas. El tablero MUST admitir dos estilos: huecos redondos en madera (4 en raya) y casillas cuadradas sobre tapete (Reversi, y más adelante las Damas y el Ajedrez), y fichas de color o negras y blancas. El tablero MUST:
- marcar las casillas o columnas donde el jugador puede jugar, solo cuando le toca;
- resaltar la última jugada;
- resaltar las casillas de una línea o una jugada ganadora;
- ocupar el máximo espacio posible sin salirse de la pantalla, conservando las proporciones, en el móvil de pie y de lado y en el escritorio, dentro de las zonas seguras de la pantalla.

El jugador MUST poder jugar tocando o pulsando una casilla o columna marcada, y también con el teclado: moverse con las flechas y jugar con Intro o Espacio. Cada casilla jugable MUST tener un nombre accesible que diga dónde está y qué hay en ella. Tocar una casilla que no es jugable MUST NOT hacer nada.

#### Scenario: Jugar tocando
- **WHEN** le toca al jugador y toca una casilla marcada
- **THEN** se hace esa jugada y las marcas desaparecen hasta su próximo turno

#### Scenario: Jugar con el teclado
- **WHEN** el jugador se mueve con las flechas hasta una columna jugable y pulsa Intro
- **THEN** se hace la jugada en esa columna

#### Scenario: Tablero en un móvil pequeño
- **WHEN** se abre una mesa de tablero en una pantalla de 360 × 640 px
- **THEN** el tablero entero se ve sin desplazarse y sin solaparse con los marcadores

### Requirement: Animación de las fichas
Al colocarse, una ficha MUST animarse hasta su casilla, con la velocidad de las jugadas elegida en los ajustes (incluida la animación reducida del sistema, con la que la ficha aparece sin moverse). Una ficha que cambia de color (al voltearse en el Reversi) MUST girar para mostrar el color nuevo, con la misma velocidad. Las jugadas de la IA MUST verse igual que las del jugador.

#### Scenario: Animación reducida
- **WHEN** el sistema pide reducir el movimiento y se juega una ficha
- **THEN** la ficha aparece en su casilla sin desplazarse

#### Scenario: Fichas que se voltean
- **WHEN** en el Reversi una jugada encierra fichas del rival
- **THEN** esas fichas giran y quedan del color de quien jugó

### Requirement: Ejemplos de tablero en la guía
La guía de un juego de tablero MUST poder incluir ejemplos con un tablero en miniatura, con sus fichas, la jugada marcada y un texto. Igual que los ejemplos de cartas, cada ejemplo de tablero MUST comprobarse con las reglas del motor en un test, y sus textos MUST estar en español, inglés y portugués.

#### Scenario: Ejemplo comprobado
- **WHEN** se ejecutan los tests de los ejemplos de las guías
- **THEN** cada ejemplo de tablero es una posición válida y su jugada marcada da el resultado que dice su texto

### Requirement: Modo asistido en los juegos de tablero
En los juegos de tablero, el modo asistido MUST funcionar como en los de cartas: el consejo del juego y la sugerencia de la IA normal, con la casilla o columna sugerida resaltada en el tablero.

#### Scenario: Sugerencia en el tablero
- **WHEN** el jugador juega con el modo asistido y le toca
- **THEN** la casilla o columna que sugiere la IA aparece resaltada en el tablero
