## Why

El Eleusis es el juego de cartas de deducción por excelencia: alguien piensa una regla secreta sobre qué carta puede seguir a cuál, y los demás la descubren jugando. No hay nada parecido en el catálogo, que es todo de bazas, combinaciones, captura o descarte. Además, en una app encaja especialmente bien porque la app puede hacer el papel de quien inventa la regla.

## What Changes

- Nuevo juego **Eleusis**, de 2 a 6 jugadores cada uno por su cuenta (3 por defecto), contra la IA y en red. La app hace de «Dios»: elige en secreto la regla de cada ronda y dice si cada carta la cumple.
- **Las cartas:** dos barajas francesas de 52.
- **La regla secreta:** dice qué cartas pueden seguir a la última carta correcta de la fila; se elige al azar de un catálogo fijo. Ejemplos:
  - alternar rojo y negro;
  - mismo palo o mismo número que la anterior;
  - más alta que la anterior, y tras una K, cualquiera.
  - Cada regla del catálogo deja jugar, sea cual sea la carta anterior, más o menos entre la cuarta parte y la mitad de las cartas.
- **El reparto:** 12 cartas a cada jugador y una carta boca arriba que empieza la fila.
- **El turno:** el jugador elige una de estas opciones:
  - **Jugar una carta.** Si cumple la regla, va a la fila. Si no, queda debajo de la última carta correcta, a la vista de todos, y el jugador roba 2 cartas.
  - **Decir «No tengo jugada».** Enseña la mano.
    - Si tiene razón, devuelve la mano al mazo y recibe 4 cartas menos.
    - Si se equivoca, la app juega por él una de sus cartas correctas y roba 3.
  - **Adivinar la regla**, eligiéndola del catálogo.
    - Si acierta, la ronda termina.
    - Si falla, roba 3 cartas y la regla que dijo queda descartada, a la vista de todos.
- **La ronda termina** cuando un jugador se queda sin cartas, cuando alguien adivina la regla o cuando se acaba el mazo. Después se enseña la regla.
- **Los puntos:**
  - cada uno se apunta las cartas que le quedan en la mano;
  - quien se queda sin cartas o adivina la regla se apunta 0.
  - Se juegan tantas rondas como jugadores (con una regla nueva en cada una) y gana quien tiene menos puntos.
- **Opciones:**
  - el número de jugadores;
  - las reglas del catálogo: solo sencillas (las de la carta anterior por color, palo, número o paridad) o todas (también las que comparan números o combinan dos condiciones);
  - el nivel de la IA;
  - el modo asistido.
- **IA del Eleusis:**
  - lleva la cuenta de qué reglas del catálogo siguen siendo posibles con lo que se ve en la fila y debajo de ella;
  - juega la carta que más reglas posibles cumple;
  - dice «No tengo jugada» cuando ninguna carta suya cumple ninguna regla posible;
  - adivina cuando solo queda una regla posible;
  - la fácil se equivoca a veces, y la difícil se arriesga a adivinar antes, eligiendo la regla más probable.
- El servidor de salas admite el Eleusis como un juego más en red.
- **Cliente:**
  - la fila de cartas correctas con las rechazadas debajo de cada una;
  - la mano;
  - los botones «No tengo jugada» y «Adivinar la regla», con la lista del catálogo;
  - el aviso de lo que hace cada rival;
  - el resumen de cada ronda con la regla desvelada y la pantalla de fin;
  - el Eleusis en la familia «Descarte»;
  - la guía con ejemplos comprobados y su historia;
  - el consejo del modo asistido.
- **Fuera de alcance:**
  - que un jugador invente la regla;
  - el papel de profeta del Eleusis original;
  - escribir la regla con palabras propias (se adivina eligiéndola del catálogo).

## Capabilities

### New Capabilities
- `juego-eleusis`: reglas del Eleusis:
  - el catálogo de reglas;
  - el reparto;
  - jugar una carta;
  - «No tengo jugada»;
  - adivinar la regla;
  - fin de ronda y puntos;
  - la vista sin la regla secreta.

### Modified Capabilities
- `ia-jugadores`: se agrega la IA básica del Eleusis.
- `niveles-ia`: el Eleusis entra en los juegos con tres niveles.
- `mesa-cliente`: el menú incluye el Eleusis con su mesa y su fin de partida.
- `menu-juegos`: el Eleusis entra en la familia «Descarte».

## Impact

- `packages/engine`:
  - **Nuevos:** `juegos/eleusis.ts`, `juegos/eleusis-reglas.ts` (el catálogo) e `ia/eleusis-basica.ts`, con sus tests y la suite genérica del contrato.
  - **Registro:** en `IAS`, en `red.ts`, en la tabla de niveles y en el fin anticipado.
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Nuevo:** `mesas/MesaEleusis.svelte`.
  - **Cambian:**
    - el registro, las opciones y el catálogo;
    - los textos en tres idiomas (con el nombre de cada regla), la guía y sus ejemplos;
    - la pantalla de fin, los E2E y la ficha de Play.
- No hay dependencias nuevas.
- Se archiva después de `juego-tamalou`.
