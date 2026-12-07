## Why

El Continental es el rummy por contratos más jugado en España, y en Chile se juega casi igual con el nombre de Carioca, de los juegos de cartas más populares allí. Abre la tanda de juegos de los libros nuevos (Huéscar lo trae completo) y se apoya en lo que ya tiene la app: las combinaciones con comodines de la Escalera a cuarenta y la mesa de combinaciones.

## What Changes

- Nuevo juego **Continental**, de 2 a 6 jugadores cada uno por su cuenta (4 por defecto), contra la IA y en red.
- **Las cartas:**
  - dos barajas francesas con 4 comodines, o tres con 6 a partir de 5 jugadores;
  - un trío son 3 o más cartas del mismo número;
  - una escalera, 4 o más cartas seguidas del mismo palo;
  - un comodín sustituye a cualquier carta, pero en una escalera no puede haber dos comodines seguidos.
- **Los contratos:** la partida son siete manos, cada una con una bajada obligatoria de dificultad creciente, y se reparte una carta más de las que hacen falta:
  1. dos tríos (7 cartas);
  2. trío y escalera (8);
  3. dos escaleras (9);
  4. tres tríos (10);
  5. dos tríos y escalera (11);
  6. trío y dos escaleras (12);
  7. tres escaleras (13).
- **El turno:**
  - el jugador roba del mazo o se lleva la carta del pozo, y termina descartando;
  - cuando tiene el contrato de la mano, puede **bajarse**;
  - una vez bajado, en sus turnos coloca cartas en cualquier combinación de la mesa, y puede cambiar un comodín de una escalera por la carta que sustituye.
- **Robar de contra:** si el jugador al que le toca no se lleva el descarte, los demás que aún no se han bajado, por orden, pueden comprarlo fuera de turno llevándose además una carta de castigo del mazo. Como mucho tres veces por mano cada uno.
- **Cerrar:** cierra quien se queda sin cartas, descartando la última o colocándolas todas.
- **Puntuación:**
  - los demás se apuntan lo que valen las cartas que tienen en la mano: comodín 50, As 20, figuras 10 y los números su valor;
  - quien se baja y cierra en el mismo turno se apunta −10;
  - tras las siete manos gana quien tiene menos puntos.
- **Opción «Carioca»,** las reglas chilenas:
  - ocho rondas con 12 cartas: dos tríos, trío y escalera, dos escaleras, tres tríos, dos tríos y escalera, trío y dos escaleras, tres escaleras y cuatro tríos;
  - el comodín vale 30;
  - el As no puede ir entre el Rey y el 2;
  - comprar el descarte es igual que robar de contra.
- **Opciones:** el número de jugadores, las reglas (Continental o Carioca), el nivel de la IA y el modo asistido.
- **IA del Continental:**
  - planea el contrato de la mano con las cartas que tiene y decide qué robar, qué comprar de contra (solo si le acerca al contrato) y cuándo bajarse;
  - después coloca todo lo que puede y descarta la carta que más puntos le quita sin romperle nada;
  - la difícil simula el resto de la mano con las cartas ocultas reconstruidas, como en los demás juegos de cartas.
- El servidor de salas admite el Continental como un juego más en red.
- **Cliente:**
  - la mesa de combinaciones con el contrato de la mano a la vista, las bajadas de cada jugador, el pozo y el mazo;
  - el aviso para comprar de contra con la carta y la de castigo;
  - el resumen de cada mano y la pantalla de fin con la tabla de las manos;
  - el Continental en la familia «Combinaciones»;
  - la guía con ejemplos comprobados y su historia;
  - el consejo del modo asistido.
- **Fuera de alcance:**
  - el Supercontinental y las manos extra;
  - mover los comodines entre las escaleras propias (solo se cambian por la carta que sustituyen);
  - cerrar con cartas en la mano;
  - otras variantes regionales del Carioca.

## Capabilities

### New Capabilities
- `juego-continental`: reglas del Continental y del Carioca:
  - cartas y combinaciones;
  - contratos y reparto;
  - turno, bajarse y colocar;
  - robar de contra;
  - cerrar y puntuar;
  - la opción Carioca;
  - vista.

### Modified Capabilities
- `ia-jugadores`: se agrega la IA básica del Continental.
- `niveles-ia`: el Continental entra en los juegos con tres niveles.
- `mesa-cliente`: el menú incluye el Continental con su mesa y su fin de partida.
- `menu-juegos`: el Continental entra en la familia «Combinaciones».

## Impact

- `packages/engine`:
  - **Nuevos:** `juegos/continental.ts`, `juegos/continental-combinaciones.ts` e `ia/continental-basica.ts`, con sus tests y la suite genérica del contrato.
  - **Registro:** en `IAS`, en `red.ts`, en la tabla de niveles y en el fin anticipado (tiene marcador de manos).
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Nuevo:** `mesas/MesaContinental.svelte`, que reutiliza las piezas de `mesas/escaleras/`.
  - **Cambian:** el registro, las opciones y el catálogo; los textos en tres idiomas, la guía y sus ejemplos; la pantalla de fin, los E2E y la ficha de Play.
- No hay dependencias nuevas.
- Se archiva después de `juego-ajedrez`.
