## Context

`juegos/damas.ts` ya tiene dos variantes (`'espanola'` y `'internacional'`) con un solo generador de jugadas, `jugadasDamas`, que se ramifica por la variante en tres sitios: el lado del tablero y las filas iniciales, si el peón captura hacia atrás (`peonAtras`) y el filtro de la mayoría (con la calidad solo en las españolas). La coronación está en `aplicarDamas` y solo mira la casilla final. La IA básica (`ia/damas-basica.ts`) es una búsqueda alfa-beta sobre `jugadasDamas` y `aplicarDamas`; la difícil busca más hondo con la misma valoración. `MesaDamas.svelte` elige la jugada por pieza y casilla final, y se queda con la primera si hay varias.

## Goals / Non-Goals

**Goals:**
- Brasileñas y rusas como dos valores más de `VarianteDamas`, con las reglas del proposal.
- Las partidas y salas de españolas e internacionales siguen igual, con la misma semilla.
- Las mismas IA, también en red, y la difícil ganando a la normal en las dos variantes nuevas.
- Que la mesa deje elegir entre recorridos que acaban en la misma casilla.

**Non-Goals:**
- Las tablas oficiales de cada variante (decisión del usuario: 50 jugadas para todas).
- Otras variantes (italianas, inglesas, turcas…).
- Ajustar la valoración de la IA a cada variante.

## Decisions

- **Reglas como propiedades de la variante.** En lugar de comparar con el nombre en cada sitio, una tabla `REGLAS_DAMAS: Record<VarianteDamas, { lado, filas, peonAtras, mayoria: 'calidad' | 'cantidad' | 'libre', coronaAlPaso }>`. Así cada regla nueva es una columna y las dos variantes de siempre quedan descritas igual que antes.
  - Alternativa descartada: añadir `if (variante === 'rusa')` en cada sitio; se lee peor y es más fácil olvidarse de uno.
- **La dama cae donde sigue capturando.** En `saltos`, para la dama, se reúnen primero las casillas libres de detrás de la pieza saltada; si desde alguna se puede seguir capturando, solo se recurre por esas. Se aplica a las cuatro variantes: con la ley de la mayoría las caídas que no siguen ya se descartaban, así que en españolas, internacionales y brasileñas las jugadas legales no cambian (un test con fast-check lo comprueba frente a la versión de antes en posiciones al azar). Solo en las rusas, sin mayoría, cambia algo.
- **Coronación al paso en las rusas.** En `saltos`, cuando un peón de las rusas cae en la última fila, la recursión sigue con `dama = true`. `aplicarDamas` corona si la pieza termina en la última fila o, con `coronaAlPaso`, si algún punto del recorrido después del primero está en la última fila. `JugadaDamas.corona` sigue diciendo si coronó en esa jugada.
- **Captura libre.** Con `mayoria: 'libre'` no se filtra por número de piezas: valen todas las capturas completas. Se mantiene la eliminación de recorridos repetidos.
- **IA.** El valor de la dama en `damas-basica.ts` pasa a depender del lado del tablero (280 en 8 × 8, 300 en 10 × 10) en vez de comparar con `'espanola'`, así que las dos variantes nuevas usan el valor del 8 × 8. Nada más cambia. La tabla de niveles y la prueba de fuerza tienen una entrada «Damas brasileñas» y otra «Damas rusas».
- **Mesa: elegir el recorrido.** Si al tocar la casilla final hay más de una jugada de esa pieza que acaba allí, la mesa no juega y muestra una fila de botones, uno por recorrido, con sus casillas («c3 → e5 → c7 → a5») y las piezas que se lleva; con uno se juega y con «Cancelar» se vuelve a elegir. Vale para las cuatro variantes; antes se jugaba la primera en silencio.
  - Alternativa descartada: marcar paso a paso cada casilla intermedia; cambia la forma de jugar de siempre (un toque en la casilla final) para el caso raro.
- **Nombre en la mesa.** La mesa muestra «Damas internacionales», «Damas brasileñas» o «Damas rusas» encima del tablero; las españolas, como hasta ahora, sin nombre.
- **Guía.** Una sección «Brasileñas y rusas» con lo que cambia en cada una y un ejemplo jugado con el motor: un peón ruso que corona saltando y sigue como dama, frente a la misma posición en las brasileñas, donde no corona.

## Risks / Trade-offs

- [Cambiar `saltos` puede alterar las jugadas de las variantes de siempre] → test con fast-check que compara las jugadas legales con las de la versión anterior (copiada en el test) en posiciones al azar de españolas e internacionales.
- [Sin la ley de la mayoría hay más capturas legales en las rusas, y la búsqueda de la IA difícil puede tardar más] → medir el peor caso en la prueba de fuerza (`maxMs < 250` a solas); si pasa, bajar la profundidad solo en las rusas.
- [Partidas guardadas] → las variantes de siempre no cambian; la validación de `crear` acepta los dos valores nuevos.
- [Despliegue] → el servidor de Railway debe actualizarse antes que el cliente: un servidor viejo rechazaría las salas con variante brasileña o rusa.
