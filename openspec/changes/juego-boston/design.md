## Context

«Juegos de cartas» (p. 51) describe el «Boston de Nantes»:
- **Baraja y reparto:** baraja francesa sin comodines y cuatro jugadores. Se reparten 13 cartas a cada uno (tres veces tres y una vez cuatro), y la última se descubre, marca el triunfo y se la queda el que reparte.
- **Orden y boston:** As, Rey, Reina, Jota… La Jota de diamantes, «boston», es la más fuerte, «como el triunfo decimocuarto», por encima incluso del As de triunfo. Si el triunfo es diamantes, lo es la Jota de corazones.
- **El plato:** de 20 fichas; el que reparte pone 8 y cada uno de los demás, 4.
- **Declaraciones:**
  - **Paso.**
  - **Pido:** al menos 5 bazas.
  - **Sostengo:** quien lo dice se hace compañero del que pidió, y entre los dos deben hacer 8.
  - **Independencia:** anula todo lo anterior; 8 bazas él solo.
  - Si todos pasan, el que reparte vuelve a repartir.
- **Bazas:** sale «la mano»; hay que seguir el palo, y quien no lo tiene no está obligado a echar triunfo. Gana la carta más alta.
- **Liquidación:**
  - **Pido:** quien cumple gana el plato y cobra una ficha de cada jugador por cada baza de más. Si no cumple, dobla el plato y da una ficha a cada jugador por cada baza de menos.
  - **Sostengo:** igual, con 8 bazas entre los dos.
  - **Independencia:** si cumple, gana el plato y cada jugador le da 10 fichas; si no, dobla el plato y da 10 fichas a cada jugador.
  - **Capote (13 bazas):** se cobran 16 fichas de cada jugador.

Núñez Elvira (p. 239) da el mismo Boston de «Independencia» y «Sostén», con otra liquidación y sin obligación de seguir el palo. Se sigue «Juegos de cartas».

La suite ya tiene:
- el Whist (`whist.ts`): 13 cartas, triunfo de la última carta del repartidor, `ganadoraWhist`, la vista con las cartas jugadas y los palos que no siguió cada uno, su IA y su reconstrucción;
- la mesa de bazas (`MesaBazas`) con la carta del triunfo a la vista y los botones de acciones;
- la carta que cambia de palo del Euchre (el bower izquierdo).

## Goals / Non-Goals

**Goals:**
- El Boston de Nantes de «Juegos de cartas» con la IA de los tres niveles, en red y con su mesa.

**Non-Goals:**
- La variante de Núñez sin obligación de seguir el palo ni su liquidación.
- Honores, remuneración de bazas y otras declaraciones de otros Boston (misère, etc.).
- Una segunda vuelta de declaraciones: cada jugador habla una vez.

## Decisions

### 1. Cartas (`juegos/boston.ts`)
- **El boston:** la Jota de diamantes, o la de corazones si el triunfo es diamantes. `paloBoston(c, triunfo)` es el palo efectivo: el del triunfo para el boston y el suyo para las demás.
- **Rango:** el boston, 15; el As, 14; después del Rey al 2.
- **`ganadoraBoston(mesa, triunfo)`:** el triunfo más alto (contando el boston) o, sin triunfos, la más alta del palo efectivo de salida.
- **Obligación:** seguir el palo efectivo de salida si se tiene; si no, cualquier carta.

### 2. Estado y acciones
- **Config:** `{ manos: 4 | 8 | 12 }`, las manos jugadas de la partida (las que se vuelven a repartir porque todos pasan no cuentan); por defecto, 8.
- **Repartidor:** el primero es el asiento 3, así habla primero el 0; en cada mano jugada pasa al siguiente.
- **Fases:**
  - `hablar`: `{ tipo: 'paso' | 'pido' | 'sostengo' | 'independencia' }`. Cada uno habla una vez, desde la izquierda del que reparte:
    - sin declaración: paso, pido o independencia;
    - con un pido sin sostén: paso, sostengo o independencia;
    - con pido y sostén: paso o independencia;
    - con independencia: solo paso.
  - `bazas`: `{ tipo: 'jugar'; carta }`.
- **Contrato:** `{ tipo: 'pido'; declarante; sosten: Asiento | null } | { tipo: 'independencia'; declarante }`. El bando son el declarante y, si lo hay, el sostén; los demás defienden.
- **Si todos pasan:** se vuelve a repartir con el mismo repartidor, sin tocar el plato.
- **Plato y fichas:**
  - `saldos` por jugador, que empiezan en 0;
  - al empezar un plato nuevo (cuando está vacío), el que reparte pone 8 y los demás 4.
