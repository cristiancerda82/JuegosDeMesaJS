## Why

El último juego recomendado en la revisión de los libros es el **Crapette** (la «banca rusa»), que «Juegos de cartas» presenta entre los solitarios: es un solitario para dos, en el que cada uno juega con su propia baraja sobre una mesa compartida. Gana quien se queda antes sin cartas en su reserva (la «crapette»), su mazo y su pozo; para ello sube cartas a las ocho bases del centro, del As al Rey, ordena las casillas de la mesa y «carga» al rival con cartas en su crapette y su pozo.

La suite ya tiene los solitarios (bases del As al Rey, columnas que bajan alternando colores) y un juego de pilas a dos con turnos largos, el Spite & Malice, con su mesa de tocar el origen y el destino.

## What Changes

- Nuevo juego **Crapette** para 2 jugadores, contra la IA y en red.
  - **Cartas:** cada uno juega con su propia baraja francesa de 52 cartas.
  - **Reparto:**
    - **Crapette:** 11 cartas, solo la de arriba a la vista.
    - **Casillas:** 4 cartas boca arriba en su lado de la mesa, que forman, con las del rival, las ocho casillas.
    - **Mazo:** el resto; se van volviendo de una en una.
  - **Las bases:** ocho en el centro, compartidas. Cada una se empieza con un As y sube por palo hasta el Rey.
  - **Las casillas:** en ellas se baja alternando colores. Una casilla vacía admite cualquier carta.
  - **Cargar al rival:** en la carta de arriba de su crapette o de su pozo se pone una del mismo palo, un número por encima o por debajo.
  - **El turno:**
    - mover cartas de la crapette, de las casillas y la recién vuelta del mazo;
    - cuando no se quiere o no se puede mover más, se vuelve una carta del mazo y se juega. Si no se juega, va al pozo y el turno pasa al rival;
    - el pozo propio no se juega. Cuando el mazo se acaba, el pozo se vuelve y forma el mazo nuevo.
  - **El orden:**
    - lo que pueda subir a una base tiene que subir antes de nada (el «stop» del libro, que aquí impide la jugada en vez de castigarla);
    - las cartas de la crapette, primero;
    - cada turno tiene un límite de movimientos, para que no se muevan cartas de una casilla a otra sin fin.
  - **Fin:**
    - gana quien se queda sin cartas en la crapette, el mazo y el pozo, y suma las cartas que le quedan al rival;
    - si la partida no avanza (los dos han vuelto el pozo varias veces), gana quien tenga menos cartas.
- **IA del Crapette en los tres niveles:**
  - **Normal:** sube a las bases, juega la crapette (a una base, cargando al rival o a una casilla), carga al rival con lo que puede, libera casillas, y solo después vuelve cartas del mazo.
  - **Fácil:** se equivoca a veces.
  - **Difícil:** simula cada decisión hasta el final del turno siguiente del rival, con las cartas tapadas reconstruidas.
- El servidor de salas admite el Crapette como un juego más en red.
- **Cliente:**
  - el Crapette en el menú (familia «Descarte»);
  - una mesa con las crapettes, los mazos y los pozos de los dos, las ocho bases y las ocho casillas, para jugar tocando el origen y el destino;
  - el fin de partida con las cartas que le quedan a cada uno;
  - la guía con sus ejemplos comprobados con el motor y su historia;
  - el consejo del modo asistido.
- **Fuera de alcance:**
  - el «stop» como castigo: decir «stop» al rival cuando se equivoca. Aquí las jugadas que se salten el orden simplemente no se pueden hacer;
  - las variantes que permiten jugar del pozo propio.

## Capabilities

### New Capabilities
- `juego-crapette`: reglas del Crapette:
  - cartas y reparto;
  - bases y casillas;
  - cargar al rival;
  - turno, mazo y pozo;
  - el orden de las jugadas;
  - fin y puntos;
  - vista del jugador.

### Modified Capabilities
- `ia-jugadores`: se agrega la IA básica del Crapette.
- `niveles-ia`: el Crapette entra en la lista de juegos con tres niveles, con su reconstrucción.
- `mesa-cliente`: el menú incluye el Crapette con su mesa y su fin de partida.
- `menu-juegos`: el Crapette entra en la familia «Descarte».

## Impact

- `packages/engine`:
  - **Nuevos:** `juegos/crapette.ts`, `ia/crapette-basica.ts` e `ia/reconstruir/crapette.ts`, con sus tests y la suite genérica del contrato.
  - **Registro:** en `IAS`, en `red.ts`, en la tabla de niveles y en las pruebas de reconstrucción.
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Nuevo:** `MesaCrapette.svelte`.
  - **Cambian:** el registro de juegos, el catálogo y el modo asistido, los textos y la guía con sus ejemplos, la pantalla de fin y los E2E.
- No hay dependencias nuevas.
- El libro explica el juego de forma algo confusa. Se sigue su reparto (crapette de 10 tapadas y 1 descubierta, 4 cartas por lado) y lo habitual de la banca rusa donde no está claro; el diseño lo detalla.
