/**
 * Topología de la superficie del cubo: qué casilla hay al lado de cuál.
 *
 * Como `model.js`, no importa Three.js: es lógica pura, y es el cimiento sobre
 * el que el motor de reglas hará avanzar una pieza recto de una cara a la
 * siguiente.
 *
 * La vecindad no se enumera por casos. Las doce aristas del cubo, cada una con
 * su cambio de cara y su posible inversión de ejes, son veinticuatro reglas con
 * signos que es facilísimo equivocar, y el error aparece sólo en la arista que
 * uno no probó. Aquí decide la geometría: cada casilla se conoce por sus cuatro
 * esquinas, que caen en puntos enteros, y dos casillas son vecinas cuando
 * comparten exactamente dos de ellas. La continuidad entre caras sale sola.
 */

import {
  TOTAL_CASILLAS,
  aIndiceCasilla,
  casillas,
  cubitoDeCasilla,
  desdeIndiceCasilla,
  esquinasCasilla,
} from './model.js';

/**
 * Los cuatro sentidos de avance dentro de una casilla, en los ejes locales de
 * su cara: `ESTE` y `OESTE` recorren los archivos, `NORTE` y `SUR` las filas.
 *
 * Los nombres son locales a la cara, no puntos cardinales del mundo: avanzar al
 * `ESTE` es avanzar en el sentido en que crecen los archivos de la cara en la
 * que uno está, sea cual sea esa cara.
 */
export const SENTIDOS = Object.freeze(['ESTE', 'NORTE', 'OESTE', 'SUR']);

const CONTRARIO = Object.freeze({
  ESTE: 'OESTE',
  OESTE: 'ESTE',
  NORTE: 'SUR',
  SUR: 'NORTE',
});

/** Desplazamiento de cada sentido en los ejes locales de la cara. */
const AVANCE = Object.freeze({
  ESTE: [1, 0],
  OESTE: [-1, 0],
  NORTE: [0, 1],
  SUR: [0, -1],
});

/** El sentido contrario a uno dado. */
export function sentidoContrario(sentido) {
  const contrario = CONTRARIO[sentido];
  if (contrario === undefined) {
    throw new RangeError(`Sentido desconocido: ${sentido}; se esperaba uno de ${SENTIDOS.join(', ')}.`);
  }
  return contrario;
}

const clave = ([x, y, z]) => `${x},${y},${z}`;

/** Qué casillas tocan cada esquina del retículo. Es la base de toda la vecindad. */
function construirMapaDeEsquinas() {
  const porEsquina = new Map();
  for (const { indice, cara, archivo, fila } of casillas()) {
    for (const esquina of esquinasCasilla(cara, archivo, fila)) {
      const k = clave(esquina);
      if (!porEsquina.has(k)) porEsquina.set(k, []);
      porEsquina.get(k).push(indice);
    }
  }
  return porEsquina;
}

/**
 * Construye la tabla de vecindad por arista de las 384 casillas.
 *
 * Se hace una vez y se consulta después, así que el coste no importa. Para cada
 * casilla y cada sentido busca la casilla que comparte con ella la arista de ese
 * lado: las dos esquinas de ese borde. La que aparece a los dos lados de esa
 * arista es la vecina, esté en la misma cara o en la de al lado.
 */
function construirVecindad(porEsquina) {
  const tabla = new Array(TOTAL_CASILLAS);
  for (const { indice, cara, archivo, fila } of casillas()) {
    const esquinas = esquinasCasilla(cara, archivo, fila);
    // Las esquinas vienen en orden alrededor de la casilla, así que cada lado es
    // una pareja consecutiva. El orden de los lados se corresponde con el de
    // BORDES: sur, este, norte, oeste, según los ejes locales de la cara.
    const BORDES = ['SUR', 'ESTE', 'NORTE', 'OESTE'];
    const vecinas = {};
    for (let lado = 0; lado < 4; lado += 1) {
      const a = porEsquina.get(clave(esquinas[lado]));
      const b = porEsquina.get(clave(esquinas[(lado + 1) % 4]));
      const compartidas = a.filter((otra) => otra !== indice && b.includes(otra));
      if (compartidas.length !== 1) {
        throw new Error(
          `La casilla ${indice} tiene ${compartidas.length} candidatas por el lado ${BORDES[lado]}; se esperaba exactamente una.`,
        );
      }
      vecinas[BORDES[lado]] = compartidas[0];
    }
    tabla[indice] = vecinas;
  }
  return tabla;
}

