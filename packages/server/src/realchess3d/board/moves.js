/**
 * Reglas de alcance: a qué casillas puede ir una pieza desde donde está.
 *
 * Como el resto del modelo, este módulo NO importa Three.js. Los destinos son
 * índices de casilla; la escena sólo los dibuja. Así el alcance de cada pieza se
 * puede comprobar sobre las 384 casillas sin abrir un navegador.
 *
 * Añadir una pieza es añadir una entrada a {@link ALCANCES}, no tocar nada más.
 * Si además se desliza, su regla es {@link deslizarse} con las direcciones que
 * le toquen: la reina las ocho, la torre las cuatro rectas y el alfil las
 * cuatro diagonales. El caballo no cabe ahí: ni da el paso corto del rey ni se
 * desliza, así que trae su propia vecindad y es la única que no usa `rays.js`.
 *
 * El peón rompe otra cosa: es la única pieza para la que **la casilla no basta**
 * —necesita además su dirección, porque un cubo no tiene arriba— y la única que
 * señala casillas a las que no puede ir. Por eso sus amenazas salen por
 * {@link amenazasDePeon} y no por {@link destinosDe}.
 */

import { TOTAL_CASILLAS, aIndiceCasilla, desdeIndiceCasilla } from './model.js';
import {
  SENTIDOS, GIROS, girar, pasoRectoTrasladando, pasosDiagonales, sentidoContrario,
  casillasDeCubitosContiguos, casillasDelMismoCubito,
} from './surface.js';
import { DIRECCIONES, RECTAS, DIAGONALES, recorrerRayo } from './rays.js';

/**
 * El rey: salta a un cubito contiguo y se posa en la cara que se elija.
 *
 * **La posición del rey es el cubito, no la casilla.** Un cubito de arista
 * pertenece a dos planos del tablero y uno de esquina a tres, así que quien está
 * en él está en todos ellos y juega en todos ellos. De ahí que los destinos sean
 * las casillas de los cubitos contiguos —todas sus caras, que son sitios
 * distintos donde posarse— más las otras caras del cubito propio, que es el
 * movimiento de doblar la arista sin cambiar de sitio.
 *
 * Salen ocho destinos en el centro de una cara, once en arista y en vértice, y
 * hasta catorce pegado a una arista.
 *
 * *Por qué no se tomó la lectura directa* —«el rey del borde juega en los dos
 * planos», es decir, la unión de los abanicos de sus casillas—: se midió antes
 * de escribirla y rompe la simetría en **528 movimientos**. Desde `Aa1` se
 * alcanzaría `Sa7`, que es interior de la cara S y no puede volver. Un
 * movimiento que se hace y no se deshace no es un movimiento de ajedrez. Con la
 * posición puesta en el cubito la simetría sale sola, porque la contigüidad
 * entre cubitos es simétrica por construcción.
 *
 * *Lo que arrastra, y se aceptó a sabiendas:* una casilla pegada a una arista
 * también salta de plano, aunque ella no esté en la arista. Es lo que la
 * simetría exige en cuanto el rey del borde alcanza la segunda fila del plano
 * contiguo.
 */
function alcanceDeRey(indice, { vetadas, comibles }) {
  const propias = casillasDelMismoCubito(indice).filter((casilla) => casilla !== indice);
  return [...casillasDeCubitosContiguos(indice), ...propias]
    .filter((c) => !vetadas.has(c) || comibles.has(c));
}

/**
 * La reina: hace lo que el rey y además se desliza.
 *
 * No es una regla paralela a la del rey sino la suya más una extensión, y eso
 * no es un capricho de redacción: se midieron tres formas de escribirla y las
 * otras dos se caen solas. Que la reina tenga sólo sus rayos la deja sin **384**
 * movimientos que el rey sí tiene, lo que en ajedrez no puede ser. Que el rayo
 * alcance además el cubito entero de cada casilla que pisa rompe la simetría en
 * **3024** movimientos. Ésta cumple las dos cosas por construcción, porque es la
 * unión de dos relaciones que ya son simétricas cada una.
 *
 * La línea da la vuelta entera al anillo, y se corta antes si topa con una pieza
 * o con un cubo de tres planos: todo eso vive en `rays.js`, con sus porqués. Con
 * ello la reina ve 97 casillas de media, el 25 % del tablero; una dama de
 * ajedrez clásico ve entre el 33 % y el 42 % del suyo. Proporcionalmente ésta es
 * más débil, no más fuerte.
 */
