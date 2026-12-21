## 1. Motor de las Damas

- [x] 1.1 `juegos/damas.ts`:
  - `VarianteDamas` con `'brasilena'` y `'rusa'`, y la tabla `REGLAS_DAMAS` (lado, filas, peón que captura hacia atrás, mayoría con calidad, por cantidad o libre, coronación al paso);
  - `ladoDamas`, las filas iniciales, `jugadasDamas` y `aplicarDamas` leyendo la tabla;
  - la dama que cae solo donde sigue capturando, si puede;
  - el peón ruso que corona al llegar a la última fila en mitad de la captura y sigue como dama;
  - la validación de `crear` con los cuatro valores.
- [x] 1.2 Tests:
  - los escenarios nuevos y modificados de `specs/juego-damas`;
  - la suite del contrato también con las brasileñas y las rusas;
  - con la misma semilla, las partidas de españolas e internacionales son las de antes;
  - una propiedad con fast-check: en posiciones al azar de españolas e internacionales, las jugadas legales son las mismas que con el generador anterior (copiado en el test);
  - otra: en las rusas, toda jugada legal es una captura completa (desde su casilla final la pieza ya no puede seguir capturando) cuando hay capturas.

## 2. IA

- [x] 2.1 `ia/damas-basica.ts`: el valor de la dama según el lado del tablero.
- [x] 2.2 Tests de la IA:
  - contra el azar en las brasileñas y en las rusas;
  - las entradas «Damas brasileñas» y «Damas rusas» en la tabla de niveles;
  - difícil contra normal con `FUERZA=1`, a solas, en las dos variantes.

## 3. Cliente

- [x] 3.1 Opciones: «Brasileñas (8 × 8)» y «Rusas (8 × 8)» en «Variante», también en red; «brasileñas», «rusas» y «shashki» (con las formas en inglés y portugués) en el buscador del catálogo; la descripción del menú con las cuatro variantes.
- [x] 3.2 `MesaDamas.svelte`:
  - el nombre de la variante cuando no son las españolas;
  - la elección del recorrido cuando varias jugadas de la pieza acaban en la misma casilla, con «Cancelar».
- [x] 3.3 Textos en español, inglés y portugués:
  - las opciones, los nombres en la mesa y la elección del recorrido;
  - la sección «Brasileñas y rusas» de la guía con su ejemplo comprobado con el motor (coronación al paso en las rusas frente a las brasileñas), y lo que dicen la guía y el asistente de las variantes al día.

## 4. Verificación

- [x] 4.1 E2E en `damas.spec.ts`:
  - elegir las rusas: el nombre y el tablero de 8 × 8 con 12 piezas;
  - una partida de brasileñas o rusas hasta el final con la IA;
  - la elección entre dos recorridos (con una posición preparada, o en un test del componente si el E2E no puede llegar a ella);
  - buscar «shashki»;
  - la guía;
  - una sala en red con las rusas.
- [x] 4.2 Ejecutar:
  - todos los tests: motor, servidor y cliente;
  - los E2E de las Damas, del menú y de los otros juegos de tablero;
  - la comprobación de tipos, svelte-check, el lint y el formato;
  - `openspec validate`.
