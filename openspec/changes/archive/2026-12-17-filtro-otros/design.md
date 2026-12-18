## Context

El filtro por baraja vive en el cliente:
- `FiltroBaraja = Baraja | 'todas'` está en `menu/preferencias.ts`; `leerFiltro` lee el valor guardado en `juegos-de-mesa/filtro-baraja`.
- `pasaFiltro(id, filtro)` está en `menu/catalogo.ts`. Los juegos sin baraja tienen `barajas: []` y hoy solo pasan con `'todas'`.
- `Menu.svelte` pinta los botones a partir de `filtros = ['todas', 'espanola', 'francesa']`, y los textos están en `menu.filtros`.
- La magia no pasa por `pasaFiltro`, porque se muestra siempre. `PantallaTruco` toma la baraja del filtro si es francesa y, si no, la española.

## Goals / Non-Goals

**Goals:**
- Un valor «Otros» que deja ver solo los juegos sin baraja (Tablero y Dados), que se recuerda y sirve también en la búsqueda.

**Non-Goals:**
- Familias nuevas o cambios en las familias existentes.
- Cambiar la regla de la magia, que sigue apareciendo con todos los filtros.

## Decisions

1. **«Otros» se define como `barajas.length === 0`.** No hace falta una lista de familias. Así, cualquier juego nuevo de tablero, de dados o de dominó entra solo, sin tocar el filtro. La alternativa, filtrar por familia, obligaría a mantener la lista a mano.
2. **El tipo `FiltroBaraja` pasa a ser `Baraja | 'todas' | 'otros'`.** `pasaFiltro` lo recibe en lugar de `Baraja | 'todas'`, y `leerFiltro` acepta `'otros'`. El valor guardado mantiene la misma clave, así que un dispositivo con un filtro guardado no cambia.
3. **La magia se queda con todos los filtros.** Es lo que dice su requisito, y con «Otros» la familia es fácil de encontrar. `PantallaTruco` elige la española con «Otros», como con «Todas».
4. **Cuatro botones en el móvil.** Hoy caben tres con holgura. Si a 360 px no caben cuatro, primero se reduce el relleno horizontal de `.filtro` en la regla del móvil. No se cambia el texto. El E2E de `compacto` lo comprueba midiendo que los botones están en la misma fila y que su texto no se desborda.

## Risks / Trade-offs

- [En inglés, «Other» puede leerse como «otra baraja»] → Se acepta: es corto, y el resultado (Tablero y Dados) lo aclara en cuanto se pulsa.
- [Con «Otros» y un buscador sin juegos sin baraja que coincidan, saldría el aviso de que no hay juegos aunque haya trucos] → Mismo comportamiento que con los demás filtros: si hay trucos que coinciden, se muestran y no sale el aviso.
