## Context

- **Lo que se reutiliza:** el motor, la red y los niveles de IA sirven tal cual.
- **Los dados:** son como un barajado más: salen del azar del estado y la vista no lo enseña, así que nadie sabe los que van a salir.
- **Lo nuevo para la IA:** no hay nada oculto, pero sí incertidumbre. La simulación del nivel difícil (`porSimulacion`) encaja: «reconstruir» el estado es darle un azar nuevo, y simular es tirar los dados que faltan. Es un Monte Carlo de las tiradas sin código de búsqueda nuevo.
- **El menú:** se le añade una décima familia, «Dados». El menú compacto ya mostraba cinco filas de dos en 390 × 844, y diez familias siguen siendo cinco filas.

## Goals / Non-Goals

**Goals:**
- La Generala más extendida:
  - 11 casillas;
  - servidas con 5 puntos más;
  - generala servida que gana, como opción;
  - de 2 a 4 jugadores.
- Una IA difícil que calcule mejor que la normal sin pasarse de 500 ms.
- Un dado y una mesa que se lean bien en el móvil.

**Non-Goals:**
- Variantes de puntos.
- La escalera al As.
- Más de 4 jugadores.
- Animar los dados en 3D.

## Decisions

### 1. Estado y acciones

```ts
type CategoriaGenerala = 'n1'|'n2'|'n3'|'n4'|'n5'|'n6'|'escalera'|'full'|'poker'|'generala'|'dobleGenerala';
type AccionGenerala =
  | { tipo: 'tirar'; guardar: readonly number[] } // índices de los dados que se guardan, ordenados
  | { tipo: 'anotar'; categoria: CategoriaGenerala };
```

- **Lo que guarda el estado:**
  - los 5 dados, con 0 antes de la primera tirada;
  - las tiradas del turno;
  - las hojas: `Record<CategoriaGenerala, number | null>` por asiento;
  - el turno y la última jugada;
  - `servida: Asiento | null`, si alguien ganó con una generala servida.
- **Tirar:**
  - en la primera tirada solo vale `guardar: []`;
  - después, valen todos los subconjuntos de índices menos el de los cinco, porque guardarlos todos no es tirar: 31 acciones;
  - los dados guardados conservan su valor y los demás salen del azar.
- **Apuntar:** vale en cualquier casilla libre, salvo la doble generala con la generala tachada, que solo se puede tachar.

### 2. Puntos

`puntosGenerala(dados, categoria, servida, hoja)` calcula lo que vale apuntar en esa casilla con esos dados. La usan el motor, la IA y la mesa, que la enseña en cada casilla libre.

- **Servida:** la jugada es servida si se apunta tras la primera tirada.
- **Generala servida:** con la opción activada y la generala libre, apuntar la generala servida no da puntos: gana la partida. La mesa la enseña como «¡Gana!».

### 3. IA básica

Cada casilla tiene un «valor medio» aproximado de lo que suele aportar:

| Casilla | Valor medio |
|---|---|
| 1, 2, 3, 4, 5, 6 | 2, 5, 8, 11, 14 y 17 |
| Escalera | 15 |
| Full | 20 |
| Póker | 15 |
| Generala | 12 |
| Doble generala | 3 |

- **Al apuntar:** maximiza «puntos − valor medio».
- **Tachar:** se tacha la casilla de menor valor medio de las libres.
- **Sin terminar el turno**, guarda:
  - los dados del valor más repetido;
  - o la escalera casi hecha (4 distintos en fila), si la escalera está libre y no hay tres iguales.
- **Apunta ya** tras la tercera tirada o si tiene una jugada mayor con su casilla libre.

### 4. IA difícil por simulación

| Pieza de `Simulable` | Qué hace |
|---|---|
| `reconstruir` | La vista más el azar que recibe |
| `manoTerminada` | Le toca a otro o la partida terminó |
| `valorar` | Lo que el jugador sumó en su hoja en ese turno, menos el valor medio de la casilla que gastó, más el bono de partida |
| `candidatas` | Todas las casillas donde puede apuntar, y estas formas de guardar dados |

Las formas de guardar dados que se prueban son:
- nada;
- todos los de cada valor;
- los de una escalera posible;
- la propuesta de la IA básica.

Así son unas 15 opciones en lugar de 42. Con 12 reconstrucciones por opción y un presupuesto de 160 partidas simuladas, decide en unos milisegundos, porque simular un turno son como mucho 3 tiradas.

### 5. Cliente

- **`Dado.svelte`:** un SVG de un dado con sus puntos, que reutiliza la posición de los puntos de `FichaDomino`; puede ir guardado (marcado) o sin tirar (en blanco).
- **La mesa:**
  - arriba, la fila de dados, que se tocan para guardarlos cuando se puede volver a tirar;
  - el botón «Tirar (quedan N)»;
  - debajo, la hoja: una fila por casilla y una columna por jugador. En la columna del jugador al que le toca, cada casilla libre es un botón con los puntos que daría (`data-jugada` con la acción de apuntar), así que el modo asistido la resalta sin nada especial.
- **Asistido al tirar:** el botón de tirar lleva `data-accion="tirar"`, y el asistido lo resalta por tipo. La explicación nombra la jugada, «vuelve a tirar», sin decir qué dados guardar: los dados no tienen un identificador que el asistido pueda resaltar. Es suficiente para esta versión.
- **La familia «Dados»:** tiene su color y una miniatura con tres dados.

## Risks / Trade-offs

- **La generala servida que gana** puede terminar una partida en la primera tirada. Es lo tradicional y es una opción.
- **La IA difícil no es óptima:** usa las candidatas y un valor medio fijo de cada casilla. Basta para ganar a la normal, y la prueba de fuerza lo comprueba.
- **31 acciones de tirar:** para la IA fácil, que se equivoca eligiendo al azar entre las legales, guardar una combinación cualquiera es un error verosímil, así que no hace falta reducirlas.
