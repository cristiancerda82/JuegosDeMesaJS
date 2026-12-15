## ADDED Requirements

### Requirement: IA del Tamalou nivel básico
La IA básica del Tamalou MUST recordar lo que le enseña su vista: sus cartas conocidas, las que ha espiado y las que están boca arriba. Las cartas que no conoce MUST valorarlas por la media de las que aún no ha visto. Con eso MUST decidir:
- **Robar o tomar del pozo:** toma la carta del pozo si es baja y más baja que la peor carta de su fila; si no, roba del mazo.
- **Con la carta robada:** la cambia por la peor carta de su fila si es más baja; si no, la descarta y usa su poder.
- **Los poderes:**
  - mira una carta propia que no conoce;
  - espía una carta que no conoce del rival que parece ir mejor;
  - cambia su carta conocida más alta por una carta conocida más baja de un rival, y si no tiene ninguna así, no cambia.
- **Igualar:** solo con cartas que conoce y del mismo número que la de arriba del pozo.
- **Cantar:** cuando su suma estimada es baja y menor que la que estima de cada rival.

#### Scenario: Cambia la carta alta
- **WHEN** la IA conoce una K en su fila y roba un 2
- **THEN** cambia el 2 por la K

#### Scenario: No iguala a ciegas
- **WHEN** se descarta un 6 y la IA no sabe de ninguna carta suya que sea un 6
- **THEN** pasa

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 100 partidas contra jugadores aleatorios
- **THEN** gana la gran mayoría
