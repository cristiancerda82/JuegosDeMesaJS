## ADDED Requirements

### Requirement: La lista solo muestra jugadores de la misma app
La lista de «Jugar en red» MUST mostrar solo a los jugadores de la misma app que quien la mira. Los de otra app MUST NOT aparecer, aunque estén conectados al mismo servidor.

#### Scenario: Jugador de otra app
- **WHEN** Ana abre «Jugar en red» en esta suite y Luis en RealChess3d
- **THEN** Ana no ve a Luis en su lista, ni Luis a Ana

### Requirement: Avisos solo dentro de la misma app
Las invitaciones y las peticiones de partida MUST cruzar solo entre jugadores de la misma app. Una invitación o una petición a un jugador de otra app MUST rechazarse con `jugador-no-disponible`, como si ese jugador no estuviera en la lista.

#### Scenario: Invitar a un jugador de otra app
- **WHEN** un jugador de RealChess3d manda una invitación con el identificador de un jugador de esta suite
- **THEN** recibe el error `jugador-no-disponible` y el otro jugador no recibe ningún aviso
