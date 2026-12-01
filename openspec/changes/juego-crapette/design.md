## Context

«Juegos de cartas» (p. 263) describe el Crapette:
- **Cartas y reparto:**
  - dos barajas francesas sin comodines, una para cada jugador;
  - cada uno coloca 4 cartas en una columna a su lado de la mesa;
  - cuenta un mazo, o «crapette», de diez cartas cubiertas y una descubierta;
  - las restantes forman la «baceta».
- **Las bases:** ocho, en el centro, para los Ases, sobre los que se sube por palo hasta el Rey.
- **El orden de cada turno:**
  - primero, llevar al centro los Ases y las cartas que siguen;
  - después, «cargar» al adversario: poner sobre la carta libre de su crapette, o sobre su pozo, cartas del mismo palo un número por encima o por debajo;
  - por último, ordenar las columnas de la mesa en secuencias decrecientes alternando rojo y negro. Una casilla libre sirve para la crapette o para cualquier carta.
- **La baceta:**
  - después se van volviendo las cartas de la baceta una a una, con el mismo orden;
  - las cartas de la crapette se juegan antes que las demás;
  - si una carta no se puede colocar, va al pozo y la mano pasa al adversario;
  - cuando se acaba la baceta, el pozo se vuelve y forma la nueva.
- **El «stop»:** quien se equivoca o se salta las reglas pierde el turno, cuando el rival dice «stop».
- **Puntuación:** el ganador cobra las cartas que le quedan al rival (baceta, pozo y crapette). Si el juego no puede avanzar, se cuentan las de los dos y gana quien tenga menos.

El texto es confuso en algunos puntos (habla de «cambiar de sitio las cartas del pozo»), así que, donde no está claro, se sigue la banca rusa habitual, en la que el pozo propio no se juega.

La suite ya tiene el Spite & Malice (dos jugadores, montones, turnos largos) con su mesa de tocar origen y destino, y las cartas con copia del Remigio (`CartaRemigio`, `id#n`) para distinguir las dos barajas.

## Goals / Non-Goals

**Goals:**
- El Crapette para 2 con la IA de los tres niveles, en red y con su mesa.

**Non-Goals:**
- El «stop» como castigo; aquí el motor solo ofrece las jugadas que respetan el orden.
- Jugar del pozo propio, cambiar cartas de la formación inicial antes de empezar.

## Decisions

### 1. Cartas y reparto (`juegos/crapette.ts`)
- **Cartas:** las del Remigio, `id#n`, con `n` el dueño de la baraja (0 o 1). Así las dos barajas se distinguen; ninguna regla depende del dueño.
- **Reparto de cada jugador:** su baraja barajada:
  - **Crapette:** 11 cartas; la de arriba (la última) siempre a la vista.
  - **Casillas:** 4 cartas, una en cada una de sus casillas: la 0–3 para el jugador 0 y la 4–7 para el 1.
  - **Mazo:** las 37 restantes.
- **Quién empieza:** quien tiene la carta de arriba de la crapette más alta (el As vale 1); si empatan, el 0.

### 2. Jugadas
- **Orígenes:**
  - la carta de arriba de la crapette propia;
  - la de arriba de una casilla;
  - la carta recién vuelta del mazo (`vuelta`).
- **Destinos:**
  - **una base:** As en una vacía, o la siguiente del mismo palo;
  - **una casilla:** vacía, o con una carta de color distinto y un número más alta;
  - **cargar al rival:** la de arriba de su crapette o de su pozo, del mismo palo y un número arriba o abajo. Una crapette o un pozo vacíos no se pueden cargar.
- **Acciones:**
  - `{ tipo: 'mover'; desde; hacia }`;
  - `{ tipo: 'volver' }`: vuelve la carta de arriba del mazo; si el mazo está vacío, primero da la vuelta al pozo;
  - `{ tipo: 'alPozo' }`: deja la vuelta en el pozo y pasa el turno;
  - `{ tipo: 'pasar' }`: solo sin mazo, sin pozo, sin vuelta y sin nada que mover.
- **El orden** (en vez del «stop»):
  - si alguna carta puede subir a una base, solo se puede subir a las bases, empezando por la de la crapette si es una de ellas;
  - con una vuelta en la mano no se vuelve otra: hay que colocarla o dejarla en el pozo;
  - sin vuelta, `volver` solo cuando la carta de arriba de la crapette no puede ir a ningún sitio.
