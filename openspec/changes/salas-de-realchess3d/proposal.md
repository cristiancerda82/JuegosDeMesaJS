# Proposal

## Why

RealChess3d, el ajedrez en un cubo de otro repositorio, solo se juega en red con un código que se pasa a mano, de a dos y por Firestore, y el cubo de cuatro ejércitos no se puede jugar en red. El servidor de salas de esta suite ya resuelve lo que le falta (salas con código y enlace, partidas abiertas, jugadores conectados, IA en los asientos libres y reconexión). Sumarle los juegos de RealChess3d es más barato que montar y pagar un segundo servidor en Railway.

## What Changes

- El servidor de salas sirve a **más de una app**. Cada conexión dice de qué app viene: `juegos-de-mesa` (esta suite) o `realchess3d`. Un cliente que no lo dice es `juegos-de-mesa`, así que las apps ya publicadas siguen igual.
- **Vestíbulos separados por app.** La lista de jugadores conectados, las partidas abiertas, las invitaciones y las peticiones de partida solo cruzan entre jugadores de la misma app. Un jugador de cartas no ve a los de RealChess3d ni sus salas, y al revés.
- **Cada app tiene su propio catálogo de juegos en red.** Crear una sala con un juego de otra app MUST rechazarse con un error claro. Los juegos de RealChess3d no aparecen en ninguna pantalla del cliente de esta suite.
- **Nuevo juego en red: el Cubo de RealChess3d.** Tablero de 6 caras, con los tres repartos de su menú: cada uno por su cuenta (4 asientos), 2 contra 2 (4 asientos) y 3 jugadores (3 asientos). También admite las opciones de final, caída del rey y sucesión. La IA de los asientos libres y la que releva a un desconectado es la CPU del propio RealChess3d. Sin reloj en esta entrega.
- **El motor del Cubo se copia con un script.** El repositorio de RealChess3d es privado, así que Railway no podría bajarlo en el build. El script copia `src/board/` desde la carpeta vecina y anota el commit de origen, y un test avisa si la copia quedó vieja. El servidor valida cada jugada con el mismo motor que usa el navegador.
- El despliegue público acepta además el origen de la web de RealChess3d.
- Las variantes del tablero plano de RealChess3d quedan para un change posterior; el adaptador se piensa para admitirlas sin cambiar el protocolo.

## Capabilities

### New Capabilities

- `juegos-de-realchess3d`: los juegos de RealChess3d que el servidor ofrece en red. Por ahora el Cubo, con su configuración, sus asientos por reparto, la validación de jugadas y coronaciones con el motor de RealChess3d, la IA de los asientos libres y el fin de partida con ganador o equipo ganador.

### Modified Capabilities

- `partidas-en-red`: las salas pertenecen a una app. Crear una sala valida el juego contra el catálogo de esa app, las partidas abiertas se filtran por app y los orígenes permitidos del despliegue público incluyen la web de RealChess3d. "Crear salas solo desde la app" sigue valiendo solo para el cliente de esta suite.
- `jugadores-conectados`: la lista de conectados, las invitaciones y las peticiones de partida se limitan a jugadores de la misma app.

## Impact

- **Servidor** (`packages/server`): campo de app en la presencia y al crear una sala, filtros del vestíbulo y validación del juego por app. El protocolo crece de forma compatible: los mensajes sin app se leen como antes.
- **Motor** (`packages/engine`): un adaptador del motor del Cubo al contrato `Juego`, y su IA como `Agente`. El azar de la CPU sale del generador con semilla de la sala, no de `Math.random`. La lista de juegos en red pasa a ser una por app.
- **Código copiado:** `src/board/` de RealChess3d, con el commit de origen anotado. Es JavaScript sin build (ES modules), no importa nada de fuera de su carpeta y Vite lo empaqueta en el build del servidor. No se suma ninguna dependencia ni secreto.
- **Cliente** (`packages/client`): sin cambios visibles. Solo deja de mostrar cualquier juego que no sea de su app.
- **Despliegue:** sumar el origen de la web de RealChess3d (Firebase Hosting) a `ORIGENES` en Railway. El servidor se actualiza antes que el cliente de RealChess3d.
- **Costo:** medido en Node, la CPU del Cubo tarda unos 20 ms por jugada (58 ms la más lenta) y unos 0,8 s por partida entera de cuatro CPUs. Validar y aplicar una jugada tarda 0,2 ms. En Railway eso son centavos al mes: el costo sigue siendo la memoria del servidor, que ya está prendido.
- **Riesgos:** la copia del motor puede quedar vieja respecto de RealChess3d, y entonces el servidor y la web no estarían de acuerdo. El límite de 500 salas y el de conexiones por IP pasan a ser compartidos entre las dos apps.
