# Tasks

## 1. Copia del motor de RealChess3d

- [ ] 1.1 Escribir `scripts/copiar-realchess3d.mjs` y el script `pnpm copiar:realchess3d`: copia `../RealChess3d/src/board/*.js` a `packages/server/src/realchess3d/board/` y escribe `ORIGEN.json` con el commit y la fecha. Se verifica corriéndolo y viendo los 9 archivos y el commit actual de RealChess3d en `ORIGEN.json`
- [ ] 1.2 Excluir `packages/server/src/realchess3d/board/` de ESLint y Prettier. Se verifica con `pnpm lint` y `pnpm format:check` en verde con la copia presente
- [ ] 1.3 Test de Vitest que compara la copia con `../RealChess3d/src/board/` y se salta si esa carpeta no existe. Se verifica que pasa recién copiado y falla con el mensaje "vuelve a copiar" al tocar un byte de la copia

## 2. Adaptador del Cubo al contrato `Juego`

- [ ] 2.1 Declarar el módulo JS copiado para TypeScript (un `.d.ts` mínimo de lo que usa el adaptador) y comprobar que `pnpm --filter @juegos/server check` pasa
- [ ] 2.2 `realchess3d/cubo.ts`: la configuración (reparto, final, caída y sucesión, con los valores de siempre si faltan), su validación con `config-invalida` y `crear` con los asientos de `bandosDe`. Tests: los tres repartos dan 4, 4 y 3 asientos en el orden de la rueda, y un reparto inexistente se rechaza
- [ ] 2.3 `accionesLegales` y `transicion` con las acciones `mover` y `coronar` (decisión 4 del design). Tests: fuera de turno no hay acciones; mientras alguien corona solo hay coronaciones y solo para ese asiento; una jugada legal cambia el turno igual que `jugar()` del motor
- [ ] 2.4 `vistaDe` con `{ partida, ultima, n }` y `resultado` con los ganadores por bando o por equipo, y empate si no hay ganador. Tests: la vista sobrevive a `JSON.parse(JSON.stringify(...))`; en `DOS_CONTRA_DOS` el equipo ganador da dos asientos ganadores
- [ ] 2.5 Agente de IA sobre `elegirJugada` y `elegirCoronacion`, con el azar del `Generador` y los tres niveles apuntando al mismo agente. Test: dos partidas de 4 IAs con la misma semilla terminan con las mismas jugadas
- [ ] 2.6 Test de reglas: una partida entera de 4 IAs en el adaptador termina en la misma posición que las mismas jugadas aplicadas directamente con el motor copiado

## 3. Salas y vestíbulo por app

- [ ] 3.1 Protocolo: tipo `IdApp` (`juegos-de-mesa` | `realchess3d`), campo `app` opcional en `crear`, `unirse`, `volver` y `presencia`, y `juego` validado contra el catálogo de la app. Tests de `protocolo.ts`: un mensaje sin `app` se lee como `juegos-de-mesa` y un `app` desconocido es `mensaje-invalido`
- [ ] 3.2 `CATALOGOS` por app en el servidor; `crear` rechaza con `juego-desconocido` un juego de otra app; `Sala` guarda su app. Tests: crear `cubo` sin `app` falla; crear `cubo` con `app: 'realchess3d'` funciona; crear Brisca sin `app` sigue funcionando
- [ ] 3.3 `unirse` y `volver` con el código de una sala de otra app responden `sin-sala`. Test con una sala de Escoba y un cliente `realchess3d`
- [ ] 3.4 Vestíbulo: guardar la app de cada presente, `#seVen` exige la misma app, y `salasAbiertas` se filtra por la app de quien recibe. Tests: dos presentes de apps distintas no se ven; una invitación cruzada da `jugador-no-disponible`; la sala `cubo` abierta solo le llega a los de `realchess3d`
- [ ] 3.5 Comprobar que el cliente de esta suite no cambia: no importa nada de `packages/server/src/realchess3d/`, `pnpm --filter @juegos/client build` da un bundle sin código del cubo, y los E2E de red existentes pasan

## 4. Verificación y despliegue

- [ ] 4.1 Prueba de punta a punta en local: el servidor con `pnpm servidor` y un script WebSocket que crea una sala `cubo` con `app: 'realchess3d'`, la empieza, juega una jugada de Hueso y recibe las de las tres IAs. Se verifica que la partida avanza hasta que vuelve a tocarle a Hueso
- [ ] 4.2 `pnpm test`, `pnpm lint`, `pnpm format:check`, la comprobación de tipos de los paquetes y `openspec validate --strict` en verde
- [ ] 4.3 Desplegar en Railway y sumar los orígenes de la web de RealChess3d a `ORIGENES`. Se verifica que `GET /salud` responde 200 y que una conexión desde `https://realchess3d-e4183.web.app` se acepta

## Workflow follow-up

- Cada cambio de reglas en `RealChess3d/src/board/` exige volver a correr `pnpm copiar:realchess3d` y desplegar el servidor antes que la web.
- Archivar este change después de que `jugar-en-red-con-salas` (RealChess3d) esté en producción.
