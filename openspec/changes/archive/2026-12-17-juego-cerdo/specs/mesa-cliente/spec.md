## ADDED Requirements

### Requirement: Cerdo en la suite
El menú MUST incluir el Cerdo en la familia «Dados». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA y el modo asistido;
- los jugadores, de 2 a 6;
- la meta: 50 o 100;
- jugar con dos dados.

El buscador MUST encontrarlo también por «Pig» y «Chancho». Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Cerdo
- **WHEN** el jugador elige el Cerdo y empieza con las opciones por defecto
- **THEN** se abre su mesa con 2 jugadores, un dado, a 100, y le toca tirar

### Requirement: Mesa del Cerdo
La mesa MUST mostrar:
- el dado o los dados de la última tirada;
- los puntos del turno y lo que tendría el jugador si se planta;
- el marcador de cada uno, quién ha llegado a la meta y a quién le toca;
- lo que hace cada rival, con los avisos del 1, de los dos unos y de la última ronda.

Un botón MUST tirar y otro plantarse, activo solo después de la primera tirada del turno. Debe caber en 360 × 640.

#### Scenario: Tirar y plantarse
- **WHEN** el jugador pulsa «Tirar», saca un 5 y pulsa «Plantarse»
- **THEN** su marcador sube 5 y le toca al siguiente

#### Scenario: La mesa en el móvil
- **WHEN** se juega a 6 con dos dados en una pantalla de 360 × 640
- **THEN** los dados, los botones y el marcador de los seis caben sin desplazar la página a lo ancho
