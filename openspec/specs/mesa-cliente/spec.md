# mesa-cliente Specification

## Purpose
Define el cliente 2D de la suite: el menú para elegir juego, la mesa donde se juega y cómo interactúa el jugador con las cartas en escritorio y en móvil, sin depender de la red en modo local.

## Requirements

### Requirement: Menú de la suite
El cliente MUST mostrar un menú desde el que el jugador llega a todos los juegos disponibles, organizados por familias (ver la capacidad `menu-juegos`). Desde el menú, el jugador MUST poder abrir las opciones de cada juego y empezar una partida nueva.

#### Scenario: Elegir juego
- **WHEN** el jugador abre la aplicación
- **THEN** ve el menú con las familias de juegos y, a través de ellas, puede llegar a cualquier juego y empezarlo

#### Scenario: Opciones de partida
- **WHEN** el jugador prepara una partida de Brisca
- **THEN** puede elegir las variantes disponibles (número de jugadores, cambio de muestra, arrastre, número de manos) antes de empezar

### Requirement: Interacción con las cartas
El jugador MUST poder mover cartas arrastrándolas y también tocándolas (tocar la carta y luego el destino, o tocar la carta para que vaya a su destino obvio). Al empezar a mover una carta, el cliente MUST resaltar los destinos legales. Un movimiento ilegal MUST devolver la carta a su lugar sin cambiar el estado.

#### Scenario: Arrastre válido
- **WHEN** el jugador arrastra una carta a un destino legal
- **THEN** la carta queda en ese destino

#### Scenario: Movimiento ilegal
- **WHEN** el jugador suelta una carta en un destino no legal
- **THEN** la carta vuelve a su lugar con una animación y la partida no cambia

#### Scenario: Doble toque a la fundación
- **WHEN** en Klondike el jugador toca dos veces una carta que puede ir a una fundación
- **THEN** la carta se mueve a la fundación

### Requirement: Información visible en la mesa
El cliente MUST mostrar solo la información de la vista del jugador. En la Brisca muestra su mano, el dorso de las cartas rivales, la muestra, las cartas que quedan en el mazo, la baza en curso y de quién es el turno. En Klondike muestra los movimientos, el tiempo, y los botones de deshacer y de autocompletar cuando está disponible.

En los juegos que se juegan por vueltas (bazas, o jugadas que tienen que superar a la anterior), la mesa MUST mostrar a la vez todas las cartas jugadas en la vuelta en curso, cada una con su autor reconocible, sin que unas tapen el índice ni el palo de otras. Así el jugador puede ver qué carta va ganando y analizar su jugada. En el Culo y en el Big Two, la mesa MUST mostrar todas las jugadas de la vuelta, desde la que la abrió hasta la última, en orden y con el nombre de quien hizo cada una, no solo la que hay que superar. Cuando la vuelta se cierra (todos pasan o alguien limpia la mesa), sus cartas se retiran.

#### Scenario: Mano rival oculta
- **WHEN** se juega una partida de Brisca
- **THEN** las cartas del rival se ven boca abajo hasta que se juegan

#### Scenario: Vuelta del Culo
- **WHEN** en el Culo un rival abre con una pareja de 5, otro la supera con una pareja de 7 y le toca al jugador
- **THEN** en la mesa se ven la pareja de 5 y la pareja de 7, en orden y con su autor, y está claro que hay que superar la de 7

#### Scenario: Baza de seis jugadores
- **WHEN** en el Julepe con 6 jugadores ya han jugado 5 y le toca al jugador
- **THEN** se ven las 5 cartas jugadas con su índice y su palo legibles

### Requirement: Turnos de la IA
Las jugadas de la IA MUST mostrarse con una pausa y una animación para que el jugador pueda seguirlas. La duración de las pausas MUST depender de la velocidad elegida (requisito «Velocidad de las jugadas»). Mientras juega la IA, el jugador MUST NOT poder hacer acciones de juego, salvo en los juegos con acciones simultáneas en tiempo real, en los que el jugador y la IA actúan a la vez.

La última carta o jugada que ha hecho cada rival (IA o humano en red) en la vuelta en curso MUST quedar marcada en la mesa, con el nombre de quien la jugó, hasta que juega el siguiente. Así se distingue cuál acaba de llegar.

#### Scenario: Jugada de la IA
- **WHEN** es el turno de la IA
- **THEN** su carta se ve salir de su mano hacia la mesa tras una pausa, queda marcada con el nombre de quien la jugó, y el jugador no puede jugar hasta que termine

#### Scenario: Juego simultáneo
- **WHEN** en el Burro la IA está a punto de actuar
- **THEN** el jugador puede actuar igualmente, y vale la acción que llegue antes

### Requirement: Fin de partida
Al terminar una partida, el cliente MUST mostrar el resultado (en la Brisca, los puntos de cada jugador o pareja) y ofrecer jugar otra vez o volver al menú.

#### Scenario: Resultado de Brisca
- **WHEN** termina una mano de Brisca
- **THEN** se muestran los puntos de cada lado, el ganador o el empate, y las opciones de revancha y de volver al menú

### Requirement: Diseño adaptable
La mesa MUST ser usable desde 360 px de ancho en vertical hasta escritorio, sin scroll horizontal, con cartas legibles y objetivos táctiles cómodos.

#### Scenario: Móvil pequeño
- **WHEN** se abre una partida en una pantalla de 360 x 640 px
- **THEN** todas las zonas de juego se ven sin scroll horizontal y cada carta se identifica por palo y valor

### Requirement: Juego local sin red
En modo local, la partida MUST jugarse completa sin hacer ninguna petición de red después de cargar la aplicación.

#### Scenario: Sin conexión
- **WHEN** se corta la conexión después de cargar la aplicación
- **THEN** se puede empezar y terminar una partida de Klondike o de Brisca contra la IA

### Requirement: Retomar la partida
El cliente MUST guardar en el dispositivo la partida local en curso y ofrecer retomarla al volver a abrir la aplicación.

#### Scenario: Recargar la página
- **WHEN** el jugador recarga la aplicación a mitad de una partida
- **THEN** se le ofrece continuarla en el mismo punto

### Requirement: Idioma
Todos los textos del cliente MUST estar en español.

#### Scenario: Textos en español
- **WHEN** se recorren el menú, las opciones y una partida completa
- **THEN** todos los textos visibles están en español

### Requirement: Tute en la suite
El menú MUST incluir el Tute junto a Klondike y la Brisca. Sus opciones MUST permitir elegir el número de jugadores (2 o 4 en parejas), el cambio del 7 de triunfo, si hay que montar sobre el compañero y el número de manos, antes de empezar.

#### Scenario: Empezar una partida de Tute
- **WHEN** el jugador elige el Tute en el menú, ajusta las opciones y empieza
- **THEN** se abre la mesa del Tute con la configuración elegida

### Requirement: Cantar desde la mesa
Cuando cantar o cantar el tute sea una acción legal, la mesa MUST ofrecerla con un control que diga qué se canta (por ejemplo, "Cantar las 40 en oros"). Cada cante, propio o de la IA, MUST anunciarse a todos los jugadores mostrando quién canta, qué palo y cuántos puntos, y la mesa MUST mantener visible la lista de cantes de la mano.

#### Scenario: Cante de la IA
- **WHEN** la IA canta las 20 en espadas
- **THEN** la mesa muestra un aviso con el cante y el rey y el caballo de espadas, y el cante queda en la lista de cantes de la mano

### Requirement: Manos grandes en pantallas pequeñas
La mano propia MUST caber completa, con hasta 10 cartas, desde 360 px de ancho y sin scroll horizontal. Si hace falta, las cartas se solapan, pero el índice de cada una (valor y palo) MUST quedar a la vista y cada carta MUST poder elegirse con el dedo.

#### Scenario: Diez cartas en 360 px
- **WHEN** empieza una partida de Tute de 4 jugadores en una pantalla de 360 × 640 px
- **THEN** las 10 cartas de la mano se ven sin scroll horizontal y se identifica el valor y el palo de cada una

### Requirement: Guía de cada juego
Cada juego de la suite MUST tener una guía "¿Cómo se juega?" pensada para quien nunca lo jugó, que explique el objetivo, el valor de las cartas, cómo se juega una ronda o un movimiento y cómo se hacen las acciones en la mesa. La guía MUST poder abrirse desde las opciones del juego y durante la partida, y MUST poder cerrarse sin afectar a la partida.

La guía de cada juego MUST incluir ejemplos visuales con las cartas del tema elegido por el jugador, al menos uno por juego, en las secciones donde una regla se entiende mejor viéndola. Los ejemplos MUST ser de estos tipos, según lo que pida cada juego:
- **cartas:** una fila de cartas con una etiqueta por carta (su valor o su puesto) y, si procede, un resultado;
- **jugadas:** filas con nombre, ordenadas, como las manos del póker o las combinaciones que se bajan;
- **baza resuelta:** la carta de cada asiento, el palo de salida y el triunfo, con la carta ganadora resaltada y una frase que explica por qué gana;
- **antes y después:** dos estados pequeños de la mesa, con la carta que se mueve, se captura o se roba resaltada.

Lo que un ejemplo afirma MUST cumplir las reglas del juego tal como las aplica el motor: la jugada se llama como dice su etiqueta, la carta resaltada gana la baza, la captura y la combinación son válidas y el movimiento es legal. Cada ejemplo MUST tener una descripción en texto para los lectores de pantalla y MUST verse completo a 360 px de ancho, sin desplazamiento horizontal de la guía.

#### Scenario: Guía del Tute
- **WHEN** el jugador abre la guía desde las opciones del Tute
- **THEN** ve explicados el objetivo, el valor de las cartas, el triunfo, las bazas, los cantes, el tute y las obligaciones de juego

#### Scenario: Consultar la guía en plena partida
- **WHEN** el jugador abre y cierra la guía durante una partida
- **THEN** la partida sigue en el mismo punto

#### Scenario: Las manos del Texas Hold'em
- **WHEN** el jugador abre la guía del Texas Hold'em
- **THEN** ve las nueve manos de mayor a menor, cada una con su nombre y cinco cartas que la forman, desde la escalera de color hasta la carta alta

#### Scenario: Una baza resuelta
- **WHEN** el jugador abre la guía del Whist
- **THEN** ve una baza con la carta de cada asiento, el palo de salida y el triunfo, y la carta que la gana resaltada con la explicación de por qué

#### Scenario: Un movimiento de solitario
- **WHEN** el jugador abre la guía del FreeCell
- **THEN** ve un antes y un después de un movimiento legal, con la carta que se mueve resaltada

#### Scenario: Ejemplo equivocado
- **WHEN** un ejemplo de la guía afirma algo que las reglas del motor no cumplen, como una baza que en realidad gana otra carta
- **THEN** los tests fallan y señalan el juego y el ejemplo

#### Scenario: Guía en un móvil estrecho
- **WHEN** el jugador abre la guía del Bridge en una pantalla de 360 px
- **THEN** ve los ejemplos enteros, con las cartas más pequeñas o en varias líneas, sin desplazarse de lado

### Requirement: Escoba en la suite
El menú MUST incluir la Escoba junto al resto de juegos. Sus opciones MUST permitir elegir el número de jugadores (2 o 4 en parejas), los puntos de la partida (15, 21 o 31), si recoger es obligatorio y si la mesa inicial que suma 15 cuenta como escoba, antes de empezar.

#### Scenario: Empezar una partida de Escoba
- **WHEN** el jugador elige la Escoba en el menú, ajusta las opciones y empieza
- **THEN** se abre la mesa de la Escoba con la configuración elegida

### Requirement: Elegir qué recoger
Al jugar una carta en la Escoba, el jugador MUST poder elegir qué cartas de la mesa recoge. Al elegir una carta de la mano, la mesa MUST resaltar las cartas que pueden formar 15 con ella. El jugador puede tocar cartas de la mesa para armar la captura y confirmarla, o dejar la carta en la mesa si es legal. Si arrastra la carta a la mesa y solo hay una jugada posible, se aplica directamente. Si hay varias, la mesa MUST mostrar las opciones para que elija una. Una captura que no suma 15 MUST NOT poder confirmarse.

#### Scenario: Elegir entre dos capturas
- **WHEN** el jugador suelta en la mesa una carta que puede recoger de dos formas
- **THEN** la mesa le muestra las dos capturas y la opción de no recoger (si es legal), y aplica la que elija

#### Scenario: Armar la captura tocando
- **WHEN** el jugador elige una carta de su mano y toca cartas de la mesa que suman 15 con ella
- **THEN** puede confirmar la captura y las cartas pasan a su montón

### Requirement: Escobas y puntuación visibles
La mesa de la Escoba MUST anunciar cada escoba, propia o de la IA, y mostrar durante la mano cuántas cartas y escobas lleva cada bando. Al terminar cada mano MUST mostrar el desglose de la puntuación (escobas, cartas, oros, 7 de oros y sietes) de cada bando, junto con los puntos acumulados de la partida.

#### Scenario: Fin de una mano de Escoba
- **WHEN** termina una mano de Escoba
- **THEN** el jugador ve el desglose de puntos de cada bando y el total de la partida antes de que se reparta la siguiente mano

### Requirement: Chinchón en la suite
El menú MUST incluir el Chinchón junto al resto de juegos. Sus opciones MUST permitir elegir el número de jugadores (2, 3 o 4), la baraja (40 o 48 cartas), si hay comodines, el límite de eliminación y el valor máximo de la carta suelta para cerrar, antes de empezar.

#### Scenario: Empezar una partida de Chinchón
- **WHEN** el jugador elige el Chinchón en el menú, ajusta las opciones y empieza
- **THEN** se abre la mesa del Chinchón con la configuración elegida

### Requirement: Robar, descartar y cerrar en la mesa
En la mesa del Chinchón el jugador MUST poder robar tocando o arrastrando desde el mazo o desde la carta de arriba del descarte, y descartar arrastrando una carta al descarte o eligiéndola y pulsando "Descartar". Cuando cerrar sea legal con la carta elegida, MUST poder hacerlo con un botón "Cerrar". La mesa MUST indicar en qué fase está el jugador (robar o descartar) y de quién es el turno, y mostrar qué carta roba y descarta cada rival.

#### Scenario: Turno completo desde la mesa
- **WHEN** el jugador toca el mazo y después arrastra una carta de su mano al descarte
- **THEN** roba una carta, la descartada queda arriba del descarte y el turno pasa al siguiente

#### Scenario: Cerrar desde la mesa
- **WHEN** el jugador elige una carta con la que puede cerrar
- **THEN** el botón "Cerrar" está disponible y, al pulsarlo, termina la mano

### Requirement: Ordenar la mano y ver sus combinaciones
La mano propia del Chinchón MUST mostrar marcadas sus combinaciones según la mejor agrupación y las cartas sin ligar, con los puntos que sumarían. El jugador MUST poder ordenar la mano por combinaciones, por palo o por valor.

#### Scenario: Ver combinaciones
- **WHEN** el jugador tiene en la mano un trío y una escalera
- **THEN** la mesa los muestra agrupados y marcados, y separa las cartas sin ligar con sus puntos

### Requirement: Resultado de la mano de Chinchón
Al terminar cada mano del Chinchón, la mesa MUST mostrar quién cerró, las manos destapadas de todos los jugadores con sus combinaciones y sus cartas sin ligar, los puntos de la mano y los acumulados de cada jugador, y quién queda eliminado, antes de que se reparta la siguiente mano.

#### Scenario: Fin de una mano de Chinchón
- **WHEN** un rival cierra la mano
- **THEN** el jugador ve las manos de todos agrupadas, los puntos de cada uno y los totales, y la partida espera a que pulse "Siguiente mano"

### Requirement: Guiñote en la suite
El menú MUST incluir el Guiñote junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de jugadores (2, o 4 en parejas), el cambio del 7 de triunfo, si hay que montar sobre el compañero y los puntos de la partida.

#### Scenario: Empezar una partida de Guiñote
- **WHEN** el jugador elige el Guiñote en el menú, ajusta las opciones y empieza
- **THEN** se abre la mesa del Guiñote con la configuración elegida

### Requirement: Mesa del Guiñote
La mesa del Guiñote MUST reutilizar la mesa de bazas: mano propia, asientos rivales, mazo con la muestra y baza en curso. Cuando cantar o cambiar el 7 sea una acción legal, la mesa MUST ofrecerlo con un control que diga qué se hace (por ejemplo, "Cantar las 40 en oros"). Cada cante, propio o de la IA, MUST anunciarse mostrando quién canta, qué palo, cuántos puntos y el rey y la sota de ese palo. La mesa MUST mantener visibles la lista de cantes de la mano, los puntos acumulados de cada bando con la meta de la partida, y un aviso de que se está en el arrastre cuando se agota el mazo.

#### Scenario: Cante de la IA
- **WHEN** la IA canta las 20 en espadas
- **THEN** la mesa muestra un aviso con el cante y el rey y la sota de espadas, y el cante queda en la lista de cantes de la mano

#### Scenario: Empieza el arrastre
- **WHEN** se roba la muestra y se agota el mazo
- **THEN** la mesa indica que se está en el arrastre y solo deja jugar las cartas que obligan las reglas

### Requirement: Resumen de la mano de Guiñote
Al terminar cada mano del Guiñote, la mesa MUST mostrar los puntos de cada bando en bazas, cantes y 10 de últimas, el total de la mano y los acumulados de la partida. Si la partida sigue, MUST indicar que se juega de vueltas y esperar a que el jugador pulse "Siguiente mano" antes de repartir.

#### Scenario: Ir de vueltas
- **WHEN** termina la primera mano y ningún bando llega a 101
- **THEN** el jugador ve el resumen de la mano con los acumulados y el aviso de que se juega de vueltas, y la partida espera a que pulse "Siguiente mano"

### Requirement: Siete y media en la suite
El menú MUST incluir la Siete y media junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de jugadores (2, 3 o 4), el número de manos, las fichas iniciales, la apuesta máxima, el pago doble de la siete y media natural y cómo cambia la banca.

#### Scenario: Empezar una partida de Siete y media
- **WHEN** el jugador elige la Siete y media en el menú, ajusta las opciones y empieza
- **THEN** se abre la mesa de la Siete y media con la configuración elegida

### Requirement: Mesa de la Siete y media
La mesa MUST mostrar quién es la banca, las fichas y la apuesta de cada jugador, las cartas de cada jugador (la tapada boca abajo, salvo la propia, y las pedidas boca arriba) y el valor de la jugada propia. Cuando le toca apostar, el jugador MUST poder elegir su apuesta dentro de los límites y confirmarla. En su turno MUST poder pedir carta o plantarse con botones. La mesa MUST anunciar cuando un jugador pide, se planta o se pasa.

#### Scenario: Turno completo desde la mesa
- **WHEN** el jugador apuesta 5 fichas, pide una carta y se planta
- **THEN** su apuesta queda en la mesa, la carta pedida aparece boca arriba en su jugada y el turno pasa al siguiente

### Requirement: Resultado de la mano de Siete y media
Al terminar cada mano, la mesa MUST mostrar las cartas destapadas de todos, el valor de cada jugada, quién se pasó, cuántas fichas ganó o perdió cada jugador y sus fichas tras la mano. MUST esperar a que el jugador pulse "Siguiente mano" antes de empezar la siguiente.

#### Scenario: Fin de una mano
- **WHEN** la banca se planta y se liquida la mano
- **THEN** el jugador ve las jugadas destapadas de todos con su valor y las fichas ganadas o perdidas, y la partida espera a que pulse "Siguiente mano"

### Requirement: FreeCell en la suite
El menú MUST incluir el FreeCell junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir una partida al azar o una por su número (del 1 al 32.000), el número de celdas y si las cartas van solas a las fundaciones.

#### Scenario: Jugar una partida concreta
- **WHEN** el jugador elige el FreeCell, escribe el número 617 y empieza
- **THEN** se abre la mesa con el reparto de la partida 617 y el número a la vista

### Requirement: Mesa del FreeCell
La mesa MUST mostrar arriba las celdas y las fundaciones, y debajo las 8 columnas con todas sus cartas a la vista. Los movimientos MUST hacerse arrastrando o tocando, como en el Klondike. Al tocar una carta, la mesa resalta los destinos posibles, y con doble toque la carta va a su fundación o, si no puede, a una celda libre. Al arrastrar una carta de una columna se lleva consigo la secuencia que tiene encima, si se puede mover entera. La mesa MUST mostrar el número de partida, los movimientos, el tiempo, cuántas cartas se pueden mover a la vez y los botones de deshacer, autocompletar (cuando esté disponible) y abandonar.

#### Scenario: Mover una secuencia arrastrando
- **WHEN** el jugador arrastra la tercera carta empezando por el final de una columna ordenada, con suficientes celdas libres, sobre una columna válida
- **THEN** las tres cartas se mueven juntas

#### Scenario: Columnas largas en pantallas pequeñas
- **WHEN** una columna tiene más de 12 cartas en una pantalla de 360 × 640
- **THEN** las cartas se solapan más para que la columna quepa sin scroll, y el índice de cada carta sigue a la vista

### Requirement: Cinquillo en la suite
El menú MUST incluir el Cinquillo junto al resto de juegos. Sus opciones MUST permitir elegir, antes de empezar, el número de jugadores (2, 3 o 4) y el número de manos (1, 3 o 5).

#### Scenario: Empezar una partida de Cinquillo
- **WHEN** el jugador elige el Cinquillo en el menú, ajusta las opciones y empieza
- **THEN** se abre la mesa del Cinquillo con la configuración elegida

### Requirement: Mesa del Cinquillo
La mesa MUST mostrar en el centro una fila por palo con su escalera, colocada en su sitio del As al Rey, y los huecos donde se puede jugar. La mano propia MUST resaltar las cartas jugables. El jugador MUST poder jugar una carta arrastrándola a la mesa, tocándola y tocando la mesa, o con doble toque. Cuando solo pueda pasar, la mesa MUST ofrecer un botón «Paso». La mesa MUST anunciar qué juega o si pasa cada rival, y mostrar cuántas cartas le quedan a cada uno.

#### Scenario: Jugar y pasar desde la mesa
- **WHEN** el jugador toca una carta jugable y después la mesa, y en un turno posterior no tiene jugada
- **THEN** la carta aparece en su sitio en la escalera de su palo y, más tarde, el botón «Paso» le permite pasar el turno

### Requirement: Resultado de la mano de Cinquillo
Al terminar cada mano, la mesa MUST mostrar quién ganó, las cartas que le quedaron a cada jugador, los puntos de la mano y los totales. MUST esperar a que el jugador pulse «Siguiente mano» antes de repartir la siguiente.

#### Scenario: Fin de una mano
- **WHEN** un rival se queda sin cartas
- **THEN** el jugador ve quién ganó, las cartas que le quedaron a cada uno y los totales, y la partida espera a que pulse «Siguiente mano»

### Requirement: Pocha en la suite
El menú MUST incluir la Pocha junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de jugadores (3 o 4), la duración (corta o completa) y si el repartidor puede cuadrar las apuestas.

#### Scenario: Empezar una partida de Pocha
- **WHEN** el jugador elige la Pocha en el menú, ajusta las opciones y empieza
- **THEN** se abre la mesa de la Pocha con la configuración elegida

### Requirement: Mesa de la Pocha
La mesa de la Pocha MUST reutilizar la mesa de bazas, con 3 o 4 jugadores y sin parejas. Cuando le toca apostar, el jugador MUST ver un botón por cada apuesta posible y no ver la prohibida. Junto a cada jugador, la mesa MUST mostrar su apuesta y las bazas que lleva en la mano. MUST mostrar también el triunfo, el número de cartas de la mano y su posición en la partida, y los puntos de cada uno.

#### Scenario: Apostar desde la mesa
- **WHEN** al jugador le toca apostar en una mano de 3 cartas
- **THEN** ve botones para 0, 1, 2 y 3 bazas (menos la prohibida si es el repartidor) y, al pulsar uno, su apuesta queda a la vista de todos

### Requirement: Resultado de la mano de Pocha
Al terminar cada mano, la mesa MUST mostrar las apuestas, las bazas hechas, los puntos de la mano y los totales de cada jugador, marcando quién acertó. MUST esperar a que el jugador pulse «Siguiente mano» antes de repartir la siguiente.

#### Scenario: Fin de una mano
- **WHEN** se juega la última baza de una mano
- **THEN** el jugador ve quién acertó, los puntos de la mano y los totales, y la partida espera a que pulse «Siguiente mano»

### Requirement: Mus en la suite
El menú MUST incluir el Mus junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir entre ocho y cuatro reyes, los puntos de cada juego (30 o 40) y cuántos juegos hacen falta para ganar la partida (1, 2 de 3 o 3 de 5).

#### Scenario: Empezar una partida de Mus
- **WHEN** el jugador elige el Mus en el menú, ajusta las opciones y empieza
- **THEN** se abre la mesa del Mus con la configuración elegida, con el jugador abajo, su compañero enfrente y los rivales a los lados

### Requirement: Mesa del Mus
La mesa del Mus MUST permitir al jugador:
- pedir mus o cortarlo;
- elegir de 1 a 4 cartas tocándolas y descartarlas;
- en su turno de un lance, apostar con botones que muestran solo las acciones legales (pasar, envidar, subir, quiero, no quiero, órdago).

La mesa MUST mostrar:
- el marcador de piedras y juegos de cada pareja;
- quién es mano;
- el lance en curso y el estado de los lances ya jugados;
- el envite pendiente;
- las declaraciones de pares y juego;
- lo último que ha dicho cada jugador.

#### Scenario: Descartar
- **WHEN** en la fase de descarte el jugador toca dos cartas y pulsa «Descartar»
- **THEN** esas dos cartas se cambian por dos nuevas del mazo

#### Scenario: Contestar un envite
- **WHEN** un rival envida a Grande y le toca contestar al jugador
- **THEN** ve los botones «Quiero», «No quiero», de subida y de órdago, y no ve el de pasar

### Requirement: Conteo de la mano en la mesa
Al terminar cada mano, la mesa MUST mostrar un panel con las cartas de los cuatro jugadores y, por cada lance, quién lo ganó y las piedras que cobró cada pareja, y el marcador tras el conteo. Si la mano terminó por un órdago, el panel MUST indicarlo. La partida MUST esperar a que el jugador pulse «Siguiente mano».

#### Scenario: Fin de una mano
- **WHEN** termina el conteo de una mano
- **THEN** el jugador ve las cartas de todos, las piedras de cada lance y el marcador, y la partida espera a que pulse «Siguiente mano»

### Requirement: Spider en la suite
El menú MUST incluir el Spider junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de palos (1, 2 o 4) y si se puede repartir con columnas vacías.

#### Scenario: Empezar una partida de Spider
- **WHEN** el jugador elige el Spider en el menú, ajusta las opciones y empieza
- **THEN** se abre la mesa del Spider con la configuración elegida

### Requirement: Mesa del Spider
La mesa del Spider MUST mostrar las 10 columnas sin scroll horizontal en una pantalla de 360 px de ancho, comprimiendo las cartas boca abajo y las columnas largas para que quepan en la altura.

El jugador MUST poder:
- mover una carta o una escalera arrastrándola o tocándola y tocando el destino; con un doble toque va al mejor destino;
- repartir tocando el mazo;
- deshacer y abandonar.

La mesa MUST resaltar los destinos legales de la carta elegida y mostrar los repartos que quedan, las escaleras completadas, los movimientos y el tiempo.

#### Scenario: Mover una escalera tocando
- **WHEN** el jugador toca la primera carta de una escalera del mismo palo y después una columna en la que encaja
- **THEN** toda la escalera pasa a esa columna

#### Scenario: Repartir
- **WHEN** el jugador toca el mazo
- **THEN** aparece una carta nueva al final de cada columna y quedan menos repartos

### Requirement: Fin del Spider
Al completar las 8 escaleras, la mesa MUST mostrar la victoria con los movimientos y el tiempo. Al abandonar, MUST mostrar la partida como abandonada.

#### Scenario: Abandonar el Spider
- **WHEN** el jugador abandona y lo confirma
- **THEN** ve la pantalla de partida abandonada con la opción de jugar otra vez

### Requirement: Corazones en la suite
El menú MUST incluir los Corazones junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de jugadores (de 3 a 6, 4 por defecto), activar o desactivar el pase de cartas (solo con 4) y elegir los puntos con los que termina la partida (100 o 50). En red, la sala MUST tener tantos asientos como jugadores.

#### Scenario: Empezar una partida de Corazones
- **WHEN** el jugador elige los Corazones en el menú, ajusta las opciones y empieza
- **THEN** se abre la mesa de los Corazones con la configuración elegida

#### Scenario: Corazones de 3
- **WHEN** el jugador elige 3 jugadores y empieza
- **THEN** se abre la mesa con dos rivales, su mano de 17 cartas y sin pase, y la opción de pase no se ve

### Requirement: Mesa de los Corazones
La mesa de los Corazones MUST reutilizar la mesa de bazas con el número de jugadores de la partida (de 3 a 6), sin parejas.
- **Pase:** el jugador MUST elegir 3 cartas tocándolas y pulsar «Pasar», viendo a quién se las pasa. Después ve qué cartas ha recibido.
- **Información:** la mesa MUST mostrar los puntos de cada jugador en la mano y en la partida, y si los corazones están rotos.
- **Juego:** las cartas que no se pueden jugar MUST NOT poder jugarse.

#### Scenario: Pasar tres cartas
- **WHEN** en la fase de pase el jugador toca tres cartas y pulsa «Pasar»
- **THEN** esas cartas salen de su mano y, cuando todos han pasado, ve las tres que ha recibido

### Requirement: Resumen de la mano de Corazones
Al terminar cada mano, la mesa MUST mostrar los puntos de la mano y los totales de cada jugador, e indicar si alguien tiró la luna. La partida MUST esperar a que el jugador pulse «Siguiente mano».

#### Scenario: Fin de una mano de Corazones
- **WHEN** se juega la última baza de una mano
- **THEN** el jugador ve los puntos de la mano y los totales, y la partida espera a que pulse «Siguiente mano»

### Requirement: Pantalla de estadísticas
El menú MUST tener un botón «Estadísticas» que abre una pantalla con:
- una tarjeta por cada juego con alguna partida terminada: jugadas, ganadas, empatadas, perdidas, porcentaje de victorias, racha actual y mejor racha, y en los solitarios el mejor tiempo y el menor número de movimientos;
- el total de partidas jugadas y ganadas.

Sin partidas registradas, MUST mostrar un mensaje que invite a jugar. La pantalla MUST permitir borrar todas las estadísticas, después de confirmarlo, y volver al menú.

#### Scenario: Ver las estadísticas
- **WHEN** el jugador ha ganado una partida de Klondike y abre las estadísticas desde el menú
- **THEN** ve la tarjeta del Klondike con 1 partida jugada, 1 ganada, el 100 % de victorias y su tiempo y movimientos como récords

#### Scenario: Borrar las estadísticas
- **WHEN** el jugador pulsa «Borrar estadísticas» y lo confirma
- **THEN** la pantalla muestra que no hay partidas registradas

### Requirement: Racha y récords en el fin de partida
La pantalla de fin de partida MUST mostrar, debajo del resultado:
- la racha de victorias en curso, cuando el jugador lleva al menos 2 victorias seguidas en ese juego;
- un aviso cuando la partida bate su mejor racha o, en un solitario, su mejor tiempo o su menor número de movimientos.

#### Scenario: Aviso de récord
- **WHEN** el jugador gana un FreeCell con menos movimientos que nunca
- **THEN** la pantalla de fin avisa del nuevo récord de movimientos

### Requirement: Burro en la suite
El menú MUST incluir el Burro junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de jugadores: 3, 4 (por defecto) o 5.

#### Scenario: Empezar una partida de Burro
- **WHEN** el jugador elige el Burro en el menú, elige 5 jugadores y empieza
- **THEN** se abre la mesa del Burro con él y 4 rivales de la IA

### Requirement: Acciones simultáneas en tiempo real
En los juegos en los que varios jugadores pueden actuar a la vez, como el Burro, el jugador MUST poder actuar siempre que tenga acciones legales, sin esperar a la IA. Cada IA MUST actuar tras su propio retraso, elegido por el cliente con azar propio: breve para elegir carta y, para plantarse, de reacción humana (de 1 a 3,5 segundos, aproximadamente), de forma que un jugador atento pueda adelantarse. Las acciones MUST aplicarse en el orden en que llegan. La partida MUST poder guardarse y retomarse en el mismo punto. Mientras la guía está abierta, la IA MUST NOT actuar.

#### Scenario: Adelantarse a la IA
- **WHEN** un rival de la IA se planta y el jugador pulsa «¡Me planto!» antes de que lo hagan los demás rivales
- **THEN** el jugador no es el último y no lleva letra

#### Scenario: El jugador no espera a la IA
- **WHEN** en el pase la IA aún no ha elegido su carta
- **THEN** el jugador puede elegir la suya sin esperar

### Requirement: Mesa del Burro
La mesa del Burro MUST mostrar las manos de los rivales boca abajo y la del jugador boca arriba.
- **Pase:** el jugador MUST elegir la carta que pasa tocándola, y ver a quién se la pasa. Tras el intercambio MUST ver resaltada la carta que ha recibido.
- **Plantarse:** cuando un jugador se planta, su mano MUST verse tumbada en la mesa, sin otro aviso. El botón «¡Me planto!» MUST estar siempre visible y con el mismo aspecto, tenga o no el jugador la acción disponible; pulsarlo sin poder plantarse MUST NOT tener efecto en la partida.
- **Letras:** la mesa MUST mostrar las letras de B-U-R-R-O de cada jugador.

#### Scenario: Pasar una carta
- **WHEN** en el pase el jugador toca una carta de su mano
- **THEN** esa carta queda elegida y, cuando todos han elegido, sale de su mano y recibe la del jugador anterior, que se ve resaltada

#### Scenario: Botón que no delata
- **WHEN** el jugador no tiene 4 iguales y nadie se ha plantado
- **THEN** el botón «¡Me planto!» se ve igual que cuando puede plantarse, y pulsarlo no cambia la partida

