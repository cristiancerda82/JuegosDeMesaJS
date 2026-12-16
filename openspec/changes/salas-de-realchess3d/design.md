# Design

## Context

El servidor de salas (`packages/server`) toma los juegos de `JUEGOS_EN_RED` (`packages/engine/src/red.ts`). Esa tabla tiene una entrada por cada `IdJuegoRed` y la comparten el servidor y el cliente: `App.svelte` y `PantallaRed.svelte` la importan, y `esJuegoEnRed` decide qué ids acepta el protocolo. El vestíbulo (`vestibulo.ts`) es uno solo: lista a todos los presentes y todas las salas abiertas.

RealChess3d es una web en JavaScript sin build. Su motor del cubo (`src/board/`, unas 4000 líneas en ES modules) no importa nada de fuera de su carpeta ni toca el DOM. `jugar()` devuelve una partida nueva sin modificar la anterior, y su CPU (`cpu.js`) elige una jugada en unos 20 ms. El repositorio es privado. Ver proposal.md para el porqué.

## Goals / Non-Goals

**Goals:**
- Que el cliente de esta suite no cambie de comportamiento, ni su bundle, por los juegos de RealChess3d.
- Que los clientes ya publicados sigan funcionando con el servidor nuevo sin actualizarse.
- Que el servidor valide el Cubo con el mismo código que juega en la web de RealChess3d.

**Non-Goals:**
- Las variantes del tablero plano de RealChess3d (otro change, sobre este mismo adaptador).
- Reloj, pausas y terminar antes por votación en el Cubo.
- Cuentas de usuario, persistencia de salas o salas entre apps.

## Decisions

### 1. Catálogo por app en el servidor, no en el motor compartido
Se agrega `CATALOGOS: Record<IdApp, Record<string, JuegoEnRed>>` en el servidor, con `juegos-de-mesa → JUEGOS_EN_RED` y `realchess3d → { cubo }`. La entrada del Cubo vive en `packages/server/src/realchess3d/`, no en `packages/engine`.
- *Por qué:* `packages/engine` lo importa el cliente. Si el Cubo entrara ahí, el bundle del cliente arrastraría 4000 líneas que nunca usa, y `esJuegoEnRed('cubo')` pasaría a ser verdadero en el cliente.
- *Alternativa descartada:* sumar `cubo` a `IDS_JUEGOS_EN_RED` y filtrarlo en el cliente, que es frágil: basta un `esJuegoEnRed` olvidado.

### 2. El campo `app` es opcional y por defecto `juegos-de-mesa`
`crear`, `unirse`, `volver` y `presencia` aceptan `app?: IdApp`. La validación de `crear` pasa de `esJuegoEnRed(juego)` a "el juego está en el catálogo de la app", y el tipo del campo `juego` del protocolo se ensancha a `string`, validado contra el catálogo. `Sala` guarda su app. `unirse` y `volver` comparan la app de la sala con la del mensaje y, si no coincide, responden `sin-sala`: no se revela que la sala existe. El vestíbulo guarda la app de cada presente. `#seVen` exige la misma app, y `salasAbiertas` se filtra por la app de quien recibe la lista.
- *Por qué:* no hacen falta códigos de error ni textos nuevos, que en esta suite obligarían a traducir a tres idiomas. Los clientes viejos no mandan `app` y siguen viendo exactamente lo mismo.

### 3. Estado del adaptador: la partida del motor, más la última acción y la cuenta
`crear(config, semilla)` devuelve `{ partida, ultima: null, n: 0, config }`. `transicion` aplica `jugar` o `coronar` del motor y guarda `ultima` y `n + 1`. `vistaDe` devuelve `{ partida, ultima, n }` para cualquier asiento: no hay información oculta.
- *Por qué la última acción:* RealChess3d redibuja las piezas comparando identidades de objeto (`sincronizarMallas`). Si cada mensaje reemplazara la partida entera, el navegador redibujaría todas las mallas en cada turno. Con `ultima`, el navegador aplica esa acción con su propio motor y conserva las identidades. La `partida` completa solo se usa al entrar, al reconectar o si las cuentas no cuadran.
- *Alternativa descartada:* mandar solo el registro de jugadas y que el navegador lo reproduzca entero. Rehacer 60 jugadas de alcances en cada reconexión es lento en un móvil.

