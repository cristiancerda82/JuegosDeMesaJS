## Context

- **El motor y la IA:** el Dominó es, para ellos, un juego de cartas más.
  - Hay fichas ocultas en las manos y en el pozo, turnos y parejas.
  - La IA difícil por simulación (`porSimulacion` con un `Simulable`) sirve tal cual, igual que la red.
- **El cliente:** de `base-tablero` reutiliza la familia «Tablero», la miniatura del catálogo y el tipo de ejemplo `tablero` de la guía. Faltan dos piezas que no se parecen a una rejilla:
  - **La ficha de dominó:** dos mitades con puntos.
  - **La línea:** crece por los dos lados y hay que doblarla para que quepa en un móvil.

## Goals / Non-Goals

**Goals:**
- El dominó latino de doble seis: en parejas a 4 o de 2 a 4 cada uno por su cuenta, robando del pozo cuando lo hay, con dominó y cierre, a 50, 100 o 200 puntos.
- Una IA difícil que use lo que se sabe de los pases.
- Una mesa que se lea bien en 360 × 640 px.

**Non-Goals:**
- El doble nueve.
- Las variantes de puntuar múltiplos de cinco.
- Premios por capicúa.
- Arrastrar fichas.

## Decisions

### 1. Fichas y línea en el motor

- **Fichas:** cada ficha es un texto `"a-b"` con `a ≤ b` (`FichaDomino`); sus puntos son `a + b`.
- **Línea:** guarda cada ficha con la orientación con la que se ve, de izquierda a derecha: `{ ficha, izq, der }`. Los extremos son el `izq` de la primera y el `der` de la última.
- **Ventaja:** el cliente pinta la línea sin recalcular giros, y el motor no tiene que deducir la orientación.

### 2. Acciones

```ts
type AccionDomino =
  | { tipo: 'poner'; ficha: FichaDomino; lado: 'izq' | 'der' }
  | { tipo: 'robar' }
  | { tipo: 'pasar' };
```

- **Línea vacía:** solo vale `lado: 'izq'`.
- **Ficha que casa por los dos lados:**
  - con extremos distintos, da dos acciones;
  - con extremos iguales, da una sola: el lado izquierdo.
- **Robar:** roba una ficha y deja el turno al mismo jugador, así que robar hasta poder son varias acciones seguidas. Así cada ficha robada se ve en la mesa y la IA decide en cada paso con su vista.

### 3. Lo que se sabe que no tiene cada uno

- **Qué se apunta:** cuando alguien pasa, la vista apunta en `noTiene[asiento]` los dos números de los extremos.
- **Por qué es público:** cualquiera en la mesa lo ve.
- **Por qué robar no apunta nada:** la ficha robada puede tener justo esos números.
- **Cuándo se olvida:** al poner una ficha se olvida todo lo de ese jugador. Es conservador, pero nunca afirma algo falso.
- **Para qué sirve:**
  - la IA básica, para ahogar al rival y no ahogar al compañero;
  - la reconstrucción, que reparte las fichas ocultas evitando esos números.

### 4. Fin de la mano y cierre

- **Dominó:** el que pone su última ficha gana la mano.
- **Cierre:** tras cada acción, si el pozo está vacío y ningún jugador tiene una ficha que case, la mano se cierra en el acto. No se espera a que pasen todos: es lo mismo y evita una ronda de pases sin sentido.
- **Puntos:** el bando ganador suma los puntos de las manos de sus rivales.
- **Registro:** cada mano queda en `resultadosManos` con las manos de todos, el motivo, el ganador, los puntos y el marcador tras ella. La mesa enseña el resumen como en los juegos de cartas: se detiene con `pausar()` hasta «Siguiente mano».

### 5. Reconstrucción

1. Las fichas ocultas son las 28 menos la mano propia y las de la línea.
2. Se barajan con el azar y se reparten a los rivales respetando su `noTiene`:
   - cada rival recibe fichas que no tengan sus números prohibidos, empezando por el más restringido;
   - lo que sobra va al pozo.
3. Si en 20 intentos no sale un reparto que cumpla todo, se reparte sin restricciones, para no bloquear la IA. Es raro: los pases suelen dejar fichas de sobra.

La vista reconstruida es idéntica, porque `noTiene` se copia de la vista.

### 6. IA básica

Puntúa cada `poner` con esta suma, de más peso a menos:

| Concepto | Valor |
|---|---|
| Puntos de la ficha | +1 por punto |
| Ficha doble | +6 |
| Por cada ficha propia que le quedaría con el número del extremo nuevo (control del extremo) | +2 |
| El rival siguiente no tiene el número nuevo | +8 |
| En parejas, el compañero no tiene el número nuevo | −8 |

- **Desempate:** entre las mejores decide su azar.
- **Sin ficha que poner:** roba o pasa.
- **Nivel difícil:** simula hasta el fin de la mano con la normal en todos los asientos y valora la diferencia de puntos de la mano para su bando, más el bono de partida.

### 7. La ficha y la línea en el cliente

- **`FichaDomino.svelte`:**
  - un SVG de 2 × 1 con la raya central y los puntos de cada mitad en su posición clásica;
  - puede ir tumbada o de pie;
  - el tamaño lo da el contenedor;
  - sin imágenes externas.
- **La línea:**
  - la mesa reparte las fichas en filas por su anchura (2 unidades cada una, 1 los dobles, que van atravesados), según el ancho disponible;
  - las filas impares se pintan de derecha a izquierda, con las fichas giradas, para que la línea se lea como una serpiente;
  - los extremos de la primera y la última ficha son botones cuando hay que elegir lado.
- **Alternativa descartada:** posicionar cada ficha con coordenadas y curvas, como en un tablero real. Es mucho más frágil en pantallas pequeñas y no aporta nada al jugar.

### 8. Opciones y catálogo

- **Jugadores:** con los mismos valores que la Escoba, «4 en parejas», «2», «3» y «4 cada uno por su cuenta», que fijan `jugadores` y `parejas`.
- **Puntos de la partida:** 50, 100 o 200.
- **Catálogo:** el Dominó entra en `tablero` con su miniatura, unas fichas de una línea corta dibujadas con `FichaDomino`. Para eso, `MiniaturaTablero` gana un caso por juego, en lugar de suponer siempre una rejilla.

## Risks / Trade-offs

- **El cierre inmediato** puede sorprender a quien espera ver pasar a todos.
  - El resumen dice «cierre» y la guía lo explica.
- **Olvidar todo `noTiene` al poner** pierde algo de información.
  - Es lo seguro: nunca afirma algo que no sea cierto.
- **La serpiente por filas no es la de un tablero real.**
  - Se lee bien y siempre cabe. En partidas largas la línea puede ocupar cuatro filas en un móvil, y la mesa reserva ese alto.
