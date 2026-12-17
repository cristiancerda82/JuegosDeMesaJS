# Design

## Context

La Generala y el Póquer de dados ya tienen lo que este juego necesita:
- en el motor, las tiradas con el azar de la partida;
- en la IA, una difícil que simula el resto del turno con `Simulable` y una reconstrucción trivial, porque no hay nada oculto;
- en el cliente, `Dado.svelte`, la miniatura de dados y una mesa en la que se tocan los dados.

Lo nuevo del Farkle es que se apartan dados que tienen que puntuar, que el turno se puede perder entero y que la partida es una carrera a una meta.

## Goals / Non-Goals

**Goals:**
- Un juego aparte, `farkle`, en la familia «Dados», con las reglas que eligió el usuario.
- IA de tres niveles y juego en red, como el resto.

**Non-Goals:**
- La puntuación ampliada moderna: cuatro, cinco o seis iguales que doblan, tres parejas y la escalera a 1.500.
- Una última vuelta para los demás cuando alguien llega a la meta: el libro da la partida al primero que llega.
- La tirada inicial para ver quién empieza: empieza el primer asiento.

## Decisions

### 1. Una acción para apartar y decidir
Las acciones son:
- `tirar`, la primera del turno;
- `seguir { apartar }`, que aparta esos dados y tira los demás (los seis si se apartaron todos);
- `plantarse { apartar }`, que los aparta y apunta los puntos del turno.

Así cada decisión es una sola jugada, y la IA y el asistente comparan opciones completas. `apartar` son índices de la tirada, de menor a mayor. Las legales son los subconjuntos no vacíos cuyos dados puntúan todos, como mucho 63 por cada forma de seguir. `plantarse` no es legal si el jugador no ha entrado y el turno no llega a 500.

### 2. `puntosFarkle(dados)` da los puntos de unos dados apartados, o `null`
`puntosFarkle(dados)`:
- si son seis dados distintos, es la escalera: 1.000;
- si no, por cada número cuenta un trío si hay tres o más (1.000 los unos, el número × 100 los demás) y el resto como sueltos (100 los unos, 50 los cincos);
- devuelve `null` si queda un dado que no puntúa.

Con un solo trío por número, cuatro unos son 1.100 y seis doses, que dejan tres doses sueltos, no son apartables enteros. Es la regla del libro tal como la eligió el usuario. `dadosQuePuntuan(tirada)` dice si una tirada es farkle.

### 3. Estado
`EstadoFarkle` lleva:
- `config` y `azar`;
- `turno`;
- `dados`: la tirada en curso, vacía antes de tirar;
- `apartados`: los dados apartados en el turno, por tiradas, para la mesa;
- `puntosTurno`;
- `bote`: los puntos que se puede quedar quien juega, con la opción;
- `marcador`, `entrado` y `farklesSeguidos` de cada asiento;
- `ultimaAccion`: la acción, el asiento, los dados que salieron y si fue farkle o hubo penalización, para la mesa.

### 4. El farkle termina el turno dentro de la transición
Si una tirada no puntúa, la misma transición:
- termina el turno;
- suma el farkle a `farklesSeguidos` y aplica la penalización al tercero;
- pasa el bote al siguiente, con la opción;
- deja al siguiente con su tirada pendiente.

No hay una jugada de «pasar», que no decide nada. La mesa enseña el farkle con `ultimaAccion` y la sesión pausa tras cada jugada de un rival.

### 5. El bote se cobra en la primera tirada
Con la opción, al hacer farkle con `puntosTurno > 0`, el siguiente empieza con `bote` igual a esos puntos. En su primera tirada, si puntúa, el bote pasa a `puntosTurno`; si es farkle, se pierde y no pasa al siguiente: su propio turno no tenía puntos. El bote cuenta para la entrada de 500.

### 6. IA difícil por simulación
La reconstrucción es la de la Generala: la vista con un azar nuevo. `SIMULABLE_FARKLE`:
- termina la simulación al acabar el turno;
- la valora solo por los puntos que apunta el asiento, y la base juega el resto del turno;
- hace 150 simulaciones por opción, porque un turno se simula rápido y los dados varían mucho.

Sin premio por ganar la partida: con él, la difícil arriesgaba el turno entero por llegar a la meta de golpe y perdía contra la normal (89 de 200 a 2). Plantarse cuando se llega a la meta ya lo decide la base.

Las opciones candidatas son seguir o plantarse con:
- todos los dados que puntúan;
- solo el mejor grupo (el trío o un 1, o si no un 5);
- cada trío o escalera.

Es lo que la básica no prueba: apartar menos para tirar más dados.

### 7. Cliente
`MesaFarkle.svelte` toma de la del Póquer de dados la fila de dados que se tocan. Además tiene:
- la fila de los apartados del turno;
- los puntos del turno y de lo elegido, calculados con `puntosFarkle`;
- el marcador con el aviso «sin entrar» y los farkles seguidos;
- los botones «Tirar N dados» y «Plantarse (+P)».

Los avisos de farkle, penalización y bote salen de `ultimaAccion` y de `bote`. La miniatura del catálogo son tres unos: `{ tipo: 'dados', valores: [1, 1, 1] }`.

## Risks / Trade-offs

- [Partidas largas] A 10.000 y 6 jugadores hay cientos de turnos → la meta de 5.000 es una opción, los tests usan 5.000 y la simulación de la difícil solo llega al final del turno.
- [Penalización y bote] Son reglas poco conocidas → la guía las explica con un ejemplo comprobado y la mesa las avisa al pasar.
- [Muchas formas de apartar] Hasta 63 subconjuntos × 2 → la difícil solo simula las candidatas de la decisión 6.
