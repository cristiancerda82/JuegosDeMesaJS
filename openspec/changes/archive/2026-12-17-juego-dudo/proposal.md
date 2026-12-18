## Why

El Dudo es el juego de dados de farol de América del Sur: cada uno ve solo sus dados bajo el cubilete y se apuesta cuántos hay de un número en toda la mesa, hasta que alguien duda. Sigue al Póquer de dados en la tanda de dados, y es el primero de la familia «Dados» con información oculta. La fuente del proyecto es la *Enciclopedia de los juegos de mesa 2000* (pp. 174–176), que deja abiertas varias cosas. El usuario decidió:
- los ases (los unos) son comodín, como se juega: pasar a ases pide al menos la mitad de la cantidad y volver de ases a otro número, el doble más uno; quien abre no puede empezar con ases;
- «calzar» (decir que la apuesta es exacta) como opción, desactivada por defecto;
- la ronda «palafico» la primera vez que un jugador se queda con un dado: la abre él, puede empezar con ases, los ases no son comodín y nadie cambia de número.

## What Changes

- **Juego nuevo, el Dudo**, con cinco dados por jugador, de 2 a 6 jugadores (4 por defecto), cada uno por su cuenta:
  - **La ronda:** todos tiran a la vez y cada uno ve solo los suyos. Por turnos, cada uno apuesta cuántos dados de un número hay en la mesa contando todos, sube la apuesta anterior o duda de ella.
  - **Subir:** más dados del mismo número, o los mismos o más de un número mayor. A ases se pasa con al menos la mitad de la cantidad (redondeando hacia arriba) y de ases a otro número con al menos el doble más uno.
  - **Ases comodín:** cuentan para el número apostado, salvo que se aposte a ases o en la ronda palafico.
  - **Dudar:** se levantan los cubiletes y se cuentan; si hay al menos los apostados, pierde un dado quien duda y, si no, quien apostó. Quien pierde el dado abre la ronda siguiente.
  - **Calzar (opción):** en su turno, un jugador dice que la apuesta es exacta; si acierta recupera un dado (hasta cinco) y, si no, pierde uno. En los dos casos abre él la ronda siguiente.
  - **Palafico:** la primera vez que un jugador se queda con un dado, la ronda siguiente la abre él, los ases no son comodín, puede empezar con ases y nadie puede cambiar de número, solo subir la cantidad.
  - **Fin:** quien pierde su último dado queda fuera, y abre el siguiente a su izquierda; gana el último que conserva dados.
- **IA de tres niveles:**
  - la básica cuenta sus dados y espera la media en los ocultos, duda cuando la apuesta pasa de lo esperado y sube con el número del que más tiene;
  - la difícil calcula la probabilidad de cada apuesta teniendo en cuenta lo que han apostado los demás, y decide dudar, calzar o subir con ella. Como en el Mentiroso, no simula: al repartir al azar los dados ocultos no se ven los faroles.
- **Red:** como el resto de juegos con IA, sin que nadie vea los dados de los demás antes de tiempo.
- **Cliente:**
  - el Dudo en la familia «Dados», con su miniatura;
  - sus opciones: jugadores y calzar;
  - su mesa:
    - los dados propios y el cubilete de cada rival con cuántos dados le quedan;
    - la apuesta en curso y las de la ronda;
    - el selector de cantidad y número, y los botones de apostar, dudar y calzar;
    - el aviso de la ronda palafico;
    - el resumen de cada ronda con todos los dados descubiertos;
  - la guía con ejemplos comprobados y «Un poco de historia», el consejo del modo asistido y los textos en español, inglés y portugués.

## Capabilities

### New Capabilities
- `juego-dudo`: las reglas del Dudo (dados, ronda, apuestas, ases comodín, dudar, calzar, palafico, eliminación, partida y vista).

### Modified Capabilities
- `menu-juegos`: «Familias de juegos» añade el Dudo a la familia «Dados».
- `niveles-ia`: «Tres niveles en cada juego contra la máquina» añade el Dudo, y se añade su nivel difícil.
- `ia-jugadores`: se añade la IA básica del Dudo.
- `mesa-cliente`: se añaden el Dudo en la suite y su mesa.

## Impact

- **Motor:**
  - `juegos/dudo.ts`, nuevo;
  - `ia/dudo-basica.ts`, nuevo, con la básica y la difícil;
  - `ia/ias.ts`, `index.ts` y la red, junto con sus tests.
- **Cliente:**
  - `MesaDudo.svelte`, nueva, que usa `Dado.svelte` tal como está;
  - el registro del juego: `juegos.ts`, `partida.ts`, las opciones, el catálogo con su miniatura, el asistente y `temas.ts`;
  - los textos y la guía en los tres idiomas;
  - el E2E;
  - los números de juegos en los tests y en `docs/ficha-play.md`.
- **Servidor:** no cambia su código, pero tiene que llevar el motor nuevo para crear salas del Dudo.
- **Orden:** los deltas MODIFIED de `menu-juegos` y `niveles-ia` parten de los del change `juego-poquer-dados`, que tiene que archivarse antes que este.
