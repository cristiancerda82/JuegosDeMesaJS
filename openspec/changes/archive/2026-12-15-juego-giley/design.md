## Context

- **Lo nuevo:**
  - El Giley es de envite como el Póker de cinco cartas, pero con tres rondas de envites intercaladas con el reparto (2 cartas, 2 más, descarte) y con una sola postura en vez de ciegas.
  - La jugada no es una mano de póker: son los puntos de un mismo palo, y los empates los gana quien está más cerca de la mano, sin repartir el bote.
- **Lo que se reutiliza:**
  - de `holdem.ts`: `botesHoldem` y `botesEnJuegoHoldem` (botes principal y secundarios), la escala `NIVELES_CIEGAS_HOLDEM` (la postura es la ciega grande de cada nivel) y `FICHAS_INICIALES_HOLDEM`;
  - de `poker-cinco.ts`: la forma del estado de las apuestas (`apuestas`, `aportado`, `retirados`, `allIn`, `pendientes`, `puedeSubir`, `ultimaSubida`), las acciones `retirarse | pasar | igualar | subir{hasta}`, el descarte con `ordenarCambio` y el fin anticipado del torneo;
  - en el cliente, la parte de apuestas de `MesaPokerCinco.svelte` y `ResumenHoldem.svelte`.
- **Las fuentes:** el Giley de Fournier («Juegos de naipes», Heraclio Fournier) y el de la enciclopedia de juegos de cartas. Las reglas se cuentan con nuestras palabras.

## Goals / Non-Goals

**Goals:**
- Un Giley fiel a los libros dentro del formato de torneo que ya tienen el Hold'em y el Póker de cinco cartas.
- Reutilizar los botes y las apuestas ya probados en lugar de reescribirlos.
- Una IA normal con los consejos de los libros y una difícil que estime su probabilidad de ganar.

**Non-Goals:**
- Reponer el resto, el palo preferente y dejar el bote en la mesa si pasan todos en las tres rondas.

## Decisions

### 1. Puntos

```ts
const PUNTOS_GILEY = { 1: 11, 12: 10, 11: 10, 10: 10, 3: 10, 2: 10, 7: 7 };
function puntosGiley(mano: readonly IdCarta[]): number;  // la mayor suma de un palo
const esGiley = (mano) => mano.length === 4 && un solo palo;
const BARAJA_GILEY = crearBaraja('espanola40') sin los 4, 5 y 6;  // 28 cartas
```

- `puntosGiley` sirve también con 2 cartas: la vista y el cliente la usan en todas las fases.
- **Por qué no `mejorManoPoker`:** las jugadas no tienen categorías; basta un número y el desempate por la posición.

### 2. Estado, fases y acciones

```ts
type FaseGiley = 'envite1' | 'envite2' | 'descarte' | 'envite3';
type AccionGiley =
  | { tipo: 'retirarse' } | { tipo: 'pasar' } | { tipo: 'igualar' }
  | { tipo: 'subir'; hasta: number }
  | { tipo: 'cambiar'; cartas: readonly IdCarta[] };
```

- **El estado:** el del Póker de cinco cartas con `dador` en vez de `boton`, sin `asEnsenado`, y con la `postura` de la mano.
- **Empezar la mano:** el dador pone la postura en `aportado` (no en `apuestas` de la ronda: no cuenta como envite, y en el primer envite se puede pasar). Se reparten 2 cartas a cada jugador vivo.
- **Las rondas:** `apuestaMaxima` empieza en 0 en cada ronda; el primer envite mínimo es la postura y la subida mínima, la última subida completa, como en el Póker de cinco cartas.
- **Fin de ronda:**
  - queda uno → se lleva todos los botes sin enseñar;
  - `envite1` → se reparten 2 cartas más a los que siguen y empieza `envite2`;
  - `envite2` → `descarte`, empezando por la mano;
  - tras el último descarte → `envite3`, si al menos dos pueden envidar; si no, se enseña;
  - `envite3` → se enseña.
