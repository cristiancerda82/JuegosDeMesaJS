## Context

- **Guiñote de la suite** (`juegos/guinote.ts`): de 2 con robo o de 4 en parejas. Su estado está hecho para dos bandos: tuplas de puntos `[number, number]`, mazo y muestra, y los cantes solo mientras queda mazo.
- **Tute de 3** (`juegos/tute.ts`): ya es el Tute arrastrado, con el reparto de 13 y el pinte, el cambio del pinte durante la primera baza, las obligaciones desde el principio, las cuarenta antes que las veinte y el contrafallo como opción. Tiene una IA básica (`ia/tute-basica.ts`) y la difícil por simulación.
- **Lo que pide el Guiñote arrastrado:** las reglas del Tute arrastrado, con los valores del Guiñote (`VALORES_GUINOTE`) y la Sota en lugar del Caballo en los cantes, para 3, 4 o 5 jugadores, cada uno por su cuenta.

## Goals / Non-Goals

**Goals:**
- El arrastrado de 3, 4 y 5 como modalidad del Guiñote, contra la IA (tres niveles) y en red.
- No cambiar nada de lo que se ve del Guiñote clásico ni del Tute: sus tests deben pasar igual.

**Non-Goals:**
- El Tute arrastrado de 4 o 5 jugadores; el Tute de 4 sigue siendo en parejas.
- El cobro con plato de Fournier: la partida se juega a la meta de tantos acumulados del Guiñote.
- El jugador que da y no juega en la mesa de cuatro del Tute arrastrado de Fournier.

## Decisions

### Un motor propio del arrastrado, en el que delega el Guiñote
- **`juegos/guinote-arrastrado.ts`:** motor nuevo para 3 a 5 jugadores, con sus tipos (`EstadoGuinoteArrastrado`, `VistaGuinoteArrastrado`, `AccionGuinoteArrastrado`). Usa las piezas comunes de `motor/bazas` (`cartaGanadora`, `cartasObligadas`, `cartaDeCambio`) con `VALORES_GUINOTE`.
- **Delegación:** el `Juego` `guinote` mira `config.modalidad`. Con `arrastrado` delega en ese motor `crear`, `accionesLegales`, `transicion`, `vistaDe`, `resultado` y `asientos`. Los tipos del Guiñote pasan a ser uniones: `ConfigGuinote` con `modalidad?: 'clasico' | 'arrastrado'` y `jugadores: 2 | 3 | 4 | 5`, y el estado, la vista y la acción del clásico o del arrastrado. La modalidad está en la config del estado y de la vista, así que se distingue sin campos nuevos.
- **Alternativas descartadas:**
  - Generalizar el estado del Guiñote clásico: sus tuplas de dos bandos, el robo y los cantes con mazo lo complican todo, y su IA y su mesa dependen de ellas.
  - Generalizar el motor del Tute: el Tute de 4 es en parejas y su partida es al mejor de N; mezclar las dos cosas arriesga el Tute, que acaba de cambiar con el habanero.
  - Un juego aparte en el menú: el plan acordado con el usuario es hacer las variantes como opciones.

### Reglas
- **Reparto:** `repartir` en una sola tanda: 13 con 3 (y el pinte), 10 con 4 y 8 con 5. Con 4 y 5, el triunfo es el palo de la última carta, que es del que reparte; la vista la enseña mientras siga en su mano, como en el Guiñote de 4 (`cartaTriunfo`).
- **Cambio del pinte con 3:** en la primera baza, antes de echar su carta, con la regla del Tute de 3 (el 7, o el 2 si el pinte es un 7 o menor).
- **Obligaciones:** `cartasObligadas` sin compañero y con el contrafallo (`sobrefalloLibre`) como opción, igual que en el Tute de 3.
- **Cantes:**
  - acciones `cantar` (palo) y `cantarTute`, legales para quien ganó la última baza, en su turno y antes de salir;
  - un cante por baza ganada, y si tiene las cuarenta sin cantar solo puede cantar las cuarenta;
  - el tute cierra la mano y termina la partida con ese jugador como ganador.
- **Partida:** los tantos se acumulan; con alguien en la meta al cerrar la mano, gana el único máximo y, si hay empate arriba, se reparte otra. Un tope de 30 manos evita una partida infinita por empates repetidos; al llegar a él con empate arriba, la partida termina en empate.

### IA
- **Básica:** un módulo propio, `ia/guinote-arrastrado-basica.ts`, para no tocar la IA del Tute. Reutiliza la elección de carta común de las bazas (`cartaParaSalir` y `cartaParaResponder` con `VALORES_GUINOTE` y sin compañero) y le añade lo propio: canta el tute y las parejas, cambia el pinte con el criterio del Tute de 3, guarda el Rey y la Sota de las parejas que puede cantar, arrastra con el triunfo más alto si tiene 3 o más triunfos, sale con una carta de puntos que ya manda y gana con una carta maestra si los que faltan no pueden fallar. Con el Tute de 3 tal cual, contra el azar quedaba por debajo de lo exigido con 4 y 5 jugadores.
- **Agente del Guiñote:** `ia/guinote-juego.ts` decide con la del clásico o la del arrastrado según la modalidad de la vista, y su `SIMULABLE` hace lo mismo; las reconstrucciones y el presupuesto son los del clásico, para que su difícil decida igual que antes.
- **Difícil:** `niveles(base, SIMULABLE_GUINOTE_ARRASTRADO)` con una reconstrucción que reparte las cartas no vistas respetando los fallos vistos, el pinte y la carta del que reparte.
- **El agente del Guiñote:** decide según la modalidad de la vista, el clásico o el arrastrado, en los tres niveles.
- **Prueba de fuerza:** con 3 jugadores, en la tabla de niveles.

### Cliente
- **`MesaGuinoteArrastrado.svelte`:**
  - `MesaBazas` con los rivales numerados, el triunfo y el pinte o la carta del que reparte;
  - los botones de cambiar el pinte, cantar y cantar el tute;
  - el aviso de cada cante y su resumen de mano.
- **`PantallaPartida` y `Fin`:** eligen la mesa y el fin según la modalidad.
- **Opciones:** «Modalidad» y, con el arrastrado, jugadores 3/4/5 y el contrafallo; las opciones del clásico solo con el clásico. Al enviar, el clásico conserva su config de siempre, sin la modalidad si es la de por defecto, para no cambiar las salas.

## Risks / Trade-offs

- **[La unión de tipos del Guiñote toca la IA, la mesa y las sesiones]** → La mesa y la IA del clásico reciben solo vistas del clásico: se separan en `PantallaPartida` y en el agente, y el compilador obliga a cubrir los dos casos.
- **[Con 5 jugadores la mesa va justa en 360 px]** → `MesaBazas` ya admite 6 jugadores (Burro); el E2E lo comprueba a 360 px.
- **[La IA del Tute no esté pensada para 4 o 5 rivales]** → Las pruebas contra el azar y entre IAs con 4 y 5 jugadores lo comprueban; si no basta, se ajustan sus umbrales por número de jugadores.