### Requirement: Resumen de la mano de Burro
Al terminar cada mano, la mesa MUST mostrar quién se plantó primero y con qué 4 cartas, el orden en que se plantaron los demás y quién lleva letra, o que la mano fue nula, junto a las letras de cada jugador. La partida MUST esperar a que el jugador pulse «Siguiente mano». La pantalla de fin MUST mostrar quién es el burro y las letras de todos.

#### Scenario: Fin de una mano de Burro
- **WHEN** se planta el penúltimo jugador
- **THEN** el jugador ve el resumen de la mano con quién lleva letra, y la partida espera a que pulse «Siguiente mano»

### Requirement: Elegir el nivel de la IA
Las opciones de cada juego contra la máquina MUST incluir «Nivel de la IA» con tres opciones: Fácil, Normal y Difícil, con Normal por defecto. Cada juego MUST recordar en el dispositivo el último nivel elegido y proponerlo la próxima vez. Todos los rivales de la IA de la partida MUST jugar con el nivel elegido. Los solitarios MUST NOT mostrar esta opción.

#### Scenario: Elegir Difícil
- **WHEN** el jugador elige «Difícil» en las opciones de la Brisca y empieza
- **THEN** el rival juega con la IA difícil, y la próxima vez que abra las opciones de la Brisca aparece «Difícil» elegido

#### Scenario: Solitario sin nivel
- **WHEN** el jugador abre las opciones del Klondike
- **THEN** no hay opción de nivel de la IA

### Requirement: El nivel se guarda con la partida
La partida guardada MUST incluir el nivel de la IA, y al retomarla la IA MUST seguir con ese nivel. Una partida guardada sin nivel (de una versión anterior) MUST retomarse con el nivel Normal.

#### Scenario: Retomar una partida en difícil
- **WHEN** el jugador recarga a mitad de una partida empezada en Difícil y la continúa
- **THEN** la IA sigue jugando en Difícil

### Requirement: Reacción de la IA en el Burro según el nivel
En el Burro, el retraso con el que la IA se planta MUST depender del nivel:
- **Fácil:** más lento que en Normal (aproximadamente entre 2 y 5 segundos).
- **Normal:** como hasta ahora.
- **Difícil:** más rápido (aproximadamente entre 0,6 y 2 segundos).

#### Scenario: Burro en difícil
- **WHEN** en una partida de Burro en Difícil un rival se planta
- **THEN** los demás rivales reaccionan antes, de media, que en Normal

### Requirement: Botón de pista en los solitarios
Las mesas de los solitarios MUST tener un botón «Pista». Al pulsarlo:
- si la pista sugiere un movimiento, MUST resaltar durante unos segundos las cartas que se moverían y el destino; si sugiere robar o repartir, el mazo;
- si no hay pista, MUST mostrar el aviso «No veo ningún movimiento útil: prueba a deshacer».

Cada pulsación con pista MUST sumar una pista usada. La pista MUST NOT hacer el movimiento por el jugador.

#### Scenario: Pedir una pista
- **WHEN** el jugador pulsa «Pista» en el Klondike y hay un As que se puede subir a una fundación
- **THEN** el As y la fundación se resaltan durante unos segundos, la partida no cambia y se cuenta una pista usada

### Requirement: Aviso de atasco
Cuando un solitario está atascado, la mesa MUST mostrar «No quedan movimientos» con los botones Deshacer (si se puede) y Abandonar.

#### Scenario: Atascado
- **WHEN** el jugador llega a una posición sin ningún movimiento posible
- **THEN** ve el aviso «No quedan movimientos» y puede deshacer o abandonar desde él

### Requirement: Pistas usadas en el fin de partida
La pantalla de fin de los solitarios MUST mostrar cuántas pistas se usaron. El número MUST guardarse con la partida y conservarse al retomarla.

#### Scenario: Ganar con pistas
- **WHEN** el jugador gana un Klondike después de pedir dos pistas
- **THEN** la pantalla de fin indica que usó 2 pistas

### Requirement: Pinacle en la suite
El menú MUST incluir el Pinacle junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir 2 jugadores (por defecto) o 4 por parejas, además del nivel de la IA.

#### Scenario: Empezar una partida de Pinacle por parejas
- **WHEN** el jugador elige el Pinacle en el menú, elige 4 jugadores y empieza
- **THEN** se abre la mesa del Pinacle con él, un compañero de la IA enfrente y dos rivales de la IA

### Requirement: Mesa del Pinacle
La mesa del Pinacle MUST mostrar:
- la mano del jugador boca arriba;
- las manos de los demás boca abajo, con su número de cartas y las cartas conocidas que se llevaron del montón;
- el mazo con su número de cartas;
- el montón de descartes con su carta de arriba;
- las combinaciones de cada bando, con los comodines en su puesto;
- los puntos de cada bando y si está barbelé.

Además:
- **Mano:** el jugador MUST poder ordenarla por palos o por números, y verla entera aunque crezca mucho al llevarse el montón, sin scroll horizontal en 360 × 640.
- **Montón:** el jugador MUST poder abrirlo para ver todas sus cartas.
- **Robar:** el jugador roba tocando el mazo o el montón; si no puede llevarse el montón, la mesa MUST decir por qué.
- **Bajar:** el jugador elige cartas de su mano y pulsa «Bajar» para formar una combinación nueva, o toca una combinación de su bando para añadirlas. Si un comodín puede ocupar más de un puesto, la mesa MUST preguntar cuál. Cuando la elección no forma una combinación legal, el botón MUST estar desactivado.
- **Cambiar un comodín:** con la carta natural elegida, tocar el comodín de la mesa MUST hacer el cambio, preguntando a qué extremo va si hay dos.
- **Descartar:** tocar una carta y el montón descarta esa carta.
- **Avisos:** la mesa MUST recordar que hay que bajar la carta de arriba del montón antes de descartar, y avisar del barbelé antes de descartar con una bajada de menos de 70.

#### Scenario: Bajar un grupo
- **WHEN** tras robar, el jugador elige tres reinas de su mano y pulsa «Bajar»
- **THEN** el grupo aparece en la zona de su bando y las reinas salen de su mano

#### Scenario: Elección que no es combinación
- **WHEN** el jugador elige 4♣, 9♥ y K♠
- **THEN** el botón «Bajar» está desactivado

#### Scenario: Mano grande en el móvil
- **WHEN** en una pantalla de 360 × 640 el jugador se lleva un montón de 30 cartas
- **THEN** ve todas las cartas de su mano sin scroll horizontal

### Requirement: Resumen de la mano de Pinacle
Al terminar cada mano del Pinacle, la mesa MUST mostrar para cada bando:
- quién cerró, o que se acabó el mazo;
- sus combinaciones con su valor, marcando las que tienen premio;
- los premios por cerrar y por cambiar comodines;
- lo que resta por las cartas en la mano y la penalización del barbelé, si la hubo;
- el total de la mano y los puntos acumulados.

La partida MUST esperar a que el jugador pulse «Siguiente mano». La pantalla de fin MUST mostrar los puntos de los dos bandos.

#### Scenario: Fin de una mano de Pinacle
- **WHEN** un jugador cierra
- **THEN** el jugador ve el desglose de los dos bandos y la partida espera a que pulse «Siguiente mano»

### Requirement: Jugar en red
El menú MUST incluir «Jugar en red», con dos opciones:
- **Crear sala:** elegir el juego (solo los que tienen IA), sus opciones y el nivel de la IA, con las mismas pantallas de opciones que en local, y un nombre.
- **Unirse:** escribir el código y un nombre.

El nombre se recuerda entre visitas. La pantalla de red MUST mostrar la dirección del servidor, que se puede cambiar y se recuerda. Si no se puede conectar, MUST decirlo con un mensaje claro.

#### Scenario: Crear una sala
- **WHEN** el jugador elige «Jugar en red», «Crear sala», la Brisca, y confirma con su nombre
- **THEN** ve la sala de espera con el código de la sala y su nombre en el asiento 0

#### Scenario: Sin servidor
- **WHEN** el jugador intenta crear una sala y el servidor no responde
- **THEN** ve el aviso «No se puede conectar con el servidor» y puede volver al menú

### Requirement: Sala de espera
La sala de espera MUST mostrar:
- el código de la sala, con un botón para copiarlo;
- el juego y sus opciones;
- cada asiento, con el nombre de quien lo ocupa o «IA» si está libre, y la pareja de cada uno en los juegos por parejas.

Un jugador MUST poder cambiarse a un asiento libre. El anfitrión MUST ver el botón «Empezar»; los demás ven que esperan al anfitrión. Al empezar, todos pasan a la mesa.

#### Scenario: Cambiar de asiento
- **WHEN** en la sala de espera de un Mus un jugador toca un asiento libre
- **THEN** pasa a ese asiento y todos lo ven

### Requirement: Partida en red
La partida en red MUST usar la misma mesa que la partida local, dibujada desde el asiento del jugador. Además, MUST mostrar:
- el nombre de cada jugador, y si está conectado, desconectado o lo juega la IA;
- el código de la sala.

Al recargar la página con una partida en red en marcha, el cliente MUST volver a entrar solo en su asiento. La pantalla de fin MUST ofrecer la revancha al anfitrión, y a los demás esperar la revancha o salir.

#### Scenario: Jugar desde el asiento 1
- **WHEN** un jugador se une a una Brisca de 2 y le toca el asiento 1
- **THEN** ve su mano abajo y la del anfitrión arriba, y su turno se indica como «Tu turno»

#### Scenario: Un rival se desconecta
- **WHEN** el otro jugador cierra su página
- **THEN** su nombre aparece como desconectado y, pasados 10 segundos, como jugado por la IA

### Requirement: Mesas desde cualquier asiento
Todas las mesas de los juegos con IA MUST dibujarse desde el asiento del jugador:
- su mano y su sitio abajo, y los demás alrededor en el orden del juego;
- «Tú» es siempre él, y «Tu pareja» o «Nosotros» es siempre su bando;
- los resúmenes de mano y la pantalla de fin, igual.

En las partidas locales el jugador está en el asiento 0 y no cambia nada.

#### Scenario: Mesa de 4 desde el asiento 2
- **WHEN** un jugador ocupa el asiento 2 de un Mus en red
- **THEN** ve abajo su mano, enfrente al jugador del asiento 0 (su pareja), y a los asientos 3 y 1 a los lados en el orden de juego

### Requirement: Butifarra en la suite
El menú MUST incluir la Butifarra junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el objetivo de la partida (51, 101 por defecto o 151) y el nivel de la IA. El jugador juega en el asiento 0, con un compañero de la IA enfrente y dos rivales de la IA. Como el resto de juegos con IA, la Butifarra MUST poder jugarse en red.

#### Scenario: Empezar una partida de Butifarra
- **WHEN** el jugador elige la Butifarra en el menú y empieza con las opciones por defecto
- **THEN** se abre la mesa de la Butifarra con 12 cartas en su mano, su compañero enfrente y la partida a 101

### Requirement: Mesa de la Butifarra
La mesa de la Butifarra MUST reutilizar la mesa de bazas de 4 jugadores por parejas. Además, MUST:
- **Elegir el triunfo:** cuando le toca, el jugador ve un botón por cada palo, uno de «Butifarra» y, si es el repartidor, uno de «Delegar».
- **Contros:** cuando le toca, el jugador ve «Contro», «Recontro» o «Sant Vicenç», según el paso, y «Paso».
- **Información de la mano:** muestra el triunfo (o «Butifarra»), quién lo eligió y si fue delegado, y el multiplicador.
- **Avisos:** muestra lo que deciden los demás jugadores, como el triunfo elegido, un delegado o un contro.
- **Puntos:** muestra los puntos de cada bando en la partida y el objetivo.

#### Scenario: Elegir el triunfo
- **WHEN** al jugador le toca elegir siendo el repartidor
- **THEN** ve los botones de los cuatro palos, «Butifarra» y «Delegar», y al pulsar uno la elección queda a la vista de todos

#### Scenario: Contro desde la mesa
- **WHEN** un rival elige el triunfo y al jugador le toca decidir el contro
- **THEN** ve «Contro» y «Paso» y, si dice contro, el multiplicador de la mano pasa a ×2

### Requirement: Resumen de la mano de Butifarra
Al terminar cada mano, la mesa MUST mostrar:
- el triunfo, quién lo eligió y el multiplicador;
- los puntos de cartas y las bazas de cada bando, y el total de la mano de cada uno;
- lo que se anota cada bando y los totales de la partida.

MUST esperar a que el jugador pulse «Siguiente mano» antes de repartir la siguiente. La pantalla de fin MUST mostrar los puntos de los dos bandos.

#### Scenario: Fin de una mano de Butifarra
- **WHEN** se juega la última baza de una mano
- **THEN** el jugador ve los puntos de cada bando, lo que se anota el que pasó de 36 con su multiplicador y los totales, y la partida espera a que pulse «Siguiente mano»

### Requirement: Truc en la suite
El menú MUST incluir el Truc junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir:
- 2 jugadores o 4 en parejas (por defecto, 2);
- la partida a dos cames (por defecto) o a una;
- el nivel de la IA.

Como el resto de juegos con IA, el Truc MUST poder jugarse en red.

#### Scenario: Empezar una partida de Truc
- **WHEN** el jugador elige el Truc en el menú y empieza con las opciones por defecto
- **THEN** se abre la mesa del Truc con 3 cartas en su mano y un rival de la IA

### Requirement: Mesa del Truc
La mesa del Truc MUST reutilizar la mesa de bazas.
- **Botones en su turno:** cuando puede, el jugador ve «Envit», el truc que toque («Truc», «Retruc», «Quatre val» o «Joc fora») y «Me'n vaig».
- **Botones al responder:** ante una apuesta, ve «Vull», «No vull», la subida que toque («Torne», «Falta» o la del truc) y, si el envit va primero, «Envit».
- **Información:** muestra lo que vale la mano, el envit aceptado o pendiente, las bazas ganadas y pardas de cada bando, y las piedras y cames de cada bando.
- **Avisos:** avisa de lo que dicen los demás jugadores y, al aceptarse un envit, de los puntos de cada bando.

#### Scenario: Responder a un truc
- **WHEN** el rival de la IA truca
- **THEN** el jugador ve «Vull», «No vull», «Retruc» y «Me'n vaig» y, al pulsar «Vull», la mano pasa a valer 2

### Requirement: Resumen de la mano de Truc
Al terminar cada mano, la mesa MUST mostrar:
- el envit (nivel, si se quiso, puntos de cada bando y quién lo ganó);
- el truc (lo que valía la mano y quién la ganó, o quién se fue);
- las piedras de cada bando, y si se cerró una came.

La mesa MUST esperar a que el jugador pulse «Siguiente mano». La pantalla de fin MUST mostrar las cames de los dos bandos.

#### Scenario: Fin de una mano de Truc
- **WHEN** termina una mano con un envit querido y un truc
- **THEN** el jugador ve los puntos de envit de cada bando, lo que cobra cada uno y las piedras de la came, y la partida espera a que pulse «Siguiente mano»

### Requirement: Julepe en la suite
El menú MUST incluir el Julepe junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir:
- el número de jugadores, de 3 a 6 (por defecto, 4);
- el número de manos: 6, 12 (por defecto) o 20;
- el nivel de la IA.

Como el resto de juegos con IA, el Julepe MUST poder jugarse en red.

#### Scenario: Empezar una partida de Julepe
- **WHEN** el jugador elige el Julepe en el menú, elige 6 jugadores y empieza
- **THEN** se abre la mesa del Julepe con 5 cartas en su mano y cinco rivales de la IA

### Requirement: Mesa de bazas con 5 y 6 jugadores
La mesa de bazas MUST admitir 5 y 6 jugadores. Los rivales se reparten así: uno a la derecha, uno a la izquierda y los demás arriba, en el orden de juego (antihorario). Sus nombres son «Rival 1», «Rival 2»… Con 2, 3 y 4 jugadores la mesa no cambia. En 360 × 640 MUST verse entera sin scroll horizontal.

#### Scenario: Seis jugadores en el móvil
- **WHEN** en una pantalla de 360 × 640 empieza una partida de Julepe de 6 jugadores
- **THEN** se ven los cinco rivales y la mano propia sin scroll horizontal

### Requirement: Mesa del Julepe
La mesa del Julepe MUST mostrar:
- la carta de triunfo a la vista;
- el bote;
- las fichas de cada jugador;
- quién juega y quién pasa;
- las bazas de cada uno en la mano;
- el número de la mano.

Según la fase:
- **Decidir:** el jugador ve «Juego» y «Paso». Si está obligado, solo «Juego».
- **Descartar:** el jugador marca las cartas que quiere cambiar y pulsa «Cambiar N» (o «No cambio»). Los demás ven cuántas cartas cambió cada uno.
- **Jugar:** los que pasaron aparecen apagados, sin cartas.

#### Scenario: Descartar desde la mesa
- **WHEN** el jugador juega la mano, marca dos cartas y pulsa «Cambiar 2»
- **THEN** esas dos cartas salen de su mano y entran dos del mazo

### Requirement: Resumen de la mano de Julepe
Al terminar cada mano, la mesa MUST mostrar:
- quién jugó;
- las bazas de cada uno;
- lo que cobró y lo que pagó de julepe cada uno;
- el bote;
- las fichas tras la mano, marcando a los eliminados.

La mesa MUST esperar a que el jugador pulse «Siguiente mano». La pantalla de fin MUST mostrar la clasificación por fichas.

#### Scenario: Fin de una mano de Julepe
- **WHEN** se juega la última baza de una mano
- **THEN** el jugador ve quién cobró y quién pagó julepe y las fichas de cada uno, y la partida espera a que pulse «Siguiente mano»

### Requirement: Remigio en la suite
El menú MUST incluir el Remigio junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de jugadores, de 2 a 5 (por defecto, 2), y el nivel de la IA. Como el resto de juegos con IA, el Remigio MUST poder jugarse en red.

#### Scenario: Empezar una partida de Remigio
- **WHEN** el jugador elige el Remigio en el menú, elige 4 jugadores y empieza
- **THEN** se abre la mesa del Remigio con 7 cartas en su mano y tres rivales de la IA

### Requirement: Mesa del Remigio
La mesa del Remigio MUST mostrar:
- la mano del jugador boca arriba, que se puede ordenar por palos o por números;
- los rivales con su número de cartas y sus puntos;
- el mazo con su número de cartas y el montón con su carta de arriba;
- las combinaciones de cada jugador, con los comodines en su puesto.

El jugador juega su turno así:
- **Robar:** toca el mazo o el montón.
- **Bajar:** elige cartas y pulsa «Bajar». Si un comodín puede ocupar más de un puesto, la mesa pregunta cuál. Si la elección no es una combinación, el botón está desactivado.
- **Añadir:** toca una combinación de cualquier jugador con cartas elegidas. Solo es posible si ya ha bajado en la mano.
- **Cambiar un comodín:** con la carta natural elegida, toca el comodín de la mesa.
- **Descartar:** toca una carta y el montón.

#### Scenario: Bajar una escalera
- **WHEN** tras robar, el jugador elige el 4, el 5 y el 6 de oros y pulsa «Bajar»
- **THEN** la escalera aparece en su zona de la mesa y las cartas salen de su mano

#### Scenario: Añadir a la combinación de un rival
- **WHEN** el jugador ya ha bajado, elige el 7 de copas y toca la escalera del 4 al 6 de copas de un rival
- **THEN** el 7 de copas se añade a esa escalera

### Requirement: Resumen de la mano de Remigio
Al terminar cada mano, la mesa MUST mostrar:
- quién cerró y si fue con remigio;
- los puntos de la mano de cada jugador, con las cartas que le quedaron;
- los totales, marcando a los eliminados.

MUST esperar a que el jugador pulse «Siguiente mano». La pantalla de fin MUST mostrar la clasificación por puntos.

#### Scenario: Fin de una mano de Remigio
- **WHEN** un rival cierra con remigio
- **THEN** el jugador ve que fue remigio, sus puntos dobles y los totales, y la partida espera a que pulse «Siguiente mano»

### Requirement: Tute subastado en la suite
El menú MUST incluir el Tute subastado junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir:
- el número de manos: 4, 8 (por defecto) o 12;
- el nivel de la IA.

Siempre se juega con 4 jugadores. Como el resto de juegos con IA, el Tute subastado MUST poder jugarse en red.

#### Scenario: Empezar una partida de Tute subastado
- **WHEN** el jugador elige el Tute subastado en el menú y empieza
- **THEN** se abre su mesa con 10 cartas en la mano, tres rivales de la IA y la subasta en marcha

### Requirement: Mesa del Tute subastado
La mesa del Tute subastado MUST usar la mesa de bazas de 4 y mostrar además:
- la puja vigente y quién la hizo, y quién ha pasado;
- cuando hay pujador, el triunfo y los puntos que lleva el pujador frente a lo que pujó;
- los cantes de la mano;
- las fichas de cada jugador;
- el número de la mano.

Según la fase:
- **Subasta:** en su turno, el jugador ve «Paso» y las pujas que puede hacer, de la mínima a la máxima, sin scroll horizontal en 360 × 640.
- **Triunfo:** si es el pujador, elige el palo con cuatro botones.
- **Bazas:** juega sus cartas como en el Tute, con las no jugables apagadas, y ve los botones de cantar cuando puede.

#### Scenario: Pujar desde la mesa
- **WHEN** le toca hablar al jugador, nadie ha pujado y pulsa «60»
- **THEN** la mesa muestra que la puja vigente es 60 y es suya

#### Scenario: Elegir el triunfo desde la mesa
- **WHEN** el jugador gana la subasta y pulsa «Copas»
- **THEN** el triunfo es copas y le toca salir

### Requirement: Resumen de la mano del Tute subastado
Al terminar cada mano, la mesa MUST mostrar:
- el pujador, su puja y el triunfo;
- los puntos del pujador y los de los defensores, y si hubo tute;
- si el pujador cumplió;
- lo que ganó o perdió cada jugador y sus fichas tras la mano.

La mesa MUST esperar a que el jugador pulse «Siguiente mano». La pantalla de fin MUST mostrar la clasificación por fichas.

#### Scenario: Fin de una mano de Tute subastado
- **WHEN** se juega la última baza de una mano
- **THEN** el jugador ve si el pujador cumplió y las fichas de cada uno, y la partida espera a que pulse «Siguiente mano»

### Requirement: Cuatrola en la suite
El menú MUST incluir la Cuatrola junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir:
- el número de manos: 4, 8 (por defecto) o 12;
- el nivel de la IA.

Siempre se juega con 4 jugadores. Como el resto de juegos con IA, la Cuatrola MUST poder jugarse en red.

#### Scenario: Empezar una partida de Cuatrola
- **WHEN** el jugador elige la Cuatrola en el menú y empieza
- **THEN** se abre su mesa con 10 cartas en la mano, tres rivales de la IA y la subasta en marcha

### Requirement: Mesa de la Cuatrola
La mesa de la Cuatrola MUST usar la mesa de bazas de 4 y mostrar además:
- lo que ha dicho cada jugador en la subasta;
- cuando hay jugador, su modalidad, el triunfo y la carta llamada;
- el compañero, en cuanto se descubre (y al propio jugador, si tiene la carta llamada);
- las bazas que llevan el jugador con su compañero y los defensores;
- las fichas de cada jugador;
- el número de la mano.

Según la fase:
- **Subasta:** en su turno, el jugador ve «Paso» y las modalidades que puede pujar, «Con rey» y «Solo».
- **Triunfo:** si es el jugador, elige el palo con cuatro botones y, si juega con rey, la carta que llama.
- **Bazas:** juega sus cartas con las no jugables apagadas.

#### Scenario: Pujar con rey y llamar
- **WHEN** el jugador puja «Con rey», gana la subasta, elige oros y llama el Rey de copas
- **THEN** la mesa muestra el triunfo de oros y el Rey de copas llamado

#### Scenario: Saber que eres el compañero
- **WHEN** un rival juega con rey y llama un rey que tiene el jugador
- **THEN** la mesa le indica que es el compañero

### Requirement: Resumen de la mano de Cuatrola
Al terminar cada mano, la mesa MUST mostrar:
- el jugador, la modalidad, el triunfo, la carta llamada y el compañero;
- las bazas de cada bando, si ganó el jugador y si hubo bola;
- lo que ganó o perdió cada jugador y sus fichas tras la mano.

La mesa MUST esperar a que el jugador pulse «Siguiente mano». La pantalla de fin MUST mostrar la clasificación por fichas.

#### Scenario: Fin de una mano de Cuatrola
- **WHEN** se juega la última baza de una mano
- **THEN** el jugador ve si el jugador ganó y las fichas de cada uno, y la partida espera a que pulse «Siguiente mano»

### Requirement: Pirámide en la suite
El menú MUST incluir la Pirámide junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir cuántas veces se recorre el mazo: 3 (por defecto), 1 o sin límite.

#### Scenario: Empezar una partida de Pirámide
- **WHEN** el jugador elige la Pirámide en el menú, ajusta las opciones y empieza
- **THEN** se abre la mesa de la Pirámide con la configuración elegida

### Requirement: Mesa de la Pirámide
La mesa de la Pirámide MUST mostrar la pirámide entera sin scroll horizontal en una pantalla de 360 × 640, con las cartas de cada fila solapando a las de la fila de arriba, y debajo el mazo y el descarte.

El jugador MUST poder:
- quitar una pareja tocando las dos cartas, una tras otra, y una K tocándola;
- cancelar la selección tocando otra vez la carta elegida;
- robar tocando el mazo y dar la vuelta al descarte tocando el mazo vacío;
- deshacer, abandonar y pedir una pista.

Las cartas libres MUST distinguirse de las tapadas. La mesa MUST resaltar la carta elegida y mostrar los movimientos, el tiempo y las vueltas que quedan. Si la partida se atasca, MUST avisar como en el resto de solitarios.

#### Scenario: Quitar una pareja tocando
- **WHEN** el jugador toca un 9 libre y después un 4 libre
- **THEN** las dos cartas desaparecen y los movimientos suben en uno

#### Scenario: Pareja que no suma 13
- **WHEN** el jugador toca un 9 libre y después un 5 libre
- **THEN** no se quita nada y queda elegido el 5

### Requirement: Fin de la Pirámide
Al vaciar la pirámide, la mesa MUST mostrar la victoria con los movimientos y el tiempo. Al abandonar, MUST mostrar la partida como abandonada.

#### Scenario: Ganar la Pirámide
- **WHEN** el jugador quita la última carta de la pirámide
- **THEN** ve la pantalla de victoria con sus movimientos y su tiempo

### Requirement: Golf en la suite
El menú MUST incluir el Golf junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir si la K y el As se tocan (con vuelta) o no (sin vuelta, por defecto).

#### Scenario: Empezar una partida de Golf
- **WHEN** el jugador elige el Golf en el menú, ajusta las opciones y empieza
- **THEN** se abre la mesa del Golf con la configuración elegida

### Requirement: Mesa del Golf
La mesa del Golf MUST mostrar las 7 columnas sin scroll horizontal en una pantalla de 360 × 640, con las cartas de cada columna solapadas de modo que se vea el índice de todas, y debajo el mazo y el descarte.

El jugador MUST poder:
- mover una carta al descarte tocándola;
- robar tocando el mazo;
- deshacer, abandonar y pedir una pista.

Las cartas que se pueden mover MUST distinguirse de las demás. La mesa MUST mostrar los movimientos, el tiempo y las cartas que quedan en el mazo. Si la partida se atasca, MUST avisar como en el resto de solitarios.

#### Scenario: Mover tocando
- **WHEN** el jugador toca la última carta de una columna que vale una más que la del descarte
- **THEN** la carta pasa al descarte y los movimientos suben en uno

#### Scenario: Una carta que no se puede mover
- **WHEN** el jugador toca una carta que no se puede mover
- **THEN** no cambia nada

### Requirement: Fin del Golf
Al vaciar las columnas, la mesa MUST mostrar la victoria con los movimientos y el tiempo. Al abandonar, MUST mostrar la partida como abandonada.

#### Scenario: Ganar el Golf
- **WHEN** el jugador mueve la última carta de las columnas
- **THEN** ve la pantalla de victoria con sus movimientos y su tiempo

### Requirement: Mentiroso en la suite
El menú MUST incluir el Mentiroso junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de jugadores, de 3 a 6 (por defecto, 4), y el nivel de la IA. Como el resto de juegos con IA, el Mentiroso MUST poder jugarse en red.

#### Scenario: Empezar una partida de Mentiroso
- **WHEN** el jugador elige el Mentiroso en el menú y empieza con 4 jugadores
- **THEN** se abre su mesa con 13 cartas en la mano y tres rivales de la IA

### Requirement: Mesa del Mentiroso
La mesa del Mentiroso MUST mostrar:
- los rivales con su número de cartas;
- el montón con su número de cartas y el valor que toca declarar;
- la última bajada («Rival 2: 3 sietes»);
- la mano propia ordenada por valor.

En su turno, el jugador:
- elige de 1 a 4 cartas de su mano y pulsa «Bajar N»;
- si hay una bajada anterior, puede pulsar antes «¡Mentiroso!»;
- si el anterior se quedó sin cartas, solo ve «Me lo creo» y «¡Mentiroso!».

Al desconfiar, MUST verse un momento las cartas descubiertas y quién se lleva el montón. La mesa MUST caber en 360 × 640 sin scroll horizontal con 6 jugadores.

#### Scenario: Bajar desde la mesa
- **WHEN** al jugador le toca declarar Ases, elige dos cartas y pulsa «Bajar 2»
- **THEN** las cartas salen de su mano, el montón crece en 2 y la mesa muestra «Tú: 2 Ases»

#### Scenario: Desconfiar desde la mesa
- **WHEN** un rival acaba de bajar y el jugador pulsa «¡Mentiroso!»
- **THEN** ve las cartas descubiertas y quién se lleva el montón

### Requirement: Fin del Mentiroso
Al terminar, la pantalla de fin MUST mostrar quién se ha quedado sin cartas y cuántas le quedaron a cada uno de los demás.

#### Scenario: Ganar el Mentiroso
- **WHEN** el jugador baja sus últimas cartas y el siguiente le cree
- **THEN** ve la pantalla de victoria con las cartas que les quedaron a los rivales

### Requirement: Ocho loco en la suite
El menú MUST incluir el Ocho loco junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de jugadores, de 2 a 5 (por defecto, 4), y el nivel de la IA. Como el resto de juegos con IA, el Ocho loco MUST poder jugarse en red.

#### Scenario: Empezar una partida de Ocho loco
- **WHEN** el jugador elige el Ocho loco en el menú y empieza con 4 jugadores
- **THEN** se abre su mesa con 5 cartas en la mano, tres rivales de la IA y una carta en el descarte

### Requirement: Mesa del Ocho loco
La mesa del Ocho loco MUST mostrar:
- los rivales con su número de cartas y su última acción;
- el mazo con su número de cartas;
- el descarte con la carta de arriba y el palo que toca, destacado cuando lo eligió un 8;
- la mano propia, con las cartas jugables destacadas en su turno;
- los puntos de cada jugador.

En su turno, el jugador:
- toca una carta jugable para jugarla;
- al jugar un 8, elige el palo entre cuatro botones;
- si no tiene jugables, pulsa «Robar»; con la carta robada, puede jugarla o pulsar «Pasar».

Al terminar cada mano, MUST verse un resumen con quién la ganó, los puntos de lo que le quedó a cada uno y los totales, antes de repartir la siguiente. La mesa MUST caber en 360 × 640 sin scroll horizontal con 5 jugadores.

#### Scenario: Jugar un 8 desde la mesa
- **WHEN** el jugador toca un 8 de su mano y elige corazones
- **THEN** el 8 queda arriba del descarte y la mesa muestra que toca corazones

#### Scenario: Robar y pasar desde la mesa
- **WHEN** el jugador no tiene jugables, pulsa «Robar» y la carta robada no casa
- **THEN** la carta entra en su mano y solo puede pulsar «Pasar»

### Requirement: Fin del Ocho loco
Al terminar, la pantalla de fin MUST mostrar quién llegó a 100 y los puntos de cada jugador.

#### Scenario: Ganar el Ocho loco
- **WHEN** el jugador llega a 100 puntos al ganar una mano
- **THEN** ve la pantalla de victoria con los puntos de todos

### Requirement: Picas en la suite
El menú MUST incluir Picas junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA. Como el resto de juegos con IA, Picas MUST poder jugarse en red.

#### Scenario: Empezar una partida de Picas
- **WHEN** el jugador elige Picas en el menú y empieza
- **THEN** se abre su mesa con 13 cartas en la mano, un compañero enfrente y dos rivales de la IA

### Requirement: Mesa de Picas
La mesa de Picas MUST usar la mesa de bazas compartida y mostrar:
- junto a cada jugador, su apuesta y las bazas que lleva en la mano («3 / 1»), o «Nil»;
- en la barra de información, el contrato y las bazas de cada pareja, los puntos y los sacos de cada pareja, y si las picas están rotas;
- la baza en curso y la última baza.

Cuando le toca apostar, el jugador MUST ver una ventana con su mano y botones para Nil y de 1 a 13, con las apuestas de los que ya hablaron. Durante las bazas solo MUST poder tocar las cartas legales.

Al terminar cada mano, MUST verse un resumen con las apuestas, las bazas, los puntos de cada pareja, los sacos y los totales, antes de repartir la siguiente.

#### Scenario: Apostar desde la mesa
- **WHEN** al jugador le toca apostar y pulsa «4»
- **THEN** su apuesta aparece junto a su nombre y le toca al siguiente

#### Scenario: Salir sin picas rotas
- **WHEN** al jugador le toca salir, las picas no están rotas y tiene otras cartas
- **THEN** sus picas no se pueden tocar

### Requirement: Fin de Picas
Al terminar, la pantalla de fin MUST mostrar qué pareja ganó, con los puntos de las dos y el resumen de la última mano.

#### Scenario: Ganar Picas
- **WHEN** la pareja del jugador llega a 500 puntos con más que la otra
- **THEN** ve la pantalla de victoria con los puntos de las dos parejas

### Requirement: TriPeaks en la suite
El menú MUST incluir TriPeaks junto al resto de juegos. No tiene opciones de reglas: al elegirlo se MUST poder empezar directamente.

