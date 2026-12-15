## ADDED Requirements

### Requirement: Reglas del Tute cabrón
La configuración del Tute gana-pierde MUST tener la opción de reglas `ganaPierde` (por defecto) o `cabron`, y la de jugadores, 3 (por defecto) o 4. Una configuración sin estas opciones MUST jugarse con las reglas de Núñez y 3 jugadores. Cuatro jugadores con las reglas `ganaPierde` MUST rechazarse.

Con las reglas del cabrón y 4 jugadores, se juega con la baraja española de 40 cartas y cada jugador MUST recibir 10. Con 3 jugadores, el reparto es el de siempre.

#### Scenario: Reparto de 4
- **WHEN** empieza una partida con las reglas del cabrón y 4 jugadores
- **THEN** cada jugador tiene 10 cartas, hay doses entre ellas y no hay triunfo

#### Scenario: Configuración inválida
- **WHEN** se crea una partida de 4 jugadores con las reglas de Núñez
- **THEN** la creación falla con un error

### Requirement: Quién pierde la mano en el Tute cabrón
Con las reglas del cabrón, al terminar la mano la penalización MUST ser para:
1. todos los que no han ganado ninguna baza, si hay alguno;
2. si no, todos los que pasan de 100 tantos, si hay alguno;
3. si no, todos los que tienen más tantos que el mínimo y menos que el máximo;
4. si nadie está en ese caso, todos los que tienen los mismos tantos que otro jugador.

El resultado de cada mano MUST guardar las bazas de cada jugador y el motivo de cada penalización: sin bazas, más de 100 o en medio.

#### Scenario: Sin bazas
- **WHEN** con 3 jugadores la mano termina con 70, 60 y 0 tantos y el de 0 no ha ganado ninguna baza
- **THEN** la penalización es solo para el de 0, por no hacer bazas

#### Scenario: Más de 100
- **WHEN** con 3 jugadores la mano termina con 105, 15 y 10 tantos y todos tienen bazas
- **THEN** la penalización es para el de 105

#### Scenario: Empatados abajo
- **WHEN** con 3 jugadores la mano termina con 100, 15 y 15 tantos y todos tienen bazas
- **THEN** la penalización es para los dos de 15

#### Scenario: Empatados arriba con alguien en medio
- **WHEN** con 4 jugadores la mano termina con 60, 60, 10 y 0 tantos y todos tienen bazas
- **THEN** la penalización es solo para el de 10

#### Scenario: Dos en medio
- **WHEN** con 4 jugadores la mano termina con 50, 40, 30 y 10 tantos y todos tienen bazas
- **THEN** la penalización es para el de 40 y el de 30

### Requirement: Dos parejas en la misma baza
Si en una baza caen el Rey y el Caballo de dos palos, quien la gana MUST cantar los dos. Va primero la pareja cuyo segundo naipe se echó antes: vale 40 y fija el triunfo si aún no lo hay, o 20 si ya lo hay. La otra vale 20.

#### Scenario: Dos parejas sin triunfo
- **WHEN** sin triunfo, en una baza de 4 caen el Rey y el Caballo de oros y luego el Rey y el Caballo de copas
- **THEN** quien la gana suma 40 en oros y 20 en copas, y el triunfo pasa a ser oros

### Requirement: Fin de la partida del Tute cabrón
Con las reglas del cabrón, la partida MUST terminar al acabar una mano en la que alguien llega al límite de penalizaciones, si hay un único jugador con menos penalizaciones que los demás: ese jugador gana. Si varios empatan con el mínimo, MUST jugarse otra mano. Tras 40 manos la partida termina en cualquier caso, y ganan los que tienen el mínimo.

#### Scenario: Desempate
- **WHEN** con las reglas del cabrón un jugador llega al límite y otros dos empatan con el mínimo
- **THEN** la partida sigue con otra mano
