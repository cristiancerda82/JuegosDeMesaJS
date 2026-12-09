## Why

El Tomate es el juego de bazas con baraja española más sencillo y popular de los que recoge Fournier, y el antepasado del Julepe, que ya está en la app: tres cartas, jugar o pasar, y basta con hacer una baza para no llevarse el «tomate». Con el motor de bazas y el bote del Julepe se puede ofrecer con poco riesgo, y sus dos detalles propios, tomar la muestra y la baceta, le dan su carácter.

## What Changes

- Nuevo juego **Tomate**, de 3 a 6 jugadores cada uno por su cuenta (5 por defecto), contra la IA y en red.
- **Las cartas:** la baraja española de 40, con el orden de la Brisca: As, Tres, Rey, Caballo, Sota, 7, 6, 5, 4 y 2.
- **El reparto:** quien da pone 3 fichas en el plato y reparte 3 cartas a cada uno. La carta siguiente del mazo, la **muestra**, queda boca arriba y su palo es el triunfo.
- **Tomar la muestra:** antes de mirar sus cartas, quien da puede tomar la muestra y descartarse de una carta. Si lo hace, juega por obligación y necesita 2 bazas para no llevarse tomate.
- **Jugar o pasar:** cada uno, desde la mano hasta quien da, dice si juega o pasa. Quien pasa no juega la mano ni cobra ni paga.
  - Si no juega nadie, el plato se queda para la mano siguiente.
  - Si solo juega uno, los que pasaron pueden, por orden desde la mano, **tomar la baceta**: jugar contra él con las 3 cartas de arriba del mazo. Si nadie la toma, quien juega se lleva el plato sin jugar.
- **Las bazas:** 3 bazas entre los que juegan, con las obligaciones del Julepe: asistir al palo y superar, fallar con triunfo y superar el triunfo.
- **El cobro:** cada baza vale la tercera parte del plato. Quien juega y no hace ninguna baza se lleva **tomate**: paga lo que valía el plato, que va al plato de la mano siguiente.
- **La baceta**, con dos formas a elegir, como dice el libro:
  - **para la mesa** (por defecto): quien la toma no cobra ni paga. Si el que juega solo se lleva tomate, lo paga al plato.
  - **para sí:** quien la toma juega con esas cartas como si fueran suyas, cobra y paga.
- **La partida:** cada uno empieza con 30 fichas, se juegan 6, 12 o 20 manos (12 por defecto) y gana quien tiene más fichas. Quien se queda sin fichas queda eliminado.
- **Opciones:**
  - el número de jugadores;
  - el número de manos;
  - la baceta para la mesa o para sí;
  - el nivel de la IA;
  - el modo asistido.
- **IA del Tomate:**
  - la normal juega si espera hacer al menos una baza, con la estimación de bazas del Julepe;
  - toma la muestra si es un As o un Tres;
  - toma la baceta para la mesa siempre, porque no arriesga nada, y para sí solo con fichas de sobra;
  - en las bazas, gana cada baza que puede con la carta más barata;
  - la difícil simula las manos sobre cartas reconstruidas, como la del Julepe, y la fácil se equivoca a veces.
- El servidor de salas admite el Tomate como un juego más en red.
- **Cliente:**
  - la mesa del Julepe adaptada: la muestra, el plato, las 3 cartas, jugar o pasar, tomar la muestra y la baceta;
  - el resumen de cada mano con los tomates y la pantalla de fin;
  - el Tomate en la familia «Bazas con contrato o subasta», junto al Julepe;
  - la guía con ejemplos comprobados con el motor y su historia;
  - el consejo del modo asistido.
- **Fuera de alcance:**
  - las reservas aparte del plato (todo va al plato, como en el Julepe);
  - el Tomate «a la ciega»;
  - más de 6 jugadores.

## Capabilities

### New Capabilities
- `juego-tomate`: reglas del Tomate:
  - el reparto y la muestra;
  - tomar la muestra;
  - jugar o pasar;
  - la baceta;
  - las bazas;
  - el cobro y el tomate;
  - el fin de la partida;
  - la vista.

### Modified Capabilities
- `ia-jugadores`: se agrega la IA básica del Tomate.
- `niveles-ia`: el Tomate entra en los juegos con tres niveles.
- `mesa-cliente`: el menú incluye el Tomate con su mesa y su fin de partida.
- `menu-juegos`: el Tomate entra en la familia «Bazas con contrato o subasta».

## Impact

- `packages/engine`:
  - **Nuevos:** `juegos/tomate.ts`, `ia/tomate-basica.ts` e `ia/reconstruir/tomate.ts`, con sus tests y la suite genérica del contrato.
  - **Reutiliza:** las obligaciones de las bazas del Julepe (`cartasObligadas`), su estimación de bazas y su reconstrucción.
  - **Registro:** en `IAS`, en `red.ts`, en la tabla de niveles y en el fin anticipado.
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Nuevo:** `mesas/MesaTomate.svelte`.
  - **Cambian:**
    - el registro, las opciones y el catálogo;
    - los textos en tres idiomas, la guía y sus ejemplos;
    - la pantalla de fin, los E2E y la ficha de Play.
- No hay dependencias nuevas.
- Se archiva después de `juego-giley`.
