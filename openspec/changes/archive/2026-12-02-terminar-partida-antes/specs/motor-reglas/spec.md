## ADDED Requirements

### Requirement: Resultado anticipado
El contrato de los juegos MUST admitir una función opcional que, dado un estado, devuelve el resultado de terminar la partida en ese momento. Debe ser pura y determinista, y el resultado lo decide el marcador de las manos ya terminadas. Devuelve que no se puede cuando el juego o su configuración no tienen marcador de partida, o cuando la partida ya ha terminado.

El resultado MUST tener la misma forma que el de una partida terminada: ganadores, empate y puntos por asiento. Además MUST llevar la marca de partida terminada antes. La función MUST NOT modificar el estado.

#### Scenario: Juego con marcador
- **WHEN** se pide el resultado anticipado de una Escoba a 21 en la que los bandos llevan 14 y 9
- **THEN** devuelve como ganadores los asientos del bando de 14, sin empate, con los puntos por asiento y la marca de terminada antes

#### Scenario: Juego sin marcador
- **WHEN** se pide el resultado anticipado de un Klondike
- **THEN** devuelve que no se puede terminar antes

#### Scenario: Partida terminada
- **WHEN** se pide el resultado anticipado de una partida que ya tiene resultado
- **THEN** devuelve que no se puede terminar antes
