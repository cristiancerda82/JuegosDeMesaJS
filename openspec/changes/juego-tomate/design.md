## Context

- **Lo nuevo:**
  - El Tomate es un Julepe de 3 cartas sin descarte general, con dos reglas propias: quien da puede tomar la muestra a ciegas, y si juega uno solo, los que pasaron pueden tomar la baceta.
  - La muestra no es una carta de la mano de quien da, como en el Julepe, sino la siguiente del mazo.
- **Lo que se reutiliza:**
  - de `motor/bazas`: `cartasObligadas`, `cartaGanadora`, `paloDe`;
  - del Julepe: la estructura del estado (plato, fichas, eliminados, resultados por mano), la estimación de bazas `bazasEsperadas`, la reconstrucción con fallos `fallosJulepe` y `repartirConFallos`;
  - en el cliente, la mesa y el resumen del Julepe.
- **La fuente:** el Tomate de Fournier («Juegos de naipes», Heraclio Fournier). Las reglas se cuentan con nuestras palabras.

## Goals / Non-Goals

**Goals:**
- El Tomate de Fournier con sus dos formas de jugar la baceta.
- Reutilizar todo lo posible del Julepe, en el motor, la IA y el cliente.

**Non-Goals:**
- Las reservas separadas del plato, el Tomate a la ciega y más de 6 jugadores.

## Decisions

### 1. Estado, fases y acciones

```ts
type FaseTomate = 'muestra' | 'descartar' | 'decidir' | 'baceta' | 'jugar';
type AccionTomate =
  | { tipo: 'tomarMuestra' } | { tipo: 'mirar' }
  | { tipo: 'descartar'; carta: IdCarta }
  | { tipo: 'jugar' } | { tipo: 'pasar' }
  | { tipo: 'tomarBaceta' } | { tipo: 'dejarBaceta' }
  | { tipo: 'carta'; carta: IdCarta };
```

- **El estado:** el del Julepe sin `cambios` ni `defiende`, con `muestra: IdCarta | null` (la carta boca arriba, `null` si la tomó quien da), `tomoMuestra: boolean`, `baceta: Asiento | null` (quien la tomó) y `descartada: IdCarta | null`.
- **Las fases:**
  1. `muestra`: solo quien da, antes de ver sus cartas (su vista enseña solo la muestra);
  2. `descartar`: solo si la tomó, una carta de sus 4;
  3. `decidir`: desde la mano hasta quien da, que no puede pasar si tomó la muestra;
  4. `baceta`: si juega uno solo, los que pasaron desde la mano, hasta que uno la toma;
  5. `jugar`: 3 bazas.
- **Por qué `tomarMuestra` y `mirar` son acciones:** así quien da decide antes de ver sus cartas, como en el libro y como `bailar` y `mirar` en el Julepe.
- **Tomar la baceta:** la mano de quien la toma pasa a ser las 3 primeras del mazo, y queda marcado como que juega.

### 2. Cobro

- `valorBaza = floor(platoMano / 3)`, con `platoMano` el plato al repartir; las bazas de la baceta para la mesa no cobran.
- **El tomate:** lo paga quien jugó con 0 bazas, o con menos de 2 si tomó la muestra, salvo quien tomó la baceta para la mesa. Paga `min(platoMano, fichas)` al plato.
- **Nadie juega:** el plato se queda entero. **Nadie toma la baceta:** quien juega solo cobra el plato entero.
- Como el plato empieza en 3 y los tomates pagan el plato entero, casi siempre es múltiplo de 3; si no, lo que sobra al dividir se queda en el plato, como en el Julepe.

### 3. Partida

- 30 fichas por jugador, 6, 12 o 20 manos, eliminados con 0 fichas; `resultado` y `finAnticipado` como el Julepe.
- **La configuración:** `{ jugadores: 3–6, manos: 6 | 12 | 20, baceta: 'mesa' | 'propia' }`, por defecto `{ 5, 12, 'mesa' }`.

### 4. IA

- **Normal (`iaTomateBasica`):** las reglas de la spec `ia-jugadores`. Juega si `bazasEsperadas(mano, triunfo, rivales) ≥ 0.6`, el umbral para esperar una baza de 3. En las bazas sigue la táctica del Julepe (`cartaParaJugar`), que se exporta para compartirla.
- **Difícil:** `niveles(iaTomateBasica, SIMULABLE_TOMATE)`. La reconstrucción reparte al azar las cartas no vistas a las manos ajenas, el mazo y la descartada, respetando los fallos vistos en las bazas, como la del Julepe. La muestra, si sigue en la mesa, no se reparte.
- **Fácil:** `conErrores(iaTomateBasica, ERRORES_FACIL)`.
- **La prueba de fuerza:** la difícil gana a la normal en menos de 250 ms por jugada.

### 5. Cliente

- **`MesaTomate.svelte`:** parte de `MesaJulepe.svelte`, con:
  - la muestra al lado del mazo;
  - los botones «Tomo la muestra» / «Miro mis cartas», «Juego» / «Paso» y «Tomo la baceta» / «No la tomo»;
  - el descarte de una carta tocándola;
  - la etiqueta de quien tomó la baceta;
  - el resumen con los tomates.
- **La guía:** ejemplos comprobados con el motor: el cobro de una mano (2, 1 y 0 bazas con un plato de 9) y una baza en la que hay que fallar con triunfo.

## Risks / Trade-offs

- **[Manos sin jugar]** → con 3 cartas, muchos pasan; si no juega nadie, el plato crece y la mano siguiente vale más. Es lo que busca el juego.
- **[La baceta para la mesa favorece al que pasa]** → no arriesga nada, así que siempre conviene tomarla; por eso la IA la toma siempre en esa forma, y el libro la presenta así para que nadie se lleve el plato sin competencia.
- **[Más de 6 jugadores]** → el libro admite hasta 13, pero la mesa del Julepe está pensada para 6; se deja para más adelante.
