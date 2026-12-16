/**
 * La partida: quién mueve, qué se come a qué y cuándo se acabó.
 *
 * Como `model.js`, `surface.js`, `moves.js` y `pieces.js`, este módulo NO
 * importa Three.js. Turno, capturas y final no son dibujo, así que se pueden
 * jugar y medir en Node: una partida entera cabe en un bucle, y eso es lo que
 * permite afirmar que el turno alterna, que la pieza comida desaparece y que
 * comerse un rey la acaba, sin abrir un navegador.
 *
 * `main.js` se queda con lo suyo: traducir clics a jugadas y jugadas a mallas.
 */

import { CARAS, EJES_DE_CARA, TOTAL_CASILLAS, aIndiceCasilla, caraOpuesta, desdeIndiceCasilla } from './model.js';
import { BANDOS, NOMBRE_DE_BANDO, crearPieza, cubitoDePieza, siguienteBando, vectorDeSentido } from './pieces.js';
import { amenazasDePeon, avancesDePeon, destinosDePieza, sentidoTrasAvanzar } from './moves.js';
import { casillasDelMismoCubito, pasoRectoTrasladando, sentidoContrario } from './surface.js';

/** El orden clásico de la primera línea, por archivo. */
export const ORDEN_DE_LA_PRIMERA_LINEA = Object.freeze([
  'TORRE', 'CABALLO', 'ALFIL', 'REINA', 'REY', 'ALFIL', 'CABALLO', 'TORRE',
]);

/**
 * En qué se puede coronar un peón.
 *
 * La reina primero, que es lo que se elige casi siempre, y **el peón el último**:
 * es la elección rara y ponerla la primera invitaría a pulsarla sin querer.
 *
 * Que se pueda coronar en peón no es un capricho de este tablero: sobre un cubo
 * la recta no se acaba nunca, así que un peón que sigue siendo peón sigue
 * tirando por la cara nueva y vuelve a tener meta enfrente.
 */
export const CORONACIONES = Object.freeze(['REINA', 'TORRE', 'ALFIL', 'CABALLO', 'PEON']);

/**
 * Los cuatro ejércitos: cara, eje, sus líneas y hacia dónde miran los peones.
 *
 * **Cada uno lleva tres líneas: mayores, peones delante y peones detrás.** La
 * retaguardia no está en la tabla —ni sus casillas ni sus sentidos— porque se
 * deduce de dónde están los mayores; lo único que la tabla dice es que la hay.
 * Ver {@link colocacionInicial}.
 *
 * **El `eje` dice por dónde se despliega el ejército**: `fila` si su línea de
 * mayores recorre una fila entera —los ocho archivos de una fila— y `archivo`
 * si recorre un archivo entero. Es el dato que cruza los dos duelos, y está en
 * la tabla y no en el código para que cruzarlos sea cambiar una palabra y no
 * escribir una segunda rama de colocación.
 *
 * **Cuatro ejércitos, dos duelos, cruzados a noventa grados.** Dos se enfrentan
 * en la cara `A` por filas y dos en la cara `B` por archivos. Medido sobre las
 * 96 piezas, y comparado con ponerlos en `B` por filas, sin cruzar:
 *
 * | | cruzados | sin cruzar |
 * |---|---|---|
 * | piezas en cubitos distintos | 96 de 96 | 96 de 96 |
 * | destinos en la jugada 1, por bando | 52 · 52 · 52 · 52 | 52 · 52 · 52 · 52 |
 * | capturas en la jugada 1 | 0 | 0 |
 * | caras con piezas | **las seis** | cuatro: `E` y `O` vacías |
 *
 * Los tres primeros números son idénticos a los de dos ejércitos —52 destinos y
 * cero capturas por bando—, así que meter dos ejércitos más no aprieta la
 * salida. **Lo que decide es el último.** Cada ejército ocupa su cara de casa
 * (16 piezas) más la cara lateral adonde va su retaguardia (8), y cruzados esas
 * cuatro laterales son cuatro distintas: `HUESO` en `S`, `CAFE` en `N`,
 * `BLANCO` en `O` y `NEGRO` en `E`. Sin cruzar se apiñan de dos en dos en `N` y
 * `S`, y `E` y `O` se quedan tan vacías como estaba media superficie.
 *
 * **Y es lo que ata los dos duelos.** Medidos los encuentros de peones: los
 * ocho de vanguardia de cada bando se topan con su rival de enfrente a los
 * **5 pasos**; de la retaguardia, cuatro se topan con **los dos bandos de la
 * otra cara a los 7** y los otros cuatro con la retaguardia de su propio rival
 * a los 19. Sin ese contacto a los siete pasos esto serían dos ajedreces en
 * paralelo sobre el mismo cubo.
 *
 * **Por qué hay retaguardia.** Sobre un cubo, por detrás de la primera línea se
 * sigue andando y las caras de en medio están vacías, así que hay líneas que
 * salen de una casa, dan la vuelta y llegan a la otra por la espalda sin que
 * nada las corte. Se notaba en la jugada 1: medidos los destinos de un bando
 * antes de mover nadie, y por tipo de pieza:
 *
 * | retaguardia | total | alfil | reina | torre | caballo | peón | rey |
 * |---|---|---|---|---|---|---|---|
 * | sin ella | 229 | **92** | **67** | 34 | 16 | 16 | 4 |
 * | **a un cubito de la arista** | **52** | **0** | 1 | 4 | 14 | 32 | 1 |
 * | a dos cubitos | 64 | 6 | 4 | 8 | 10 | 32 | 4 |
 * | a tres cubitos | 109 | 38 | 7 | 12 | 16 | 32 | 4 |
 *
 * Un alfil con 92 destinos antes de la primera jugada no es una apertura, es un
 * tablero sin paredes. Con la retaguardia a un cubito la salida se parece por
 * fin a la de un ajedrez: en el tablero plano son 20 destinos, todos de peón y
 * de caballo, con los alfiles y la reina encerrados. Los cuatro bandos dan
 * exactamente los mismos números, que es la simetría que la posición tiene que
 * cumplir.
 *
 * **Enfrentados en la misma cara, como en un tablero plano**, y no por parecido
 * sino porque es lo que sale mejor medido. La colocación de cada duelo se midió
 * contando las capturas de la **jugada 1**, cuántas son gratis y a cuántos pasos
 * se topan los peones:
 *
 * | colocación | capturas | gratis | peones que se topan | alcance |
 * |---|---|---|---|---|
 * | **misma cara: 1-2 contra 8-7** | **0** | 0 | **los 8, a los 5 pasos** | **229** |
 * | misma cara, más juntas: 2-3 y 7-6 | 1 | 0 | los 8, a los 3 pasos | 247 |
 * | misma cara, en el centro: 3-4 y 6-5 | 20 | 0 | los 8, a 1 paso | 217 |
 * | caras opuestas: `A` 1-2 / `B` 8-7 | 0 | 0 | 6 de 8, a los 19 pasos | 209 |
 *
 * Gana la primera, y gana por lo mismo por lo que gana en un tablero plano:
 * **cuatro líneas vacías en medio**.
 *
 * *Y el miedo que había no se cumple.* Con los dos de un duelo en la misma
 * cara, su espalda da a las otras cinco: una torre rival podría dar la vuelta al
 * cubo y aparecer por detrás en un solo movimiento. Medido: no ocurre. La razón
 * es la regla de comer por casilla —la torre llega al cubito por una cara que no
 * es en la que la pieza está apoyada, y ahí es un muro y no un bocado.
 *
 * *Y los nombres dicen el color de verdad.* `HUESO` y `CAFE` son los dos bandos
 * de siempre, que se llamaban `BLANCO` y `NEGRO` mientras se dibujaban en
 * boxwood dorado y pardo oscuro. Ver `BANDOS` en `pieces.js`.
 */
const EJERCITOS = Object.freeze([
  Object.freeze({ bando: 'HUESO', cara: 'A', eje: 'fila', mayores: 0, peones: 1, sentido: 'NORTE', retaguardia: true }),
  Object.freeze({ bando: 'CAFE', cara: 'A', eje: 'fila', mayores: 7, peones: 6, sentido: 'SUR', retaguardia: true }),
  Object.freeze({ bando: 'BLANCO', cara: 'B', eje: 'archivo', mayores: 0, peones: 1, sentido: 'ESTE', retaguardia: true }),
  Object.freeze({ bando: 'NEGRO', cara: 'B', eje: 'archivo', mayores: 7, peones: 6, sentido: 'OESTE', retaguardia: true }),
]);

