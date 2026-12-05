## Why

La Generala es el juego de dados más popular de Argentina, Uruguay y Chile, y el siguiente de la vía de tablero y dados. Trae lo que aún no tiene la suite: dados que se tiran con la semilla del motor, guardar dados entre tiradas y una hoja de puntos por jugador. Con ella, la familia «Dados» abre un tipo de juego en el que la IA tiene que calcular probabilidades en lugar de leer cartas.

## What Changes

- Nuevo juego **Generala**, con 5 dados, de 2 a 4 jugadores, contra la IA y en red.
  - **El turno:** se tiran los 5 dados hasta 3 veces. Entre tiradas, el jugador guarda los dados que quiera y vuelve a tirar los demás. Después de cualquier tirada, y siempre tras la tercera, apunta el resultado en una casilla libre de su hoja.
  - **Las casillas:**
    - del 1 al 6: la suma de los dados de ese número;
    - **escalera** (1-2-3-4-5 o 2-3-4-5-6): 20 puntos;
    - **full** (tres iguales y dos iguales): 30 puntos;
    - **póker** (cuatro iguales): 40 puntos;
    - **generala** (cinco iguales): 50 puntos;
    - **doble generala:** 100 puntos, solo si la generala ya está apuntada con sus 50.
  - **Jugada servida:** si la escalera, el full o el póker salen en la primera tirada del turno, valen 5 más. Una generala servida gana la partida en el acto; es una opción, activada por defecto.
  - **Tachar:** si los dados no valen para ninguna casilla libre, o no conviene, se apuntan 0 en la que se elija.
  - **Fin:** la partida dura 11 vueltas, hasta que todos llenan su hoja. Gana quien suma más puntos.
- **IA de la Generala en los tres niveles:**
  - **Normal:**
    - guarda los dados del número que más se repite, o la escalera si la tiene casi hecha;
    - apunta en la casilla que más le rinde frente a lo que suele valer;
    - si tiene que tachar, tacha la que menos pierde.
  - **Fácil:** se equivoca a veces.
  - **Difícil:** prueba cada opción simulando las tiradas que faltan con dados al azar, y se queda con la que mejor sale de media.
- El servidor de salas admite la Generala como un juego más en red.
- **Cliente:**
  - una familia nueva, **«Dados»**, con la Generala y su miniatura de dados;
  - un dado dibujado por la app;
  - **Mesa:**
    - los 5 dados, que se tocan para guardarlos o soltarlos;
    - el botón de tirar, con las tiradas que quedan;
    - la hoja de puntos de todos, con los puntos que daría cada casilla libre;
  - la pantalla de fin con la hoja final;
  - la guía con ejemplos comprobados y su historia;
  - el consejo del modo asistido.
- **Fuera de alcance:**
  - las variantes regionales de puntos (escalera de 25, full de 35);
  - la escalera 3-4-5-6-1;
  - más de 4 jugadores.

## Capabilities

### New Capabilities
- `juego-generala`: reglas de la Generala:
  - tiradas y dados guardados;
  - casillas y puntos;
  - jugadas servidas y generala servida;
  - tachar;
  - fin de la partida;
  - vista del jugador.

### Modified Capabilities
- `ia-jugadores`: se agrega la IA básica de la Generala.
- `niveles-ia`: la Generala entra en la lista de juegos con tres niveles; su nivel difícil simula las tiradas que faltan.
- `mesa-cliente`: el menú incluye la Generala con su mesa y su fin de partida; el menú compacto pasa a diez familias.
- `menu-juegos`: la familia nueva «Dados», con la Generala.

## Impact

- `packages/engine`:
  - **Nuevos:** `juegos/generala.ts`, `ia/generala-basica.ts` e `ia/reconstruir/generala.ts`, con sus tests y la suite genérica del contrato.
  - **Registro:** en `IAS`, en `red.ts` y en la tabla de niveles.
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Nuevos:** `tablero/Dado.svelte` y `mesas/MesaGenerala.svelte`.
  - **Cambian:**
    - el catálogo, con la familia «Dados», su color y su miniatura;
    - el registro de juegos, las opciones y el modo asistido;
    - los textos en tres idiomas, la guía y sus ejemplos;
    - la pantalla de fin, los E2E y la ficha de Play.
- No hay dependencias nuevas.
- Se apoya en `base-tablero` y `juego-domino`; se archiva después de ellos.
- Nombre: «Generala» en los tres idiomas. No se usa «Yahtzee», que es una marca registrada.
