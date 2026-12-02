## ADDED Requirements

### Requirement: Votación para terminar antes en red
En una sala empezada cuyo juego admite terminar antes, cualquier jugador humano conectado MUST poder proponer terminar la partida. La votación es así:
- **Quién vota:** los jugadores humanos conectados en el momento de la propuesta. Quien propone cuenta como voto a favor. Las IAs y los asientos de jugadores desconectados no votan.
- **Unanimidad:** la partida MUST terminar, con el resultado anticipado, en cuanto todos los que votan han aceptado. Si alguien rechaza, la votación MUST terminar sin cambios.
- **Un solo humano:** si quien propone es el único humano conectado, la partida termina al proponer.
- **Caducidad:** una votación sin respuesta de todos MUST caducar a los 60 segundos, sin cambios.
- **Desconexión:** si un votante se desconecta durante la votación, su voto deja de hacer falta.
- **Pausa:** mientras dura la votación, la IA MUST esperar, como en las pausas de la partida en red.
- **Límites:** solo puede haber una votación abierta a la vez. Un jugador cuya propuesta fue rechazada o caducó MUST NOT poder proponer de nuevo hasta pasado un minuto. El servidor MUST rechazar con un código de error las propuestas que no cumplan estas condiciones.
- **Lo que se ve:** todos los jugadores de la sala MUST ver la votación abierta, quién la propuso, quién ha aceptado y el marcador con el que se decidiría. Al terminar la votación, MUST ver si terminó la partida o se rechazó.

#### Scenario: Todos aceptan
- **WHEN** en una sala con tres humanos uno propone terminar y los otros dos aceptan
- **THEN** la partida termina con el resultado anticipado y todos ven la pantalla final

#### Scenario: Uno rechaza
- **WHEN** en una sala con dos humanos uno propone terminar y el otro rechaza
- **THEN** la partida sigue, los dos ven que se rechazó y quien propuso no puede proponer de nuevo durante un minuto

#### Scenario: Caduca
- **WHEN** nadie responde a una propuesta en 60 segundos
- **THEN** la votación se cierra sin terminar la partida

#### Scenario: Solo con la IA
- **WHEN** en una sala con un humano y tres IAs el humano propone terminar
- **THEN** la partida termina al proponer

#### Scenario: Juego sin marcador
- **WHEN** un jugador propone terminar en una sala de un juego que no admite terminar antes
- **THEN** el servidor rechaza la propuesta con un código de error