/**
 * Construye la tabla de vecindad diagonal: las casillas que sólo comparten una
 * esquina.
 *
 * Sale del mismo mapa de esquinas que la vecindad por arista, y por la misma
 * razón: componer dos pasos ortogonales —«norte y luego este»— parece más
 * directo, pero medido sobre las 384 casillas las dos rutas dan lo mismo en
 * 1512 de 1536 casos y discrepan en 24, justo en las que tocan un vértice del
 * cubo. Habría que decidir a mano cuál de las dos rutas vale. Por esquina no
 * hay nada que decidir.
 *
 * En un vértice del cubo concurren tres casillas en vez de cuatro, y las tres
 * son vecinas por arista entre sí. Por eso las 24 casillas que tocan un vértice
 * tienen tres diagonales y no cuatro: la que falta no es un caso sin resolver,
 * es que no existe — el destino que uno esperaría ahí ya se alcanza en
 * ortogonal.
 */
function construirDiagonales(porEsquina, vecindad) {
  const tabla = new Array(TOTAL_CASILLAS);
  for (const { indice, cara, archivo, fila } of casillas()) {
    const porArista = new Set(SENTIDOS.map((sentido) => vecindad[indice][sentido]));
    const diagonales = new Set();
    for (const esquina of esquinasCasilla(cara, archivo, fila)) {
      for (const otra of porEsquina.get(clave(esquina))) {
        if (otra !== indice && !porArista.has(otra)) diagonales.add(otra);
      }
    }
    tabla[indice] = [...diagonales];
  }
  return tabla;
}

/**
 * Las casillas de cada cubito, y el cubito de cada casilla.
 *
 * Un cubito de cara tiene una casilla, uno de arista dos y uno de esquina tres:
 * es el mismo cubo perteneciendo a dos o tres planos del tablero a la vez.
 */
function construirCubitos() {
  const casillasDe = new Map();
  const cubitoDe = new Array(TOTAL_CASILLAS);
  for (const { indice, cara, archivo, fila } of casillas()) {
    const { gx, gy, gz } = cubitoDeCasilla(cara, archivo, fila);
    const k = `${gx},${gy},${gz}`;
    cubitoDe[indice] = k;
    if (!casillasDe.has(k)) casillasDe.set(k, []);
    casillasDe.get(k).push(indice);
  }
  return { casillasDe, cubitoDe };
}

/**
 * Qué cubitos son contiguos a cuál.
 *
 * No se calcula aparte: se deduce de la vecindad entre casillas, que ya está
 * resuelta por geometría. Dos cubitos son contiguos cuando alguna casilla de
 * uno es vecina —por arista o por esquina— de alguna casilla del otro. Así la
 * continuidad al doblar una arista del cubo se hereda entera, sin volver a
 * enumerar los doce casos.
 */
function construirCubitosContiguos({ casillasDe, cubitoDe }, vecindad, diagonales) {
  const tabla = new Map();
  for (const [k, lista] of casillasDe) {
    const contiguos = new Set();
    for (const c of lista) {
      for (const v of SENTIDOS.map((s) => vecindad[c][s])) contiguos.add(cubitoDe[v]);
      for (const v of diagonales[c]) contiguos.add(cubitoDe[v]);
    }
    // Un cubito no es contiguo de sí mismo, por muchas casillas que comparta.
    contiguos.delete(k);
    tabla.set(k, [...contiguos]);
  }
  return tabla;
}

