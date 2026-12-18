# juego-generala Specification

## Purpose
TBD - created by archiving change juego-generala. Update Purpose after archive.

## Requirements

### Requirement: Tiradas y dados guardados en la Generala
La Generala MUST jugarse con 5 dados de seis caras, entre 2 y 4 jugadores, por turnos y empezando por el primer asiento. Los dados MUST salir del azar de la partida, así que la misma semilla con las mismas jugadas da los mismos dados. En su turno, el jugador MUST tirar primero los 5 dados y, después, MAY volver a tirar hasta completar 3 tiradas, eligiendo en cada una qué dados guarda; los guardados conservan su valor y los demás se tiran de nuevo.

#### Scenario: Primera tirada
- **WHEN** empieza el turno de un jugador
- **THEN** su única jugada es tirar los cinco dados

#### Scenario: Guardar dados
- **WHEN** el jugador guarda los dados 1 y 3 y vuelve a tirar
- **THEN** esos dos dados conservan su valor y los otros tres se tiran de nuevo

#### Scenario: Tres tiradas como mucho
- **WHEN** el jugador ya ha tirado tres veces
- **THEN** solo puede apuntar en una casilla libre

### Requirement: Casillas y puntos de la Generala
Con las reglas de la Generala, cada jugador MUST tener una hoja con 11 casillas; con las del Yacht, con las 12 de su requisito. Tras cualquier tirada el jugador MAY apuntar el resultado en una casilla libre; tras la tercera, MUST hacerlo. Apuntar termina el turno. Con las reglas de la Generala, las casillas valen:
- **del 1 al 6:** la suma de los dados con ese número;
- **escalera** (1-2-3-4-5 o 2-3-4-5-6): 20 puntos;
- **full** (tres dados iguales y otros dos iguales entre sí): 30 puntos;
- **póker** (al menos cuatro dados iguales): 40 puntos;
- **generala** (cinco iguales): 50 puntos;
- **doble generala** (cinco iguales cuando la generala ya está apuntada con 50 puntos): 100 puntos.

Si los dados no forman la jugada de la casilla, apuntar en ella vale 0: es tachar. La doble generala solo puede valer 100 si la generala ya vale 50; si la generala está tachada, la doble generala solo puede tacharse.

#### Scenario: Apuntar un número
- **WHEN** los dados son 4, 4, 4, 2 y 6 y el jugador apunta en el 4
- **THEN** se apuntan 12 puntos

#### Scenario: Tachar
- **WHEN** los dados no forman un full y el jugador apunta en el full
- **THEN** se apuntan 0 puntos en el full

#### Scenario: Doble generala
- **WHEN** el jugador tiene la generala apuntada con 50 y saca cinco iguales
- **THEN** puede apuntar 100 en la doble generala

### Requirement: Jugadas servidas en la Generala
Con las reglas de la Generala, una escalera, un full o un póker conseguidos en la primera tirada del turno (servidos) MUST valer 5 puntos más: 25, 35 y 45. Con la opción «generala servida gana» activada (por defecto), una generala servida MUST ganar la partida en el acto para quien la saca, si su casilla de generala está libre. Sin la opción, una generala servida vale 50 como cualquier otra. Con las reglas del Yacht no hay jugadas servidas: lo que sale en la primera tirada MUST valer lo mismo que en las demás, y la opción «generala servida gana» no se aplica.

#### Scenario: Full servido
- **WHEN** el jugador saca un full en la primera tirada y lo apunta
- **THEN** se apuntan 35 puntos

#### Scenario: Generala servida
- **WHEN** con la opción activada el jugador saca cinco iguales en la primera tirada y su generala está libre
- **THEN** gana la partida en el acto

#### Scenario: Yacht en la primera tirada
- **WHEN** con el Yacht el jugador saca cinco iguales en la primera tirada y apunta en el Yacht
- **THEN** se apuntan 50 puntos y la partida sigue

### Requirement: Fin de la partida de Generala
La partida MUST terminar cuando todos los jugadores han llenado todas las casillas de su hoja (11 con la Generala, 12 con el Yacht), o en el acto con una generala servida. Gana quien suma más puntos; si varios empatan en lo más alto, ganan todos ellos, y si empatan todos, la partida es un empate.

#### Scenario: Gana el que más suma
- **WHEN** los dos jugadores llenan su hoja con 210 y 185 puntos
- **THEN** la partida termina y gana el de 210

#### Scenario: Fin del Yacht
- **WHEN** con el Yacht los dos jugadores han apuntado en sus 12 casillas
- **THEN** la partida termina

### Requirement: Vista de la Generala
La vista MUST ser la misma para todos los jugadores y para un espectador, porque no hay nada oculto salvo los dados que aún no se han tirado. MUST incluir:
- los dados y cuáles están guardados;
- las tiradas hechas en el turno;
- a quién le toca;
- la hoja de cada jugador;
- la última jugada;
- si la partida la ganó una generala servida.

MUST NOT incluir el azar de la partida, para que nadie pueda saber los dados que van a salir.

#### Scenario: Sin el azar
- **WHEN** cualquier jugador pide su vista
- **THEN** ve los dados y las hojas de todos, pero no el estado del azar

### Requirement: Reglas del Yacht
La Generala MUST tener la opción «reglas»: `generala` (por defecto) o `yacht`. Una partida o una sala sin la opción MUST jugarse con las reglas de la Generala. Con el Yacht, los dados, las tiradas, los jugadores y los turnos MUST ser los de la Generala, y la hoja de cada jugador MUST tener 12 casillas que valen:
- **del 1 al 6:** la suma de los dados con ese número;
- **full** (tres dados iguales y otros dos iguales entre sí): la suma de los cinco dados;
- **póker** (al menos cuatro dados iguales): la suma de los cuatro iguales;
- **escalera menor** (1-2-3-4-5): 30 puntos;
- **escalera mayor** (2-3-4-5-6): 30 puntos;
- **a elegir:** la suma de los cinco dados, formen lo que formen;
- **Yacht** (cinco iguales): 50 puntos.

Si los dados no forman la jugada de la casilla, apuntar en ella vale 0: es tachar. No hay bono: el total MUST ser la suma de las casillas.

#### Scenario: Sin la opción
- **WHEN** se crea una partida de Generala sin la opción «reglas»
- **THEN** la hoja de cada jugador tiene las 11 casillas de la Generala

#### Scenario: Full del Yacht
- **WHEN** con el Yacht los dados son 6, 6, 6, 2 y 2 y el jugador apunta en el full
- **THEN** se apuntan 22 puntos

#### Scenario: Póker del Yacht
- **WHEN** con el Yacht los dados son 5, 5, 5, 5 y 3 y el jugador apunta en el póker
- **THEN** se apuntan 20 puntos

#### Scenario: Cinco iguales en el póker
- **WHEN** con el Yacht los dados son 4, 4, 4, 4 y 4 y el jugador apunta en el póker
- **THEN** se apuntan 16 puntos

#### Scenario: Las escaleras del Yacht
- **WHEN** con el Yacht los dados son 2, 3, 4, 5 y 6
- **THEN** valen 30 en la escalera mayor y 0 en la escalera menor

#### Scenario: A elegir
- **WHEN** con el Yacht los dados son 6, 5, 3, 2 y 1 y el jugador apunta en «a elegir»
- **THEN** se apuntan 17 puntos
