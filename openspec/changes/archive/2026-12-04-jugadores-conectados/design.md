## Context

El servidor (`packages/server/src/servidor.ts`) guarda las conexiones WebSocket y sus salas; `sala.ts` es puro. Una conexión solo existe hoy para crear una sala o unirse. El cliente abre la conexión al crear o unirse (`ClienteRed`). Hay límites por IP y por mensajes por segundo.

## Goals / Non-Goals

**Goals:**

- encontrar jugadores en el momento;
- invitar desde la app y pedir partida desde la web;
- lo mínimo de convivencia: filtro de nombres, silenciar, límites;
- sin cuentas ni datos personales.

**Non-Goals:**

- cuentas, amigos o historial;
- chat;
- emparejamiento automático;
- notificaciones push con la app cerrada.

## Decisions

1. **Vestíbulo en el servidor.** Un módulo puro nuevo, `vestibulo.ts`, como `sala.ts`, con los presentes: identificador efímero aleatorio, nombre, plataforma (`app` o `web`), estado (`libre`, `avisando` u `ocupado`) y conexión.
   - Un `Map` de avisos pendientes con caducidad, y los contadores para los límites.
   - `servidor.ts` lo conecta a los sockets.
2. **Protocolo.**
   - Del cliente al servidor:
     - `presencia {nombre, plataforma, visible}` al abrir «Jugar en red»;
     - `ausencia` al salir de la pantalla;
     - `invitar {a, codigo}` (solo `app`): la sala ya está creada;
     - `pedir {a, juego}` (solo `web`, y solo a una conexión `app`);
     - `responder {aviso, acepta}`.
   - Del servidor al cliente:
     - `presentes [...]`, en cada cambio, filtrando los silenciados de cada uno;
     - `aviso {id, de, tipo, juego}`;
     - `respuesta {aviso, acepta}`;
     - `entra {codigo}`, para que quien pidió se una a la sala creada por el de la app.
   - **La plataforma la declara el cliente.** No es seguridad: crear salas desde la web no está bloqueado en el servidor (`salas-solo-app`).
3. **Pedir partida aceptado.** El cliente de la app recibe la aceptación local, crea la sala con `crear` (opciones por defecto del juego y nivel guardado) y envía `invitar {a, codigo}` con la marca de que responde a la petición. El servidor envía entonces `entra {codigo}` a quien pidió, sin un aviso nuevo.
4. **Silenciar.** Como el identificador es efímero, se silencia por nombre: el cliente guarda los nombres silenciados en `localStorage` y envía `silenciar {nombre}` en cada `presencia`. El servidor no envía `presentes` ni avisos entre silenciados.
5. **Filtro de nombres.** Una lista corta de palabras ofensivas en español, inglés y portugués, en el servidor, que se compara sin tildes ni mayúsculas. Rechaza con el error `nombre-no-permitido`.
6. **Interfaz.**
   - En `PantallaRed`, la lista bajo «Unirse», con el interruptor «Aparecer en la lista».
   - El aviso es un componente global en `App.svelte`, igual que el de actualización, y no se muestra si la pantalla es `partida`, porque en partida el estado es `ocupado`.
   - Al invitar desde la app se reutiliza la elección por familias y `Opciones` en modo red.

## Risks / Trade-offs

- **Spam o abusos:** se mitigan con los límites, silenciar y caducidad. Sin cuentas, quien quiera molestar puede reconectar con otro nombre. Se acepta para una primera versión, y si hace falta se añade un límite por IP.
- **Carga del servidor:** las difusiones de `presentes` crecen con el cuadrado de los presentes. Con el plan Free de Railway se limita a 200 presentes. Si la carga lo pide, se agruparán los cambios cada segundo.
- **Privacidad:** el nombre es visible para desconocidos, y se avisa en la pantalla y en la política de privacidad.
