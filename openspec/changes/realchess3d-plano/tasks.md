# Tasks

## 1. Copia y juego

- [x] 1.1 `pnpm copiar:realchess3d` copia también `src/plano` con sus subcarpetas; copia fuera de ESLint y Prettier
- [x] 1.2 `plano.ts`: configuración, asientos, acciones legales, transición con el azar de la partida, vista sin la definición del tablero, resultado y la CPU de RealChess3d
- [x] 1.3 `plano` en el catálogo y en `IDS_JUEGOS_DE_APP`; configuración en las salas abiertas de RealChess3d

## 2. Verificación y despliegue

- [x] 2.1 `test/plano.test.ts` y el test de la copia; `pnpm test` del servidor, `tsc`, ESLint y Prettier en verde
- [x] 2.2 Dos navegadores con la web de RealChess3d contra el servidor local: Ajedrez Clásico y Chaturaji en red
- [ ] 2.3 Desplegar en Railway antes que la web de RealChess3d
