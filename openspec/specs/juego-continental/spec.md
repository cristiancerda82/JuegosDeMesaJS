# juego-continental Specification

## Purpose
TBD - created by archiving change juego-continental. Update Purpose after archive.

## Requirements

### Requirement: Cartas y combinaciones del Continental
El Continental MUST jugarse con dos barajas francesas de 52 cartas y 4 comodines hasta 4 jugadores, y con tres barajas y 6 comodines con 5 o 6 jugadores. Hay dos combinaciones:
- **Trío:** 3 o más cartas del mismo número, de cualquier palo.
- **Escalera:** 4 o más cartas seguidas del mismo palo. El As puede ir delante del 2, detrás del Rey o, en las reglas Continental, entre el Rey y el 2.

Un comodín MUST poder sustituir a cualquier carta, salvo que una combinación no puede tener solo comodines y que en una escalera no puede haber dos comodines seguidos.

#### Scenario: Escalera que pasa por el As
- **WHEN** con las reglas Continental un jugador tiene Q, K, As y 2 de corazones
- **THEN** forman una escalera válida

#### Scenario: Dos comodines seguidos
- **WHEN** una escalera tendría dos comodines seguidos
- **THEN** no es válida

### Requirement: Contratos y reparto del Continental
La partida MUST tener siete manos, cada una con su contrato, y en cada mano se reparten estas cartas a cada jugador:

| Mano | Contrato | Cartas |
|---|---|---|
| 1 | dos tríos | 7 |
| 2 | trío y escalera | 8 |
| 3 | dos escaleras | 9 |
| 4 | tres tríos | 10 |
| 5 | dos tríos y escalera | 11 |
| 6 | trío y dos escaleras | 12 |
| 7 | tres escaleras | 13 |

Tras repartir, MUST quedar el resto como mazo boca abajo y una carta boca arriba que empieza el pozo. El reparto MUST pasar al siguiente jugador en cada mano, y empieza a jugar el de su derecha. El orden de las cartas MUST salir del azar de la partida.

#### Scenario: Primera mano
- **WHEN** empieza una partida de Continental a 4
- **THEN** cada jugador tiene 7 cartas, el contrato es dos tríos y hay una carta en el pozo

### Requirement: Turno, bajarse y colocar en el Continental
En su turno, el jugador MUST robar la carta de arriba del mazo o llevarse la del pozo, y terminar descartando una carta en el pozo.
- **Bajarse:** antes de descartar, si tiene las combinaciones del contrato de la mano, MUST poder bajarlas a la mesa, exactamente esas (un trío o una escalera por cada uno del contrato, con las cartas que quiera en cada uno).
- **Colocar:** el jugador que ya se ha bajado, en sus turnos siguientes, MUST poder colocar cartas de su mano en cualquier combinación de la mesa, propia o ajena, siempre que siga siendo válida.
- **Cambiar un comodín:** MUST poder cambiar el comodín de una escalera de la mesa por la carta que sustituye; el comodín pasa a su mano.
- **Antes de bajarse:** no se puede colocar ni cambiar comodines.
- **Si se acaba el mazo:** se rehace con el pozo, salvo su carta de arriba.

#### Scenario: Bajarse con el contrato
- **WHEN** en la primera mano un jugador tiene dos tríos
- **THEN** puede bajarlos y después descartar

#### Scenario: Colocar en una combinación ajena
- **WHEN** un jugador que ya se bajó tiene el 9 de picas y en la mesa hay una escalera 5-6-7-8 de picas de otro jugador
- **THEN** puede colocar el 9 en esa escalera

#### Scenario: Sin bajarse no se coloca
- **WHEN** un jugador no se ha bajado
- **THEN** no puede colocar cartas en las combinaciones de la mesa

### Requirement: Robar de contra en el Continental
Cuando el jugador al que le toca roba del mazo y deja el descarte, los demás jugadores que aún no se han bajado, por orden de juego a partir del siguiente, MUST poder comprarlo de contra, incluido el que lo descartó. Quien lo compra se lleva además la carta de arriba del mazo como castigo y no descarta. Cada jugador MUST poder comprar de contra como mucho tres veces por mano. Una vez comprado, los siguientes ya no pueden.

#### Scenario: Comprar de contra
- **WHEN** el jugador al que le toca roba del mazo y el siguiente compra el descarte
- **THEN** el siguiente se lleva el descarte y una carta del mazo, y el turno sigue con el que robó

#### Scenario: Ya bajado no compra
- **WHEN** un jugador ya se ha bajado
- **THEN** no puede comprar de contra

#### Scenario: Límite de compras
- **WHEN** un jugador ya ha comprado de contra tres veces en la mano
- **THEN** no puede volver a comprar en esa mano

### Requirement: Cerrar y puntuar en el Continental
Cierra la mano quien se queda sin cartas, descartando la última o colocándolas todas. Los demás MUST apuntarse lo que valen las cartas de su mano, aunque formen combinaciones: comodín 50, As 20, figuras 10 y los números su valor. Quien se baja y cierra en el mismo turno MUST apuntarse −10; quien cierra habiéndose bajado antes, 0. Tras la última mano, MUST ganar quien tenga menos puntos, y los puntos de cada jugador son los acumulados.

#### Scenario: Cierre en el mismo turno
- **WHEN** un jugador se baja con todas sus cartas menos una y la descarta
- **THEN** cierra con −10 y los demás se apuntan sus cartas

#### Scenario: Fin de la partida
- **WHEN** termina la séptima mano
- **THEN** gana el jugador con menos puntos acumulados

### Requirement: Reglas Carioca
Con la opción Carioca, la partida MUST tener ocho rondas de 12 cartas cada una, con estos contratos:
1. dos tríos;
2. trío y escalera;
3. dos escaleras;
4. tres tríos;
5. dos tríos y escalera;
6. trío y dos escaleras;
7. tres escaleras;
8. cuatro tríos.

Además, MUST cambiar dos cosas: el comodín vale 30, y el As no puede ir entre el Rey y el 2. El resto de reglas son las del Continental.

#### Scenario: Ronda del Carioca
- **WHEN** empieza una partida con la opción Carioca
- **THEN** cada jugador tiene 12 cartas y el contrato es dos tríos

#### Scenario: El As en el Carioca
- **WHEN** con la opción Carioca un jugador tiene Q, K, As y 2 de corazones
- **THEN** no forman escalera

### Requirement: Vista del Continental
Cada jugador MUST ver solo sus cartas, el número de cartas de los demás, las combinaciones bajadas de todos, la carta de arriba del pozo, las cartas que quedan en el mazo, el contrato y la mano en curso, las compras de contra que le quedan a cada uno y el marcador de todas las manos jugadas. Las cartas de los rivales y el orden del mazo MUST quedar ocultos.

#### Scenario: Cartas ocultas
- **WHEN** un jugador mira la vista
- **THEN** no aparecen las cartas de la mano de los rivales ni las del mazo
