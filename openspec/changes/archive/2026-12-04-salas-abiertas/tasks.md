## 1. Servidor

- [x] 1.1 `sala.ts`: `ESPERA_INICIO_MS`, arranque solo al vencer, `empiezaEnMs` en el mensaje `sala`; tests.
- [x] 1.2 `protocolo.ts`: `SalaAbierta` y `salas` en `presentes`.
- [x] 1.3 `vestibulo.ts` y `servidor.ts`: la lista de salas abiertas, difundida cuando una sala cambia; tests.

## 2. Cliente

- [x] 2.1 `SalaEspera`: cuenta atrás y «Invitar jugadores».
- [x] 2.2 `App.svelte`: la sala propia sigue viva en «Jugar en red» y se pasa a la mesa cuando empieza.
- [x] 2.3 `PantallaRed`: «Tu sala» en el bloque de crear, con los jugadores, los que faltan, la cuenta atrás y «Volver a la sala»; «Invitar» envía a la sala propia sin elegir juego.
- [x] 2.4 Partidas abiertas con «Unirme».
- [x] 2.5 Textos en español, inglés y portugués.

## 3. Pruebas

- [x] 3.1 E2E:
  - la sala muestra la cuenta atrás y empieza sola;
  - el anfitrión vuelve a «Jugar en red», ve su sala e invita sin elegir juego;
  - un jugador de la web se une desde «Partidas abiertas».
- [x] 3.2 Verificación completa: tests del motor, del servidor y del cliente, Playwright entero, tsc, svelte-check, eslint, prettier y `openspec validate --strict`.

## 4. Publicación

- [x] 4.1 Push (Railway se despliega solo) y AAB nuevo.
- [x] 4.2 Revisión del usuario con dos dispositivos.
