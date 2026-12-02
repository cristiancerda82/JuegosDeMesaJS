## ADDED Requirements

### Requirement: Partidas terminadas antes en las estadísticas
Una partida terminada antes de tiempo MUST registrarse una sola vez, pero aparte. Para cada juego se MUST llevar un contador de partidas terminadas antes, separado de las partidas jugadas, ganadas, empatadas y perdidas.
- MUST NOT sumar a las partidas jugadas, ganadas, empatadas o perdidas.
- MUST NOT cambiar la racha actual ni la mejor racha.
- MUST NOT contar para los récords.

La pantalla de estadísticas MUST mostrar ese contador junto a los demás datos del juego. Las estadísticas guardadas antes de existir el contador MUST seguir leyéndose, con el contador a 0, y borrar las estadísticas también lo pone a 0.

#### Scenario: Terminar antes no toca la racha
- **WHEN** el jugador, con una racha de 2 victorias en la Escoba, termina antes una partida en la que va por delante
- **THEN** las partidas terminadas antes de la Escoba pasan de 0 a 1, y las jugadas, las ganadas y la racha no cambian

#### Scenario: Estadísticas anteriores
- **WHEN** el almacenamiento tiene estadísticas guardadas sin el contador de partidas terminadas antes
- **THEN** se leen igual y el contador de cada juego es 0
