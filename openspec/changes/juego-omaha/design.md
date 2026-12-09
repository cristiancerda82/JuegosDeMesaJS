## Context

- **Lo que se reutiliza:** el Texas Hold'em de la suite (`juegos/holdem.ts`) ya tiene todo el torneo:
  - las ciegas y el botón;
  - las cuatro rondas y las subidas mínimas;
  - los all-in cortos que no reabren;
  - los botes secundarios, el showdown, la eliminación y la vista.
- **Lo que cambia en el Omaha:**
  - el número de cartas propias;
  - cómo se forma la mejor mano;
  - el tope de cada subida con el límite del bote.
- **La fuente:** el Omaha del libro de Huéscar. Las reglas se cuentan con nuestras palabras.

## Goals / Non-Goals

**Goals:**
- Un Omaha que comparta con el Texas Hold'em todo lo que es igual, sin duplicar la máquina de apuestas.
- El Texas Hold'em sigue igual: sus tests, sus partidas guardadas y su comportamiento no cambian.

**Non-Goals:**
- El límite fijo, el Hi-Lo y las variantes de 5 o 6 cartas.

## Decisions

### 1. El Texas Hold'em con unas reglas

```ts
interface ReglasComunes {
  readonly cartasPropias: 2 | 4;
  /** La mejor mano con las propias y las comunes. */
  mejorMano(propias: readonly IdCarta[], comunes: readonly IdCarta[]): ManoPoker;
  /** El tope de una subida, como cantidad total en la ronda, o `null` sin límite. */
  readonly limiteBote: boolean;
}
function juegoDeComunes<C>(id, reglas: (config: C) => ReglasComunes, ...): Juego<C, EstadoHoldem, ...>;
```

- **`holdem.ts`:** la lógica actual pasa a `juegoDeComunes`. `holdem` queda como `juegoDeComunes('holdem', () => REGLAS_HOLDEM)`, con 2 cartas, `mejorManoPoker` de las 7 y sin límite.
- **`omaha.ts`:** `juegoDeComunes('omaha', (c) => ({ cartasPropias: 4, mejorMano: mejorManoOmaha, limiteBote: c.limite === 'bote' }))`.
- **Los tipos:** el estado, las acciones, la vista y los resultados son los del Texas Hold'em. Así la mesa, el resumen y la IA pueden compartirse.
- **Por qué no una opción del Texas Hold'em:** el Omaha es un juego propio en el menú, con su guía, su consejo y sus niveles de IA.

### 2. La mejor mano del Omaha

```ts
function mejorManoOmaha(propias: readonly IdCarta[], comunes: readonly IdCarta[]): ManoPoker;
```

- **Las combinaciones:** las 6 parejas de propias por los 10 tríos de comunes son 60 manos de cinco, y se queda la de más valor (`valorMano5`).
- **Antes del river,** con 3 o 4 comunes, se usan los tríos posibles. Solo hace falta para la IA y la vista: el showdown es siempre con 5.
- **`ManoEnsenadaHoldem.jugada`:** ya lleva las cinco cartas de la jugada; el cliente marca de ellas las propias.

### 3. Límite del bote

- **La subida máxima:** `aIgualar + (botes + apuestas de la ronda + aIgualar)`, como cantidad total en la ronda: `apuestaMaxima + boteTrasIgualar`, sin pasar de las fichas del jugador.
- **Las acciones:** `accionesLegales` enumera las subidas `subir{hasta}` desde la mínima del Texas Hold'em hasta ese tope.
- **Si el tope es menor que la mínima** (no pasa con ciegas normales), solo se puede igualar o ir con todo.

### 4. IA

- **Normal (`iaOmahaBasica`):** reglas de la spec `ia-jugadores`.
  - **Preflop:** una puntuación de las 4 cartas, con:
    - la mejor pareja;
    - las cartas altas;
    - las conexiones (huecos pequeños entre los rangos);
    - el número de palos con dos cartas.
  - **Postflop:** la categoría de `mejorManoOmaha` y los proyectos con dos propias, que son cuatro de color o de escalera usando exactamente dos.
  - Reutiliza `subirA`, `igualarOPasar` y `pasarORetirarse` de `holdem-basica.ts`, que se exportan.
- **Difícil:** la equity del Texas Hold'em, parametrizada con las cartas propias y la función de mejor mano. Para que quepa en el tiempo:
  - las cinco cartas se valoran con `valorCincoRapido`, la versión numérica del Póker chino;
  - las simulaciones bajan a 150 después del flop y a 80 antes.
- **Fácil:** `conErrores(iaOmahaBasica, ERRORES_FACIL)`. Aquí los errores sí cuentan, porque cada acción es una apuesta.
- **La prueba de fuerza:** la difícil gana a la normal en menos de 250 ms por jugada.

### 5. Cliente

- **`MesaHoldem.svelte`** se usa también para el Omaha:
  - el número de cartas propias sale de la vista;
  - los atajos de subir se limitan a la subida máxima legal, que ya viene en las acciones legales.
- **`ResumenHoldem.svelte`** resalta las cartas de la mano que forman la jugada (las que están en `jugada`) cuando son menos que todas las propias.
- **El registro:** un `DEF_OMAHA` con la misma pausa que el Texas Hold'em.

## Risks / Trade-offs

- **[Generalizar el Texas Hold'em]** → los tests del Texas Hold'em, su contrato y sus E2E se pasan antes y después del cambio, y las partidas guardadas siguen valiendo, porque el estado no cambia.
- **[El tiempo de la difícil]** → 60 manos de cinco por jugador y simulación; se mide con un perfil antes de la prueba de fuerza.