- **Liquidación** (`b` son las bazas del bando, `n` las que pide: 5 con pido solo, 8 con sostén o independencia):
  - **Cumple (`b ≥ n`):** el bando se lleva el plato; con dos socios, mitad cada uno, y la ficha impar al declarante. Además, cada defensor paga a cada uno del bando: 16 con capote (13 bazas); si no, 10 con independencia, o una por baza de más con pido o sostén.
  - **No cumple:** el bando pone en el plato otras tantas fichas como tiene (lo dobla), repartidas como arriba, y cada uno del bando paga a cada defensor 10 con independencia, o una por baza que le falte.
- **Fin:** tras `config.manos` manos jugadas, gana quien tiene más fichas (empatan los que tienen las mismas). Lo que queda en el plato no se reparte: es el bote que nadie ganó.
- **Vista:**
  - la mano propia, cuántas cartas tienen los demás y la carta del triunfo mientras el que reparte no la juegue;
  - lo que ha dicho cada uno y el contrato;
  - la baza en curso, la última, las cartas jugadas y los palos que no siguió cada uno;
  - las bazas, el plato, los saldos, el número de mano y los resultados de las manos.

### 3. IAs
- **Normal (`ia/boston-basica.ts`):**
  - **Bazas esperadas:**
    - el boston, 1; el As de triunfo, 1; el Rey de triunfo con otro triunfo, 0,8; la Reina con dos más, 0,5;
    - cada triunfo más allá del cuarto, 0,8;
    - cada As de otro palo, 0,9; cada Rey acompañado de otro palo, 0,4.
  - **Hablar:**
    - independencia con 8 o más;
    - si no hay declaración, pido con 5 o más;
    - sostengo con 3,5 o más si hay un pido sin sostén;
    - si no, paso.
  - **Jugar:** como la del Whist, con los de su bando como compañeros (todos los defensores lo son entre sí).
- **Difícil (`ia/reconstruir/boston.ts`):**
  - **Reconstrucción:** como la del Whist, con los palos efectivos que no siguió cada uno y la carta del triunfo en la mano del que reparte mientras no la juegue.
  - **Valoración:** las fichas que gana en la mano menos la media de los demás, más `bonoPartida`.
- **Mediciones** (partidas de 4 manos, uno contra tres; ganar es acabar con más fichas):

  | Duelo | Partidas ganadas |
  |---|---|
  | Azar contra el azar | 49 de 200 |
  | Normal contra el azar | 156 de 200 |
  | Normal contra la normal | 55 de 200 |
  | Difícil contra la normal | 166 de 200, con 167 ms como máximo por decisión |

  La difícil usa 80 simulaciones por decisión (12 reconstrucciones); donde más gana es al hablar, porque prueba cada declaración con la mano entera.

### 4. Cliente
- **`MesaBoston.svelte`:** sobre `MesaBazas`:
  - **Info:** el triunfo, el boston, el contrato, el plato y tus fichas.
  - **Junto a cada jugador:** lo que dijo, sus bazas, si reparte y si está en el bando.
  - **Botones:** «Paso», «Pido», «Sostengo», «Independencia» cuando le toca hablar.
  - **Avisos:** si todos pasan, que se vuelve a repartir.
- **`ResumenBoston.svelte`:** el contrato, las bazas del bando, si cumplió, lo que cobra o paga cada uno, el plato y los saldos.
- **Fin:** el resumen de la última mano y la clasificación por fichas.
- **Menú:** familia «Bazas con contrato o subasta», con 17 juegos; opción de manos.
- **Guía:**
  - ejemplos comprobados con el motor: la baza del libro, en que el boston gana a la Reina de triunfo, y la liquidación de un pido con bazas de más;
  - la historia.

## Risks / Trade-offs

- **Dos libros, dos reglas** → se sigue «Juegos de cartas», que da la liquidación completa y obliga a seguir el palo (lo normal en un whist).
- **Partidas sin contrato** → si todos pasan se vuelve a repartir; con cuatro jugadores es raro que pase muchas veces seguidas, y la IA normal pide con manos medianas.
- **El plato que crece** → al doblarse con cada fallo puede llegar a ser grande; es el atractivo del juego y lo que el libro describe.
