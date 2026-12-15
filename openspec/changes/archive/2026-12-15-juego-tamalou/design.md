## Context

- **Lo nuevo:** el Tamalou es el primer juego de la app en el que **lo que sabe cada jugador** es parte del estado.
  - Las cartas de la fila son boca abajo, y cada jugador conoce unas y otras no.
  - Lo que sabe cambia al mirar, espiar y cambiar cartas.
  - Hasta ahora, la vista de un asiento era siempre «su mano entera y lo público».
- **Lo que se reutiliza:**
  - la baraja francesa de 52 (`IdCarta`);
  - el marcador por rondas con el fin anticipado `'menos'`;
  - el resumen de cada mano y la pausa entre rondas;
  - la reconstrucción de cartas ocultas de la IA difícil.
- **La fuente:** las reglas siguen al libro de Huéscar («Cabo o Tamalou»), contadas con nuestras palabras.

## Goals / Non-Goals

**Goals:**
- Las reglas del libro con sus poderes, igualar y su puntuación, de 2 a 6 jugadores.
- Que el juego siga siendo de memoria para la persona, con una ayuda opcional.
- Que igualar no frene la partida cuando nadie tiene nada que tirar.
- Una IA que recuerde, use los poderes con sentido y cante en buen momento.

**Non-Goals:**
- La disposición en cuadrado, igualar con cartas ajenas, igualar en tiempo real y proteger las cartas de quien canta.

## Decisions

### 1. Estado: puestos y conocimiento

```ts
interface Puesto {
  carta: IdCarta;
  arriba: boolean;            // boca arriba, a la vista de todos
  conocen: readonly boolean[]; // por asiento: quién sabe qué carta es
}
type Fila = readonly (Puesto | null)[]; // null = puesto vacío
```

- **El conocimiento va con la carta:** cada puesto guarda quién la conoce. Así, si una carta cambia de fila, lo que se sabe de ella viaja con ella.
  - Mirar y espiar marcan al que mira.
  - Cambiar intercambia los dos `Puesto` enteros.
  - Al tomar del pozo, la carta queda `arriba`.
  - Al cambiar la robada, el nuevo puesto lo conoce solo quien robó.
  - Una carta de castigo no la conoce nadie.
- **La vista:** por cada puesto, `vacio`, `arriba` con su carta, u `oculta` con la carta solo si el asiento la conoce.
  - Ninguna carta oculta desconocida sale del estado.
  - La suite del contrato lo comprueba con el oráculo de `cartasOcultas`.
- **Las filas pueden crecer** con las cartas de castigo, que van al final. Los puestos vacíos se conservan para que las posiciones no se muevan.

### 2. Fases y acciones

```ts
type AccionTamalou =
  | { tipo: 'robarMazo' } | { tipo: 'cogerPozo'; puesto: number } | { tipo: 'cantar' }
  | { tipo: 'cambiar'; puesto: number }    // la carta robada por la de ese puesto
  | { tipo: 'descartar' }                  // la carta robada, al pozo
  | { tipo: 'mirar'; puesto: number }
  | { tipo: 'espiar'; jugador: Asiento; puesto: number }
  | { tipo: 'intercambiar'; puesto: number; jugador: Asiento; suyo: number }
  | { tipo: 'sinPoder' }
  | { tipo: 'igualar'; puesto: number } | { tipo: 'pasar' };
```

- **`turno`:** `robarMazo`, `cogerPozo` (que hace el cambio en una sola acción) o `cantar`.
- **`robada`:** `cambiar` o `descartar`.
- **`poder`:** si la descartada es del 7 a la Q: `mirar`, `espiar` o `intercambiar`, según la carta, o `sinPoder`. Si no hay ningún objetivo posible, no hay fase de poder.
- **`igualar`:** tras cada carta que va al pozo por `cambiar`, `cogerPozo` o `descartar` (y tras el poder, si lo hubo).
  - Recorre a los jugadores desde quien descartó (`pendientes`).
  - El primero de la lista decide `igualar` o `pasar`.
  - Un acierto deja al mismo jugador decidir otra vez; un error o un pase lo saca de la lista.
  - Solo se ofrece a quien tiene alguna carta en la fila, y no hay fase si la opción está desactivada.
