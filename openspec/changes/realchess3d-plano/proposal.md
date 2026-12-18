# Proposal

## Why

RealChess3d retira su online con Firestore y la cuenta de Google, y quiere jugar en red todas las variantes de su tablero plano: 85 variantes, de 2 a 5 jugadores. Es el change `variantes-planas-en-red` de ese repositorio. El servidor de salas ya tiene el Cubo de RealChess3d; le falta el tablero plano.

## What Changes

- **Un juego nuevo, `plano`, en el catálogo de RealChess3d.** La configuración dice la variante (`{ variante, faltante? }`). El juego usa una copia del tablero plano de RealChess3d (`src/plano`, con todas sus variantes y su módulo de acciones). Hay un asiento por bando, y la IA es la misma CPU de RealChess3d. Queda fuera Ajedrez Kung Fu, que va en tiempo real.
- **El azar de las variantes es reproducible.** Mientras el motor o la CPU trabajan, `Math.random` saca sus números del generador de la partida o de la IA.
- **Las salas abiertas de RealChess3d mandan su configuración**, para que la web diga qué variante se juega. Las de juegos-de-mesa no cambian.
- `pnpm copiar:realchess3d` copia también `src/plano`, con sus subcarpetas. La copia queda fuera de ESLint y Prettier, como la del cubo.

## Capabilities

### Modified Capabilities

- `juegos-de-realchess3d`: suma el tablero plano.

## Impact

- **Código nuevo:**
  - `packages/server/src/realchess3d/plano.ts`;
  - `motor-plano.js` y `motor-plano.d.ts`;
  - la copia de `plano/`;
  - `test/plano.test.ts`.
- **Cambia:** `catalogos.ts`, `protocolo.ts` (`IDS_JUEGOS_DE_APP` y `SalaAbierta.config`), `sala.ts` (la configuración de las salas abiertas de RealChess3d) y el test de la copia.
- **Despliegue:** antes que la web de RealChess3d. Cada cambio de reglas en `RealChess3d/src/plano` exige volver a copiar y desplegar el servidor.
