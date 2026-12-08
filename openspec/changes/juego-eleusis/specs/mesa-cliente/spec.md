## ADDED Requirements

### Requirement: Eleusis en la suite
El menú MUST incluir el Eleusis en la familia «Descarte». Antes de empezar, sus opciones MUST permitir elegir:
- el número de jugadores (de 2 a 6, 3 por defecto);
- las reglas del catálogo, sencillas o todas (sencillas por defecto);
- el nivel de la IA;
- el modo asistido.

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Eleusis
- **WHEN** el jugador elige el Eleusis con las opciones por defecto y empieza
- **THEN** se abre su mesa con sus 12 cartas, la fila con su primera carta y el mazo

### Requirement: Mesa del Eleusis
La mesa del Eleusis MUST mostrar:
- la fila de cartas correctas, con las rechazadas debajo de cada una, desplazable cuando no cabe;
- la mano del jugador;
- cuántas cartas tiene cada rival y cuántas quedan en el mazo;
- las reglas ya descartadas;
- la ronda y el marcador.

**Las acciones de su turno:** el jugador MUST poder:
- jugar una carta tocándola;
- decir «No tengo jugada»;
- adivinar la regla eligiéndola en la lista del catálogo, donde las descartadas aparecen tachadas.

**Lo que hacen los rivales:** la mesa MUST avisar de la carta que juega cada rival y de si fue correcta, de la mano que enseña al decir «No tengo jugada» y de la regla que intenta adivinar.

**Al acabar cada ronda:** la mesa MUST desvelar la regla y enseñar lo que se apunta cada uno hasta que el jugador siga.

**La pantalla de fin:** MUST mostrar la tabla con los puntos de cada ronda, su regla y el ganador.

#### Scenario: Jugar una carta rechazada
- **WHEN** el jugador toca una carta que no cumple la regla
- **THEN** la carta aparece debajo de la última carta de la fila y el jugador recibe 2 cartas

#### Scenario: Adivinar en la mesa
- **WHEN** el jugador pulsa «Adivinar la regla» y elige la regla de la ronda
- **THEN** la ronda termina y la mesa desvela la regla
