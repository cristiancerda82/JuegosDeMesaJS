## 1. Mapa de reglas

- [x] 1.1 Inventario de los códigos de motivo y las claves de consejo que usa cada familia de juegos con modo asistido.
- [x] 1.2 `ayuda/temas.ts`: mapa de cada juego (77) de código a sección, generado buscando en los títulos de la guía en español; sin párrafo resaltado.
- [x] 1.3 Test: cada sección referida existe, con el mismo número de secciones en español, inglés y portugués, y no es la historia, los consejos ni el objetivo; la escoba y el triunfo de la Brisca apuntan a su título.

## 2. Interfaz

- [x] 2.1 `ComoSeJuega` admite mostrar una sola sección (`seccion`) con «Ver la guía completa», en lugar de extraer otro componente.
- [x] 2.2 El panel de la regla es la guía de siempre (`ComoSeJuega`) con esa sección: pausa la partida y se cierra con «Cerrar», «Atrás» y al tocar fuera; «Ver la guía completa».
- [x] 2.3 `Asistente.svelte`: botón «📖 Regla» en la sugerencia, el comentario y el consejo de fase cuando el mapa tiene sección.
- [x] 2.4 Textos en español, inglés y portugués.

## 3. Pruebas

- [x] 3.1 E2E: en la Brisca con el modo asistido, «Regla» de la sugerencia abre solo la sección relacionada, «Ver la guía completa» la abre entera y al cerrar sigue la partida; la mesa sigue cabiendo en 360 × 640 con el botón.
- [x] 3.2 Verificación completa: vitest del cliente, Playwright entero, svelte-check, eslint, prettier y `openspec validate --strict`.

## 4. Publicación

- [ ] 4.1 Revisión del usuario.
