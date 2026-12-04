## 1. Componentes

- [x] 1.1 `Eleccion.svelte`: fila plegada con el título y el valor elegido, y lista desplegable (hoja abajo en el móvil); se cierra al elegir, con «Escape», al tocar fuera y con «Atrás».
- [x] 1.2 `Interruptor.svelte`: casilla de una línea con `role="switch"` y la descripción tras un botón «i».

## 2. Opciones

- [x] 2.1 Inventario de los grupos de `Opciones.svelte` que no siguen el patrón `fieldset` + `legend` + radios o casilla.
- [x] 2.2 Sustituir cada grupo de radios por `Eleccion` y cada variante de sí o no por `Interruptor`, manteniendo los `bind` y los `data-testid`.
- [x] 2.3 El modo asistido y «Permitir el modo asistido» con `Interruptor`.
- [x] 2.4 Cabecera con «¿Cómo se juega?» y la estrella; botones fijos abajo; pantalla corta en 360 × 640 px.

## 3. Menú y demás pantallas

- [x] 3.1 Barra del menú con la búsqueda, ★, ↺ y ⚙; quitar los botones flotantes.
- [x] 3.2 «Jugar en red» y «Continuar» como botones de una línea.
- [x] 3.3 `TarjetaFamilia` compacta y vistosa; las ocho familias en una pantalla de 390 × 844 px.
- [x] 3.4 Juegos de una familia en filas compactas.
- [x] 3.5 `Ajustes.svelte` con el dorso, la velocidad, el idioma y el diseño de las cartas; pie en una fila.
- [x] 3.6 `PantallaRed` sin el hueco y con bloques compactos; cabeceras de red y estadísticas.
- [x] 3.7 Textos nuevos en español, inglés y portugués.

## 4. Pruebas

- [x] 4.1 Ayudas `elegir` y `abrirAjustes` en `e2e/menu.ts` y sustitución en las pruebas.
- [x] 4.2 E2E:
  - cambiar el nivel de la Brisca desde su fila;
  - la Escoba se ve entera en 360 × 640 px;
  - el interruptor del modo asistido lo activa;
  - el menú se ve entero en 390 × 844 px, sin botones encima de las tarjetas;
  - el idioma se cambia desde ajustes;
  - en los solitarios se ven seis filas.
- [x] 4.3 Capturas antes y después a 360, 390 y 1280 px.
- [x] 4.4 Verificación completa: vitest del cliente, Playwright entero, svelte-check, eslint, prettier y `openspec validate --strict`.

## 5. Publicación

- [ ] 5.1 Revisión del usuario en la app y en la web.