### 4. Acciones serializables por casillas
`{ tipo: 'mover', desde: casilla, hasta: casilla }` y `{ tipo: 'coronar', pieza: TIPO }`. `desde` es la casilla apoyada de la pieza (`casillaDe`). `accionesLegales` recorre las piezas que mueve el bando en turno (`mueve`) con `jugablesDe`, o devuelve las coronaciones de `CORONACIONES` si `partida.coronando` no es nulo. `transicion` busca la pieza con `piezaEn` y llama a `jugar` sin volver a validar, porque el servidor ya comprobó que la acción está entre las legales.

### 5. Asientos por bando
`bandosDe(reparto)` de `configuracion.js` da el orden: el asiento `i` lleva `bandosDe(reparto)[i]`. El asiento que actúa es el del bando en `partida.turno`. Los equipos del reparto salen de la misma configuración que usa el menú local, así que el Cubo en red no define reglas propias.

### 6. IA: un agente sobre `elegirJugada`
El agente recibe la vista y las legales, llama a `elegirJugada(partida, { azar })` con `azar` sacado del `Generador` de la sala, y traduce la jugada a la acción `mover`. Para coronar usa `elegirCoronacion()`. Los niveles `facil`, `normal` y `dificil` apuntan al mismo agente.

### 7. Copia del motor con script
`scripts/copiar-realchess3d.mjs` copia `../RealChess3d/src/board/*.js` a `packages/server/src/realchess3d/board/` y escribe `ORIGEN.json` con el commit (`git rev-parse HEAD` de esa carpeta) y la fecha. Un test de Vitest:
- si existe `../RealChess3d`, compara archivo por archivo y falla con "vuelve a copiar con `pnpm copiar:realchess3d`";
- si no existe (CI, Railway), se salta.

Los saltos de línea no cuentan: en el disco de RealChess3d hay archivos con CRLF y otros con LF, aunque en su repositorio todos son LF. Por eso el script guarda la copia con LF y el test compara sin tener en cuenta los saltos de línea. `ORIGEN.json` anota además si `src/board` tenía cambios sin commit al copiar.

Los `.js` copiados entran en el build de Vite del servidor tal cual. Se excluyen de ESLint y Prettier: son código de otro repositorio y no se editan acá.
- *Alternativas descartadas:* dependencia de git (repo privado, haría falta un token en Railway), submódulo (mismo problema de credenciales) y hacer público el repositorio (decisión del usuario).

## Risks / Trade-offs

- [La copia queda vieja: la web juega con reglas nuevas y el servidor con las viejas] → El test de comparación falla en local. Además, el orden de despliegue es fijo: primero se copia y se despliega el servidor, después la web.
- [Un cliente de esta suite manda `app: 'realchess3d'` a mano] → Solo vería salas y jugadores de esa app. No gana nada ni rompe nada.
- [El límite de 500 salas y el de 20 conexiones por IP son compartidos] → Con el uso actual sobra. Si un día falta, se separan por app sin cambiar el protocolo.
- [La CPU del Cubo bloquea el event loop] → Tarda 20 ms de media y 58 ms como máximo medido, en el turno de una sala. Es aceptable; si crece, se pasa a un `worker_thread`.

## Migration Plan

1. Mergear y desplegar el servidor en Railway: los clientes viejos no notan nada.
2. Sumar el origen de la web de RealChess3d (`https://realchess3d-e4183.web.app` y `https://realchess3d-e4183.firebaseapp.com`) a `ORIGENES` en Railway.
3. Después, desplegar la web de RealChess3d (change `jugar-en-red-con-salas`).

**Vuelta atrás:** volver a desplegar la imagen anterior. Las salas viven en memoria, así que no hay datos que migrar.