function alcanceDeReina(indice, bloqueo) {
  return [...new Set([...alcanceDeRey(indice, bloqueo), ...deslizarse(indice, DIRECCIONES, bloqueo)])];
}

/**
 * La torre: se desliza en línea recta, y nada más.
 *
 * Es {@link deslizarse} con cuatro direcciones en vez de ocho. No hay una sola
 * regla suya en este archivo, y ésa es la prueba de que las reglas de la línea
 * —la vuelta al anillo, el corte en el cubo de tres planos, el doblez, el
 * bloqueo por cubito— son de la superficie y no de la pieza.
 *
 * **La torre no hereda el paso corto del rey**, al revés que la reina. Es la
 * única decisión de esta pieza que no es mecánica, así que va con su porqué.
 *
 * En ajedrez la dama contiene al rey y la torre no: el rey se mueve en diagonal
 * corta y la torre no se mueve en diagonal. Darle el paso del rey serían 2136
 * destinos diagonales de más, medidos, y eso ya no es una torre.
 *
 * Y el motivo que obligó a la reina no se repite aquí. Lo que se temía era que
 * a la torre le faltase el movimiento de doblar la arista sin cambiar de
 * cubito, que es del rey. Medido: de los 192 pares de caras hermanas —los que
 * forman las 168 casillas que comparten cubito— no le falta ni uno. El primer
 * paso recto contra un borde ya **es** ese doblez
 * —el paso que no traslada, el que hace que los anillos rectos midan 32
 * casillas y no 28— y en un vértice las tres caras entran por la regla de los
 * tres planos. La torre llega ahí sola, deslizándose.
 *
 * La simetría, comprobada con pieza puesta en una cara, en una arista y en un
 * vértice —con el tablero vacío no prueba nada en esta superficie—: cero idas
 * sin vuelta, y cero también a nivel de casilla, no sólo de cubito. Las dos
 * piezas vuelven siempre a la casilla exacta de la que salieron.
 *
 * Ve 61 casillas desde una cara, 42 desde una arista y 47 desde un vértice, sin
 * una sola excepción; de media el 13,8 % del tablero, contra el 22 % que ve una
 * torre de ajedrez clásico en el suyo. Como la reina, es proporcionalmente más
 * débil, no más fuerte.
 */
function alcanceDeTorre(indice, bloqueo) {
  return [...deslizarse(indice, RECTAS, bloqueo)];
}

/**
 * El alfil: la otra mitad del reparto, las cuatro diagonales.
 *
 * Con él queda demostrado lo que la torre insinuó: las direcciones son de la
 * pieza y las reglas de la línea son de la superficie. Rey + torre + alfil dan
 * exactamente la reina, sin que sobre ni falte una casilla, con el tablero
 * vacío y con piezas estorbando. Torre y alfil sí se solapan —1056 destinos
 * comunes—, y no pasa nada: hay casillas a las que se llega por una recta y por
 * una diagonal.
 *
 * **Lo que hace al alfil es el color, y aquí también lo conserva.** En un
 * tablero plano no cambia de color porque el paso diagonal mueve una fila y una
 * columna a la vez; sobre el cubo el argumento no se traslada solo, porque el
 * color es del cubito, y de hecho se perdía en las aristas hasta que el paso
 * diagonal aprendió a trasladar de verdad en vez de gastarse en el doblez.
 * Medido ahora: **0 destinos del otro color de 17 760**, y encadenando
 * movimientos el tablero se le parte en **dos trozos de 192** —claras y
 * oscuras— que no se comunican, con las 192 de su color al alcance en dos
 * jugadas. Es la única propiedad que se hereda entera del ajedrez clásico.
 *
 * Ve 46,3 casillas de media, el 12 % del tablero; un alfil clásico ve el 27 %
 * de las 32 de su color y éste el 24 % de sus 192. En arista 49 y en vértice 29,
 * y en las caras **dos números: 37 ó 51**. Los 37 son las 72 casillas que caen
 * sobre una diagonal de su cara —`archivo = fila` o `archivo + fila = 7`—:
 * desde ahí dos de sus cuatro rayos apuntan directos a las esquinas del cubo y
 * mueren allí, por la regla del cubo de tres planos.
 *
 * Como la torre, **no hereda el paso corto del rey**: su primer paso ya es la
 * diagonal corta del rey, y las rectas cortas no son suyas. Se temía que sin el
 * paso recto le faltara doblar la arista sin cambiar de cubito, porque ése es
 * el paso que trae el doblez. No le falta ninguno de los 192 pares de caras
 * hermanas: `andar` enciende la cara de salida cuando el paso diagonal se come
 * el doblez, y esa cara es justo la que hacía falta.
 */
