## ADDED Requirements

### Requirement: IA del Matador nivel básico
La IA básica del Matador MUST elegir entre sus jugadas con estas preferencias:
- soltar las fichas de más puntos;
- guardar las matadoras mientras tenga otra ficha que poner;
- dejar en los extremos números que el jugador siguiente no puede cubrir, como un 0;
- con una matadora, dejar abierto el número que le conviene a ella.

MUST robar solo cuando no puede poner, y pasar cuando tampoco puede robar.

#### Scenario: Guarda la matadora
- **WHEN** la IA puede poner el 6-1 o el 2-4 y nada más las distingue
- **THEN** pone el 2-4

#### Scenario: Cierra con un blanco
- **WHEN** la IA puede dejar en un extremo un 0 o un 3, y el rival siguiente no ha mostrado matadoras
- **THEN** deja el 0

#### Scenario: Matador contra el azar
- **WHEN** la IA básica juega 200 partidas a 2 contra la IA aleatoria, con doble 6 y con doble 9
- **THEN** gana claramente más de las que le corresponderían