#### Scenario: Empezar una partida de TriPeaks
- **WHEN** el jugador elige TriPeaks en el menú y empieza
- **THEN** se abre la mesa de TriPeaks con los tres picos repartidos

### Requirement: Mesa de TriPeaks
La mesa de TriPeaks MUST mostrar los tres picos con sus cartas solapadas como en una pirámide, las boca abajo con su dorso, y debajo el mazo y el descarte. MUST caber sin scroll horizontal en una pantalla de 360 × 640.

El jugador MUST poder:
- quitar una carta tocándola;
- robar tocando el mazo;
- deshacer, abandonar y pedir una pista.

Las cartas que se pueden quitar MUST distinguirse de las demás. La mesa MUST mostrar los movimientos, el tiempo, las cartas que quedan en el mazo, los puntos y la racha en curso. Si la partida se atasca, MUST avisar como en el resto de solitarios.

#### Scenario: Quitar tocando
- **WHEN** el jugador toca una carta sin nada encima que vale una más que la del descarte
- **THEN** la carta pasa al descarte y los puntos y la racha suben

#### Scenario: Una carta que no se puede quitar
- **WHEN** el jugador toca una carta que no encaja o que está tapada
- **THEN** no cambia nada

### Requirement: Fin de TriPeaks
Al despejar los tres picos, la mesa MUST mostrar la victoria con los puntos, los movimientos y el tiempo. Al abandonar, MUST mostrar la partida como abandonada con los puntos conseguidos.

#### Scenario: Ganar TriPeaks
- **WHEN** el jugador quita la última carta de los picos
- **THEN** ve la pantalla de victoria con sus puntos, sus movimientos y su tiempo

### Requirement: Blackjack en la suite
El menú MUST incluir el Blackjack junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de jugadores (de 1 a 4; 2 por defecto), el número de manos (5, 10 o 20; 10 por defecto) y el nivel de la IA. Como el resto de juegos con IA, el Blackjack MUST poder jugarse en red.

#### Scenario: Empezar una partida de Blackjack
- **WHEN** el jugador elige el Blackjack en el menú y empieza con las opciones por defecto
- **THEN** se abre su mesa con la banca, un rival de la IA y los botones para apostar

### Requirement: Mesa del Blackjack
La mesa del Blackjack MUST mostrar:
- arriba, la banca con sus cartas (la tapada con su dorso) y su valor cuando se conoce;
- cada jugador con sus manos, el valor de cada una, su apuesta y sus fichas, con la mano que se juega destacada;
- las manos jugadas y las que quedan.

En la apuesta, el jugador MUST ver botones con las apuestas legales (de 2 a 20). En su turno, MUST ver los botones «Pedir», «Plantarse» y, cuando se pueda, «Doblar» y «Separar». Al terminar cada mano MUST verse un resumen con las cartas de la banca y lo que gana o pierde cada mano, antes de la siguiente. La mesa MUST caber en 360 × 640 sin scroll horizontal con 4 jugadores.

#### Scenario: Pedir desde la mesa
- **WHEN** al jugador le toca y pulsa «Pedir»
- **THEN** recibe una carta y el valor de su mano se actualiza

#### Scenario: Separar desde la mesa
- **WHEN** el jugador tiene una pareja y pulsa «Separar»
- **THEN** la mesa muestra sus dos manos y destaca la que juega

### Requirement: Fin del Blackjack
Al terminar, la pantalla de fin MUST mostrar las fichas de cada jugador ordenadas de más a menos y el resumen de la última mano.

#### Scenario: Ganar el Blackjack
- **WHEN** acaba la última mano y el jugador es quien más fichas tiene
- **THEN** ve la pantalla de victoria con las fichas de todos

### Requirement: Gin Rummy en la suite
El menú MUST incluir el Gin Rummy junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA. Como el resto de juegos con IA, el Gin Rummy MUST poder jugarse en red.

#### Scenario: Empezar una partida de Gin Rummy
- **WHEN** el jugador elige el Gin Rummy en el menú y empieza con las opciones por defecto
- **THEN** se abre su mesa con su mano de 10 cartas, el mazo, el descarte y el botón para pasar la primera carta

### Requirement: Mesa del Gin Rummy
La mesa del Gin Rummy MUST mostrar:
- arriba, el rival con el número de cartas que tiene y, a la vista, las que cogió del descarte;
- en el centro, el mazo con las cartas que quedan y el descarte con su carta de arriba;
- abajo, la mano propia ordenada con sus combinaciones juntas y marcadas, y sus puntos sueltos;
- los puntos y manos ganadas de cada jugador.

Como en el Chinchón, el jugador MUST robar tocando (o arrastrando) el mazo o el descarte, y descartar eligiendo una carta de su mano y pulsando «Descartar» o arrastrándola al descarte. Con la carta elegida MUST ver también el botón «Cerrar» (o «¡Gin!» si cierra sin puntos sueltos), activo solo si con esa carta se puede cerrar. Al terminar cada mano MUST verse un resumen con las dos manos destapadas, lo colocado y los puntos, antes de la siguiente. La mesa MUST caber en 360 × 640 sin scroll horizontal con 11 cartas en la mano.

#### Scenario: Robar y descartar desde la mesa
- **WHEN** al jugador le toca, toca el mazo, elige una carta de su mano y pulsa «Descartar»
- **THEN** roba una carta y la carta elegida pasa al descarte

#### Scenario: Cerrar desde la mesa
- **WHEN** el jugador elige una carta con la que puede cerrar y pulsa «Cerrar»
- **THEN** la mano termina y ve el resumen con las dos manos destapadas

### Requirement: Fin del Gin Rummy
Al terminar, la pantalla de fin MUST mostrar el marcador final de cada jugador desglosado (puntos, bonos por mano, bono de partida y si se dobla) y el resumen de la última mano.

#### Scenario: Ganar el Gin Rummy
- **WHEN** acaba la mano en la que el jugador llega a 100
- **THEN** ve la pantalla de victoria con el marcador final desglosado

### Requirement: Yukon en la suite
El menú MUST incluir el Yukon junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir cómo se construye en las columnas: por colores alternos (por defecto) o por palo (Solitario ruso).

#### Scenario: Empezar una partida de Yukon
- **WHEN** el jugador elige el Yukon en el menú y empieza con las opciones por defecto
- **THEN** se abre la mesa del Yukon con las 7 columnas repartidas y las 4 fundaciones vacías

### Requirement: Mesa del Yukon
La mesa del Yukon MUST mostrar las 4 fundaciones arriba y las 7 columnas debajo, con las cartas boca abajo con su dorso y las boca arriba solapadas de forma que se vea el valor de cada una. MUST caber sin scroll horizontal en una pantalla de 360 × 640.

Como en el Klondike, el jugador MUST poder:
- mover cualquier carta boca arriba con todo lo que tiene encima, arrastrándola o tocándola y tocando el destino;
- subir una carta a las fundaciones con un doble toque;
- deshacer, autocompletar cuando se pueda, abandonar y pedir una pista.

La mesa MUST mostrar los movimientos y el tiempo, y avisar si la partida se atasca, como en el resto de solitarios.

#### Scenario: Mover un grupo desde la mesa
- **WHEN** el jugador arrastra una carta boca arriba del medio de una columna sobre una carta en la que encaja
- **THEN** esa carta y todas las que tenía encima pasan a la otra columna

#### Scenario: Doble toque a la fundación
- **WHEN** el jugador hace doble toque en un as que es la última carta de su columna
- **THEN** el as sube a una fundación

### Requirement: Fin del Yukon
Al subir las 52 cartas, la mesa MUST mostrar la victoria con los movimientos y el tiempo, y avisar si se ha batido un récord. Al abandonar, MUST mostrar la partida como abandonada.

#### Scenario: Ganar el Yukon
- **WHEN** la última carta sube a una fundación
- **THEN** el jugador ve la pantalla de victoria con sus movimientos y su tiempo

### Requirement: Rummy 500 en la suite
El menú MUST incluir el Rummy 500 junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de jugadores, de 2 a 4 (por defecto, 2), y el nivel de la IA. Como el resto de juegos con IA, el Rummy 500 MUST poder jugarse en red.

#### Scenario: Empezar una partida de Rummy 500
- **WHEN** el jugador elige el Rummy 500 en el menú y empieza con las opciones por defecto
- **THEN** se abre la mesa del Rummy 500 con 13 cartas en su mano y un rival de la IA

### Requirement: Mesa del Rummy 500
La mesa del Rummy 500 MUST mostrar:
- la mano del jugador boca arriba, que se puede ordenar por palos o por números;
- los rivales con su número de cartas y sus puntos;
- el mazo con su número de cartas y el descarte abierto en abanico, con todas sus cartas;
- las combinaciones de la mesa, marcando las cartas que puso cada jugador;
- la carta obligada pendiente, si la hay.

Como en el Remigio, el jugador juega su turno así:
- **Robar:** toca el mazo, o toca una carta del descarte para cogerla con todas las de encima. Las cartas del descarte desde las que no se puede coger no responden.
- **Bajar:** elige cartas y pulsa «Bajar». Si la elección no es una combinación, el botón está desactivado.
- **Añadir:** con una carta elegida, toca una combinación de la mesa.
- **Descartar:** elige una carta y pulsa «Descartar», o la arrastra al descarte.

La mesa MUST caber en 360 × 640 sin scroll horizontal con 4 jugadores.

#### Scenario: Coger varias del descarte
- **WHEN** el jugador toca una carta del descarte que tiene otras dos encima y puede usar
- **THEN** las tres pasan a su mano y la mesa le avisa de que tiene que usar la de más abajo

#### Scenario: Bajar una escalera
- **WHEN** tras robar, el jugador elige el 4, el 5 y el 6 de diamantes y pulsa «Bajar»
- **THEN** la escalera aparece en la mesa marcada como suya y las cartas salen de su mano

### Requirement: Resumen de la mano y fin del Rummy 500
Al terminar cada mano, la mesa MUST mostrar quién cerró (o que se acabó el mazo) y, de cada jugador, los puntos bajados, los que le quedaron en la mano, los de la mano y el total, y esperar a que pulse «Siguiente mano». Al terminar la partida, la pantalla de fin MUST mostrar los puntos de cada jugador ordenados y el resumen de la última mano.

#### Scenario: Fin de una mano de Rummy 500
- **WHEN** un rival descarta su última carta
- **THEN** el jugador ve el resumen con los puntos de cada uno, y la partida espera a que pulse «Siguiente mano»

### Requirement: Canfield en la suite
El menú MUST incluir el Canfield junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir si se roba de 3 en 3 (por defecto) o de 1 en 1.

#### Scenario: Empezar una partida de Canfield
- **WHEN** el jugador elige el Canfield en el menú y empieza con las opciones por defecto
- **THEN** se abre la mesa del Canfield con la reserva, el mazo, la primera fundación con la base y las 4 columnas

### Requirement: Mesa del Canfield
La mesa del Canfield MUST mostrar:
- arriba, el mazo, el descarte y las 4 fundaciones, con la base a la vista;
- debajo, la reserva con su carta de arriba y cuántas quedan, y las 4 columnas con las cartas solapadas de forma que se vea el valor de cada una.

Como en el Klondike, el jugador MUST poder robar tocando el mazo; mover cartas y tramos arrastrándolos o tocándolos y tocando el destino; subir una carta a las fundaciones con un doble toque; y deshacer, autocompletar cuando se pueda, abandonar y pedir una pista. La mesa MUST mostrar los movimientos y el tiempo, avisar si la partida se atasca y caber sin scroll horizontal en una pantalla de 360 × 640.

#### Scenario: Jugar la reserva
- **WHEN** el jugador toca la carta de arriba de la reserva y luego una columna en la que encaja
- **THEN** la carta pasa a esa columna y se descubre la siguiente de la reserva

#### Scenario: Doble toque a la fundación
- **WHEN** el jugador hace doble toque en una carta del número base que es la última de su columna
- **THEN** la carta sube a una fundación vacía

### Requirement: Fin del Canfield
Al subir las 52 cartas, la mesa MUST mostrar la victoria con los movimientos y el tiempo, y avisar si se ha batido un récord. Al abandonar, MUST mostrar la partida como abandonada.

#### Scenario: Ganar el Canfield
- **WHEN** la última carta sube a una fundación
- **THEN** el jugador ve la pantalla de victoria con sus movimientos y su tiempo

### Requirement: Texas Hold'em en la suite
El menú MUST incluir el Texas Hold'em junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de jugadores, de 2 a 6 (por defecto, 4), y el nivel de la IA. Como el resto de juegos con IA, el Texas Hold'em MUST poder jugarse en red.

#### Scenario: Empezar una partida de Texas Hold'em
- **WHEN** el jugador elige el Texas Hold'em en el menú y empieza con las opciones por defecto
- **THEN** se abre su mesa con sus dos cartas, tres rivales de la IA y las ciegas puestas

### Requirement: Mesa del Texas Hold'em
La mesa del Texas Hold'em MUST mostrar:
- los rivales, con sus fichas, su apuesta en la ronda, si se han retirado o van all-in y quién tiene el botón; sus cartas, tapadas salvo en el showdown;
- en el centro, las cartas comunes, el bote y los botes secundarios, y las ciegas y la mano;
- abajo, las dos cartas propias, sus fichas y su apuesta.

En su turno, el jugador MUST ver los botones «Retirarse», «Pasar» o «Igualar N», y «Apostar» o «Subir», con un selector de cantidad entre el mínimo y todas sus fichas y atajos para el mínimo, medio bote, el bote y all-in. La mesa MUST caber en 360 × 640 sin scroll horizontal con 6 jugadores.

#### Scenario: Igualar desde la mesa
- **WHEN** al jugador le toca con una apuesta de 6 que igualar y pulsa «Igualar 6»
- **THEN** su apuesta en la ronda pasa a 6 y sus fichas bajan en lo que puso

#### Scenario: Subir con el atajo del bote
- **WHEN** al jugador le toca, pulsa el atajo «Bote» y después «Subir»
- **THEN** sube a la cantidad que da el bote

### Requirement: Resumen de la mano y fin del Texas Hold'em
Al terminar cada mano, la mesa MUST mostrar las cartas comunes, las manos enseñadas con el nombre de su jugada y quién se lleva cada bote y cuánto, y esperar a que el jugador pulse «Siguiente mano». Si la mano se ganó sin showdown, MUST decir quién se llevó el bote sin enseñar. Al terminar la partida, la pantalla de fin MUST mostrar la clasificación por orden de eliminación.

#### Scenario: Showdown en la mesa
- **WHEN** dos jugadores llegan al river y se enseñan las manos
- **THEN** el resumen muestra las dos manos, su jugada (por ejemplo «Doble pareja») y quién gana el bote

### Requirement: Culo en la suite
El menú MUST incluir el Culo junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de jugadores, de 3 a 6 (por defecto, 4), y el nivel de la IA. Como el resto de juegos con IA, el Culo MUST poder jugarse en red.

#### Scenario: Empezar una partida de Culo
- **WHEN** el jugador elige el Culo en el menú y empieza con las opciones por defecto
- **THEN** se abre su mesa con sus 10 cartas ordenadas de menor a mayor y tres rivales de la IA

### Requirement: Mesa del Culo
La mesa del Culo MUST mostrar:
- los rivales, con cuántas cartas tienen, su cargo de la mano anterior, si han pasado en la ronda y, si ya han salido, su puesto;
- en el centro, la jugada que hay que superar y quién la hizo, y la mano que se juega;
- abajo, la mano propia ordenada de menor a mayor.

En su turno, el jugador MUST poder marcar cartas de su mano y pulsar «Jugar», que solo se activa si las marcadas forman una jugada legal, o «Pasar» si puede pasar. Cuando hay una jugada que superar, al tocar una carta la mesa MUST marcar también otras de su valor hasta el número de cartas que pide la ronda, para que superar sea un solo toque más; al abrir, cada toque marca o desmarca una sola carta. En el intercambio, el presidente o el vicepresidente MUST marcar las cartas que devuelve y pulsar «Devolver»; los demás ven qué intercambio se está haciendo. La mesa MUST caber en 360 × 640 sin scroll horizontal con 6 jugadores.

#### Scenario: Superar desde la mesa
- **WHEN** la jugada que hay que superar son dos cincos y el jugador toca uno de sus dos sietes
- **THEN** quedan marcados los dos sietes, se activa «Jugar», y al pulsarlo pasan al centro

#### Scenario: Devolver en el intercambio
- **WHEN** empieza la segunda mano, el jugador es el presidente, marca dos cartas y pulsa «Devolver»
- **THEN** esas cartas salen de su mano y empieza la mano

### Requirement: Resumen de la mano y fin del Culo
Al terminar cada mano, la mesa MUST mostrar el orden de salida con el cargo y los puntos de cada uno y el marcador, y esperar a que el jugador pulse «Siguiente mano». Al terminar la partida, la pantalla de fin MUST mostrar la clasificación con los puntos de cada uno.

#### Scenario: Resumen tras una mano
- **WHEN** termina la primera mano
- **THEN** el resumen muestra quién es presidente y quién es culo, con sus puntos, y el marcador de la partida

### Requirement: Canasta en la suite
El menú MUST incluir la Canasta junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; se juega siempre con 4 jugadores en parejas, con el compañero de la IA enfrente. Como el resto de juegos con IA, la Canasta MUST poder jugarse en red.

#### Scenario: Empezar una partida de Canasta
- **WHEN** el jugador elige la Canasta en el menú y empieza
- **THEN** se abre su mesa con sus 11 cartas, su compañero enfrente, los dos rivales a los lados y el pozo con una carta

### Requirement: Mesa de la Canasta
La mesa de la Canasta MUST mostrar:
- los demás jugadores, con cuántas cartas tienen;
- las combinaciones de cada pareja, agrupadas por valor, con cuántas cartas tienen, y las canastas marcadas como limpias o sucias;
- los treses rojos de cada pareja;
- el pozo, con la carta de arriba, cuántas cartas tiene y si está congelado o tapado; el mazo, con cuántas cartas quedan;
- el marcador y, mientras su pareja no ha bajado, el mínimo de la primera bajada y lo que lleva bajado en el turno;
- abajo, la mano propia ordenada por valor.

En su turno, el jugador MUST poder:
- robar del mazo o, si puede, llevarse el pozo, marcando antes las cartas de la mano que van con la carta de arriba;
- marcar cartas de su mano y bajarlas como combinación nueva, o añadirlas a una combinación de su pareja tocándola;
- deshacer lo bajado en el turno mientras no llega al mínimo;
- descartar una carta marcada.

Los botones MUST activarse solo cuando las cartas marcadas forman una jugada legal. La mesa MUST caber en 360 × 640 sin scroll horizontal.

#### Scenario: Bajar desde la mesa
- **WHEN** la pareja del jugador ya ha bajado y él marca tres jotas y pulsa «Bajar»
- **THEN** aparece una combinación de jotas de su pareja y las tres jotas salen de su mano

#### Scenario: Llevarse el pozo desde la mesa
- **WHEN** arriba del pozo hay un 6, el jugador marca dos seises de su mano y pulsa «Tomar el pozo»
- **THEN** su pareja tiene una combinación de seises y las demás cartas del pozo pasan a su mano

### Requirement: Resumen de la mano y fin de la Canasta
Al terminar cada mano, la mesa MUST mostrar el desglose de cada pareja: cartas bajadas, canastas, treses rojos, cierre, cartas en la mano, el total de la mano y el marcador. Después MUST esperar a que el jugador pulse «Siguiente mano». Al terminar la partida, la pantalla de fin MUST mostrar el último desglose y el marcador final.

#### Scenario: Resumen tras una mano
- **WHEN** termina una mano
- **THEN** el resumen muestra el desglose de las dos parejas y el marcador

### Requirement: Cuarenta ladrones en la suite
El menú MUST incluir Cuarenta ladrones junto al resto de juegos. No tiene opciones: se empieza directamente.

#### Scenario: Empezar una partida de Cuarenta ladrones
- **WHEN** el jugador elige Cuarenta ladrones en el menú y empieza
- **THEN** se abre su mesa con el mazo, el descarte, las 8 fundaciones y las 10 columnas de 4 cartas

### Requirement: Mesa de Cuarenta ladrones
La mesa de Cuarenta ladrones MUST mostrar:
- arriba, el mazo con cuántas cartas quedan, el descarte y las 8 fundaciones;
- debajo, las 10 columnas, con las cartas solapadas de forma que se vea el valor de cada una.

Como en el Klondike, el jugador MUST poder:
- robar tocando el mazo;
- mover cartas y tramos, arrastrándolos o tocándolos y tocando el destino;
- subir una carta a las fundaciones con un doble toque;
- deshacer, autocompletar cuando se pueda, abandonar y pedir una pista.

La mesa MUST mostrar los movimientos y el tiempo, avisar si la partida se atasca y caber sin scroll horizontal en una pantalla de 360 × 640.

#### Scenario: Mover una carta
- **WHEN** el jugador toca el 7 de picas al final de una columna y luego una columna que acaba en el 8 de picas
- **THEN** el 7 pasa a esa columna

#### Scenario: Doble toque a la fundación
- **WHEN** el jugador hace doble toque en un As que es la última carta de su columna
- **THEN** el As sube a una fundación vacía

### Requirement: Fin de Cuarenta ladrones
Al subir las 104 cartas, la mesa MUST mostrar la victoria con los movimientos y el tiempo, y avisar si se ha batido un récord. Al abandonar, MUST mostrar la partida como abandonada.

#### Scenario: Ganar Cuarenta ladrones
- **WHEN** la última carta sube a una fundación
- **THEN** el jugador ve la pantalla de victoria con sus movimientos y su tiempo

### Requirement: Whist en la suite
El menú MUST incluir el Whist junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; se juega siempre con 4 jugadores en parejas, con el compañero enfrente. Como el resto de juegos con IA, el Whist MUST poder jugarse en red.

#### Scenario: Empezar una partida de Whist
- **WHEN** el jugador elige el Whist en el menú y empieza
- **THEN** se abre su mesa con sus 13 cartas, el compañero enfrente, los rivales a los lados y el triunfo a la vista

### Requirement: Mesa del Whist
La mesa del Whist MUST mostrar:
- los demás jugadores con cuántas cartas tienen;
- la baza en curso en el centro;
- el triunfo: su palo y, mientras el repartidor no la juegue, la carta;
- quién reparte, las bazas que lleva cada pareja en la mano, y los puntos y los juegos de cada pareja.

En su turno, el jugador MUST poder jugar una carta legal tocándola; las que no puede jugar MUST verse apagadas. La mesa MUST caber en 360 × 640 sin scroll horizontal.

#### Scenario: Jugar una carta
- **WHEN** al jugador le toca y toca una carta del palo de salida
- **THEN** la carta pasa a la baza en curso

### Requirement: Resumen de la mano y fin del Whist
Al terminar cada mano, la mesa MUST mostrar las bazas de cada pareja, los puntos que suma, el marcador y los juegos, y avisar si alguna pareja ha ganado un juego. Después MUST esperar a que el jugador pulse «Siguiente mano». Al terminar la partida, la pantalla de fin MUST mostrar los juegos ganados por cada pareja.

#### Scenario: Resumen tras una mano
- **WHEN** termina una mano en la que una pareja hizo 8 bazas
- **THEN** el resumen muestra 8 bazas y 2 puntos para esa pareja

### Requirement: Sevens en la suite
El menú MUST incluir el Sevens junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de jugadores, de 3 a 6 (por defecto, 4), y el nivel de la IA. Como el resto de juegos con IA, el Sevens MUST poder jugarse en red.

#### Scenario: Empezar una partida de Sevens
- **WHEN** el jugador elige el Sevens en el menú y empieza con las opciones por defecto
- **THEN** se abre su mesa con sus 13 cartas y tres rivales de la IA

### Requirement: Mesa del Sevens
La mesa del Sevens MUST mostrar:
- las cuatro escaleras, una por palo, con las cartas puestas de la más baja a la más alta y el hueco del 7 en los palos sin abrir;
- los rivales, con cuántas cartas tienen y su última acción;
- abajo, la mano propia, con las cartas jugables resaltadas.

En su turno, el jugador MUST poder jugar una carta legal tocándola, o pulsar «Pasar» si no tiene ninguna. La mesa MUST caber en 360 × 640 sin scroll horizontal con 6 jugadores.

#### Scenario: Jugar una carta
- **WHEN** al jugador le toca y toca el 8 de corazones, con la escalera de corazones en el 7
- **THEN** la escalera de corazones pasa a ir del 7 al 8

### Requirement: Resumen de la mano y fin del Sevens
Al terminar cada mano, la mesa MUST mostrar quién se quedó sin cartas, las cartas que le quedaron a cada uno y los totales, y esperar a que el jugador pulse «Siguiente mano». Al terminar la partida, la pantalla de fin MUST mostrar la clasificación con los puntos.

#### Scenario: Resumen tras una mano
- **WHEN** termina una mano
- **THEN** el resumen muestra quién ganó la mano y los puntos de cada uno

### Requirement: Scorpion en la suite
El menú MUST incluir el Scorpion junto al resto de juegos. No tiene opciones: se empieza directamente.

#### Scenario: Empezar una partida de Scorpion
- **WHEN** el jugador elige el Scorpion en el menú y empieza
- **THEN** se abre su mesa con las 7 columnas y la reserva

### Requirement: Mesa del Scorpion
La mesa del Scorpion MUST mostrar las 7 columnas con las cartas solapadas, de forma que se vea el valor de cada una (las tapadas, más juntas), y la reserva con cuántas cartas le quedan.

El jugador MUST poder:
- mover una carta con las que tiene encima, arrastrándola o tocándola y tocando el destino;
- repartir la reserva tocándola;
- deshacer, abandonar y pedir una pista.

La mesa MUST mostrar los movimientos y el tiempo, avisar si la partida se atasca y caber sin scroll horizontal en una pantalla de 360 × 640.

#### Scenario: Mover desde la mesa
- **WHEN** el jugador toca el 6 de picas de una columna y después una columna que acaba en el 7 de picas
- **THEN** el 6 de picas y las cartas que tenía encima pasan a esa columna

### Requirement: Fin del Scorpion
Al completar las cuatro escaleras, la mesa MUST mostrar la victoria con los movimientos y el tiempo, y avisar si se ha batido un récord. Al abandonar, MUST mostrar la partida como abandonada.

#### Scenario: Ganar el Scorpion
- **WHEN** el último movimiento completa las cuatro escaleras
- **THEN** el jugador ve la pantalla de victoria con sus movimientos y su tiempo

### Requirement: Casino en la suite
El menú MUST incluir el Casino junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de jugadores (2, 3 o 4), si con 4 se juega en parejas, y el nivel de la IA. Como el resto de juegos con IA, el Casino MUST poder jugarse en red.

#### Scenario: Empezar una partida de Casino
- **WHEN** el jugador elige el Casino en el menú y empieza con las opciones por defecto
- **THEN** se abre su mesa con sus 4 cartas, un rival y 4 cartas en la mesa

### Requirement: Mesa del Casino
La mesa del Casino MUST mostrar:
- los rivales, con cuántas cartas tienen y cuántas han recogido;
- la mesa: las cartas sueltas y cada construcción como un montón con su valor, su dueño y la marca de múltiple;
- el mazo, con cuántas cartas quedan, y los puntos;
- abajo, la mano propia.

En su turno, el jugador MUST tocar una carta de su mano para ver las jugadas que puede hacer con ella (recoger, cada construcción posible y dejar), con las cartas de la mesa que se llevaría o usaría resaltadas, y elegir una. Si la carta solo tiene una jugada, MUST hacerla al tocar la mesa. La mesa MUST caber en 360 × 640 sin scroll horizontal con 4 jugadores.

#### Scenario: Recoger desde la mesa
- **WHEN** el jugador toca un 8, que puede recoger un 8 de la mesa, y elige «Recoger»
- **THEN** el 8 de la mesa sale de ella y su cuenta de recogidas sube en 2

#### Scenario: Construir desde la mesa
- **WHEN** el jugador toca un 3, con un 5 en la mesa y un 8 en la mano, y elige «Construir 8»
- **THEN** aparece en la mesa una construcción de 8 suya con el 5 y el 3

### Requirement: Resumen de la mano y fin del Casino
Al terminar cada mano, la mesa MUST mostrar el desglose de puntos de cada jugador o pareja (cartas, picas, Big Casino, Little Casino, Ases y barridas) y los totales, y esperar a que el jugador pulse «Siguiente mano». Al terminar la partida, la pantalla de fin MUST mostrar el último desglose y la clasificación.

#### Scenario: Resumen tras una mano
- **WHEN** termina una mano
- **THEN** el resumen muestra quién se llevó las cartas, las picas, el Big Casino y el Little Casino, y los totales

### Requirement: Durak en la suite
El menú MUST incluir el Durak junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de jugadores (de 2 a 6) y el nivel de la IA. Como el resto de juegos con IA, el Durak MUST poder jugarse en red.

#### Scenario: Empezar una partida de Durak
- **WHEN** el jugador elige el Durak en el menú y empieza con las opciones por defecto
- **THEN** se abre su mesa con sus 6 cartas, un rival, el mazo y la carta del triunfo

### Requirement: Mesa del Durak
La mesa del Durak MUST mostrar:
- los rivales, con cuántas cartas tienen, quién ataca y quién defiende, y quién ha salido;
- el mazo con cuántas cartas quedan y la carta del triunfo debajo, o el palo del triunfo cuando ya no queda mazo;
- la mesa, con cada carta de ataque y encima la que la gana;
- cuántas cartas hay en el descarte;
- abajo, la mano propia.

En su turno, el jugador MUST jugar tocando una carta de su mano y después la mesa, como en el resto de juegos. Al defender, MUST haber un botón «Me las llevo»; al echar, un botón «Paso». La mesa MUST caber en 360 × 640 sin scroll horizontal con 6 jugadores.

#### Scenario: Defender desde la mesa
- **WHEN** el jugador defiende y toca una carta que gana el ataque y luego la mesa
- **THEN** su carta queda encima de la de ataque

#### Scenario: Llevarse las cartas desde la mesa
- **WHEN** el jugador defiende y pulsa «Me las llevo»
- **THEN** las cartas de la mesa pasan a su mano

### Requirement: Fin del Durak
Al terminar la partida, la pantalla de fin MUST decir quién es el durak (o que ha habido empate) y el orden en que salieron los demás.

#### Scenario: Pantalla de fin
- **WHEN** termina una partida de Durak
- **THEN** la pantalla de fin muestra quién es el durak y el orden de salida

### Requirement: Euchre en la suite
El menú MUST incluir el Euchre junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; el Euchre se juega siempre con 4 en parejas. Como el resto de juegos con IA, el Euchre MUST poder jugarse en red.

#### Scenario: Empezar una partida de Euchre
- **WHEN** el jugador elige el Euchre en el menú y empieza
- **THEN** se abre su mesa con sus 5 cartas, tres rivales (uno de ellos su compañero) y la carta vuelta

### Requirement: Mesa del Euchre
La mesa del Euchre MUST usar la mesa de bazas común, y mostrar además:
- la carta vuelta mientras se elige el triunfo;
- el triunfo, quién lo eligió y si juega solo;
- las bazas de cada pareja y los puntos de la partida.

Mientras se elige el triunfo, en su turno el jugador MUST tener los botones de pedir (en la primera vuelta) o de nombrar cada palo posible (en la segunda), cada uno también para jugar solo, y el de pasar. Como repartidor, tras pedirse el triunfo, MUST descartarse tocando una carta de su mano y después la mesa.

#### Scenario: Pedir desde la mesa
- **WHEN** en la primera vuelta el jugador pulsa «Pedir»
- **THEN** el triunfo pasa a ser el palo de la carta vuelta

#### Scenario: Descartarse como repartidor
- **WHEN** el jugador reparte, alguien pide el triunfo y él toca una carta y la mesa
- **THEN** esa carta sale de su mano y vuelve a tener 5

### Requirement: Resumen de la mano y fin del Euchre
Al terminar cada mano, la mesa MUST mostrar quién eligió el triunfo, las bazas de cada pareja, los puntos que se ganan (con el aviso de *euchre* si la pareja que eligió no llegó a 3) y los totales, y esperar a que el jugador pulse «Siguiente mano». Al terminar la partida, la pantalla de fin MUST mostrar el último resumen y los puntos de cada pareja.

#### Scenario: Resumen tras una mano
- **WHEN** termina una mano
- **THEN** el resumen muestra las bazas de cada pareja y los puntos que ganó cada una

### Requirement: Big Two en la suite
El menú MUST incluir el Big Two junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; el Big Two se juega siempre con 4. Como el resto de juegos con IA, el Big Two MUST poder jugarse en red.

#### Scenario: Empezar una partida de Big Two
- **WHEN** el jugador elige el Big Two en el menú y empieza
- **THEN** se abre su mesa con sus 13 cartas ordenadas y tres rivales

### Requirement: Mesa del Big Two
La mesa del Big Two MUST mostrar:
- los rivales, con cuántas cartas tienen, sus puntos y si han pasado en la ronda;
- la última jugada de la mesa, con quién la hizo y su tipo (por ejemplo, «Full»);
- abajo, la mano propia ordenada de menor a mayor.

En su turno, el jugador MUST marcar las cartas que quiere jugar tocándolas. Cuando las marcadas forman una jugada legal, MUST poder jugarlas con «Jugar». Si puede pasar, MUST tener el botón «Paso». La mesa MUST caber en 360 × 640 sin scroll horizontal.

#### Scenario: Jugar una pareja
- **WHEN** el jugador marca dos cartas del mismo número que superan la pareja de la mesa y pulsa «Jugar»
- **THEN** su pareja pasa a ser la última jugada de la mesa

#### Scenario: Cartas que no forman jugada
- **WHEN** el jugador marca un 4 y un 9
- **THEN** «Jugar» está desactivado

### Requirement: Resumen de la mano y fin del Big Two
Al terminar cada mano, la mesa MUST mostrar quién se quedó sin cartas, las cartas que le quedaron a cada uno, los puntos que suman y los totales, y esperar a que el jugador pulse «Siguiente mano». Al terminar la partida, la pantalla de fin MUST mostrar el último resumen y la clasificación.

