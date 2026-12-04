## 1. Servidor

- [x] 1.1 `protocolo.ts`: mensajes `presencia` (con los silenciados), `ausencia`, `invitar`, `pedir` y `responder`, `peticion` en `crear`, y del servidor `presentes`, `aviso`, `aviso-cerrado`, `respuesta` y `entra`; errores nuevos.
- [x] 1.2 `vestibulo.ts`, puro, con tests:
  - presentes y estados;
  - avisos con caducidad de 60 s;
  - una pendiente por pareja;
  - 5 avisos por minuto;
  - silenciados;
  - como mucho 200 presentes.
- [x] 1.3 Filtro de nombres ofensivos (es, en, pt) con tests.
- [x] 1.4 `servidor.ts`: conectar el vestíbulo; al crear una sala o unirse, fuera de la lista. La lista se difunde en cada cambio, con el tope de 200 presentes; agruparla por segundos queda para cuando haga falta.

## 2. Cliente

- [x] 2.1 `ClienteRed`: conexión al abrir «Jugar en red», presencia y lista en vivo.
- [x] 2.2 `PantallaRed`: lista de jugadores, «Invitar» (app) y «Pedir partida» (web, a jugadores de la app), interruptor «Aparecer en la lista», silenciar.
- [x] 2.3 Invitar: elegir juego y opciones, crear la sala y enviar la invitación; ver la respuesta.
- [x] 2.4 Aviso global de invitación o petición con «Aceptar» y «Rechazar» y su cuenta atrás; al aceptar una petición, crear la sala con las opciones por defecto.
- [x] 2.5 Silenciados en `localStorage`.
- [x] 2.6 Textos en español, inglés y portugués; política de privacidad.

## 3. Pruebas

- [x] 3.1 E2E con dos navegadores: lista en vivo; invitación aceptada y rechazada; petición desde la web aceptada; silenciar; aparecer en la lista.
- [x] 3.2 Verificación completa: tests del servidor y del cliente, Playwright entero, tsc, svelte-check, eslint, prettier y `openspec validate --strict`.

## 4. Publicación

- [x] 4.1 Redesplegar el servidor en Railway antes de publicar los clientes.
- [x] 4.2 AAB nuevo.
- [ ] 4.3 Revisión del usuario con dos dispositivos.
