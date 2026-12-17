## Context

La Generala (`juegos/generala.ts`) tiene una hoja fija de 11 casillas (`CATEGORIAS_GENERALA`), `HojaGenerala` es un `Record` con todas ellas y `puntosGenerala` sabe lo que vale cada una, con el extra de las jugadas servidas. La IA básica valora cada casilla frente a `VALOR_MEDIO_GENERALA` y la difícil simula el resto del turno con esa misma valoración. En el cliente, `MesaGenerala` recorre `CATEGORIAS_GENERALA` para dibujar la hoja.

El Yacht cambia solo la hoja: qué casillas hay y lo que valen. Los dados, las tres tiradas, guardar y apuntar son iguales.

## Goals / Non-Goals

**Goals:**
- El Yacht clásico como opción de la Generala, con las 12 casillas y los puntos que eligió el usuario.
- Que las partidas y las salas de Generala de siempre no cambien.
- Que las dos IA y la mesa sirvan para los dos sin duplicar el juego.

**Non-Goals:**
- El bono por los números ni otras versiones modernas del Yacht.
- Un juego aparte en el catálogo: es una opción de la Generala.
- Partidas de un solo jugador.

## Decisions

### 1. Una opción `reglas` en `ConfigGenerala`
`reglas?: 'generala' | 'yacht'`, con `reglasGenerala(config)` que da `'generala'` si falta. Así una partida guardada o una sala sin la opción sigue siendo de Generala, como pasó con `puntuacion` en el Dominó. `crear` rechaza otro valor. Las demás opciones no cambian; `servidaGana` se ignora con el Yacht.

*Alternativa descartada:* un juego `yacht` aparte. Duplica el motor, la IA, la mesa, la red y el registro para cambiar una hoja.

### 2. Las casillas dependen de las reglas
`CategoriaGenerala` suma las del Yacht: `escaleraMenor`, `escaleraMayor`, `eleccion` y `yacht`. Del 1 al 6, `full` y `poker` son las mismas claves en las dos reglas, porque se llaman igual en la mesa, aunque valgan distinto. `CATEGORIAS_GENERALA` sigue siendo la lista de la Generala, `CATEGORIAS_YACHT` es la del Yacht en el orden clásico (unos a seises, full, póker, escalera menor, escalera mayor, a elegir y Yacht), y `categoriasGenerala(config)` da la de la partida.

`HojaGenerala` pasa a `Partial<Record<CategoriaGenerala, number | null>>`: la hoja solo tiene las claves de sus reglas, con `null` si están libres. `hojaVaciaGenerala(config)` la crea así. Las acciones legales, `llena` y el total recorren `categoriasGenerala(config)`.

*Alternativa descartada:* una hoja con las 15 claves siempre. Deja casillas que no existen en la vista y en la red, y cada recorrido tendría que filtrar por reglas.

### 3. Los puntos según las reglas
`puntosGenerala(dados, categoria, servida, hoja, reglas)`. Con el Yacht:
- full: la suma de los cinco dados si es un full (tres y dos, no cinco iguales, como `esFull`);
- póker: cuatro veces el número que se repite al menos cuatro veces;
- escalera menor: 30 con 1-2-3-4-5; escalera mayor: 30 con 2-3-4-5-6;
- a elegir: la suma de los dados;
- Yacht: 50 con cinco iguales.

`servida` no suma nada con el Yacht y `ganaServida` es falso con él. Los números del 1 al 6 son iguales en las dos.

### 4. La IA con el valor medio de cada reglas
`VALOR_MEDIO_YACHT` junto a `VALOR_MEDIO_GENERALA`, y `valorMedioGenerala(config)` da el de la partida. Lo usan la básica (`rindeGenerala`) y la valoración de la difícil (`SIMULABLE_GENERALA.valorar`). Valores de partida, que se ajustan midiendo en el apply: unos a seises como en la Generala, full 15, póker 10, escalera menor 12, escalera mayor 12, a elegir 22 y Yacht 10.

`guardarGenerala` busca la escalera casi hecha si hay alguna casilla de escalera libre (la `escalera` de la Generala, o la menor o la mayor del Yacht), y la «jugada mayor» que hace apuntar enseguida incluye las dos escaleras y el Yacht. Las candidatas de la difícil no cambian.

### 5. El cliente
- **Opciones:** «Reglas» con Generala y Yacht (`generala-reglas-generala`, `generala-reglas-yacht`); el interruptor de la generala servida solo con la Generala.
- **Mesa:** la hoja recorre `categoriasGenerala(vista.config)`, con los nombres de las nuevas casillas en los textos; con el Yacht, la cabecera dice «Yacht».
- **Catálogo:** «Yacht» entre los otros nombres de la Generala para el buscador.
- **Guía:** una sección «El Yacht» en la de la Generala, con un ejemplo comprobado: unos dados y lo que valen en las casillas del Yacht, calculado con `puntosGenerala`.
- **Asistente:** las razones de apuntar y tirar son las de la Generala; se revisa que nombren bien las casillas nuevas.

## Risks / Trade-offs

- [`HojaGenerala` parcial] Los usos que dan por hecho las 11 claves (la mesa, la IA, los ejemplos de la guía, los tests) → se recorren las categorías de las reglas y el tipo los señala al compilar.
- [Valores medios a ojo] Una IA que gasta mal las casillas del Yacht → se miden contra el azar y entre niveles en el apply, con `FUERZA=1`.
- [Salas con un cliente viejo] Un cliente sin el Yacht no sabría dibujar sus casillas → el servidor de Railway se actualiza antes, como siempre, y las salas sin `reglas` son de Generala.
