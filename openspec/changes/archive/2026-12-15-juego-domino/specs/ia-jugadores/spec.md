## ADDED Requirements

### Requirement: IA del Dominó nivel básico
La IA básica del Dominó MUST elegir entre sus jugadas con estas preferencias:
- soltar los dobles y las fichas de más puntos;
- quedarse con fichas de números variados, para tener respuesta en los turnos siguientes;
- dejar en los extremos números que el jugador siguiente (si es rival) no tiene;
- en parejas, no dejar números que su compañero no tiene.

Si no puede poner, MUST robar o pasar.

#### Scenario: Suelta el doble
- **WHEN** la IA puede poner el doble cinco o el 0-1 en el mismo extremo y nada más las distingue
- **THEN** pone el doble cinco

#### Scenario: Ahoga al rival
- **WHEN** la IA puede dejar en un extremo un 4 o un 6, y se sabe que el rival siguiente no tiene cuatros
- **THEN** deja el 4

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 200 partidas contra la IA aleatoria
- **THEN** gana claramente más de las que le corresponderían
