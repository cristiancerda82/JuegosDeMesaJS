# partidas-en-red Specification

## Purpose
TBD - created by archiving change partidas-en-red. Update Purpose after archive.

## Requirements

### Requirement: Servidor de salas
El servidor MUST ser la autoridad de cada partida en red:
- guarda el estado completo y aplica las acciones con el motor, validándolas contra las acciones legales del asiento que las envía;
- envía a cada jugador solo la vista de su asiento (`vistaDe`) y sus acciones legales, nunca el estado ni las manos ajenas;
- rechaza una acción ilegal, o de un asiento que no es el del jugador, sin cambiar la partida, y se lo dice a quien la envió.

El servidor MUST arrancar en local con un comando. El puerto y los orígenes permitidos se configuran con variables de entorno. Las salas MUST vivir en memoria: si el servidor se reinicia, se pierden.

#### Scenario: Cada uno ve solo lo suyo
- **WHEN** en una sala de Brisca de 2 jugadores humanos se reparte la mano
- **THEN** cada jugador recibe su propia mano y el número de cartas del otro, nunca sus cartas

#### Scenario: Acción ilegal
- **WHEN** un jugador envía una carta que no tiene, o juega fuera de su turno
- **THEN** el servidor la rechaza, la partida no cambia y el jugador recibe un aviso

### Requirement: Crear una sala y unirse
Un jugador MUST poder crear una sala eligiendo el juego (uno de los que tienen IA), sus opciones, el nivel de la IA y si se permite el modo asistido. Quien la crea es el anfitrión, ocupa el asiento 0 y recibe un código de 5 letras, sin letras que se confundan (sin I, L, O ni U).

Otro jugador MUST poder unirse con el código y un nombre (de 1 a 20 caracteres). Entra en el primer asiento libre y, mientras la partida no ha empezado, puede cambiarse a otro asiento libre. Unirse con un código que no existe, a una sala llena o a una partida empezada MUST dar un error claro.

El mensaje para crear la sala MUST admitir que falte el permiso del modo asistido, para que los clientes de versiones anteriores sigan creando salas: en ese caso la sala se crea sin modo asistido. La información de la sala que reciben todos los jugadores MUST incluir si el modo asistido está permitido.

#### Scenario: Unirse con código
- **WHEN** el anfitrión crea una sala de Mus y otro jugador se une con su código
- **THEN** los dos ven la sala de espera con los 4 asientos: el anfitrión en el 0, el nuevo en el 1 y los otros dos libres

#### Scenario: Código que no existe
- **WHEN** un jugador intenta unirse con un código que no corresponde a ninguna sala
- **THEN** recibe el error «No hay ninguna sala con ese código»

#### Scenario: Cliente anterior
- **WHEN** un cliente que no envía el permiso del modo asistido crea una sala de Tute
- **THEN** la sala se crea y su información dice que el modo asistido no está permitido

### Requirement: Empezar con la IA en los asientos libres
Solo el anfitrión MUST poder empezar la partida. Al empezar, los asientos libres los ocupa la IA del nivel elegido. La partida MUST crearse con una semilla al azar del servidor. Cuando le toca a un asiento de la IA, el servidor MUST hacerla jugar tras una pausa breve, para que los jugadores puedan seguir la partida. En el Burro se usan los mismos retrasos de reacción por nivel que en la partida local.

#### Scenario: Dos humanos contra la IA en el Tute de 4
- **WHEN** el anfitrión y otro jugador ocupan los asientos 0 y 1 de una sala de Tute de 4 y el anfitrión empieza
- **THEN** los asientos 2 y 3 los juega la IA y la partida avanza sin esperar a nadie más

