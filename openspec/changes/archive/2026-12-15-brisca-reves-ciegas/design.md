## Context

- **Motor** (`juegos/brisca.ts`): `ConfigBrisca` tiene `jugadores`, `cambioMuestra`, `arrastreFinal`, `manos` y `senas?`. `cerrarMano` da la mano al único máximo de tantos por bando (`unicoMaximo`), y `resultado` y `finAnticipado` cuentan manos ganadas. La acción es `{ tipo: 'jugar', carta }` o `cambiarMuestra`, y la vista lleva `miMano` con las cartas propias.
- **IA:** `iaBriscaBasica` usa las heurísticas comunes de bazas (`cartaParaSalir`, `cartaParaResponder`) y cambia la muestra siempre que puede. `SIMULABLE_BRISCA` reconstruye las manos ocultas y valora por tantos propios menos la media de los rivales. `IAS.brisca = niveles(iaBriscaBasica, SIMULABLE_BRISCA)`.
- **Cliente:** la Brisca usa la mesa de bazas común (`MesaBazas` con `ManoPropia`), y el fin y el resumen leen `ganador` de cada mano. El servidor saca los asientos del motor y reenvía a cada asiento su vista y sus acciones legales.

## Goals / Non-Goals

**Goals:**
- La Brisca al revés y a ciegas como opciones de la Brisca, combinables, en local y en red.
- Que la Brisca normal, sus partidas guardadas y las decisiones de su IA no cambien.
- Que a ciegas el jugador no pueda saber sus cartas, ni en red mirando lo que manda el servidor.

**Non-Goals:**
- El «Burro al revés», que Fournier cita en el mismo libro, u otros juegos al revés.
- Una IA a ciegas que «recuerde» posiciones: no hay información que usar.

## Decisions

### Opciones opcionales en la configuración
`alReves?: boolean` y `ciegas?: boolean` en `ConfigBrisca`. `crear` las guarda solo cuando son `true`, así que una partida sin ellas tiene la misma configuración de siempre. Con `ciegas`, `crear` normaliza `cambioMuestra: 'no'`, `arrastreFinal: false` y quita `senas`: con las cartas ocultas no se puede elegir el 7, ni obedecer el arrastre, y las señas enseñarían al compañero cartas que su dueño no ve.

### Al revés: el mínimo en vez del máximo
`cerrarMano` usa `unicoMinimo` de los tantos por bando cuando `alReves`. Con 2 bandos, a 60 y 60 no hay ganador, igual que en la normal. `resultado` y `finAnticipado` no cambian, porque cuentan manos ganadas. A una mano, `Fin.puntos` siguen siendo los tantos de cada uno; el ganador es el que menos tiene.
- Alternativa descartada: invertir los puntos (120 − tantos). Engañaría en el resumen, que enseña los tantos reales.

### A ciegas: jugar por posición, sin ver la mano
- Acción nueva `{ tipo: 'jugarCiega'; posicion: number }`. A ciegas, `accionesLegales` da una por cada carta de la mano (posiciones 0..n−1) y ninguna `jugar` ni `cambiarMuestra`. `transicion` juega la carta de esa posición.
- La vista, a ciegas, lleva `miMano: []` para el propio asiento: el jugador solo sabe cuántas tiene (`cartasEnMano`). Las acciones legales tampoco llevan ids de carta, así que en red el cliente no recibe nada que las delate.
- Las cartas se roban al final de la mano, como siempre; como nadie las ve, la posición no da información.
- Alternativa descartada: barajar la mano en cada robo. No hace falta y complica la reproducibilidad.

### IA
- **Al revés:** `iaBriscaBasica` mira `config.alReves` y usa reglas propias:
  - **Responder:** si alguna carta no gana la baza, la que no gana con más tantos (regalar la brisca al que se la lleva); si todas ganan, la que menos tantos suma a la baza.
  - **Salir:** la carta que menos probabilidad tiene de ganar: no triunfo, de poca fuerza y pocos tantos.
  - **Muestra:** no la cambia. Tener la muestra solo da otro triunfo más alto que el 7 o el 2.
- **Difícil al revés:** `SIMULABLE_BRISCA` puntúa con el signo cambiado (los tantos de los rivales menos los propios), y el bono de partida sale de `resultado`, que ya da el ganador al revés.
- **A ciegas:** `IAS.brisca` envuelve los tres niveles: si `config.ciegas`, una acción legal al azar. La básica también lo hace por si se usa sola.
- La Brisca normal sigue con los mismos agentes y las mismas decisiones.

### Cliente
- **Opciones:** dos interruptores, «Al revés» y «A ciegas». Con «A ciegas» se ocultan el cambio de la muestra, el arrastre y las señas, y no se envían.
- **Mesa:** a ciegas, `ManoPropia` recibe dorsos (tantas cartas como `cartasEnMano` del jugador) y tocar el dorso `i` juega `jugarCiega` con la posición `i`. Al revés, una línea de aviso «Gana quien menos tantos se lleva».
- **Resumen y fin:** ya usan el `ganador` del motor; se revisan los textos que dicen «más de 60».
- **Guía:** una sección «Al revés y a ciegas», con un ejemplo de baza al revés que el test comprueba con el motor (quién gana) y con la IA básica (la carta que echa).

## Risks / Trade-offs

- **A ciegas es puro azar.** No hay prueba de fuerza: se comprueba que las partidas terminan y que la IA no ve cartas. → Es lo que describe el libro y lo que eligió el usuario.
- **Combinaciones de opciones:** al revés y a ciegas juntas, con parejas y a varias manos. → La suite genérica del contrato se ejecuta con varias combinaciones.
- **Heurísticas al revés débiles:** la de bazas común no sirve al revés. → Reglas propias simples, medidas contra el azar con 300 partidas, y la difícil por simulación para jugar mejor.