function alcanceDeAlfil(indice, bloqueo) {
  return [...deslizarse(indice, DIAGONALES, bloqueo)];
}

/**
 * El cubito del vértice, el único que juega en sus tres planos a la vez.
 *
 * En una arista la cosa se resuelve sola: una línea que la cruza pasa por las
 * dos caras del mismo cubito —es el paso que no traslada, el que hace que los
 * anillos rectos midan 32 casillas y no 28—, así que el segundo plano ya se
 * juega sin pedirlo. En un vértice no: la línea se acaba ahí y ese doblez no
 * llega a darse nunca.
 */
const enTresPlanos = (indice) => casillasDelMismoCubito(indice).length === 3;

/**
 * A qué casillas se llega deslizándose desde una casilla.
 *
 * **Las direcciones son de la pieza; las reglas de la línea, de la superficie.**
 * Ése es todo el reparto, y por eso este recorrido recibe el juego de
 * direcciones en vez de fijarlo: la reina le pasa las ocho, la torre las cuatro
 * rectas y el alfil las cuatro diagonales — y entre torre y alfil dan la reina
 * entera, comprobado. La vuelta al anillo, el corte
 * en el cubo de tres planos, el doblez que cierra los huecos y el bloqueo por
 * cubito no se preguntan qué pieza va dentro, y no tienen por qué: son del
 * cubo. Si alguna pieza necesitara una excepción a alguna de ellas, el reparto
 * estaría mal hecho y habría que rehacerlo aquí, no en la pieza.
 *
 * **En un vértice, deslizarse conecta cubitos y no caras.** Quien está en un
 * cubito de esquina está en tres planos del tablero y juega en los tres, así
 * que sus líneas salen de las tres caras; y una línea que llega a un vértice
 * ofrece las tres, porque es un solo sitio y con cuál apoyarse lo elige quien
 * llega. Es la misma frase que rige al paso corto del rey desde el principio.
 *
 * Salir sólo por la cara en la que uno se apoya dejaba fuera **43 destinos** en
 * un vértice, y hacía que los movimientos dependieran de un detalle decorativo.
 *
 * **En una arista, no.** Ahí la regla sobra —el cruce ya pasa por las dos
 * caras— y aplicarla llenaba las doce aristas del cubo de destinos duplicados.
 *
 * Y con esto el vértice deja de necesitar regla propia: la diagonal que se
 * bifurca se acaba ahí, y las dos ramas que no recorre son las diagonales de
 * las otras caras de ese mismo cubito, que sí se recorren.
 *
 * *Y la simetría cierra del todo, medida con pieza puesta en una cara, en una
 * arista y en un vértice:* cero movimientos sin retorno, y cero que vuelvan por
 * otra cara del mismo cubito. Aquí hubo un residuo de 4 y 240 mientras existió
 * el tope de media vuelta; se fue con él.
 */
function deslizarse(indice, direcciones, { vetadas, comibles }) {
  const salidas = enTresPlanos(indice) ? casillasDelMismoCubito(indice) : [indice];
  const pisadas = new Set();
  for (const cara of salidas) {
    for (const direccion of direcciones) {
      for (const casilla of recorrerRayo(cara, direccion, { vetadas, comibles })) pisadas.add(casilla);
    }
  }

  const destino = new Set();
  for (const casilla of pisadas) {
    const llegadas = enTresPlanos(casilla) ? casillasDelMismoCubito(casilla) : [casilla];
    for (const cara of llegadas) {
      // Un vértice ofrece sus tres caras al llegar a él, pero si dentro hay una
      // pieza sólo se puede ir a la casilla en la que está apoyada: las otras
      // dos siguen siendo muro.
      if (!vetadas.has(cara) || comibles.has(cara)) destino.add(cara);
    }
  }
  destino.delete(indice);
  return destino;
}

