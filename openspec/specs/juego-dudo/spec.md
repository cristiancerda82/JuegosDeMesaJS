# juego-dudo Specification

## Purpose

Las reglas del Dudo: el juego de dados de farol de 2 a 6 jugadores, con cinco dados bajo el cubilete, apuestas sobre los dados de toda la mesa con los ases de comodín, dudar y calzar, el palafico y la eliminación de quien se queda sin dados.

## Requirements

### Requirement: Dados y jugadores del Dudo
El Dudo MUST jugarse con dados de seis caras, cinco por jugador al empezar, entre 2 y 6 jugadores (4 por defecto), cada uno por su cuenta. Los dados MUST salir del azar de la partida, así que la misma semilla con las mismas jugadas da los mismos dados. La partida MUST validar al crearse el número de jugadores y la opción de calzar.

#### Scenario: Siete jugadores
- **WHEN** se crea una partida de Dudo con 7 jugadores
- **THEN** la creación falla con un error

#### Scenario: Misma semilla, mismos dados
- **WHEN** se juegan dos partidas con la misma semilla y las mismas jugadas
- **THEN** salen los mismos dados

### Requirement: La ronda del Dudo
Al empezar cada ronda, todos los que conservan dados MUST tirarlos a la vez. Juegan por turnos en el orden de los asientos, saltando a los eliminados, empezando por quien abre: en la primera ronda, el primer asiento. Quien abre MUST apostar; los demás, en su turno, MUST subir la apuesta anterior o dudar de ella (o calzarla, con la opción).

#### Scenario: Quien abre apuesta
- **WHEN** empieza una ronda
- **THEN** las jugadas de quien abre son solo apuestas, y no puede dudar ni calzar

### Requirement: Apuestas del Dudo
Una apuesta MUST decir una cantidad, de 1 al total de dados en la mesa, y un número del 1 (as) al 6. Para subir MUST apostarse más dados del mismo número, o los mismos o más de un número mayor que no sea el as. Pasar a ases MUST pedir al menos la mitad de la cantidad, redondeando hacia arriba; volver de ases a otro número, al menos el doble más uno; de ases a ases, más cantidad. Quien abre MUST NOT empezar con ases, salvo en la ronda palafico.

#### Scenario: Subir el número
- **WHEN** la apuesta es cuatro cincos
- **THEN** cuatro seises o cinco treses son legales, y cuatro treses no

#### Scenario: Pasar a ases
- **WHEN** la apuesta es cinco cuatros
- **THEN** tres ases es legal y dos ases no

#### Scenario: Volver de ases
- **WHEN** la apuesta es tres ases
- **THEN** siete doses es legal y seis seises no

### Requirement: Ases comodín en el Dudo
Al contar los dados de una apuesta, cada as MUST contar también para el número apostado, salvo cuando se apuesta a ases o en la ronda palafico.

#### Scenario: Contar con comodín
- **WHEN** se cuentan los cuatros y en la mesa hay tres cuatros y dos ases
- **THEN** hay cinco cuatros

### Requirement: Dudar en el Dudo
Al dudar, se MUST descubrir los dados de todos y contar los del número apostado. Si hay al menos los apostados, MUST perder un dado quien duda; si no, quien apostó. Quien pierde el dado MUST abrir la ronda siguiente.

#### Scenario: La apuesta era buena
- **WHEN** alguien duda de cinco cuatros y hay seis cuatros contando los ases
- **THEN** pierde un dado quien dudó y abre él la ronda siguiente

#### Scenario: La apuesta era falsa
- **WHEN** alguien duda de cinco cuatros y hay cuatro
- **THEN** pierde un dado quien apostó

### Requirement: Calzar en el Dudo
Con la opción de calzar (desactivada por defecto), en su turno, si hay una apuesta, un jugador MAY calzar en lugar de subir o dudar. Se MUST descubrir y contar como al dudar. Si hay exactamente los apostados, quien calza MUST recuperar un dado, hasta un máximo de cinco; si no, MUST perder uno. En los dos casos MUST abrir él la ronda siguiente.

#### Scenario: Calza y acierta
- **WHEN** un jugador con tres dados calza cinco cuatros y hay exactamente cinco
- **THEN** pasa a tener cuatro dados y abre la ronda siguiente

#### Scenario: Calzar desactivado
- **WHEN** se juega sin la opción de calzar
- **THEN** calzar nunca es una jugada legal

### Requirement: Ronda palafico del Dudo
La primera vez que un jugador se queda con un solo dado, la ronda siguiente MUST ser palafico: la abre él y MAY empezar con ases, los ases no son comodín y todas las apuestas de la ronda MUST ser del número con el que abrió, solo subiendo la cantidad. A un mismo jugador solo le MUST tocar una ronda palafico en la partida.

#### Scenario: Palafico con número fijo
- **WHEN** en una ronda palafico quien abre apuesta dos treses
- **THEN** los demás solo pueden apostar tres o más treses, dudar o calzar

#### Scenario: Una sola vez
- **WHEN** un jugador que ya tuvo su palafico recupera un dado calzando y vuelve a quedarse con uno
- **THEN** la ronda siguiente es normal

### Requirement: Eliminación y fin de la partida del Dudo
Quien pierde su último dado MUST quedar fuera de la partida, y la ronda siguiente MUST abrirla el siguiente a su izquierda que conserve dados. La partida MUST terminar cuando solo un jugador conserva dados, y lo gana él; los demás quedan clasificados por el orden en que se quedaron fuera, mejor cuanto más tarde.

#### Scenario: Pierde el último dado
- **WHEN** el asiento 1 pierde su último dado y el asiento 2 sigue en juego
- **THEN** el asiento 1 queda fuera y el 2 abre la ronda siguiente

#### Scenario: Gana el último
- **WHEN** a 2 jugadores uno pierde su último dado
- **THEN** la partida termina y la gana el otro

### Requirement: Vista del Dudo
La vista de cada asiento MUST incluir sus propios dados, cuántos dados tiene cada uno, las apuestas de la ronda, si es palafico y el resultado de cada ronda terminada, con los dados de todos descubiertos. MUST NOT incluir los dados de los demás en la ronda en curso; la vista sin asiento no incluye los de nadie.

#### Scenario: Los dados de los demás están ocultos
- **WHEN** se pide la vista de un asiento durante una ronda
- **THEN** incluye sus dados y cuántos tiene cada rival, pero no sus valores

#### Scenario: Se descubren al dudar
- **WHEN** termina una ronda porque alguien duda
- **THEN** el resultado de la ronda, visible para todos, tiene los dados de todos, la apuesta, cuántos había y quién perdió el dado