- **Si menos de dos pueden envidar** al acabar una ronda, se reparten las cartas que falten y se hace el descarte sin rondas de envites.
- **El descarte:** todos los subconjuntos de la mano, de 0 a 4 cartas, ordenados con `ordenarCambio` (como mucho 16 acciones).

### 3. Botes y desempate

- `botesHoldem(aportado, retirados)` da los botes; cada uno se lo lleva el participante con más `puntosGiley`, y a igualdad, el primero contando desde la mano.
- **No hay reparto:** el desempate por la posición siempre da un único ganador, así que no hay fichas sobrantes.
- **El resultado de la mano:** `ResultadoManoGiley` con las manos enseñadas y sus puntos, los botes con su ganador, quién ganó sin enseñar y las fichas tras la mano.

### 4. Torneo y fin

- La postura es `ciegasHoldem(numeroMano)[1]`: 2, 4, 6, 10, 20, 30, 50, 100, 200.
- Eliminación, orden de eliminación, `resultado` y `finAnticipado` como en el Póker de cinco cartas.
- **Por qué solo pone el dador:** así lo cuentan los dos libros, y la postura creciente asegura que el torneo termine.

### 5. IA

- **Normal (`iaGileyBasica`):** las reglas de la spec `ia-jugadores`. El tamaño del envite es la postura en el primer envite y medio bote en los siguientes, con las funciones `subirA`, `igualarOPasar` y `pasarORetirarse` del Póker de cinco cartas, que se extraen a un módulo común si hace falta.
- **Difícil (`iaGileyExperta`):** como `equityPokerCinco`:
  - reparte al azar las cartas que no ve a los rivales que siguen;
  - antes del descarte, completa las manos y simula los descartes de todos con la regla de la normal;
  - a quien ha envidado o aceptado en la ronda le da una mano con la que la normal lo haría (dos del mismo palo en el primer envite, tres o dos con el As en el segundo, 30 o más en el final o un giley si fue el último en reenvidar), si sale en unos intentos;
  - decide con la equity y el precio de aceptar, como la del Póker de cinco cartas: envida con una equity un 20 % por encima de su parte justa y, si nadie ha envidado y su mano es mala, va de farol 4 de cada 10 veces, porque la normal deja la mano casi siempre que no lleva nada (con faroles ocasionales, como en el Póker, no ganaba a la normal);
  - a quien ya se descartó de k cartas le da 4 − k de un mismo palo, como hace la normal;
  - descarta como la normal.
- **Fácil:** `conErrores(iaGileyBasica, ERRORES_FACIL)`.
- **La prueba de fuerza:** la difícil gana a la normal en menos de 250 ms por jugada.

### 6. Cliente

- **`MesaGiley.svelte`:** parte de `MesaPokerCinco.svelte`, con la baraja española, los puntos propios a la vista, el nombre de cada ronda (primer envite, segundo envite, descarte, envite final), «Envidar / Reenvidar / Aceptar / No quiero / Paso» y el resumen con `ResumenHoldem.svelte` si encaja con los puntos en lugar de la jugada de póker.
- **La guía:** ejemplos comprobados con el motor: los puntos de varias manos (41, 40, 38, 37, 31, 28) y un desempate por la posición.
- **El fin:** el orden de eliminación, como en el Póker de cinco cartas.

## Risks / Trade-offs

- **[Rondas en las que pasan todos]** → la mano sigue hasta enseñar; con una postura pequeña, las manos baratas son frecuentes. Es como en los libros, y la postura creciente acorta el torneo.
- **[Pocas cartas con 5 jugadores]** → se reparten 20 de 28 y en el descarte puede faltar mazo; se baraja con los descartes, como en el Póker de cinco cartas.
- **[Código duplicado con el Póker de cinco cartas]** → se reutilizan los botes y las funciones de apuesta de la IA; la máquina de rondas se copia y se adapta, porque las fases son distintas.
