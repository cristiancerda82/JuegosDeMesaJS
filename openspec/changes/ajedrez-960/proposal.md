## Why

El Ajedrez 960 (o ajedrez aleatorio) se juega con las reglas de siempre. Lo único que cambia es la posición inicial: las piezas de atrás se colocan al azar, así que las aperturas aprendidas de memoria no sirven. Es la primera variante de la tanda de tablero. Como el Gana-pierde en el Dominó o el Yacht en la Generala, basta con una opción del Ajedrez, que reutiliza su motor, su IA, su mesa y la red.

El usuario decidió:
- **Posición inicial:** una al azar en cada partida, la misma para los dos, con las negras en espejo, y la mesa muestra su número.
- **Enroque en la mesa:** se toca el rey y después la casilla final del enroque, g1 o c1 (g8 o c8 con las negras), como en el clásico. Si el rey ya está en esa casilla, se toca la torre.
- **Revancha:** una posición nueva al azar.

## What Changes

- **Nueva opción del Ajedrez, «Variante»:** Clásico (por defecto, como hasta ahora) o 960.
- **Posición inicial del 960:** una de las 960 posiciones de partida, sacada del azar de la partida, con estas condiciones:
  - las piezas de atrás de las blancas se colocan en la primera fila con los dos alfiles en casillas de distinto color y el rey entre las dos torres;
  - las negras las tienen en espejo en la octava fila;
  - los peones van en su sitio de siempre;
  - la posición se identifica con su número, del 0 al 959; la clásica es la 518.
- **Enroque del 960:** el rey y la torre que no se han movido enrocan y acaban donde en el clásico. En el corto el rey queda en g1 y la torre en f1; en el largo, el rey en c1 y la torre en d1. Las condiciones son:
  - todas las casillas que recorren el rey y la torre están libres, salvo las que ocupan ellos dos;
  - el rey no está en jaque;
  - ninguna casilla por la que pasa o en la que cae el rey está atacada.

  La notación sigue siendo O-O y O-O-O. Las demás reglas (captura al paso, promoción, tablas, reloj y rendirse) no cambian.
- **IA:** la básica y la difícil juegan también el 960, con el enroque generalizado en su búsqueda.
- **Cliente:**
  - en las opciones del Ajedrez, la «Variante» con Clásico y 960;
  - la mesa muestra «Ajedrez 960» y el número de la posición;
  - en el 960, el enroque se hace tocando el rey y luego su casilla final, o la torre. Si una casilla vale a la vez para el enroque y para una jugada normal del rey, la mesa pregunta cuál de las dos se quiere;
  - el buscador encuentra el Ajedrez por «960» y por «aleatorio»;
  - la guía del Ajedrez tiene una sección sobre el 960 con un ejemplo comprobado de enroque;
  - el modo asistido y los textos en español, inglés y portugués.
- **Red:** el 960 se juega también en red, con la misma posición para los dos.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `juego-ajedrez`: la variante 960, con su posición inicial, su número y el enroque generalizado; la vista incluye la variante y el número de la posición.
- `ia-jugadores`: la IA básica del Ajedrez juega también el 960.
- `niveles-ia`: los niveles del Ajedrez valen también para el 960.
- `mesa-cliente`: la opción «Variante», el número de la posición en la mesa y la forma de enrocar en el 960.

## Impact

- `packages/engine/src/juegos/ajedrez.ts`:
  - `ConfigAjedrez.variante`, la posición inicial del 960 a partir de su número;
  - las columnas de las torres y del rey en el estado y en `PosicionAjedrez`;
  - el enroque generalizado en la generación de jugadas, en `hacer` y en `enroquesTras`.
- `packages/engine/src/ia/ajedrez-basica.ts`: el enroque generalizado en su tablero de búsqueda.
- **Cliente:** `Opciones.svelte`, `MesaAjedrez.svelte`, `catalogo.ts`, los textos del Ajedrez, su guía y sus ejemplos, y el asistente.
- **Compatibilidad:** las partidas guardadas y las salas sin `variante` siguen siendo de Ajedrez clásico.
- **Despliegue:** el servidor de Railway debe actualizarse antes que el cliente.
