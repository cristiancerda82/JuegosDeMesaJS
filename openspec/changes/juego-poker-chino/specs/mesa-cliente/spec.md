## ADDED Requirements

### Requirement: Póker chino en la suite
El menú MUST incluir el Póker chino en la familia «Envite y apuestas». Antes de empezar, sus opciones MUST permitir elegir:
- el número de jugadores (de 2 a 4, 4 por defecto);
- el número de manos (4, 8 o 12, 8 por defecto);
- los naturales (activados por defecto);
- el nivel de la IA;
- el modo asistido.

Como el resto de juegos con IA, MUST poder jugarse en red. Los jugadores de la IA colocan sus filas mientras el jugador coloca las suyas, sin turnos.

#### Scenario: Empezar una partida de Póker chino
- **WHEN** el jugador elige el Póker chino con las opciones por defecto y empieza
- **THEN** se abre su mesa con sus 13 cartas y las tres filas vacías

### Requirement: Mesa del Póker chino
La mesa del Póker chino MUST mostrar:
- la mano del jugador ordenada;
- sus tres filas con sus huecos y la jugada que forma cada una;
- un aviso si sus filas hacen falta, y si tiene un natural;
- de cada rival, si ya ha confirmado;
- la mano en curso y los puntos de cada uno.

**Las acciones del jugador:** MUST poder:
- poner una carta tocándola y tocando después una fila;
- devolverla a la mano tocándola en su fila;
- confirmar cuando las 13 están colocadas.

**La comparación:** al comparar las manos, la mesa MUST enseñar las filas de todos, quién hizo falta o tiene natural, y los puntos que gana o pierde el jugador con cada rival, hasta que el jugador siga.

**La pantalla de fin:** MUST mostrar los puntos de cada jugador y el ganador.

#### Scenario: Colocar una carta
- **WHEN** el jugador toca una carta de su mano y después la fila de arriba
- **THEN** la carta pasa a la fila de arriba

#### Scenario: Aviso de falta
- **WHEN** el jugador coloca una pareja arriba y carta alta en medio
- **THEN** la mesa avisa de que sus filas hacen falta