/**
 * A dónde salta el caballo desde cada casilla. Se calcula una vez al cargar el
 * módulo, como la vecindad de `surface.js`.
 *
 * La L sigue la superficie: **dos pasos rectos que trasladan de verdad y uno
 * perpendicular**. Los pasos trasladan —`pasoRectoTrasladando`— por el mismo
 * motivo que en la diagonal: si uno se gasta en doblar una arista, la L se
 * queda corta y aterriza donde no debe.
 *
 * Sale del **cubito**, no de la casilla: se prueban las cuatro direcciones
 * desde cada una de sus caras, y al llegar se ofrecen todas las caras del
 * cubito de destino, igual que hace el rey.
 *
 * **Y se quita lo que un rey alcanzaría de un paso.** Sobre un plano no hace
 * falta decirlo, porque una L nunca cae al lado; al doblarse por una arista sí
 * puede pasar, y esos no son saltos de caballo. Son 96, y quitarlos arregla dos
 * cosas a la vez: la pieza deja de aterrizar en la casilla de al lado, y la
 * relación pasa a ser simétrica sola —de 96 idas sin vuelta a **cero**, sin
 * cerrar nada a mano—. Eran el mismo defecto visto por dos lados.
 */
const SIN_APAGADAS = new Set();

/**
 * Los saltos crudos de una casilla, descartando cualquier camino que pise
 * `apagadas`: ni el arranque —cuando el propio cubito toca más de una cara—,
 * ni los dos pasos rectos que trasladan antes del perpendicular.
 *
 * Con `apagadas` vacío es exactamente el cálculo de siempre, para las seis
 * caras del cubo. Con caras apagadas —ver `tablero-tres-jugadores`— una cara
 * que no está en juego no puede prestar apoyo a un salto, aunque éste acabe
 * aterrizando en una casilla de una cara sí activa: por eso el corte va en el
 * camino, no sólo en el destino final.
 */
function saltosCrudosDesde(indice, apagadas) {
  const propias = casillasDelMismoCubito(indice).filter((cara) => !apagadas.has(cara));
  const alcanzadas = new Set();
  for (const cara of propias) {
    for (const sentido of SENTIDOS) {
      const largo = pasoRectoTrasladando(cara, sentido);
      if (apagadas.has(largo.casilla)) continue;
      const dosLargos = pasoRectoTrasladando(largo.casilla, largo.sentido);
      if (apagadas.has(dosLargos.casilla)) continue;
      for (const giro of GIROS) {
        const corto = pasoRectoTrasladando(dosLargos.casilla, girar(dosLargos.sentido, giro));
        for (const destino of casillasDelMismoCubito(corto.casilla)) alcanzadas.add(destino);
      }
    }
  }
  const deUnPaso = new Set([...casillasDeCubitosContiguos(indice), ...casillasDelMismoCubito(indice)]);
  return [...alcanzadas].filter((casilla) => !deUnPaso.has(casilla));
}

function construirSaltos() {
  const tabla = new Array(TOTAL_CASILLAS);
  for (let indice = 0; indice < TOTAL_CASILLAS; indice += 1) {
    tabla[indice] = Object.freeze(saltosCrudosDesde(indice, SIN_APAGADAS));
  }
  return tabla;
}

const SALTOS = construirSaltos();

/**
 * Lo mismo que {@link SALTOS}, pero recalculado por partida cuando hay caras
 * apagadas —los modos que no usan el cubo entero—, para que ningún salto se
 * apoye en una de ellas. Memorizado por la propia referencia de `fueraDeJuego`
 * —congelada y estable durante toda la partida, igual que `fueraDeJuegoDe` en
 * `partida.js`—, así que el recálculo se paga una sola vez por casilla y por
 * partida, no en cada pregunta.
 */
const saltosRestringidosMemorizados = new WeakMap();

