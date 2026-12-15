## Context

Hasta ahora todo lo que abre el menú es un juego: un `Juego` del motor con su `DefJuego` en el cliente, su mesa, sus opciones, su IA, su guía y sus estadísticas. Un truco de magia no encaja en ese molde: no hay rivales, ni turnos, ni partida que guardar, ni se gana o se pierde. Lo que sí comparte con los juegos es la baraja (los `IdCarta` del motor y las cartas SVG del cliente), el menú por familias y la forma de comprobar las reglas con tests.

Los ocho trucos elegidos son automáticos: su método funciona siempre, sea cual sea lo que haga el espectador, porque se basa en cuentas, en invertir el orden al contar o en una carta de referencia. Esa propiedad se puede comprobar con fast-check, igual que las reglas de los juegos.

Fuente: el libro «Trucos de magia con naipes» de Santiago de la Riva (texto extraído en `scratchpad/nuevos/trucos-de.txt` de la sesión de7702e7, o del PDF de `JuegosDeMesaJS_Docs\nuevos`). Se toman los principios, no el texto.

## Goals / Non-Goals

**Goals:**

- Ocho trucos con dos modos: la app hace de mago con una baraja en pantalla y la app enseña el truco para una baraja de verdad.
- Que cada truco salga siempre, comprobado con tests de propiedades.
- Que el mago de la app no haga trampa: solo usa la información de un mago de verdad.
- Reutilizar el menú por familias, el buscador y las cartas.

**Non-Goals:**

- Los demás trucos del libro, los trucos en red, las estadísticas, los favoritos y los últimos jugados de los trucos, y los anuncios en los trucos.
- Una «partida» guardada de un truco: si se cierra a medias, se empieza de nuevo.
- Animaciones elaboradas de mezcla: basta con que se vea qué cartas se mueven.

## Decisions

### 1. Los trucos no son juegos

Los trucos tienen su propio registro, `IdTruco` y `TRUCOS` en `packages/client/src/magia/trucos.ts`, en lugar de ser `IdJuego` con un `DefJuego`. Meterlos como juegos obligaría a inventar una IA, un resultado, estadísticas y una partida guardada que no tienen sentido, y a tocar las decenas de sitios que recorren `JUEGOS`. Con un registro aparte, nada de lo que trata a los juegos (estadísticas, red, guardado, anuncios, asistente) ve los trucos.

Cada entrada de `TRUCOS` lleva: `id`, nombre, descripción, tres cartas de muestra, el componente Svelte del modo «Hazme magia» y la clave de su explicación en los textos.

### 2. La mecánica de cada truco en el motor

`packages/engine/src/magia/` tiene un módulo por truco con funciones puras sobre `readonly IdCarta[]` (la baraja de arriba abajo, boca abajo) y las operaciones comunes en `magia/baraja.ts`: repartir carta a carta en un montón (invierte el orden), pasar n cartas de arriba abajo, cortar, mezclar con un `Generador`, partir en paquetes. Cada truco exporta:

- los pasos del espectador, que reciben la baraja y sus decisiones (números pensados, cortes, carta elegida, frase…) y devuelven la baraja nueva;
- su **mago**: una función que recibe solo la información pública (lo que el espectador dice en voz alta y lo que el mago ve o cuenta) y devuelve lo que descubre (una carta, una posición o dos valores).

Los tests de cada truco usan fast-check: para cualquier baraja, cualquier carta pensada y cualesquiera decisiones, lo que descubre el mago es la carta o el número del espectador. Como el mago no recibe la carta pensada, el test comprueba a la vez que el truco funciona y que no hace trampa.

Que la mecánica viva en el motor y no en el cliente sigue el principio del proyecto (reglas puras, deterministas y testeadas aparte de la interfaz) y permite comprobar los ejemplos de la explicación con el mismo código.

### 3. Lo que sabe el mago de cada truco