#### Scenario: Resumen tras una mano
- **WHEN** termina una mano
- **THEN** el resumen muestra quién ganó la mano y los puntos de cada jugador

### Requirement: Cribbage en la suite
El menú MUST incluir el Cribbage junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; el Cribbage se juega siempre con 2. Como el resto de juegos con IA, el Cribbage MUST poder jugarse en red.

#### Scenario: Empezar una partida de Cribbage
- **WHEN** el jugador elige el Cribbage en el menú y empieza
- **THEN** se abre su mesa con sus 6 cartas, el rival y el tablero de puntos a 0

### Requirement: Mesa del Cribbage
La mesa del Cribbage MUST mostrar:
- un tablero con el avance de cada jugador hasta 121 y sus puntos;
- el rival, con cuántas cartas tiene;
- quién reparte, el crib y el starter cuando se descubre;
- la cuenta y las cartas jugadas desde que empezó;
- el aviso de lo que sumó la última jugada (por ejemplo, «15 por 2»);
- abajo, la mano propia.

Al echar al crib, el jugador MUST marcar 2 cartas tocándolas y pulsar «Al crib». Al jugar las cartas, MUST tocar una carta que quepa y después la mesa. Si no le cabe ninguna, MUST tener el botón «Go». La mesa MUST caber en 360 × 640 sin scroll horizontal.

#### Scenario: Echar dos cartas al crib
- **WHEN** el jugador marca 2 cartas y pulsa «Al crib»
- **THEN** le quedan 4 cartas y el crib muestra sus cartas

#### Scenario: Decir go
- **WHEN** al jugador no le cabe ninguna carta
- **THEN** su único botón es «Go»

### Requirement: Recuento y fin del Cribbage
Al terminar cada mano, la mesa MUST mostrar, en el orden en que se cuentan, la mano del que no reparte, la del repartidor y el crib, cada una con sus cartas, el starter y el desglose (quinces, parejas, escaleras, color y nobs). También MUST mostrar los puntos del juego de las cartas y los totales, y esperar a que el jugador pulse «Siguiente mano». Al terminar la partida, la pantalla de fin MUST mostrar el último recuento y los puntos de cada uno.

#### Scenario: Recuento tras una mano
- **WHEN** termina una mano
- **THEN** el resumen muestra las dos manos y el crib con su desglose y los totales

### Requirement: Belote en la suite
El menú MUST incluir el Belote junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; el Belote se juega siempre con 4 en parejas. Como el resto de juegos con IA, el Belote MUST poder jugarse en red.

#### Scenario: Empezar una partida de Belote
- **WHEN** el jugador elige el Belote en el menú y empieza
- **THEN** se abre su mesa con sus 5 cartas, tres rivales (uno de ellos su compañero) y la carta vuelta

### Requirement: Mesa del Belote
La mesa del Belote MUST usar la mesa de bazas común, y mostrar además:
- la carta vuelta mientras se elige el triunfo;
- el triunfo y quién lo eligió;
- los puntos de las bazas de cada pareja en la mano y los puntos de la partida;
- el aviso de «Belote» y «Rebelote» cuando alguien los anuncia.

Mientras se elige el triunfo, en su turno el jugador MUST tener el botón de tomar (en la primera vuelta) o de nombrar cada palo posible (en la segunda), y el de pasar. Al jugar, solo MUST poder elegir las cartas que permiten las reglas.

#### Scenario: Tomar desde la mesa
- **WHEN** en la primera vuelta el jugador pulsa «Tomo»
- **THEN** el triunfo pasa a ser el palo de la carta vuelta y el jugador tiene 8 cartas

#### Scenario: Solo las cartas permitidas
- **WHEN** se sale de un palo que el jugador tiene
- **THEN** solo puede jugar cartas de ese palo

### Requirement: Resumen de la mano y fin del Belote
Al terminar cada mano, la mesa MUST mostrar quién eligió el triunfo, los puntos de cartas, el diez de últimas y el belote de cada pareja, los puntos que se apunta cada una (con el aviso de *dentro* o de *capot*) y los totales, y esperar a que el jugador pulse «Siguiente mano». Al terminar la partida, la pantalla de fin MUST mostrar el último resumen y los puntos de cada pareja.

#### Scenario: Resumen tras una mano
- **WHEN** termina una mano
- **THEN** el resumen muestra los puntos que hizo cada pareja y los que se apunta

### Requirement: Schnapsen en la suite
El menú MUST incluir el Schnapsen junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; el Schnapsen se juega siempre entre 2. Como el resto de juegos con IA, el Schnapsen MUST poder jugarse en red.

#### Scenario: Empezar una partida de Schnapsen
- **WHEN** el jugador elige el Schnapsen en el menú y empieza
- **THEN** se abre su mesa con sus 5 cartas, el rival, el mazo y la carta vuelta

### Requirement: Mesa del Schnapsen
La mesa del Schnapsen MUST usar la mesa de bazas común, y mostrar además:
- el mazo con la carta vuelta, o que está cerrado;
- el triunfo;
- los puntos de la mano y las bazas de cada jugador, y los puntos de partida;
- el aviso de cada cante, cambio y cierre.

En su turno de salida, el jugador MUST tener los botones de cambiar la J, cantar cada pareja que pueda y cerrar el mazo, cuando estén permitidos. Al jugar, solo MUST poder elegir las cartas que permiten las reglas.

#### Scenario: Cantar desde la mesa
- **WHEN** el jugador sale con el K y la Q de un palo y pulsa su botón de cantar
- **THEN** se anuncia el cante y solo puede jugar el K o la Q de ese palo

#### Scenario: Cerrar desde la mesa
- **WHEN** el jugador pulsa «Cerrar»
- **THEN** la mesa muestra el mazo cerrado

### Requirement: Resumen de la mano y fin del Schnapsen
Al terminar cada mano, la mesa MUST mostrar quién la ganó y por qué (66, última baza o cierre), los puntos de la mano de cada uno, los puntos de partida que se apunta el ganador y los totales, y esperar a que el jugador pulse «Siguiente mano». Al terminar la partida, la pantalla de fin MUST mostrar el último resumen y los puntos de partida de cada uno.

#### Scenario: Resumen tras una mano
- **WHEN** termina una mano
- **THEN** el resumen muestra quién la ganó y los puntos de partida que se apunta

### Requirement: Skat en la suite
El menú MUST incluir el Skat junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA y el número de rondas (1, 2 o 3). El Skat se juega siempre con 3. Como el resto de juegos con IA, el Skat MUST poder jugarse en red.

#### Scenario: Empezar una partida de Skat
- **WHEN** el jugador elige el Skat en el menú y empieza
- **THEN** se abre su mesa con sus 10 cartas y dos rivales

### Requirement: Mesa del Skat
La mesa del Skat MUST usar la mesa de bazas común, y mostrar además:
- durante la subasta, quién puja a quién y el último valor;
- el solista, el juego declarado y sus anuncios;
- los puntos de las bazas del solista y de los defensores en la mano, y los puntos de la partida.

Cuando le toque, el jugador MUST tener los botones de:
- **subasta:** pujar el siguiente valor, aceptar o pasar;
- **el Skat:** coger el Skat o jugar de mano;
- **descarte:** descartarse de 2 cartas, una a una, tocando cada carta y después la mesa;
- **declarar:** cada juego posible y, si juega de mano, los anuncios.

Al jugar, solo MUST poder elegir las cartas que permiten las reglas. Si el solista juega ouvert, su mano MUST verse en la mesa junto a su nombre.

#### Scenario: Pujar desde la mesa
- **WHEN** al jugador le toca pujar y pulsa «18»
- **THEN** se anuncia su puja y le toca responder al otro

#### Scenario: Descartarse tras coger el Skat
- **WHEN** el jugador es el solista, coge el Skat y se descarta de 2 cartas tocando cada una y la mesa
- **THEN** vuelve a tener 10 cartas y puede declarar el juego

### Requirement: Resumen de la mano y fin del Skat
Al terminar cada mano, la mesa MUST mostrar el solista, el juego con sus anuncios, el Skat, los puntos de cartas del solista, el multiplicador y el valor, si ganó o perdió, y los puntos de la partida de cada uno, y esperar a que el jugador pulse «Siguiente mano». Al terminar la partida, la pantalla de fin MUST mostrar el último resumen y los puntos de cada jugador.

#### Scenario: Resumen tras una mano
- **WHEN** termina una mano
- **THEN** el resumen muestra el juego, su valor y lo que suma o resta el solista

### Requirement: Oh Hell en la suite
El menú MUST incluir el Oh Hell junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA y el número de jugadores, de 3 a 7. Como el resto de juegos con IA, el Oh Hell MUST poder jugarse en red.

#### Scenario: Empezar una partida de Oh Hell
- **WHEN** el jugador elige el Oh Hell con 4 jugadores y empieza
- **THEN** se abre su mesa con sus 12 cartas, tres rivales y la carta del triunfo

### Requirement: Mesa del Oh Hell
La mesa del Oh Hell MUST usar la mesa de bazas común, y mostrar además:
- la carta del triunfo;
- las cartas de la mano en curso y la suma de las apuestas;
- la apuesta y las bazas de cada jugador;
- los puntos de cada uno.

En su turno de apostar, el jugador MUST tener un botón por cada apuesta permitida, y si es el repartidor, MUST ver cuál no puede hacer.

#### Scenario: Apostar desde la mesa
- **WHEN** al jugador le toca apostar y pulsa «2»
- **THEN** su apuesta se ve junto a su nombre

#### Scenario: Apuesta prohibida
- **WHEN** el jugador es el repartidor
- **THEN** no tiene el botón de la apuesta que haría cuadrar la suma, y la mesa le dice cuál es

### Requirement: Resumen de la mano y fin del Oh Hell
Al terminar cada mano, la mesa MUST mostrar, para cada jugador, su apuesta, sus bazas, si acertó, los puntos de la mano y el total, y esperar a que el jugador pulse «Siguiente mano». Al terminar la partida, la pantalla de fin MUST mostrar el último resumen y la clasificación por puntos.

#### Scenario: Resumen tras una mano
- **WHEN** termina una mano
- **THEN** el resumen marca quién acertó y lo que suma cada uno

### Requirement: Spite and Malice en la suite
El menú MUST incluir el Spite and Malice junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; se juega siempre entre 2. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Spite and Malice
- **WHEN** el jugador elige el Spite and Malice en el menú y empieza
- **THEN** se abre su mesa con su mano de 5 cartas, su montón y el del rival, las escaleras vacías y el mazo

### Requirement: Mesa del Spite and Malice
La mesa del Spite and Malice MUST mostrar:
- arriba, el montón del rival (con su carta de arriba y cuántas le quedan), sus descartes y cuántas cartas tiene en la mano;
- en el centro, el mazo, las 4 escaleras (con su carta de arriba y el valor por el que van) y cuántas cartas hay en las escaleras completas;
- abajo, sus descartes, su montón y su mano.

Para jugar, el jugador MUST tocar primero la carta de origen (de su mano, la de arriba de su montón o la de arriba de un descarte), que queda marcada, y después la escalera de destino o, si la carta es de la mano, uno de sus descartes. Solo MUST poder elegir orígenes y destinos permitidos. La mesa MUST avisar de las jugadas del rival y de quién gana.

#### Scenario: Jugar a una escalera
- **WHEN** el jugador toca un As de su mano y después una escalera libre
- **THEN** la escalera empieza con el As y su mano tiene una carta menos

#### Scenario: Descartar
- **WHEN** el jugador toca una carta de su mano y después uno de sus descartes
- **THEN** la carta queda en ese descarte y le toca al rival

#### Scenario: Fin de la partida
- **WHEN** un jugador vacía su montón
- **THEN** sale la pantalla de fin con el ganador y las cartas que le quedaban a cada uno

### Requirement: Bridge en la suite
El menú MUST incluir el Bridge junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA y los ciclos de Chicago (1, 2 o 3); se juega siempre entre 4, el jugador con la IA de compañero. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Bridge
- **WHEN** el jugador elige el Bridge en el menú y empieza
- **THEN** se abre su mesa con su mano de 13 cartas, la vulnerabilidad de la mano y la caja de subasta

### Requirement: Mesa del Bridge
La mesa del Bridge MUST mostrar:
- la mano del jugador, los asientos de los demás con cuántas cartas tienen, y la baza en curso en el centro;
- durante la subasta, una caja con el historial de declaraciones por asiento y, en el turno del jugador, una rejilla con las pujas posibles y los botones de pasar, doblar y redoblar cuando se puedan;
- durante el carteo, el contrato con el declarante y el doblo, la vulnerabilidad, las bazas de cada pareja y el marcador;
- la mano del muerto boca arriba en su asiento, desde que se descubre.

Cuando el jugador es el declarante y le toca al muerto, MUST poder tocar las cartas del muerto para jugarlas, y solo esas; cuando el jugador es el muerto, MUST ver cómo juega su compañero sin poder jugar. Al acabar cada mano, MUST mostrarse un resumen con el contrato, si se cumplió, las bazas y los puntos de cada pareja.

#### Scenario: Pujar
- **WHEN** le toca al jugador en la subasta y toca 1 sin triunfo en la rejilla
- **THEN** la puja aparece en el historial y le toca al siguiente

#### Scenario: Jugar por el muerto
- **WHEN** el jugador es el declarante y le toca al muerto
- **THEN** las cartas jugables del muerto se resaltan y, al tocar una, se juega en la baza

#### Scenario: Fin de la partida
- **WHEN** termina el último ciclo
- **THEN** sale la pantalla de fin con la pareja ganadora y los puntos de cada mano

### Requirement: Pesca en la suite
El menú MUST incluir la Pesca junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA y el número de jugadores (de 2 a 6, por defecto 4). Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Pesca
- **WHEN** el jugador elige la Pesca con 4 jugadores y empieza
- **THEN** se abre su mesa con su mano de 5 cartas, los tres rivales y el mar

### Requirement: Mesa de la Pesca
La mesa de la Pesca MUST mostrar:
- los rivales, con su nombre, cuántas cartas tienen y sus cuartetos;
- el mar con las cartas que quedan;
- los cuartetos del jugador;
- su mano agrupada por valores.

Para pedir, el jugador MUST tocar un valor de su mano, que queda marcado, y después un rival con cartas. La mesa MUST avisar de cada petición («Rival 1 te pide sietes: le das 2», «¡A pescar!») y de cada cuarteto bajado, con una pausa para leerlo cuando juega la IA.

#### Scenario: Pedir a un rival
- **WHEN** el jugador toca sus sietes y después al Rival 1
- **THEN** pide sietes al Rival 1 y la mesa avisa de lo que le ha dado o de que tiene que pescar

#### Scenario: Fin de la partida
- **WHEN** se baja el último cuarteto
- **THEN** sale la pantalla de fin con el ganador y los cuartetos de cada jugador

### Requirement: Kings in the Corner en la suite
El menú MUST incluir Kings in the Corner junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA y el número de jugadores (de 2 a 4, por defecto 2). Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Kings in the Corner
- **WHEN** el jugador elige Kings in the Corner y empieza
- **THEN** se abre su mesa con la cruz de 4 cartas, las esquinas vacías, el mazo y su mano, ya con la carta robada

### Requirement: Mesa de Kings in the Corner
La mesa de Kings in the Corner MUST mostrar:
- en el centro, el mazo con las cartas que quedan, las 4 pilas laterales en cruz y las 4 esquinas, cada pila con su primera carta y la de arriba a la vista;
- los rivales, con cuántas cartas tienen;
- la mano del jugador.

Para jugar, el jugador MUST tocar una carta de su mano (o una pila lateral, para moverla), que queda marcada, y después la pila de destino. Solo MUST poder elegir destinos permitidos, que se resaltan. Un botón MUST permitir pasar. La mesa MUST avisar de las jugadas de los rivales.

#### Scenario: Jugar una carta
- **WHEN** el jugador toca un 7 rojo de su mano y después una pila con un 8 negro arriba
- **THEN** el 7 queda arriba de esa pila y su mano tiene una carta menos

#### Scenario: Pasar
- **WHEN** el jugador toca el botón de pasar
- **THEN** le toca al siguiente jugador

#### Scenario: Fin de la partida
- **WHEN** un jugador se queda sin cartas
- **THEN** sale la pantalla de fin con el ganador y las cartas que le quedan a cada uno

### Requirement: La Belle Lucie en la suite
El menú MUST incluir La Belle Lucie junto al resto de juegos. No tiene opciones: se empieza directamente.

#### Scenario: Empezar una partida de La Belle Lucie
- **WHEN** el jugador elige La Belle Lucie en el menú y empieza
- **THEN** se abre su mesa con las fundaciones vacías y los 18 abanicos

### Requirement: Mesa de La Belle Lucie
La mesa de La Belle Lucie MUST mostrar las 4 fundaciones y los abanicos con sus cartas solapadas, de forma que se vea el valor de cada una.

El jugador MUST poder:
- mover la carta de arriba de un abanico tocándola y tocando el destino, o subirla a su fundación tocándola dos veces;
- rebarajar con un botón que dice cuántos rebarajes le quedan;
- hacer la merci, cuando se puede, tocando el botón y después la carta;
- deshacer, abandonar y pedir una pista.

La mesa MUST mostrar los movimientos y el tiempo, avisar si la partida se atasca y caber sin scroll horizontal en una pantalla de 360 × 640.

#### Scenario: Mover desde la mesa
- **WHEN** el jugador toca el 6 de picas de arriba de un abanico y después un abanico que acaba en el 7 de picas
- **THEN** el 6 de picas pasa a ese abanico

### Requirement: Fin de La Belle Lucie
Al subir las 52 cartas, la mesa MUST mostrar la victoria con los movimientos y el tiempo, y avisar si se ha batido un récord. Al abandonar, MUST mostrar la partida como abandonada.

#### Scenario: Ganar La Belle Lucie
- **WHEN** el último movimiento sube la última carta a su fundación
- **THEN** el jugador ve la pantalla de victoria con sus movimientos y su tiempo

### Requirement: Bezique en la suite
El menú MUST incluir el Bezique junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; se juega siempre entre 2. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Bezique
- **WHEN** el jugador elige el Bezique en el menú y empieza
- **THEN** se abre su mesa con su mano de 8 cartas, la carta vuelta junto al mazo y el triunfo

### Requirement: Mesa del Bezique
La mesa del Bezique MUST mostrar:
- la mano del jugador, con sus cartas cantadas marcadas;
- el rival, con cuántas cartas tiene, y sus cartas cantadas boca arriba;
- el mazo con la carta vuelta, la baza en curso, el triunfo, los puntos de la mano y el marcador.

Cuando el jugador gana una baza mientras quede mazo, la mesa MUST ofrecer un botón por cada declaración posible, con sus puntos («Matrimonio de ♥ · 20», «Cambiar el 7 · 10»…), y otro para no declarar. La mesa MUST avisar de los cantes del rival y, al acabar cada mano, mostrar un resumen con los cantes, las brisques, la última baza y los puntos de cada uno.

#### Scenario: Cantar
- **WHEN** el jugador gana una baza y toca «Bézique · 40»
- **THEN** la Q de picas y la J de diamantes quedan marcadas como cantadas, suma 40 y roba

#### Scenario: Fin de la partida
- **WHEN** al acabar una mano alguien llega a 1.000
- **THEN** sale la pantalla de fin con el ganador y los puntos de cada uno

### Requirement: Doppelkopf en la suite
El menú MUST incluir el Doppelkopf junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; se juega siempre entre 4. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Doppelkopf
- **WHEN** el jugador elige el Doppelkopf en el menú y empieza
- **THEN** se abre su mesa con su mano de 12 cartas y los tres rivales

### Requirement: Mesa del Doppelkopf
La mesa del Doppelkopf MUST mostrar:
- la mano del jugador y su bando;
- los tres rivales, con cuántas cartas tienen, su bando cuando se sepa y sus anuncios;
- el tipo de juego (normal, boda o el solo), la baza en curso, el número de mano de la ronda y el marcador.

Antes de la primera baza, la mesa MUST ofrecer un botón por cada reserva posible («Sano», «Boda», «Solo de Damas»…). Durante las bazas, cuando el jugador puede anunciar, MUST ofrecer el botón del siguiente anuncio de su bando («Re», «Contra», «No 90»…). Al acabar cada mano, la mesa MUST mostrar un resumen con los bandos, los puntos de cartas de cada bando, los conceptos que se suman y lo que gana o pierde cada jugador.

#### Scenario: Pedir un solo
- **WHEN** el jugador toca «Solo de Jotas» en las reservas y nadie antes pidió un solo
- **THEN** la mesa indica que juega un solo de Jotas contra los otros tres

#### Scenario: Anunciar
- **WHEN** el jugador del bando Re toca «Re» en su primer turno
- **THEN** su anuncio aparece en la mesa para todos

#### Scenario: Fin de la partida
- **WHEN** acaba la octava mano
- **THEN** sale la pantalla de fin con el ganador y los puntos de cada jugador

### Requirement: Tarot en la suite
El menú MUST incluir el Tarot junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de jugadores (3, 4 o 5, por defecto 4) y el nivel de la IA. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Tarot
- **WHEN** el jugador elige el Tarot con 4 jugadores y empieza
- **THEN** se abre su mesa con su mano de 18 cartas y los tres rivales

### Requirement: Cartas del Tarot
El cliente MUST dibujar todas las cartas de la baraja de Tarot: los triunfos con su número bien grande, la Excusa con un dibujo propio y el Caballo de cada palo francés con la figura del caballo. Cada carta MUST tener un nombre accesible («Triunfo 21», «Excusa», «Caballo de picas»).

#### Scenario: Triunfo
- **WHEN** la mano tiene el 21 de triunfo
- **THEN** se ve una carta de triunfo con el número 21 y su nombre accesible es «Triunfo 21»

### Requirement: Mesa del Tarot
La mesa del Tarot MUST mostrar:
- la mano del jugador;
- los rivales, con cuántas cartas tienen, lo que dijeron en la subasta, el preneur y, con 5, la pareja cuando se sepa;
- el contrato, la carta llamada, la baza en curso, el número de mano de la ronda y el marcador.

La mesa MUST ofrecer:
- en la subasta, un botón por cada contrato posible y otro para pasar;
- con 5 jugadores y si el jugador es el preneur, un botón por cada carta que puede llamar;
- mientras el perro se enseña, sus cartas a la vista;
- al descartar, elegir las cartas de la mano una a una;
- en su primer turno, si puede, un botón para enseñar la *poignée*.

Al acabar cada mano, la mesa MUST mostrar un resumen con el contrato, los *oudlers* y los puntos del preneur, lo que necesitaba, las primas y lo que gana o pierde cada jugador.

#### Scenario: Pedir un contrato
- **WHEN** en la subasta el jugador toca «Garde»
- **THEN** la mesa indica que el jugador es el preneur de una Garde mientras nadie suba

#### Scenario: Descartar
- **WHEN** el jugador es el preneur de una Petite y se queda el perro
- **THEN** ve las cartas del perro en su mano y elige una a una las que descarta hasta completar el descarte

#### Scenario: Fin de la partida
- **WHEN** acaba la última mano de la ronda
- **THEN** sale la pantalla de fin con el ganador y los puntos de cada jugador

### Requirement: Sueca en la suite
El menú MUST incluir la Sueca junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; se juega siempre entre 4 en parejas. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Sueca
- **WHEN** el jugador elige la Sueca en el menú y empieza
- **THEN** se abre su mesa con su mano de 10 cartas, su compañero enfrente y el triunfo

### Requirement: Mesa de la Sueca
La mesa de la Sueca MUST mostrar:
- la mano del jugador y la de cada rival boca abajo;
- el triunfo y la carta del triunfo del repartidor mientras no la juegue;
- la baza en curso;
- los puntos de cartas de cada pareja en la mano y los juegos de cada pareja.

Al acabar cada mano, la mesa MUST mostrar un resumen con los puntos de cada pareja, los juegos que gana y los juegos de cada una.

#### Scenario: Resumen de la mano
- **WHEN** acaba una mano en la que su pareja hace 95 puntos
- **THEN** el resumen muestra 95 a 25 y que su pareja gana 2 juegos

#### Scenario: Fin de la partida
- **WHEN** una pareja llega a 4 juegos
- **THEN** sale la pantalla de fin con la pareja ganadora y los juegos de cada una

### Requirement: Piquet en la suite
El menú MUST incluir el Piquet junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; se juega siempre entre 2. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Piquet
- **WHEN** el jugador elige el Piquet en el menú y empieza
- **THEN** se abre su mesa con su mano de 12 cartas y el montón

### Requirement: Mesa del Piquet
La mesa del Piquet MUST mostrar:
- la mano del jugador y la del rival boca abajo;
- el montón con sus cartas;
- quién es mayor;
- la baza en curso;
- los puntos de la mano y de la partida, y el número de mano.

En el cambio, el jugador MUST elegir una a una las cartas que descarta, tocándolas en su mano, y después tocar un botón para robar. Tras el cambio, la mesa MUST enseñar las declaraciones: quién gana el punto, la secuencia y el conjunto, con qué combinación y cuánto anota, y las primas de repique o pique.

Al acabar cada mano, la mesa MUST mostrar un resumen con lo que anota cada uno por declaraciones, bazas, cartas y primas.

#### Scenario: Cambiar
- **WHEN** el jugador, siendo mayor, toca tres cartas y después «Robar»
- **THEN** su mano vuelve a tener 12 cartas y el montón 5

#### Scenario: Declaraciones
- **WHEN** acaba el cambio
- **THEN** la mesa enseña, por ejemplo, «Punto: Rival, 6» y «Secuencia: Tú, quinta · 15»

#### Scenario: Fin de la partida
- **WHEN** acaba la sexta mano
- **THEN** sale la pantalla de fin con el ganador, los puntos de cada uno y lo que vale la partida

### Requirement: Jass en la suite
El menú MUST incluir el Jass junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; se juega siempre entre 4 en parejas a 1.000 puntos. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Jass
- **WHEN** el jugador elige el Jass en el menú y empieza
- **THEN** se abre su mesa con su mano de 9 cartas, su compañero enfrente y la elección del modo

### Requirement: Mesa del Jass
La mesa del Jass MUST mostrar:
- la mano del jugador y la de cada rival boca abajo;
- cuando le toca elegir, un botón por cada modo (los cuatro palos, Obenabe y Undenufe) con su multiplicador, y el de pasar si su compañero no se lo ha pasado ya;
- el modo elegido con su multiplicador y quién lo eligió;
- las declaraciones ganadoras y el Stöck cuando se anotan;
- la baza en curso;
- los puntos de cada pareja en la mano y en la partida, sobre 1.000.

Al acabar cada mano, la mesa MUST mostrar un resumen con los puntos de cada pareja por declaraciones, Stöck y bazas, el total de la mano y los puntos de la partida.

#### Scenario: Elegir el modo
- **WHEN** al jugador le toca elegir y toca Obenabe
- **THEN** la mesa muestra Obenabe ×3 como modo y empieza la primera baza

#### Scenario: Resumen de la mano
- **WHEN** acaba una mano en corazones en la que su pareja hace 100 puntos de bazas
- **THEN** el resumen muestra 200 a 114 por las bazas y los puntos de la partida de cada pareja

#### Scenario: Fin de la partida
- **WHEN** una pareja llega a 1.000 puntos
- **THEN** sale la pantalla de fin con la pareja ganadora y los puntos de cada una

### Requirement: Klaverjas en la suite
El menú MUST incluir el Klaverjas junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; se juega siempre entre 4 en parejas a 8 manos. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Klaverjas
- **WHEN** el jugador elige el Klaverjas en el menú y empieza
- **THEN** se abre su mesa con su mano de 8 cartas, su compañero enfrente y el palo propuesto

### Requirement: Mesa del Klaverjas
La mesa del Klaverjas MUST mostrar:
- la mano del jugador y la de cada rival boca abajo;
- el palo propuesto y, cuando le toca, los botones de jugar y pasar; si pasan todos, un botón por cada palo;
- el triunfo y la pareja que juega;
- el roem de la última baza cuando lo hay;
- la baza en curso;
- los puntos de cada pareja en la mano y en la partida, y la mano que se juega de las 8.

Al acabar cada mano, la mesa MUST mostrar un resumen con los puntos de cartas y el roem de cada pareja, lo que anota cada una y si hubo nat o pit.

#### Scenario: Jugar con el palo propuesto
- **WHEN** al jugador le toca decir y toca jugar
- **THEN** la mesa muestra el triunfo y que juega su pareja

#### Scenario: Resumen con nat
- **WHEN** acaba una mano en la que la pareja que juega no hace más que la otra
- **THEN** el resumen muestra el nat y que la otra pareja anota los 162 y todo el roem

#### Scenario: Fin de la partida
- **WHEN** acaba la octava mano
- **THEN** sale la pantalla de fin con la pareja ganadora y los puntos de cada una

### Requirement: Barbu en la suite
El menú MUST incluir el Barbu junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; se juega siempre entre 4, a 7 manos. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Barbu
- **WHEN** el jugador elige el Barbu en el menú y empieza
- **THEN** se abre su mesa con su mano de 13 cartas y, como reparte, la elección del contrato

### Requirement: Mesa del Barbu
La mesa del Barbu MUST mostrar:
- la mano del jugador y la de cada rival boca abajo;
- cuando le toca elegir, un botón por cada contrato que queda y, tras el triunfo, uno por cada palo;
- el contrato de la mano, con el triunfo si lo hay, y la mano que se juega de las 7;
- en los contratos de bazas, la baza en curso y lo que lleva anotado cada uno en la mano;
- en el dominó, las cuatro filas, el botón de pasar cuando no tiene carta que encaje, y quién ha acabado;
- los puntos de cada uno en la partida.

Al acabar cada mano, la mesa MUST mostrar un resumen con lo que anota cada uno en la mano y sus puntos de la partida.

#### Scenario: Elegir el contrato
- **WHEN** al jugador le toca elegir y toca «Sin damas»
- **THEN** la mesa muestra el contrato sin damas y el jugador sale en la primera baza

#### Scenario: Dominó en la mesa
- **WHEN** el contrato es el dominó
- **THEN** la mesa muestra las filas de los cuatro palos y el jugador toca las cartas que encajan

#### Scenario: Fin de la partida
- **WHEN** acaba la séptima mano
- **THEN** sale la pantalla de fin con el ganador y los puntos de cada jugador

### Requirement: Five Hundred en la suite
El menú MUST incluir el Five Hundred junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; se juega siempre entre 4 en parejas a 500 puntos. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Five Hundred
- **WHEN** el jugador elige el Five Hundred en el menú y empieza
- **THEN** se abre su mesa con su mano de 10 cartas, su compañero enfrente y la subasta

### Requirement: Mesa del Five Hundred
La mesa del Five Hundred MUST mostrar:
- la mano del jugador y la de cada rival boca abajo;
- cuando le toca pujar, las pujas que puede hacer en una tabla de bazas por palo, el misère, el misère abierto y pasar;
- la última puja de cada jugador y la puja más alta;
- cuando gana la subasta, el descarte: toca 3 cartas de su mano para descartarlas;
- al salir con el comodín sin triunfo, los botones para nombrar el palo;
- en el misère abierto, las cartas de quien juega;
- el contrato y quién lo juega, las bazas de cada pareja y los puntos de la partida.

Al acabar cada mano, la mesa MUST mostrar un resumen con el contrato, las bazas de cada pareja y lo que suma o resta cada una.

#### Scenario: Pujar
- **WHEN** al jugador le toca pujar y toca 7 corazones
- **THEN** la mesa muestra su puja y le toca al siguiente

#### Scenario: Descartar de la viuda
- **WHEN** el jugador gana la subasta
- **THEN** tiene 13 cartas, toca 3 para descartarlas y sale en la primera baza

#### Scenario: Fin de la partida
- **WHEN** una pareja llega a 500 cumpliendo su contrato
- **THEN** sale la pantalla de fin con la pareja ganadora y los puntos de cada una

### Requirement: Scopa en la suite
El menú MUST incluir la Scopa junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA y 2 jugadores o 4 en parejas (Scopone); la partida es siempre a 11. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Scopa
- **WHEN** el jugador elige la Scopa con 2 jugadores y empieza
- **THEN** se abre su mesa con su mano de 3 cartas y 4 cartas en la mesa

#### Scenario: Scopone
- **WHEN** el jugador elige 4 jugadores y empieza
- **THEN** se abre su mesa con su mano de 10 cartas, su compañero enfrente y la mesa vacía

### Requirement: Mesa de la Scopa
La mesa de la Scopa MUST mostrar:
- la mano del jugador y la de cada rival boca abajo;
- la mesa y el mazo;
- las cartas recogidas y las scopas de cada bando, y los puntos de la partida;
- la última jugada con lo que capturó.

Al tocar una carta de su mano, si hay varias capturas posibles, el jugador MUST elegir las cartas de la mesa que se lleva; si solo hay una forma de jugarla, se juega directamente.

Al acabar cada mano, la mesa MUST mostrar un resumen con las cartas, los oros, el settebello, la primiera y las scopas de cada bando, y lo que anota cada uno.

#### Scenario: Elegir la captura
- **WHEN** el jugador juega un 5 y en la mesa hay dos cincos
- **THEN** elige cuál de los dos se lleva

#### Scenario: Resumen de la mano
- **WHEN** acaba una mano
- **THEN** el resumen muestra la primiera de cada bando y los puntos de cada concepto

#### Scenario: Fin de la partida
- **WHEN** un bando llega a 11 con más puntos que el otro
- **THEN** sale la pantalla de fin con el bando ganador y los puntos de cada uno

### Requirement: Tressette en la suite
El menú MUST incluir el Tressette junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; se juega siempre entre 4 en parejas y a 21. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Tressette
- **WHEN** el jugador elige el Tressette en el menú y empieza
- **THEN** se abre su mesa con su mano de 10 cartas y su compañero enfrente

