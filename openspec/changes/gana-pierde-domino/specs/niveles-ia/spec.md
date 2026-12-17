## ADDED Requirements

### Requirement: IA difícil del Dominó en el Gana-pierde
En el Gana-pierde, la IA difícil del Dominó MUST valorar cada simulación al revés que en la clásica:
- con la mano terminada, por los puntos que gana o pierde frente al ganador de la mano;
- sin terminar la mano, por cuántos puntos más que los demás le quedan en la mano.

La reconstrucción MUST ser la misma que en la clásica.

#### Scenario: Difícil en Gana-pierde
- **WHEN** la IA difícil juega a 3 en Gana-pierde contra dos IA normales, rotando los asientos
- **THEN** gana más partidas de las que le corresponderían
