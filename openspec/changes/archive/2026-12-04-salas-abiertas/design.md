## Context

- `Sala` es pura y recibe la hora en cada llamada. Su `proximoDespertar` y su `despertar` ya llevan la reserva de asientos antes de empezar.
- El vestíbulo (`vestibulo.ts`) difunde `presentes` a los jugadores de «Jugar en red».
- En el cliente, `App.svelte` cierra el `ClienteRed` de la sala al salir de la pantalla `espera`. El vestíbulo es otra conexión, abierta mientras se está en `red` u `opcionesRed`.

## Goals / Non-Goals

**Goals:**

- una espera corta y con fin;
- invitar sin elegir el juego otra vez;
- que cualquiera vea y entre en las salas abiertas.

**Non-Goals:**

- salas privadas fuera de la lista: todas las que esperan son públicas, como pidió el usuario;
- elegir la duración de la espera;
- reservar asientos a los invitados.

## Decisions

1. **`Sala.empiezaEn`:** la hora de creación más `ESPERA_INICIO_MS` (60 000).
   - `proximoDespertar` la incluye antes de empezar; al vencer, `despertar` crea la partida (`#nuevaPartida`), como `empezar`.
   - El mensaje `sala` lleva `empiezaEnMs` (`null` una vez empezada).
   - Si el anfitrión está desconectado al vencer, la partida empieza igual. Su asiento sigue reservado y la IA lo releva como a cualquier desconectado.
2. **Salas abiertas en el vestíbulo:**
   - `Vestibulo` recibe una dependencia `salasAbiertas(): SalaAbierta[]`, con el código, el juego, el anfitrión, los ocupados, los asientos y los ms que quedan, y la manda como `salas` dentro de `presentes`.
   - `servidor.ts` llama a `vestibulo.refrescar()` cada vez que una sala cambia (en `reprogramar`), al crearla y al borrarla.
3. **La sala propia en el cliente:**
   - `App.svelte` guarda `salaPropia: ClienteRed | null`. «Invitar jugadores» pasa a `red` sin cerrar el cliente. «Salir de la sala» o volver al menú lo cierran.
   - Un `$effect` pasa a la mesa cuando `salaPropia.sala.empezada`, con la misma lógica que la pantalla `espera`.
   - `PantallaRed` recibe `salaPropia` y muestra «Tu sala» en el bloque de crear, en el recuadro que marcó el usuario, con el botón «Volver a la sala».
   - Con sala propia, «Invitar» envía `invitar` por la conexión de la sala y no abre la elección de juego.
4. **Partidas abiertas:** una sección en `ListaConectados` o junto a ella, con la cuenta atrás local desde `quedanMs` y «Unirme», que llama a `unirse(codigo)`. La sala propia no sale en la lista de quien la creó.

## Risks / Trade-offs

- **Salas públicas:** cualquiera puede entrar en una sala abierta. Los nombres pasan el filtro, y el anfitrión no puede expulsar a nadie. Se acepta para la primera versión.
- **Cuenta atrás fija de 60 s:** si entra un jugador a los 59 s, apenas espera a nadie más. Es la regla elegida: corta y previsible.
- **Una sala llena no empieza sola:** se probó y, en los juegos de 2, el segundo jugador pasaba a la mesa sin ver la sala de espera. El anfitrión la empieza cuando están todos, o la cuenta atrás.
