## Context

El Plakoto (`juegos/plakoto.ts`, change `juego-plakoto`) ya trae lo que el Fevga comparte con él:
- la tirada de salida, los dados, la regla de usar los dos dados o el mayor y la eliminación de formas de jugar que dejan la misma posición (`turnosPlakoto`);
- la puntuación del Tavli (1 o 2) y el match con `nuevaPartida`;
- una IA básica que valora posiciones y una difícil que simula candidatas con las 36 tiradas del rival (3 candidatas × 36 × 4 medias jugadas, medidas para no pasar de 250 ms en la prueba de fuerza);
- la mesa `MesaPlakoto.svelte` sobre `TableroBackgammon.svelte`.

El Fevga cambia la geometría: los dos mueven en el mismo sentido y el punto 24 de uno es el 12 del otro. Además, en un punto solo puede haber fichas de un jugador, y hay dos reglas que miran más allá del paso suelto: la de la primera ficha y la de las barreras.

## Goals / Non-Goals

**Goals:**
- El Fevga como juego aparte, con las reglas, la puntuación y el match que decidió el usuario.
- Reutilizar del Plakoto el esquema del motor, de la IA y de la mesa, sin tocar el Plakoto ni el Backgammon.

**Non-Goals:**
- La regla de no ocupar a la vez los 6 puntos del primer cuadrante del rival (el usuario eligió solo las dos clásicas).
- El Tavli completo (Portes, Plakoto y Fevga seguidos en un match).
- El cubo de doblar y la partida Crawford.

## Decisions

### 1. Un motor propio, `juegos/fevga.ts`
Se hace un motor aparte, con funciones del mismo estilo que las del Plakoto:
- **Posición absoluta en el estado:** `puntos` (24 números en la numeración del asiento 0, positivos los del asiento 0 y negativos los del 1) y `fuera` de cada uno. El punto p del asiento 1 es el punto `(p + 11) % 24 + 1` del asiento 0.
- **Posición relativa para generar jugadas:** `RelativaFevga`, un `Int8Array` con las fichas por punto en la numeración de quien mueve (positivas las suyas, negativas las del rival) y las fichas fuera de cada uno. `girarFevga` pasa a la numeración del otro desplazando 12 puntos y cambiando el signo.
- **Las jugadas:** `turnosFevga(r, dados)` sigue a `turnosPlakoto`: explora los dados en los dos órdenes (o cuatro veces con dobles), quita las posiciones repetidas con una clave y se queda con las que usan más dados, y con un dado, con el mayor.

`ConfigFevga` tiene `puntos` (1, 3, 5 o 7; 5 por defecto). `crear` rechaza otros valores.

*Alternativa descartada:* generalizar `plakoto.ts` con una opción. Las dos geometrías y las reglas de atrapar no se parecen lo bastante, y el Plakoto ya está probado.

### 2. Cada paso
Un paso mueve una ficha propia del punto p al p − d, o la saca si todas las que quedan están en casa (con la regla del punto más alto). Es legal si:
- el destino no tiene fichas del rival;
- **la primera ficha:** si quedan fichas en el punto 24 y ninguna ficha propia está en el punto 12 o más abajo (ni fuera), solo se puede sacar una ficha del 24 cuando no hay ninguna fuera de él; con una fuera, solo puede moverse esa;
- **la barrera:** tras el paso, en la numeración del rival no hay 6 puntos seguidos con fichas propias sin ninguna ficha del rival en un punto más bajo que el más bajo de la barrera (las fichas sacadas por el rival no cuentan como delante).

Las dos reglas se comprueban en cada paso, así que una forma de jugar los dados que pasaría por una barrera prohibida a mitad del turno tampoco vale. La regla de los dados se aplica después, sobre las formas de jugar legales.

*Alternativa descartada:* comprobar la barrera solo al terminar el turno. Es más permisiva y hace que el orden de los dados importe para la legalidad de la forma completa, lo que complica explicarlo en la mesa.

### 3. Puntuación y match
- `TipoVictoriaFevga` es `'simple' | 'doble'`, con 1 y 2 puntos.
- Al cerrar cada partida se guarda su resultado, y el match sigue con `nuevaPartida` (fichas al punto 24 y tirada de salida) hasta que alguien llega a los puntos, como en el Plakoto.

### 4. La vista
Todo está a la vista salvo los dados por tirar. La última jugada guarda sus pasos. Los resultados de las partidas ya jugadas dicen el tipo de victoria.

### 5. La IA, `ia/fevga-basica.ts`
- **`valorarFevga(r)`:** una suma ponderada sobre la posición relativa:
  - la carrera de cada uno (pips) y quién tira;
  - los puntos propios en el camino del rival por delante de sus fichas más atrasadas, con un premio por cada punto seguido;
  - la libertad propia: fichas que siguen en el punto 24 y puntos del rival justo delante de las fichas propias.
- **La básica:** la mejor valoración entre las formas de jugar.
- **La difícil:** el esquema de la del Plakoto (3 candidatas × 36 tiradas × 4 medias jugadas), con los números medidos de nuevo para no pasar de 250 ms en la prueba de fuerza.
- **La fácil:** la de siempre, con el 30 % al azar.
- **Medida:** una entrada en `tabla-niveles`, la prueba de fuerza de 200 partidas con `FUERZA=1` a solas y el test contra el azar. Si la difícil no gana a la normal, se habla con el usuario antes de cambiar el diseño.

### 6. El cliente
- **`MesaFevga.svelte`:** sigue a `MesaPlakoto` sin las atrapadas ni las madres, sobre `TableroBackgammon` sin cambios (las fichas del rival se pasan en la numeración del jugador, como negativas). Tirar, elegir ficha y destino, deshacer y enviar el turno al completar una forma legal; el aviso sin jugadas, el resaltado del rival y el resumen de cada partida con «Siguiente partida». Los destinos marcados salen de las formas de jugar legales, así que la regla de la primera ficha y la de las barreras se ven solas en la mesa.
- **El registro del juego nuevo:** catálogo en «Tablero» con su miniatura, y «Tavli» y «Φεύγα» en la búsqueda; el consejo y la regla del modo asistido, los textos en los tres idiomas, y la guía con ejemplos comprobados con el motor (la primera ficha y una barrera prohibida) y «Un poco de historia».

## Risks / Trade-offs

- **[Las dos reglas hacen más caro cada paso]:** la de la barrera solo mira los puntos vecinos del destino en el camino del rival; se mide el tiempo de la difícil con dobles.
- **[Reglamentos distintos]:** se siguen las dos reglas que eligió el usuario, y la guía explica exactamente las que usa la app.
- **[Archivo]:** los requisitos modificados de `menu-juegos` y `niveles-ia` parten de los del change `juego-plakoto`; hay que archivar el Plakoto antes que el Fevga.