/**
 * Hacia dónde ataca cada bando, como vector del **mundo**.
 *
 * Sale de la propia colocación y no de una tabla aparte: es la dirección en la
 * que avanzan sus peones al empezar, sacada de su cara. Así no hay dos sitios
 * que puedan discrepar, y mover los ejércitos mueve también hacia dónde miran.
 *
 * Es lo que orienta el símbolo de las cinco piezas que no son peones. El peón
 * no lo necesita: lleva su propio sentido y lo reexpresa al cruzar cada arista.
 */
export const ATAQUE = Object.freeze(Object.fromEntries(
  EJERCITOS.map(({ bando, cara, sentido }) => [bando, Object.freeze(vectorDeSentido(cara, sentido))]),
));

/**
 * La normal de la casa de cada bando: decide en las dos caras donde el ataque
 * no proyecta. Ver {@link miradaEnLaCara} en `pieces.js`.
 */
export const RESPALDO = Object.freeze(Object.fromEntries(
  EJERCITOS.map(({ bando, cara }) => [bando, Object.freeze([...EJES_DE_CARA[cara].normal])]),
));

/**
 * La colocación de salida: 48 piezas, 24 por bando en tres líneas.
 *
 * Sale de una regla y no de una lista escrita a mano. Con 48 entradas la lista
 * sería ilegible y, peor, no diría **por qué** está cada pieza donde está.
 *
 * La tercera línea —la retaguardia— se deduce con **un paso trasladante** desde
 * la casilla de cada mayor, hacia atrás. Un solo paso, y da las dos cosas que
 * hacen falta:
 *
 * - **La casilla**, en la cara contigua y a un cubito de la arista. Que sea a un
 *   cubito y no pegada a ella no es una elección: la casilla que hay justo
 *   detrás de un mayor es del **mismo cubito** que el mayor, y dos piezas no
 *   comparten cubito. `pasoRectoTrasladando` se salta esa casilla por la misma
 *   razón por la que se la salta el peón al andar, así que la regla ya estaba
 *   escrita y aquí sólo se usa.
 * - **El sentido ya reexpresado** en la cara de llegada, que es la dirección con
 *   la que hay que crear el peón.
 *
 * *Y por eso no hay dieciséis coordenadas escritas a mano.* Al cruzar esa arista
 * los archivos **se invierten en el lado negro** —detrás de `Aa8` está `Nh8`—, y
 * una lista escrita a mano es dieciséis sitios donde equivocar un archivo con un
 * error que no se ve hasta jugar una partida entera.
 *
 * El peón de retaguardia se crea como cualquier otro: su `caraDeSalida` sale de
 * su casilla y con ella su meta, la cara opuesta. Medido: la retaguardia blanca
 * sale de `S` y corona en `N`, la negra sale de `N` y corona en `S`, cada una en
 * la casa de la otra. No hubo que programarlo.
 */
export function colocacionInicial() {
  const piezas = [];
  for (const { bando, cara, eje, mayores, peones, sentido, retaguardia } of EJERCITOS) {
    // Dónde cae la casilla `paso`-ésima de la línea número `linea` del ejército.
    // Con `eje: 'fila'` la línea es una fila y se recorre por archivos; con
    // `eje: 'archivo'` es al revés. Es lo único que separa a los dos duelos.
    const casillaDeLaLinea = (linea, paso) => (eje === 'fila'
      ? { cara, archivo: paso, fila: linea }
      : { cara, archivo: linea, fila: paso });

    for (let paso = 0; paso < 8; paso += 1) {
      const suya = casillaDeLaLinea(mayores, paso);
      piezas.push({ tipo: ORDEN_DE_LA_PRIMERA_LINEA[paso], bando, ...suya });
      piezas.push({ tipo: 'PEON', bando, ...casillaDeLaLinea(peones, paso), sentido });
      if (!retaguardia) continue;
      const atras = pasoRectoTrasladando(
        aIndiceCasilla(suya.cara, suya.archivo, suya.fila), sentidoContrario(sentido),
      );
      const casilla = desdeIndiceCasilla(atras.casilla);
      piezas.push({ tipo: 'PEON', bando, ...casilla, sentido: atras.sentido });
    }
  }
  return piezas;
}

/**
 * Las tres caras activas del modo de tres jugadores: las que comparten el
 * vértice alrededor del que se arma el molinete de {@link EJERCITOS_TRES}.
 */
export const CARAS_TRES_JUGADORES = Object.freeze(['A', 'E', 'S']);

/**
 * Los tres ejércitos del modo de tres jugadores, en molinete y sin retaguardia.
 *
 * Comparten un vértice real del cubo, comprobado contra `casillasDelMismoCubito`
 * y no a ojo: en `A` es (archivo 7, fila 0), en `E` (archivo 0, fila 7) y en `S`
 * (archivo 7, fila 7) —las tres, la misma esquina física—.
 *
 * **Cada ejército nace en el borde exterior de su cara —el que da a una de las
 * tres caras apagadas, no al vértice— y avanza hacia el vértice.** Hueso en el
 * borde de `A` que da a `O`, Café en el de `E` que da a `N`, Negro en el de
 * `S` que da a `B`. Así el centro del tablero jugable —donde se juntan las
 * tres caras en juego— queda vacío al empezar, y los tres ejércitos arrancan
 * tan lejos entre sí como permite cada cara.
 *
 * **No podría ser al revés.** Pegar el molinete al vértice —el borde que da a
 * la cara del *siguiente* bando— se probó en el cambio
 * `tres-jugadores-borde-y-giro-acotado` y no hay ninguna distancia a ese borde
 * que no rompa el modo: el extremo comparte cubito entre ejércitos, y
 * cualquier otra distancia menor que el centro abre capturas gratis o
 * eliminaciones por jaque mate en los primerísimos movimientos. El borde
 * exterior no tiene ese problema —al otro lado no hay ninguna pieza, nunca—,
 * así que aquí sí se puede usar el valor extremo (`0`/`7`) sin más.
 *
 * Sin retaguardia: sólo mayores y una línea de peones por ejército, dieciséis
 * piezas y no veinticuatro.
 */
const EJERCITOS_TRES = Object.freeze([
  Object.freeze({ bando: 'HUESO', cara: 'A', eje: 'archivo', mayores: 0, peones: 1, sentido: 'ESTE' }),
  Object.freeze({ bando: 'CAFE', cara: 'E', eje: 'archivo', mayores: 7, peones: 6, sentido: 'OESTE' }),
  Object.freeze({ bando: 'NEGRO', cara: 'S', eje: 'fila', mayores: 0, peones: 1, sentido: 'NORTE' }),
]);

/**
 * Hacia dónde ataca cada bando en el modo de tres jugadores, como {@link ATAQUE}
 * pero sacado de {@link EJERCITOS_TRES}. Blancas no juega este modo y no tiene
 * entrada aquí.
 */
export const ATAQUE_TRES = Object.freeze(Object.fromEntries(
  EJERCITOS_TRES.map(({ bando, cara, sentido }) => [bando, Object.freeze(vectorDeSentido(cara, sentido))]),
));

/** Como {@link RESPALDO}, para el modo de tres jugadores. */
export const RESPALDO_TRES = Object.freeze(Object.fromEntries(
  EJERCITOS_TRES.map(({ bando, cara }) => [bando, Object.freeze([...EJES_DE_CARA[cara].normal])]),
));

/**
 * La colocación de salida del modo de tres jugadores: dieciséis piezas por
 * bando, sin retaguardia. Ver {@link EJERCITOS_TRES}.
 */
export function colocacionInicialTresJugadores() {
  const piezas = [];
  for (const { bando, cara, eje, mayores, peones, sentido } of EJERCITOS_TRES) {
    const casillaDeLaLinea = (linea, paso) => (eje === 'fila'
      ? { cara, archivo: paso, fila: linea }
      : { cara, archivo: linea, fila: paso });
    for (let paso = 0; paso < 8; paso += 1) {
      piezas.push({ tipo: ORDEN_DE_LA_PRIMERA_LINEA[paso], bando, ...casillaDeLaLinea(mayores, paso) });
      piezas.push({ tipo: 'PEON', bando, ...casillaDeLaLinea(peones, paso), sentido });
    }
  }
  return piezas;
}

/** La casilla de una pieza, como índice. */
export const casillaDe = (pieza) => aIndiceCasilla(pieza.cara, pieza.archivo, pieza.fila);