### Requirement: Desconexión y reconexión
Al entrar en una sala, cada jugador MUST recibir un testigo secreto, que solo él conoce, ligado a su asiento.
- **Desconexión:** si un jugador se desconecta con la partida empezada, los demás lo ven desconectado. Si no vuelve en 10 segundos, la IA juega por él hasta que vuelva.
- **Reconexión:** al reconectar con el código y su testigo, el jugador MUST recuperar su asiento y recibir la vista actual.
- **Sala de espera:** quien sale de la sala antes de empezar deja libre su asiento. Quien pierde la conexión, por ejemplo al compartir la invitación desde otra app, lo conserva 5 minutos y puede volver a él; pasado ese tiempo se libera. Al liberarse el del anfitrión, el anfitrión pasa al siguiente jugador conectado.

#### Scenario: Volver tras recargar la página
- **WHEN** a mitad de una partida un jugador recarga la página
- **THEN** vuelve a su asiento con la partida en el mismo punto, sin que la IA haya jugado por él si volvió en menos de 10 segundos

#### Scenario: La IA cubre a quien no vuelve
- **WHEN** un jugador cierra la página en su turno y no vuelve
- **THEN** pasados 10 segundos la IA juega por él, y la partida sigue para los demás

### Requirement: Pausas en la partida en red
Cuando un jugador tiene abierto un resumen de mano o la guía, el servidor MUST esperar para hacer jugar a la IA, hasta que lo cierre o pasen 60 segundos. Los jugadores humanos pueden seguir jugando.

#### Scenario: Resumen de la mano
- **WHEN** termina una mano de Chinchón y un jugador tiene abierto el resumen
- **THEN** la IA no empieza la mano siguiente hasta que lo cierra, o hasta que pasan 60 segundos

### Requirement: Fin, revancha y limpieza
Al terminar la partida, todos MUST recibir el resultado. El anfitrión MUST poder pedir la revancha: una partida nueva del mismo juego, con las mismas opciones y los mismos asientos. Una sala sin jugadores conectados durante 30 minutos MUST borrarse.

#### Scenario: Revancha
- **WHEN** termina una partida de Brisca en red y el anfitrión pulsa «Revancha»
- **THEN** empieza otra partida en la misma sala con los mismos jugadores en los mismos asientos

### Requirement: Límites de seguridad
El servidor MUST:
- aceptar solo mensajes JSON de hasta 16 KB con una forma válida, y cerrar la conexión que envíe demasiados mensajes (más de 30 por segundo);
- aceptar conexiones solo desde los orígenes permitidos;
- generar los códigos y los testigos con azar criptográfico;
- tener como mucho 500 salas a la vez;
- aceptar como mucho 20 conexiones simultáneas desde una misma dirección IP, y que una misma IP tenga como mucho 5 salas abiertas como anfitriona. Detrás del proxy del despliegue, la IP es la del cliente que indica el proxy, no la del proxy.

#### Scenario: Mensaje malformado
- **WHEN** un cliente envía un texto que no es un mensaje válido
- **THEN** el servidor responde con un error y la sala no cambia

#### Scenario: Demasiadas salas desde una IP
- **WHEN** desde una misma IP ya hay 5 salas abiertas y se intenta crear otra
- **THEN** el servidor la rechaza con un error claro y las salas existentes no cambian

### Requirement: Empezar en red desde las opciones del juego
Las opciones de cada juego que se puede jugar en red MUST ofrecer, además de «Empezar partida», el botón «Empezar en red». Al pulsarlo, MUST crearse una sala de ese juego con las opciones y el nivel de la IA elegidos, y el jugador MUST pasar directamente a la sala de espera como anfitrión, sin pasar por la pantalla de red. Las opciones MUST incluir la casilla «Permitir el modo asistido» de la sala y el campo «Tu nombre en red», relleno con el último nombre usado en red. Si el nombre está vacío o es demasiado largo, «Empezar en red» MUST NOT crear la sala y MUST pedir el nombre. Al crear la sala, el nombre MUST guardarse como último nombre usado. Si no se puede conectar con el servidor, el jugador MUST ver el aviso de conexión en la pantalla de red, como al crear la sala desde ella. Los solitarios MUST NOT ofrecer «Empezar en red».