const MAPA_DE_ESQUINAS = construirMapaDeEsquinas();
const VECINDAD = construirVecindad(MAPA_DE_ESQUINAS);
const DIAGONALES = construirDiagonales(MAPA_DE_ESQUINAS, VECINDAD);
const CUBITOS = construirCubitos();
const CUBITOS_CONTIGUOS = construirCubitosContiguos(CUBITOS, VECINDAD, DIAGONALES);

function exigirIndice(indice) {
  if (!Number.isInteger(indice) || indice < 0 || indice >= TOTAL_CASILLAS) {
    throw new RangeError(`Índice de casilla fuera de rango: ${indice}.`);
  }
}

/**
 * La casilla contigua en un sentido dado, como índice lineal.
 *
 * Nunca devuelve nada vacío: la superficie de un cubo es cerrada, así que
 * siempre hay una casilla al otro lado, aunque esté en otra cara.
 */
export function vecinaEnSentido(indice, sentido) {
  exigirIndice(indice);
  const vecina = VECINDAD[indice][sentido];
  if (vecina === undefined) {
    throw new RangeError(`Sentido desconocido: ${sentido}; se esperaba uno de ${SENTIDOS.join(', ')}.`);
  }
  return vecina;
}

/** Las cuatro vecinas de una casilla, por sentido. */
export function vecinasDe(indice) {
  return Object.fromEntries(SENTIDOS.map((sentido) => [sentido, vecinaEnSentido(indice, sentido)]));
}

/**
 * Las casillas que sólo comparten una esquina con ésta: sus diagonales.
 *
 * Son cuatro en 360 casillas y tres en las 24 que tocan un vértice del cubo.
 *
 * @returns {number[]} índices de casilla, sin orden garantizado
 */
export function diagonalesDe(indice) {
  exigirIndice(indice);
  return [...DIAGONALES[indice]];
}

/**
 * Todas las casillas contiguas: las cuatro por arista y las tres o cuatro por
 * esquina. Es el alcance de un paso sobre la superficie.
 *
 * @returns {number[]} siete u ocho índices de casilla
 */
export function contiguasDe(indice) {
  exigirIndice(indice);
  return [...new Set([...SENTIDOS.map((s) => VECINDAD[indice][s]), ...DIAGONALES[indice]])];
}

/**
 * Las casillas que comparten cubito con ésta, ella incluida.
 *
 * Una en un cubito de cara, dos en uno de arista, tres en uno de esquina.
 *
 * @returns {number[]} índices de casilla
 */
export function casillasDelMismoCubito(indice) {
  exigirIndice(indice);
  return [...CUBITOS.casillasDe.get(CUBITOS.cubitoDe[indice])];
}

/**
 * Todas las casillas de los cubitos contiguos al de ésta.
 *
 * No incluye ninguna casilla del propio cubito. Cuando un cubito contiguo es de
 * arista o de esquina, aparecen sus dos o tres casillas por separado: son sitios
 * distintos donde posarse, aunque sean el mismo cubo.
 *
 * @returns {number[]} índices de casilla
 */
export function casillasDeCubitosContiguos(indice) {
  exigirIndice(indice);
  const destino = [];
  for (const k of CUBITOS_CONTIGUOS.get(CUBITOS.cubitoDe[indice])) {
    destino.push(...CUBITOS.casillasDe.get(k));
  }
  return destino;
}

/** Cuántos cubitos son contiguos al de esta casilla. Sólo para comprobaciones. */
export function cuantosCubitosContiguos(indice) {
  exigirIndice(indice);
  return CUBITOS_CONTIGUOS.get(CUBITOS.cubitoDe[indice]).length;
}

/** Igual que {@link vecinaEnSentido}, pero con coordenadas en vez de índices. */
export function vecinaDeCasilla(cara, archivo, fila, sentido) {
  return desdeIndiceCasilla(vecinaEnSentido(aIndiceCasilla(cara, archivo, fila), sentido));
}

