## Context

Cada juego cumple el contrato `Juego` de `motor/contrato.ts`: `crear`, `accionesLegales`, `transicion`, `vistaDe` y `resultado`. Una partida solo termina cuando `resultado` deja de ser `null`.

Muchos juegos llevan un marcador de partida en el estado, con nombres distintos según el juego:
- `puntos` por bando;
- `resultadosManos`;
- manos ganadas;
- penalizaciones.

La sala de red (`server/src/sala.ts`) ya tiene dos mecanismos que este cambio aprovecha:
- **pausas**, que hacen esperar a la IA mientras un humano mira un panel (`pausaDesde`, `PAUSA_MAXIMA_MS`);
- **revancha**, que solo puede pedir el anfitrión.

La sala manda a todos el mensaje `sala` cuando cambia algo y `partida` en cada jugada.

## Goals / Non-Goals

**Goals:**
- Que cada juego con marcador de partida pueda dar un resultado anticipado puro, a partir de las manos terminadas.
- Terminar con confirmación contra la IA, y por unanimidad de los humanos conectados en red.
- Que el cliente y el servidor traten la partida terminada antes igual que una terminada en la pantalla final y la revancha. En las estadísticas va aparte.

**Non-Goals:**
- Contar la mano en curso.
- Votar por mayoría, o dejar que el anfitrión decida solo.
- Terminar antes los solitarios, los juegos de una sola mano o las partidas configuradas a una mano. Para eso ya existen abandonar y volver al menú.
- Guardar en el historial cuánto faltaba para el final.

## Decisions

### Contrato: `finAnticipado?(estado): Fin | null`
Es una función opcional del contrato `Juego`. Devuelve `null` si no se puede terminar antes: el juego no tiene marcador, la configuración es de una mano o la partida ya terminó.

Ser opcional cumple dos cosas:
- los juegos sin marcador no tienen que hacer nada;
- el cliente y el servidor saben si ofrecer la opción con solo preguntar si la función existe y no devuelve `null`.

`Fin` gana un campo opcional, `anticipado?: true`. El cliente y el servidor ya pasan `Fin` tal cual, así que llega sin cambios de protocolo.

**Alternativa descartada:** una acción «terminar» dentro de `accionesLegales`. Mezcla una decisión de los jugadores con las reglas del juego. Además, la IA la vería como una jugada más y el historial de jugadas la reproduciría como parte del juego.

### Estado de la partida terminada
El motor sigue siendo puro: `finAnticipado` no cambia el estado.

**Contra la IA**, la sesión del cliente guarda el `Fin` anticipado y, desde entonces, lo usa en lugar de `resultado(estado)`. La partida guardada en el dispositivo se borra igual que al terminar una partida normal.

**En red**, la sala guarda `finForzado: Fin | null`. Mientras no sea `null`:
- no acepta jugadas;
- no programa a la IA;
- manda ese `Fin` en el mensaje `partida`.

La revancha lo pone otra vez a `null`.

### Utilidad común para decidir el ganador
`finPorMarcador(marcador, sentido, bandoDe)` en `motor/`:
- recibe los puntos por bando y si gana el que tiene más o menos;
- devuelve el `Fin` con `ganadores` (los asientos del bando con el único mejor valor), `empate` y `puntos` por asiento.

Cada juego solo tiene que decir cuál es su marcador de manos terminadas. Las partidas al mejor de N pasan las manos ganadas como marcador.

### Inventario de juegos
Hay que recorrer los 101 juegos y clasificarlos en tres grupos:
1. **Con marcador de puntos:** Escoba, Canasta, Pinacle, Chinchón, Corazones, Mus y otros.
2. **Al mejor de N manos:** Brisca y Tute, solo cuando N > 1.
3. **Sin marcador:** solitarios, Durak, Burro, Culo sin puntos y otros.

La tabla queda en `tasks.md` (tarea 1.1) antes de implementar. Por cada juego hay que comprobar también si el marcador está en el estado o hay que sumarlo desde los resultados de las manos.

### Votación en la sala
```
votacion: { propone: Asiento, aceptan: Set<Asiento>, votantes: Set<Asiento>, desde: number } | null
bloqueos: Map<Asiento, number>  // hasta cuándo no puede proponer
```
- `votantes` son los humanos conectados al proponer. Si alguno se desconecta, sale del conjunto.
- La votación termina con éxito en cuanto `aceptan ⊇ votantes`.
- La caducidad usa el mismo temporizador que las pausas: se añade `desde + 60 s` a los momentos que despiertan la sala.
- Mientras hay votación, `#pausada()` devuelve `true`, y la IA espera.

Mensajes del cliente:
- `{ tipo: 'proponer-fin' }`;
- `{ tipo: 'votar-fin', acepta: boolean }`.

El mensaje `sala` añade `votacion: { propone, aceptan: Asiento[], votantes: Asiento[], quedanMs: number, marcador: Fin } | null`, `puedeTerminar` y `rechazada: Asiento | null` para avisar del rechazo una sola vez. Se envían los milisegundos que quedan, no la hora, para no depender del reloj del cliente.

Códigos de error nuevos:
- `'sin-fin-anticipado'`;
- `'votacion-abierta'`;
- `'espera-para-proponer'`;
- `'sin-votacion'`.

Se traducen en los tres idiomas, como el resto de errores.

**Por qué unanimidad:** así nadie pierde sin querer una partida que iba ganando. Es lo que pidió el usuario.

### Cliente
- **Menú de la partida:** «Terminar partida» solo si `finAnticipado` existe y no devuelve `null`. En red, la opción la calcula el servidor y llega como `puedeTerminar` en `sala`.
- **Contra la IA:** un diálogo de confirmación con el marcador actual.
- **En red:**
  - quien propone ve «Esperando a los demás…»;
  - el resto ve un aviso con el marcador, «Aceptar» y «Rechazar», y la cuenta atrás.
  - El aviso usa el patrón de diálogo accesible que ya tienen las mesas.
- **Pantalla final:** si `fin.anticipado`, muestra la nota y el marcador.

### Estadísticas
Decisión del usuario: van **aparte**. Cada juego suma un campo nuevo, `terminadasAntes`, que se lee como 0 en las estadísticas guardadas antes del cambio. La partida terminada antes no suma a jugadas, ganadas, empatadas ni perdidas, no toca la racha y no cuenta para los récords. Así nadie puede inflar la racha terminando tras una buena mano.

**Alternativa descartada:** contarlas con su resultado, como las demás.

## Risks / Trade-offs

- **[Riesgo] Inventario largo:** decenas de juegos con estados distintos. → Mitigación: la utilidad común reduce cada juego a unas pocas líneas, y un test recorre todos los juegos del registro. Comprueba que `finAnticipado` es `null` o un `Fin` válido para un estado inicial y para uno tras una mano.
- **[Riesgo] Una votación abierta bloquea a la IA si nadie responde.** → Mitigación: la caducidad de 60 segundos, y el voto del desconectado deja de hacer falta.
- **[Trade-off] Sin manos terminadas, la partida es empate.** Es lo coherente con «solo manos terminadas», aunque pueda sorprender. La confirmación muestra el marcador antes de terminar.

## Migration Plan

El protocolo añade mensajes y campos opcionales:
- un cliente antiguo ignora `votacion` y no puede proponer;
- un servidor antiguo responde con error a un cliente nuevo que propone.

Conviene desplegar el servidor en Railway antes de publicar el cliente. No hay datos guardados que migrar.

## Open Questions

Ninguna.
