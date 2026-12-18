## ADDED Requirements

### Requirement: IA de la Garrafina nivel básico
La IA básica de la Garrafina MUST elegir entre sus jugadas con estas preferencias:
- soltar las fichas de más puntos;
- dejar en su brazo un extremo con el que le quedan fichas, para no tener que pasar;
- poner en el brazo libre del vecino cuando no puede poner en el suyo, en lugar de pasar.

Con el trueque, MUST cambiar sus fichas por el montón cuando no tiene ninguna ficha con el número del doble central y su brazo sigue vacío, y quedarse con las suyas en otro caso.

#### Scenario: Suelta la pesada
- **WHEN** la IA puede poner en su brazo el 6-5 o el 6-1, y nada más las distingue
- **THEN** pone el 6-5

#### Scenario: Cambia si no puede empezar su brazo
- **WHEN** con el trueque, la IA puede cambiar, su brazo está vacío y no tiene ninguna ficha con el número del doble central
- **THEN** cambia sus fichas por el montón

#### Scenario: Garrafina contra el azar
- **WHEN** la IA básica juega 200 partidas a 3 contra la IA aleatoria
- **THEN** gana claramente más de las que le corresponderían