function saltosRestringidosDesde(indice, fueraDeJuego) {
  let entrada = saltosRestringidosMemorizados.get(fueraDeJuego);
  if (entrada === undefined) {
    entrada = { apagadas: new Set(fueraDeJuego), porIndice: new Map() };
    saltosRestringidosMemorizados.set(fueraDeJuego, entrada);
  }
  let saltos = entrada.porIndice.get(indice);
  if (saltos === undefined) {
    saltos = saltosCrudosDesde(indice, entrada.apagadas);
    entrada.porIndice.set(indice, saltos);
  }
  return saltos;
}

/**
 * El caballo: salta la L, siguiendo la superficie del cubo.
 *
 * Es la primera pieza que no cabe en ninguno de los dos moldes: ni da el paso
 * corto del rey ni se desliza. Por eso no toca `rays.js` — y no por elegancia,
 * sino porque no tiene camino que recorrer.
 *
 * **Aquí la L se midió primero en la retícula, y estaba mal.** Se midieron tres
 * formas sobre las 384 casillas, todas al nivel del cubito:
 *
 * - *Doblada a lo bruto* —dos rectas y una perpendicular por la superficie—:
 *   9,9 de media, pero **96 idas sin vuelta**. Se llega de `Ab1` a `Sb7` y
 *   desde `Sb7` no se vuelve.
 * - *Retícula* —dos cubitos en un eje y uno en otro—: 9,5 de media y cero
 *   asimetrías, simétrica por construcción. Se eligió ésta, y duró hasta la
 *   primera captura: atajar por dentro del cubo no es doblar por la arista, y
 *   en cuanto la L se sale de su cara se nota. Frente a la doblada le faltaban
 *   **432** destinos y le sobraban **288**; en `Sg3`, dos y dos, y el usuario
 *   los señaló en pantalla uno por uno.
 * - *Doblada menos lo que alcanza un rey* —la de aquí—: 9,6 de media, cero
 *   asimetrías y cero saltos que caigan al lado.
 *
 * La clave del arreglo es que **los 96 movimientos asimétricos de la doblada
 * eran exactamente los 96 en los que el caballo aterrizaba en una casilla que
 * un rey alcanza de un paso** —`Ab1 → Ab2`—: un mismo defecto visto por dos
 * lados. Quitándolos, la simetría sale sola, sin cerrar nada a mano.
 *
 * Y esa condición no es un parche. En un tablero plano también es cierta, sólo
 * que no hace falta escribirla porque una L nunca cae al lado; doblada por una
 * arista sí puede, y entonces hay que decirlo.
 *
 * Da 6 saltos en un vértice, 8 en el interior de una cara y 10 ó 12 pegado a un
 * borde —los de más son los mismos cubitos contados por las caras que ofrecen—.
 * Siempre cae en el color contrario, sin una sola excepción en 3696 destinos, y
 * encadenando saltos llega a las 384 casillas.
 *
 * **Es la única pieza que no se bloquea:** sin camino no hay nada que
 * interrumpir, así que `vetadas` sólo sirve aquí para descartar destinos, nunca
 * para cortar un recorrido. Igual que en {@link alcanceDeRey}.
 *
 * Con `fueraDeJuego` —los modos que no usan el cubo entero— usa
 * {@link saltosRestringidosDesde} en vez de la tabla de siempre, para que
 * ningún salto se apoye en una cara apagada. Vacío, es exactamente
 * {@link SALTOS}, sin ningún cálculo de más.
 */
function alcanceDeCaballo(indice, { vetadas, comibles }, { fueraDeJuego = [] } = {}) {
  const saltos = fueraDeJuego.length === 0 ? SALTOS[indice] : saltosRestringidosDesde(indice, fueraDeJuego);
  return saltos.filter((casilla) => !vetadas.has(casilla) || comibles.has(casilla));
}

/** Identificador de un cubito: la menor de las casillas que lo forman. */
const cubitoDe = (indice) => Math.min(...casillasDelMismoCubito(indice));