/**
 * Los dos finales que se pueden jugar.
 *
 * - `PRIMER_REY`: el primer rey que cae acaba la partida. Pierde su equipo.
 * - `ULTIMO_REY`: el bando cuyo rey cae se retira del tablero y la partida
 *   sigue mientras quede más de un equipo con algún rey.
 */
export const FINALES = Object.freeze(['PRIMER_REY', 'ULTIMO_REY']);

/**
 * Cuándo cae un rey.
 *
 * - `REY_MUERTO`: cuando se lo comen. No hay jaque, y dejar al rey al alcance es
 *   una jugada como otra.
 * - `JAQUE_MATE`: nadie puede dejar a su rey en jaque, y el rey cae cuando a su
 *   bando le toca mover, está en jaque y no tiene ninguna jugada que lo saque.
 */
export const CAIDAS = Object.freeze(['REY_MUERTO', 'JAQUE_MATE']);

/**
 * Qué pasa con el bando cuyo rey cae, con el final de último rey.
 *
 * - `ELIMINACION_TOTAL`: se retira del tablero entero.
 * - `REY_PUESTO`: sale sólo el rey, y sus piezas pasan a un aliado que conserve
 *   el suyo. Si no hay ninguno, se retira como en la eliminación total.
 */
export const SUCESIONES = Object.freeze(['ELIMINACION_TOTAL', 'REY_PUESTO']);

/**
 * Todos contra todos: cada bando es su propio equipo.
 *
 * Es el reparto por defecto porque es **la partida de antes de que hubiera
 * equipos**: con el equipo igual al bando, `reparto` cuenta como rival
 * exactamente a los mismos que contaba, y con ellos salen los mismos destinos.
 */
export const CADA_UNO_SU_EQUIPO = Object.freeze(
  Object.fromEntries(BANDOS.map((bando, i) => [bando, i + 1])),
);

/**
 * Una partida, como valor: nadie la toca por dentro.
 *
 * Lleva **`ganador` y `perdedor`**, y no sólo el primero. Con dos bandos saber
 * quién ganaba decía quién había perdido; con cuatro no, así que el bando cuyo
 * rey ha caído hay que guardarlo para poder decirlo. Y lleva **`equipoGanador`**,
 * porque con equipos lo que gana no es un bando: el anuncio nombra a todos los
 * de ese equipo. Los tres son `null` mientras la partida no está acabada.
 *
 * Lleva también sus **`bajas`**: lo que ha caído, en orden, cada una como
 * `{ pieza, por, motivo }` —la pieza tal como estaba al caer, el bando que se la
 * comió y `'COMIDA'`; un rey en jaque mate, el bando al que se atribuye y
 * `'MATE'`; o `por: null` y `'RETIRADA'` si se fue con su bando—. Una
 * pieza comida desaparece del tablero y de `piezas`, y sin esto no quedaría
 * rastro de ella para contar qué ha comido y perdido cada equipo.
 *
 * Lleva la **cuenta de jugadas** —`jugadas`, y en `ultimaJugada` el número de la
 * última de cada bando—, porque un jaque mate se atribuye al que movió más
 * recientemente de los que dan jaque, y el orden de la rueda no lo dice cuando
 * hay bandos que se han saltado. Y lleva los **`relevos`**: de cada bando cuyo
 * rey cayó con rey muerto, rey puesto, qué bando mueve ahora sus piezas.
 *
 * Se construye **a partir de la anterior**. Los equipos, el final y sus reglas
 * se fijan al crear la partida y ninguna jugada los toca, así que cada jugada
 * dice sólo lo que cambia y no hay forma de perderlos por el camino.
 */
function nueva(anterior, cambios) {
  const partida = { ...anterior, ...cambios };
  const siguiente = Object.freeze({
    ...partida,
    piezas: Object.freeze([...partida.piezas]),
    retirados: Object.freeze([...partida.retirados]),
    bajas: Object.freeze([...partida.bajas]),
    relevos: Object.freeze({ ...partida.relevos }),
    ultimaJugada: Object.freeze({ ...partida.ultimaJugada }),
  });
  // Para sacar sus alcances de los de la anterior. Débil: recordar de dónde sale
  // una partida no tiene que retener la historia entera.
  origenes.set(siguiente, new WeakRef(anterior));
  return siguiente;
}

/** Una entrada de `bajas`, congelada como todo lo de la partida. */
const baja = (pieza, por, motivo) => Object.freeze({ pieza, por, motivo });

/** La misma pieza, hecha de nuevo con `crearPieza` a partir de lo que dice su JSON. */
const piezaDesdeJSON = ({ tipo, cara, archivo, fila, bando, sentido, caraDeSalida, haMovido }) =>
  crearPieza(tipo, cara, archivo, fila, { bando, sentido, caraDeSalida, haMovido });

/**
 * Una partida a partir de su JSON: el que da `JSON.stringify` de cualquier
 * partida, por ejemplo la que manda el servidor de salas en una partida en red.
 *
 * Las piezas se rehacen con `crearPieza`, así que salen iguales que las de la
 * partida original, y todo queda congelado como en `nueva`. El peón que está
 * coronando es **el mismo objeto** que el de `piezas`, como en una partida
 * jugada: `coronar` lo busca por identidad. No queda apuntado de qué partida
 * sale, así que los alcances se calculan desde cero la primera vez.
 *
 * No comprueba que la posición sea alcanzable: es para volver a una partida que
 * ya existía, no para inventar una.
 *
 * @param {object} json una partida pasada por `JSON.parse(JSON.stringify(...))`
 * @returns {object}
 */
export function restaurarPartida(json) {
  const piezas = json.piezas.map(piezaDesdeJSON);
  const coronando = json.coronando === null
    ? null
    : piezas.find((p) => p.cara === json.coronando.cara && p.archivo === json.coronando.archivo
      && p.fila === json.coronando.fila) ?? null;
  const congelarMapa = (mapa) => Object.freeze(Object.fromEntries(
    Object.entries(mapa).map(([clave, valor]) => [clave, Object.freeze(Array.isArray(valor) ? [...valor] : valor)]),
  ));
  return Object.freeze({
    ...json,
    piezas: Object.freeze(piezas),
    coronando,
    equipos: Object.freeze({ ...json.equipos }),
    carasActivas: Object.freeze([...json.carasActivas]),
    ataque: congelarMapa(json.ataque),
    respaldo: congelarMapa(json.respaldo),
    retirados: Object.freeze([...json.retirados]),
    relevos: Object.freeze({ ...json.relevos }),
    bajas: Object.freeze(json.bajas.map((b) => baja(piezaDesdeJSON(b.pieza), b.por, b.motivo))),
    ultimaJugada: Object.freeze({ ...json.ultimaJugada }),
  });
}

function comprobarCarasActivas(carasActivas) {
  if (carasActivas.length === 0) throw new RangeError('Hacen falta caras activas: la lista vino vacía.');
  const vistas = new Set();
  for (const cara of carasActivas) {
    if (!CARAS.includes(cara)) {
      throw new RangeError(`Cara desconocida entre las activas: ${cara}; se esperaba una de ${CARAS.join(', ')}.`);
    }
    if (vistas.has(cara)) throw new RangeError(`La cara ${cara} está repetida entre las activas.`);
    vistas.add(cara);
  }
}

function comprobarOpciones(equipos, final, caida, sucesion) {
  for (const bando of BANDOS) {
    const equipo = equipos?.[bando];
    if (!Number.isInteger(equipo) || equipo < 1 || equipo > BANDOS.length) {
      throw new RangeError(
        `Falta el equipo de ${NOMBRE_DE_BANDO[bando]}: se esperaba un número del 1 al ${BANDOS.length} `
        + `y se recibió ${equipo}.`,
      );
    }
  }
  if (new Set(BANDOS.map((bando) => equipos[bando])).size < 2) {
    throw new RangeError('Con los cuatro bandos en el mismo equipo no hay a quién comer: hacen falta al menos dos equipos.');
  }
  if (!FINALES.includes(final)) {
    throw new RangeError(`Final desconocido: ${final}; se esperaba uno de ${FINALES.join(', ')}.`);
  }
  if (!CAIDAS.includes(caida)) {
    throw new RangeError(`Regla de caída del rey desconocida: ${caida}; se esperaba una de ${CAIDAS.join(', ')}.`);
  }
  if (!SUCESIONES.includes(sucesion)) {
    throw new RangeError(`Regla de sucesión desconocida: ${sucesion}; se esperaba una de ${SUCESIONES.join(', ')}.`);
  }
}