### Requirement: Mesa del Tressette
La mesa del Tressette MUST mostrar:
- la mano del jugador y la de cada rival boca abajo;
- la baza en curso;
- los puntos de cartas de cada pareja en la mano, con los tercios, y los puntos de la partida de cada pareja.

Al acabar cada mano, la mesa MUST mostrar un resumen con los puntos de cartas de cada pareja, quién se llevó la última baza, lo que anota cada una y los puntos de la partida.

#### Scenario: Resumen de la mano
- **WHEN** acaba una mano en la que su pareja hace 5 puntos y un tercio con la última baza
- **THEN** el resumen muestra que su pareja anota 5, que la otra anota 6 y que su pareja se llevó la última baza

#### Scenario: Fin de la partida
- **WHEN** una pareja llega a 21 con más puntos que la otra
- **THEN** sale la pantalla de fin con la pareja ganadora y los puntos de cada una

### Requirement: Schafkopf en la suite
El menú MUST incluir el Schafkopf junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; se juega siempre entre 4 y a 12 manos. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Schafkopf
- **WHEN** el jugador elige el Schafkopf en el menú y empieza
- **THEN** se abre su mesa con su mano de 8 cartas y, cuando le toca, los botones para anunciar el contrato

### Requirement: Mesa del Schafkopf
La mesa del Schafkopf MUST mostrar:
- la mano del jugador y la de cada rival boca abajo;
- en la ronda de contratos, lo que ha anunciado cada uno y, cuando le toca, los botones de pasar, de cada As que puede llamar, del Wenz y de cada palo del Solo, solo los que puede anunciar;
- durante las bazas, el contrato, quién juega, el triunfo, el As llamado y el compañero cuando se descubre;
- la baza en curso, y las bazas y los puntos de cartas de cada jugador;
- las fichas de cada jugador y el número de mano de las 12.

Al acabar cada mano, la mesa MUST mostrar un resumen con el contrato, los puntos de cada lado, si hubo Schneider, Schwarz o Laufende, la tarifa y las fichas que gana o pierde cada jugador, con su total. Si todos pasaron, el resumen MUST decirlo.

#### Scenario: Anunciar un Rufspiel
- **WHEN** al jugador le toca anunciar y puede llamar al As de picas
- **THEN** el botón del As de picas está activo y, al tocarlo, la mesa muestra que juega un Rufspiel con el As de picas

#### Scenario: Resumen de la mano
- **WHEN** acaba una mano de Solo que gana el que juega con 70 puntos y sin Laufende
- **THEN** el resumen muestra 70 a 50, una tarifa de 50, que el que juega gana 150 fichas y que cada uno de los otros pierde 50

#### Scenario: Fin de la partida
- **WHEN** termina la duodécima mano
- **THEN** sale la pantalla de fin con el ganador y las fichas de cada jugador

### Requirement: Truco en la suite
El menú MUST incluir el Truco junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir 2 jugadores o 4 en parejas (por defecto, 2) y el nivel de la IA; la partida es siempre a 30. Como el resto de juegos con IA, el Truco MUST poder jugarse en red.

#### Scenario: Empezar una partida de Truco
- **WHEN** el jugador elige el Truco en el menú y empieza con las opciones por defecto
- **THEN** se abre la mesa del Truco con 3 cartas en su mano y un rival de la IA

### Requirement: Mesa del Truco
La mesa del Truco MUST reutilizar la mesa de bazas.
- **Botones en su turno:** cuando puede, el jugador ve «Envido», «Real envido», «Falta envido», el truco que toque («Truco», «Retruco» o «Vale cuatro») y «Me voy al mazo».
- **Botones al responder:** ante una apuesta, ve «Quiero», «No quiero», las subidas que toquen y, si el envido está primero, los cantos del envido.
- **Información:** muestra lo que vale la mano, el envido cantado o pendiente, y los puntos de cada bando en malas y buenas.
- **Avisos:** avisa de lo que cantan los demás jugadores y, al quererse un envido, de los puntos de cada bando.

Al terminar cada mano, la mesa MUST mostrar el envido, el truco y los puntos de cada bando, y esperar a que el jugador pulse «Siguiente mano». La pantalla de fin MUST mostrar los puntos de los dos bandos.

#### Scenario: Responder a un truco
- **WHEN** el rival canta truco
- **THEN** el jugador ve «Quiero», «No quiero», «Retruco» y «Me voy al mazo» y, al pulsar «Quiero», la mano pasa a valer 2

#### Scenario: Malas y buenas
- **WHEN** un bando tiene 18 puntos
- **THEN** la mesa muestra que tiene 3 buenas

### Requirement: Préférence en la suite
El menú MUST incluir el Préférence junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; se juega siempre entre 3 y con la pulka a 10. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Préférence
- **WHEN** el jugador elige el Préférence en el menú y empieza
- **THEN** se abre su mesa con su mano de 10 cartas, dos rivales y la viuda boca abajo

### Requirement: Mesa del Préférence
La mesa del Préférence MUST mostrar:
- la mano del jugador y la de cada rival boca abajo, y la viuda (boca abajo hasta que se enseña);
- en la subasta, lo que ha dicho cada uno y, cuando le toca, la elección del número de bazas, del palo (con la miseria) o de pasar, solo con las pujas permitidas;
- al ganar la subasta, la selección de las 2 cartas que descarta y la declaración del contrato;
- al decidir el whist, los botones de «Whist» y «Paso»;
- durante las bazas, el contrato, quién juega, el triunfo, quién hace whist y las bazas de cada uno;
- la pulka, la montaña y los whists de cada jugador.

Al acabar cada mano, la mesa MUST mostrar un resumen con el contrato, las bazas, si se cumplió y lo que cada uno suma a su pulka, a su montaña y a sus whists (o la raspasy), y esperar a que el jugador pulse «Siguiente mano». La pantalla de fin MUST mostrar el cierre de cuentas: la pulka, la montaña y el saldo de cada jugador.

#### Scenario: Pujar
- **WHEN** al jugador le toca pujar sin pujas antes
- **THEN** elige 6 y después el palo, y la mesa muestra su puja de 6 en ese palo

#### Scenario: Descartar y declarar
- **WHEN** el jugador gana la subasta
- **THEN** ve las 2 cartas de la viuda en su mano, elige 2 cartas para descartar y declara su contrato

#### Scenario: Fin de la partida
- **WHEN** las pulkas de los tres suman 30
- **THEN** sale la pantalla de fin con el saldo de cada jugador y el ganador

### Requirement: Cuarenta en la suite
El menú MUST incluir el Cuarenta junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA y 2 jugadores o 4 en parejas; la partida es siempre a 40. Como el resto de juegos con IA, MUST poder jugarse en red, y con 4 la sala de espera MUST mostrar las parejas.

#### Scenario: Empezar una partida de Cuarenta
- **WHEN** el jugador elige el Cuarenta con 2 jugadores y empieza
- **THEN** se abre su mesa con su mano de 5 cartas y la mesa vacía

#### Scenario: Cuarenta por parejas
- **WHEN** el jugador elige 4 jugadores y empieza
- **THEN** se abre su mesa con su mano de 5 cartas y su compañero enfrente

### Requirement: Mesa del Cuarenta
La mesa del Cuarenta MUST mostrar:
- la mano del jugador y la de cada rival boca abajo;
- la mesa y el mazo;
- las cartas recogidas de cada bando y los puntos de la partida;
- la última jugada con lo que capturó, y si fue caída o limpia;
- las rondas del reparto.

Al tocar una carta de su mano, el jugador MUST elegir qué se lleva, o dejarla en la mesa, si tiene más de una opción. La escalera se añade sola a lo que elige.

Al acabar cada mano, la mesa MUST mostrar un resumen con lo que anotó cada bando en la mano (rondas, caídas, limpias y cartones, con sus cartas recogidas) y los puntos de la partida.

#### Scenario: Elegir la captura
- **WHEN** el jugador juega un 7 y en la mesa hay un 7, un 3 y un 4
- **THEN** elige entre llevarse el 7, llevarse el 3 y el 4, o dejar su carta en la mesa

#### Scenario: Resumen de la mano
- **WHEN** acaba una mano
- **THEN** el resumen muestra las cartas recogidas y los cartones de cada bando

#### Scenario: Fin de la partida
- **WHEN** un bando llega a 40
- **THEN** sale la pantalla de fin con el bando ganador y los puntos de cada uno

### Requirement: Pishti en la suite
El menú MUST incluir el Pishti junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA y 2 jugadores o 4 en parejas; la partida es siempre a 151. Como el resto de juegos con IA, MUST poder jugarse en red, y con 4 la sala de espera MUST mostrar las parejas.

#### Scenario: Empezar una partida de Pishti
- **WHEN** el jugador elige el Pishti con 2 jugadores y empieza
- **THEN** se abre su mesa con su mano de 4 cartas y el montón con 3 tapadas y una a la vista

#### Scenario: Pishti por parejas
- **WHEN** el jugador elige 4 jugadores y empieza
- **THEN** se abre su mesa con su mano de 4 cartas y su compañero enfrente

### Requirement: Mesa del Pishti
La mesa del Pishti MUST mostrar:
- la mano del jugador y la de cada rival boca abajo;
- el montón, con sus tapadas, la carta de arriba bien visible y las de debajo que se ven, y el mazo;
- las cartas recogidas y los pishtis de cada bando, y los puntos de la partida;
- la última jugada, con lo que se llevó y si fue pishti.

Cada carta se juega de una sola forma: al tocar una carta y el montón (o con la carta obvia), se juega directamente.

Al acabar cada mano, la mesa MUST mostrar un resumen con las cartas, los Ases y J, el 2 de tréboles, el 10 de diamantes y los pishtis de cada bando, y lo que anota cada uno.

#### Scenario: Llevarse el montón
- **WHEN** el jugador echa una carta del número de la de arriba
- **THEN** el montón se vacía y crecen sus cartas recogidas

#### Scenario: Resumen de la mano
- **WHEN** acaba una mano
- **THEN** el resumen muestra las cartas y los puntos de cada concepto de cada bando

#### Scenario: Fin de la partida
- **WHEN** un bando llega a 151 con más puntos que el otro
- **THEN** sale la pantalla de fin con el bando ganador y los puntos de cada uno

### Requirement: Écarté en la suite
El menú MUST incluir el Écarté junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; la partida es siempre a 5. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Écarté
- **WHEN** el jugador elige el Écarté y empieza
- **THEN** se abre su mesa con su mano de 5 cartas, la vuelta y el montón

### Requirement: Mesa del Écarté
La mesa del Écarté MUST mostrar:
- la mano del jugador y la del rival boca abajo;
- la vuelta con el triunfo y el montón;
- las bazas de cada uno, la baza en curso y los puntos de la partida;
- quién juega de autoridad y quién anunció el rey.

En el cambio, la mesa MUST mostrar los botones que tocan:
- «Proponer» y «Jugar» al mano;
- «Aceptar» y «Rehusar» al que reparte.

Para descartarse, el jugador MUST tocar las cartas de su mano que quiere cambiar y luego «Cambiar».

Al acabar cada mano, la mesa MUST mostrar un resumen con las bazas de cada uno, el rey, quién jugó de autoridad y los puntos de la mano y de la partida.

#### Scenario: Proponer y cambiar
- **WHEN** el jugador es mano, propone, la IA acepta y él marca 2 cartas y toca «Cambiar»
- **THEN** sigue con 5 cartas, dos de ellas nuevas

#### Scenario: Resumen de la mano
- **WHEN** acaba una mano
- **THEN** el resumen muestra las bazas de cada uno y los puntos que anota cada uno

#### Scenario: Fin de la partida
- **WHEN** un jugador llega a 5
- **THEN** sale la pantalla de fin con el ganador y los puntos de cada uno

### Requirement: Sixty-six en la suite
El menú MUST incluir el Sixty-six como una entrada propia junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA; se juega siempre entre 2 y a 7 puntos de partida. Como el resto de juegos con IA, MUST poder jugarse en red.

La mesa, el resumen de cada mano y la pantalla de fin MUST ser los del Schnapsen, con el botón «Cambiar el 9» en lugar de «Cambiar la J». Su guía «¿Cómo se juega?» MUST explicar las reglas del Sixty-six.

#### Scenario: Empezar una partida de Sixty-six
- **WHEN** el jugador elige el Sixty-six en el menú y empieza
- **THEN** se abre la mesa con su mano de 6 cartas, la carta vuelta y el mazo con 12 cartas (las 11 boca abajo y la vuelta, como cuenta la mesa del Schnapsen)

#### Scenario: Cambiar el 9 desde la mesa
- **WHEN** en el Sixty-six el jugador sale con el 9 del triunfo y el mazo abierto
- **THEN** tiene el botón «Cambiar el 9», y al pulsarlo se queda la carta vuelta

### Requirement: Tysiącha en la suite
El menú MUST incluir el Tysiącha junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA. La partida es siempre a 1000. Como el resto de juegos con IA, MUST poder jugarse en red con 3 jugadores.

#### Scenario: Empezar una partida de Tysiącha
- **WHEN** el jugador elige el Tysiącha y empieza
- **THEN** se abre su mesa con su mano de 7 cartas, el prikup boca abajo y la subasta

### Requirement: Mesa del Tysiącha
La mesa del Tysiącha MUST mostrar:
- la mano del jugador y las de los dos rivales boca abajo;
- el prikup, boca abajo o enseñado;
- la puja de cada uno, el declarante y el contrato;
- el triunfo actual y los matrimonios cantados;
- la baza en curso y los puntos de cada uno en la mano;
- el marcador de la partida con el barril.

Cuando le toca, el jugador MUST tener:
- en la subasta, un botón con la puja siguiente y otro para pasar;
- como declarante, para dar cartas: tocar la carta que da a cada rival;
- para fijar el contrato: elegirlo entre los que puede.

Al acabar cada mano, la mesa MUST mostrar un resumen con:
- el declarante, el contrato y si lo cumplió;
- los puntos de cartas y matrimonios de cada uno;
- lo que anota cada uno y los marcadores.

#### Scenario: Pujar y ganar la subasta
- **WHEN** el jugador puja hasta que las dos IAs pasan
- **THEN** ve el prikup enseñado y tiene 10 cartas para dar dos

#### Scenario: Dar y fijar el contrato
- **WHEN** el jugador declarante toca una carta para cada rival y fija el contrato
- **THEN** le quedan 8 cartas y empieza la primera baza saliendo él

#### Scenario: Resumen de la mano
- **WHEN** acaba una mano
- **THEN** el resumen muestra el contrato, si se cumplió y lo que anota cada uno

#### Scenario: Fin de la partida
- **WHEN** un jugador llega a 1000
- **THEN** sale la pantalla de fin con el ganador y el marcador de cada uno

### Requirement: Sheepshead en la suite
El menú MUST incluir el Sheepshead junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA. La partida es siempre a 10 manos. Como el resto de juegos con IA, MUST poder jugarse en red con 5 jugadores.

#### Scenario: Empezar una partida de Sheepshead
- **WHEN** el jugador elige el Sheepshead y empieza
- **THEN** se abre su mesa con su mano de 6 cartas, el blind boca abajo y los otros cuatro jugadores

### Requirement: Mesa del Sheepshead
La mesa del Sheepshead MUST mostrar:
- la mano del jugador y las de los cuatro rivales boca abajo;
- el blind;
- quién ha pasado, el picker y, cuando se descubre, el compañero (o que el picker juega solo);
- si es leaster;
- la baza en curso, las bazas y los puntos de cartas de cada uno;
- el marcador de la partida y la mano en curso de las 10.

Cuando le toca, el jugador MUST tener:
- al tomar, los botones «Tomar» y «Pasar»;
- como picker, para enterrar: tocar cada carta que entierra.

Al acabar cada mano, la mesa MUST mostrar un resumen con:
- el picker, su compañero y los puntos de su bando, o el ganador del leaster;
- lo que anota cada uno y el marcador.

#### Scenario: Coger y enterrar
- **WHEN** el jugador toca «Tomar» y luego dos cartas
- **THEN** le quedan 6 cartas y empieza la primera baza

#### Scenario: Resumen de la mano
- **WHEN** acaba una mano
- **THEN** el resumen muestra el resultado y lo que anota cada uno

#### Scenario: Fin de la partida
- **WHEN** acaba la décima mano
- **THEN** sale la pantalla de fin con el ganador y el marcador de cada uno

### Requirement: Rentz en la suite
El menú MUST incluir el Rentz junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA. La partida es siempre de 28 manos. Como el resto de juegos con IA, MUST poder jugarse en red con 4 jugadores.

#### Scenario: Empezar una partida de Rentz
- **WHEN** el jugador elige el Rentz y empieza
- **THEN** se abre su mesa con su mano de 8 cartas y la elección del contrato

### Requirement: Mesa del Rentz
La mesa del Rentz MUST mostrar:
- la mano del jugador y las de los tres rivales boca abajo;
- el contrato de la mano y quién lo eligió;
- la mano en curso de las 28;
- la baza en curso o las filas del dominó;
- los puntos de la mano de cada uno y el marcador.

Cuando le toca elegir, el jugador MUST ver un botón por cada contrato que le queda. En el dominó, si no puede poner, MUST tener el botón «Pasar».

Al acabar cada mano, la mesa MUST mostrar un resumen con el contrato, lo que anota cada uno y el marcador.

#### Scenario: Elegir un contrato
- **WHEN** el jugador toca «Sin damas»
- **THEN** empieza la mano de sin damas y sale él

#### Scenario: Resumen de la mano
- **WHEN** acaba una mano
- **THEN** el resumen muestra el contrato y lo que anota cada uno

#### Scenario: Fin de la partida
- **WHEN** acaba la mano 28
- **THEN** sale la pantalla de fin con el ganador y el marcador de cada uno

### Requirement: Bourré en la suite
El menú MUST incluir el Bourré junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA. La partida es siempre de 15 manos con 100 fichas. Como el resto de juegos con IA, MUST poder jugarse en red con 5 jugadores.

#### Scenario: Empezar una partida de Bourré
- **WHEN** el jugador elige el Bourré y empieza
- **THEN** se abre su mesa con su mano de 5 cartas, la vuelta, el bote y sus fichas

### Requirement: Mesa del Bourré
La mesa del Bourré MUST mostrar:
- la mano del jugador y las de los rivales boca abajo;
- la vuelta y el triunfo;
- el bote, las fichas de cada uno y quién juega o pasa;
- en el cambio, cuántas cartas cambió cada uno;
- la baza en curso y las bazas de cada uno;
- la mano en curso de las 15.

Cuando le toca, el jugador MUST tener:
- para decidir, los botones «Jugar» y «Pasar»;
- en el cambio, tocar las cartas que se descarta y luego «Cambiar» (o «No cambiar»).

Al acabar cada mano, la mesa MUST mostrar un resumen con:
- quién se lleva el bote o si se queda;
- quién hizo bourré;
- las bazas, lo que gana o paga cada uno y sus fichas.

#### Scenario: Jugar y cambiar
- **WHEN** el jugador toca «Jugar» y luego, en su turno de cambio, marca 2 cartas y toca «Cambiar»
- **THEN** sigue con 5 cartas, dos de ellas nuevas

#### Scenario: Resumen de la mano
- **WHEN** acaba una mano
- **THEN** el resumen muestra quién se lleva el bote y las fichas de cada uno

#### Scenario: Fin de la partida
- **WHEN** acaba la mano 15 o solo queda un jugador con fichas
- **THEN** sale la pantalla de fin con el ganador y las fichas de cada uno

### Requirement: Tresillo en la suite
El menú MUST incluir el Tresillo junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA. La partida es siempre de 12 manos con 100 fichas. Como el resto de juegos con IA, MUST poder jugarse en red con 3 jugadores.

#### Scenario: Empezar una partida de Tresillo
- **WHEN** el jugador elige el Tresillo y empieza
- **THEN** se abre su mesa con su mano de 9 cartas, el bote y sus fichas

### Requirement: Mesa del Tresillo
La mesa del Tresillo MUST mostrar:
- la mano del jugador y las de los rivales boca abajo;
- lo que ha pujado cada uno;
- el hombre, el contrato y el triunfo;
- la carta vuelta y cuántas cartas quedan en el monte;
- en el cambio, cuántas cartas cambió cada uno;
- la baza en curso y las bazas de cada uno;
- el bote, las fichas de cada uno y la mano en curso de las 12.

Cuando le toca, el jugador MUST tener:
- en la subasta, los botones de los contratos que puede pujar y «Paso»;
- para elegir el triunfo, un botón por palo;
- en el cambio, tocar las cartas que se descarta y luego «Cambiar» (o «No cambiar»).

Al acabar cada mano, la mesa MUST mostrar un resumen con:
- el hombre, el contrato y el triunfo;
- si fue sacada, puesta o codillo;
- las bazas, lo que gana o paga cada uno y sus fichas.

#### Scenario: Pujar, elegir el triunfo y cambiar
- **WHEN** el jugador puja entrada, gana la subasta, elige oros y se descarta de 3 cartas
- **THEN** el triunfo es oros y sigue con 9 cartas, tres de ellas nuevas

#### Scenario: Resumen de la mano
- **WHEN** acaba una mano
- **THEN** el resumen muestra si fue sacada, puesta o codillo y las fichas de cada uno

#### Scenario: Fin de la partida
- **WHEN** acaba la mano 12 o un jugador se queda sin fichas
- **THEN** sale la pantalla de fin con el ganador y las fichas de cada uno

### Requirement: Conquián en la suite
El menú MUST incluir el Conquián junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA. La partida es siempre al mejor de 5 manos. Como el resto de juegos con IA, MUST poder jugarse en red con 2 jugadores.

#### Scenario: Empezar una partida de Conquián
- **WHEN** el jugador elige el Conquián y empieza
- **THEN** se abre su mesa con su mano de 10 cartas, el mazo y la carta descubierta

### Requirement: Mesa del Conquián
La mesa del Conquián MUST mostrar:
- la mano del jugador boca arriba, que se puede ordenar por palos o por números, y la del rival boca abajo;
- las combinaciones bajadas de cada uno, y cuántas cartas lleva bajadas;
- la carta descubierta, marcando si viene del mazo o del descarte y a quién se ofrece;
- el mazo con su número de cartas y la última carta muerta;
- las manos ganadas por cada uno.

Cuando se le ofrece la carta, el jugador MUST poder:
- **bajar:** elegir cartas de su mano y pulsar «Bajar», que forma una combinación nueva con la carta descubierta; si la elección no forma combinación, el botón está desactivado;
- **añadir:** con las cartas elegidas (o ninguna), tocar una de sus combinaciones para añadirle la carta descubierta;
- **pasar:** pulsar «Pasar».

Para descartar, MUST elegir una carta y pulsar «Descartar», o tocarla dos veces.

La mesa MUST caber en 360 × 640 sin scroll horizontal.

Al acabar cada mano, la mesa MUST mostrar quién la ganó (o que fue tablas) y las manos ganadas por cada uno, y esperar a que pulse «Siguiente mano».

#### Scenario: Bajar con la carta descubierta
- **WHEN** se le ofrece el 5 de bastos, elige el 5 de oros y el 5 de copas y pulsa «Bajar»
- **THEN** el grupo de cincos aparece en su lado de la mesa y le toca descartar

#### Scenario: Fin de la partida
- **WHEN** un jugador gana su tercera mano
- **THEN** sale la pantalla de fin con el ganador y las manos ganadas por cada uno

### Requirement: Treinta y uno en la suite
El menú MUST incluir el Treinta y uno junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el número de jugadores, de 2 a 6 (por defecto, 4), y el nivel de la IA. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Treinta y uno
- **WHEN** el jugador elige el Treinta y uno y empieza con las opciones por defecto
- **THEN** se abre su mesa con su mano de 3 cartas, tres rivales, el mazo y el descarte

### Requirement: Mesa del Treinta y uno
La mesa del Treinta y uno MUST mostrar:
- la mano del jugador y el valor de su mano;
- los rivales con sus cartas boca abajo (y boca arriba las que cogieron del descarte), sus vidas y si se han plantado o están fuera;
- el mazo con su número de cartas y el descarte con su carta de arriba;
- quién se ha plantado y cuántos últimos turnos quedan.

Cuando le toca, el jugador MUST poder:
- robar tocando el mazo o el descarte;
- plantarse con el botón «Plantarse», si puede;
- descartar tocando una carta de su mano.

La mesa MUST caber en 360 × 640 sin scroll horizontal con 6 jugadores.

Al acabar cada ronda, la mesa MUST mostrar las manos de todos con su valor y quién pierde una vida, y esperar a que pulse «Siguiente ronda».

#### Scenario: Robar y descartar
- **WHEN** el jugador toca el mazo y luego una carta de su mano
- **THEN** la carta tocada pasa a ser la de arriba del descarte y le quedan 3 cartas

#### Scenario: Resumen de la ronda
- **WHEN** acaba una ronda
- **THEN** el resumen muestra las manos de todos con su valor y quién pierde una vida

#### Scenario: Fin de la partida
- **WHEN** solo queda un jugador con vidas
- **THEN** sale la pantalla de fin con el ganador y las vidas de cada uno

### Requirement: Velocidad de las jugadas
El menú MUST tener una opción general «Velocidad de las jugadas» con tres valores, que vale para todos los juegos con rivales y se guarda en el dispositivo:
- **Rápida:** las pausas de antes de este cambio.
- **Normal** (por defecto): las pausas de la IA antes de jugar y las de fin de baza o de jugada duran aproximadamente el doble que en Rápida.
- **Pausada:** las pausas duran aproximadamente el triple que en Rápida y, en los juegos de bazas, la baza terminada se queda en la mesa hasta que el jugador toca la mesa o pulsa «Seguir».

La velocidad MUST aplicarse a las partidas contra la IA y a las partidas en red, en las que cada cliente muestra con su propio ritmo lo que llega del servidor. MUST NOT cambiar el tiempo de reacción de la IA en los juegos con acciones simultáneas en tiempo real (Burro). Cambiar la velocidad durante una partida MUST tener efecto desde la siguiente jugada. Los solitarios MUST NOT verse afectados.

#### Scenario: Por defecto, más pausado
- **WHEN** un jugador que nunca ha cambiado la velocidad juega una Brisca contra la IA
- **THEN** la IA espera antes de tirar aproximadamente el doble que antes de este cambio

#### Scenario: Pausada en un juego de bazas
- **WHEN** con la velocidad Pausada se completa una baza de Tute
- **THEN** las cuatro cartas se quedan en la mesa hasta que el jugador toca la mesa o pulsa «Seguir», y entonces se recogen

#### Scenario: En red
- **WHEN** con la velocidad Pausada el jugador está en una partida en red de Brisca y el otro humano juega una carta
- **THEN** la carta se muestra con la pausa de la velocidad Pausada en su pantalla, sin cambiar el ritmo de la otra pantalla

### Requirement: Ver la última baza
En los juegos de bazas, una vez retirada la baza, la mesa MUST permitir volver a ver la última baza terminada, con sus cartas, su autor y quién la ganó, hasta que se juega la primera carta de la baza siguiente. Si la spec de un juego prohíbe repasar las bazas, MUST NOT ofrecerse en ese juego. Ver la última baza MUST NOT cambiar el estado del juego.

#### Scenario: Repasar la baza
- **WHEN** en la Brisca se acaba de recoger una baza y el jugador pulsa «Última baza»
- **THEN** ve las cartas de esa baza, quién jugó cada una y quién la ganó, y al cerrarlo la partida sigue igual

### Requirement: Twenty-Nine en la suite
El menú MUST incluir el Twenty-Nine junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA y el modo asistido. La partida es siempre a 6 puntos de juego. Como el resto de juegos con IA, MUST poder jugarse en red con 4 jugadores por parejas.

#### Scenario: Empezar una partida de Twenty-Nine
- **WHEN** el jugador elige el Twenty-Nine y empieza
- **THEN** se abre su mesa con sus 4 primeras cartas, su compañero enfrente y la subasta

### Requirement: Mesa del Twenty-Nine
La mesa del Twenty-Nine MUST mostrar:
- la mano del jugador y las de los demás boca abajo, con el compañero enfrente;
- lo que ha pujado cada uno, quién ganó la subasta y la puja;
- el triunfo: el palo si se conoce, «oculto» si no, o «sin triunfo»;
- si la mano está doblada o redoblada;
- la baza en curso, los puntos de cada pareja en la mano y el marcador de puntos de juego.

Cuando le toca, el jugador MUST tener:
- en la subasta, botones con las pujas que puede hacer y «Paso»;
- al ganar la subasta, un botón por palo y «Sin triunfo»;
- para doblar o redoblar, «Doblar» o «Redoblar» y «No»;
- en las bazas, «Pedir el triunfo» cuando puede pedirlo y «Cantar la pareja» cuando puede cantarla.

Al acabar cada mano, la mesa MUST mostrar un resumen con la puja, el triunfo, los puntos de cada pareja, si se cumplió y el marcador, y esperar a que pulse «Siguiente mano».

#### Scenario: Pujar y elegir el triunfo
- **WHEN** el jugador puja, gana la subasta y elige corazones
- **THEN** la mesa le muestra que el triunfo es corazones, y a los demás que hay un triunfo oculto

#### Scenario: Fin de la partida
- **WHEN** una pareja llega a 6 puntos de juego
- **THEN** sale la pantalla de fin con la pareja ganadora y el marcador

### Requirement: Briscola Chiamata en la suite
El menú MUST incluir la Briscola Chiamata junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA y el modo asistido. La partida es siempre a 5 manos. Como el resto de juegos con IA, MUST poder jugarse en red con 5 jugadores.

#### Scenario: Empezar una partida de Briscola Chiamata
- **WHEN** el jugador elige la Briscola Chiamata y empieza
- **THEN** se abre su mesa con sus 8 cartas, los otros cuatro jugadores y la subasta

### Requirement: Mesa de la Briscola Chiamata
La mesa de la Briscola Chiamata MUST mostrar:
- la mano del jugador y las de los demás boca abajo;
- lo que ha pujado cada uno, quién ganó la subasta y la puja;
- la carta llamada y el triunfo;
- el compañero del llamador cuando el jugador lo sabe, o que aún no se sabe;
- la baza en curso, los puntos de cada jugador en la mano y los puntos de partida de cada uno.

Cuando le toca, el jugador MUST tener:
- en la subasta, un botón por cada carta que puede pujar, una forma de pujar por puntos cuando ya se puede, y «Paso» si puede pasar;
- al ganar la subasta, un botón por palo con el nombre de la carta que llamaría.

Al acabar cada mano, la mesa MUST mostrar un resumen con la puja, la carta llamada, el compañero, los puntos del bando del llamador, si ganó y los puntos de partida de cada jugador, y esperar a que pulse «Siguiente mano».

#### Scenario: Pujar y llamar
- **WHEN** el jugador puja el As, gana la subasta y llama el As de oros
- **THEN** la mesa muestra que la carta llamada es el As de oros y que el triunfo es oros

#### Scenario: Saberse compañero
- **WHEN** un rival llama una carta que tiene el jugador
- **THEN** la mesa le dice que es el compañero del llamador

#### Scenario: Fin de la partida
- **WHEN** termina la quinta mano
- **THEN** sale la pantalla de fin con el ganador y los puntos de partida de cada jugador

### Requirement: Hand and Foot en la suite
El menú MUST incluir el Hand and Foot junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA y el modo asistido. La partida es siempre a 4 rondas. Como el resto de juegos con IA, MUST poder jugarse en red con 4 jugadores en parejas.

#### Scenario: Empezar una partida de Hand and Foot
- **WHEN** el jugador elige el Hand and Foot y empieza
- **THEN** se abre su mesa con sus 11 cartas de mano, su compañero enfrente y el pie de cada uno boca abajo

### Requirement: Mesa del Hand and Foot
La mesa del Hand and Foot MUST mostrar:
- la mano del jugador (o su pie, cuando lo juega), y de los demás cuántas cartas tienen en la mano y si ya juegan su pie;
- el mazo, el descarte con su carta de arriba, y si se puede coger;
- las combinaciones y los treses rojos de cada pareja, con los libros marcados como limpios, sucios o de comodines;
- cuántos libros limpios y sucios tiene la pareja del jugador y cuántos le faltan para cerrar;
- la ronda, el mínimo de la primera bajada y si cada pareja ya ha bajado;
- los puntos de cada pareja.

Cuando le toca, el jugador MUST poder robar del mazo, coger el descarte cuando puede, bajar combinaciones nuevas eligiendo las cartas, añadir cartas a las combinaciones de su pareja, deshacer la primera bajada mientras no llega al mínimo, y descartar.

Al acabar cada ronda, la mesa MUST mostrar un resumen con lo que suma y resta cada pareja y el total, y esperar a que pulse «Siguiente ronda».

#### Scenario: Coger el pie
- **WHEN** el jugador baja todas las cartas de su mano
- **THEN** la mesa le muestra las 11 cartas de su pie y marca que ya juega el pie

#### Scenario: Lo que falta para cerrar
- **WHEN** la pareja del jugador tiene 1 libro limpio y 2 sucios
- **THEN** la mesa muestra que le falta 1 libro limpio para cerrar

#### Scenario: Fin de la partida
- **WHEN** termina la cuarta ronda
- **THEN** sale la pantalla de fin con la pareja ganadora y los puntos de cada pareja

### Requirement: Polignac en la suite
El menú MUST incluir el Polignac junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA y el modo asistido;
- el número de jugadores (de 3 a 6);
- el límite (−10, −20 o −30);
- si se juega con el general.

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Polignac
- **WHEN** el jugador elige el Polignac con 6 jugadores y empieza
- **THEN** se abre su mesa con su mano de 5 cartas y los cinco rivales

### Requirement: Mesa del Polignac
La mesa del Polignac MUST mostrar:
- la mano del jugador y las de los rivales boca abajo;
- quién reparte y quién juega el general, si lo hay;
- la mano en curso;
- la baza en curso;
- los puntos de la mano de cada uno y el marcador.

Cuando le toca decidir el general, el jugador MUST ver los botones «Anunciar general» y «Pasar».

Al acabar cada mano, la mesa MUST mostrar un resumen con:
- el general y si se cumplió, si lo hubo;
- lo que anota cada uno;
- el marcador.

