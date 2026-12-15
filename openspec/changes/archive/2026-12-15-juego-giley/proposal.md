## Why

El Giley es un juego de envite español con baraja española, de las ferias de ganado, que recogen los dos libros nuevos (Fournier y la enciclopedia de juegos de cartas). En el catálogo, los juegos de apuestas con descarte son de baraja francesa (Póker de cinco cartas, Texas Hold'em). El Giley ofrece lo mismo con la baraja española, con tres rondas de envites intercaladas con el reparto y con una jugada que se entiende al momento: sumar los puntos de un mismo palo.

## What Changes

- Nuevo juego **Giley**, de 2 a 5 jugadores cada uno por su cuenta (4 por defecto), contra la IA y en red.
- **Las cartas:** la baraja española sin ochos, nueves, cuatros, cincos ni seises: 28 cartas, con As, Rey, Caballo, Sota, Siete, Tres y Dos de cada palo.
- **Los puntos de cada carta:** el As vale 11; Rey, Caballo, Sota, Tres y Dos valen 10; el Siete vale 7.
- **La jugada:** la suma de las cartas de un mismo palo, el que más sume. Con cuatro cartas:
  - las cuatro del mismo palo son un **giley**: 41 (As y tres de 10), 40, 38 o 37;
  - con tres del mismo palo, 31, 30, 28 o 27;
  - y así sucesivamente.
- **El torneo:** como en el Póker de cinco cartas, con 100 fichas cada uno. Quien se queda sin fichas queda eliminado y gana quien se queda con todas.
- **La postura:** en cada mano, quien da pone una postura en el centro de la mesa, que sube cada 10 manos (2, 4, 6, 10, 20…) para que el torneo termine.
- **La mano:** el turno de dar pasa al siguiente jugador en cada mano, y habla primero el siguiente a quien da (la mano).
  1. **Primer envite:** se reparten 2 cartas a cada uno y hay una ronda de envites.
  2. **Segundo envite:** los que siguen reciben 2 cartas más y hay otra ronda.
  3. **Descarte:** cada uno, por turno, cambia las cartas que quiera, de 0 a 4.
  4. **Envite final**, y los que siguen enseñan sus cartas.
- **Los envites:** en cada ronda, cada jugador puede pasar, envidar, aceptar (igualar), reenvidar (subir) o no querer (retirarse), sin límite pero nunca más que su resto, con las mismas reglas de apuesta y los mismos botes que el Póker de cinco cartas.
  - Si pasan todos, siguen todos.
  - Si alguien envida y nadie acepta, se lleva el bote sin enseñar sus cartas, y la mano termina.
- **Quién gana el bote:** quien tiene la jugada más alta. Si hay empate, gana el que esté más cerca de la mano. Con botes secundarios, cada bote se lo lleva el mejor de quienes participan en él.
- **Opciones:**
  - el número de jugadores;
  - el nivel de la IA;
  - el modo asistido.
- **IA del Giley:**
  - la normal sigue los consejos de los libros con las dos primeras cartas (envida con dos del mismo palo, acepta con dos del mismo palo o con un As), se descarta de lo que no es de su mejor palo y en el envite final juega según sus puntos;
  - la difícil estima su probabilidad de ganar repartiendo al azar las cartas que no ve, como la del Póker de cinco cartas, y teniendo en cuenta cuántas cartas cambió cada rival;
  - la fácil se equivoca a veces.
- El servidor de salas admite el Giley como un juego más en red.
- **Cliente:**
  - la mesa con las fichas, la postura, el bote, las cartas de cada uno y los botones de los envites, como la del Póker de cinco cartas, y el descarte tocando las cartas;
  - los puntos de la jugada propia a la vista;
  - el resumen de cada mano con las jugadas enseñadas y la pantalla de fin;
  - el Giley en la familia «Envite y apuestas»;
  - la guía con los puntos de las jugadas comprobados con el motor, y su historia;
  - el consejo del modo asistido.
- **Fuera de alcance:**
  - reponer el resto (en el torneo, quien se queda sin fichas queda eliminado);
  - el palo preferente para desempatar;
  - dejar el bote en la mesa si pasan todos en las tres rondas (se sigue la regla de Fournier: si pasan todos en el envite final, todos enseñan).

## Capabilities

### New Capabilities
- `juego-giley`: reglas del Giley:
  - la baraja y los puntos;
  - el torneo y la postura;
  - las tres rondas de envites y el descarte;
  - quién gana cada bote;
  - eliminación y fin;
  - la vista del jugador.

### Modified Capabilities
- `ia-jugadores`: se agrega la IA básica del Giley.
- `niveles-ia`: el Giley entra en los juegos con tres niveles.
- `mesa-cliente`: el menú incluye el Giley con su mesa y su fin de partida.
- `menu-juegos`: el Giley entra en la familia «Envite y apuestas».

## Impact

- `packages/engine`:
  - **Nuevos:** `juegos/giley.ts` e `ia/giley-basica.ts`, con sus tests y la suite genérica del contrato.
  - **Reutiliza:** los botes del Texas Hold'em y las apuestas del Póker de cinco cartas.
  - **Registro:** en `IAS`, en `red.ts`, en la tabla de niveles y en el fin anticipado.
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Nuevo:** `mesas/MesaGiley.svelte`.
  - **Cambian:**
    - el registro, las opciones y el catálogo;
    - los textos en tres idiomas, la guía y sus ejemplos;
    - la pantalla de fin, los E2E y la ficha de Play.
- No hay dependencias nuevas.
- Se archiva después de `juego-eleusis`.
