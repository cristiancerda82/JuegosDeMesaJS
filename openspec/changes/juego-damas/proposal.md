## Why

Las Damas son el juego de tablero más jugado después del Ajedrez y el último de esta tanda. Traen lo que falta antes del Ajedrez: un tablero de casillas claras y oscuras, piezas que se mueven de una casilla a otra, capturas obligatorias en cadena y la coronación. La versión por defecto es la española, la que se juega en España y gran parte de Latinoamérica, con las internacionales de 10 × 10 como opción.

## What Changes

- Nuevo juego **Damas** para 2 jugadores, contra la IA y en red, con dos variantes:
  - **Españolas (por defecto):**
    - 8 × 8 y 12 piezas cada uno en las casillas oscuras;
    - los peones mueven y capturan solo hacia delante, en diagonal;
    - la dama vuela: mueve y captura a cualquier distancia en diagonal.
  - **Internacionales:**
    - 10 × 10 y 20 piezas cada uno;
    - los peones capturan también hacia atrás;
    - la dama vuela.
- **Reglas comunes:**
  - empiezan las blancas;
  - capturar es obligatorio, y se puede encadenar saltos en la misma jugada;
  - hay que elegir la captura que más piezas se lleva (y, en las españolas, a igualdad, la que más damas se lleva);
  - las piezas capturadas se retiran al terminar la jugada y no se puede saltar dos veces la misma;
  - un peón que termina su jugada en la última fila corona: pasa a ser dama.
- **Fin:**
  - pierde quien se queda sin piezas o sin jugadas;
  - son tablas tras 50 jugadas seguidas (de los dos) sin capturas ni movimientos de peón.
- **Opciones:** la variante, quién lleva las blancas (el jugador, la IA o al azar), el nivel de la IA y el modo asistido.
- **IA de las Damas** con la búsqueda alfa-beta: valora el material (la dama vale bastante más que el peón), el avance de los peones y el centro, y prueba primero las capturas; más hondo en el nivel difícil, y con errores en el fácil.
- El servidor de salas admite las Damas como un juego más en red.
- **Cliente:**
  - el `Tablero` gana el estilo de casillas claras y oscuras, y la `Ficha` una corona para las damas;
  - **Mesa:**
    - se toca la pieza y después su destino;
    - una jugada con varios saltos se hace en un solo toque al destino final y se ve el recorrido;
    - el recuento de piezas;
    - los avisos;
  - las Damas en la familia «Tablero», con su miniatura;
  - la guía con ejemplos comprobados y su historia;
  - el consejo del modo asistido.
- **Fuera de alcance:**
  - otras variantes (brasileñas, rusas, inglesas sin dama voladora);
  - las tablas por repetición;
  - el reloj.

## Capabilities

### New Capabilities
- `juego-damas`: reglas de las Damas:
  - tablero y piezas;
  - mover;
  - capturas obligatorias y en cadena;
  - ley de la mayoría;
  - coronación;
  - fin y tablas;
  - vista.

### Modified Capabilities
- `ia-jugadores`: se agrega la IA básica de las Damas.
- `niveles-ia`: las Damas entran en los juegos con tres niveles por búsqueda.
- `mesa-cliente`: el menú incluye las Damas con su mesa y su fin de partida.
- `menu-juegos`: las Damas entran en la familia «Tablero».

## Impact

- `packages/engine`:
  - **Nuevos:** `juegos/damas.ts` e `ia/damas-basica.ts`, con sus tests y la suite genérica del contrato.
  - **Registro:** en `IAS`, en `red.ts` y en la tabla de niveles.
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Nuevo:** `mesas/MesaDamas.svelte`.
  - **Cambian:**
    - `Tablero` (estilo de casillas claras y oscuras) y `Ficha` (corona);
    - las miniaturas y el catálogo;
    - el registro y las opciones;
    - los textos en tres idiomas, la guía y sus ejemplos;
    - la pantalla de fin, los E2E y la ficha de Play.
- No hay dependencias nuevas.
- Se archiva después de `juego-molino`.