#### Scenario: Pasar el general
- **WHEN** al jugador le toca decidir el general y toca «Pasar»
- **THEN** decide el siguiente o, si era el último, empieza la primera baza

#### Scenario: Resumen de la mano
- **WHEN** acaba una mano
- **THEN** el resumen muestra lo que anota cada uno y el marcador

#### Scenario: Fin de la partida
- **WHEN** alguien llega al límite
- **THEN** sale la pantalla de fin con el ganador y los puntos de cada uno

### Requirement: Variantes de los libros en las opciones y la guía
Las opciones de estos juegos MUST mostrar una casilla por cada variante de reglas nueva, desactivada por defecto, tanto en local como al crear una sala en red:
- Tute, Guiñote y Butifarra: sobrefallo libre;
- Escoba: premios de los oros y los sietes;
- Chinchón: colocar las sueltas y reenganche;
- Ocho loco: cartas especiales.

La guía de cada uno de esos juegos MUST incluir una línea que explique la variante y diga en qué opción se activa.

Las mesas MUST enseñar lo que pide cada variante activa:
- la mesa del Ocho loco, el sentido del juego y la obligación pendiente (echar un As o robar 2, echar un 6 o robar 1);
- el resultado de la mano de Chinchón, las cartas que coloca cada jugador y quién se reengancha;
- el desglose de la Escoba, los oros y los sietes con su premio.

#### Scenario: Activar una variante
- **WHEN** el jugador marca la casilla de cartas especiales en las opciones del Ocho loco y empieza la partida
- **THEN** la partida se juega con las cartas especiales

#### Scenario: Obligación a la vista
- **WHEN** en el Ocho loco con cartas especiales el rival juega un As y le toca al jugador
- **THEN** la mesa le dice que tiene que echar un As o robar 2

#### Scenario: La variante en la guía
- **WHEN** el jugador abre la guía del Chinchón
- **THEN** ve explicadas la colocación de las sueltas y el reenganche, y que se activan en las opciones

#### Scenario: Cartas colocadas en el resultado
- **WHEN** en el Chinchón con la opción de colocar las sueltas otro jugador coloca una carta al cerrar
- **THEN** el resultado de la mano muestra esa carta como colocada y no se la cuenta

### Requirement: Historia, consejos y variantes regionales en la guía
La guía de cada juego de la suite MUST terminar con un apartado «Un poco de historia», que MUST aparecer plegado al abrir la guía y MUST poder desplegarse y volver a plegarse.

El apartado MUST tener un párrafo corto sobre el origen del juego y de su nombre, en las palabras de la suite y sin copiar el texto de ningún libro. Un dato que no sea seguro MUST presentarse como tal (por ejemplo, «se cree que…»). El apartado MUST verse completo a 360 px de ancho sin desplazamiento horizontal.

La sección «Consejos» MUST incluir, además de los que ya tiene, los consejos de estrategia de los libros clásicos para estos juegos:
- **Tute:** no arrastrar contra el As de triunfo; buscar primero el cante que falta; arrastrar cuando el compañero ha enseñado el As de triunfo.
- **Brisca:** llevar la cuenta de los puntos que han salido.
- **Burro:** fijarse en lo que piden y en lo que pasan los demás.
- **Mus:** cuándo cortar el mus y qué indican los descartes de los rivales.
- **Butifarra:** cuándo delegar y cuándo cantar butifarra.

La guía MUST incluir una línea que empiece por «En otros sitios» para cada variante regional que cuentan los libros y que la suite no juega:
- la Escoba a 31 puntos;
- la Siete y media con la carta tapada o destapada;
- el Julepe en el que quien reparte «la baila»;
- el Tute subastado de 3 jugadores con 12 cartas;
- el Polignac con el orden antiguo (el As por debajo de la J);
- el Treinta y uno con viuda;
- el Oh Hell que sube de 1 carta al máximo;
- el Barbu cuyo dominó empieza por el número que elige quien reparte.

La guía del Burro MUST decir que en muchos sitios se llama Burro a otro juego, de bazas, y que también está en la suite como «Burro de bazas».

La guía del Chinchón MUST incluir un ejemplo visual que coloca una carta suelta en una combinación a la vista. La guía de la Escoba MUST incluir un ejemplo con los 10 oros y los 4 sietes y su premio. Los dos ejemplos MUST cumplir las reglas tal como las aplica el motor con la variante activada.

#### Scenario: La historia empieza plegada
- **WHEN** el jugador abre la guía del Tute
- **THEN** ve al final el apartado «Un poco de historia» plegado y, al tocarlo, lee de dónde viene el juego y su nombre

#### Scenario: Todos los juegos tienen su historia
- **WHEN** se abre la guía de cualquier juego de la suite
- **THEN** termina con el apartado «Un poco de historia» y su párrafo no está vacío

#### Scenario: Un consejo de los libros
- **WHEN** el jugador abre la guía del Tute
- **THEN** los consejos le dicen que no arrastre contra el As de triunfo

#### Scenario: Una variante regional que no se juega
- **WHEN** el jugador abre la guía de la Escoba
- **THEN** lee que en otros sitios la partida se juega a 31 puntos

#### Scenario: El ejemplo de colocar una carta suelta
- **WHEN** el jugador abre la guía del Chinchón
- **THEN** ve un antes y un después en el que una carta suelta pasa a una combinación a la vista, resaltada

#### Scenario: El otro Burro
- **WHEN** el jugador abre la guía del Burro
- **THEN** lee que el Burro de bazas, el otro juego con ese nombre, también está en el menú

### Requirement: Póker de cinco cartas en la suite
El menú MUST incluir el Póker de cinco cartas junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA, el modo asistido y el número de jugadores (de 2 a 6). Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Póker de cinco cartas
- **WHEN** el jugador elige el Póker de cinco cartas con 6 jugadores y empieza
- **THEN** se abre su mesa con sus cinco cartas y los cinco rivales

### Requirement: Mesa del Póker de cinco cartas
La mesa del Póker de cinco cartas MUST mostrar, como la del Texas Hold'em:
- las cartas del jugador;
- las fichas y la apuesta de cada uno;
- los botes;
- el botón y las ciegas;
- a quién le toca.

Además, MUST mostrar cuántas cartas cambió cada jugador (o que va servido) y el As que enseñó.

En las rondas de apuestas, el jugador MUST tener las acciones del Texas Hold'em. En el descarte, MUST poder:
- marcar y desmarcar cartas, solo en combinaciones que se pueden cambiar;
- confirmar el cambio con un botón que dice cuántas cambia, o que va servido.

Al acabar cada mano, la mesa MUST mostrar un resumen con:
- las manos enseñadas;
- quién se lleva cada bote;
- las fichas de cada uno.

#### Scenario: Cambiar dos cartas
- **WHEN** en el descarte el jugador marca dos cartas y toca «Cambiar 2»
- **THEN** recibe dos cartas nuevas y su asiento muestra que cambió dos

#### Scenario: El cuarto solo con As
- **WHEN** el jugador tiene marcadas tres cartas y no tiene un As entre las otras dos
- **THEN** no puede marcar una cuarta

#### Scenario: Fin de la partida
- **WHEN** solo un jugador queda con fichas
- **THEN** sale la pantalla de fin con el ganador y el orden de eliminación

### Requirement: Casita robada en la suite
El menú MUST incluir la Casita robada junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA, el modo asistido y el número de jugadores (de 2 a 4). Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Casita robada
- **WHEN** el jugador elige la Casita robada con 4 jugadores y empieza
- **THEN** se abre su mesa con sus 3 cartas, las 4 de la mesa y los tres rivales

### Requirement: Mesa de la Casita robada
La mesa de la Casita robada MUST mostrar:
- la mano del jugador y las de los rivales boca abajo;
- las cartas de la mesa;
- cuántas cartas quedan en el mazo;
- la casita de cada uno, con su carta de arriba y cuántas cartas tiene;
- a quién le toca;
- lo que hizo el último en jugar.

Al tocar una carta de su mano, el jugador MUST jugarla. Si con esa carta puede robar alguna casita, la mesa MUST preguntarle antes a quién roba, o si no roba.

#### Scenario: Elegir a quién robar
- **WHEN** el jugador toca un Rey y dos rivales tienen un Rey arriba de su casita
- **THEN** la mesa le ofrece robar a cualquiera de los dos o no robar

#### Scenario: Fin de la partida
- **WHEN** se acaban el mazo y las manos
- **THEN** sale la pantalla de fin con el ganador y las cartas de cada casita

### Requirement: Treinta y uno con viuda en la mesa
Las opciones del Treinta y uno MUST tener la casilla «Con viuda», desactivada por defecto, en local y al crear una sala en red. La guía del Treinta y uno MUST explicar la variante y decir que se activa con esa opción, con un ejemplo de un cambio.

Con la viuda activada, la mesa MUST:
- mostrar las tres cartas de la viuda en lugar del descarte, y cuántas quedan en el mazo;
- dejar cambiar una carta tocando una propia y una de la viuda;
- tener botones para cambiar las tres, pasar y plantarse;
- avisar de lo que hizo el último jugador y de cuándo se pone una viuda nueva.

#### Scenario: Cambiar tocando dos cartas
- **WHEN** con la viuda el jugador toca su 4 de tréboles y después el As de picas de la viuda
- **THEN** se cambian y el As de picas pasa a su mano

#### Scenario: La variante en la guía
- **WHEN** el jugador abre la guía del Treinta y uno
- **THEN** ve explicada la viuda y que se activa en las opciones

### Requirement: Siete y media con cartas tapadas en la mesa
Las opciones de la Siete y media MUST tener la casilla «Pedir tapada», desactivada por defecto, en local y al crear una sala en red. La guía de la Siete y media MUST explicar la variante y decir que se activa con esa opción.

Con la opción activada, la mesa MUST:
- ofrecer dos botones para pedir: «Pedir destapada» y «Pedir tapada»;
- marcar las cartas propias que van tapadas;
- mostrar boca abajo las cartas tapadas de los demás;
- decir en el aviso si el último pidió tapada o destapada.

#### Scenario: Pedir tapada en la mesa
- **WHEN** con la opción el jugador toca «Pedir tapada»
- **THEN** ve su carta nueva con la marca de tapada, y en la mesa de los demás aparece boca abajo

#### Scenario: La variante en la guía
- **WHEN** el jugador abre la guía de la Siete y media
- **THEN** ve explicada la carta tapada o destapada y que se activa en las opciones

### Requirement: Oh Hell empezando con 1 carta en el cliente
Las opciones del Oh Hell MUST tener la casilla «Empezar con 1 carta», desactivada por defecto, en local y al crear una sala en red. La guía del Oh Hell MUST explicar la variante y decir que se activa con esa opción. Con la opción, la mesa MUST contar las manos de la variante.

#### Scenario: Empezar con 1 carta en la mesa
- **WHEN** el jugador empieza un Oh Hell de 4 con la opción
- **THEN** recibe 1 carta y la mesa dice «Mano 1 de 12 · 1 carta»

#### Scenario: La variante en la guía
- **WHEN** el jugador abre la guía del Oh Hell
- **THEN** ve explicado el orden que sube desde 1 y que se activa en las opciones

### Requirement: Polignac con el orden antiguo en el cliente
Las opciones del Polignac MUST tener la casilla «Orden antiguo», desactivada por defecto, en local y al crear una sala en red. La guía del Polignac MUST explicar la variante y decir que se activa con esa opción. Con la opción, la mesa MUST ordenar la mano con el orden de la variante y dejar jugar solo las cartas legales.

#### Scenario: Sin el palo, solo la Jota
- **WHEN** con la opción el jugador no tiene el palo de salida y tiene una Jota
- **THEN** en su mano solo se pueden jugar las Jotas que le obliga la regla

#### Scenario: La variante en la guía
- **WHEN** el jugador abre la guía del Polignac
- **THEN** ve explicado el orden antiguo, la obligación de soltar las Jotas y que se activa en las opciones

### Requirement: Dominó del Barbu con el número elegido en el cliente
Las opciones del Barbu MUST tener la casilla «Dominó: elige el número», desactivada por defecto, en local y al crear una sala en red. La guía del Barbu MUST explicar la variante y decir que se activa con esa opción.

Con la opción, la mesa MUST:
- ofrecer al repartidor que elige el dominó un botón por número, del 2 al As;
- avisar a los demás de que está eligiendo;
- abrir las filas del dominó en el número elegido;
- decir en el contrato con qué número se empieza.

#### Scenario: Elegir el número en la mesa
- **WHEN** con la opción el jugador reparte, elige el dominó y toca el 7
- **THEN** el contrato dice que el número de salida es el 7, y en su mano solo se pueden jugar los sietes

#### Scenario: La variante en la guía
- **WHEN** el jugador abre la guía del Barbu
- **THEN** ve explicado que quien reparte elige el número del dominó y que se activa en las opciones

### Requirement: Julepe con bailarla y la defensa del bote en el cliente
Las opciones del Julepe MUST tener las casillas «Bailarla» y «Defensa del bote», desactivadas por defecto, en local y al crear una sala en red. La guía del Julepe MUST explicar las dos variantes y decir en qué opción se activa cada una.

Con «Bailarla», la mesa MUST:
- ofrecer al que reparte los botones «La bailo» y «Miro mis cartas»;
- enseñarle en su mano solo la muestra hasta que elige;
- decir a todos si la bailó.

Con «Defensa del bote», la mesa MUST decir a todos quién defiende el bote, y el descarte del defensor MUST pedirle una sola carta.

#### Scenario: Bailarla en la mesa
- **WHEN** con la opción el jugador reparte
- **THEN** ve solo la muestra y los botones «La bailo» y «Miro mis cartas»; si toca «La bailo», todos ven que la baila

#### Scenario: Defender el bote en la mesa
- **WHEN** con la opción el jugador reparte y antes de él solo juega uno
- **THEN** juega obligado con 6 cartas, la mesa dice que defiende el bote y en el descarte solo puede marcar una carta

#### Scenario: Las variantes en la guía
- **WHEN** el jugador abre la guía del Julepe
- **THEN** ve explicadas bailarla y la defensa del bote, y en qué opción se activa cada una

### Requirement: Tute subastado de 3 en el cliente
Las opciones del Tute subastado MUST permitir elegir 4 o 3 jugadores, 4 por defecto, en local y al crear una sala en red. Con 3:
- la mesa MUST enseñar a los dos rivales;
- el panel de la subasta MUST enseñar las 12 cartas del jugador y lo que dijo cada rival;
- el resumen de la mano MUST tener una fila por jugador.

La guía del Tute subastado MUST explicar la variante de 3 y decir en qué opción se activa. La guía de la Escoba MUST decir que la partida a 31 se elige en las opciones.

#### Scenario: Partida de 3 en la mesa
- **WHEN** el jugador empieza un Tute subastado con la opción de 3
- **THEN** ve a dos rivales, la subasta con sus 12 cartas empieza en 70 y el resumen de cada mano tiene tres filas

#### Scenario: La variante en la guía
- **WHEN** el jugador abre la guía del Tute subastado
- **THEN** ve explicada la partida de 3 y en qué opción se elige

### Requirement: Siete y media con el doble para cualquier siete y media en la mesa
Las opciones de la Siete y media MUST tener la casilla «Con cualquier siete y media», desactivada por defecto, junto al pago doble, en local y al crear una sala en red. La casilla MUST estar desactivada mientras el pago doble no esté marcado. La guía de la Siete y media MUST explicar la variante y decir que se activa con esa opción.

#### Scenario: La casilla depende del pago doble
- **WHEN** el jugador desmarca el pago doble en las opciones de la Siete y media
- **THEN** la casilla «Con cualquier siete y media» queda desactivada

#### Scenario: La variante en la guía
- **WHEN** el jugador abre la guía de la Siete y media
- **THEN** ve explicado que se puede cobrar el doble con cualquier siete y media y en qué opción se activa

### Requirement: Remigio de diez cartas en el cliente
Las opciones del Remigio MUST tener la casilla «Diez cartas», desactivada por defecto, en local y al crear una sala en red.

Con la opción, la mesa del Remigio MUST:
- no mostrar la zona de combinaciones ni el botón «Bajar»;
- tener el botón «Cerrar», activo cuando el jugador ha robado y ha elegido una carta que, al soltarla, deja las otras diez ligadas;
- mostrar los puntos sin ligar de su mano;
- ordenar la mano por los palos franceses o por número, del As a la K.

El resumen de cada mano MUST decir con qué premio se cerró y por cuánto se multiplica, y mostrar las cartas sin ligar de cada jugador en lugar de toda su mano.

La guía del Remigio MUST explicar la variante (la baraja, las 10 cartas, cómo se liga, el color y los premios) y decir que se activa con la opción «Diez cartas».

#### Scenario: Cerrar con diez cartas
- **WHEN** con la opción «Diez cartas», el jugador ha robado, elige la carta que le sobra y las otras diez están ligadas
- **THEN** el botón «Cerrar» está activo y, al pulsarlo, termina la mano y ve el resumen

#### Scenario: El premio en el resumen
- **WHEN** un rival cierra con color y sin comodines
- **THEN** el resumen dice que cerró con color, que los demás pagan por cuatro, y muestra las cartas sin ligar de cada uno

#### Scenario: La variante en la guía
- **WHEN** el jugador abre la guía del Remigio
- **THEN** lee cómo se juega con diez cartas y en qué opción se activa

### Requirement: Brisca con señas en el cliente
Las opciones de la Brisca MUST tener la casilla «Con señas», desactivada por defecto, en local y al crear una sala en red. Con 2 jugadores la casilla MUST aparecer desactivada.

Con la opción y 4 jugadores, la barra de información de la mesa MUST mostrar las señas del compañero:
- los nombres de sus cartas de triunfo con puntos, de la más fuerte a la más débil;
- «sin triunfo» si no tiene ninguna carta del palo de triunfo;
- «ninguna» si tiene triunfos, pero ninguno con puntos.

La guía de la Brisca MUST explicar la variante (qué cartas se señalan, que solo las ve el compañero y que se juega con 4) y decir que se activa con la opción «Con señas».

#### Scenario: Las señas en la mesa
- **WHEN** con señas, el compañero del jugador tiene el As y el Rey de triunfo
- **THEN** la barra de información muestra «Señas: As, Rey»

#### Scenario: La casilla con dos jugadores
- **WHEN** el jugador elige 2 jugadores en las opciones de la Brisca
- **THEN** la casilla «Con señas» aparece desactivada

#### Scenario: La variante en la guía
- **WHEN** el jugador abre la guía de la Brisca
- **THEN** lee cómo se juega con señas y en qué opción se activa

### Requirement: Burro de bazas en la suite
El menú MUST incluir el Burro de bazas junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA, el modo asistido, el número de jugadores (de 3 a 6) y el límite de la partida (3 o 5 penalizaciones). Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Burro de bazas
- **WHEN** el jugador elige el Burro de bazas con 4 jugadores y empieza
- **THEN** se abre su mesa con sus 4 cartas, los tres rivales y el mazo con 32 cartas

### Requirement: Mesa del Burro de bazas
La mesa del Burro de bazas MUST mostrar:
- la mano del jugador, ordenada por palos y del Rey al As, y las de los rivales boca abajo;
- cuántas cartas quedan en el mazo;
- la baza en curso y a quién le toca;
- junto a cada jugador:
  - quién reparte;
  - quién se ha quedado sin cartas;
  - quién ha robado en la baza (y cuántas) o ha pasado;
  - sus penalizaciones;
- las penalizaciones del jugador y el límite.

Si al jugador le toca y no tiene el palo de salida, la mesa MUST decírselo y ofrecerle «Robar» o, sin mazo, «Pasar».

Al terminar cada mano, la mesa MUST mostrar un resumen con:
- quién es el burro y cuántas cartas le quedaban, o que no lo hubo;
- el orden en que se quedaron sin cartas;
- las penalizaciones de cada uno.

La pantalla de fin MUST mostrar el resumen de la última mano y las penalizaciones de cada jugador.

#### Scenario: Robar sin el palo
- **WHEN** le toca al jugador, no tiene el palo de salida y queda mazo
- **THEN** la mesa le dice que no tiene el palo y, al tocar «Robar», roba hasta sacar una carta de ese palo y la echa

#### Scenario: Resumen de la mano
- **WHEN** termina una mano
- **THEN** sale el resumen con el burro y las penalizaciones, y con «Siguiente mano» empieza la siguiente

### Requirement: Mesa de bazas sin solapes con muchos jugadores
En los juegos de bazas, con cualquier número de jugadores que admita el juego (hasta 7 en el Oh Hell), la mesa MUST dar a cada rival un sitio propio por encima del jugador. Los rivales van a la derecha, en la fila de arriba (de derecha a izquierda) y a la izquierda, siguiendo el orden de juego. Con 7, MUST haber cuatro rivales en la fila de arriba.

A cualquier ancho desde 360 px, MUST NOT solaparse:
- el nombre ni las cartas de ningún rival con los de otro;
- ningún rival con la mesa del centro, el mazo ni la mano y el nombre del jugador;
- las cartas de la baza entre sí.

Cada carta de la baza MUST ir hacia el lado de quien la echó.

#### Scenario: Oh Hell con 7
- **WHEN** el jugador empieza un Oh Hell con 7 jugadores en un móvil y se hacen las apuestas
- **THEN** ve a los 6 rivales por encima de su mano, sin que se pisen entre ellos ni con la mesa o el mazo

#### Scenario: La baza con 7
- **WHEN** en un Oh Hell con 7 hay varias cartas en la mesa
- **THEN** cada carta está hacia su jugador, ninguna pisa a otra y cada una lleva quién la echó

### Requirement: Autor de cada carta de la baza
Con 3 o más jugadores, cada carta de la baza en curso MUST llevar el nombre de quien la echó, y la última que ha llegado MUST seguir resaltada. Con 5 o más jugadores, un nombre que termina en número (los rivales numerados) MUST abreviarse a su inicial y su número («R3»), para que quepa entero en la carta; el nombre completo MUST seguir disponible en la etiqueta.

#### Scenario: Saber quién echó cada carta
- **WHEN** en un juego de bazas de 4 jugadores hay tres cartas en la mesa
- **THEN** cada una lleva el nombre del rival que la echó

### Requirement: Ver la baza en curso
En los juegos de bazas, mientras haya cartas en la baza en curso, la mesa MUST ofrecer «Ver baza». Al pulsarlo, MUST abrirse un panel con:
- las cartas de la baza en el orden en que se echaron, en grande;
- debajo de cada carta, el nombre completo de quien la echó;
- un botón para cerrarlo.

Ver la baza MUST NOT cambiar el estado del juego, y el panel MUST cerrarse solo al recogerse la baza.

#### Scenario: Ver la baza
- **WHEN** en un Oh Hell con 7 le toca al jugador con cuatro cartas en la mesa y pulsa «Ver baza»
- **THEN** ve las cuatro cartas en orden con el nombre de quien echó cada una, y al cerrar el panel sigue su turno

### Requirement: Manilla en la suite
El menú MUST incluir la Manilla junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA, el modo asistido y los puntos de la partida (40 o 20). Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Manilla
- **WHEN** el jugador elige la Manilla y empieza
- **THEN** se abre su mesa con sus 12 cartas, su compañero enfrente y el pinte a la vista

### Requirement: Mesa de la Manilla
La mesa de la Manilla MUST mostrar:
- la mano del jugador, ordenada por palos, y las de los demás boca abajo;
- el pinte boca arriba en la mano de quien reparte, mientras no lo juega;
- el triunfo y el pinte, los puntos de cada pareja en la mano, el marcador y quién reparte;
- la baza en curso y a quién le toca.

La mesa MUST dejar jugar solo las cartas permitidas por las obligaciones. Al terminar cada mano, MUST mostrar un resumen con:
- los puntos de cartas, las bazas y el total de cada pareja;
- el pinte, y si se anotó o por qué no;
- lo que se anota cada pareja y el total de la partida.

La pantalla de fin MUST mostrar el resumen de la última mano y cuántas manos se jugaron.

#### Scenario: El pinte a la vista
- **WHEN** reparte un rival y aún no ha jugado el pinte
- **THEN** el jugador ve el pinte boca arriba en la mano de ese rival y su palo como triunfo

#### Scenario: Resumen de la mano
- **WHEN** termina una mano
- **THEN** sale el resumen con los puntos de cada pareja, el pinte y lo que se anota cada una

### Requirement: Tute gana-pierde en la suite
El menú MUST incluir el Tute gana-pierde junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA, el modo asistido y el límite de penalizaciones (6 o 3). Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Tute gana-pierde
- **WHEN** el jugador elige el Tute gana-pierde y empieza
- **THEN** se abre su mesa con sus 12 cartas, dos rivales y «Sin triunfo»

### Requirement: Mesa del Tute gana-pierde
La mesa del Tute gana-pierde MUST mostrar:
- la mano del jugador, ordenada por palos, y las de los rivales boca abajo;
- los tantos de cada jugador en la mano y sus penalizaciones;
- el triunfo, o «Sin triunfo» mientras no nace, y un aviso cuando alguien canta;
- la baza en curso y a quién le toca.

La mesa MUST dejar jugar solo las cartas permitidas por las obligaciones. Al terminar cada mano, MUST mostrar un resumen con los tantos de cada jugador (cartas, cantes y últimas), quién se lleva la penalización y las penalizaciones de cada uno.

La pantalla de fin MUST mostrar la clasificación por penalizaciones y el resumen de la última mano.

#### Scenario: Aviso de las cuarenta
- **WHEN** un jugador gana una baza con el Rey y el Caballo de un palo y aún no había triunfo
- **THEN** la mesa avisa de que ha cantado las cuarenta y muestra ese palo como triunfo

#### Scenario: Resumen de la mano
- **WHEN** termina una mano
- **THEN** sale el resumen con los tantos de cada jugador y quién se lleva la penalización

### Requirement: Cuarenta y tres en la suite
El menú MUST incluir el Cuarenta y tres junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA, el modo asistido y el número de manos (6 o 3). Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Cuarenta y tres
- **WHEN** el jugador elige el Cuarenta y tres y empieza
- **THEN** se abre su mesa con sus 13 cartas, dos rivales y la muestra a la vista

### Requirement: Mesa del Cuarenta y tres
La mesa del Cuarenta y tres MUST mostrar:
- la mano del jugador, ordenada por palos, y las de los rivales boca abajo;
- la muestra y el triunfo;
- los tantos de cada jugador en la mano y su saldo;
- el número de la mano y cuántas tiene la partida;
- la baza en curso y a quién le toca.

Cuando el jugador puede cambiar la muestra, la mesa MUST ofrecerle un botón para hacerlo, y MUST avisar cuando la cambia otro jugador. La mesa MUST dejar jugar solo las cartas permitidas por las obligaciones. Al terminar cada mano, MUST mostrar un resumen con los tantos de cada jugador, quién ganó las últimas, lo que cada uno cobra o paga respecto a 43 y los saldos.

La pantalla de fin MUST mostrar la clasificación por saldo y el resumen de la última mano.

#### Scenario: Cambiar la muestra desde la mesa
- **WHEN** al jugador le toca y tiene la carta con la que se cambia la muestra
- **THEN** la mesa le ofrece cambiarla y, al pulsar, la muestra pasa a su mano

#### Scenario: Resumen de la mano
- **WHEN** termina una mano
- **THEN** sale el resumen con los tantos de cada jugador y lo que cobra o paga cada uno

### Requirement: Cuatro seises en la suite
El menú MUST incluir el Cuatro seises junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA, el modo asistido, la baraja (40 o 48 cartas), el número de jugadores que la dividen y el número de manos (3, 1 o 5). Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Cuatro seises
- **WHEN** el jugador elige el Cuatro seises con 4 jugadores y la baraja de 40 y empieza
- **THEN** se abre su mesa con sus 10 cartas, tres rivales y el fondo con 4 fichas

#### Scenario: Jugadores según la baraja
- **WHEN** el jugador elige la baraja de 48 en las opciones
- **THEN** puede elegir 4, 6 u 8 jugadores, pero no 5

### Requirement: Mesa del Cuatro seises
La mesa del Cuatro seises MUST mostrar:
- una fila por palo con los huecos de su escalera, las cartas puestas y los huecos donde se puede jugar;
- la mano del jugador, ordenada por palos, y cuántas cartas y fichas tiene cada rival;
- el fondo, el número de la mano y las fichas del jugador;
- de quién es el turno y la última jugada o el último pase.

La mesa MUST dejar jugar solo las cartas que encajan y ofrecer el botón de pasar solo cuando no hay ninguna. Al terminar cada mano, MUST mostrar un resumen con quién se lleva el fondo, los pases de cada jugador, lo que gana o paga cada uno y los saldos.

La pantalla de fin MUST mostrar la clasificación por fichas y el resumen de la última mano.

La mesa del Cinquillo MUST seguir mostrando lo mismo que antes.

#### Scenario: Pasar y pagar
- **WHEN** al jugador le toca y no tiene ninguna carta que encaje
- **THEN** solo puede pasar y, al hacerlo, el fondo sube una ficha

#### Scenario: Resumen de la mano
- **WHEN** termina una mano
- **THEN** sale el resumen con quién se lleva el fondo y lo que gana o paga cada uno

### Requirement: Cirulla en la suite
El menú MUST incluir la Cirulla junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA, el modo asistido y el número de jugadores (2, o 4 en parejas). Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Cirulla
- **WHEN** el jugador elige la Cirulla con 2 jugadores y empieza
- **THEN** se abre su mesa con sus 3 cartas, el rival y la mesa con 4 cartas, o vacía si el que reparte se la llevó

### Requirement: Mesa de la Cirulla
La mesa de la Cirulla MUST mostrar lo mismo que la de la Scopa (la mesa, la mano, el mazo, las cartas recogidas y las escobas de cada bando y los puntos de la partida, a 51), y además:
- las cartas acusadas de cada rival, boca arriba junto a su asiento;
- un aviso con los acuses de cada ronda y con la mesa inicial que se lleva el que reparte;
- al elegir una carta, la suma que pide: su valor o lo que le falta para 15.

La mesa MUST dejar jugar solo las jugadas legales y, cuando una carta tiene varias capturas, dejar elegir cuál. Al terminar cada mano, MUST mostrar un resumen con el recuento de la Scopa, la cirulla grande y la pequeña de cada bando.

La pantalla de fin MUST mostrar los puntos de la partida y el resumen de la última mano, y decir si se ganó por los diez oros.

La mesa de la Scopa MUST seguir mostrando lo mismo que antes.

#### Scenario: Elegir la captura a 15
- **WHEN** el jugador suelta en la mesa una carta que puede capturar de dos formas
- **THEN** la mesa le deja elegir cuál

#### Scenario: Resumen de la mano
- **WHEN** termina una mano
- **THEN** sale el resumen con los puntos de cada bando, la cirulla grande y la pequeña

### Requirement: Rams en la suite
El menú MUST incluir el Rams junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA, el modo asistido y el número de jugadores (de 3 a 6). Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Rams
- **WHEN** el jugador elige el Rams con 4 jugadores y empieza
- **THEN** se abre su mesa con sus 5 cartas, tres rivales, el pinte y sus 5 fichas

### Requirement: Mesa del Rams
La mesa del Rams MUST mostrar:
- la mano del jugador, ordenada por palos, y las de los rivales boca abajo;
- junto a cada jugador, sus fichas y lo que ha dicho en la mano, o que se ha retirado sin fichas;
- el pinte en la mesa y, cuando el que reparte se lo queda, a la vista en su mano;
- el triunfo, el número de la mano y las fichas del jugador;
- la baza en curso y a quién le toca.

Cuando le toca hablar, la mesa MUST ofrecer al jugador jugar, pasar y, si puede, tomar la niña. Cuando reparte y le toca descartar, MUST dejarle elegir la carta que deja. Al terminar cada mano, MUST mostrar un resumen con las bazas y las fichas de cada jugador, quién queda ramsé y quién se retira.

La pantalla de fin MUST mostrar el orden en que los jugadores se quedaron sin fichas y quién pierde.

#### Scenario: Hablar desde la mesa
- **WHEN** al jugador le toca hablar
- **THEN** la mesa le ofrece «¡Rams!», «Paso» y, si nadie la ha tomado y no reparte, «Tomar la niña»

#### Scenario: Resumen de la mano
- **WHEN** termina una mano
- **THEN** sale el resumen con las bazas y las fichas de cada jugador

### Requirement: Escalera a cuarenta en la suite
El menú MUST incluir la Escalera a cuarenta junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA, el modo asistido y el número de jugadores (de 2 a 4). Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Escalera a cuarenta
- **WHEN** el jugador elige la Escalera a cuarenta con 2 jugadores y empieza
- **THEN** se abre su mesa con sus 13 cartas, un rival, el mazo y el montón con una carta

### Requirement: Mesa de la Escalera a cuarenta
La mesa de la Escalera a cuarenta MUST mostrar:
- la mano del jugador, que MAY ordenar por palos o por números, y las de los rivales boca abajo;
- el mazo y el montón, marcados cuando se puede robar de ellos, y el montón entero si se pide;
- las combinaciones de la mesa de cada jugador, con las provisionales marcadas;
- los puntos del jugador, el límite de 101 y, mientras no ha tirado, cuántos puntos lleva bajados de los 40 que necesita;
- a quién le toca y lo último que hizo cada rival.

El jugador MUST poder elegir cartas de su mano y bajarlas como combinación (eligiendo la forma si hay varias), añadirlas a una combinación de la mesa, cambiar un comodín tocándolo con su carta, retirar lo provisional y descartar. Al terminar cada mano, MUST mostrar un resumen con quién cerró, los puntos de cada jugador, los totales y los eliminados.

La pantalla de fin MUST mostrar el resumen de la última mano y los totales.

#### Scenario: Tirar desde la mesa
- **WHEN** el jugador, sin haber tirado, elige un grupo de tres Reyes y pulsa «Bajar»
- **THEN** el grupo queda en la mesa como provisional y la mesa dice que lleva 30 de 40

#### Scenario: Resumen de la mano
- **WHEN** termina una mano
- **THEN** sale el resumen con los puntos de cada jugador y los totales