/**
 * Una partida recién empezada. Mueve el primero de la rueda de `BANDOS`.
 *
 * @param {Array<object>} [colocacion] descripción de las piezas; por defecto la de salida
 * @param {{ equipos?: Record<string, number>, final?: string, caida?: string, sucesion?: string, carasActivas?: string[] }} [opciones]
 *   el equipo de cada bando, del 1 al 4 —por defecto cada uno el suyo—; el
 *   final, uno de {@link FINALES} —por defecto `PRIMER_REY`—; cuándo cae un rey,
 *   una de {@link CAIDAS} —por defecto `REY_MUERTO`—, y qué pasa con su bando,
 *   una de {@link SUCESIONES} —por defecto `ELIMINACION_TOTAL`, y sólo cuenta con
 *   último rey—; `carasActivas`, las caras del cubo donde se juega —por
 *   defecto las seis—: las piezas deslizantes y el caballo no alcanzan ninguna
 *   casilla de las que queden fuera (ver `tablero-tres-jugadores`); y `ataque`/
 *   `respaldo`, de dónde sale hacia dónde mira cada pieza que no es peón —por
 *   defecto {@link ATAQUE} y {@link RESPALDO}, las del molinete de cuatro—.
 *   Sin opciones sale la partida de cuatro bandos sin equipos, en el cubo entero.
 * @throws {RangeError} si falta el equipo de algún bando, están los cuatro en el
 *   mismo, el final o alguna de sus reglas no existe, o `carasActivas` viene
 *   vacía, repetida o con una cara que no existe
 */
export function crearPartida(
  colocacion = colocacionInicial(),
  {
    equipos = CADA_UNO_SU_EQUIPO, final = 'PRIMER_REY', caida = 'REY_MUERTO', sucesion = 'ELIMINACION_TOTAL',
    carasActivas = CARAS, ataque = ATAQUE, respaldo = RESPALDO,
  } = {},
) {
  comprobarOpciones(equipos, final, caida, sucesion);
  comprobarCarasActivas(carasActivas);
  const piezas = colocacion.map(({ tipo, cara, archivo, fila, ...estado }) =>
    crearPieza(tipo, cara, archivo, fila, estado));
  return nueva({
    turno: BANDOS[0],
    acabada: false,
    ganador: null,
    perdedor: null,
    equipoGanador: null,
    coronando: null,
    equipos: Object.freeze(Object.fromEntries(BANDOS.map((bando) => [bando, equipos[bando]]))),
    final,
    caida,
    sucesion,
    carasActivas: Object.freeze([...carasActivas]),
    ataque,
    respaldo,
    retirados: [],
    relevos: {},
    bajas: [],
    jugadas: 0,
    ultimaJugada: {},
  }, { piezas });
}

/** Si dos bandos van en el mismo equipo. Un bando es aliado de sí mismo. */
export const sonAliados = (partida, a, b) => partida.equipos[a] === partida.equipos[b];

/**
 * Las casillas fuera de la zona jugable, por lista de caras activas.
 *
 * Memorizado por la propia lista de `carasActivas` —no por partida—, porque es
 * la misma referencia congelada la que viaja sin cambiar de `nueva()` en
 * `nueva()` durante toda la partida, y a menudo la comparten partidas
 * distintas: todas las de seis caras usan el mismo `CARAS` de `model.js`, así
 * que ese caso —el de siempre— se calcula una sola vez y da la lista vacía.
 */
const fueraDeJuegoMemorizado = new WeakMap();

function fueraDeJuegoDe(carasActivas) {
  let lista = fueraDeJuegoMemorizado.get(carasActivas);
  if (lista === undefined) {
    const activas = new Set(carasActivas);
    lista = activas.size === CARAS.length
      ? []
      : Array.from({ length: TOTAL_CASILLAS }, (_, casilla) => casilla)
        .filter((casilla) => !activas.has(desdeIndiceCasilla(casilla).cara));
    fueraDeJuegoMemorizado.set(carasActivas, Object.freeze(lista));
  }
  return lista;
}

/**
 * Quién ocupa cada casilla: es lo que bloquea rayos y lo que se puede comer.
 *
 * **Rival es quien va en otro equipo**, no quien es de otro bando. Un aliado
 * entra en `ocupadas` y no en `rivales`, que es exactamente lo que ya es una
 * pieza propia para `moves.js`: cierra el paso y no se come. Por eso los equipos
 * no piden tocar ni una regla de movimiento.
 *
 * `fueraDeJuego` añade las casillas de las caras que esta partida no juega —el
 * cubo entero si no se dijo lo contrario al crearla—, que paran un rayo o
 * descartan un salto exactamente igual que una pieza, pero sin serlo.
 */
function reparto(partida, bando) {
  const ocupadas = [];
  const rivales = [];
  for (const pieza of partida.piezas) {
    const casilla = casillaDe(pieza);
    ocupadas.push(casilla);
    if (!sonAliados(partida, pieza.bando, bando)) rivales.push(casilla);
  }
  return { ocupadas, rivales, fueraDeJuego: fueraDeJuegoDe(partida.carasActivas) };
}

/**
 * Los enroques que el rey puede jugar ahora mismo: uno por cada torre suya, sin
 * mover, con el camino libre —y, con jaque mate, sin jaque de por medio—.
 *
 * **Es aritmética de archivo o fila, no geometría del cubo.** Mientras ni el
 * rey ni esa torre se han movido, los dos siguen en la fila de casa donde
 * nacieron —la misma cara, y la misma fila o el mismo archivo—, así que el
 * camino entre ambos nunca dobla una arista y no hace falta `surface.js`.
 *
 * La torre candidata se busca por alineación con el rey, no por archivo `0` o
 * `7`: así la regla no depende de recordar dónde nace cada ejército, y una
 * torre que llegase a alinearse con el rey en su fila de casa por cualquier
 * otro camino —sin haberse movido nunca— contaría igual, que es lo que pide la
 * regla clásica.
 *
 * @returns {Array<{ destinoRey: number, torre: object, destinoTorre: number }>}
 */
function destinosDeEnroque(partida, rey) {
  if (rey.haMovido) return [];
  const candidatas = partida.piezas.filter((p) => p.tipo === 'TORRE' && p.bando === rey.bando && !p.haMovido
    && p.cara === rey.cara && (p.fila === rey.fila || p.archivo === rey.archivo));

  const resultado = [];
  for (const torre of candidatas) {
    const porFila = torre.fila === rey.fila;
    const coordRey = porFila ? rey.archivo : rey.fila;
    const coordTorre = porFila ? torre.archivo : torre.fila;
    const paso = Math.sign(coordTorre - coordRey);
    const casillaEn = (coord) => (porFila
      ? aIndiceCasilla(rey.cara, coord, rey.fila)
      : aIndiceCasilla(rey.cara, rey.archivo, coord));

    const entre = [];
    for (let c = coordRey + paso; c !== coordTorre; c += paso) entre.push(casillaEn(c));
    if (entre.some((casilla) => piezaEn(partida, casilla) !== null)) continue;

    const casillaCruce = casillaEn(coordRey + paso);
    const destinoRey = casillaEn(coordRey + 2 * paso);
    if (partida.caida === 'JAQUE_MATE' && (
      enJaque(partida, rey.bando)
      || dejaAlReyEnJaque(partida, rey.bando, rey, casillaCruce)
      || dejaAlReyEnJaque(partida, rey.bando, rey, destinoRey)
    )) continue;

    resultado.push({ destinoRey, torre, destinoTorre: casillaCruce });
  }
  return resultado;
}

/**
 * Los destinos de una pieza en esta partida.
 *
 * Es lo único que hay que preguntar para saber qué se puede pulsar: la casilla
 * de una rival aparece aquí cuando se la puede comer, y la de una propia no
 * aparece nunca.
 *
 * **No lleva el enroque.** Esto también responde qué casillas alcanza una
 * pieza para dar jaque —lo usan `alcancesDeEnemigos` y `dejaAlReyEnJaque`—, y
 * el enroque no es una amenaza: un rey no «controla» la casilla a la que
 * enrocaría, así que meterlo aquí haría que un rey enemigo pareciese vigilar
 * una casilla que en realidad no ataca. El enroque se ofrece aparte, en
 * {@link jugablesDe}, que es donde ya se filtra por jaque.
 */
