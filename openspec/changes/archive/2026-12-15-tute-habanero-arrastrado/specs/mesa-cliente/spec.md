## ADDED Requirements

### Requirement: Tute habanero y arrastrado en el cliente
**Opciones**, en local y al crear una sala en red:
- con 2 jugadores, la modalidad clásica (por defecto) o habanero;
- con 3 jugadores, la opción de jugadores MUST llamarse Tute arrastrado, la del cambio MUST ofrecer solo sí o no para el cambio del pinte, y la del sobrefallo libre MUST explicarlo como el contrafallo.

**Mesa:**
- MUST ofrecer el botón de cantar capote cuando es legal y avisar a los dos jugadores de quién lo ha cantado mientras dura la mano;
- con 3, MUST ofrecer el botón de cambiar el pinte cuando es legal.

**Resumen de la mano:** MUST decir si el ganador lo es por un capote hecho o por un capote fallido del rival.

**Guía del Tute:** MUST explicar el habanero (las obligaciones con baceta, sin tute y el capote) y el arrastrado (el cambio del pinte, las cuarenta antes que las veinte y el contrafallo), con un ejemplo de capote comprobado con el motor.

#### Scenario: Cantar capote en la mesa
- **WHEN** en una partida de Tute habanero se acaba el mazo y es el turno del jugador
- **THEN** ve el botón de capote y, al pulsarlo, la mesa muestra que ha cantado capote

#### Scenario: Cambiar el pinte en la mesa
- **WHEN** en un Tute de 3 el jugador tiene el 7 de triunfo en la primera baza
- **THEN** ve el botón de cambiar el pinte y, al pulsarlo, el pinte de la mesa pasa a ser el 7

#### Scenario: Las modalidades en la guía
- **WHEN** el jugador abre la guía del Tute
- **THEN** ve explicados el habanero con el capote y el arrastrado
