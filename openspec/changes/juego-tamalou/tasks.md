## 1. Tamalou: reglas (engine)

- [x] 1.1 `tamalou.ts`:
  - configuración (jugadores, igualar);
  - reparto y las 2 cartas del centro conocidas;
  - puestos con quién los conoce;
  - fases (turno, robada, poder, igualar);
  - robar, tomar del pozo y cantar;
  - los poderes (mirar, espiar, intercambiar);
  - igualar con acierto y con castigo;
  - fin de ronda (cantar y mazo vacío);
  - `puntuarRonda`;
  - rondas y repartidor;
  - `vistaDe`, `resultado` y `finAnticipado`.
- [x] 1.2 Tests de todos los escenarios de `specs/juego-tamalou`, la suite genérica del contrato con el oráculo de cartas ocultas, y la exportación desde `index.ts`

## 2. IA del Tamalou (engine)

- [x] 2.1 `iaTamalouBasica`:
  - valor esperado de cada puesto;
  - tomar del pozo o robar;
  - cambiar o descartar la robada;
  - los poderes;
  - igualar con cartas conocidas;
  - cantar.
- [x] 2.2 Reconstrucción y `SIMULABLE_TAMALOU`, y los niveles con `niveles(base, SIMULABLE)`; registro en `IAS`, `red.ts`, la tabla de niveles y el fin anticipado
- [x] 2.3 Tests de la IA:
  - cambia la carta alta;
  - no iguala a ciegas;
  - canta con una suma baja;
  - es reproducible y rápida;
  - contra el azar;
  - entre niveles;
  - difícil contra normal (prueba de fuerza, ejecutada sola).

## 3. Cliente: Tamalou

- [x] 3.1 Registrarlo:
  - en `juegos.ts`, `IdJuego` y `partida.ts`;
  - sus opciones (jugadores, igualar, recordar las cartas vistas);
  - el catálogo en «Descarte»;
  - el consejo del modo asistido y su regla en `temas.ts`.
- [x] 3.2 Crear `MesaTamalou.svelte`:
  - las filas;
  - el pozo, el mazo y la carta robada;
  - robar, tomar del pozo y cantar;
  - cambiar y descartar;
  - los poderes tocando las cartas, con la carta vista un momento;
  - las 2 del centro al empezar;
  - la ventana de igualar;
  - el resalte de lo que hacen los rivales;
  - el resumen de cada ronda con las filas destapadas;
  - la pantalla de fin con la tabla de rondas.
- [x] 3.3 Textos en español, inglés y portugués:
  - interfaz y opciones;
  - la guía «¿Cómo se juega al Tamalou?» con sus ejemplos comprobados con el motor (los poderes y la puntuación) y «Un poco de historia»;
  - el modo asistido.
- [x] 3.4 Subir el número de juegos en `docs/ficha-play.md`

## 4. Verificación

- [x] 4.1 E2E:
  - el Tamalou en «Descarte»;
  - ver las 2 del centro;
  - robar y cambiar;
  - tomar del pozo;
  - usar un poder;
  - igualar;
  - cantar y el resumen de la ronda;
  - una partida completa a 2;
  - retomar;
  - 360 × 640;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E afectados), la comprobación de tipos, svelte-check, el lint, el formato, la prueba de fuerza y `openspec validate --strict`
