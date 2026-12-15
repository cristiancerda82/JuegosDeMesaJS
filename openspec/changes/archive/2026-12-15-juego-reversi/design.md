## Context

- **Lo que se reutiliza del 4 en raya:** el Reversi usa la búsqueda `mejorJugada` (alfa-beta con profundización iterativa y tope de nodos) y la familia «Tablero».
- **Lo que cambia en el `Tablero`:**
  - las casillas son cuadradas y van sobre tapete, no huecos en madera;
  - las fichas son negras y blancas;
  - las fichas cambian de color sin moverse.
- **El Reversi es más difícil de valorar:**
  - una posición con más fichas no es necesariamente mejor;
  - las esquinas y la movilidad pesan más que el recuento hasta el final.

## Goals / Non-Goals

**Goals:**
- El Reversi estándar de 8 × 8.
- Una IA normal que juegue con sentido (esquinas y movilidad) y una difícil que la gane.
- Un `Tablero` cuadrado que puedan reutilizar las Damas y el Ajedrez.

**Non-Goals:**
- Libros de aperturas.
- Bases de finales.
- Tableros de otros tamaños.
- Reloj.

## Decisions

### 1. Reglas en el motor

```ts
interface ConfigReversi { negras: Asiento | 'azar' }
type AccionReversi = { tipo: 'poner'; casilla: number } | { tipo: 'pasar' };
```

- **Casillas:** cada casilla es `fila * 8 + columna`, con la fila 0 abajo (la 1 del tablero) y la columna 0 la «a».
- **Lo que guarda el estado:**
  - el tablero (`0 | 1 | null` por asiento, no por color);
  - qué asiento lleva las negras y el turno;
  - la última jugada con las fichas volteadas;
  - si el último pasó.
- **Volteo:** `volteadas(tablero, casilla, asiento)` recorre las 8 direcciones y devuelve las fichas encerradas. Lo usan las acciones legales, la transición y la IA.
- **Pasar:** cuando el que tiene el turno no tiene jugada pero el rival sí, su única acción es `pasar`.
- **Fin:** la partida termina en cuanto ninguno de los dos puede poner, y lo comprueba la transición.

### 2. IA por búsqueda

- **Posición de búsqueda:** un `Int8Array(64)` (−1 vacía) con el turno, como en el 4 en raya. Para contar la movilidad y saber si hay jugada se usa una comprobación que para en la primera dirección que encierra algo, sin calcular las fichas volteadas.
- **Valoración, para quien juega:**

  | Componente | Peso |
  |---|---|
  | Tabla clásica de pesos por casilla (esquina +100, junto a esquina −20 o −50, borde +10, centro +1…) | ×1 |
  | Movilidad: diferencia de jugadas posibles | ×5 |

  Con la partida terminada, el valor es exacto: `GANADA` por la diferencia de fichas.
- **Orden de las jugadas:** esquinas primero y las casillas junto a una esquina al final, para podar más.
- **Profundidad y tope de nodos:**

  | Nivel | Profundidad | Tope de nodos |
  |---|---|---|
  | Normal (la básica) | 3 | 8.000 |
  | Difícil | 6 | 4.000 |

  El tope mantiene la decisión por debajo de 500 ms.
- **Pasar:** un nodo sin jugadas pasa a ser del rival, y `Busqueda.jugadas` devuelve la acción de pasar.

### 3. Tablero cuadrado y volteo

- **El estilo de casillas, nueva propiedad `estilo` del `Tablero`:**
  - `'huecos'`, por defecto, es el del 4 en raya;
  - `'cuadros'` pinta una rejilla de casillas cuadradas sobre un tapete verde con líneas finas.
- **Los colores de las fichas:** los decide la mesa con `colores`, que traduce el dueño de cada ficha a un color de `--ficha-N`. En el Reversi, el asiento de las negras va a `--ficha-negra` y el otro a `--ficha-blanca`.
- **Volteo:** `Ficha` anima con un giro en Y (`rotateY`) cuando cambia de color con la ficha ya puesta; se detecta comparando el color anterior en un `$effect`. Con la animación reducida no gira.
- **Casillas jugables:** se marcan con un punto pequeño en el centro, el aviso clásico del Reversi, en lugar del anillo de los huecos.

### 4. Opciones y textos

- **Opciones:** igual que «quién empieza» del 4 en raya: «Llevo las negras», «Las lleva la IA» y «Al azar», o los asientos en red.
- **Mesa:** el recuento va en las fichas de los nombres.
- **Pantalla de fin:** las fichas de cada uno.

## Risks / Trade-offs

- **Una tabla de pesos fija juega peor que una IA de verdad en los finales.** La difícil busca más hondo, y el valor exacto del final compensa en las últimas jugadas.
- **Las 60 jugadas y el cálculo de movilidad en cada hoja hacen la búsqueda más cara que la del 4 en raya.** El tope de nodos garantiza el tiempo, a costa de profundidad en el medio juego.