/**
 * Avanza en línea recta por la superficie desde una casilla.
 *
 * Al llegar al borde de una cara, el recorrido continúa por la cara de al lado,
 * que es justo lo que hará falta para que una torre siga recto de una cara a la
 * siguiente. Como la superficie es cerrada, el camino acaba volviendo al punto
 * de partida: son anillos de 32 casillas que dan la vuelta al cubo.
 *
 * @param {number} indice casilla de partida
 * @param {string} sentido sentido de avance en los ejes locales de su cara
 * @param {number} pasos cuántas casillas avanzar
 * @returns {number[]} las casillas pisadas, sin incluir la de partida
 */
export function recorrerRecto(indice, sentido, pasos) {
  const camino = [];
  let actual = { casilla: indice, sentido };
  for (let i = 0; i < pasos; i += 1) {
    actual = pasoRecto(actual.casilla, actual.sentido);
    camino.push(actual.casilla);
  }
  return camino;
}

/**
 * Un paso recto, con el sentido reexpresado en la cara de llegada.
 *
 * Al cambiar de cara, el sentido se reexpresa en los ejes locales de la cara
 * nueva: es el sentido por el que NO se puede volver, es decir, el contrario de
 * aquel por el que se ha llegado.
 *
 * @returns {{ casilla: number, sentido: string }}
 */
export function pasoRecto(indice, sentido) {
  const casilla = vecinaEnSentido(indice, sentido);
  return { casilla, sentido: sentidoContrario(sentidoDeLlegada(casilla, indice)) };
}

/** ¿Son estas dos casillas dos caras del mismo cubito? */
function esElMismoCubito(a, b) {
  return CUBITOS.cubitoDe[a] === CUBITOS.cubitoDe[b];
}

/**
 * Un paso recto que traslada de verdad, sin gastarse el turno en doblar.
 *
 * Al llegar al borde de una cara, `pasoRecto` da un paso que no mueve de sitio:
 * pasa a la otra cara del MISMO cubito. Para la torre eso es un movimiento como
 * cualquier otro —es lo que hace que sus anillos midan 32 casillas y no 28—,
 * pero para componer una diagonal es veneno: si uno de los dos pasos no
 * traslada, la diagonal se queda a medias, avanza un solo cubito en vez de dos
 * y con ello cambia de color.
 *
 * Aquí el doblez no cuenta: se absorbe y se da el paso siguiente. Nunca hacen
 * falta dos absorciones seguidas, porque un cubito no enseña dos caras en el
 * mismo sentido de avance.
 *
 * Lo usa también la L del caballo, y por lo mismo: sus dos pasos largos tienen
 * que trasladar dos cubitos, no gastarse uno en doblar la arista.
 */
export function pasoRectoTrasladando(indice, sentido) {
  const paso = pasoRecto(indice, sentido);
  if (!esElMismoCubito(paso.casilla, indice)) return paso;
  return pasoRecto(paso.casilla, paso.sentido);
}

/** Los dos giros de noventa grados dentro de una cara. */
export const GIROS = Object.freeze(['IZQUIERDA', 'DERECHA']);

const A_LA_IZQUIERDA = Object.freeze({ ESTE: 'NORTE', NORTE: 'OESTE', OESTE: 'SUR', SUR: 'ESTE' });
const A_LA_DERECHA = Object.freeze({ ESTE: 'SUR', SUR: 'OESTE', OESTE: 'NORTE', NORTE: 'ESTE' });

/** Gira un sentido noventa grados dentro de su cara. */
export function girar(sentido, giro) {
  const tabla = giro === 'IZQUIERDA' ? A_LA_IZQUIERDA : giro === 'DERECHA' ? A_LA_DERECHA : null;
  if (tabla === null) {
    throw new RangeError(`Giro desconocido: ${giro}; se esperaba uno de ${GIROS.join(', ')}.`);
  }
  const girado = tabla[sentido];
  if (girado === undefined) {
    throw new RangeError(`Sentido desconocido: ${sentido}; se esperaba uno de ${SENTIDOS.join(', ')}.`);
  }
  return girado;
}