/**
 * Los avances de un peón: uno, o los dos de la bifurcación del vértice.
 *
 * El paso es {@link pasoRectoTrasladando} y no `pasoRecto`, como el del rey y
 * el del caballo. Con el segundo, 192 de los 1536 avances posibles caerían en
 * el doblez de una arista y dejarían al peón en el mismo cubito, cambiado de
 * cara y sin haberse movido; para una torre eso es un tramo de su anillo, para
 * un peón es perder el turno. El precio es que su anillo mide 28 cubitos y no
 * 32 casillas, que es lo correcto: la posición es el cubito.
 *
 * **En un cubito de esquina la recta se bifurca.** Es el requisito «La línea se
 * corta en el cubo de tres planos», leído para una pieza que anda de uno en
 * uno: allí la línea pierde su continuación única y lo de más allá se decide en
 * el turno siguiente — y para el peón el turno siguiente *es* el paso
 * siguiente. Un cubito de esquina tiene tres contiguos por sus aristas y uno es
 * aquel del que el peón viene, así que quedan exactamente **dos**, medidos en
 * los 96 estados que se posan en un vértice: siempre dos, nunca una ni tres.
 *
 * *El cubito de origen se deduce, no se guarda:* es el que se alcanza dando el
 * paso en el sentido contrario. Así el estado del peón no crece. Y excluirlo no
 * es una precaución: sin ello salen tres salidas y el peón puede quedarse
 * oscilando entre dos casillas para siempre.
 *
 * @returns {Array<{ casilla: number, sentido: string }>} uno o dos
 */
export function avancesDePeon(indice, sentido) {
  if (casillasDelMismoCubito(indice).length !== 3) return [pasoRectoTrasladando(indice, sentido)];
  const aqui = cubitoDe(indice);
  const atras = cubitoDe(pasoRectoTrasladando(indice, sentidoContrario(sentido)).casilla);
  const ramas = new Map();
  for (const cara of casillasDelMismoCubito(indice)) {
    for (const otro of SENTIDOS) {
      const paso = pasoRectoTrasladando(cara, otro);
      const cubito = cubitoDe(paso.casilla);
      if (cubito !== aqui && cubito !== atras) ramas.set(cubito, paso);
    }
  }
  return [...ramas.values()];
}

/**
 * Las dos casillas que un peón amenaza: las diagonales de delante.
 *
 * **Van aparte de los destinos, y no por comodidad.** Mientras no haya capturas
 * el peón no puede ir ahí, y quien pregunta por destinos pregunta por dónde
 * puede pulsar; meterlas en {@link destinosDe} sería mentir. La escena las
 * dibuja con otra marca.
 *
 * Sale redondo: **exactamente dos casillas, en dos cubitos**, desde cualquiera
 * de los 1536 peones posibles —las 384 casillas por sus cuatro direcciones—, en
 * una cara, en una arista y en un vértice. En los 48 estados en que una de las
 * dos diagonales se bifurca —todos en un vértice— su rama de más es justo la
 * casilla que la otra diagonal ya daba, así que la cuenta no cambia.
 *
 * Y cierra las reglas de color del juego: la amenaza **conserva** el color de
 * la casilla del peón —3072 de 3072— y el avance lo **cambia** —1632 de 1632,
 * contando las dos ramas de los vértices—, porque una es diagonal y el otro es
 * recta. El peón es la única pieza que hace las dos cosas a la vez.
 */
export function amenazasDePeon(indice, sentido) {
  const casillas = new Set();
  for (const giro of GIROS) {
    for (const paso of pasosDiagonales(indice, sentido, giro)) casillas.add(paso.casilla);
  }
  return [...casillas];
}

/**
 * El peón: avanza en su dirección, y el primer paso puede ser doble.
 *
 * Es la primera pieza cuya casilla **no basta** para saber qué puede hacer. Un
 * cubo no tiene arriba —cada cara tiene su norte y en dos caras opuestas se
 * contradicen—, así que el «adelante» no puede salir del tablero: lo lleva
 * encima cada peón, fijado al colocarlo. Dos peones en la misma casilla con
 * distinta dirección son piezas distintas.
 *
 * El doble paso son dos avances encadenados, con el cubito de en medio libre:
 * el peón no salta. Si el primero cae en un vértice, el segundo hereda la
 * bifurcación, que es lo mismo que hace el avance sencillo.
 *
 * Es también la primera pieza a la que **no se le aplica** el test de ida y
 * vuelta que ha gobernado el resto —«un movimiento que se hace y no se deshace
 * no es un movimiento de ajedrez»—, porque es justo la pieza que no vuelve. En
 * su lugar cumple tres condiciones, las tres medidas sobre los 1536 peones
 * posibles y sin una sola excepción: nunca se queda sin avance, ningún avance
 * lo devuelve al cubito del que viene, y desde cualquier casilla y dirección
 * hay camino hasta la coronación.
 */