export function destinosDe(partida, pieza) {
  return destinosDePieza(pieza, reparto(partida, pieza.bando));
}

/**
 * El bando que mueve una pieza: el suyo o, con rey muerto, rey puesto, el que la
 * heredó. Es el que tiene que tener el turno para moverla.
 *
 * Las heredadas **no cambian de bando**: conservan sus colores, su glifo y, si
 * son peones, su sentido y su meta, y el recuento las sigue contando con su
 * color. Lo único que cambia es quién las mueve, y eso lo dice `relevos`.
 */
export const mueve = (partida, pieza) => partida.relevos[pieza.bando] ?? pieza.bando;

/** Si un bando sigue jugando: ni se ha retirado ni ha pasado sus piezas a un aliado. */
export const sigueJugando = (partida, bando) =>
  !partida.retirados.includes(bando) && partida.relevos[bando] === undefined;

/** El rey de un bando, o `null` si no lo tiene. */
export const reyDe = (partida, bando) =>
  partida.piezas.find((p) => p.tipo === 'REY' && p.bando === bando) ?? null;

const alcancesMemorizados = new WeakMap();

/** De qué partida sale cada una, como referencia débil. Ver {@link alcancesDeEnemigos}. */
const origenes = new WeakMap();

/** Lo memorizado de una partida, por bando. */
function memoriaDe(memorias, partida) {
  let porBando = memorias.get(partida);
  if (porBando === undefined) {
    porBando = new Map();
    memorias.set(partida, porBando);
  }
  return porBando;
}

/**
 * Hasta dónde llega cada enemigo de un bando, **contando como tope la primera
 * pieza que encuentra, sea de quien sea**.
 *
 * No son destinos: es un filtro. Preguntarle sus destinos a cada enemigo después
 * de cada jugada posible son miles de preguntas —con 52 jugadas y 72 enemigos,
 * más de 3.700, medidas entre 110 y 300 ms—. Pero una jugada sólo cambia dos
 * cubitos, el que la pieza deja y el que ocupa, así que un enemigo que ahora no
 * llega a ninguno de los dos, ni al del rey que se mira, tampoco llegará
 * después. Esto dice a cuáles merece la pena preguntar: lo usan el jaque y la
 * CPU.
 *
 * Los peones suman sus dos amenazas, que no dependen de lo que haya en ellas.
 *
 * Se memoriza por partida y bando. La partida es un valor congelado, así que no
 * hay nada que invalidar, y la selección, el paso de turno y la CPU piden los
 * mismos alcances sobre la misma partida.
 *
 * **Y se sacan de los de la partida anterior** cuando ésta ya los tiene, por la
 * misma razón por la que sirven de filtro: un enemigo que no llegaba a ningún
 * cubito de los que han cambiado conserva su alcance tal cual, y sólo hay que
 * volver a calcular el de los demás. Con jaque mate importa: la CPU prueba cada
 * jugada, y cada una pasa el turno y pregunta las jugadas del siguiente. Desde
 * cero eran 216 ms de media por jugada de la CPU.
 */
export function alcancesDeEnemigos(partida, bando) {
  let porBando = alcancesMemorizados.get(partida);
  if (porBando === undefined) {
    porBando = new Map();
    alcancesMemorizados.set(partida, porBando);
  }
  let alcances = porBando.get(bando);
  if (alcances === undefined) {
    alcances = derivarAlcances(partida, bando) ?? calcularAlcances(partida, bando, () => true);
    porBando.set(bando, alcances);
  }
  return alcances;
}

/**
 * Los alcances de los enemigos de un bando, calculando sólo los de las piezas
 * para las que `recalcular` diga que sí; las demás se toman de `previos`.
 */
function calcularAlcances(partida, bando, recalcular, previos = new Map()) {
  let ocupadas = null;
  let tocables = null;
  return Object.freeze(partida.piezas
    .filter((otra) => !sonAliados(partida, otra.bando, bando))
    .map((otra) => {
      if (!recalcular(otra)) return previos.get(otra);
      if (ocupadas === null) {
        ocupadas = partida.piezas.map(casillaDe);
        // Todas las caras de cada cubito ocupado cuentan como comibles, y no sólo
        // la casilla apoyada: una línea que llega a un cubito por otra cara se
        // para en un muro, y ese muro también hay que apuntarlo. Si no, cuando la
        // pieza se aparta —o el rey salta a la otra cara de su propio cubito— la
        // línea se abre y el filtro no se entera.
        tocables = [...new Set(ocupadas.flatMap((casilla) => casillasDelMismoCubito(casilla)))];
      }
      const alcance = new Set(destinosDePieza(otra, { ocupadas, rivales: tocables }));
      if (otra.tipo === 'PEON') {
        for (const casilla of amenazasDePeon(casillaDe(otra), otra.sentido)) alcance.add(casilla);
      }
      return Object.freeze({ pieza: otra, alcance });
    }));
}

/**
 * Los alcances sacados de los de la partida de la que sale ésta, o `null` si
 * aquélla no los tiene. Cambian los cubitos de las piezas que ya no están y de
 * las que han llegado; un enemigo que no ha cambiado y no llegaba a ninguno de
 * ellos conserva el suyo.
 */
function derivarAlcances(partida, bando, profundidad = 4) {
  const anterior = origenes.get(partida)?.deref();
  if (anterior === undefined) return null;
  let previos = alcancesMemorizados.get(anterior)?.get(bando);
  if (previos === undefined) {
    // Una jugada hace varias partidas seguidas —la de después de mover, la de
    // tras una caída, la del turno ya pasado—, y los alcances pueden estar sólo
    // en la primera: se buscan unas pocas hacia atrás.
    if (profundidad === 0) return null;
    previos = derivarAlcances(anterior, bando, profundidad - 1);
    if (previos === null) return null;
    memoriaDe(alcancesMemorizados, anterior).set(bando, previos);
  }

  const antes = new Set(anterior.piezas);
  const ahora = new Set(partida.piezas);
  const cambiadas = new Set();
  const apuntar = (pieza) => {
    for (const casilla of casillasDelMismoCubito(casillaDe(pieza))) cambiadas.add(casilla);
  };
  for (const pieza of anterior.piezas) if (!ahora.has(pieza)) apuntar(pieza);
  for (const pieza of partida.piezas) if (!antes.has(pieza)) apuntar(pieza);
  if (cambiadas.size === 0) return previos;

  const tocadas = [...cambiadas];
  const porPieza = new Map(previos.map((previo) => [previo.pieza, previo]));
  return calcularAlcances(partida, bando, (otra) => {
    const previo = porPieza.get(otra);
    return previo === undefined || tocadas.some((casilla) => previo.alcance.has(casilla));
  }, porPieza);
}

/**
 * Si el rey de un bando está en jaque: alguna pieza de otro equipo se lo podría
 * comer. Sin rey, no.
 *
 * Se mide con los **destinos de alcance**, no con los jugables: una pieza clavada
 * sigue dando jaque. Y medirlo con jugables sería circular, porque para saber si
 * una pieza da jaque habría que saber qué deja a su propio rey.
 */
export function enJaque(partida, bando) {
  return atacantesDelRey(partida, bando).size > 0;
}

const atacantesMemorizados = new WeakMap();

/**
 * Las piezas de otro equipo que dan jaque al rey de un bando, memorizadas por
 * partida y bando como los alcances. Sin rey, ninguna.
 */
function atacantesDelRey(partida, bando) {
  const porBando = memoriaDe(atacantesMemorizados, partida);
  let atacantes = porBando.get(bando);
  if (atacantes === undefined) {
    atacantes = new Set();
    const rey = reyDe(partida, bando);
    if (rey !== null) {
      const casilla = casillaDe(rey);
      for (const { pieza: otra, alcance } of alcancesDeEnemigos(partida, bando)) {
        if (alcance.has(casilla) && destinosDe(partida, otra).includes(casilla)) atacantes.add(otra);
      }
    }
    porBando.set(bando, atacantes);
  }
  return atacantes;
}

