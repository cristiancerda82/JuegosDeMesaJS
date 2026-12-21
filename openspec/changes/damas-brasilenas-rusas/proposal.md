## Why

Las damas brasileñas y las rusas son, con las internacionales, las variantes más jugadas fuera de España: las brasileñas son las internacionales en un tablero de 8 × 8, y las rusas (shashki) cambian la captura y la coronación. Son la última variante de la tanda de tablero. Como usan el mismo tablero y las mismas piezas que las españolas, basta con dos valores más de la opción «Variante» de las Damas, igual que el 960 en el Ajedrez y el Nackgammon en el Backgammon.

El usuario decidió:
- las tablas con la misma regla de 50 jugadas para las cuatro variantes, sin las cuentas oficiales de cada una ni los finales de 3 damas contra 1;
- las IA de siempre. Hay que medir que la difícil siga ganando a la normal en las dos variantes nuevas.

## What Changes

- **La opción «Variante» de las Damas:** Españolas (por defecto, como hasta ahora), Internacionales, Brasileñas o Rusas.
- **Brasileñas:** 8 × 8 con 12 piezas cada uno en sus tres primeras filas, y las reglas de las internacionales:
  - el peón captura también hacia atrás;
  - la dama es voladora;
  - hay que elegir una de las capturas que más piezas se llevan, sin preferencia por las damas;
  - un peón que pasa por la última fila en mitad de una captura y sigue saltando no corona.
- **Rusas:** el mismo tablero y las mismas piezas, con el peón que captura hacia atrás y la dama voladora, y además:
  - capturar es obligatorio, pero se puede elegir cualquier captura, aunque se lleve menos piezas;
  - una vez empezada, la captura sigue mientras se pueda; si la dama puede caer en varias casillas tras un salto y desde alguna sigue capturando, tiene que caer en una de esas;
  - un peón que llega a la última fila en mitad de una captura corona en el acto y sigue saltando como dama.
- **Las demás reglas no cambian:** empiezan las blancas, la opción de quién las lleva, pierde quien no tiene piezas o jugadas, y las tablas tras 50 jugadas seguidas sin capturas ni movimientos de peón.
- **IA:** la básica y la difícil juegan también las dos variantes nuevas, sin cambios en su valoración.
- **Cliente:**
  - los dos valores nuevos en la opción, también en red;
  - el nombre de la variante en la mesa;
  - cuando dos capturas de la misma pieza terminan en la misma casilla, la mesa pregunta por cuál de los recorridos (puede pasar en las cuatro variantes y es más frecuente en las rusas);
  - el buscador encuentra las Damas por «brasileñas», «rusas» y «shashki»;
  - la guía de las Damas tiene una sección de las brasileñas y las rusas con un ejemplo comprobado de la coronación en mitad de una captura;
  - textos en español, inglés y portugués.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `juego-damas`: las dos variantes nuevas en el tablero, las capturas y la coronación.
- `ia-jugadores`: la IA básica de las Damas juega las cuatro variantes.
- `mesa-cliente`: la opción, el nombre de la variante en la mesa y la elección del recorrido.

## Impact

- `packages/engine/src/juegos/damas.ts`: `VarianteDamas` con `'brasilena'` y `'rusa'`, el lado y las filas del tablero, la captura libre de las rusas, la dama que sigue capturando y la coronación en mitad de la captura.
- `packages/engine/src/ia/damas-basica.ts`: el valor de la dama según el tablero, no según la variante.
- Tests de la IA: las dos variantes en la tabla de niveles y en la prueba de fuerza.
- **Cliente:** `Opciones.svelte`, `MesaDamas.svelte`, `catalogo.ts`, los textos de las Damas, su guía y sus ejemplos.
- **Compatibilidad:** las partidas guardadas y las salas de españolas e internacionales no cambian.
- **Despliegue:** el servidor de Railway debe actualizarse antes que el cliente.