function alcanceDePeon(indice, { vetadas, comibles }, { sentido, haMovido = false } = {}) {
  const destinos = new Set();
  // El avance exige el cubito **vacío**, y por eso mira `vetadas` y no
  // `comibles`: el peón es la única pieza que no come hacia donde anda, así que
  // una pieza delante —del bando que sea— le quita el paso en vez de ofrecérselo.
  for (const paso of avancesDePeon(indice, sentido)) {
    if (vetadas.has(paso.casilla)) continue;
    destinos.add(paso.casilla);
    if (haMovido) continue;
    for (const doble of avancesDePeon(paso.casilla, paso.sentido)) {
      if (!vetadas.has(doble.casilla)) destinos.add(doble.casilla);
    }
  }
  // Y come donde no anda: una de sus dos diagonales es destino sólo si hay una
  // rival apoyada en ella. Vacía, o con una propia, se queda en amenaza y sale
  // por `amenazasDePeon`, que es otra puerta.
  for (const casilla of amenazasDePeon(indice, sentido)) {
    if (comibles.has(casilla)) destinos.add(casilla);
  }
  return [...destinos];
}

/**
 * Con qué dirección queda un peón tras avanzar hasta `destino`.
 *
 * Hace falta porque su dirección **no se conserva**: al cruzar una arista se
 * reexpresa en la cara de llegada, y en un cubito de esquina el jugador elige
 * rama y con ella una dirección nueva. Quien mueve la pieza no puede deducirla
 * de la casilla; tiene que preguntar por qué camino ha llegado.
 *
 * @returns {string | null} el sentido nuevo, o `null` si ahí no se llega avanzando
 */
export function sentidoTrasAvanzar(indice, sentido, destino) {
  for (const paso of avancesDePeon(indice, sentido)) {
    if (paso.casilla === destino) return paso.sentido;
    for (const doble of avancesDePeon(paso.casilla, paso.sentido)) {
      if (doble.casilla === destino) return doble.sentido;
    }
  }
  return null;
}

/** Qué sabe moverse. Cada pieza, su regla de alcance. */
const ALCANCES = Object.freeze({
  REY: alcanceDeRey,
  REINA: alcanceDeReina,
  TORRE: alcanceDeTorre,
  ALFIL: alcanceDeAlfil,
  CABALLO: alcanceDeCaballo,
  PEON: alcanceDePeon,
});

/**
 * Por dónde no se pasa, y qué se puede comer.
 *
 * **Se bloquea por cubito y se come por casilla**, y con dos bandos en el
 * tablero eso deja de ser lo mismo. Una pieza ocupa el cubo entero, así que
 * cierra el paso por sus dos o tres caras: si el bloqueo fuese por casilla, un
 * rayo podría atravesar el cubo de una pieza entrando por una cara y saliendo
 * por otra, que es exactamente lo que no puede pasar. Pero apoyada sólo está en
 * **una**, y ésa es la única a la que se puede llegar a comérsela.
 *
 * De ahí sale una regla que en un tablero plano no existe y que conviene tener
 * delante: **a una pieza sólo se la come por la cara en la que está**. Quien
 * llega por otra cara del mismo cubito de arista o de esquina la tiene delante y
 * no puede tocarla; se para antes, como si fuese de su bando. Son 168 de las 384
 * casillas las que están en cubitos de más de una cara, así que no es raro.
 *
 * `ocupadas` son todas las piezas del tablero y `rivales` las casillas apoyadas
 * de las que se pueden comer. Sin `rivales` el resultado es el de siempre: todo
 * cubito ocupado es muro y no hay nada comestible, que es como jugaba esto
 * cuando todas las piezas eran del mismo lado.
 *
 * La pieza que se mueve no se estorba a sí misma: su propio cubito se excluye.
 *
 * *Para el caballo esta lista significa menos:* como no tiene camino, la usa
 * sólo para descartar destinos. Lo que hay en medio no le estorba, porque salta
 * por encima — es la única pieza a la que eso le pasa.
 *
 * **`fueraDeJuego` es un muro aparte, y no se expande a su cubito.** Es de los
 * modos que no se juegan en el cubo entero —ver `tablero-tres-jugadores`—: una
 * casilla de una cara apagada tiene que parar un rayo ella misma, sin arrastrar
 * a su cubito la casilla hermana que sí está en una cara encendida. Por eso va
 * aparte de `ocupadas`, que sí expande, y nunca es comible: no hay pieza ahí,
 * sólo el borde de lo que se juega.
 *
 * @returns {{ vetadas: Set<number>, comibles: Set<number> }}
 */
