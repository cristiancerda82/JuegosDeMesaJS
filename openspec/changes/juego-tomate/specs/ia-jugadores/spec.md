## ADDED Requirements

### Requirement: IA del Tomate nivel básico
La IA básica del Tomate MUST decidir con sus cartas:
- **Tomar la muestra:** la toma si es un As o un Tres; al descartarse, suelta su carta más floja.
- **Jugar o pasar:** juega si espera hacer al menos una baza, con la estimación de bazas del Julepe; si tomó la muestra, juega por obligación.
- **La baceta:** para la mesa la toma siempre, porque no arriesga nada; para sí, solo si le quedan fichas para pagar tres tomates.
- **Las bazas:** juega como la IA básica del Julepe: gana cada baza que puede con la carta más barata y, si no puede ganarla, entrega la peor.

#### Scenario: Juega con un triunfo alto
- **WHEN** la IA tiene el As del palo del triunfo
- **THEN** juega la mano

#### Scenario: Toma la baceta para la mesa
- **WHEN** con la baceta para la mesa juega uno solo y le toca a la IA decidir si la toma
- **THEN** la toma

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 100 partidas de 5 jugadores contra jugadores que eligen acciones legales al azar
- **THEN** gana claramente más de las que le corresponderían si todos fueran iguales