/**
 * Si llevar esa pieza a esa casilla dejaría en jaque al rey de `bando`.
 *
 * **No se juega la jugada**: se construyen sólo las piezas de después, con la
 * movida en su sitio y sin la comida. `jugar()` pasaría el turno y miraría mates,
 * y el filtro acabaría llamándose a sí mismo.
 *
 * Y **sólo se calculan los destinos de los enemigos cuyo camino toca lo que la
 * jugada cambia**: el cubito que la pieza deja y el que ocupa. Un enemigo que no
 * llegaba a ninguno de los dos explora después exactamente lo mismo, así que:
 *
 * - si se mueve otra pieza, da jaque después si y sólo si ya lo daba —y eso está
 *   apuntado en {@link atacantesDelRey}—; y uno que ya lo daba sólo deja de darlo
 *   si lo que llega le tapa el camino o se lo come;
 * - si se mueve el rey, no puede llegar a su casilla nueva, que no estaba en su
 *   alcance.
 *
 * Y a un enemigo que no daba jaque sólo le puede abrir una línea hasta el rey **el
 * cubito que se vacía**: el de llegada queda tan ocupado como antes, o más.
 *
 * Es lo que hace barato estar en jaque: casi ninguna jugada lo tapa, y cada una
 * se descarta con que el que da jaque sigue sin que nada se le cruce. La tanda
 * lo compara, posición por posición, con preguntar a todos.
 */
function dejaAlReyEnJaque(partida, bando, pieza, casilla) {
  const rey = reyDe(partida, bando);
  if (rey === null) return false;
  const mueveElRey = rey === pieza;
  const delRey = mueveElRey ? casilla : casillaDe(rey);
  const comida = piezaEn(partida, casilla);
  const deSalida = casillasDelMismoCubito(casillaDe(pieza));
  const deLlegada = casillasDelMismoCubito(casilla);
  const atacantes = atacantesDelRey(partida, bando);
  const toca = (alcance, casillas) => casillas.some((c) => alcance.has(c));

  // Primero lo que se sabe sin calcular nada: con la jugada que se descarta por un
  // jaque que sigue ahí no hace falta preguntar a nadie más.
  const dudosos = [];
  for (const { pieza: otra, alcance } of alcancesDeEnemigos(partida, bando)) {
    if (otra === comida) continue;
    const tocaSalida = toca(alcance, deSalida);
    const tocaLlegada = toca(alcance, deLlegada);
    if (mueveElRey) {
      if (tocaSalida || tocaLlegada) dudosos.push(otra);
    } else if (atacantes.has(otra)) {
      // Apartar una pieza no quita un jaque que ya está: sólo lo tapa o lo come
      // lo que llega, así que el cubito de llegada tiene que estar en su camino.
      if (!tocaLlegada) return true;
      dudosos.push(otra);
    } else if (tocaSalida) {
      dudosos.push(otra);
    }
  }
  if (dudosos.length === 0) return false;

  // A `reparto` sólo le hacen falta la casilla y el bando de cada pieza.
  const { cara, archivo, fila } = desdeIndiceCasilla(casilla);
  const despues = {
    ...partida,
    piezas: partida.piezas
      .filter((p) => p !== pieza && p !== comida)
      .concat([{ bando: pieza.bando, cara, archivo, fila }]),
  };
  const repartos = new Map();
  return dudosos.some((otra) => {
    const equipo = partida.equipos[otra.bando];
    if (!repartos.has(equipo)) repartos.set(equipo, reparto(despues, otra.bando));
    return destinosDePieza(otra, repartos.get(equipo)).includes(delRey);
  });
}

/**
 * Los destinos a los que una pieza **puede ir de verdad** en esta partida.
 *
 * Con rey muerto son sus {@link destinosDe}. Con jaque mate, sólo los que no dejan
 * en jaque al rey del bando que la mueve. Es lo que se ilumina, lo que admite
 * `sePuede` y entre lo que elige la CPU; `destinosDe` sigue diciendo adónde
 * llega, que es lo que cuenta para dar jaque y para quedar al alcance.
 *
 * **El rey suma aquí el destino de cada enroque que valga ahora**, no en
 * `destinosDe`: el enroque no es una amenaza —ver ahí el porqué—, pero sí es
 * una jugada de verdad, y ésta es la lista de las que se pueden pulsar.
 * `destinosDeEnroque` ya descarta, con jaque mate, los que pasarían por jaque
 * o caerían en él, así que el filtro de abajo no les quita nada más.
 */
export function jugablesDe(partida, pieza) {
  const destinos = destinosDe(partida, pieza);
  const conEnroque = pieza.tipo === 'REY'
    ? [...destinos, ...destinosDeEnroque(partida, pieza).map((e) => e.destinoRey)]
    : destinos;
  if (partida.caida !== 'JAQUE_MATE') return conEnroque;
  const bando = mueve(partida, pieza);
  return conEnroque.filter((casilla) => !dejaAlReyEnJaque(partida, bando, pieza, casilla));
}

/**
 * Las amenazas de un peón que **no** son destino: las diagonales sin nadie a
 * quien comer. Las que sí lo son salen por {@link destinosDe}, porque son sitios
 * a los que se puede ir.
 *
 * Con jaque mate, una diagonal vacía que no se podría pisar sin dejar al rey en
 * jaque tampoco se enciende.
 */
export function amenazasDe(partida, pieza) {
  if (pieza.tipo !== 'PEON') return [];
  const destinos = destinosDe(partida, pieza);
  const bando = mueve(partida, pieza);
  return amenazasDePeon(casillaDe(pieza), pieza.sentido).filter((c) => !destinos.includes(c)
    && (partida.caida !== 'JAQUE_MATE' || piezaEn(partida, c) !== null
      || !dejaAlReyEnJaque(partida, bando, pieza, c)));
}

const ocupantesMemorizados = new WeakMap();

/**
 * La pieza que está apoyada en esa casilla, o `null`.
 *
 * Con jaque mate se pregunta en cada destino de cada jugada que se prueba, así
 * que las casillas ocupadas se apuntan una vez por partida, que es un valor
 * congelado.
 */
export function piezaEn(partida, casilla) {
  let ocupantes = ocupantesMemorizados.get(partida);
  if (ocupantes === undefined) {
    ocupantes = new Map(partida.piezas.map((p) => [casillaDe(p), p]));
    ocupantesMemorizados.set(partida, ocupantes);
  }
  return ocupantes.get(casilla) ?? null;
}

/**
 * Si se puede mover esa pieza a esa casilla, y por qué no.
 *
 * El enroque no está en `destinosDe` —no es una amenaza, ver ahí el porqué—,
 * así que se comprueba aparte con `destinosDeEnroque`; ésa ya trae aplicado
 * todo lo de jaque que le toca, así que si la casilla es un enroque válido no
 * hace falta volver a preguntar.
 *
 * @returns {{ vale: boolean, motivo?: string }}
 */
export function sePuede(partida, pieza, casilla) {
  if (partida.acabada) return { vale: false, motivo: 'la partida está acabada' };
  if (partida.coronando !== null) return { vale: false, motivo: 'hay un peón a medio coronar' };
  if (mueve(partida, pieza) !== partida.turno) {
    return { vale: false, motivo: `no es el turno de ${NOMBRE_DE_BANDO[mueve(partida, pieza)]}` };
  }
  if (!partida.piezas.includes(pieza)) return { vale: false, motivo: 'esa pieza no está en el tablero' };
  const esEnroque = pieza.tipo === 'REY' && destinosDeEnroque(partida, pieza).some((e) => e.destinoRey === casilla);
  if (esEnroque) return { vale: true };
  if (!destinosDe(partida, pieza).includes(casilla)) return { vale: false, motivo: 'ahí no puede ir' };
  if (partida.caida === 'JAQUE_MATE' && dejaAlReyEnJaque(partida, partida.turno, pieza, casilla)) {
    return { vale: false, motivo: 'dejaría a su rey en jaque' };
  }
  return { vale: true };
}

/**
 * En qué se convierte una pieza al posarse en una casilla.
 *
 * Para alfil, caballo y reina no cambia nada. El rey y la torre marcan
 * `haMovido`, que es lo que les quita el enroque (ver `movimiento-de-piezas`).
 * El peón es el único con más estado, y su dirección **no se conserva**: al
 * cruzar una arista se reexpresa en la cara de llegada, y en un cubito de
 * esquina el jugador ha elegido rama y con ella una dirección nueva. Por eso se
 * le pregunta al modelo por qué camino ha llegado en vez de deducirla de la
 * casilla.
 *
 * *Y una captura en diagonal no es un avance*, así que `sentidoTrasAvanzar` no
 * la conoce y devuelve `null`: entonces el peón conserva la que traía, que es
 * lo correcto —comer de lado no le cambia el rumbo.
 */