function casillasVetadas(indice, ocupadas, rivales, fueraDeJuego = []) {
  const propias = new Set(casillasDelMismoCubito(indice));
  const vetadas = new Set();
  for (const ocupada of ocupadas) {
    if (propias.has(ocupada)) continue;
    for (const cara of casillasDelMismoCubito(ocupada)) vetadas.add(cara);
  }
  for (const casilla of fueraDeJuego) vetadas.add(casilla);
  const comibles = new Set();
  for (const rival of rivales) {
    if (propias.has(rival)) continue;
    comibles.add(rival);
  }
  return { vetadas, comibles };
}

/** Los tipos de pieza que tienen movimiento definido. */
export const TIPOS_CON_MOVIMIENTO = Object.freeze(Object.keys(ALCANCES));

/**
 * Los destinos de una pieza desde una casilla, como índices.
 *
 * @param {string} tipo clave de pieza, p. ej. `REY`
 * @param {number} indice casilla de partida
 * @param {{ ocupadas?: number[], rivales?: number[], fueraDeJuego?: number[], sentido?: string, haMovido?: boolean }} [opciones]
 *   `ocupadas` son las casillas donde hay piezas; puede incluir la de la propia
 *   pieza que se mueve, que se ignora. `rivales` son las casillas apoyadas de
 *   las piezas que se pueden comer, y sin ellas esto se comporta exactamente
 *   como cuando todas las piezas eran del mismo lado. `fueraDeJuego` son
 *   casillas que paran un rayo o descartan un salto sin ser una pieza —de los
 *   modos que no usan el cubo entero—, y sin ellas esto se comporta exactamente
 *   como si se jugara en las seis caras. `sentido` y `haMovido`
 *   son **sólo del peón**: la única pieza para la que la casilla no basta. Las
 *   otras cinco no los miran, así que su forma de llamar a esta función no cambia.
 * @returns {number[]} casillas alcanzables, sin repetir y sin incluir la de partida
 * @throws {RangeError} si el tipo no tiene movimiento definido, si la casilla no
 *   existe, o si se pide un peón sin dirección
 */
export function destinosDe(tipo, indice, { ocupadas = [], rivales = [], fueraDeJuego = [], sentido, haMovido } = {}) {
  const alcance = ALCANCES[tipo];
  if (alcance === undefined) {
    throw new RangeError(
      `La pieza ${tipo} no tiene movimiento definido; los que lo tienen son ${TIPOS_CON_MOVIMIENTO.join(', ')}.`,
    );
  }
  if (tipo === 'PEON' && !SENTIDOS.includes(sentido)) {
    throw new RangeError(
      `Un peón necesita su dirección: la casilla no basta. Se recibió ${sentido}; se esperaba uno de ${SENTIDOS.join(', ')}.`,
    );
  }
  // La validación del índice la hace la topología: si no es una casilla, lanza.
  return alcance(indice, casillasVetadas(indice, ocupadas, rivales, fueraDeJuego), { sentido, haMovido, fueraDeJuego });
}

/**
 * Igual que {@link destinosDe}, para una pieza ya creada.
 *
 * Si la pieza lleva `sentido` y `haMovido` —sólo el peón los lleva—, viajan con
 * ella: lo que se pase en `opciones` manda sobre lo que diga la pieza.
 */
export function destinosDePieza(pieza, opciones) {
  const { sentido, haMovido } = pieza;
  return destinosDe(pieza.tipo, aIndiceCasilla(pieza.cara, pieza.archivo, pieza.fila), {
    sentido, haMovido, ...opciones,
  });
}

/** Igual que {@link destinosDe}, pero de coordenadas a coordenadas. */
export function destinosDeCasilla(tipo, cara, archivo, fila, opciones) {
  return destinosDe(tipo, aIndiceCasilla(cara, archivo, fila), opciones).map(desdeIndiceCasilla);
}