Las opciones abiertas desde «Jugar en red → Crear sala» MUST seguir mostrando un único botón, «Crear sala», porque ya se está creando una sala.

#### Scenario: Sala directa
- **WHEN** el jugador, con el nombre «Ana» ya guardado, abre las opciones de la Escoba, elige el nivel Difícil y pulsa «Empezar en red»
- **THEN** pasa a la sala de espera de una sala de Escoba con la IA en Difícil, sentado en el primer asiento como anfitrión con el nombre «Ana»

#### Scenario: Sin nombre
- **WHEN** el jugador, sin nombre guardado, pulsa «Empezar en red» en las opciones de la Brisca
- **THEN** sigue en las opciones, ve el aviso de que falta el nombre y no se crea ninguna sala

#### Scenario: Solitario
- **WHEN** el jugador abre las opciones del Klondike
- **THEN** no aparecen «Empezar en red» ni el campo «Tu nombre en red»

### Requirement: Elegir el juego de la sala por familias
Al crear una sala desde «Jugar en red», la elección del juego MUST mostrar las familias del menú principal que tienen juegos en red (todas menos los solitarios), cada una con su nombre y su número de juegos. Al elegir una familia, MUST mostrar sus juegos en el orden del menú principal, y el jugador MUST poder volver a las familias. La elección MUST incluir un buscador por nombre que, como el del menú principal, no distingue mayúsculas ni tildes y muestra los juegos de todas las familias que coinciden. El botón atrás de Android MUST volver de una familia a las familias, y de las familias a la pantalla de red.

#### Scenario: Elegir por familia
- **WHEN** el jugador pulsa «Crear sala» y elige la familia «Captura»
- **THEN** ve los 7 juegos de captura y, al elegir la Escoba, se abren las opciones de la sala de Escoba

#### Scenario: Sin solitarios
- **WHEN** el jugador pulsa «Crear sala»
- **THEN** ve las 7 familias con juegos en red y no aparece «Solitarios»

#### Scenario: Buscar
- **WHEN** el jugador escribe «guinote» en el buscador
- **THEN** aparece el Guiñote

### Requirement: Permitir el modo asistido en la sala
Las opciones de una sala en red (las de «Crear sala» y las que acompañan a «Empezar en red») MUST incluir la casilla «Permitir el modo asistido», desactivada por defecto. La sala de espera MUST indicar a todos los jugadores si el modo asistido está permitido. El permiso MUST valer para toda la partida y para sus revanchas.

#### Scenario: Anfitrión que lo permite
- **WHEN** el anfitrión crea una sala de Tute marcando «Permitir el modo asistido» y otro jugador se une
- **THEN** los dos ven en la sala de espera que el modo asistido está permitido

### Requirement: Invitar con un enlace
La sala de espera MUST tener un botón «Invitar» que comparta un mensaje con el nombre del juego, el código de la sala y su enlace. El enlace MUST ser la dirección pública de la web con el parámetro `sala` (el código) y, solo si el anfitrión usa un servidor distinto del de por defecto, el parámetro `servidor`. En la app Android, el enlace MUST ser también la dirección pública de la web, no la interna de la app.

Cómo se comparte el mensaje:
- en la app Android MUST usarse la hoja de compartir del sistema;
- en un navegador que pueda compartir, MUST usarse su hoja de compartir;
- si no hay ninguna, MUST aparecer un panel con «WhatsApp» (que abre WhatsApp con el mensaje escrito) y «Copiar enlace».

Si el jugador cancela la hoja de compartir, MUST NOT mostrarse ningún error.

#### Scenario: Compartir desde el móvil
- **WHEN** el anfitrión de la sala XCCRB de Escoba pulsa «Invitar» en un navegador que puede compartir
- **THEN** se abre la hoja de compartir con un mensaje que nombra la Escoba y el código XCCRB, y con el enlace `…/?sala=XCCRB`

