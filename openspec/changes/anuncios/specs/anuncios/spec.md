## Purpose

Que la suite gane dinero con anuncios sin estorbar a la partida: intersticiales entre partidas, un anuncio recompensado para las pistas extra, el consentimiento que exige la ley y una compra para quitarlos.

## ADDED Requirements

### Requirement: Proveedor de anuncios según la plataforma
El cliente MUST pedir los anuncios a través de un único proveedor, que se elige al arrancar:
- en la app Android, AdMob;
- en la web, el proveedor web solo si el build se hizo con un identificador de AdSense, y si no, ninguno;
- con el parámetro `?anuncios=falso`, un proveedor falso que no muestra nada, responde al momento y deja registrado cada anuncio pedido para los tests;
- en cualquier otro caso (incluidos los tests sin ese parámetro), ninguno.

Si el proveedor falla, no tiene anuncio cargado o no hay conexión, la partida MUST seguir como si el anuncio se hubiera visto (en el recompensado, ver el requisito de pistas). Un anuncio MUST NOT bloquear la app más de 5 segundos esperando a cargarse.

#### Scenario: Web sin AdSense
- **WHEN** se abre la web publicada sin identificador de AdSense y se termina una partida
- **THEN** no se pide ni se muestra ningún anuncio

#### Scenario: Sin conexión en la app
- **WHEN** en la app en modo avión se pulsa «Revancha» tras la tercera partida
- **THEN** la revancha empieza sin esperar más de 5 segundos y sin aviso de error

### Requirement: Intersticial entre partidas
Al pulsar «Revancha» o «Volver al menú» en la pantalla de fin, el cliente MUST pedir un intersticial antes de continuar, salvo que:
- en esta visita se hayan terminado menos de 3 partidas (contando la actual);
- haya pasado menos de 3 minutos desde el último intersticial mostrado;
- la partida sea en red y se pulse «Revancha» (en red solo se pide al volver al menú);
- se haya comprado «Quitar anuncios».

Al aparecer el resultado MUST NOT pedirse ningún anuncio. Un intersticial MUST NOT aparecer nunca a mitad de una partida.

#### Scenario: Las dos primeras partidas no tienen anuncio
- **WHEN** el jugador termina su primera y su segunda partida de la visita y pulsa «Revancha»
- **THEN** no se pide ningún intersticial

#### Scenario: Tercera partida
- **WHEN** el jugador termina la tercera partida de la visita y pulsa «Revancha»
- **THEN** se pide un intersticial y, al cerrarlo, empieza la revancha

#### Scenario: Límite de tiempo
- **WHEN** se mostró un intersticial hace un minuto y el jugador termina otra partida y pulsa «Volver al menú»
- **THEN** no se pide ningún intersticial y vuelve al menú

#### Scenario: Revancha en red
- **WHEN** termina la cuarta partida de una sala en red y el jugador pulsa «Revancha»
- **THEN** no se pide ningún intersticial

### Requirement: Consentimiento de anuncios
En la app, antes de pedir el primer anuncio, el cliente MUST obtener el consentimiento que exija la región del jugador (EEE, Reino Unido y Suiza) con el formulario de consentimiento de Google, y respetar su respuesta (anuncios no personalizados si no consiente). El formulario MUST NOT aparecer al arrancar la app; se muestra la primera vez que haría falta un anuncio, cuando el jugador ya ha jugado. El menú MUST ofrecer un enlace «Privacidad de los anuncios» que vuelve a abrir el formulario, visible solo donde el formulario aplica.

#### Scenario: Primera vez en el EEE
- **WHEN** un jugador en España termina su tercera partida y pulsa «Revancha» por primera vez
- **THEN** ve el formulario de consentimiento y, al responder, sigue el flujo del intersticial

#### Scenario: Cambiar de opinión
- **WHEN** el jugador pulsa «Privacidad de los anuncios» en el menú
- **THEN** se abre el formulario con su elección actual y puede cambiarla

### Requirement: Comprar «Quitar anuncios»
En la app, el menú MUST ofrecer «Quitar anuncios» con su precio en la moneda del jugador. Al comprarla:
- no se piden más intersticiales;
- las pistas de los solitarios dejan de pedir anuncio;
- el botón se sustituye por «Sin anuncios ✓».

La compra MUST conservarse al reinstalar y en otros dispositivos con la misma cuenta de Google (se restaura al arrancar y con la opción «Restaurar compra»). Si no se puede comprobar con la tienda, MUST valer lo último que se supo en este dispositivo. En la web y fuera de la app la opción MUST NOT aparecer.

#### Scenario: Compra hecha
- **WHEN** el jugador compra «Quitar anuncios» y termina su quinta partida
- **THEN** al pulsar «Revancha» no se pide ningún intersticial y el menú muestra «Sin anuncios ✓»

#### Scenario: Reinstalar
- **WHEN** el jugador que compró «Quitar anuncios» reinstala la app y la abre con conexión
- **THEN** la compra se restaura sin pagar de nuevo

#### Scenario: Compra cancelada
- **WHEN** el jugador abre la compra y la cancela
- **THEN** todo sigue igual y no se muestra ningún error

### Requirement: Política de privacidad con anuncios
La política de privacidad MUST explicar que la app muestra anuncios de Google (AdMob), que estos pueden usar el identificador de publicidad del dispositivo según el consentimiento dado, cómo cambiar ese consentimiento, y que la compra la gestiona Google Play sin que la app guarde datos de pago. MUST seguir diciendo que no hay cuentas y que los datos de la red solo duran lo que dura la sala.

#### Scenario: Leer la política
- **WHEN** se abre la política de privacidad desde el menú
- **THEN** aparecen los apartados de anuncios, consentimiento y compras, además de los de la red
