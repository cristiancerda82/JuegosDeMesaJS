## Why

El filtro por baraja del menú tiene tres valores: Todas, Española y Francesa. Los juegos sin baraja (las familias «Tablero» y «Dados») solo aparecen con «Todas». Por eso no hay forma de ver solo esos juegos: al elegir una baraja desaparecen, y con «Todas» quedan mezclados entre las diez familias de naipes. La tanda de dominó y dados que viene ahora añadirá más juegos sin baraja, así que conviene poder filtrarlos ya.

## What Changes

- El filtro por baraja tiene un cuarto valor, **«Otros»**, después de «Francesa». Muestra solo los juegos que no usan baraja, es decir, hoy las familias «Tablero» y «Dados».
- La familia «Magia» sigue apareciendo con todos los filtros, también con «Otros», como hasta ahora.
- Con «Otros», el buscador solo encuentra juegos sin baraja, y los trucos de magia por su nombre, igual que con los demás filtros.
- El filtro «Otros» se recuerda en el dispositivo como los demás. Un valor guardado desconocido sigue leyéndose como «Todas».
- En el móvil, los cuatro botones del filtro caben en una fila a 360 px de ancho.
- Textos en español, inglés y portugués: «Otros», «Other» y «Outros».

## Capabilities

### New Capabilities

### Modified Capabilities

- `menu-juegos`: el requisito «Filtro por baraja» añade el valor «Otros», que muestra solo los juegos sin baraja.

## Impact

- **Código del cliente:**
  - `menu/catalogo.ts`: `pasaFiltro` acepta el filtro `'otros'`;
  - `menu/preferencias.ts`: `FiltroBaraja` y `leerFiltro`;
  - `pantallas/Menu.svelte`: la lista de filtros y su estilo en el móvil;
  - `magia/PantallaTruco.svelte`: con «Otros» elige la baraja española, como con «Todas»;
  - textos `menu.filtros` en es, en y pt.
- **Tests:**
  - `catalogo.test.ts` y `preferencias.test.ts`;
  - los E2E `menu.spec.ts` y `compacto.spec.ts`.
- Sin cambios en el motor, el servidor ni los datos guardados.
