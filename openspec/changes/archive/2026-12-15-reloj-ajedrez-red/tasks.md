## 1. Motor

- [x] 1.1 `juegos/ajedrez.ts`: exportar `RELOJ_AJEDREZ` (`ms` por la configuración y `agotado: { tipo: 'sinTiempo' }`), y añadir `sinTiempo` a las acciones del que contesta unas tablas, con reloj; test de que quien se queda sin tiempo al contestar pierde (o tablas si el rival no puede dar mate) y de que la IA no la elige
- [x] 1.2 `red.ts`: campo opcional `reloj` en `JuegoEnRed` y en `entrada`, declarado solo por el Ajedrez con `RELOJ_AJEDREZ`
- [x] 1.3 Cliente `sesion/juegos.ts`: el `DefJuego` del Ajedrez usa `RELOJ_AJEDREZ`; el comentario de `reloj` deja de decir «solo en local»; los tests de la sesión local siguen pasando

## 2. Servidor

- [x] 2.1 `protocolo.ts`: campo `reloj?: { restante: number[]; corre: Asiento | null } | null` en el mensaje `partida`
- [x] 2.2 `sala.ts`: `#relojes`, `#corre`, `#correDesde`; tiempo completo en cada partida nueva; `#ajustarReloj(ahora)` en cada actualización; parar al terminar
- [x] 2.3 `sala.ts`: el vencimiento en `proximoDespertar` (también en pausa) y en `despertar`, por orden de hora con las jugadas programadas de la IA; una jugada que llega con el reloj vencido aplica el tiempo agotado y responde sin error
- [x] 2.4 `sala.ts`: `#legalesDe` sin la acción de tiempo agotado en `jugar` (`accion-ilegal`), en los mensajes y en la IA
- [x] 2.5 Tests en `test/sala.test.ts` con hora falsa: el tiempo se descuenta y pasa al otro asiento; a cero se juega el tiempo agotado y termina la partida; el cliente no puede jugarlo; la jugada tardía; el reloj corre en pausa y con la IA que releva; la revancha reinicia; sin reloj no se envía ni se despierta por él; los demás juegos no cambian

## 3. Cliente

- [x] 3.1 `sesion/sesion-red.svelte.ts`: guardar el último reloj y su llegada en `#recibir`; getter `reloj` con el tiempo descontado; `null` sin reloj, con un servidor anterior y parado al terminar; test de la sesión en red si hay arnés, o cubrirlo en el E2E
- [x] 3.2 `pantallas/Opciones.svelte`: el reloj del Ajedrez también en red y al empezar en red
- [x] 3.3 Guía del Ajedrez (es, en, pt): el reloj contra la IA y en red

## 4. Pruebas y cierre

- [x] 4.1 E2E `ajedrez.spec.ts`: la sala de Ajedrez ofrece el reloj; con 5 minutos los dos ven 5:00 al empezar, corre el reloj del que lleva las blancas y, tras su jugada, el del otro
- [x] 4.2 Ejecutar los tests del motor, del servidor y del cliente, svelte-check, el lint, el formato, los E2E del Ajedrez y de red, y `openspec validate reloj-ajedrez-red --strict`
- [x] 4.3 Recordar al usuario desplegar el servidor en Railway antes de publicar el cliente
