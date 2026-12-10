## 1. Motor

- [x] 1.1 `juegos/brisca.ts`: las opciones `alReves` y `ciegas` (guardadas solo si son `true`), y con `ciegas` sin cambio de la muestra, arrastre ni señas
- [x] 1.2 Al revés: el ganador de la mano es el único mínimo de tantos por bando
- [x] 1.3 A ciegas: la acción `jugarCiega` por posición, las acciones legales sin cartas y la vista sin la mano propia
- [x] 1.4 Tests de los escenarios de `specs/juego-brisca`, la suite genérica del contrato con varias combinaciones de opciones, y los tests de la Brisca normal sin cambios

## 2. IA

- [x] 2.1 La básica al revés (responder sin ganar regalando tantos, ganar con lo mínimo, salir bajo, no cambiar la muestra) y a ciegas al azar; en la normal, las mismas decisiones
- [x] 2.2 `SIMULABLE_BRISCA` con la valoración al revés, e `IAS.brisca` al azar a ciegas
- [x] 2.3 Tests de la IA (los escenarios, partidas a ciegas de 2, 3 y 4, la normal contra el azar al revés), las entradas en la tabla de niveles y la prueba de fuerza de la difícil al revés

## 3. Cliente

- [x] 3.1 Las opciones «Al revés» y «A ciegas» (local y sala en red), ocultando lo que no aplica a ciegas, con textos en es, en y pt
- [x] 3.2 La mano boca abajo a ciegas en la mesa de bazas, el aviso al revés, y el resumen y el fin con el ganador según la opción
- [x] 3.3 La guía con las dos variantes y el ejemplo de baza al revés comprobado con el motor y la IA, la búsqueda y el asistido

## 4. Verificación

- [x] 4.1 E2E: una Brisca a ciegas contra la IA hasta el final, una al revés hasta el fin con el ganador, la guía, la mesa a ciegas a 360 px, y la Brisca normal de siempre
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E), la comprobación de tipos, el lint, el formato y `openspec validate --strict`
