## MODIFIED Requirements

### Requirement: Botón de pista en los solitarios
Las mesas de los solitarios MUST tener un botón «Pista». Al pulsarlo:
- si la pista sugiere un movimiento, MUST resaltar durante unos segundos las cartas que se moverían y el destino; si sugiere robar o repartir, el mazo;
- si no hay pista, MUST mostrar el aviso «No veo ningún movimiento útil: prueba a deshacer».

Cada pulsación con pista MUST sumar una pista usada. La pista MUST NOT hacer el movimiento por el jugador.

Las 3 primeras pistas de cada partida MUST ser gratis. A partir de la cuarta, cuando haya un proveedor de anuncios y no se haya comprado «Quitar anuncios», el botón MUST indicarlo («Pista ▶») y, al pulsarlo, MUST ofrecer ver un anuncio para obtenerla:
- si el jugador ve el anuncio entero, se da la pista y se cuenta;
- si lo cierra antes de tiempo o rechaza verlo, no se da la pista ni se cuenta;
- si no hay anuncio disponible (sin conexión o sin anuncios cargados), se da la pista gratis.

El recuento de pistas gratis MUST ir con la partida guardada, de modo que retomar una partida no las devuelve. Cuando no se pide anuncio, el botón MUST funcionar como antes, sin ningún aviso.

#### Scenario: Pedir una pista
- **WHEN** el jugador pulsa «Pista» en el Klondike y hay un As que se puede subir a una fundación
- **THEN** el As y la fundación se resaltan durante unos segundos, la partida no cambia y se cuenta una pista usada

#### Scenario: Cuarta pista con anuncio
- **WHEN** en la app, sin comprar «Quitar anuncios», el jugador ya usó 3 pistas en la partida, pulsa «Pista» y ve el anuncio entero
- **THEN** se resalta la pista y se cuentan 4 pistas usadas

#### Scenario: Anuncio cerrado antes de tiempo
- **WHEN** el jugador pide la cuarta pista y cierra el anuncio antes de terminar
- **THEN** no se resalta ninguna pista y siguen contándose 3

#### Scenario: Retomar no regala pistas
- **WHEN** el jugador usa 3 pistas, sale al menú y retoma la partida
- **THEN** la siguiente pista ya pide anuncio