- **Cantar:** guarda quién cantó y los turnos que quedan (los demás jugadores). Cuando llegan a cero, la ronda termina.
- **Mazo vacío:** la ronda termina al acabar el turno en que el mazo queda vacío (por robar o por una carta de castigo). Si al igualar mal ya no queda mazo, no hay carta de castigo.
- **La opción de recordar:** va en la configuración (`recordar`) para que la partida guardada y la sala la conserven, pero el motor no la usa: solo cambia lo que enseña la mesa.

### 3. Puntuación y partida

- **`puntuarRonda(sumas, cantor)`** aplica la regla del libro y devuelve lo que se apunta cada uno. Se guarda en `resultadosRondas` con las filas destapadas.
- **La partida:** son tantas rondas como jugadores.
  - El repartidor rota y empieza el siguiente.
  - `resultado` da como ganadores a los de menos puntos.
  - El fin anticipado usa `'menos'` con el marcador de las rondas jugadas.

### 4. IA

- **Normal (`iaTamalouBasica`):** calcula el valor esperado de cada puesto.
  - **Qué vale cada puesto:** el de la carta si la conoce (o está boca arriba); si no, la media de las cartas que no ha visto (las 52 menos las vistas: las suyas conocidas, las boca arriba, el pozo y la robada).
  - **Su peor puesto:** el de más valor esperado.
  - **Tomar del pozo:** si la carta vale 4 o menos y menos que su peor puesto.
  - **Con la robada:** la cambia por su peor puesto si vale menos que él; si no, la descarta y usa el poder.
  - **Los poderes:**
    - mirar su puesto desconocido;
    - espiar al rival de menor suma estimada;
    - cambiar si gana al menos 3 puntos con una carta conocida de un rival.
  - **Igualar:** solo con cartas propias que conoce.
  - **Cantar:** si su suma estimada (con lo que no conoce a la media) no pasa de 10 y es menor que la estimada de cada rival.
  - **Con una carta con poder:** la cambia solo si gana más de 2 puntos; si no, prefiere usar el poder.
- **Fácil:** `conErrores` sobre la normal, como en los demás juegos.
- **Difícil:** `niveles(base, SIMULABLE)`.
  - Reconstruye las cartas que no conoce (sus puestos ocultos, los de los rivales y el mazo) repartiendo al azar las que no ha visto. Lo que sabe un rival se aproxima con lo público: lo que miró o espió consta en la última acción de cada turno, pero la vista no lo guarda, así que la reconstrucción le da por conocidos sus puestos del centro y los que cambió.
  - Simula hasta el fin de la ronda, que es corta, con la normal.
  - Si la prueba de fuerza lo pide, solo simula las decisiones de la robada y de cantar, como el Continental con los descartes.

### 5. Cliente

- **`MesaTamalou.svelte`:** las filas en abanico alrededor de la mesa, la propia abajo y más grande. Cada carta es una `Carta` boca abajo o boca arriba, con marca de puesto vacío.
- **Mirar y espiar:** la carta se destapa unos segundos con un giro y se vuelve a tapar. Con «recordar las cartas vistas», las conocidas llevan una esquina levantada que deja ver la carta solo al jugador.
- **Al empezar la ronda:** se enseñan unos segundos las 2 cartas del centro.
- **Igualar:** cuando le toca al jugador, su fila se ilumina y aparece el botón «Pasar».
  - Si la IA no tiene nada que igualar, pasa sin pausa.
  - La ventana del jugador solo aparece si tiene cartas en la fila.
- **Lo que hacen los rivales:** un resalte en el puesto mirado, espiado o cambiado, y el texto de la última acción.
- **Resumen y fin:** las filas destapadas con sus sumas y lo que se apunta cada uno; la tabla de rondas en la pantalla de fin, como en el Continental.

## Risks / Trade-offs

- **Igualar pregunta a menudo a la persona:** con 4 jugadores se le pregunta en casi cada descarte.
  - Se mitiga porque pasar es un toque y la IA no espera.
  - La opción se puede desactivar.
- **La memoria de la IA es perfecta:** la normal recuerda todo lo que ha visto, cosa difícil para una persona. La fácil comete errores, y la ayuda «recordar las cartas vistas» equilibra para quien la quiera.
- **El conocimiento de los rivales en la reconstrucción es aproximado:** la IA difícil puede suponer mal lo que sabe un rival. Solo afecta a la calidad de su simulación, no a la legalidad.
- **El nombre:** se usa «Tamalou», el nombre popular. En la guía se dice que en España también se llama «Cabo», sin usar el nombre del juego comercial.
