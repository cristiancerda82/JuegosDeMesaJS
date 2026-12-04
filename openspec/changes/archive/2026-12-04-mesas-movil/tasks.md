## 1. Variables globales

- [x] 1.1 `estilos.css`: `--vh`, `--escala-mesa` y `--escala-rival` en `:root`; reglas del móvil en vertical (`max-width: 600px`) y de lado (`orientation: landscape` y `max-height: 520px`), con `--vw` limitado por `--vh`.
- [x] 1.2 Sustituir `Ndvh` por `calc(N * var(--vh))` en las variables de tamaño de las mesas, como se hizo con `--vw`.
- [x] 1.3 Script de capturas, antes y después, de una mesa por familia en 390 × 800 y 800 × 360.

## 2. Mesa central y rivales

- [x] 2.1 `bazas/Tapete` y `bazas/AsientoRival`, que cubren los 46 juegos de bazas, aplican las escalas.
- [x] 2.2 Inventario de las demás mesas: qué variable es la zona central y cuál los reversos de los rivales. Anotarlo aquí.

  | Grupo | Mesas | Zona central | Reversos de los rivales |
  |---|---|---|---|
  | Bazas (`MesaBazas`) | Los 46 juegos de bazas | `Tapete` (`--carta-mesa` y el tamaño del tapete) | `AsientoRival` (`--ancho-rival`) |
  | Captura y propias con `--ancho-mesa` | Escoba, Scopa, Cirulla y demás de `MesaCaptura`, Casino, Cuarenta, Pishti, Cribbage, Durak, Big Two | `--ancho-mesa` | `--ancho-rival` |
  | Con `--ancho-rival` propio | Mentiroso, Ocho loco, Siete y media, Pesca, Chinchón, rummys… (36 declaraciones) | La misma carta que la mano (`--ancho-carta`) | `--ancho-rival` |
  | Reversos ya pequeños | Culo (`--ancho-mini`, 30 px), Hold'em, Blackjack | Sin cambio | Sin cambio: con 0,7 quedarían ilegibles |
  | Solitarios | Klondike, Spider, FreeCell… | Sin rivales | — |
- [x] 2.3 Aplicar las escalas a esas mesas.
- [x] 2.4 Ajustar los factores y las mesas atípicas con las capturas.

## 3. Pruebas

- [x] 3.1 E2E de lado (800 × 360): el Spider con cartas más pequeñas que en vertical a ese ancho y sus 10 columnas dentro; la Escoba con cartas de al menos 48 px; sin scroll horizontal.
- [x] 3.2 E2E en vertical (390 × 800): en la Brisca, la carta jugada en la baza es más grande que un reverso del rival; en escritorio, los tamaños no cambian.
- [x] 3.3 Verificación completa: vitest del cliente, Playwright entero, svelte-check, eslint, prettier y `openspec validate --strict`.

## 4. Publicación

- [x] 4.1 AAB nuevo con una etiqueta de versión.
- [ ] 4.2 Revisión del usuario en la app y en el navegador del móvil, en vertical y de lado.