function trasMover(pieza, casilla) {
  const { cara, archivo, fila } = desdeIndiceCasilla(casilla);
  if (pieza.tipo === 'REY' || pieza.tipo === 'TORRE') {
    return crearPieza(pieza.tipo, cara, archivo, fila, { bando: pieza.bando, haMovido: true });
  }
  if (pieza.tipo !== 'PEON') {
    return crearPieza(pieza.tipo, cara, archivo, fila, { bando: pieza.bando });
  }
  const sentido = sentidoTrasAvanzar(casillaDe(pieza), pieza.sentido, casilla) ?? pieza.sentido;
  return crearPieza('PEON', cara, archivo, fila, {
    bando: pieza.bando, sentido, caraDeSalida: pieza.caraDeSalida, haMovido: true,
  });
}

/**
 * Si un peón del reparto de tres jugadores acaba de terminar de cruzar su
 * segunda cara: la primera distinta de la suya de salida.
 *
 * La cara opuesta a la de salida —la meta de siempre— es en este reparto una
 * de las tres apagadas, así que nunca se pisa y esa regla no tiene forma de
 * dispararse (ver `tablero-tres-jugadores`). La meta propia de aquí es
 * geométrica igual que la otra, pero más corta: en cuanto el peón, ya en su
 * segunda cara, llega al borde por el que el siguiente avance saldría hacia
 * una tercera, termina de cruzarla. Se pregunta a {@link avancesDePeon} —la
 * misma función que decide por dónde sigue la línea recta— en vez de fijar a
 * mano qué archivo o fila es ese borde en cada cara.
 */
function terminaSegundaCaraDeTresJugadores(pieza) {
  if (pieza.cara === pieza.caraDeSalida) return false;
  return avancesDePeon(casillaDe(pieza), pieza.sentido)
    .every((paso) => desdeIndiceCasilla(paso.casilla).cara !== pieza.cara);
}

/**
 * Si unas caras activas son las del reparto de tres jugadores.
 *
 * `crearPartida` congela una copia (`[...carasActivas]`), así que nunca es la
 * misma referencia que {@link CARAS_TRES_JUGADORES}: hay que comparar el
 * contenido, no el objeto.
 */
function esCarasDeTresJugadores(carasActivas) {
  return carasActivas.length === CARAS_TRES_JUGADORES.length
    && CARAS_TRES_JUGADORES.every((cara) => carasActivas.includes(cara));
}

/**
 * Mueve una pieza y devuelve la partida siguiente.
 *
 * Devuelve además qué ha cambiado, porque quien dibuja necesita saberlo: qué
 * pieza se ha ido, cuál ha llegado en su lugar, cuál se ha comido y qué reyes
 * han caído, en `caidas`, cada uno con lo que se ha llevado del tablero.
 *
 * El orden importa. Primero se come —si la casilla de destino tiene una rival
 * apoyada—, después se mueve, y sólo entonces se mira si ha caído un rey, si hay
 * un peón a medio coronar y a quién le toca. **Comerse un rey manda sobre
 * coronar**: si un peón corona comiéndose al rey y la partida se acabó, no hay
 * nada que elegir. Y al pasar el turno pueden caer más reyes: con jaque mate, el
 * de un bando al que le llega el turno sin salida.
 *
 * @returns {{ partida: object, movida: { antes: object, despues: object }, comida: object|null,
 *   corona: boolean, caidas: Array<{ bando: string, por: string, motivo: string, retiradas: object[], heredero: string|null }> }}
 * @throws {RangeError} si la jugada no vale
 */
export function jugar(partida, pieza, casilla) {
  const { vale, motivo } = sePuede(partida, pieza, casilla);
  if (!vale) throw new RangeError(`Esa jugada no vale: ${motivo}.`);

  // La jugada es del bando en turno, que con piezas heredadas no es
  // necesariamente el de la pieza: es el que la cuenta y el que se come lo que
  // se coma.
  const quien = partida.turno;
  const cuenta = {
    jugadas: partida.jugadas + 1,
    ultimaJugada: { ...partida.ultimaJugada, [quien]: partida.jugadas + 1 },
  };

  // El enroque mueve dos piezas en la misma jugada y no come nunca: es su
  // propia rama, antes de la lógica de captura/corona de cualquier otra.
  const enroque = pieza.tipo === 'REY'
    ? destinosDeEnroque(partida, pieza).find((e) => e.destinoRey === casilla)
    : undefined;
  if (enroque !== undefined) {
    const reyDespues = trasMover(pieza, enroque.destinoRey);
    const torreDespues = trasMover(enroque.torre, enroque.destinoTorre);
    const piezas = partida.piezas
      .filter((p) => p !== pieza && p !== enroque.torre)
      .concat([reyDespues, torreDespues]);
    const pasado = pasarTurno(nueva(partida, { piezas, ...cuenta }));
    return {
      partida: pasado.partida,
      movida: { antes: pieza, despues: reyDespues },
      comida: null,
      corona: false,
      caidas: pasado.caidas,
    };
  }

  const comida = piezaEn(partida, casilla);
  const despues = trasMover(pieza, casilla);
  const movida = { antes: pieza, despues };
  const piezas = partida.piezas
    .filter((p) => p !== pieza && p !== comida)
    .concat([despues]);
  // Lo comido se apunta tal como estaba: una reina que fue peón cae como reina.
  const bajas = comida === null ? partida.bajas : [...partida.bajas, baja(comida, quien, 'COMIDA')];
  let siguiente = nueva(partida, { piezas, bajas, ...cuenta });

  const caidas = [];
  if (comida !== null && comida.tipo === 'REY') {
    const derribo = caer(siguiente, comida.bando, quien, 'COMIDO');
    siguiente = derribo.partida;
    caidas.push(derribo.caida);
    if (siguiente.acabada) return { partida: siguiente, movida, comida, corona: false, caidas };
  }

  const enTresJugadores = esCarasDeTresJugadores(siguiente.carasActivas);
  const corona = despues.tipo === 'PEON' && (enTresJugadores
    ? terminaSegundaCaraDeTresJugadores(despues)
    : despues.cara === caraOpuesta(despues.caraDeSalida));
  if (corona && enTresJugadores) {
    // Sin elección y sin detener el turno: corona en reina en el mismo movimiento.
    const reina = crearPieza('REINA', despues.cara, despues.archivo, despues.fila, { bando: despues.bando });
    const piezas = siguiente.piezas.filter((p) => p !== despues).concat([reina]);
    const pasado = pasarTurno(nueva(siguiente, { piezas }));
    return {
      partida: pasado.partida,
      movida: { antes: pieza, despues: reina },
      comida,
      corona: false,
      caidas: [...caidas, ...pasado.caidas],
    };
  }
  if (corona) {
    // El turno NO pasa: la partida queda detenida hasta que el jugador elija.
    return { partida: nueva(siguiente, { coronando: despues }), movida, comida, corona, caidas };
  }
  const pasado = pasarTurno(siguiente);
  return { partida: pasado.partida, movida, comida, corona, caidas: [...caidas, ...pasado.caidas] };
}

/**
 * Hace caer el rey de un bando y aplica el final.
 *
 * Con `COMIDO` el rey ya no está en `piezas` —se lo ha comido la jugada— y su baja
 * ya está apuntada. Con `MATE` sigue en su casilla, y la baja se apunta aquí, a
 * nombre del bando al que se atribuye el mate.
 *
 * - **Primer rey**: la partida se acaba. Con mate el rey se queda donde está: la
 *   posición del mate es lo que se quiere ver.
 * - **Último rey**: el rey sale del tablero. Con rey puesto y un aliado que
 *   conserve el suyo, las demás piezas pasan a ese aliado —y también lo que el
 *   caído hubiera heredado—. Si no, se retira **todo lo que mueve el bando**, lo
 *   suyo y lo heredado. La partida se acaba cuando ya no queda más de un equipo
 *   con rey.
 *
 * @returns {{ partida: object, caida: { bando: string, por: string, motivo: string, retiradas: object[], heredero: string|null } }}
 */
