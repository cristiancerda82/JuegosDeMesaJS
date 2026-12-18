/**
 * El motor genérico de un tablero plano: arma la partida desde los datos de
 * una variante, calcula las jugadas de una pieza y evalúa cuándo se acaba.
 *
 * No conoce ninguna variante en particular. Todo lo que sabe sale de la
 * variante que se le pasa: su tablero, sus piezas —cada una con su propio
 * generador de movimientos, construido con `rayos.js` y/o `saltos.js`—, su
 * posición inicial y su condición de victoria. Reglas que no son genéricas
 * —enroque, captura al paso, jaque— no viven aquí: las añade cada variante por
 * encima, envolviendo estas mismas funciones (ver
 * `variantes/ajedrez-clasico.js`).
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

/**
 * Una variante, tal como la espera este motor:
 *
 *     {
 *       id: 'AJEDREZ_CLASICO',
 *       ancho: 8, alto: 8,
 *       bandos: ['BLANCO', 'NEGRO'],
 *       piezas: { REY: (contexto) => [...], DAMA: (contexto) => [...], ... },
 *       posicionInicial: [{ tipo: 'TORRE', bando: 'BLANCO', columna: 0, fila: 0 }, ...],
 *       condicionDeVictoria: (partida) => ({ acabada: false, ganador: null }),
 *       motivoDelFinal: (partida) => 'jaque mate', // opcional: por qué terminó, para el cartel
 *     }
 *
 * `motivoDelFinal` es opcional: una función de la partida acabada que devuelve el
 * motivo del final —«rey desnudo», «jaque mate»...— o `null`. Sin ella, el cartel
 * dice sólo quién ganó o que hubo tablas (ver `cartel-final.js`).
 *
 * El generador de movimientos de cada tipo de pieza recibe un contexto —
 * tablero, con qué mirar qué hay en una casilla, dónde está la pieza y de qué
 * bando es— y devuelve las casillas a las que puede ir, sin decidir todavía si
 * esa jugada es legal para la variante (eso, cuando hace falta más que «la
 * casilla existe y no la ocupa una pieza propia», lo decide la variante).
 */

/** Arma la partida en la posición inicial que declara la variante. */
export function crearPartida(variante) {
  const piezas = variante.posicionInicial.map((datos, indice) => Object.freeze({ id: `p${indice}`, ...datos }));
  return { variante, piezas, turno: variante.bandos[0], acabada: false, ganador: null };
}

/** La pieza en (columna, fila), o null si está vacía. */
export function piezaEn(partida, columna, fila) {
  return partida.piezas.find((pieza) => pieza.columna === columna && pieza.fila === fila) ?? null;
}

/** La pieza con ese id, o null si ya no está en juego. */
export function piezaDe(partida, id) {
  return partida.piezas.find((pieza) => pieza.id === id) ?? null;
}

/** El bando que sigue al dado, en la rueda de la variante. */
export function siguienteBando(variante, bando) {
  const indice = variante.bandos.indexOf(bando);
  return variante.bandos[(indice + 1) % variante.bandos.length];
}

/** Las piezas, con la de ese id reemplazada por ella misma más `cambios`. */
export function piezasReemplazando(piezas, id, cambios) {
  return piezas.map((pieza) => (pieza.id === id ? Object.freeze({ ...pieza, ...cambios }) : pieza));
}

/** Las piezas, sin la que hubiera en (columna, fila). */
export function piezasSinLaDe(piezas, columna, fila) {
  return piezas.filter((pieza) => !(pieza.columna === columna && pieza.fila === fila));
}

/** El contexto que recibe el generador de movimientos de una pieza. */
function contextoDeMovimiento(partida, pieza) {
  return {
    tablero: { ancho: partida.variante.ancho, alto: partida.variante.alto, esAgujero: partida.variante.esAgujero },
    piezaEn: (columna, fila) => piezaEn(partida, columna, fila),
    origen: { columna: pieza.columna, fila: pieza.fila },
    bando: pieza.bando,
    pieza,
    partida,
  };
}

/** Las casillas a las que puede ir `pieza`, según el generador de su tipo. */
export function jugadasDe(partida, pieza) {
  const generador = partida.variante.piezas[pieza.tipo];
  if (generador === undefined) {
    throw new RangeError(`La variante «${partida.variante.id}» no define movimiento para «${pieza.tipo}».`);
  }
  return generador(contextoDeMovimiento(partida, pieza));
}

/**
 * Mueve `pieza` a `destino`: la pieza que hubiera ahí se retira, pasa el
 * turno al siguiente bando y se evalúa la condición de victoria de la
 * variante sobre la partida resultante.
 *
 * No valida que `destino` sea una jugada legal — eso lo decide quien llama,
 * con `jugadasDe` o con las reglas propias de la variante (ver
 * `ajedrez-clasico.js`, donde «legal» además exige no dejar al propio rey en
 * jaque).
 */
export function jugar(partida, pieza, destino) {
  const sinCaptura = piezasSinLaDe(partida.piezas, destino.columna, destino.fila);
  const piezas = piezasReemplazando(sinCaptura, pieza.id, { columna: destino.columna, fila: destino.fila });
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = { ...partida, piezas, turno };
  const { acabada, ganador } = partida.variante.condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}
