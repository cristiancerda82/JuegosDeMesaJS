## 1. Requisito previo

- [x] 1.1 Comprobar que `juego-boston` está integrado en `main` y que `textos.ts` no tiene cambios sin guardar. Si no, esperar: los dos changes tocan el mismo fichero

## 2. Infraestructura de idiomas, solo con el español

- [x] 2.1 Mover el contenido de `packages/client/src/textos.ts` a `textos/es.ts` (`export const ES`, `export type Textos = typeof ES`), y `T.ayuda` y `T.asistente` a `textos/es/ayuda.ts` y `textos/es/asistente.ts` (este con el contenido actual de `asistente/textos.ts`). Ningún texto cambia
- [x] 2.2 `textos.ts` nuevo con `export let T: Textos = ES`, el tipo `Idioma = 'es' | 'en' | 'pt'`, la lista `IDIOMAS_DISPONIBLES` (de momento solo `es`) y `cargarIdioma(id)` con `import()` por idioma; los ~200 `import { T }` siguen igual
- [x] 2.3 `idioma.ts` con `elegirIdioma(param, guardado, navegador)` (design, decisión 3), que solo devuelve idiomas disponibles, y sus tests con la tabla de casos (`pt-BR`, `es-MX`, `en-GB`, `de-DE` → inglés, parámetro inválido, guardado inválido)
- [x] 2.4 `main.ts`: elegir el idioma, `await cargarIdioma`, fijar `lang` y `title`, y después importar `App.svelte` con `import()`. Añadir un test que falla si `main.ts` importa `App` de forma estática
- [x] 2.5 Selector de idioma en el pie del menú (`<select>` con los nombres propios de los idiomas disponibles), que guarda en `juegos-de-mesa/idioma` y recarga. Se oculta mientras solo haya un idioma
- [x] 2.6 `playwright.config.ts` con `locale: 'es-ES'` y helper E2E `conIdioma(page, id)`. `pnpm test`, comprobación de tipos y E2E de escritorio en verde, sin cambios visibles

## 3. Español neutro

- [x] 3.1 Sustituir las formas de «coger» (unas 70) por «tomar», «robar» o «llevarse» según el contexto, en `textos/es*`, `ayuda/ejemplos/*.ts` y `asistente`. Actualizar los E2E y las specs que citen esos textos
- [x] 3.2 Sustituir el «vosotros» (unas 16) por «ustedes» o una forma impersonal
- [x] 3.3 Test unitario que recorre todos los textos en español y falla si aparece «coger» o el «vosotros» (con su lista de excepciones justificadas)

## 4. Ejemplos de las guías con textos en el diccionario

- [x] 4.1 Mover los textos de `ayuda/ejemplos/solitarios.ts`, `bazas-puntos.ts` y `bazas-contrato.ts` a `T.ayuda.ejemplos.<juego>` y dejar en los ficheros solo los datos. Los tests de ejemplos siguen pasando
- [x] 4.2 Lo mismo con `bazas-evitar.ts`, `combinaciones.ts`, `captura.ts`, `descarte.ts` y `envite.ts`
- [x] 4.3 Comprobar que no queda texto visible en `ayuda/ejemplos/` (búsqueda de cadenas con letras fuera de los ids de carta)

## 5. Errores y textos del motor

- [x] 5.1 Sustituir `NOMBRES_MANO_POKER` del motor por las claves de mano y añadir `T.manosPoker` en el cliente. Actualizar `ayuda/ejemplos/envite.ts` y las mesas de póker
- [x] 5.2 `App.svelte`: mostrar `T.errores.noSePudoEmpezar` en lugar de `r.error` y enviar el detalle a `console.warn`
- [x] 5.3 `T.red.errores[codigo]` para todos los `CodigoError` del servidor, con `mensaje` como reserva para códigos desconocidos. Usarlo en `SalaEspera.svelte` y donde se muestre `cliente.error`
- [x] 5.4 Revisar los demás textos que el motor o el servidor exponen a la interfaz (nombres de jugadas, de combinaciones o de bots) y pasarlos al diccionario

## 6. Glosario y comprobaciones de completitud

