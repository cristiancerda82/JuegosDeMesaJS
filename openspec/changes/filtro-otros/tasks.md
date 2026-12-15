## 1. Filtro

- [x] 1.1 `menu/preferencias.ts`: `FiltroBaraja` incluye `'otros'` y `leerFiltro` lo acepta; test en `preferencias.test.ts`
- [x] 1.2 `menu/catalogo.ts`: `pasaFiltro` deja pasar con `'otros'` los juegos con `barajas` vacía, y solo esos; tests en `catalogo.test.ts`, entre ellos que todo juego pasa con exactamente un valor entre «Otros» y una baraja
- [x] 1.3 `pantallas/Menu.svelte`: botón «Otros» con `data-testid="filtro-otros"` después de «Francesa»; con cuatro botones, la fila cabe a 360 px
- [x] 1.4 `magia/PantallaTruco.svelte`: con «Otros», baraja española
- [x] 1.5 Textos `menu.filtros.otros` en es («Otros»), en («Other») y pt («Outros»)

## 2. E2E y verificación

- [x] 2.1 `menu.spec.ts`: con «Otros» se ven Tablero, Dados y Magia, y ninguna familia de naipes; la búsqueda «domin» encuentra el Dominó y «tute» no encuentra nada; el filtro se recuerda al recargar
- [x] 2.2 `compacto.spec.ts`: los cuatro botones del filtro en una fila a 360 px y sin texto cortado
- [x] 2.3 Ejecutar los tests del cliente, svelte-check, el lint, el formato, los E2E del menú, compacto, idiomas y magia, y `openspec validate --strict`
