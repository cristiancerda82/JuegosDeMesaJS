## Why

Fournier cierra la Brisca con dos caprichos «que dan lugar a lances divertidísimos»: la Brisca al revés, en la que gana quien menos tantos se lleva, y la Brisca a ciegas, en la que se echan las cartas sin verlas. La suite solo tiene la Brisca normal. Es la siguiente variante de la tanda, y el usuario eligió las dos, con la mano boca abajo en la de ciegas.

## What Changes

- **Dos opciones nuevas de la Brisca**, desactivadas por defecto y combinables entre sí y con 2, 3 o 4 jugadores:
  - **Al revés:** la mano la gana el bando que menos tantos se lleva en sus bazas. Todo lo demás es igual: la baraja, el reparto, el robo, la muestra, el cambio de la muestra, el arrastre final y las manos de la partida. Con 2 bandos, quien hace menos de 60; a 60 y 60, la mano es nula, como en la normal.
  - **A ciegas:** nadie ve sus propias cartas. Cada uno echa una de las suyas sin saber cuál es, y se descubre al jugarla. Se ven la muestra, la mesa y las bazas. Como no se puede elegir, a ciegas no hay cambio de la muestra, ni arrastre final, ni señas: la opción los desactiva.
- **Compatibilidad:** las partidas guardadas y las salas sin las opciones son la Brisca de siempre.
- **IA:**
  - **Al revés:** la básica intenta no ganar bazas: responde con la carta que no gana y más tantos regala, y si todas ganan, gana con la que menos suma; sale con cartas bajas que no sean triunfo y no cambia la muestra. La difícil simula como en la normal, puntuando al revés. La normal gana a la fácil, y la difícil a la normal.
  - **A ciegas:** todos los niveles echan una carta al azar, porque no hay nada que decidir.
- **Cliente:**
  - **Opciones:** «Al revés» y «A ciegas», en local y en red; con «A ciegas» se ocultan el cambio de la muestra, el arrastre y las señas.
  - **Mesa:** a ciegas, la mano propia boca abajo, y tocar una carta la juega. Al revés, un aviso de que gana quien menos se lleva.
  - **Resumen y fin:** el ganador de cada mano y de la partida según la opción.
  - **Guía:** las dos variantes, con un ejemplo de baza al revés comprobado con el motor y la IA.
  - **Textos:** en español, inglés y portugués.

## Capabilities

### New Capabilities
Ninguna.

### Modified Capabilities
- `juego-brisca`: la Brisca al revés y la Brisca a ciegas.
- `ia-jugadores`: las IAs de la Brisca al revés y a ciegas.
- `mesa-cliente`: las opciones, la mesa, el fin y la guía de las dos variantes.

## Impact

- `packages/engine`: `juegos/brisca.ts` (las opciones, el ganador al revés, la acción de jugar a ciegas y la vista sin la mano propia), la IA básica y la reconstrucción de la Brisca, `IAS.brisca`, los tests y la tabla de niveles.
- `packages/server`: ningún cambio de código.
- `packages/client`: las opciones, la mano boca abajo en la mesa de bazas, el resumen y el fin de la Brisca, los textos, la guía y el E2E.
