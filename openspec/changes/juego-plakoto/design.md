## Context

El Backgammon (`juegos/backgammon.ts`) trabaja con una posición relativa (`Relativa`, un `Int8Array` con los puntos de quien mueve, la barra y las fichas fuera). Sobre ella están `destino`, `mover`, `girar`, `turnosBackgammon` (todas las formas de jugar los dados, sin repetir posición) y `aplicarPasos`. La IA (`ia/backgammon-basica.ts`) valora posiciones; la difícil simula sus 5 mejores candidatas con las 36 tiradas del rival. En el cliente, `tablero/TableroBackgammon.svelte` dibuja los 24 puntos con fichas propias en positivo y del rival en negativo, con la barra y el cubo, y `MesaBackgammon.svelte` lleva el turno: tirar, elegir ficha y destino, deshacer y enviar.

El Plakoto usa el mismo tablero y los mismos dados, pero no tiene barra ni cubo, todas las fichas salen del punto 24 y un punto puede tener a la vez fichas de los dos jugadores: las del que atrapa encima y una del rival debajo.

## Goals / Non-Goals

**Goals:**
- El Plakoto como juego aparte, con las reglas, la puntuación y el match que decidió el usuario.
- Reutilizar del Backgammon lo que no cambia: el tablero del cliente, el modo de construir los turnos y el esquema de la IA difícil.
- Que el Backgammon y sus partidas guardadas no cambien.

**Non-Goals:**
- El Fevga y el Tavli completo (los tres juegos seguidos); quedan para otro change.
- El cubo de doblar y la partida Crawford.
- El empate con las dos madres atrapadas: no puede darse, porque la partida acaba al atrapar la primera.

## Decisions

### 1. Un motor propio, `juegos/plakoto.ts`
El Plakoto no cabe en `Relativa` del Backgammon: un punto puede tener fichas de los dos. Se hace un motor aparte, con funciones del mismo estilo y sin tocar `backgammon.ts`:
- **Posición absoluta en el estado:** `puntos` (24 números, positivos los del asiento 0 y negativos los del 1, contando solo las fichas libres de encima), `atrapadas` (por punto, el asiento de la ficha atrapada debajo o `null`) y `fuera` de cada uno.
- **Posición relativa para generar jugadas:** `RelativaPlakoto`, un `Int8Array` con, por punto en la numeración de quien mueve, las fichas propias y las del rival, una marca de ficha atrapada (propia o del rival) y las fichas fuera. Tiene `girarPlakoto` para la IA.
- **Las jugadas:** `turnosPlakoto(r, dados)` sigue a `turnosBackgammon`: explora los dados en los dos órdenes (o cuatro veces con dobles), quita las posiciones repetidas con una clave y se queda con las que usan más dados, y con un dado, con el mayor.

`ConfigPlakoto` tiene `puntos` (1, 3, 5 o 7; 5 por defecto). `crear` rechaza otros valores. El azar, la tirada de salida y la secuencia de dados siguen el mismo orden que el Backgammon.

### 2. Atrapar, soltar y la madre
- **Mover a un punto:** con 0 fichas rivales y sin atrapada del rival encima, o con fichas propias encima, se puede. Con 1 ficha rival libre y sin atrapada debajo, la atrapa: la ficha pasa a `atrapadas` y el punto queda con la ficha propia encima. Con 2 o más rivales, o con una ficha rival encima de una atrapada, no se puede.
- **Salir de un punto:** si la última ficha propia libre se va de un punto con una ficha rival atrapada, esa ficha queda libre y vuelve a contar como ficha del rival en el punto.
- **La madre:** atrapar una ficha en el punto 1 de quien mueve (el 24 del rival) es atrapar la madre del rival, porque esa ficha estaba sola en su punto de salida. Ese paso termina la jugada: la forma de jugar que atrapa la madre cuenta como completa aunque queden dados, y es legal aunque otras usen más dados.

  *Alternativa descartada:* exigir que la jugada de la madre use todos los dados posibles. Con ella, una jugada que gana la partida podría quedar prohibida por la regla de los dados; los reglamentos no la prohíben.
