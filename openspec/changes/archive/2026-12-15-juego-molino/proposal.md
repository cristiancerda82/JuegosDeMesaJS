## Why

El Molino (el «nueve hombres» o «tres en raya grande») es uno de los juegos de tablero más antiguos que se conocen, y el cuarto de la tanda. Su tablero no es una rejilla, sino tres cuadrados unidos por líneas, y su partida tiene fases (poner, mover y volar). Obliga a dibujar un tablero de puntos y líneas y a manejar jugadas en dos pasos (mover y, si se hace molino, quitar), que también tendrán las Damas.

## What Changes

- Nuevo juego **Molino** para 2 jugadores, contra la IA y en red:
  - **Tablero:** 24 puntos en tres cuadrados concéntricos unidos por los puntos medios de sus lados. Cada jugador tiene 9 fichas.
  - **Fase de poner:** por turnos, cada uno pone una ficha en un punto libre, hasta poner las 9.
  - **Fase de mover:** después, cada uno mueve una ficha suya a un punto vecino libre siguiendo las líneas.
  - **Volar:** cuando a un jugador le quedan 3 fichas, puede mover cualquiera de ellas a cualquier punto libre. Es una opción, activada por defecto.
  - **Molino:** quien forma tres fichas suyas en línea (un molino) quita una ficha del rival que no esté en un molino. Si todas lo están, puede quitar cualquiera.
  - **Fin:**
    - pierde quien se queda con 2 fichas o no puede mover;
    - la partida es tablas si pasan 50 jugadas de mover sin que nadie haga molino.
  - **Opciones:** quién empieza (el jugador, la IA o al azar), volar con 3 fichas, el nivel de la IA y el modo asistido.
- **IA del Molino** con la búsqueda alfa-beta: valora las fichas, los molinos, los molinos a medio hacer y la movilidad, y busca más hondo en el nivel difícil; en el nivel fácil se equivoca a veces.
- El servidor de salas admite el Molino como un juego más en red.
- **Cliente:**
  - **Un `TableroMolino`:** el dibujo de los tres cuadrados con sus 24 puntos, que se tocan para poner, para elegir una ficha y su destino, y para quitar.
  - **La mesa:**
    - las fichas que le quedan por poner a cada uno;
    - la fase;
    - el aviso de molino;
    - las fichas quitadas.
  - **En la suite:**
    - el Molino en la familia «Tablero», con su miniatura;
    - la guía con ejemplos comprobados y su historia;
    - el consejo del modo asistido.
- **Fuera de alcance:**
  - las variantes de seis o doce fichas;
  - las diagonales;
  - las tablas por repetición de posición.

## Capabilities

### New Capabilities
- `juego-molino`: reglas del Molino:
  - tablero y fichas;
  - poner, mover y volar;
  - molino y quitar;
  - fin y tablas;
  - vista.

### Modified Capabilities
- `ia-jugadores`: se agrega la IA básica del Molino.
- `niveles-ia`: el Molino entra en los juegos con tres niveles por búsqueda.
- `mesa-cliente`: el menú incluye el Molino con su mesa y su fin de partida.
- `menu-juegos`: el Molino entra en la familia «Tablero».

## Impact

- `packages/engine`:
  - **Nuevos:** `juegos/molino.ts` e `ia/molino-basica.ts`, con sus tests y la suite genérica del contrato.
  - **Registro:** en `IAS`, en `red.ts` y en la tabla de niveles.
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Nuevos:** `tablero/TableroMolino.svelte` y `mesas/MesaMolino.svelte`.
  - **Cambian:**
    - las miniaturas y el catálogo;
    - el registro y las opciones;
    - los textos en tres idiomas, la guía y sus ejemplos;
    - la pantalla de fin, los E2E y la ficha de Play.
- No hay dependencias nuevas.
- Se archiva después de `juego-reversi`.
