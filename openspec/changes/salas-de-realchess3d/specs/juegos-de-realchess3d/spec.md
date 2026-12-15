## Purpose

Los juegos de RealChess3d que el servidor de salas ofrece en red para esa app. Por ahora el Cubo: su configuración, sus asientos, qué jugadas valen, qué ve cada asiento, la IA y el fin de partida, todo con las reglas del motor de RealChess3d.

## ADDED Requirements

### Requirement: La configuración del Cubo
El servidor MUST ofrecer el juego `cubo` solo a la app `realchess3d`. Su configuración MUST tener el **reparto** (`TODOS`, `DOS_CONTRA_DOS` o `TRES_JUGADORES`) y el **final**, la **caída** del rey y la **sucesión**, con los mismos valores que admite el menú local de RealChess3d. Si falta una opción, MUST usarse la de siempre del menú local. Un valor que no existe MUST rechazarse con `config-invalida`.

#### Scenario: Reparto que no existe
- **WHEN** un jugador crea una sala `cubo` con el reparto `CINCO`
- **THEN** recibe el error `config-invalida` y no se crea ninguna sala

### Requirement: Los asientos del Cubo son sus bandos
Cada asiento MUST llevar un bando, en el orden de la rueda: Hueso, Café, Blanco y Negro. Con `TODOS` hay 4 asientos, cada uno en su equipo. Con `DOS_CONTRA_DOS` hay 4, con Hueso y Blanco contra Café y Negro. Con `TRES_JUGADORES` hay 3: Hueso, Café y Negro.

#### Scenario: Sala de dos contra dos
- **WHEN** un jugador de RealChess3d crea una sala `cubo` con el reparto `DOS_CONTRA_DOS`
- **THEN** la sala tiene 4 asientos: Hueso, Café, Blanco y Negro, y Hueso y Blanco juegan en el mismo equipo

#### Scenario: Sala de tres jugadores
- **WHEN** un jugador de RealChess3d crea una sala `cubo` con el reparto `TRES_JUGADORES`
- **THEN** la sala tiene 3 asientos: Hueso, Café y Negro

### Requirement: Las jugadas las valida el motor de RealChess3d
Una jugada MUST ser una acción **mover**, con la casilla donde se apoya la pieza y la casilla de destino. Las acciones legales de un asiento MUST ser exactamente las que el motor de RealChess3d permite al bando en turno, incluidas las piezas heredadas que ese bando mueve, y solo si el asiento lleva ese bando. Cualquier otra acción MUST rechazarse con `accion-ilegal` sin cambiar la partida.

#### Scenario: Jugada fuera de turno
- **WHEN** le toca a Hueso y el asiento de Café manda una jugada
- **THEN** el servidor la rechaza con `accion-ilegal` y la partida no cambia

### Requirement: Coronar en red
Mientras un peón espera su coronación, la única acción legal MUST ser **coronar**, con el tipo de pieza elegido, y solo para el asiento que movió ese peón.

#### Scenario: Coronar
- **WHEN** el asiento de Negro lleva un peón a la casilla en que corona
- **THEN** sus únicas acciones legales son coronar en reina, torre, alfil, caballo o peón, y los demás asientos no tienen ninguna hasta que elija

### Requirement: Todos los asientos ven la partida entera
El Cubo no tiene información oculta. La vista de cada asiento, y la de un espectador, MUST ser la misma: el estado completo de la partida, la última acción aplicada (o ninguna al empezar) y cuántas acciones lleva la partida. La vista MUST poder enviarse como JSON y MUST bastar para que RealChess3d reconstruya la partida sin conocer las jugadas anteriores.

#### Scenario: Llegar tarde a la partida
- **WHEN** un jugador vuelve a su asiento después de 12 jugadas
- **THEN** su vista trae la posición de las piezas, el turno, los bandos retirados y la última jugada, y con eso RealChess3d dibuja la partida tal como está

### Requirement: La IA del Cubo es la CPU de RealChess3d
Los asientos libres, y los que la IA cubre porque su jugador se desconectó, MUST jugar con la CPU de RealChess3d: la misma elección de jugada y la misma coronación que en una partida local. Todos los niveles de IA de la sala MUST jugar igual, porque la CPU del Cubo tiene un solo nivel. Cuando la CPU elige al azar, el azar MUST salir del generador con semilla de la sala, para que una partida se pueda reproducir.

#### Scenario: Tres asientos libres
- **WHEN** un jugador de RealChess3d empieza una sala `cubo` de reparto `TODOS` en la que está solo
- **THEN** Café, Blanco y Negro los juega la CPU, y la partida avanza sin esperar a nadie más

#### Scenario: Partida reproducible
- **WHEN** se juega dos veces una sala `cubo` con la misma semilla, la misma configuración y las mismas jugadas humanas
- **THEN** la CPU elige las mismas jugadas en las dos

### Requirement: El fin del Cubo
La partida MUST terminar cuando el motor de RealChess3d la da por acabada. Los ganadores MUST ser los asientos del bando ganador, o los del equipo ganador cuando hay equipos. Si el motor la da por acabada sin ganador, MUST ser un empate.

#### Scenario: Gana un equipo
- **WHEN** en una sala de reparto `DOS_CONTRA_DOS` el motor da la victoria al equipo de Café y Negro
- **THEN** el fin de la partida da como ganadores a los asientos de Café y de Negro

### Requirement: Las mismas reglas que en RealChess3d
El motor del Cubo en el servidor MUST ser una copia sin cambios del motor de RealChess3d (`src/board/`), con el commit de origen anotado. Una partida jugada en el servidor MUST terminar igual que las mismas jugadas aplicadas en RealChess3d con ese commit.

#### Scenario: Copia al día
- **WHEN** se ejecutan los tests del servidor con la carpeta de RealChess3d al lado
- **THEN** un test compara la copia con el `src/board/` de RealChess3d y falla si son distintas, diciendo que hay que volver a copiarla