#### Scenario: Compartir desde el escritorio
- **WHEN** el anfitrión pulsa «Invitar» en un navegador que no puede compartir
- **THEN** aparece un panel con «WhatsApp», que abre WhatsApp con el mensaje, y «Copiar enlace»

### Requirement: Entrar en la sala desde el enlace
Al abrir el juego con un enlace de invitación válido, el jugador MUST entrar en esa sala sin tener que escribir el código:
- si tiene un nombre guardado, MUST unirse directamente y ver la sala de espera;
- si no tiene nombre, MUST ver la pantalla de red con el código ya escrito, y le basta con escribir su nombre y pulsar «Entrar»;
- si el enlace es el de la sala en la que ya estaba, MUST volver a su asiento en lugar de ocupar otro. Si su asiento ya se liberó (antes de empezar, el servidor libera el asiento de quien sale o lleva 5 minutos desconectado), MUST entrar de nuevo como en una invitación nueva, sin mostrar ningún error;
- si está en otra sala o en una partida en red, MUST confirmar antes que quiere salir de ella; si no confirma, MUST seguir donde estaba;
- si está en una partida local, esta MUST quedar guardada para retomarla desde el menú.

El parámetro de la invitación MUST quitarse de la dirección después de leerlo, para que recargar la página no repita la entrada. Un código mal formado MUST ignorarse. Un código bien formado que no corresponde a ninguna sala MUST dar el error habitual («No hay ninguna sala con ese código»). Un servidor del enlace que la plataforma no admite (por ejemplo, `ws://` en la app) MUST ignorarse: en su lugar se usa el servidor por defecto.

#### Scenario: Invitado con nombre
- **WHEN** Luis, que ya jugó en red como «Luis», abre el enlace de la sala de Ana
- **THEN** aparece en la sala de espera de Ana sin pasar por la pantalla de red, y la dirección ya no lleva `?sala=`

#### Scenario: Invitado sin nombre
- **WHEN** Eva abre el enlace por primera vez
- **THEN** ve la pantalla de red con el código escrito y, tras escribir su nombre y pulsar «Entrar», está en la sala de espera

#### Scenario: Sala que ya no existe
- **WHEN** un jugador con nombre guardado abre el enlace de una sala que ya se cerró
- **THEN** ve el error «No hay ninguna sala con ese código»

### Requirement: El enlace abre la app Android
Si la app Android está instalada y el dominio de la web publica su verificación de App Links, el enlace de invitación MUST abrir la app, y la app MUST entrar en la sala igual que la web. Esto MUST funcionar tanto si la app estaba cerrada como si ya estaba abierta. Si la app no está instalada o la verificación no está publicada, el enlace MUST abrir la web.

#### Scenario: App cerrada
- **WHEN** un jugador con la app instalada y cerrada toca en WhatsApp el enlace de una sala
- **THEN** se abre la app y entra en la sala

#### Scenario: App abierta en el menú
- **WHEN** la app está abierta en el menú y el jugador toca un enlace de invitación
- **THEN** la app pasa a la sala sin reiniciarse

### Requirement: Servidor público con conexión segura
El servidor de salas MUST poder desplegarse en un servicio público detrás de TLS, de modo que los clientes se conecten con `wss://`. Para ello MUST:
- leer el puerto de la variable `PORT` si existe, y si no de `PUERTO` (por defecto 8787);
- atender en el mismo puerto las conexiones WebSocket y una ruta de salud `/salud` que responde `200` con un cuerpo mínimo, sin datos de las salas ni de los jugadores;
- responder a cualquier otra ruta HTTP con `404`;
- permitir, en el despliegue público, solo los orígenes de la web publicada y de la app Android.

#### Scenario: Comprobación de salud
- **WHEN** el servicio de despliegue pide `GET /salud`
- **THEN** el servidor responde `200` sin revelar cuántas salas o jugadores hay