### Requirement: Boston en la suite
El menú MUST incluir el Boston junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA, el modo asistido y el número de manos (4, 8 o 12). Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Boston
- **WHEN** el jugador elige el Boston y empieza
- **THEN** se abre su mesa con sus 13 cartas, tres rivales, el triunfo y el plato de 20 fichas

### Requirement: Mesa del Boston
La mesa del Boston MUST mostrar:
- la mano del jugador, ordenada por palos, y las de los rivales boca abajo;
- el triunfo, cuál es el boston, el contrato, el plato y las fichas del jugador;
- junto a cada jugador, lo que ha dicho, sus bazas y si está en el bando del contrato;
- la carta del triunfo a la vista mientras el que reparte no la juegue;
- la baza en curso y a quién le toca.

Cuando le toca hablar, la mesa MUST ofrecerle las declaraciones que puede hacer. Si todos pasan, MUST avisar de que se vuelve a repartir. Al terminar cada mano, MUST mostrar un resumen con el contrato, las bazas del bando, si cumplió, lo que cobra o paga cada jugador y las fichas de cada uno.

La pantalla de fin MUST mostrar las fichas de cada jugador y quién gana.

#### Scenario: Hablar desde la mesa
- **WHEN** al jugador le toca hablar y nadie ha declarado
- **THEN** la mesa le ofrece «Paso», «Pido» e «Independencia»

#### Scenario: Resumen de la mano
- **WHEN** termina una mano
- **THEN** sale el resumen con el contrato, las bazas y las fichas de cada jugador

### Requirement: Crapette en la suite
El menú MUST incluir el Crapette junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA y el modo asistido. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Crapette
- **WHEN** el jugador elige el Crapette y empieza
- **THEN** se abre su mesa con las dos crapettes, los dos mazos, las ocho casillas con una carta y las ocho bases vacías

### Requirement: Mesa del Crapette
La mesa del Crapette MUST mostrar:
- arriba, la crapette, el mazo y el pozo del rival;
- en el centro, las ocho casillas con sus cartas y las ocho bases;
- abajo, la crapette, el mazo, la carta vuelta y el pozo del jugador;
- a quién le toca y lo último que hizo el rival.

El jugador MUST poder elegir una carta que puede mover (la de arriba de su crapette, la de una casilla o la vuelta) y después su destino, que la mesa MUST marcar. Tocar el mazo MUST volver una carta, y un botón MUST dejar la vuelta en el pozo.

La pantalla de fin MUST mostrar cuántas cartas le quedan a cada jugador y quién gana.

#### Scenario: Mover una carta
- **WHEN** el jugador toca la carta de arriba de su crapette y después una casilla marcada
- **THEN** la carta pasa a esa casilla

#### Scenario: Volver y dejar en el pozo
- **WHEN** el jugador toca su mazo y después «Al pozo»
- **THEN** la carta vuelta queda en su pozo y el turno pasa al rival

### Requirement: Elegir jugar sin pareja
En las opciones de la Escoba, la Scopa, la Brisca, la Cirulla, el Tute y el Pishti, el jugador MUST poder elegir el número de jugadores:
- **Escoba y Pishti:** 2 jugadores, 3 cada uno por su cuenta, 4 en parejas o 4 cada uno por su cuenta.
- **Scopa, Cirulla, Brisca y Tute:** 2 jugadores, 3 cada uno por su cuenta, o 4 en parejas. En la Brisca, la opción de 3 avisa de que se juega sin el 2 de oros.

Las opciones que solo tienen sentido en parejas, como las señas de la Brisca o montar sobre el compañero en el Tute, MUST ocultarse cuando no hay parejas. La misma elección MUST estar disponible al crear una sala en red.

#### Scenario: Escoba de 3
- **WHEN** el jugador elige 3 jugadores en las opciones de la Escoba y empieza
- **THEN** la mesa muestra tres asientos, el suyo y dos rivales controlados por la IA

#### Scenario: Escoba de 4 sin parejas
- **WHEN** el jugador elige «4 jugadores, cada uno por su cuenta» en la Escoba
- **THEN** la partida se juega cada uno por su cuenta y los marcadores muestran a los cuatro jugadores

#### Scenario: Tute de 3
- **WHEN** el jugador elige 3 jugadores en el Tute
- **THEN** la opción de montar sobre el compañero no se muestra, y la mesa muestra el pinte

### Requirement: Marcadores por jugador sin parejas
En estos seis juegos, cuando la partida es sin parejas, los marcadores de la mesa, el resumen de la mano y la pantalla final MUST mostrar los puntos de cada jugador por separado, con su nombre o su asiento, en lugar de «nosotros» y «ellos». La guía de cada juego MUST explicar la variante de 3 jugadores y, en la Escoba y el Pishti, la de 4 sin parejas.

#### Scenario: Resumen de la mano de 3
- **WHEN** termina una mano de una Escoba de 3
- **THEN** el resumen muestra una columna de puntos para cada uno de los tres jugadores

### Requirement: Opciones compactas
La pantalla de opciones de un juego MUST mostrar cada opción con varios valores como una sola fila, con su nombre y el valor elegido. Al tocar la fila MUST abrirse la lista de los valores disponibles, con su descripción si la tienen. Al elegir un valor, la lista MUST cerrarse y la fila MUST mostrar el valor nuevo. El modo asistido, «Permitir el modo asistido» y las variantes de reglas de sí o no MUST mostrarse como interruptores de una línea, con su explicación disponible bajo un botón de información. «Empezar partida» MUST estar siempre a la vista. El nivel de la IA MUST ser Normal la primera vez y recordar el último elegido en cada juego. La pantalla MUST verse entera sin desplazarse en 360 × 640 px en los juegos con hasta cuatro opciones y tres variantes.

#### Scenario: Cambiar el nivel
- **WHEN** el jugador abre las opciones de la Brisca por primera vez, toca la fila «Nivel de la IA · Normal» y elige Difícil
- **THEN** la lista se cierra, la fila dice «Nivel de la IA · Difícil» y la partida empieza con la IA en Difícil

#### Scenario: Pantalla simple
- **WHEN** el jugador abre las opciones de la Escoba en una pantalla de 360 × 640 px
- **THEN** ve en una pantalla, sin desplazarse, las filas de las opciones, los interruptores y «Empezar partida»

### Requirement: Menú principal compacto
El menú principal MUST tener:
- una cabecera compacta con la búsqueda y los botones de favoritos, últimos jugados y ajustes en una barra, sin botones flotantes sobre las tarjetas;
- «Jugar en red» como un botón destacado de una línea;
- las familias en una cuadrícula compacta que se ve entera en una pantalla de 390 × 844 px.

El dorso, la velocidad, el idioma y el diseño de las cartas MUST estar en una hoja de ajustes. El pie MUST ser una fila compacta con Estadísticas, Cartas, Privacidad y, en la web, Google Play. La lista de juegos de una familia MUST mostrar cada juego como una fila compacta con su abanico, su nombre, su descripción corta, la estrella y «Jugar».

#### Scenario: Menú en el móvil
- **WHEN** se abre el menú en una pantalla de 390 × 844 px
- **THEN** se ven sin desplazarse la búsqueda, «Jugar en red» y las diez familias, y ningún botón tapa las tarjetas

#### Scenario: Ajustes
- **WHEN** el jugador pulsa ⚙ y cambia el idioma
- **THEN** la hoja de ajustes muestra el dorso, la velocidad, el idioma y el diseño de las cartas, y el cambio se aplica como antes

#### Scenario: Lista de una familia
- **WHEN** el jugador abre los solitarios en una pantalla de 390 × 844 px
- **THEN** ve al menos seis juegos sin desplazarse, cada uno en una fila con «Jugar»

### Requirement: Mesas con el móvil de lado
Con el móvil de lado (orientación horizontal y hasta 520 px de alto), el tamaño de las cartas MUST calcularse con una referencia común para todas las mesas, no con el alto real de la pantalla ni con su ancho entero. La mesa MUST poder desplazarse arriba y abajo cuando no cabe, sin scroll horizontal. Las cartas MUST quedar legibles: ni las mesas que se miden por el alto pueden quedar con cartas diminutas, ni las que se miden por el ancho con cartas tan grandes que se vean menos columnas de las que caben.

#### Scenario: Spider de lado
- **WHEN** se juega un Spider en una pantalla de 800 × 360 px
- **THEN** las 10 columnas se ven enteras a lo ancho, con cartas más pequeñas que en el modo vertical de ese ancho, y la mesa se desplaza arriba y abajo para ver las columnas largas

#### Scenario: Escoba de lado
- **WHEN** se juega una Escoba en una pantalla de 800 × 360 px
- **THEN** las cartas de la mano y de la mesa miden al menos 48 px de ancho y la página se puede desplazar para verlas todas

### Requirement: Prioridad de la mesa central en el móvil
En el móvil (hasta 600 px de ancho, o de lado), las cartas de la zona central de la mesa, donde se juegan las cartas (la baza, la mesa de la Escoba y zonas parecidas), MUST verse más grandes que en el diseño anterior. Los reversos de las manos de los rivales y sus montones boca abajo MUST verse más pequeños. En pantallas mayores el tamaño MUST NOT cambiar.

#### Scenario: Baza de la Brisca en vertical
- **WHEN** se juega una Brisca en una pantalla de 390 × 800 px
- **THEN** las cartas de la baza son más grandes que los reversos de la mano del rival, y más grandes que antes del cambio

#### Scenario: Escritorio
- **WHEN** se juega la misma Brisca en una pantalla de 1280 × 800 px
- **THEN** los tamaños son los mismos que antes del cambio

### Requirement: 4 en raya en la suite
El menú MUST incluir el 4 en raya en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- a cuántas rondas ganadas se juega (1, 3 o 5);
- quién empieza (el jugador, la IA o al azar).

Como el resto de juegos con IA, MUST poder jugarse en red, donde «quién empieza» se elige entre el asiento 1, el asiento 2 o al azar, porque en la sala cada uno puede cambiar de asiento.

#### Scenario: Empezar una partida de 4 en raya
- **WHEN** el jugador elige el 4 en raya, deja que empiece él y empieza la partida
- **THEN** se abre su mesa con el tablero vacío de 7 × 6 y las siete columnas marcadas

### Requirement: Mesa del 4 en raya
La mesa del 4 en raya MUST mostrar:
- el tablero, con las fichas de cada jugador en su color;
- el nombre y el color de cada jugador, y a quién le toca;
- el marcador de rondas y a cuántas se juega.

El jugador MUST poder soltar su ficha tocando cualquier casilla de una columna con hueco. La ficha MUST caer hasta su sitio. Al terminar una ronda, la mesa MUST resaltar la línea ganadora o anunciar las tablas, y dejar empezar la ronda siguiente con un botón.

La pantalla de fin MUST mostrar el marcador final de rondas y quién gana.

#### Scenario: Soltar una ficha
- **WHEN** le toca al jugador y toca una casilla de la columna 4, que está vacía
- **THEN** su ficha cae hasta la fila de abajo de esa columna y le toca a la IA

#### Scenario: Ronda ganada
- **WHEN** el jugador completa una línea de cuatro
- **THEN** la mesa resalta esas cuatro fichas, suma la ronda en el marcador y ofrece la ronda siguiente o, si era la última, la pantalla de fin

### Requirement: Dominó en la suite
El menú MUST incluir el Dominó en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- las fichas: doble 6 (por defecto) o doble 9;
- los jugadores: 4 en parejas, o de 2 a 4 cada uno por su cuenta, y con doble 9 también 5 o 6. Si se vuelve al doble 6 con 5 o 6 elegidos, MUST quedar 4 en parejas;
- la puntuación: clásica (por defecto), Siempre cinco, Treses y cincos o Bergen;
- el modo de robo (robar hasta poder, robar una o sin robar), que solo se muestra cuando con esas fichas, esos jugadores y esa puntuación hay pozo. Al elegir Bergen, el robo MUST pasar a «robar una», y al elegir otra puntuación, a «robar hasta poder»; después se puede cambiar;
- la capicúa (desactivada por defecto), que solo se muestra con la puntuación clásica;
- los puntos de la partida que corresponden a la puntuación. Al cambiar de puntuación, MUST quedar los de por defecto de esa puntuación.

El buscador MUST encontrar el Dominó también por «cubano», «capicúa», «Siempre cinco», «Muggins», «Treses y cincos» y «Bergen». Como el resto de juegos con IA, MUST poder jugarse en red, con las mismas opciones.

#### Scenario: Empezar una partida de Dominó
- **WHEN** el jugador elige el Dominó y empieza con las opciones por defecto
- **THEN** se abre su mesa con sus 7 fichas, los tres rivales con 7 fichas cada uno y la línea vacía

#### Scenario: Dominó cubano de 6
- **WHEN** el jugador elige doble 9 y 6 jugadores y empieza
- **THEN** se abre la mesa con sus 9 fichas, cinco rivales con 9 fichas cada uno y 1 ficha en el pozo

#### Scenario: El robo solo con pozo
- **WHEN** el jugador elige 4 en parejas con doble 6
- **THEN** las opciones no muestran el modo de robo, y lo muestran al elegir doble 9 o Siempre cinco

#### Scenario: Elegir Bergen
- **WHEN** el jugador elige la puntuación Bergen
- **THEN** los puntos de la partida pasan a 15, el robo a «robar una» y la capicúa deja de mostrarse

### Requirement: Mesa del Dominó
La mesa del Dominó MUST mostrar:
- la línea de fichas, que se dobla en filas cuando no cabe en una, con los dobles atravesados, y con las fichas de 7, 8 y 9 puntos con sus puntos;
- las fichas del jugador, con las que puede poner marcadas cuando le toca;
- cuántas fichas tiene cada rival, hasta cinco rivales, y, si hay pozo, cuántas quedan;
- a quién le toca, lo último que hizo cada rival y el marcador;
- con Siempre cinco, Treses y cincos o Bergen, los puntos que hace cada jugada, junto a quien la hizo, y el marcador al momento.

Tocar una ficha jugable MUST ponerla; si casa con los dos extremos y son distintos, la mesa MUST marcar los dos extremos para que el jugador elija. Un botón MUST robar del pozo o pasar cuando es la única jugada. Con «robar una», si la ficha robada casa, la mesa MUST marcarla como la única que se puede poner.

Al terminar cada mano, un resumen MUST mostrar:
- quién gana y si fue dominó o cierre;
- los puntos del final, con el aviso «capicúa» cuando valió doble;
- con Siempre cinco, Treses y cincos o Bergen, los puntos que hizo cada bando durante la mano;
- las fichas que le quedaban a cada uno;
- el marcador.

La pantalla de fin MUST mostrar los puntos de cada bando.

#### Scenario: Poner una ficha
- **WHEN** le toca al jugador y toca una ficha marcada que solo casa por un lado
- **THEN** la ficha pasa a la línea y le toca al siguiente

#### Scenario: Elegir el extremo en la mesa
- **WHEN** el jugador toca una ficha que casa con los dos extremos
- **THEN** los dos extremos se marcan y, al tocar uno, la ficha se pone en ese lado

#### Scenario: Resumen de la mano
- **WHEN** termina una mano
- **THEN** sale el resumen con el ganador, el motivo, los puntos y las fichas que le quedaban a cada uno

#### Scenario: Resumen con capicúa
- **WHEN** termina con capicúa una mano con la opción activada
- **THEN** el resumen avisa de la capicúa y muestra los puntos dobles

#### Scenario: Puntos de una jugada
- **WHEN** en Siempre cinco el jugador pone una ficha que deja los extremos en 10
- **THEN** la mesa muestra «+10» junto a él y su marcador sube 10 al momento

#### Scenario: Resumen con los puntos de la mano
- **WHEN** termina una mano de Siempre cinco en la que cada bando hizo puntos
- **THEN** el resumen muestra los puntos de cada bando durante la mano y los del final

### Requirement: Generala en la suite
El menú MUST incluir la Generala en la familia «Dados», y el buscador MUST encontrarla también por «Yacht». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- los jugadores (de 2 a 4);
- las reglas: Generala (por defecto) o Yacht;
- con las reglas de la Generala, si la generala servida gana la partida; con las del Yacht esta opción no se muestra.

Como el resto de juegos con IA, MUST poder jugarse en red, también con el Yacht.

#### Scenario: Empezar una partida de Generala
- **WHEN** el jugador elige la Generala y empieza con las opciones por defecto
- **THEN** se abre su mesa con los cinco dados sin tirar, el botón de tirar y la hoja vacía de los dos jugadores

#### Scenario: Elegir el Yacht
- **WHEN** el jugador elige las reglas del Yacht en las opciones de la Generala
- **THEN** deja de verse la opción de la generala servida y, al empezar, la hoja tiene las 12 casillas del Yacht

#### Scenario: Buscar el Yacht
- **WHEN** el jugador escribe «yacht» en el buscador
- **THEN** aparece la Generala

### Requirement: Mesa de la Generala
La mesa de la Generala MUST mostrar:
- los cinco dados, con los guardados marcados;
- el botón de tirar, con las tiradas que quedan en el turno;
- la hoja de puntos de todos los jugadores, con las casillas de sus reglas (once con la Generala, doce con el Yacht) y el total;
- a quién le toca y lo último que apuntó cada rival;
- con el Yacht, su nombre junto al de la partida.

Cuando le toca, el jugador MUST poder tocar un dado tirado para guardarlo o soltarlo, tirar los demás y, tras cualquier tirada, apuntar en una casilla libre de su columna. Cada casilla libre MUST mostrar los puntos que daría con los dados de ahora, también cuando son 0, que es tachar.

La pantalla de fin MUST mostrar los puntos de cada jugador y quién gana, o que la ganó una generala servida.

#### Scenario: Guardar y volver a tirar
- **WHEN** el jugador ha tirado, toca dos dados y pulsa «Tirar»
- **THEN** esos dos dados conservan su valor y los otros tres cambian

#### Scenario: Apuntar
- **WHEN** el jugador toca la casilla «Full» de su columna y los dados forman un full
- **THEN** se apuntan 30 puntos (35 si fue en la primera tirada) y le toca al siguiente

#### Scenario: Apuntar en el Yacht
- **WHEN** con el Yacht los dados son 3, 3, 3, 5 y 5 y el jugador toca la casilla «Full» de su columna
- **THEN** la casilla mostraba 19 y se apuntan 19 puntos

### Requirement: Reversi en la suite
El menú MUST incluir el Reversi en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA, el modo asistido y quién lleva las negras (el jugador, la IA o al azar; en red, el asiento 1, el 2 o al azar). Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Reversi
- **WHEN** el jugador elige el Reversi, se queda con las negras y empieza
- **THEN** se abre su mesa con las cuatro fichas centrales y sus cuatro casillas jugables marcadas

### Requirement: Mesa del Reversi
La mesa del Reversi MUST mostrar el tablero de 8 × 8 con casillas cuadradas sobre tapete, las fichas negras y blancas, las casillas donde el jugador puede poner (solo cuando le toca), la última ficha puesta y el recuento de fichas de cada uno junto a su nombre. Tocar una casilla marcada MUST poner la ficha y voltear las encerradas con una animación. Cuando el jugador tiene que pasar, un botón «Pasar» MUST ser su única jugada; cuando pasa el rival, un aviso MUST decirlo.

La pantalla de fin MUST mostrar las fichas de cada uno y quién gana.

#### Scenario: Poner y voltear
- **WHEN** le toca al jugador y toca una casilla marcada
- **THEN** su ficha aparece en ella, las fichas encerradas giran a su color y el recuento cambia

#### Scenario: Pasar
- **WHEN** el jugador no tiene ninguna casilla jugable
- **THEN** no hay casillas marcadas y el botón «Pasar» pasa el turno

### Requirement: Molino en la suite
El menú MUST incluir el Molino en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- quién empieza (el jugador, la IA o al azar; en red, el asiento 1, el 2 o al azar);
- si se puede volar con 3 fichas.

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Molino
- **WHEN** el jugador elige el Molino, deja que empiece él y empieza
- **THEN** se abre su mesa con el tablero de tres cuadrados vacío, las 9 fichas por poner de cada uno y los 24 puntos marcados

### Requirement: Mesa del Molino
La mesa del Molino MUST mostrar:
- el tablero de tres cuadrados con sus líneas y sus 24 puntos;
- las fichas de cada jugador en su color;
- junto a cada nombre, las fichas por poner y las quitadas;
- a quién le toca y la fase: poner, mover, volar o quitar.

Cuando le toca, el jugador MUST poder:
- tocar un punto marcado para poner;
- tocar una ficha suya que se puede mover y después uno de los destinos marcados;
- tras un molino, tocar una ficha marcada del rival para quitarla.

Un aviso MUST decir cuándo alguien hace molino. La pantalla de fin MUST mostrar las fichas de cada uno y quién gana, o las tablas.

#### Scenario: Mover
- **WHEN** en la fase de mover el jugador toca una ficha suya y después un punto vecino marcado
- **THEN** la ficha pasa a ese punto y le toca al rival

#### Scenario: Quitar
- **WHEN** el jugador forma un molino
- **THEN** las fichas del rival que puede quitar se marcan y, al tocar una, sale del tablero

### Requirement: Damas en la suite
El menú MUST incluir las Damas en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- la variante (españolas, internacionales, brasileñas o rusas);
- quién lleva las blancas (el jugador, la IA o al azar; en red, el asiento 1, el 2 o al azar).

Como el resto de juegos con IA, MUST poder jugarse en red. El buscador del menú MUST encontrar las Damas también por «brasileñas», «rusas» y «shashki».

#### Scenario: Empezar una partida de Damas
- **WHEN** el jugador elige las Damas con las opciones por defecto y empieza
- **THEN** se abre su mesa con el tablero de 8 × 8, las 12 piezas de cada uno y, si lleva las blancas, sus piezas que pueden mover marcadas

#### Scenario: Empezar una partida de damas rusas
- **WHEN** el jugador elige las Damas, la variante rusa y empieza
- **THEN** se abre su mesa con el tablero de 8 × 8, las 12 piezas de cada uno y el nombre «Damas rusas»

#### Scenario: Buscar las damas rusas
- **WHEN** el jugador escribe «shashki» en el buscador del menú
- **THEN** aparecen las Damas

### Requirement: Mesa de las Damas
La mesa de las Damas MUST mostrar:
- el tablero de casillas claras y oscuras, desde el lado del jugador;
- las piezas, con una corona en las damas;
- las piezas que pueden jugar, solo cuando le toca;
- el recuento de piezas de cada uno;
- el nombre de la variante cuando no son las españolas («Damas internacionales», «Damas brasileñas» o «Damas rusas»).

El jugador MUST tocar una pieza suya que pueda jugar y después una de las casillas de destino marcadas; una jugada con varios saltos MUST hacerse con un toque en su casilla final. Si varias jugadas de esa pieza terminan en esa casilla con distinto recorrido, la mesa MUST preguntar cuál, con un botón por recorrido que diga sus casillas y cuántas piezas se lleva. La última jugada MUST verse resaltada con su recorrido. Un aviso MUST decir cuándo hay que capturar y cuántas piezas se llevó el rival.

La pantalla de fin MUST mostrar las piezas de cada uno y quién gana, o las tablas.

#### Scenario: Mover una pieza
- **WHEN** le toca al jugador, toca un peón marcado y después una casilla de destino marcada
- **THEN** el peón pasa a esa casilla y le toca al rival

#### Scenario: Captura en cadena en la mesa
- **WHEN** el jugador tiene una captura de dos piezas, toca la pieza y después la casilla final
- **THEN** la pieza salta las dos y las capturadas desaparecen

#### Scenario: Dos recorridos a la misma casilla
- **WHEN** el jugador toca una pieza y una casilla final a la que llegan dos capturas con distinto recorrido
- **THEN** la mesa le pregunta por cuál de los dos recorridos, y al elegir uno se juega esa captura

### Requirement: Backgammon en la suite
El menú MUST incluir el Backgammon en la familia «Tablero», y el buscador MUST encontrarlo también por «Nackgammon». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- la salida: Clásica (por defecto) o Nackgammon;
- los puntos del match (1, 3, 5 o 7);
- si se juega con el cubo de doblar.

Como el resto de juegos con IA, MUST poder jugarse en red, también el Nackgammon.

#### Scenario: Empezar una partida de Backgammon
- **WHEN** el jugador elige el Backgammon con las opciones por defecto y empieza
- **THEN** se abre su mesa con las fichas en la posición inicial, el marcador del match a 5 y los dados de la salida

#### Scenario: Empezar un Nackgammon
- **WHEN** el jugador elige la salida Nackgammon y empieza
- **THEN** la mesa muestra «Nackgammon» y tiene 2 fichas suyas en su punto 24 y 2 en el 23

#### Scenario: Buscar el Nackgammon
- **WHEN** el jugador escribe «nackgammon» en el buscador
- **THEN** aparece el Backgammon

### Requirement: Mesa del Backgammon
La mesa del Backgammon MUST mostrar:
- el tablero con sus 24 puntos, desde el lado del jugador, la barra y las fichas sacadas de cada uno;
- con la salida del Nackgammon, su nombre;
- los dados tirados, marcando los ya usados en el turno;
- el cubo con su valor y su dueño;
- el marcador del match.

Cuando le toca tirar, el jugador MUST poder tirar y, si puede, doblar; si no puede doblar, los dados se tiran solos. Cuando el rival dobla, MUST poder aceptar o rechazar. Para mover, MUST tocar una ficha que pueda moverse y después uno de los destinos marcados (un punto o la salida); cada movimiento usa un dado, y el jugador MUST poder deshacer los movimientos de su turno antes de terminarlo. El turno MUST enviarse al completar una forma legal de jugar los dados. Si no puede mover, un aviso MUST decirlo antes de pasar el turno. Los movimientos del rival MUST verse resaltados.

Al acabar cada partida del match, la mesa MUST enseñar quién la ganó, cuántos puntos vale (simple, gammon o backgammon, por el cubo) y el marcador, hasta que el jugador pulse «Siguiente partida». La pantalla de fin MUST mostrar los puntos del match de cada uno y quién gana.

#### Scenario: Mover una ficha
- **WHEN** el jugador ha tirado un 6 y un 1, toca una ficha marcada y después el destino marcado del 6
- **THEN** la ficha avanza seis puntos y solo queda por jugar el 1

#### Scenario: Deshacer en el turno
- **WHEN** el jugador ha movido una ficha con el primer dado y pulsa «Deshacer»
- **THEN** la ficha vuelve a su punto y los dos dados quedan por jugar

#### Scenario: Doblar
- **WHEN** le toca tirar al jugador con el cubo en el centro y pulsa «Doblar»
- **THEN** el rival decide si acepta o rechaza

#### Scenario: Nackgammon en red
- **WHEN** el anfitrión crea una sala de Backgammon con la salida del Nackgammon y empieza la partida
- **THEN** los dos jugadores ven «Nackgammon» y la misma posición inicial

### Requirement: Ajedrez en la suite
El menú MUST incluir el Ajedrez en la familia «Tablero», y el buscador MUST encontrarlo también por «960» y por «aleatorio». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- la variante: Clásico (por defecto) o 960;
- quién lleva las blancas (el jugador, la IA o al azar; en red, el asiento 1, el 2 o al azar);
- el reloj: sin reloj, 5, 10 o 15 minutos por jugador, contra la IA y en red.

Como el resto de juegos con IA, MUST poder jugarse en red, también el 960. Al pedir la revancha en el 960, MUST salir una posición nueva al azar.

#### Scenario: Empezar una partida de Ajedrez
- **WHEN** el jugador elige el Ajedrez con las opciones por defecto y empieza
- **THEN** se abre su mesa con las piezas en la posición inicial y, si lleva las blancas, le toca mover

#### Scenario: Crear una sala de Ajedrez con reloj
- **WHEN** el anfitrión elige el Ajedrez en red con 10 minutos y empieza la partida
- **THEN** los dos jugadores ven los dos relojes con 10:00 y corre el del que lleva las blancas

#### Scenario: Empezar un 960
- **WHEN** el jugador elige la variante 960 y empieza
- **THEN** la mesa muestra «Ajedrez 960» con el número de la posición y las piezas de atrás en la posición de ese número

#### Scenario: Buscar el 960
- **WHEN** el jugador escribe «960» en el buscador
- **THEN** aparece el Ajedrez

#### Scenario: 960 en red
- **WHEN** el anfitrión crea una sala de Ajedrez 960 y empieza la partida
- **THEN** los dos jugadores ven la misma posición inicial y el mismo número

### Requirement: Mesa del Ajedrez
La mesa del Ajedrez MUST mostrar:
- el tablero desde el lado del jugador, con las piezas dibujadas por la app;
- en el 960, «Ajedrez 960» y el número de la posición inicial;
- la última jugada y el rey en jaque, resaltados;
- las piezas capturadas por cada uno y la diferencia de material;
- la lista de jugadas en notación algebraica con las letras del idioma;
- con reloj, el tiempo que le queda a cada uno, corriendo el del que mueve. En red, la mesa MUST mostrar el tiempo que envía el servidor, descontando el que pasa desde que llega cada mensaje, y MUST NOT mostrar reloj si el servidor no lo envía.

Para mover, el jugador MUST tocar una pieza suya y después una de las casillas de destino marcadas. Al promocionar, MUST elegir la pieza.

Para enrocar en el 960, el jugador MUST tocar el rey y después la casilla en la que acaba el rey (g o c de su primera fila) o la torre con la que enroca. Si el rey ya está en esa casilla, MUST tocar la torre. Si la casilla tocada vale a la vez para el enroque y para una jugada normal del rey, la mesa MUST preguntar cuál de las dos quiere.

La mesa MUST ofrecer:
- **Rendirse:** en su turno, pidiendo confirmación.
- **Ofrecer tablas:** en su turno, antes de mover.
- **Contra la IA, deshacer:** quita la última jugada del jugador y las respuestas de la IA que vinieron después, y le vuelve a tocar.

Cuando el rival ofrece tablas, el jugador MUST poder aceptarlas o rechazarlas. La pantalla de fin MUST mostrar quién gana o las tablas, el motivo y la lista de jugadas.

#### Scenario: Mover una pieza
- **WHEN** le toca al jugador, toca un peón y después una casilla de destino marcada
- **THEN** el peón pasa a esa casilla, la jugada se apunta en la lista y le toca al rival

#### Scenario: Elegir la promoción
- **WHEN** el jugador lleva un peón a la última fila
- **THEN** la mesa le pregunta en qué pieza lo convierte y juega la promoción elegida

#### Scenario: Deshacer contra la IA
- **WHEN** el jugador ha movido, la IA ha respondido y pulsa «Deshacer»
- **THEN** el tablero vuelve a como estaba antes de su jugada y le toca a él

#### Scenario: Sin tiempo
- **WHEN** juega con reloj y su tiempo llega a cero en su turno
- **THEN** la partida termina y la pantalla de fin dice que ha perdido por tiempo

#### Scenario: Sin tiempo en red
- **WHEN** en una partida en red con reloj el rival no mueve y su tiempo llega a cero
- **THEN** la pantalla de fin le dice al jugador que ha ganado por tiempo

#### Scenario: Enrocar en el 960
- **WHEN** en el 960 el jugador puede enrocar en corto, toca el rey y después g1
- **THEN** el rey queda en g1, la torre en f1 y la lista apunta O-O

#### Scenario: Enroque o jugada del rey
- **WHEN** en el 960 el rey está en f1, puede enrocar en corto y también ir a g1 sin enrocar, y el jugador toca el rey y después g1
- **THEN** la mesa le pregunta si enroca o mueve el rey, y juega lo que elige

### Requirement: Continental en la suite
El menú MUST incluir el Continental en la familia «Combinaciones». Antes de empezar, sus opciones MUST permitir elegir:
- el número de jugadores (de 2 a 6, 4 por defecto);
- las reglas, Continental o Carioca;
- el nivel de la IA;
- el modo asistido.

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Continental
- **WHEN** el jugador elige el Continental con las opciones por defecto y empieza
- **THEN** se abre su mesa con sus 7 cartas, el contrato «dos tríos» a la vista, el pozo y el mazo

### Requirement: Mesa del Continental
La mesa del Continental MUST mostrar:
- la mano del jugador;
- el número de cartas de cada rival;
- el contrato y el número de la mano;
- las combinaciones bajadas de cada jugador;
- el pozo, el mazo y las compras de contra que le quedan a cada uno;
- el marcador.

**Las acciones de su turno:** el jugador MUST poder robar del mazo o del pozo, bajarse eligiendo las cartas de cada combinación del contrato, colocar cartas en las combinaciones de la mesa, cambiar comodines y descartar.

**Comprar de contra:** cuando puede, MUST ver la carta y elegir entre comprarla, con la carta de castigo, o dejarla.

**Al acabar cada mano:** la mesa MUST enseñar lo que se apunta cada uno hasta que el jugador siga.

**La pantalla de fin:** MUST mostrar la tabla con los puntos de cada mano y el ganador.

#### Scenario: Bajarse en la mesa
- **WHEN** el jugador tiene el contrato, elige las cartas de cada combinación y pulsa «Bajarse»
- **THEN** las combinaciones pasan a la mesa a su nombre

#### Scenario: Comprar de contra en la mesa
- **WHEN** el jugador al que le toca deja el descarte y el jugador puede comprarlo
- **THEN** la mesa le ofrece comprarlo o dejarlo, y al comprarlo recibe las dos cartas

### Requirement: Tamalou en la suite
El menú MUST incluir el Tamalou en la familia «Descarte». Antes de empezar, sus opciones MUST permitir elegir:
- el número de jugadores (de 2 a 6, 4 por defecto);
- igualar descartes (activado por defecto);
- recordar las cartas vistas (desactivado por defecto);
- el nivel de la IA;
- el modo asistido.

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Tamalou
- **WHEN** el jugador elige el Tamalou con las opciones por defecto y empieza
- **THEN** se abre su mesa con su fila de 4 cartas boca abajo, las filas de los 3 rivales, el pozo y el mazo, y el jugador ve un momento sus 2 cartas del centro

### Requirement: Mesa del Tamalou
La mesa del Tamalou MUST mostrar:
- la fila de cada jugador, con sus cartas boca abajo, las boca arriba y los puestos vacíos;
- el pozo, el mazo y la carta robada;
- quién cantó «¡Tamalou!»;
- la ronda y el marcador.

