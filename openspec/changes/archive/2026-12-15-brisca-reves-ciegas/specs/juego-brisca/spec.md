## ADDED Requirements

### Requirement: Brisca al revés
La configuración de la Brisca MUST admitir la opción «al revés», desactivada por defecto. Con ella, la mano MUST ganarla el bando que menos tantos se lleva en sus bazas, y con 2 bandos empatados a 60 la mano es nula. Todo lo demás MUST jugarse igual: la baraja, el reparto, el robo, la muestra y su cambio, el arrastre final, las parejas y las manos de la partida. Sin la opción, la Brisca MUST jugarse como hasta ahora.

#### Scenario: Gana quien menos se lleva
- **WHEN** una mano de Brisca al revés de 2 jugadores termina con 45 tantos para el asiento 0 y 75 para el 1
- **THEN** la mano la gana el asiento 0

#### Scenario: Al revés a tres
- **WHEN** una mano de Brisca al revés de 3 jugadores termina con 30, 30 y 60 tantos
- **THEN** la mano no tiene ganador, porque el mínimo está empatado

#### Scenario: Partidas antiguas
- **WHEN** se crea una partida de Brisca sin las opciones nuevas
- **THEN** su configuración y su juego son los de siempre

### Requirement: Brisca a ciegas
La configuración de la Brisca MUST admitir la opción «a ciegas», desactivada por defecto y combinable con «al revés». Con ella:
- **Jugar:** cada jugador MUST echar una de sus cartas por su posición en la mano, sin conocerla; la carta se descubre al jugarla y la baza se resuelve como siempre.
- **Vista:** la vista de cada jugador MUST no incluir sus propias cartas, solo cuántas tiene, y las acciones legales MUST no incluir ninguna carta.
- **Sin elección:** no hay cambio de la muestra, ni arrastre final, ni señas: la opción los desactiva al crear la partida.

#### Scenario: Echar una carta a ciegas
- **WHEN** en una Brisca a ciegas le toca a un jugador con 3 cartas
- **THEN** sus acciones legales son jugar la posición 0, 1 o 2, y al jugar una la carta de esa posición pasa a la mesa

#### Scenario: Nadie ve su mano
- **WHEN** se pide la vista de un jugador en una Brisca a ciegas
- **THEN** no contiene ninguna de sus cartas, y sí cuántas tiene, la muestra, la mesa y las bazas

#### Scenario: Sin cambio de muestra ni arrastre
- **WHEN** se crea una Brisca a ciegas con el cambio de la muestra libre y el arrastre final
- **THEN** la partida se juega sin cambio de la muestra y sin arrastre