#### Scenario: Origen no permitido
- **WHEN** una página de otro dominio intenta abrir una conexión WebSocket con el servidor público
- **THEN** el servidor rechaza la conexión

### Requirement: Servidor por defecto
Las versiones publicadas del cliente (la web de GitHub Pages y la app Android) MUST conectarse por defecto al servidor público, sin que el jugador escriba ninguna dirección. En el navegador, el jugador MUST poder seguir escribiendo otra dirección para jugar con un servidor de su red local. En la app Android, solo MUST aceptarse direcciones `wss://`, y una dirección `ws://` MUST rechazarse con una explicación clara.

#### Scenario: Jugar en red desde la web publicada
- **WHEN** un jugador abre la web publicada por primera vez y crea una sala
- **THEN** la sala se crea en el servidor público sin pedirle la dirección

#### Scenario: Dirección insegura en la app
- **WHEN** en la app Android el jugador escribe `ws://192.168.1.20:8787` como servidor
- **THEN** la app no la acepta y explica que en la app solo se pueden usar servidores seguros (`wss://`)

### Requirement: Detección de conexiones muertas
El cliente MUST considerar perdida la conexión si no recibe respuesta a su latido en 10 segundos, aunque el sistema no la haya cerrado, y entonces MUST reconectar con su testigo como en cualquier corte. El servidor MUST cerrar una conexión de la que no recibe ningún mensaje durante 60 segundos, y ese cierre MUST tratarse como una desconexión normal: el asiento se marca como desconectado y, si no vuelve en 10 segundos, la IA juega por él.

#### Scenario: Red que se cae sin aviso
- **WHEN** la red del móvil deja de transmitir sin cerrar el socket
- **THEN** en menos de 30 segundos el cliente muestra que está reconectando e intenta volver a su asiento

#### Scenario: Cliente que deja de responder
- **WHEN** un jugador con la partida empezada deja de enviar mensajes durante 60 segundos
- **THEN** el servidor cierra su conexión, los demás lo ven desconectado y la IA cubre su asiento

### Requirement: Volver del segundo plano
Cuando el cliente vuelve a primer plano (la página o la app se hace visible) y estaba en una sala, MUST comprobar su conexión de inmediato, sin esperar al siguiente latido. Si se ha perdido, MUST reconectar al momento y recuperar su asiento y la vista actual de la partida.

#### Scenario: Contestar un mensaje y volver
- **WHEN** en mitad de una partida de Brisca en red el jugador cambia a otra app durante 2 minutos y vuelve
- **THEN** la app reconecta enseguida y el jugador ve la partida en el punto actual, en su mismo asiento

### Requirement: Votación para terminar antes en red
En una sala empezada cuyo juego admite terminar antes, cualquier jugador humano conectado MUST poder proponer terminar la partida. La votación es así:
- **Quién vota:** los jugadores humanos conectados en el momento de la propuesta. Quien propone cuenta como voto a favor. Las IAs y los asientos de jugadores desconectados no votan.
- **Unanimidad:** la partida MUST terminar, con el resultado anticipado, en cuanto todos los que votan han aceptado. Si alguien rechaza, la votación MUST terminar sin cambios.
- **Un solo humano:** si quien propone es el único humano conectado, la partida termina al proponer.
- **Caducidad:** una votación sin respuesta de todos MUST caducar a los 60 segundos, sin cambios.
- **Desconexión:** si un votante se desconecta durante la votación, su voto deja de hacer falta.
- **Pausa:** mientras dura la votación, la IA MUST esperar, como en las pausas de la partida en red.
- **Límites:** solo puede haber una votación abierta a la vez. Un jugador cuya propuesta fue rechazada o caducó MUST NOT poder proponer de nuevo hasta pasado un minuto. El servidor MUST rechazar con un código de error las propuestas que no cumplan estas condiciones.
- **Lo que se ve:** todos los jugadores de la sala MUST ver la votación abierta, quién la propuso, quién ha aceptado y el marcador con el que se decidiría. Al terminar la votación, MUST ver si terminó la partida o se rechazó.

