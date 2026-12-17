## ADDED Requirements

### Requirement: Dudo en la suite
El menú MUST incluir el Dudo en la familia «Dados». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA y el modo asistido;
- los jugadores, de 2 a 6;
- calzar.

El buscador MUST encontrarlo también por «Dados mentirosos» y «Liar's dice». Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Dudo
- **WHEN** el jugador elige el Dudo y empieza con las opciones por defecto
- **THEN** se abre su mesa con 4 jugadores, cinco dados cada uno, y le toca abrir

### Requirement: Mesa del Dudo
La mesa MUST mostrar:
- los dados propios;
- el cubilete de cada rival con cuántos dados le quedan, y los eliminados marcados;
- la apuesta en curso, quién la hizo y las anteriores de la ronda;
- el total de dados en la mesa;
- el aviso de la ronda palafico;
- a quién le toca y lo que hace cada rival.

Debe caber en 360 × 640.

#### Scenario: La mesa en el móvil
- **WHEN** se juega a 6 en una pantalla de 360 × 640
- **THEN** los dados propios, los cubiletes, la apuesta y los botones caben sin desplazar la página a lo ancho

### Requirement: Jugadas en la mesa del Dudo
La mesa MUST tener un selector de cantidad y número que empieza en la apuesta legal más baja que no es a ases (o a ases, si no hay otra) y solo deja elegir apuestas legales, un botón para apostar, otro para dudar y, con la opción, otro para calzar, cada uno activo solo cuando es legal.

#### Scenario: Apostar
- **WHEN** el jugador elige cinco seises y pulsa «Apostar»
- **THEN** su apuesta pasa a ser la apuesta en curso y le toca al siguiente

#### Scenario: Solo apuestas legales
- **WHEN** la apuesta en curso es cuatro cincos
- **THEN** el selector no deja apostar cuatro treses

### Requirement: Resumen de la ronda del Dudo
Al terminar cada ronda MUST salir un resumen con los dados de todos descubiertos, los que cuentan para la apuesta marcados, la apuesta, cuántos había, quién dudó o calzó y quién perdió o ganó un dado, sin dejar jugar la siguiente hasta cerrarlo.

#### Scenario: Resumen tras dudar
- **WHEN** el jugador duda y termina la ronda
- **THEN** sale el resumen con los dados de todos, cuántos había del número y quién pierde el dado
