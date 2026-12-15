## Why

La app ya tiene más de cien juegos de naipes y de tablero, pero nada para quien quiere sorprender a otros con una baraja. Los trucos de magia que funcionan solos (por cuentas, por el orden de las cartas o con una carta de referencia) encajan bien: la app puede hacerlos con una baraja en pantalla y, además, enseñar a hacerlos con una baraja de verdad. Es lo último de la tanda acordada el 2026-12-07 (juegos nuevos, variantes y magia).

## What Changes

- Una familia nueva en el menú, **«Magia»**, después de las de juegos, con un truco por entrada: nombre, descripción, tres cartas de muestra y búsqueda por nombre.
- Ocho trucos automáticos o matemáticos, contados con nuestras palabras a partir de los principios que recoge el libro de Santiago de la Riva (sin copiar su texto):
  - **Números:** «Afinidad de números» (una cuenta mental descubre las dos cartas) y «El piano» (una carta pasa invisible de un montón a otro, contando por parejas);
  - **Se juntan solas:** «Cartas simpáticas» (dos cartas elegidas por separado acaban juntas) y «La frase mágica» (deletreando una frase libre aparece la carta vista);
  - **Carta clave:** «Los tres paquetes», «Un truco siempre posible» y «Haz lo mismo que yo» (con dos barajas de dorso distinto);
  - **Transmisión mental:** se piensa una carta y su posición, se pasan tantas cartas como su posición y la app se para en ella.
- Cada truco tiene dos modos:
  - **«Hazme magia»:** la app hace de mago con una baraja en pantalla. El usuario piensa, mira, cuenta y mueve las cartas tocándolas, y la app descubre la carta o el número. Para descubrirlo, la app usa solo lo que sabría un mago de verdad (lo que se dice en voz alta y lo que el mago ve), nunca la carta que el usuario mira en secreto.
  - **«Aprende el truco»:** la app explica el efecto, lo que hace falta, los pasos, el secreto y consejos para presentarlo, para hacerlo con una baraja de verdad.
- En pantalla se juega con baraja española (40) o francesa (52), a elección.
- Textos en español, inglés y portugués.
- Fuera de este change: los demás trucos del libro (necesitan cartas preparadas o habilidad de manos), los trucos en red, las estadísticas, los favoritos y los últimos jugados de los trucos, y los anuncios en los trucos.

## Capabilities

### New Capabilities

- `trucos-magia`: los trucos de magia, sus dos modos, la baraja en pantalla, la regla de que el mago solo usa la información pública y lo que hace cada uno de los ocho trucos.

### Modified Capabilities

- `menu-juegos`: la familia «Magia» con los trucos, en el menú y en el buscador (requisito nuevo, sin cambiar la tabla de familias de juegos).

## Impact

- **Motor:** un módulo nuevo `packages/engine/src/magia/` con la mecánica pura de cada truco (repartir, contar, deletrear, cortar) y el «mago» de cada uno, que recibe solo la información pública; tests con fast-check de que cada truco sale siempre.
- **Cliente:** `packages/client/src/magia/` (registro de trucos, pantalla del truco con los dos modos y un componente por truco), la familia en `menu/catalogo.ts` y `pantallas/Menu.svelte`, la pantalla nueva en `App.svelte`, y los textos (`textos/es.ts`, `en/`, `pt/`).
- **Pruebas:** tests del motor y del cliente (completitud de textos) y E2E de cada truco en los dos modos.
- Sin cambios en el servidor, la red, las partidas guardadas ni las estadísticas.