#### Scenario: Todos aceptan
- **WHEN** en una sala con tres humanos uno propone terminar y los otros dos aceptan
- **THEN** la partida termina con el resultado anticipado y todos ven la pantalla final

#### Scenario: Uno rechaza
- **WHEN** en una sala con dos humanos uno propone terminar y el otro rechaza
- **THEN** la partida sigue, los dos ven que se rechazó y quien propuso no puede proponer de nuevo durante un minuto

#### Scenario: Caduca
- **WHEN** nadie responde a una propuesta en 60 segundos
- **THEN** la votación se cierra sin terminar la partida

#### Scenario: Solo con la IA
- **WHEN** en una sala con un humano y tres IAs el humano propone terminar
- **THEN** la partida termina al proponer

#### Scenario: Juego sin marcador
- **WHEN** un jugador propone terminar en una sala de un juego que no admite terminar antes
- **THEN** el servidor rechaza la propuesta con un código de error

### Requirement: Crear salas solo desde la app
Crear una sala, desde «Jugar en red → Crear sala» o con «Empezar en red» en las opciones de un juego, MUST estar disponible solo en la app de Android. En la web, en cualquier navegador, esos botones MUST NOT aparecer. En su lugar, la web MUST mostrar «Para crear una sala, descarga la app» con el enlace a la ficha de Google Play. Unirse con el enlace de una invitación o con el código MUST seguir funcionando en la web. El servidor MUST seguir aceptando la creación de salas de cualquier cliente. El pie del menú de la web MUST tener además el enlace «Descarga la app en Google Play»; en la app MUST NOT aparecer.

#### Scenario: Pie del menú en la web
- **WHEN** alguien abre el menú en el navegador
- **THEN** el pie del menú tiene el enlace a la app en Google Play, junto al idioma y la política de privacidad

#### Scenario: Jugar en red en la web
- **WHEN** alguien abre «Jugar en red» en el navegador
- **THEN** puede unirse con un código, no ve «Crear sala» y ve el enlace a la app en Google Play

#### Scenario: Opciones de un juego en la web
- **WHEN** alguien abre en el navegador las opciones de la Escoba
- **THEN** ve «Empezar partida» y el aviso con el enlace a Google Play, pero no «Empezar en red»

#### Scenario: Invitación en la web
- **WHEN** alguien abre en el navegador el enlace de una sala creada desde la app
- **THEN** entra en la sala de espera como siempre

#### Scenario: En la app
- **WHEN** alguien abre «Jugar en red» en la app de Android
- **THEN** puede crear salas y unirse, como hasta ahora

### Requirement: La sala empieza sola
Una sala MUST empezar sola 60 segundos después de crearse si nadie la ha empezado antes. Al empezar sola, los asientos libres los ocupa la IA, como al empezar el anfitrión. El anfitrión MUST poder empezar antes. La información de la sala MUST incluir los milisegundos que faltan para empezar, y la sala de espera MUST mostrar la cuenta atrás.

#### Scenario: Nadie más entra
- **WHEN** Ana crea una sala de Escoba de 2 y no entra nadie en 60 segundos
- **THEN** la partida empieza sola, con la IA en el otro asiento

#### Scenario: El anfitrión no espera
- **WHEN** Luis entra en la sala de Escoba de 2 de Ana a los 10 segundos y Ana pulsa «Empezar»
- **THEN** la partida empieza en ese momento

### Requirement: Volver a «Jugar en red» sin salir de la sala
Desde la sala de espera, el anfitrión MUST poder volver a «Jugar en red» con «Invitar jugadores» sin salir de su sala. Allí, el bloque «Crear sala» MUST mostrar su sala con:
- el juego y el código;
- los jugadores que esperan dentro;
- cuántos asientos faltan;
- la cuenta atrás;
- el botón «Volver a la sala».