- [x] 6.1 `textos/GLOSARIO.md` con los términos comunes, los palos y figuras de cada baraja, el tono y la tabla con el nombre de cada juego en es, en y pt (design, decisión 7). Que el usuario revise la tabla de nombres antes de seguir
- [x] 6.2 Test de completitud genérico para cualquier diccionario: recorre las hojas, no admite textos vacíos y llama a cada función con argumentos de muestra. Incluye un aviso de textos idénticos al español, con lista blanca

## 7. Inglés

- [x] 7.1 `textos/en.ts`: menú, opciones, mesas comunes, cartas y palos, fin de partida, estadísticas, red, anuncios, muestrario, temas y errores
- [x] 7.2 Inglés de los juegos de solitarios y de bazas por puntos (opciones, mesas, resúmenes)
- [x] 7.3 Inglés de los juegos de bazas por contrato y de bazas para evitar
- [x] 7.4 Inglés de los juegos de combinaciones, captura, descarte y envite
- [x] 7.5 `textos/en/ayuda.ts`: guías y ejemplos de todas las familias
- [x] 7.6 `textos/en/asistente.ts`: modo asistido
- [x] 7.7 Números (`formatoValor` con punto) y plurales en inglés; búsqueda por nombre en inglés y en español en `menu/catalogo.ts`
- [x] 7.8 Añadir `en` a `IDIOMAS_DISPONIBLES`. Pasar los tests de completitud y la comprobación de tipos, y revisar con el usuario una muestra (menú, Brisca, Klondike, una guía)

## 8. Portugués de Brasil

- [x] 8.1 `textos/pt.ts`: menú, opciones, mesas comunes, cartas y palos, fin de partida, estadísticas, red, anuncios, muestrario, temas y errores
- [x] 8.2 Portugués de los juegos de solitarios y de bazas por puntos
- [x] 8.3 Portugués de los juegos de bazas por contrato y de bazas para evitar
- [x] 8.4 Portugués de los juegos de combinaciones, captura, descarte y envite
- [x] 8.5 `textos/pt/ayuda.ts`: guías y ejemplos
- [x] 8.6 `textos/pt/asistente.ts`: modo asistido
- [x] 8.7 Añadir `pt` a `IDIOMAS_DISPONIBLES`, pasar los tests de completitud y revisar una muestra con el usuario

## 9. Fuera de la interfaz

- [x] 9.1 Android: el nombre de la app en `res/values` (inglés, el de reserva), `values-es` («Juegos de mesa») y `values-pt` («Jogos de Cartas»). Comprobarlo en el emulador con el sistema en inglés y en portugués
- [x] 9.2 `privacidad.html` con las versiones en inglés y portugués, y anclas `#es`, `#en` y `#pt`. El enlace del menú lleva al ancla del idioma activo
- [x] 9.3 Spec de Playwright para las capturas de la tienda, que solo corre con `CAPTURAS_TIENDA=<carpeta>`: genera el gráfico de 1024×500 y 4 capturas de 1080×2160 por idioma
- [x] 9.4 `docs/ficha-play.md` con el nombre, la descripción breve y la completa en es-ES, en-US y pt-BR. Actualizar `docs/publicar-android.md` con los pasos para añadir las traducciones de la ficha

## 10. Pruebas E2E

- [x] 10.1 E2E en inglés y en portugués: el menú, las opciones y una partida de un juego de cada familia, con los textos en el idioma elegido y `lang` correcto
- [x] 10.2 E2E: el nombre accesible de una carta en portugués, «hearts» y «corazones» encuentran Hearts en inglés, y el selector cambia el idioma y conserva la partida guardada
- [x] 10.3 E2E: sin scroll horizontal a 360 × 640 en portugués e inglés en el menú, las opciones y la mesa de un juego de cada familia. Corregir el CSS donde falle
- [x] 10.4 E2E: una sala en red con un jugador en inglés y otro en español, y un error del servidor (sala inexistente) en portugués
- [x] 10.5 `pnpm test`, comprobación de tipos, lint, formato, `openspec validate idiomas --strict` y E2E completos (escritorio, móvil y pwa) en verde

## 11. Publicación

- [x] 11.1 Añadir a la guía y a la memoria del proyecto que cada juego nuevo debe traer sus textos en los tres idiomas
- [ ] 11.2 Generar las capturas en los tres idiomas y un AAB nuevo
- [ ] 11.3 Que el usuario añada las fichas en-US y pt-BR en la Play Console con los textos de `docs/ficha-play.md`