- **Sacar fichas:** todas las fichas en casa, también las atrapadas. Con un dado mayor que el punto más alto, se saca del más alto con fichas libres si no hay fichas, libres o atrapadas, en puntos más altos.

### 3. Puntuación y match
- `TipoVictoriaPlakoto` es `'simple' | 'doble' | 'madre'`, con 1, 2 y 2 puntos.
- Al cerrar cada partida se guarda su resultado, y el match sigue con `nuevaPartida` (fichas al punto 24 y tirada de salida) hasta que alguien llega a los puntos.
- `resultado` da los puntos del match de cada uno, como el Backgammon.

### 4. La vista
Todo está a la vista salvo los dados por tirar, como en el Backgammon. La última jugada guarda sus pasos y, por paso, si atrapó o soltó una ficha, para que la mesa lo avise. Los resultados de las partidas ya jugadas dicen el tipo de victoria.

### 5. La IA, `ia/plakoto-basica.ts`
- **`valorarPlakoto(r)`:** una suma ponderada sobre la posición relativa:
  - la carrera de cada uno, con las fichas atrapadas contando su recorrido y un castigo según lo lejos que están de casa;
  - las fichas propias solas que el rival puede atrapar con alguna tirada (contadas con las 36 tiradas, como las fichas solas del Backgammon);
  - los puntos hechos y los bloqueos seguidos;
  - la madre propia sola en el punto 24 con fichas rivales a tiro, y la del rival a tiro.
  
  Una jugada que atrapa la madre se elige siempre.
- **La básica:** la mejor valoración entre las formas de jugar.
- **La difícil:** el esquema de la del Backgammon:
  - las mejores candidatas de la básica;
  - unas medias jugadas por delante desde cada una de las 36 tiradas del rival, con los mismos dados para todas las candidatas;
  - la que más puntos espera según `probabilidadPlakoto`.

  Los números (candidatas, tiradas, medias jugadas) se ajustan para no pasar de 500 ms en el peor caso medido.
- **La fácil:** la de siempre, con el 30 % al azar.
- **Medida:** una entrada en `tabla-niveles`, la prueba de fuerza de 200 partidas con `FUERZA=1` y el test contra el azar. Si la difícil no gana a la normal, se habla con el usuario antes de cambiar el diseño.

### 6. El cliente
- **`TableroBackgammon`:**
  - `barra` pasa a ser opcional (sin barra no se dibujan sus fichas);
  - una prop opcional `atrapadas` (por punto, `1` si hay una ficha propia atrapada debajo, `-1` si es del rival) dibuja la ficha atrapada al pie de la pila, más pequeña y con borde, con `data-atrapada` en el punto;
  - una prop opcional `madres` marca la madre de cada uno.
  
  El Backgammon no pasa nada de esto y se ve igual.
- **`MesaPlakoto.svelte`:** sigue a `MesaBackgammon` sin el cubo:
  - tirar, elegir ficha libre y destino, deshacer y enviar el turno al completar una forma legal;
  - el aviso sin jugadas, el resaltado y el aviso de atrapar y soltar del rival;
  - el resumen de cada partida (simple, doble o madre) con «Siguiente partida».
  
  Los botones llevan `data-jugada`.
- **El registro del juego nuevo:** catálogo en «Tablero» con su miniatura, y «Tavli» y «Πλακωτό» en la búsqueda; el consejo y la regla del modo asistido, los textos en los tres idiomas, y la guía con ejemplos comprobados (una ficha atrapada y soltada, y la madre) y «Un poco de historia».

## Risks / Trade-offs

- **[Muchas formas de jugar los dobles con fichas en pocos puntos]:** la clave de posición quita repeticiones como en el Backgammon; el tiempo de la difícil se mide en las posiciones de partidas reales y con dobles.
- **[La valoración del Plakoto pesa distinto que la del Backgammon (atrapar vale más que comer y las fichas solas atrás son un riesgo grande)]:** se ajustan los pesos midiendo contra el azar y la difícil contra la normal.
- **[El tablero compartido se complica]:** los cambios son props opcionales y el E2E del Backgammon sigue pasando.
- **[Reglamentos distintos (madre, sacar con atrapadas)]:** se sigue lo que decidió el usuario y la guía explica las reglas que usa la app.