«Invitar» en la lista de jugadores MUST invitar a esa sala sin pedir el juego. Cuando la partida empieza, el anfitrión MUST pasar a la mesa desde cualquier pantalla de red.

#### Scenario: Invitar desde la sala creada
- **WHEN** Ana crea una sala de Brisca, pulsa «Invitar jugadores» y después «Invitar» junto a Luis
- **THEN** Ana ve en «Crear sala» su sala de Brisca con la cuenta atrás, y Luis recibe la invitación a esa sala sin que Ana elija el juego otra vez

### Requirement: Partidas abiertas
La pantalla «Jugar en red» MUST mostrar a todos los jugadores conectados, en la app y en la web, las salas que todavía no han empezado y tienen asientos libres. De cada sala MUST verse el juego, el nombre del anfitrión, cuántos jugadores faltan y la cuenta atrás, con el botón «Unirme», que entra en la sala de espera. Una sala MUST dejar de aparecer al empezar o al llenarse.

#### Scenario: Unirse desde la web
- **WHEN** Ana crea en la app una sala de Escoba de 4 y Luis, en la web, abre «Jugar en red»
- **THEN** Luis ve la sala de Escoba de Ana con «Faltan 3» y la cuenta atrás, y al pulsar «Unirme» entra en la sala de espera

### Requirement: Reloj medido por el servidor
En los juegos que declaran un reloj (hoy, el Ajedrez), si la configuración de la sala lo lleva, el servidor MUST medir el tiempo de cada asiento:
- al empezar la partida, y en cada revancha, cada asiento MUST tener el tiempo completo que da la configuración;
- MUST correr solo el reloj del asiento que tiene que actuar, sea un jugador, la IA de un asiento libre o la IA que releva a un desconectado; al aplicarse una jugada, el tiempo gastado se descuenta y pasa a correr el del asiento que actúa después;
- el reloj MUST seguir corriendo durante las pausas pedidas por los paneles y mientras el jugador está desconectado;
- cuando el reloj de un asiento llega a cero y la acción de tiempo agotado es legal para él, el servidor MUST jugarla por ese asiento, y la partida termina como dicten las reglas del juego;
- al terminar la partida, los relojes MUST pararse.

Cada mensaje de partida MUST llevar el tiempo que le queda a cada asiento en el momento de enviarlo y qué asiento corre. Los clientes MUST NOT poder jugar la acción de tiempo agotado: el servidor no la incluye en sus jugadas legales y la rechaza como jugada no permitida.

#### Scenario: Se acaba el tiempo en red
- **WHEN** en una sala de Ajedrez con 5 minutos le toca mover a un jugador y pasan 5 minutos sin que mueva
- **THEN** el servidor juega por él el tiempo agotado y los dos reciben el fin de la partida, con la victoria del rival si este tiene material para dar mate

#### Scenario: El tiempo gastado se descuenta
- **WHEN** en una sala con 10 minutos las blancas tardan 20 segundos en mover
- **THEN** el mensaje siguiente dice que a las blancas les quedan 9:40, que a las negras les quedan 10:00 y que corre el reloj de las negras

#### Scenario: Un cliente no puede agotar su tiempo
- **WHEN** un cliente envía la acción de tiempo agotado con tiempo en su reloj
- **THEN** el servidor la rechaza con el error de jugada no permitida y la partida sigue igual

#### Scenario: Una jugada que llega con el tiempo agotado
- **WHEN** la jugada de un jugador llega al servidor después de que su reloj haya llegado a cero
- **THEN** el servidor aplica el tiempo agotado en lugar de la jugada, sin mensaje de error, y los dos reciben el fin de la partida

#### Scenario: Revancha con reloj
- **WHEN** termina una partida con reloj y el anfitrión pide la revancha
- **THEN** la partida nueva empieza con el tiempo completo para cada asiento