- **Límite de movimientos:** 80 movimientos por turno; después, solo se puede subir a las bases, volver y dejar en el pozo. Impide pasarse cartas entre casillas sin fin.
- **Bloqueo:** cada vez que un jugador da la vuelta al pozo se cuenta. Cuando entre los dos llegan a 6 vueltas sin que ninguna carta haya subido a una base desde la última, la partida termina.

### 3. Fin y puntos
- **Gana** quien se queda sin cartas en la crapette, el mazo, el pozo y sin vuelta, en cuanto pasa; los puntos son las cartas que le quedan al rival en esos sitios.
- **Con bloqueo:** gana quien tiene menos cartas (si empatan, empate).
- **`resultado.puntos`:** las cartas que le quedan a cada uno, en negativo.

### 4. Vista
- **A la vista:**
  - de cada jugador: cuántas cartas tiene en la crapette y cuál es la de arriba, cuántas en el mazo y el pozo entero;
  - la vuelta, las bases y las casillas;
  - el turno, los movimientos del turno, las vueltas del pozo y lo último que se hizo.
- **Ocultas:** las cartas de la crapette por debajo de la de arriba y las del mazo.

### 5. IAs
- **Normal (`ia/crapette-basica.ts`):** elige la primera de estas jugadas que pueda hacer:
  1. subir a una base (la crapette primero);
  2. la crapette: a la crapette o al pozo del rival, o a una casilla con cartas;
  3. la crapette a una casilla vacía;
  4. la vuelta: cargar al rival, o a una casilla con cartas;
  5. una casilla: cargar al rival con su carta;
  6. vaciar una casilla de una sola carta poniéndola sobre otra, si la crapette o la vuelta podrán ir al hueco;
  7. la vuelta a una casilla vacía;
  8. volver una carta del mazo; si no, dejar la vuelta en el pozo.
- **Difícil (`ia/reconstruir/crapette.ts`):**
  - **Reconstrucción:** las cartas tapadas de los dos (cada crapette por debajo de la de arriba y cada mazo) se reparten al azar entre todas las que no se ven. No se separan por barajas: al cargar al rival, las cartas de uno acaban tapadas en la crapette o en el mazo del otro, y el dueño de una carta no cambia ninguna regla.
  - **Simulación:** hasta que vuelve a tocarle (el turno propio y el del rival).
  - **Valoración:** las cartas que le quedan al rival menos las propias, más `bonoPartida`.
- **Mediciones:**

  | Duelo | Partidas ganadas |
  |---|---|
  | Azar contra el azar | 48 de 100 |
  | Normal contra el azar | 100 de 100 |
  | Normal contra la normal | 46 de 100 |
  | Difícil contra la normal | 68 de 100, con 93 ms como máximo por decisión |

  De 50 partidas entre normales, ninguna se bloqueó: todas acabaron con un ganador, en unas 360 jugadas de media. La difícil simula las 4 mejores jugadas de la normal con 6 reconstrucciones cada una.

### 6. Cliente
- **`MesaCrapette.svelte`:**
  - **Arriba**, lo del rival: crapette, mazo y pozo. La crapette y el pozo se marcan como destino cuando se le puede cargar.
  - **En el centro:** las casillas del 0 al 3 a la izquierda, las ocho bases en dos columnas y las casillas del 4 al 7 a la derecha. Cada casilla enseña sus cartas solapadas en horizontal.
  - **Abajo**, lo propio: crapette, mazo (tocarlo vuelve una carta), la vuelta y el pozo, con el botón «Al pozo».
  - **Jugar:** se toca el origen (que se marca) y después el destino.
  - **Avisos:** lo que ha hecho el rival.
- **Fin:** las cartas que le quedan a cada uno y quién gana.
- **Menú:** familia «Descarte», con 13 juegos.
- **Guía:**
  - ejemplos comprobados con el motor: subir a una base, bajar alternando colores en una casilla, y cargar al rival;
  - la historia.

## Risks / Trade-offs

- **Turnos largos con la IA** → cada movimiento es una acción y se ve con una pausa corta; el límite de movimientos acota el turno.
- **Mesa apretada en el móvil** → 8 casillas, 8 bases y 6 montones en 360 px: las casillas se pintan solapadas y las bases pequeñas.
- **Reglas confusas en el libro** → se dice en la guía qué se ha tomado de la banca rusa habitual.