| Truco | El mago recibe |
| --- | --- |
| Afinidad de números | su propia carta y el resultado que escribe el usuario |
| El piano | nada: el efecto sale solo |
| Cartas simpáticas | nada: el mago solo corta y extiende |
| La frase mágica | la frase (dicha en voz alta) y las cartas que él reparte; nunca el número apartado |
| Los tres paquetes | la carta clave (la primera que sale) y el lugar en que salió la carta pensada |
| Un truco siempre posible | la guía y su lugar, la baraja final y la carta que el usuario dice al final |
| Haz lo mismo que yo | la última carta de la baraja que entrega (la clave) y la baraja del usuario al final |
| Transmisión mental | cuántas cartas enseñó antes de dejarlas en la mesa (su cuenta secreta) y las cartas que se reparten |

«Un truco siempre posible» deja la carta arriba o abajo y el mago no puede saber cuál: el usuario dice su carta (en el libro, en voz alta) y el mago enseña la de arriba o la de abajo. Es información pública en ese momento del truco.

### 4. El modo «Hazme magia»

`PantallaTruco.svelte` muestra el nombre, la descripción, la elección de la baraja (española o francesa; al empezar, la del filtro del menú si es una, o la española) y los dos botones. «Hazme magia» monta el componente del truco, que es una pequeña máquina de pasos:

- cada paso tiene una instrucción y los controles que necesita (tocar una carta, «pasar una carta», «cortar aquí», «mezclar», un campo de número o de texto, «sigue»);
- el componente guarda la baraja y las decisiones del usuario en su estado y llama a los pasos del motor; al final llama al mago con la información pública y enseña lo que descubre;
- «Otra vez» reinicia el truco con una baraja nueva.

La carta que el usuario mira se enseña en un panel que tapa con el dedo («Mírala y tócala para taparla»); las cartas pensadas se eligen sin tocarlas (la app enseña un abanico y dice «piensa una»). Cuando el truco necesita que el usuario cuente o reparta tantas cartas como un número pensado, lo hace tocando «pasar una carta» las veces que quiera, sin escribir el número.

Si el mago descubre una carta que el usuario no reconoce, el usuario puede pulsar «No era mi carta» y la app le explica qué paso suele fallar en ese truco.

### 5. El modo «Aprende el truco»

Una explicación con secciones fijas (efecto, lo que hace falta, pasos, el secreto, consejos), en el mismo estilo que la guía de los juegos (`ComoSeJuega`), pero con su propio componente `ExplicacionTruco.svelte` y sus textos en `textos/…/magia.ts`. El secreto de cada truco lleva un ejemplo con números concretos que un test comprueba con el motor (como los ejemplos de las guías).

### 6. La familia en el menú

`IdFamilia` gana `'magia'`, que se muestra la última. `Menu.svelte` pinta su tarjeta con el número de trucos y, al abrirla, una tarjeta por truco (`TarjetaTruco.svelte`, con las tres cartas de muestra como `TarjetaJuego`). El buscador busca también en los trucos (por nombre y por «magia»). Los filtros de baraja no ocultan los trucos. `CATALOGO` no cambia: los trucos no son `IdJuego`.

`App.svelte` gana la pantalla `{ tipo: 'truco'; truco: IdTruco }`; el botón atrás de Android vuelve al menú, a la familia «Magia».

### 7. Afinidad de números con la baraja española

Se usan solo cartas sin figura: del 1 al 9 en la francesa y del 1 al 7 en la española. Si al repartir sale una figura se descarta y se reparte otra, como en el libro.

## Risks / Trade-offs

- [En pantalla, el usuario sabe que la app «podría» mirar] → el valor está en el efecto y en aprenderlo; la regla del mago honrado se cumple y se comprueba con tests, y el modo «Aprende» enseña a hacerlo de verdad.
- [Ocho trucos con interfaz propia son mucho trabajo de cliente] → la máquina de pasos y los controles se comparten (`magia/Pasos.svelte`, `magia/Abanico.svelte`, `magia/Monton.svelte`); cada truco solo define sus pasos.
- [Explicaciones largas en tres idiomas] → texto propio, breve y por secciones; el test de completitud obliga a tenerlas todas.
- [La familia «Magia» cuenta como un hueco más en el menú compacto] → revisar `compacto.spec.ts` (familias visibles en 390 × 844).

## Migration Plan

No hay datos que migrar. Se publica con el cliente; el servidor no cambia.
