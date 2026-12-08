## Context

- **Lo nuevo:**
  - El Eleusis es de deducción: la información oculta no son solo las cartas de los rivales, sino la regla de la ronda, que no conoce ningún jugador.
  - Las acciones de un turno tienen efectos que la app arbitra: jugar una carta, decir «No tengo jugada» o adivinar la regla.
- **Lo que se reutiliza:**
  - las barajas francesas de 52 (`IdCarta`) duplicadas;
  - las rondas con marcador y el fin anticipado `'menos'`;
  - el resumen entre rondas y la pausa de la sesión.
- **La fuente:** el Eleusis de Robert Abbott (1956), simplificado como en sus versiones de mesa más jugadas: sin profeta, y con la app haciendo de quien inventa la regla. Las reglas se cuentan con nuestras palabras.

## Goals / Non-Goals

**Goals:**
- Un catálogo de reglas cerrado, comprobable y traducible, que la app elige y arbitra.
- La regla nunca sale del estado hacia ninguna vista hasta que termina la ronda.
- Una IA que deduzca la regla con lo que se ve y juegue en consecuencia.

**Non-Goals:**
- Reglas inventadas por los jugadores, el profeta y adivinar con texto libre.

## Decisions

### 1. El catálogo

```ts
type IdReglaEleusis = 'alternarColor' | 'mismoColor' | … | 'otroPaloMismaParidad';
const REGLAS_ELEUSIS: Record<IdReglaEleusis, (anterior: IdCarta, carta: IdCarta) => boolean>;
const SENCILLAS: readonly IdReglaEleusis[];  // las 8 primeras
```

- **`eleusis-reglas.ts`:** cada regla es una función pura de la carta anterior y la jugada. Las comparten el motor, la IA y el cliente.
- **El test de cobertura:** con cada regla y cada carta anterior, al menos 12 de las 52 cartas distintas son correctas.
- **Los nombres:** cada regla tiene su nombre en los textos de los tres idiomas, con la misma clave que en el motor. El cliente lo usa en la lista para adivinar, en el resumen y en la guía.

### 2. Estado, acciones y vista

```ts
interface PosicionEleusis { carta: IdCarta; rechazadas: readonly IdCarta[] }
type AccionEleusis =
  | { tipo: 'jugar'; carta: IdCarta }
  | { tipo: 'sinJugada' }
  | { tipo: 'adivinar'; regla: IdReglaEleusis };
```

- **El estado:** `regla`, `fila: PosicionEleusis[]`, `manos`, `mazo`, `descartadas` (las reglas falladas al adivinar), `turno`, `empieza`, `puntos`, `resultadosRondas` (con la regla de cada una).
- **Una sola fase:** el jugador de turno elige una de las tres acciones.
  - Las cartas de las acciones son una por clase: las dos copias de una carta son iguales a efectos de la regla.
  - Adivinar solo ofrece las reglas del catálogo de la partida que no están descartadas.
- **«No tengo jugada» acertado:** la mano va debajo del mazo y roba `max(0, n − 4)` del principio. Si se queda sin cartas, la ronda termina.
- **La vista:** todo menos `regla`, el orden del mazo y las manos ajenas (solo su número).
  - La última acción lleva la carta jugada y si fue correcta, la mano enseñada al decir «No tengo jugada», o la regla adivinada y si acertó.
  - El oráculo de la suite del contrato comprueba las cartas ocultas, y un test aparte, que ninguna vista contiene la regla en juego.

### 3. Puntuación y partida

- **Al cerrar la ronda:**
  - quien terminó (sin cartas o por adivinar) se apunta 0, y los demás las cartas de su mano;
  - se guarda en `resultadosRondas` con la regla desvelada.
- **La siguiente ronda:** se elige otra regla al azar entre las del catálogo que aún no han salido; si ya salieron todas, entre todas.
- **El final:** tantas rondas como jugadores; `resultado` da como ganadores a los de menos puntos, y el fin anticipado usa `'menos'`.

### 4. IA

- **`reglasPosibles(vista)`:** las del catálogo de la partida que no están descartadas, que cumplen todas las parejas consecutivas de la fila, y que no cumple ninguna rechazada con la carta de la fila bajo la que está.
- **Normal (`iaEleusisBasica`):**
  - Con una sola regla posible, la adivina.
  - Si no, juega la carta de su mano que más reglas posibles cumple.
  - Si ninguna cumple ninguna, dice «No tengo jugada».
  - La regla real siempre es posible, así que la normal nunca adivina mal.
- **Fácil:** `conErrores` sobre la normal.
- **Difícil (`iaEleusisDificil`):** sin cartas que simular, no usa la reconstrucción.
  - Juega igual que la normal, pero se arriesga a adivinar en cuanto quedan 3 reglas posibles o menos, diciendo la primera del catálogo.
  - Acertar acaba la ronda con su mano a 0, y fallar solo cuesta 3 cartas y descarta una regla, así que adivinar pronto compensa. La prueba de fuerza comprueba que gana a la normal.

### 5. Cliente

- **`MesaEleusis.svelte`:**
  - la fila en horizontal, con las rechazadas en columna bajo cada carta, desplazable y centrada en la última;
  - la mano ordenable;
  - los botones «No tengo jugada» y «Adivinar la regla», que abre una lista con el nombre de cada regla (las descartadas, tachadas y desactivadas).
- **Al jugar:** la carta va a la fila o debajo de ella con un resalte; el aviso dice si fue correcta.
- **Resumen y fin:** el resumen enseña la regla desvelada y lo que se apunta cada uno; la tabla de fin, una fila por ronda con su regla.

## Risks / Trade-offs

- **Reglas difíciles de adivinar con pocas cartas:** con 16 reglas, al principio hay muchas compatibles. Se mitiga con la opción «sencillas» (8 reglas) por defecto y con la lista de reglas a la vista para adivinar.
- **La IA deduce perfectamente:** juega con lo mismo que ve la persona, pero sin despistes. La fácil se equivoca, y la persona tiene la lista de reglas y la fila completa para deducir igual.
- **Las cartas iguales de las dos barajas:** se tratan como una sola clase en las acciones, como en el Continental, para no duplicar jugadas.