function caer(partida, bando, por, motivo) {
  const rey = reyDe(partida, bando);
  let { piezas, bajas, retirados, relevos } = partida;
  if (motivo === 'MATE') bajas = [...bajas, baja(rey, por, 'MATE')];
  const acabada = {
    acabada: true, ganador: por, perdedor: bando, equipoGanador: partida.equipos[por], coronando: null,
  };
  if (partida.final === 'PRIMER_REY') {
    const caida = Object.freeze({ bando, por, motivo, retiradas: Object.freeze([]), heredero: null });
    return { partida: nueva(partida, { bajas, ...acabada }), caida };
  }

  if (rey !== null) piezas = piezas.filter((p) => p !== rey);
  const heredero = partida.sucesion === 'REY_PUESTO' ? herederoDe(partida, bando, piezas) : null;
  let retiradas = [];
  if (heredero !== null) {
    relevos = Object.fromEntries(Object.entries({ ...relevos, [bando]: heredero })
      .map(([caido, quienMueve]) => [caido, quienMueve === bando ? heredero : quienMueve]));
  } else {
    retiradas = piezas.filter((p) => (relevos[p.bando] ?? p.bando) === bando);
    piezas = piezas.filter((p) => !retiradas.includes(p));
    retirados = [...retirados, bando];
    // Las retiradas no se las ha comido nadie. El rey no está entre ellas, así
    // que sale una sola vez: comido o en mate.
    bajas = [...bajas, ...retiradas.map((p) => baja(p, null, 'RETIRADA'))];
  }
  const caida = Object.freeze({ bando, por, motivo, retiradas: Object.freeze(retiradas), heredero });

  const vivos = equiposConRey(partida, piezas);
  if (vivos.size <= 1) {
    if (vivos.size === 1) [acabada.equipoGanador] = vivos;
    return { partida: nueva(partida, { piezas, retirados, relevos, bajas, ...acabada }), caida };
  }
  return { partida: nueva(partida, { piezas, retirados, relevos, bajas }), caida };
}

/** El aliado que hereda las piezas de un bando: uno que sigue jugando y tiene rey, o `null`. */
function herederoDe(partida, bando, piezas) {
  return BANDOS.find((otro) => otro !== bando
    && sonAliados(partida, otro, bando)
    && sigueJugando(partida, otro)
    && piezas.some((p) => p.tipo === 'REY' && p.bando === otro)) ?? null;
}

/** Los equipos que todavía tienen algún rey entre esas piezas. */
function equiposConRey(partida, piezas) {
  return new Set(piezas.filter((p) => p.tipo === 'REY').map((p) => partida.equipos[p.bando]));
}

/**
 * Si a ese bando le queda alguna jugada: alguna de las piezas que mueve con algún
 * destino jugable. Corta en la primera.
 */
export function tieneJugadas(partida, bando) {
  return partida.piezas.some((p) => mueve(partida, p) === bando && (partida.caida === 'JAQUE_MATE'
    ? destinosDe(partida, p).some((casilla) => !dejaAlReyEnJaque(partida, bando, p, casilla))
    : destinosDe(partida, p).length > 0));
}

/**
 * A quién le toca después de un bando: el siguiente de la rueda que **sigue
 * jugando y tiene alguna jugada**.
 *
 * Se salta a los retirados, a los relevados y a los que no pueden mover, porque
 * esperar una jugada que no se puede hacer dejaría la partida detenida para
 * siempre. La vuelta está acotada: si al completarla nadie puede mover —el
 * propio bando incluido—, devuelve `null`. No resuelve mates: eso lo hace el
 * paso de turno de verdad.
 */
export function siguienteEnJuego(partida, bando) {
  let candidato = bando;
  for (let paso = 0; paso < BANDOS.length; paso += 1) {
    candidato = siguienteBando(candidato);
    if (sigueJugando(partida, candidato) && tieneJugadas(partida, candidato)) return candidato;
  }
  return null;
}

/**
 * A quién se atribuye el jaque mate al rey de un bando: de los bandos que le dan
 * jaque —contando como bando el que **mueve** la pieza que lo da—, el que ha
 * jugado más recientemente.
 */
function atribuirMate(partida, bando) {
  const dan = new Set([...atacantesDelRey(partida, bando)].map((otra) => mueve(partida, otra)));
  const reciente = (b) => partida.ultimaJugada[b] ?? 0;
  return BANDOS.filter((b) => dan.has(b)).reduce((elegido, b) => (reciente(b) > reciente(elegido) ? b : elegido));
}

/**
 * Pasa el turno al siguiente que puede mover, y devuelve también los reyes que
 * caen por el camino.
 *
 * Con jaque mate, un bando al que le llega el turno sin jugadas y con su rey en
 * jaque **no se salta: su rey cae**. Si la partida sigue, la vuelta continúa sobre
 * la partida nueva, porque la caída ha cambiado el tablero. Cada caída quita un
 * rey, así que la vuelta sigue acotada.
 *
 * Si no puede mover nadie, la partida queda acabada **sin ganador**: con reyes en
 * el tablero no debería ocurrir, pero es mejor acabarla que colgarla.
 */
function pasarTurno(partida) {
  let actual = partida;
  const caidas = [];
  let candidato = actual.turno;
  for (let paso = 0; paso < BANDOS.length; paso += 1) {
    candidato = siguienteBando(candidato);
    if (!sigueJugando(actual, candidato)) continue;
    if (tieneJugadas(actual, candidato)) {
      return { partida: nueva(actual, { turno: candidato, coronando: null }), caidas };
    }
    if (actual.caida === 'JAQUE_MATE' && enJaque(actual, candidato)) {
      const derribo = caer(actual, candidato, atribuirMate(actual, candidato), 'MATE');
      actual = derribo.partida;
      caidas.push(derribo.caida);
      if (actual.acabada) return { partida: actual, caidas };
      // La vuelta empieza otra vez desde el caído, que ya no juega.
      paso = 0;
    }
  }
  return { partida: nueva(actual, { acabada: true, coronando: null }), caidas };
}

/**
 * Corona el peón que está esperando, en la pieza elegida.
 *
 * En cuatro de las cinco, la nueva pierde de golpe todo lo de peón —dirección,
 * cara de salida, doble paso y amenazas—, porque `crearPieza` no se lo da a
 * nadie más. **Y si corona en torre, nace con `haMovido: true`**: no es la
 * torre del principio de la partida, así que nunca puede enrocar, aunque el
 * rey siga en su casilla de salida (ver `movimiento-de-piezas`).
 *
 * **Coronar en peón es la excepción, y no crea otra pieza: rehace la misma.**
 * Conserva casilla, dirección y el doble paso ya gastado, y cambia una sola
 * cosa: la **cara de salida**, que pasa a ser aquella en la que acaba de
 * coronar. Con eso su meta es la de enfrente y el ciclo puede repetirse; es la
 * única pieza que puede dar la vuelta al cubo coronando.
 *
 * Y la cara de salida nueva es **la de la casilla en la que se posa**, no «la
 * opuesta a la que traía»: en un cubito de arista o de esquina la casilla de
 * llegada pertenece a más de una cara, y la que vale es en la que está apoyada.
 * Es la misma regla que le fijó la cara de salida cuando se colocó la pieza.
 *
 * En los dos casos pasa el turno: la jugada se acaba cuando se ha elegido.
 *
 * @returns {{ partida: object, coronada: { antes: object, despues: object }, caidas: Array<object> }}
 *   `caidas` son los reyes que caen al pasar el turno, como en {@link jugar}
 */
export function coronar(partida, tipo) {
  const peon = partida.coronando;
  if (peon === null) throw new RangeError('No hay ningún peón coronando.');
  if (!CORONACIONES.includes(tipo)) {
    throw new RangeError(`En eso no se corona: ${tipo}; se esperaba uno de ${CORONACIONES.join(', ')}.`);
  }
  const estado = tipo === 'PEON'
    ? { bando: peon.bando, sentido: peon.sentido, caraDeSalida: peon.cara, haMovido: true }
    : tipo === 'TORRE'
      ? { bando: peon.bando, haMovido: true }
      : { bando: peon.bando };
  const despues = crearPieza(tipo, peon.cara, peon.archivo, peon.fila, estado);
  const piezas = partida.piezas.filter((p) => p !== peon).concat([despues]);
  const pasado = pasarTurno(nueva(partida, { piezas }));
  return { partida: pasado.partida, coronada: { antes: peon, despues }, caidas: pasado.caidas };
}

/** Los cubitos que ocupan las piezas: lo que la cáscara tiene que esconder. */
export function cubitosOcupados(partida) {
  return partida.piezas.map((p) => cubitoDePieza(p.cara, p.archivo, p.fila));
}

/** Todas las casillas de los cubitos de un bando. Sirve para medir, no para jugar. */
export function casillasDe(partida, bando) {
  return partida.piezas
    .filter((p) => p.bando === bando)
    .flatMap((p) => casillasDelMismoCubito(casillaDe(p)));
}