**Las acciones de su turno:** el jugador MUST poder:
- robar del mazo;
- tomar del pozo;
- cantar «¡Tamalou!»;
- cambiar la carta robada o la del pozo tocando un puesto de su fila;
- descartar la carta robada;
- usar o no su poder tocando las cartas que mira, espía o cambia.

**Lo que se mira o se espía:** la carta MUST enseñarse un momento y volver a quedar boca abajo. Con la opción de recordar las cartas vistas, las cartas que el jugador conoce MUST seguir a la vista solo para él.

**Igualar:** tras cada descarte, cuando le toca, el jugador MUST poder tocar una carta de su fila para igualar o pasar.

**Lo que hacen los rivales:** la mesa MUST señalar el puesto que cada rival mira, espía o cambia, y la carta que va al pozo.

**Al acabar cada ronda:** la mesa MUST destapar todas las filas y enseñar lo que se apunta cada uno hasta que el jugador siga.

**La pantalla de fin:** MUST mostrar la tabla con los puntos de cada ronda y el ganador.

#### Scenario: Mirar con un 8
- **WHEN** el jugador roba un 8, lo descarta y toca una carta boca abajo de su fila
- **THEN** la ve un momento y vuelve a quedar boca abajo

#### Scenario: Igualar en la mesa
- **WHEN** un rival descarta un 4 y el jugador toca su carta del segundo puesto, que es un 4
- **THEN** esa carta va al pozo y el puesto queda vacío

### Requirement: Eleusis en la suite
El menú MUST incluir el Eleusis en la familia «Descarte». Antes de empezar, sus opciones MUST permitir elegir:
- el número de jugadores (de 2 a 6, 3 por defecto);
- las reglas del catálogo, sencillas o todas (sencillas por defecto);
- el nivel de la IA;
- el modo asistido.

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Eleusis
- **WHEN** el jugador elige el Eleusis con las opciones por defecto y empieza
- **THEN** se abre su mesa con sus 12 cartas, la fila con su primera carta y el mazo

### Requirement: Mesa del Eleusis
La mesa del Eleusis MUST mostrar:
- la fila de cartas correctas, con las rechazadas debajo de cada una, desplazable cuando no cabe;
- la mano del jugador;
- cuántas cartas tiene cada rival y cuántas quedan en el mazo;
- las reglas ya descartadas;
- la ronda y el marcador.

**Las acciones de su turno:** el jugador MUST poder:
- jugar una carta tocándola;
- decir «No tengo jugada»;
- adivinar la regla eligiéndola en la lista del catálogo, donde las descartadas aparecen tachadas.

**Lo que hacen los rivales:** la mesa MUST avisar de la carta que juega cada rival y de si fue correcta, de la mano que enseña al decir «No tengo jugada» y de la regla que intenta adivinar.

**Al acabar cada ronda:** la mesa MUST desvelar la regla y enseñar lo que se apunta cada uno hasta que el jugador siga.

**La pantalla de fin:** MUST mostrar la tabla con los puntos de cada ronda, su regla y el ganador.

#### Scenario: Jugar una carta rechazada
- **WHEN** el jugador toca una carta que no cumple la regla
- **THEN** la carta aparece debajo de la última carta de la fila y el jugador recibe 2 cartas

#### Scenario: Adivinar en la mesa
- **WHEN** el jugador pulsa «Adivinar la regla» y elige la regla de la ronda
- **THEN** la ronda termina y la mesa desvela la regla

### Requirement: Giley en la suite
El menú MUST incluir el Giley en la familia «Envite y apuestas». Antes de empezar, sus opciones MUST permitir elegir:
- el número de jugadores (de 2 a 5, 4 por defecto);
- el nivel de la IA;
- el modo asistido.

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Giley
- **WHEN** el jugador elige el Giley con las opciones por defecto y empieza
- **THEN** se abre su mesa con sus 2 cartas, las fichas de cada jugador y la postura en el bote

### Requirement: Mesa del Giley
La mesa del Giley MUST mostrar:
- las cartas del jugador y sus puntos;
- de cada rival, sus fichas, lo que ha puesto en la ronda, cuántas cartas tiene y cuántas cambió, y si ha dejado la mano o va con todo;
- quién da, la postura, el número de mano, la ronda de envites y los botes.

**Las acciones de su turno:** el jugador MUST poder:
- pasar, envidar o reenvidar eligiendo la cantidad, aceptar y no querer, con los botones de la mesa del Póker de cinco cartas;
- en el descarte, tocar las cartas que cambia y confirmar, o quedarse con todas.

**Lo que hacen los rivales:** la mesa MUST resaltar lo que hace cada rival: sus envites, si acepta o no quiere y cuántas cartas cambia.

**Al acabar cada mano:** la mesa MUST enseñar las cartas de los que siguen con sus puntos y quién se lleva cada bote hasta que el jugador siga.

**La pantalla de fin:** MUST mostrar el orden en que quedó cada jugador.

#### Scenario: Descartarse en la mesa
- **WHEN** en el descarte el jugador toca dos cartas y confirma
- **THEN** la mesa muestra dos cartas nuevas en su lugar y sus nuevos puntos

#### Scenario: Envidar en la mesa
- **WHEN** en su turno el jugador envida la postura
- **THEN** la mesa muestra su envite y el bote crece en esa cantidad

### Requirement: Tomate en la suite
El menú MUST incluir el Tomate en la familia «Bazas con contrato o subasta». Antes de empezar, sus opciones MUST permitir elegir:
- el número de jugadores (de 3 a 6, 5 por defecto);
- el número de manos (6, 12 o 20, 12 por defecto);
- la baceta para la mesa o para sí (para la mesa por defecto);
- el nivel de la IA;
- el modo asistido.

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Tomate
- **WHEN** el jugador elige el Tomate con las opciones por defecto y empieza
- **THEN** se abre su mesa con sus 3 cartas, la muestra, el plato y las fichas de cada jugador

### Requirement: Mesa del Tomate
La mesa del Tomate MUST mostrar:
- la mano del jugador y la muestra con el triunfo;
- de cada rival, sus fichas, sus cartas, si juega, pasa o tomó la baceta, y sus bazas;
- quién da, el plato, la mano en curso y el total de manos;
- la baza en curso.

**Las acciones del jugador:** MUST poder, cuando le toca:
- tomar la muestra o mirar sus cartas, si da;
- descartarse de una carta tocándola, si tomó la muestra;
- jugar o pasar;
- tomar la baceta o no;
- jugar una carta tocándola, entre las que puede jugar.

**Al acabar cada mano:** la mesa MUST enseñar las bazas de cada uno, lo que cobró y lo que pagó de tomate hasta que el jugador siga.

**La pantalla de fin:** MUST mostrar las fichas de cada jugador y el ganador.

#### Scenario: Pasar en la mesa
- **WHEN** el jugador pulsa «Paso»
- **THEN** la mesa lo marca como que pasa y ya no le pide cartas en esa mano

#### Scenario: Tomar la baceta en la mesa
- **WHEN** juega un rival solo y el jugador pulsa «Tomo la baceta»
- **THEN** su mano pasa a ser las 3 cartas de la baceta y juega las bazas contra ese rival

### Requirement: Póker chino en la suite
El menú MUST incluir el Póker chino en la familia «Envite y apuestas». Antes de empezar, sus opciones MUST permitir elegir:
- el número de jugadores (de 2 a 4, 4 por defecto);
- el número de manos (4, 8 o 12, 8 por defecto);
- los naturales (activados por defecto);
- el nivel de la IA;
- el modo asistido.

Como el resto de juegos con IA, MUST poder jugarse en red. Los jugadores de la IA colocan sus filas mientras el jugador coloca las suyas, sin turnos.

#### Scenario: Empezar una partida de Póker chino
- **WHEN** el jugador elige el Póker chino con las opciones por defecto y empieza
- **THEN** se abre su mesa con sus 13 cartas y las tres filas vacías

### Requirement: Mesa del Póker chino
La mesa del Póker chino MUST mostrar:
- la mano del jugador ordenada;
- sus tres filas con sus huecos y la jugada que forma cada una;
- un aviso si sus filas hacen falta, y si tiene un natural;
- de cada rival, si ya ha confirmado;
- la mano en curso y los puntos de cada uno.

**Las acciones del jugador:** MUST poder:
- poner una carta tocándola y tocando después una fila;
- devolverla a la mano tocándola en su fila;
- confirmar cuando las 13 están colocadas.

**La comparación:** al comparar las manos, la mesa MUST enseñar las filas de todos, quién hizo falta o tiene natural, y los puntos que gana o pierde el jugador con cada rival, hasta que el jugador siga.

**La pantalla de fin:** MUST mostrar los puntos de cada jugador y el ganador.

#### Scenario: Colocar una carta
- **WHEN** el jugador toca una carta de su mano y después la fila de arriba
- **THEN** la carta pasa a la fila de arriba

#### Scenario: Aviso de falta
- **WHEN** el jugador coloca una pareja arriba y carta alta en medio
- **THEN** la mesa avisa de que sus filas hacen falta

### Requirement: Omaha en la suite
El menú MUST incluir el Omaha en la familia «Envite y apuestas». Antes de empezar, sus opciones MUST permitir elegir:
- el número de jugadores (de 2 a 6, 4 por defecto);
- las apuestas con límite del bote o sin límite (con límite del bote por defecto);
- el nivel de la IA;
- el modo asistido.

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Omaha
- **WHEN** el jugador elige el Omaha con las opciones por defecto y empieza
- **THEN** se abre la mesa con sus 4 cartas, las ciegas y las fichas de cada jugador

### Requirement: Mesa del Omaha
La mesa del Omaha MUST ser la del Texas Hold'em con estos cambios:
- las 4 cartas propias del jugador y las cartas tapadas de cada rival;
- la cantidad para subir y sus atajos («Mín.», «½ bote», «Bote» y todas las fichas) limitados por el límite del bote cuando se juega con él;
- en el resumen de cada mano y en la pantalla de fin, la jugada de cada mano enseñada con las dos cartas propias y las tres comunes que usa resaltadas.

#### Scenario: El atajo del bote
- **WHEN** con el límite del bote el jugador pulsa «Bote»
- **THEN** la cantidad para subir es la máxima que permite el límite

#### Scenario: Las cartas de la jugada
- **WHEN** en el showdown un rival gana con dos propias y tres comunes
- **THEN** el resumen enseña sus cuatro cartas y resalta las dos que usa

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

### Requirement: Tute cabrón en el cliente
Las opciones del Tute gana-pierde MUST permitir elegir las reglas, gana-pierde (por defecto) o cabrón, en local y al crear una sala en red. Con el cabrón MUST permitir elegir 3 o 4 jugadores.

**Mesa:** con 4 jugadores MUST enseñar a los tres rivales.

**Resumen de la mano:** MUST tener una fila por jugador con sus bazas y, para cada penalizado, el motivo: sin bazas, más de 100 o en medio.

**Menú:** la descripción del Tute gana-pierde MUST mencionar el Tute cabrón, para que la búsqueda lo encuentre.

**Guía:** MUST explicar la variante del cabrón con un ejemplo de quién pierde comprobado con el motor.

#### Scenario: Partida del cabrón de 4
- **WHEN** el jugador elige las reglas del cabrón con 4 jugadores y empieza
- **THEN** ve a tres rivales y tiene 10 cartas

#### Scenario: El motivo en el resumen
- **WHEN** termina una mano del cabrón en la que un jugador no ha hecho ninguna baza
- **THEN** el resumen marca su penalización como «sin bazas»

#### Scenario: Buscar el Tute cabrón
- **WHEN** el jugador busca «cabrón» en el menú
- **THEN** aparece el Tute gana-pierde

### Requirement: Guiñote arrastrado en el cliente
Las opciones del Guiñote MUST permitir elegir la modalidad, clásico (por defecto) o arrastrado, en local y al crear una sala en red. Con el arrastrado MUST permitir elegir 3, 4 o 5 jugadores y el contrafallo, y la meta de la partida; las opciones de 2 o 4 en parejas, el cambio del 7 y montar sobre el compañero solo se aplican al clásico.

**Mesa:** MUST enseñar a todos los rivales con sus cartas, bazas y tantos, el triunfo con el pinte o la carta del que reparte, el botón de cambiar el pinte cuando se puede, y los botones de cantar y de cantar el tute.

**Resumen y fin:** al terminar cada mano, un resumen con los tantos de bazas, cantes, últimas y acumulados de cada uno; la pantalla de fin, con la clasificación.

**Menú y guía:** la descripción del Guiñote MUST mencionar el arrastrado, y la guía MUST explicarlo con un ejemplo comprobado con el motor. Textos en español, inglés y portugués.

#### Scenario: Partida del arrastrado de 5
- **WHEN** el jugador elige el arrastrado con 5 jugadores y empieza
- **THEN** ve a cuatro rivales, tiene 8 cartas y ve el palo de triunfo

#### Scenario: Cambiar el pinte
- **WHEN** en el arrastrado de 3, durante la primera baza, el jugador tiene el 7 de triunfo
- **THEN** ve el botón de cambiar el pinte y, al tocarlo, el 7 queda boca arriba y el pinte pasa a su mano

#### Scenario: A 360 px
- **WHEN** se juega el arrastrado de 5 en una pantalla de 360 × 640
- **THEN** la mesa entra sin scroll horizontal

### Requirement: Mus sin parejas en el cliente
Las opciones del Mus MUST permitir elegir 4 jugadores en parejas (por defecto), o 2 o 3 cada uno por su cuenta, en local y al crear una sala en red.

**Mesa:** con 2 o 3, MUST enseñar a cada rival con sus cartas, lo que ha hablado y si se ha retirado del lance, y las piedras y los juegos de cada jugador, sin hablar de parejas.

**Conteo y fin:** el conteo de cada mano MUST tener una columna por jugador, y la pantalla de fin la clasificación por juegos.

**Guía:** MUST explicar el Mus de 2 y de 3, con un ejemplo de envite con 3 comprobado con el motor. Textos en español, inglés y portugués.

#### Scenario: Partida de 3
- **WHEN** el jugador elige el Mus con 3 jugadores y empieza
- **THEN** ve a dos rivales, tiene 4 cartas y el marcador da las piedras de cada uno

#### Scenario: Retirarse de un envite
- **WHEN** en un Mus de 3 un rival no quiere un envite que el otro ha querido
- **THEN** la mesa lo muestra retirado y no le vuelve a tocar hablar en ese lance

#### Scenario: A 360 px
- **WHEN** se juega el Mus de 3 en una pantalla de 360 × 640
- **THEN** la mesa entra sin scroll horizontal

### Requirement: Brisca al revés y a ciegas en el cliente
Las opciones de la Brisca MUST incluir «Al revés» y «A ciegas», desactivadas por defecto, en local y al crear una sala en red. Con «A ciegas» MUST ocultarse el cambio de la muestra, el arrastre final y las señas.

**Mesa:** a ciegas, la mano propia MUST verse boca abajo, y tocar una carta MUST jugarla. Al revés, la mesa MUST avisar de que gana quien menos tantos se lleva.

**Resumen y fin:** el resumen de cada mano y la pantalla de fin MUST dar el ganador según la opción.

**Guía:** MUST explicar las dos variantes, con un ejemplo de baza al revés comprobado con el motor y con la IA. Textos en español, inglés y portugués.

#### Scenario: Jugar a ciegas
- **WHEN** el jugador empieza una Brisca a ciegas y toca una de sus cartas boca abajo
- **THEN** la carta aparece en la mesa descubierta y le queda una carta menos boca abajo

#### Scenario: Ganar al revés
- **WHEN** termina una Brisca al revés a una mano en la que el jugador se ha llevado menos tantos
- **THEN** la pantalla de fin dice que ha ganado, con sus tantos y los del rival

#### Scenario: A 360 px
- **WHEN** se juega la Brisca a ciegas en una pantalla de 360 × 640
- **THEN** la mesa entra sin scroll horizontal

### Requirement: Matador en la suite
El menú MUST incluir el Matador en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA, el modo asistido, las fichas (doble 6 o doble 9), los jugadores (de 2 a 4, o hasta 6 con doble 9) y los puntos de la partida (50, 100 o 200). Al cambiar de fichas, los puntos MUST pasar a los suyos por defecto. El buscador MUST encontrarlo también por «todo sietes». Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Matador
- **WHEN** el jugador elige el Matador y empieza con las opciones por defecto
- **THEN** se abre su mesa con sus 7 fichas, un rival con 7 y 14 fichas en el pozo

#### Scenario: Matador con doble 9
- **WHEN** el jugador elige doble 9 en las opciones del Matador
- **THEN** puede elegir hasta 6 jugadores y los puntos pasan a 200

### Requirement: Mesa del Matador
La mesa del Matador MUST mostrar la línea como la del Dominó, con las matadoras atravesadas y los dobles en línea, las fichas del jugador con las que puede poner marcadas, cuántas fichas tiene cada rival y el pozo, a quién le toca, lo último que hizo cada rival y el marcador. Al terminar cada mano, MUST salir un resumen como el del Dominó.

#### Scenario: Resumen de la mano del Matador
- **WHEN** termina una mano de Matador
- **THEN** sale el resumen con el ganador, el motivo, los puntos y las fichas que le quedaban a cada uno

### Requirement: Jugadas en la mesa del Matador
Tocar una ficha jugable MUST ponerla. Si hay varias formas de ponerla, la mesa MUST ofrecer cada una: junto a qué extremo y, con una matadora, qué número queda abierto. Un botón MUST robar mientras se pueda, y otro pasar cuando es la única jugada.

#### Scenario: Poner una matadora
- **WHEN** le toca al jugador y toca el 5-2 con los extremos en 3 y 6
- **THEN** la mesa le ofrece ponerlo junto al 3 o junto al 6 dejando abierto el 5 o el 2, y al elegir una, la ficha queda atravesada con ese número como extremo

#### Scenario: Robar pudiendo poner
- **WHEN** le toca al jugador, tiene ficha que poner y quedan más de dos fichas en el pozo
- **THEN** ve marcadas sus fichas y también el botón de robar

### Requirement: Tren mexicano en la suite
El menú MUST incluir el Tren mexicano en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA y el modo asistido;
- los jugadores, de 2 a 8;
- la partida: completa, de 13 manos, o corta, de 7.

El buscador MUST encontrarlo también por «Mexican Train». Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Tren mexicano
- **WHEN** el jugador elige el Tren mexicano y empieza con las opciones por defecto
- **THEN** se abre su mesa con el 12-12 en la estación, sus 15 fichas y tres rivales con 15 cada uno

### Requirement: Mesa del Tren mexicano
La mesa MUST mostrar:
- la estación;
- un tren por jugador y el mexicano, cada uno con sus últimas fichas, cuántas tiene, su extremo y si está abierto;
- el doble por cubrir, si lo hay;
- las fichas del jugador, con las que puede poner marcadas;
- cuántas fichas tiene cada rival, el pozo, a quién le toca, lo último que hizo cada rival y el marcador.

Debe caber en 360 × 640, también con 8 jugadores. Al terminar cada mano MUST salir un resumen con los puntos de cada uno y el marcador.

#### Scenario: Resumen de la mano del Tren mexicano
- **WHEN** termina una mano de Tren mexicano
- **THEN** sale el resumen con quién la terminó, las fichas que le quedaban a cada uno, sus puntos y el marcador

#### Scenario: Ocho jugadores en el móvil
- **WHEN** se juega a 8 en una pantalla de 360 × 640
- **THEN** se ven los nueve trenes y la mano sin desplazarse a lo ancho

### Requirement: Jugadas en la mesa del Tren mexicano
Tocar una ficha jugable MUST ponerla. Si puede ponerse en varios trenes, la mesa MUST ofrecer cada uno: «Tu tren», «Tren mexicano» o el tren de cada rival abierto. Un botón MUST robar cuando no se puede poner, y otro pasar cuando es la única jugada.

#### Scenario: Elegir el tren
- **WHEN** le toca al jugador y toca una ficha que casa en su tren y en el mexicano
- **THEN** la mesa le ofrece los dos trenes, y al elegir uno la ficha aparece al final de ese tren

#### Scenario: Cubrir un doble
- **WHEN** hay un doble por cubrir y le toca al jugador
- **THEN** solo están marcadas las fichas que lo cubren, y el aviso dice qué doble hay que cubrir

### Requirement: Opciones del Gana-pierde
La elección «Puntuación» de las opciones del Dominó MUST incluir «Gana-pierde». Con él elegido:
- las fichas MUST quedar en doble 6, sin ofrecer el doble 9;
- los jugadores MUST ofrecerse solo de 3 o 4, cada uno por su cuenta; si estaban 2 o 4 en parejas, MUST quedar 4 cada uno por su cuenta;
- la capicúa no se muestra;
- los puntos de la partida MUST ser 50, 100 o 200, con 100 al elegirlo;
- el modo de robo MUST mostrarse con 3 jugadores, que tienen pozo.

#### Scenario: Elegir Gana-pierde
- **WHEN** en las opciones del Dominó, con 4 en parejas, el jugador elige la puntuación Gana-pierde
- **THEN** quedan 4 jugadores cada uno por su cuenta, no se ofrecen 2 jugadores, ni parejas, ni doble 9, ni capicúa, y los puntos pasan a 100

### Requirement: Mesa, guía y búsqueda del Gana-pierde
En la mesa, el resumen de cada mano MUST decir quién gana con el peor juego, o que nadie suma si hubo empate, con las fichas que le quedaban a cada uno. El modo asistido MUST dar su consejo para el Gana-pierde. El buscador MUST encontrar el Dominó también por «Gana-pierde» y «Dominó a perder». La guía del Dominó MUST explicar el Gana-pierde con un ejemplo comprobado con el motor.

#### Scenario: Resumen del Gana-pierde
- **WHEN** termina una mano de Gana-pierde con un dominó
- **THEN** el resumen dice que gana quien se queda con más puntos, no quien dominó, y muestra lo que suma

### Requirement: Garrafina en la suite
El menú MUST incluir la Garrafina en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA y el modo asistido;
- los jugadores, 3 o 4;
- el trueque, solo con 3 jugadores;
- los puntos de la partida: 50, 100 o 200.

El buscador MUST encontrarla también por «Dominó en cruz». Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Garrafina
- **WHEN** el jugador elige la Garrafina y empieza con las opciones por defecto
- **THEN** se abre su mesa con 4 jugadores, sus 7 fichas y tres rivales con 7 cada uno

#### Scenario: El trueque solo a 3
- **WHEN** el jugador elige 4 jugadores en las opciones de la Garrafina
- **THEN** la opción del trueque no aparece

### Requirement: Mesa de la Garrafina
La mesa MUST mostrar:
- el doble central;
- un brazo por jugador, cada uno con sus últimas fichas, su extremo y si está libre;
- las fichas del jugador, con las que puede poner marcadas;
- cuántas fichas tiene cada rival, el montón, a quién le toca, lo último que hizo cada rival y el marcador.

Debe caber en 360 × 640. Al terminar cada mano MUST salir un resumen con quién la ganó y cómo, las fichas que le quedaban a cada uno, los puntos y el marcador.

#### Scenario: Resumen de la mano de la Garrafina
- **WHEN** termina una mano de Garrafina
- **THEN** sale el resumen con quién la ganó, si fue por dominó o con la cruz cerrada, las fichas que le quedaban a cada uno, los puntos y el marcador

### Requirement: Jugadas en la mesa de la Garrafina
Tocar una ficha jugable MUST ponerla. Si puede ponerse en su brazo y en el del vecino, la mesa MUST ofrecer los dos: «Tu brazo» y el brazo del vecino. Un botón MUST pasar cuando se puede. Cuando se puede cambiar, la mesa MUST ofrecer «Cambiar por el montón» y, tras la salida, «Quedarme».

#### Scenario: Elegir el brazo
- **WHEN** le toca al jugador y toca una ficha que casa en su brazo y en el brazo libre del vecino
- **THEN** la mesa le ofrece los dos brazos, y al elegir uno la ficha aparece al final de ese brazo

#### Scenario: Pasar con el brazo del vecino
- **WHEN** el jugador no puede poner en su brazo y solo puede poner en el brazo libre del vecino
- **THEN** la mesa marca esa ficha y ofrece también el botón de pasar

### Requirement: Póquer de dados en la suite
El menú MUST incluir el Póquer de dados en la familia «Dados». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA y el modo asistido;
- los jugadores, de 2 a 6;
- las rondas de la partida: 2, 3 o 5;
- los ases comodín.

El buscador MUST encontrarlo también por «Dados de póquer» y «Poker dice». Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Póquer de dados
- **WHEN** el jugador elige el Póquer de dados y empieza con las opciones por defecto
- **THEN** se abre su mesa con 3 jugadores, a 3 rondas, y le toca tirar

### Requirement: Mesa del Póquer de dados
La mesa MUST mostrar:
- los cinco dados con sus figuras (9, 10, J, Q, K y A), con los guardados marcados;
- las tiradas que quedan y quién abrió la ronda;
- la jugada de cada uno en la ronda, con la mejor marcada;
- las rondas ganadas de cada uno, a quién le toca y lo que hace cada rival.

Debe caber en 360 × 640.

#### Scenario: La mesa en el móvil
- **WHEN** se juega a 6 en una pantalla de 360 × 640
- **THEN** los dados, los botones y la jugada de los seis caben sin desplazar la página a lo ancho

### Requirement: Resumen de la ronda y desempates en la mesa
Al terminar cada ronda MUST salir un resumen con la jugada de cada uno y quién la ganó, sin dejar jugar la siguiente hasta cerrarlo. Durante un desempate, la mesa MUST decir quiénes lo juegan.

#### Scenario: Resumen de la ronda
- **WHEN** termina una ronda de Póquer de dados
- **THEN** sale el resumen con la jugada de cada uno, quién ganó la ronda y las rondas ganadas

### Requirement: Jugadas en la mesa del Póquer de dados
Tocar un dado tras una tirada MUST guardarlo o soltarlo. Un botón MUST tirar los dados no guardados, y otro MUST plantarse; tras la primera tirada de quien no abre, la mesa MUST decir cuántas tiradas le quedan. La jugada que forman los dados MUST verse tras cada tirada.

#### Scenario: Guardar y tirar
- **WHEN** el jugador toca dos dados y pulsa «Tirar»
- **THEN** esos dos conservan su figura y los otros tres cambian de tirada

#### Scenario: Plantarse
- **WHEN** el jugador pulsa «Plantarse»
- **THEN** su jugada queda en la lista de la ronda y le toca al siguiente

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

### Requirement: Farkle en la suite
El menú MUST incluir el Farkle en la familia «Dados». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA y el modo asistido;
- los jugadores, de 2 a 6;
- la meta: 5.000 o 10.000;
- quedarse con los puntos del farkle del anterior.

El buscador MUST encontrarlo también por «Diez mil» y «Zilch». Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Farkle
- **WHEN** el jugador elige el Farkle y empieza con las opciones por defecto
- **THEN** se abre su mesa con 3 jugadores, a 10.000, y le toca tirar

### Requirement: Mesa del Farkle
La mesa MUST mostrar:
- los seis dados de la tirada, con los elegidos para apartar marcados, y los apartados en el turno;
- los puntos del turno y lo que vale lo elegido;
- el marcador de cada uno, quién aún no ha entrado y sus farkles seguidos;
- a quién le toca y lo que hace cada rival, con los avisos de farkle, de la penalización y de los puntos que se pueden quedar.

Debe caber en 360 × 640.

#### Scenario: La mesa en el móvil
- **WHEN** se juega a 6 en una pantalla de 360 × 640
- **THEN** los dados, los botones y el marcador de los seis caben sin desplazar la página a lo ancho

### Requirement: Jugadas en la mesa del Farkle
Tocar un dado tras una tirada MUST elegirlo o soltarlo para apartar. Un botón MUST apartar lo elegido y tirar los demás, diciendo cuántos dados tirará, y otro MUST apartarlo y plantarse con los puntos que se apuntarían; cada uno MUST estar activo solo si lo elegido es legal.

#### Scenario: Apartar y tirar
- **WHEN** el jugador elige un 1 y pulsa «Tirar 5 dados»
- **THEN** el 1 pasa a los apartados, el turno suma 100 y se tiran los otros cinco

#### Scenario: Elección que no puntúa
- **WHEN** el jugador elige un dado que no puntúa
- **THEN** los botones de tirar y plantarse están desactivados

### Requirement: Cerdo en la suite
El menú MUST incluir el Cerdo en la familia «Dados». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA y el modo asistido;
- los jugadores, de 2 a 6;
- la meta: 50 o 100;
- jugar con dos dados.

El buscador MUST encontrarlo también por «Pig» y «Chancho». Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Cerdo
- **WHEN** el jugador elige el Cerdo y empieza con las opciones por defecto
- **THEN** se abre su mesa con 2 jugadores, un dado, a 100, y le toca tirar

### Requirement: Mesa del Cerdo
La mesa MUST mostrar:
- el dado o los dados de la última tirada;
- los puntos del turno y lo que tendría el jugador si se planta;
- el marcador de cada uno, quién ha llegado a la meta y a quién le toca;
- lo que hace cada rival, con los avisos del 1, de los dos unos y de la última ronda.

Un botón MUST tirar y otro plantarse, activo solo después de la primera tirada del turno. Debe caber en 360 × 640.

#### Scenario: Tirar y plantarse
- **WHEN** el jugador pulsa «Tirar», saca un 5 y pulsa «Plantarse»
- **THEN** su marcador sube 5 y le toca al siguiente

#### Scenario: La mesa en el móvil
- **WHEN** se juega a 6 con dos dados en una pantalla de 360 × 640
- **THEN** los dados, los botones y el marcador de los seis caben sin desplazar la página a lo ancho

### Requirement: Plakoto en la suite
El menú MUST incluir el Plakoto en la familia «Tablero», y el buscador MUST encontrarlo también por «Tavli» y «Πλακωτό». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- los puntos del match (1, 3, 5 o 7).

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Plakoto
- **WHEN** el jugador elige el Plakoto con las opciones por defecto y empieza
- **THEN** se abre su mesa con las 15 fichas de cada uno en su punto 24, el marcador del match a 5 y los dados de la salida

#### Scenario: Buscar por Tavli
- **WHEN** el jugador escribe «Tavli» en el buscador del menú
- **THEN** aparece el Plakoto

### Requirement: Mesa del Plakoto
La mesa del Plakoto MUST mostrar el tablero desde el lado del jugador con las fichas sacadas, las fichas atrapadas (debajo de la que las atrapa y distinguibles de las libres), la madre de cada uno mientras sigue sola en su punto 24, los dados con los ya usados marcados y el marcador del match.

#### Scenario: Atrapar en la mesa
- **WHEN** el jugador mueve una ficha a un punto con una sola ficha del rival
- **THEN** la ficha del rival se ve atrapada debajo de la suya

### Requirement: Turno en la mesa del Plakoto
Cuando le toca, el jugador MUST tirar con un botón y mover tocando una ficha libre marcada y uno de sus destinos (un punto o la salida), un dado por movimiento, con «Deshacer» hasta completar el turno, que se envía al completar una forma legal. Si no puede mover, un aviso MUST decirlo. Los movimientos del rival MUST verse resaltados, con un aviso cuando atrapa o suelta una ficha.

#### Scenario: Ficha atrapada sin jugadas
- **WHEN** el jugador tiene una ficha atrapada y le toca mover
- **THEN** esa ficha no se marca como ficha que puede moverse

### Requirement: Fin de partida en la mesa del Plakoto
Al acabar cada partida del match, la mesa MUST enseñar quién la ganó, cuántos puntos vale (simple, doble o la madre) y el marcador, hasta que el jugador pulse «Siguiente partida». La pantalla de fin MUST mostrar los puntos del match de cada uno y quién gana.

#### Scenario: Partida ganada por la madre
- **WHEN** el rival atrapa la madre del jugador
- **THEN** la mesa enseña que el rival gana la partida por la madre y suma 2 puntos

### Requirement: Fevga en la suite
El menú MUST incluir el Fevga en la familia «Tablero», y el buscador MUST encontrarlo también por «Tavli» y «Φεύγα». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- los puntos del match (1, 3, 5 o 7).

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Fevga
- **WHEN** el jugador elige el Fevga con las opciones por defecto y empieza
- **THEN** se abre su mesa con sus 15 fichas en su punto 24, las del rival en su punto 12, el marcador del match a 5 y los dados de la salida

#### Scenario: Buscar el Fevga
- **WHEN** el jugador escribe «Fevga» en el buscador del menú
- **THEN** aparece el Fevga

### Requirement: Mesa del Fevga
La mesa del Fevga MUST mostrar el tablero desde el lado del jugador con las fichas sacadas, los dados con los ya usados marcados y el marcador del match.

#### Scenario: Las fichas del rival en la mesa
- **WHEN** empieza una partida
- **THEN** la mesa muestra las 15 fichas del rival en el punto 12 del jugador

### Requirement: Turno en la mesa del Fevga
Cuando le toca, el jugador MUST tirar con un botón y mover tocando una ficha marcada y uno de sus destinos (un punto o la salida), un dado por movimiento, con «Deshacer» hasta completar el turno, que se envía al completar una forma legal. Solo MUST marcarse las fichas y los destinos que permiten la regla de la primera ficha y la de las barreras. Si no puede mover, un aviso MUST decirlo. Los movimientos del rival MUST verse resaltados.

#### Scenario: La primera ficha en la mesa
- **WHEN** al jugador le toca mover y solo tiene una ficha fuera de su punto 24, sin llegar a su punto 12
- **THEN** solo esa ficha se marca como ficha que puede moverse

### Requirement: Fin de partida en la mesa del Fevga
Al acabar cada partida del match, la mesa MUST enseñar quién la ganó, cuántos puntos vale (simple o doble) y el marcador, hasta que el jugador pulse «Siguiente partida». La pantalla de fin MUST mostrar los puntos del match de cada uno y quién gana.

#### Scenario: Partida doble
- **WHEN** el jugador saca su última ficha y el rival no ha sacado ninguna
- **THEN** la mesa enseña que el jugador gana la partida doble y suma 2 puntos
