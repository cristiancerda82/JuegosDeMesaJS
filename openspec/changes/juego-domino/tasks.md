## 1. Dominó: reglas (engine)

- [x] 1.1 Definir `ConfigDomino`, `FichaDomino`, `EstadoDomino`, `AccionDomino` y `VistaDomino`, el reparto con pozo y la salida
- [x] 1.2 Implementar poner, robar y pasar, `noTiene`, el dominó, el cierre, los puntos, la mano siguiente, `finAnticipado`, `vistaDe` y `resultado`
- [x] 1.3 Tests de todos los escenarios de `specs/juego-domino` y la suite genérica del contrato; exportar desde `index.ts`

## 2. IA del Dominó (engine)

- [x] 2.1 Implementar `iaDominoBasica` con su puntuación de jugadas
- [x] 2.2 Implementar la reconstrucción con `noTiene` y `SIMULABLE_DOMINO`; registrar los tres niveles en `IAS`, en la tabla de niveles y en las pruebas de reconstrucción
- [x] 2.3 Tests de la IA:
  - suelta el doble y ahoga al rival;
  - es reproducible y rápida;
  - partidas entre niveles;
  - contra el azar;
  - normal contra fácil;
  - difícil contra normal.
- [x] 2.4 Añadir el Dominó a `red.ts`

## 3. Cliente: Dominó

- [x] 3.1 Crear `tablero/FichaDomino.svelte` y la miniatura del Dominó en el catálogo (familia «Tablero»)
- [x] 3.2 Registrarlo:
  - en `juegos.ts`, `IdJuego` y `partida.ts`;
  - sus opciones (jugadores y puntos);
  - el consejo del modo asistido y su regla en `temas.ts`.
- [x] 3.3 Crear `MesaDomino.svelte`:
  - la línea en serpiente;
  - la mano con las fichas jugables;
  - elegir el extremo;
  - robar y pasar;
  - los rivales con sus fichas;
  - el pozo, el marcador y los avisos;
  - el resumen de la mano y la pantalla de fin.
- [x] 3.4 Textos en español, inglés y portugués: interfaz, opciones, guía «¿Cómo se juega al Dominó?» con sus ejemplos comprobados y «Un poco de historia», y asistido
- [x] 3.5 Subir el número de juegos en `docs/ficha-play.md`

## 4. Verificación

- [x] 4.1 E2E:
  - el Dominó en la familia «Tablero»;
  - poner una ficha;
  - elegir el extremo;
  - robar en la partida a 2;
  - una mano completa con su resumen;
  - retomar;
  - 360 × 640;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E), la comprobación de tipos, svelte-check, el lint, el formato y `openspec validate --strict`
