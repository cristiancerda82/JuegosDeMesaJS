# Design

## Context

El Farkle ya tiene casi todo lo que este juego necesita:
- en el motor, las tiradas con el azar de la partida y un turno de «tirar o plantarse»;
- en el cliente, `Dado.svelte`, la miniatura de dados y una mesa con un marcador y los botones de tirar y plantarse.

Lo nuevo del Cerdo es la última ronda para los demás cuando alguien llega a la meta, y que no hay nada que elegir salvo seguir o parar.

## Goals / Non-Goals

**Goals:**
- Un juego aparte, `cerdo`, en la familia «Dados», con las reglas que eligió el usuario.
- IA de tres niveles y juego en red, como el resto.

**Non-Goals:**
- La tirada inicial para ver quién empieza: empieza el primer asiento, y la última ronda compensa la ventaja.
- Otras variantes de dos dados, como los dobles que obligan a tirar otra vez.
- La estrategia óptima calculada: a 2 pide resolver un millón de estados, demasiado para el límite de 500 ms.

## Decisions

### 1. Acciones
Las acciones son `tirar` y `plantarse`. Al empezar el turno solo es legal `tirar`. Tras una tirada que suma, las dos son legales. Un 1 termina el turno dentro de la misma transición, como el farkle: no hay una jugada de «pasar», que no decide nada.

### 2. Estado
`EstadoCerdo` lleva:
- `config` (`jugadores`, `meta`: 50 | 100, `dados`: 1 | 2) y `azar`;
- `turno` y `puntosTurno`;
- `tirado`: si el turno ya ha tirado, para saber si plantarse es legal;
- `dados`: la última tirada, vacía antes de tirar;
- `marcador` de cada asiento;
- `llegada`: los asientos en el orden en que llegaron a la meta;
- `ultimaAccion`: la acción, el asiento, los dados y si fue un 1 o dos unos, para la mesa.

### 3. La última ronda
`ultimaRonda` se deriva de `llegada.length > 0`. Tras cada turno, si se juega la última ronda y el turno que acaba es el del último asiento, la partida termina. Si el último asiento es quien llega, termina en ese mismo momento. El ganador es el de más puntos; con empate, el primero de `llegada` entre los empatados, o si ninguno de ellos llegó, el asiento más bajo. Quien llega en la última ronda entra también en `llegada`, detrás de quien la abrió.

### 4. Dos dados
Con `dados: 2`, la tirada suma los dos. Un solo 1 pierde los puntos del turno. Dos unos dejan además el marcador en 0. Quien tenía la meta no puede perderla así, porque solo se llega al plantarse y ya no vuelve a tirar.

### 5. IA básica
Se planta cuando `puntosTurno` llega a 20 (15 con dos dados, por el riesgo de los unos) o cuando `marcador + puntosTurno` llega a la meta. En la última ronda, sigue hasta tener más que el que va primero, porque con un empate gana quien llegó antes, y se planta en cuanto le pasa.

### 6. IA difícil sin simulación
La estrategia «mantener el ritmo y cerrar la carrera» (Neller y Presser), adaptada a la meta, a varios rivales y a la última ronda:
- se planta si `marcador + puntosTurno` llega a la meta;
- si algún rival tiene al menos el 80 % de la meta, sigue tirando hasta llegar;
- si no, se planta con `25 + (mejorRival - marcador) / 8` puntos del turno, y con el 75 % de eso con dos dados.

En la última ronda juega como la básica. No usa `Simulable`: la decisión es una regla, como en el Dudo.

Se midió contra la normal antes de elegir:
- la versión del libro, con el umbral de 21 y todo escalado a la meta, empataba a 100 (510 de 1.000) y perdía a 50 (454), porque plantarse con 10 a 50 es demasiado pronto;
- simular el resto de la partida para tirar o plantarse (300 partidas por decisión) tampoco ganaba (100 de 200): la diferencia entre las dos opciones es menor que el ruido;
- con el umbral de 25 sin escalar, el 1/8 por cada punto de diferencia y el cierre al 80 %, gana 537, 534 y 552 de 1.000 a 2 (a 100, a 50 y con dos dados) y 113 de 500 a 6.

La ventaja es pequeña, así que su prueba de fuerza juega 1.000 partidas a 2, cambiando quién empieza, en `cerdo-basica.test.ts`, y el Cerdo no entra en la de 200 de `fuerza.test.ts`.

### 7. Cliente
`MesaCerdo.svelte` toma del Farkle el marcador y los botones. Además tiene:
- el dado o los dos dados de la última tirada;
- «Tirar» y «Plantarse (+P)»;
- el marcador con quién ha llegado a la meta;
- los avisos del 1, de los dos unos y de la última ronda, que salen de `ultimaAccion` y `llegada`.

La miniatura del catálogo es `{ tipo: 'dados', valores: [6, 1] }`. En el buscador también se encuentra por «Pig» y «Chancho», y en portugués por «Porco».

## Risks / Trade-offs

- [Poca ventaja de la difícil] Contra una normal que se planta con 20, ni la estrategia óptima saca mucho → los umbrales se ajustaron midiendo (decisión 6) y la prueba de fuerza usa 1.000 partidas.
- [Partidas largas a 6] A 100 hay muchos turnos → la meta de 50 es una opción, y los tests de partidas completas usan 50.
- [Turno de la IA con muchas tiradas] Cada tirada es una jugada → la sesión pausa tras cada jugada de un rival, como en el Farkle, para que se vean los dados.
