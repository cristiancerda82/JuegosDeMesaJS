## ADDED Requirements

### Requirement: El tablero plano de RealChess3d
El catálogo de RealChess3d SHALL tener el juego `plano`, con la variante en la configuración. Valen todas las variantes del tablero plano salvo Ajedrez Kung Fu. Una variante que no existe, o un handicap fuera de Ajedrez con Handicap, SHALL dar `config-invalida`. Sin variante, SHALL jugarse el Ajedrez Clásico.

#### Scenario: Una variante que no existe
- **WHEN** se crea una sala `plano` con `{ variante: 'DAMAS' }`
- **THEN** el servidor responde `config-invalida`

### Requirement: Los asientos del tablero plano son sus bandos
Una sala `plano` SHALL tener un asiento por bando de la variante, en su orden. Solo SHALL tener acciones legales el asiento del bando que decide el turno: el que controla al bando en turno (Chaturaji) o el bando en turno mismo. Las acciones legales y su efecto SHALL ser los del módulo de acciones de RealChess3d.

#### Scenario: Ajedrez para Cinco Jugadores
- **WHEN** se crea una sala de Ajedrez para Cinco Jugadores
- **THEN** tiene cinco asientos y solo el primero tiene acciones al empezar

### Requirement: Azar reproducible del tablero plano
Lo que sortea una variante (la posición, el reparto, los dados) SHALL salir del generador de la partida, guardado en su estado. Lo que sortea la CPU SHALL salir del generador de su IA. La misma semilla y las mismas acciones SHALL dar la misma partida.

#### Scenario: Chaturaji dos veces
- **WHEN** se juega dos veces Chaturaji con la CPU en todos los asientos y la misma semilla
- **THEN** las dos partidas tienen las mismas jugadas

### Requirement: El fin del tablero plano
La partida SHALL terminar cuando el motor la da por acabada. Gana el asiento del bando ganador y, en el ajedrez por equipos, también el de su aliado. Sin ganador, SHALL ser empate.

#### Scenario: Equipos
- **WHEN** gana Rojas en el Ajedrez para 4 Jugadores por Equipos
- **THEN** ganan los asientos de Rojas y Amarillas

### Requirement: Las salas abiertas de RealChess3d dicen su configuración
Las salas abiertas de RealChess3d SHALL incluir su configuración. Las de las demás apps SHALL NOT incluirla.

#### Scenario: Una sala de Shōgi abierta
- **WHEN** hay una sala `plano` de Shōgi esperando jugadores
- **THEN** la lista de salas abiertas de RealChess3d la muestra con `config: { variante: 'SHOGI' }`
