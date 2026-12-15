## 1. Motor

- [x] 1.1 `engine/src/magia/baraja.ts`: barajas de 40 y 52 en orden, repartir carta a carta en un montón, pasar n de arriba abajo, cortar, mezclar con `Generador`, partir en paquetes; tests
- [x] 1.2 Afinidad de números y El piano: pasos y mago; tests de propiedades (cualquier par de valores; cualquier montón elegido)
- [x] 1.3 Cartas simpáticas y La frase mágica: pasos y mago; tests de propiedades (cualquier corte, números del 1 al 12 y punto de parada; cualquier montón de 1 a 10 y frase más larga), y que una frase corta se rechace
- [x] 1.4 Los tres paquetes, Un truco siempre posible y Haz lo mismo que yo: pasos y mago; tests de propiedades con cualquier carta pensada, mezclas y cortes
- [x] 1.5 Transmisión mental: pasos y mago; tests de propiedades (paquetes de 15, 20 y 25, cualquier carta y cualquier cuenta secreta del mago)
- [x] 1.6 Exportar `magia` desde el índice del motor

## 2. Cliente: base

- [x] 2.1 `client/src/magia/trucos.ts`: `IdTruco`, `TRUCOS` (nombre, descripción, muestra, componente, explicación) en el orden del spec
- [x] 2.2 Familia `magia` en `menu/catalogo.ts` (última) y en `Menu.svelte`: tarjeta de familia con el número de trucos, `TarjetaTruco.svelte`, buscador por nombre y por «magia», sin filtro de baraja; tests del catálogo y del buscador
- [x] 2.3 `App.svelte`: pantalla `truco`, volver al menú en la familia «Magia» (también con el botón atrás)
- [x] 2.4 `magia/PantallaTruco.svelte`: nombre, descripción, baraja (española o francesa), «Hazme magia» y «Aprende el truco»
- [x] 2.5 Piezas comunes: `Pasos.svelte` (instrucción, «sigue», «otra vez», «no era mi carta»), `Abanico.svelte` (pensar sin tocar), `Monton.svelte` (pasar una carta, cortar aquí), carta tapada para mirar en secreto
- [x] 2.6 `magia/ExplicacionTruco.svelte`: efecto, lo que hace falta, pasos, el secreto con su ejemplo y consejos

## 3. Cliente: los trucos

- [x] 3.1 Afinidad de números y El piano
- [x] 3.2 Cartas simpáticas y La frase mágica
- [x] 3.3 Los tres paquetes, Un truco siempre posible y Haz lo mismo que yo
- [x] 3.4 Transmisión mental

## 4. Textos

- [x] 4.1 Español: nombres, descripciones, la familia, los pasos de cada truco, los avisos y las explicaciones (`textos/es.ts` y `textos/es/magia.ts`), con palabras propias y en español neutro
- [x] 4.2 Inglés y portugués (`textos/en/`, `textos/pt/`), y el test de completitud
- [x] 4.3 Test de que el ejemplo del secreto de cada truco sale con el motor

## 5. Pruebas y cierre

- [x] 5.1 E2E `magia.spec.ts`: la familia y el buscador; cada truco en «Hazme magia» de principio a fin, descubriendo la carta o el número; «Aprende el truco» de uno; baraja francesa en uno
- [x] 5.2 Revisar `compacto.spec.ts` y `menu.spec.ts` con la familia nueva
- [x] 5.3 Ejecutar los tests del motor y del cliente, svelte-check, el lint, el formato, los E2E del menú y de la magia, y `openspec validate trucos-magia --strict`