/**
 * Los pasos en diagonal desde una casilla: uno, o los dos de una bifurcación.
 *
 * La diagonal se identifica por un sentido base y un giro. Se dan los dos pasos
 * en los dos órdenes posibles —primero uno, primero el otro— y se comprueba que
 * caen en la misma casilla. Normalmente caen, y hay un solo paso.
 *
 * Cuando no caen se está en un **vértice del cubo**, donde concurren tres
 * casillas en vez de cuatro y la línea se bifurca. Las dos ramas son igual de
 * legítimas: son el mismo camino recto visto por uno y por otro lado de la punta
 * del cono, así que se devuelven las dos y el rayo las sigue. Son 48 en toda la
 * superficie, dos por cada una de las 24 casillas de vértice.
 *
 * **Los dos pasos son de {@link pasoRectoTrasladando}, no de `pasoRecto`.** Ahí
 * está la diferencia entre una diagonal y una que se cambia de color al cruzar
 * una arista. Con pasos que trasladan, el salto siempre lleva a un cubito que
 * está en diagonal de la retícula —dos índices cambian en uno—, y como el color
 * es la paridad de los tres, la diagonal conserva el color por todo el cubo, lo
 * mismo que el alfil clásico. Comprobado en los 3024 pasos que existen.
 *
 * **Cuidado con el sentido devuelto.** Tras los dos pasos, lo que la maquinaria
 * tiene a mano es el sentido del SEGUNDO paso reexpresado, no el de la dirección
 * base. Si se encadenara ése, el rayo giraría noventa grados en cada paso y
 * acabaría dando vueltas en un cuadrado de cuatro casillas en lugar de avanzar
 * en diagonal — y el resultado parece un camino razonable, así que el fallo no
 * salta a la vista. Por eso aquí se deshace el giro para recuperar la base.
 *
 * @returns {Array<{ casilla: number, sentido: string, giro: string }>} uno o dos
 */
export function pasosDiagonales(indice, sentido, giro) {
  const otro = girar(sentido, giro);
  const contrario = giro === 'IZQUIERDA' ? 'DERECHA' : 'IZQUIERDA';

  const primero = pasoRectoTrasladando(indice, sentido);
  const porUno = pasoRectoTrasladando(primero.casilla, girar(primero.sentido, giro));

  const segundo = pasoRectoTrasladando(indice, otro);
  const porOtro = pasoRectoTrasladando(segundo.casilla, girar(segundo.sentido, contrario));

  const enDiagonal = (paso) => ({ casilla: paso.casilla, sentido: girar(paso.sentido, contrario), giro });
  return porUno.casilla === porOtro.casilla
    ? [enDiagonal(porUno)]
    : [enDiagonal(porUno), enDiagonal(porOtro)];
}

/** Por qué sentido de `destino` se llega a `origen`; es decir, por dónde se ha entrado. */
function sentidoDeLlegada(destino, origen) {
  const sentido = SENTIDOS.find((s) => vecinaEnSentido(destino, s) === origen);
  if (sentido === undefined) {
    throw new Error(`Las casillas ${destino} y ${origen} no son contiguas.`);
  }
  return sentido;
}

/**
 * Todas las parejas de casillas contiguas, sin repetir.
 *
 * Son 768: 672 dentro de las caras y 96 cruzando una arista del cubo.
 *
 * @returns {Array<[number, number]>}
 */
export function contiguidades() {
  const parejas = [];
  for (let indice = 0; indice < TOTAL_CASILLAS; indice += 1) {
    for (const sentido of SENTIDOS) {
      const vecina = vecinaEnSentido(indice, sentido);
      if (vecina > indice) parejas.push([indice, vecina]);
    }
  }
  return parejas;
}

/** Los cuatro sentidos, útil para recorrer sin importar el orden. */
export { AVANCE as AVANCE_LOCAL };
