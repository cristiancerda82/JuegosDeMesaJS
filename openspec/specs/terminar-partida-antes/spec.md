# terminar-partida-antes Specification

## Purpose
Permite terminar por acuerdo una partida a varias manos antes de llegar a su final y decidir quién ganó con el marcador de las manos ya terminadas, tanto contra la IA como en red.

## Requirements

### Requirement: Juegos que admiten terminar antes
Solo los juegos con un marcador de partida MUST ofrecer terminar antes. Tener marcador de partida es acumular puntos, manos ganadas o penalizaciones a lo largo de varias manos. Los juegos de una sola mano, los solitarios y los juegos sin puntos acumulados MUST NOT ofrecerlo. Lo mismo vale para una partida configurada a una sola mano, como la Brisca o el Tute sin «al mejor de N».

#### Scenario: Escoba a 21
- **WHEN** se juega una Escoba a 21 puntos
- **THEN** la cabecera de la partida ofrece el botón «Terminar partida»

#### Scenario: Solitario
- **WHEN** se juega un Klondike
- **THEN** la cabecera de la partida no ofrece el botón «Terminar partida»

#### Scenario: Brisca a una mano
- **WHEN** se juega una Brisca configurada a una sola mano
- **THEN** la cabecera de la partida no ofrece el botón «Terminar partida»

### Requirement: Ganador de una partida terminada antes
Al terminar antes, el ganador MUST decidirse con el marcador de las manos ya terminadas. Lo que lleva cada uno en la mano en curso no cuenta.
- En los juegos donde gana quien tiene más, gana el bando con más.
- En los que gana quien tiene menos, como Corazones o el Burro de bazas, gana el bando con menos.
- En las partidas al mejor de N, cuentan las manos ganadas.
- Si dos o más bandos empatan en lo mejor, incluido el caso en que no ha terminado ninguna mano, la partida MUST ser empate.

El resultado MUST llevar los puntos con los que se decidió y la marca de partida terminada antes.

#### Scenario: Gana quien va por delante
- **WHEN** en una Escoba a 21 un bando lleva 14 puntos y el otro 9, y se termina a mitad de la mano
- **THEN** la partida termina y gana el bando de 14, aunque el otro lleve más cartas recogidas en la mano en curso

#### Scenario: Menos es mejor
- **WHEN** en Corazones los jugadores llevan 40, 22, 65 y 31 puntos
- **THEN** gana el jugador de 22

#### Scenario: Sin manos terminadas
- **WHEN** se termina la partida durante la primera mano
- **THEN** la partida es empate

### Requirement: Terminar contra la IA
Cuando el único jugador humano de la partida es el del dispositivo, la cabecera de la partida MUST ofrecer el botón «Terminar partida» (🏁). Al elegirlo, MUST pedir confirmación con el marcador actual. Si el jugador confirma, la partida termina en ese momento. Las IAs no votan.

#### Scenario: Confirmar
- **WHEN** el jugador elige «Terminar partida» y confirma
- **THEN** aparece la pantalla final con el ganador según el marcador y la nota de que la partida se terminó antes

#### Scenario: Cancelar
- **WHEN** el jugador elige «Terminar partida» y cancela
- **THEN** la partida sigue donde estaba

### Requirement: Pantalla final de una partida terminada antes
La pantalla final MUST decir que la partida se terminó antes de tiempo. MUST mostrar el marcador con el que se decidió y el ganador o el empate. La revancha y la vuelta al menú MUST funcionar como en cualquier otra partida.

#### Scenario: Nota en la pantalla final
- **WHEN** termina una partida antes de tiempo
- **THEN** la pantalla final muestra «Partida terminada antes de tiempo» y el marcador de cada bando
