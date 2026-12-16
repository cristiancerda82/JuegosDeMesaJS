/**
 * Modelo de piezas: qué piezas hay y cómo se posan sobre una casilla.
 *
 * Como `model.js` y `surface.js`, este módulo NO importa Three.js. El motor de
 * reglas va a hablar de piezas y casillas, y tiene que poder probarse sin
 * navegador; aquí vive todo lo que se puede afirmar de una pieza sin dibujarla.
 *
 * Una pieza es un **cuerpo con volumen** que se levanta de la superficie por la
 * normal de su casilla, de pie sobre el suelo que cubre esa casilla. Y no se
 * levanta una vez: una pieza no está en un plano, está en un **cubito**, y 168
 * de las 384 casillas viven en uno que pertenece a dos o tres planos a la vez.
 * Ahí hay un cuerpo por cada plano, iguales entre sí, porque una pieza que está
 * en la arista está de verdad en los dos planos.
 *
 * Los cuerpos son iguales, así que no dicen en cuál de las dos o tres casillas
 * está apoyada la pieza — y de eso dependen sus jugadas. Lo dice el suelo: el de
 * la casilla apoyada va marcado y los otros no.
 */

import {
  EJES_DE_CARA, PASO, aIndiceCasilla, centroCasilla, centroCubito, cubitoDeCasilla,
  desdeIndiceCasilla, esClara,
} from './model.js';
import { AVANCE_LOCAL, SENTIDOS, casillasDelMismoCubito } from './surface.js';

/**
 * Lado del suelo de la pieza: la casilla entera.
 *
 * Exacto, no aproximado: el suelo cubre el plano por el que el cubito escondido
 * daba a la superficie, así que al esconderlo no queda agujero. En un cubito de
 * esquina son tres suelos perpendiculares tapando las tres caras que aportaba.
 */
export const ARISTA_PIEZA = PASO;

/**
 * Radio máximo de la peana de un cuerpo.
 *
 * `0.38` de paso da un diámetro de `0.76` de casilla, así que entre dos piezas
 * contiguas quedan `0.24` de hueco. Es lo que hace que dos piezas vecinas no se
 * toquen **por construcción** y no por ajuste pieza a pieza: ningún perfil puede
 * pasar de aquí, sea cual sea la silueta.
 */
export const RADIO_PEANA = 0.38 * PASO;

/**
 * Cuánto se levanta cada pieza sobre la superficie, en pasos.
 *
 * Alrededor de un cubito, con la escala clásica dentro: el peón el más bajo y el
 * rey el más alto. Que no pasen mucho de un paso es lo que limita cuánto tapan
 * de las casillas vecinas y de sus círculos de destino, que es el precio que el
 * relieve cobra.
 */
export const ALTURA_CUERPO = Object.freeze({
  PEON: 0.70 * PASO,
  TORRE: 0.85 * PASO,
  CABALLO: 1.00 * PASO,
  ALFIL: 1.00 * PASO,
  REINA: 1.10 * PASO,
  REY: 1.20 * PASO,
});

/** La más alta de las seis. Es lo que el encuadre tiene que dejar entrar. */
export const ALTURA_MAXIMA = Math.max(...Object.values(ALTURA_CUERPO));

/**
 * Los cuatro bandos, **en el orden en que les toca mover**.
 *
 * Van aquí y no en `surface.js` porque no tienen nada que ver con la
 * superficie: `sentidoContrario` habla de la geometría del cubo y esto habla de
 * quién juega.
 *
 * **Esta lista es la rueda del turno, y por eso su orden importa.** Antes eran
 * dos y había un `bandoContrario`; con cuatro no existe «el contrario», existe
 * **el siguiente**, así que el orden de la partida no puede vivir en otro sitio
 * que aquí. Tener una sola lista es lo que impide que el orden del turno y el
 * enfrentamiento entre bandos puedan discrepar — el mismo motivo por el que
 * `ATAQUE` sale de la colocación en vez de tabularse aparte.
 *
 * Va **cara por cara**: primero los dos que se enfrentan arriba y después los
 * dos de abajo, de modo que cada duelo se juegue seguido.
 *
 * Los nombres dicen el color que la pieza tiene de verdad. `HUESO` y `CAFE` son
 * los dos bandos de siempre, que se llamaban `BLANCO` y `NEGRO` mientras se
 * dibujaban en boxwood dorado y pardo oscuro; esos dos nombres son ahora de los
 * dos bandos nuevos, que sí son blanco y negro.
 */
export const BANDOS = Object.freeze(['HUESO', 'CAFE', 'BLANCO', 'NEGRO']);

/**
 * Cómo se llama cada bando cuando hay que decírselo al jugador, con su artículo.
 *
 * Lleva el artículo dentro porque los cuatro no concuerdan igual: «las blancas»
 * pero «las de hueso». Con el artículo fuera, cualquier plantilla que los
 * juntara saldría mal en dos de los cuatro.
 */
export const NOMBRE_DE_BANDO = Object.freeze({
  HUESO: 'las de hueso',
  CAFE: 'las de café',
  BLANCO: 'las blancas',
  NEGRO: 'las negras',
});

/**
 * El nombre de cada bando sin artículo, para donde no cabe una frase.
 *
 * Es lo que se lee en el enfrentamiento del marcador —«Hueso y Blancas vs Café y
 * Negras»—, que tiene que caber en un móvil. Va aquí, junto al largo, para que
 * los nombres de los bandos sigan en un solo sitio.
 */
export const NOMBRE_CORTO_DE_BANDO = Object.freeze({
  HUESO: 'Hueso',
  CAFE: 'Café',
  BLANCO: 'Blancas',
  NEGRO: 'Negras',
});

/**
 * El bando al que le toca mover después de uno dado.
 *
 * Sustituye al `bandoContrario` de cuando eran dos. Con cuatro en el tablero
 * «el contrario» son tres, así que lo que la partida necesita saber ya no es
 * quién es el rival —eso lo decide `reparto`, que cuenta como rival a todo el
 * que no es del bando que mueve— sino a quién le toca.
 */
export function siguienteBando(bando) {
  const donde = BANDOS.indexOf(bando);
  if (donde === -1) {
    throw new RangeError(`Bando desconocido: ${bando}; se esperaba uno de ${BANDOS.join(', ')}.`);
  }
  return BANDOS[(donde + 1) % BANDOS.length];
}

/**
 * Qué juego de glifos usa cada bando.
 *
 * **Unicode tiene dos juegos de piezas de ajedrez y aquí hay cuatro bandos**,
 * así que dos de ellos comparten juego por fuerza; no hay un tercero que
 * inventar sin dibujarlo a mano.
 *
 * El reparto no es arbitrario: **los dos bandos claros llevan el juego de
 * contorno y los dos oscuros el relleno**, que es lo que hace que el glifo
 * contraste con el suelo de su propia pieza. Repartirlo de otra forma —por
 * duelo, por cara— pondría un glifo claro sobre un suelo claro.
 *
 * Que dos bandos compartan glifo es aceptable porque **el glifo ya no es lo
 * que dice qué pieza es**: eso lo dice la silueta del cuerpo, que se ve de
 * lejos. De quién es lo dicen el color del cuerpo y el del suelo, y ésos sí son
 * cuatro distintos. Ver la paleta de `scene/pieces.js`.
 */
const JUEGO_DE_GLIFOS = Object.freeze({ HUESO: 'CLARO', BLANCO: 'CLARO', CAFE: 'OSCURO', NEGRO: 'OSCURO' });

/** Los dos juegos que Unicode trae, por tipo de pieza. */
const GLIFOS = Object.freeze({
  REY: Object.freeze({ CLARO: '♔', OSCURO: '♚' }),
  REINA: Object.freeze({ CLARO: '♕', OSCURO: '♛' }),
  TORRE: Object.freeze({ CLARO: '♖', OSCURO: '♜' }),
  ALFIL: Object.freeze({ CLARO: '♗', OSCURO: '♝' }),
  CABALLO: Object.freeze({ CLARO: '♘', OSCURO: '♞' }),
  PEON: Object.freeze({ CLARO: '♙', OSCURO: '♟' }),
});

/** Los cuatro símbolos de un tipo, uno por bando, desde los dos juegos. */
const simbolosDe = (tipo) => Object.freeze(Object.fromEntries(
  BANDOS.map((bando) => [bando, GLIFOS[tipo][JUEGO_DE_GLIFOS[bando]]]),
));

/**
 * Catálogo de piezas. Añadir una es añadir una entrada aquí y su regla de
 * alcance en `moves.js`; el dibujo sale solo del símbolo.
 *
 * Cada pieza trae **un símbolo por bando**, sacado del juego que le toca. No es
 * adorno: el bando se dice por el cuerpo, que es lo que se ve desde el encuadre
 * entero, y por el suelo, que es lo que se ve de cerca. Con los dos, una pieza
 * oscura sobre una casilla oscura se sigue leyendo.
 */
export const PIEZAS = Object.freeze({
  REY: Object.freeze({ id: 'REY', nombre: 'rey', simbolos: simbolosDe('REY') }),
  REINA: Object.freeze({ id: 'REINA', nombre: 'reina', simbolos: simbolosDe('REINA') }),
  TORRE: Object.freeze({ id: 'TORRE', nombre: 'torre', simbolos: simbolosDe('TORRE') }),
  ALFIL: Object.freeze({ id: 'ALFIL', nombre: 'alfil', simbolos: simbolosDe('ALFIL') }),
  CABALLO: Object.freeze({ id: 'CABALLO', nombre: 'caballo', simbolos: simbolosDe('CABALLO') }),
  PEON: Object.freeze({ id: 'PEON', nombre: 'peón', simbolos: simbolosDe('PEON') }),
});

export const TIPOS = Object.freeze(Object.keys(PIEZAS));

const escalar = (v, k) => v.map((c) => c * k);
const suma = (...vs) => vs.reduce((a, v) => a.map((c, i) => c + v[i]));
const punto = (a, b) => a.reduce((total, c, i) => total + c * b[i], 0);
const proyectarEnElPlano = (v, normal) => suma(v, escalar(normal, -punto(v, normal)));

/** Bajo esto un vector es cero: todas las coordenadas de este tablero son enteras. */
const CASI_CERO = 1e-9;

/**
 * Crea una pieza en una casilla.
 *
 * **Toda pieza lleva bando**, y sin él no se puede ni bloquear ni comer: la
 * misma pieza en la misma casilla cierra el paso a los suyos y se deja comer
 * por los otros. Por eso falta el bando es un error y no un valor por defecto.
 *
 * **El peón lleva además estado, y el rey y la torre llevan un poco.** Un cubo
 * no tiene arriba —cada cara tiene su norte y en dos caras opuestas se
 * contradicen—, así que el «adelante» no puede salir del tablero: lo lleva
 * encima cada peón. De ahí que traiga tres datos más: su `sentido`, la
 * `caraDeSalida` desde la que corre —su meta es la opuesta— y si `haMovido`,
 * que es lo que le quita el doble paso. El rey y la torre llevan sólo
 * `haMovido`, que es lo que decide si pueden enrocar (ver `movimiento-de-piezas`):
 * ni el alfil, ni el caballo ni la reina lo necesitan, así que no lo llevan.
 *
 * @param {string} tipo clave de {@link PIEZAS}
 * @param {string} cara cara del cubo
 * @param {number} archivo índice de archivo, 0..7
 * @param {number} fila índice de fila, 0..7
 * @param {{ bando: string, sentido?: string, caraDeSalida?: string, haMovido?: boolean }} estado
 *   `bando` siempre; `haMovido` del rey y la torre, con `false` por defecto; el
 *   resto sólo del peón
 * @throws {RangeError} si el tipo no existe, la casilla no es válida, falta el
 *   bando o un peón viene sin dirección
 */
export function crearPieza(tipo, cara, archivo, fila, estado = {}) {
  if (!Object.hasOwn(PIEZAS, tipo)) {
    throw new RangeError(`Tipo de pieza desconocido: ${tipo}; se esperaba uno de ${TIPOS.join(', ')}.`);
  }
  const { bando } = estado;
  if (!BANDOS.includes(bando)) {
    throw new RangeError(
      `Una pieza necesita su bando: sin él no se sabe a quién estorba ni quién se la come. `
      + `Se recibió ${bando}; se esperaba uno de ${BANDOS.join(', ')}.`,
    );
  }
  // Delegar la validación de la casilla en el tablero: si no existe, lanza.
  esClara(cara, archivo, fila);
  const comun = { tipo, ...PIEZAS[tipo], bando, simbolo: PIEZAS[tipo].simbolos[bando], cara, archivo, fila };
  if (tipo === 'REY' || tipo === 'TORRE') {
    const { haMovido = false } = estado;
    return Object.freeze({ ...comun, haMovido });
  }
  if (tipo !== 'PEON') return Object.freeze(comun);

  const { sentido, caraDeSalida = cara, haMovido = false } = estado;
  if (sentido === undefined) {
    throw new RangeError('Un peón necesita su dirección: la casilla no basta para saber qué puede hacer.');
  }
  return Object.freeze({ ...comun, sentido, caraDeSalida, haMovido });
}

/**
 * El vector del mundo al que apunta un sentido local de una cara.
 *
 * Un sentido —`ESTE`, `NORTE`, `OESTE`, `SUR`— es local: quiere decir cosas
 * distintas en cada cara del cubo. Esto lo saca de su cara y lo deja en el
 * mundo, que es donde se pueden comparar dos direcciones de caras distintas.
 */
export function vectorDeSentido(cara, sentido) {
  const { archivo, fila } = EJES_DE_CARA[cara];
  const [dArchivo, dFila] = AVANCE_LOCAL[sentido];
  return archivo.map((c, i) => c * dArchivo + fila[i] * dFila);
}

/**
 * Hacia qué lado mira una pieza apoyada en esa cara.
 *
 * El bando lleva **un vector del mundo** —hacia dónde ataca, que es la dirección
 * en la que avanzan sus peones al empezar—, y aquí se proyecta sobre la cara en
 * la que la pieza está apoyada: gana la más cercana de las cuatro direcciones
 * locales. No hace falta guardar nada en la pieza ni transportar nada al
 * moverse, que es lo que hacía imposible la alternativa: sobre un cubo,
 * transportar una dirección **depende del camino**, y la reina se desliza y el
 * caballo salta.
 *
 * *Y hay dos caras donde esa proyección es cero*: aquellas cuya normal es
 * paralela al vector de ataque, que son justo las dos a las que un peón sale al
 * cruzar el borde del tablero. Ahí manda el `respaldo` —la normal de la casa del
 * bando—, y la pieza mira hacia la cara donde está el tablero: de donde vino y
 * adonde vuelve. Los dos vectores son perpendiculares entre sí, así que la
 * normal de una cara no puede ser paralela a los dos: siempre hay respuesta.
 *
 * @param {string} cara la cara en la que la pieza está apoyada
 * @param {number[]} ataque vector del mundo hacia el campo contrario
 * @param {number[]} respaldo vector del mundo que decide cuando el primero no proyecta
 * @returns {string} uno de {@link SENTIDOS}
 */
export function miradaEnLaCara(cara, ataque, respaldo) {
  const masCercano = (objetivo) => {
    let elegido = null;
    let mayor = 1e-9;
    for (const sentido of SENTIDOS) {
      const v = vectorDeSentido(cara, sentido);
      const proyeccion = v.reduce((a, c, i) => a + c * objetivo[i], 0);
      if (proyeccion > mayor) { mayor = proyeccion; elegido = sentido; }
    }
    return elegido;
  };
  const mirada = masCercano(ataque) ?? masCercano(respaldo);
  if (mirada === null) {
    throw new RangeError(`Ni el ataque ni el respaldo dan dirección en la cara ${cara}: son paralelos entre sí.`);
  }
  return mirada;
}

/**
 * El rumbo de una pieza, como vector del **mundo**.
 *
 * Es lo que ya decide la cara apoyada —el `sentido` del peón, la mirada al campo
 * contrario de las otras cinco— sacado de su cara. Se resuelve **una sola vez
 * por pieza**, y de ahí beben las seis caras de su cubo: si cada cara volviera a
 * decidirlo por su cuenta habría seis sitios que pueden discrepar, y discrepar
 * aquí es que la misma pieza diga dos rumbos distintos según por dónde se la
 * mire — que es justo lo que se viene a arreglar.
 *
 * Sale siempre **tangente a la cara en la que la pieza está apoyada**, y de eso
 * depende que {@link giroDelSimbolo} tenga respuesta en las seis. Sacarlo en
 * cambio del vector de ataque del bando sin pasar por la mirada deja sin
 * respuesta las dos caras de la pieza perpendiculares a ese vector: medido,
 * 2560 casos de 41 472.
 *
 * @param {{ tipo: string, cara: string, sentido?: string }} pieza
 * @param {number[]} ataque vector del mundo hacia el campo contrario
 * @param {number[]} respaldo vector del mundo que decide cuando el primero no proyecta
 * @returns {number[]} vector del mundo
 */
export function rumboDeLaPieza(pieza, ataque, respaldo) {
  const mirada = pieza.tipo === 'PEON'
    ? pieza.sentido
    : miradaEnLaCara(pieza.cara, ataque, respaldo);
  return vectorDeSentido(pieza.cara, mirada);
}

/**
 * Cuánto hay que girar el símbolo en un suelo de la pieza para que su cabeza
 * apunte al rumbo de la pieza. En cuartos de vuelta, `0..3`.
 *
 * **Vale para los dos o tres suelos y no sólo para el apoyado.** Una pieza en un
 * cubito de arista pisa dos suelos y una en uno de esquina tres —168 de las 384
 * casillas están en un cubito así—, y los dos o tres tienen que decir lo mismo:
 * la cabeza apunta al mismo sitio del mundo se mire por el plano que se mire.
 *
 * *La regla no cambió al pasar de las seis caras del cubo a los suelos*: lo que
 * se le pasa sigue siendo un plano con su normal y su par de ejes, y de los seis
 * de antes cuatro nunca se veían. En el suelo apoyado da exactamente lo que daba
 * la cara apoyada —los ejes son los mismos, archivo y fila de esa cara—, y en
 * los otros da lo que daba la cara del cubo que miraba en esa dirección.
 *
 * *Y hay planos donde el rumbo se clava* —aquellos cuya normal es paralela a
 * él—, así que no proyecta. Le pasa a toda pieza apoyada en la arista de su
 * propia casa, que en la salida son los dieciséis mayores. Ahí la cabeza apunta
 * **hacia la cara en la que la pieza está apoyada**: hacia el tablero donde está
 * jugando.
 *
 * Es una convención, no un teorema —la geometría no elige entre las dos—, y se
 * elige por lo que se ve: en esas caras a la pieza se le ve la espalda, no el
 * rumbo, y girarla media vuelta la deja **boca abajo** contra la fila de al
 * lado sin decir nada a cambio. Es también el mismo criterio que ya usa
 * {@link miradaEnLaCara} cuando el ataque no proyecta: mirar hacia el tablero
 * de uno, de donde se viene y adonde se vuelve. Es lo que se dibujaba antes de
 * que las caras no apoyadas giraran, y se conserva a propósito.
 *
 * @param {{ normal: number[], derecha: number[], arriba: number[] }} plano uno de
 *   los suelos que devuelve {@link suelosDeLaPieza}
 * @param {number[]} normalDeLaCasilla la normal de la cara en la que la pieza se apoya
 * @param {number[]} rumbo el de {@link rumboDeLaPieza}
 * @returns {number} cuartos de vuelta, `0..3`
 * @throws {RangeError} si el plano se queda sin rumbo o si el giro no es un
 *   cuarto de vuelta exacto: un símbolo torcido es un fallo que no se ve venir
 */
export function giroDelSimbolo(plano, normalDeLaCasilla, rumbo) {
  const enElPlano = (v) => proyectarEnElPlano(v, plano.normal);
  let direccion = enElPlano(rumbo);
  if (punto(direccion, direccion) < CASI_CERO) direccion = enElPlano(normalDeLaCasilla);
  if (punto(direccion, direccion) < CASI_CERO) {
    throw new RangeError(
      'Este plano de la pieza se queda sin rumbo: el de la pieza y la normal de su casilla son paralelos entre sí.',
    );
  }
  const cuartos = Math.atan2(punto(direccion, plano.derecha), punto(direccion, plano.arriba)) / (Math.PI / 2);
  const redondeado = Math.round(cuartos);
  if (Math.abs(cuartos - redondeado) > CASI_CERO) {
    throw new RangeError(`El símbolo saldría torcido: ${cuartos} cuartos de vuelta, y se esperaba un entero.`);
  }
  return ((redondeado % 4) + 4) % 4;
}

/**
 * El cubito que ocupa una pieza puesta en esa casilla.
 *
 * Es lo que el tablero necesita saber para dejar de dibujarlo: la pieza y el
 * cubito no pueden estar los dos en el mismo sitio.
 */
export function cubitoDePieza(cara, archivo, fila) {
  return cubitoDeCasilla(cara, archivo, fila);
}

/**
 * Marco de colocación de una casilla: dónde va el centro de la pieza y sus tres
 * ejes locales.
 *
 * Es una sola regla para las 384 casillas, sin distinguir si el cubito es de
 * cara, de arista o de esquina: el tablero ya garantiza que los ejes de las seis
 * caras son coherentes entre sí, y la pieza hereda esa coherencia.
 *
 * - `w` es la normal de la casilla: el «arriba» de la pieza, hacia fuera del cubo.
 * - `u` y `v` son los ejes de archivo y fila de esa cara.
 * - El centro es el del cubito que la pieza esconde, no el de su suelo: de ahí
 *   salen, sumando media arista por cada normal, los suelos de los planos a los
 *   que ese cubito da.
 *
 * Es el marco de **la casilla apoyada**, así que dice dónde juega la pieza y no
 * dónde se la ve: lo segundo es cosa de {@link planosDeLaPieza}, que devuelve
 * éste el primero y los otros uno o dos detrás.
 */
export function marcoDePieza(cara, archivo, fila) {
  esClara(cara, archivo, fila);
  const { normal: w, archivo: u, fila: v } = EJES_DE_CARA[cara];
  const { gx, gy, gz } = cubitoDeCasilla(cara, archivo, fila);
  const { x, y, z } = centroCubito(gx, gy, gz);
  return { centro: [x, y, z], u: [...u], v: [...v], w: [...w] };
}

/**
 * Los planos de la superficie a los que da la pieza puesta en esa casilla.
 *
 * Uno si su cubito es de cara, **dos si es de arista y tres si es de esquina**:
 * el mismo cubo perteneciendo a dos o tres tableros a la vez. No se enumera por
 * casos ni se miran las coordenadas del cubito; sale de las casillas que
 * comparten cubito, que `surface.js` ya resuelve por geometría y tiene tabulado
 * desde que carga.
 *
 * Cada plano trae su casilla y los ejes con los que se dibuja en ella:
 *
 * - `w` es la normal de esa cara del cubo: por ahí se levanta su cuerpo.
 * - `u` y `v` son los ejes de archivo y fila **de esa cara**, no de la apoyada.
 *   Es lo que hace que el suelo se lea con los mismos ejes que el resto de las
 *   casillas de su cara, y no tumbado respecto a ellas.
 * - `centro` es el de la casilla, ya en el plano de la superficie.
 *
 * Uno de ellos —y sólo uno— es el **apoyado**: el de la casilla que la pieza
 * ocupa de verdad. No es un adorno. De las 96 parejas de casillas que comparten
 * cubito no hay ni una con el mismo abanico de destinos, así que en cuál de las
 * dos o tres está la pieza cambia sus jugadas legales. Va el primero de la
 * lista, para que quien dibuje no tenga que buscarlo.
 *
 * @param {string} cara cara del cubo de la casilla en la que la pieza se apoya
 * @param {number} archivo
 * @param {number} fila
 * @returns {Array<{ casilla: number, cara: string, archivo: number, fila: number,
 *   centro: number[], u: number[], v: number[], w: number[], apoyada: boolean }>}
 */
export function planosDeLaPieza(cara, archivo, fila) {
  // Delegar la validación en el tablero: si la casilla no existe, lanza.
  esClara(cara, archivo, fila);
  const apoyada = aIndiceCasilla(cara, archivo, fila);
  return casillasDelMismoCubito(apoyada)
    .map((casilla) => {
      const sitio = desdeIndiceCasilla(casilla);
      const { normal: w, archivo: u, fila: v } = EJES_DE_CARA[sitio.cara];
      const { x, y, z } = centroCasilla(sitio.cara, sitio.archivo, sitio.fila);
      return {
        casilla,
        ...sitio,
        centro: [x, y, z],
        u: [...u],
        v: [...v],
        w: [...w],
        apoyada: casilla === apoyada,
      };
    })
    .sort((a, b) => Number(b.apoyada) - Number(a.apoyada));
}

/**
 * Los suelos de una pieza: un cuadrilátero por cada plano al que da su cubito.
 *
 * Es lo que sustituye a las seis caras del cubo que la pieza era antes. De
 * aquellas seis, cuatro nunca se veían —las que daban al interior del cubo— y
 * las que sí se veían eran justo éstas: una por plano expuesto. Ahora ese plano
 * no lleva una cara de pieza, lleva **el suelo que la pieza pisa**, y encima de
 * él se levanta su cuerpo.
 *
 * `derecha` y `arriba` son los ejes de archivo y fila de la cara del suelo, y
 * son lo que decide la orientación del glifo. Como el tablero garantiza
 * `archivo × fila = normal` en las seis caras, se cumple `derecha × arriba =
 * normal` en todos los suelos: sin esa coherencia el símbolo saldría en espejo
 * en unos y no en otros.
 *
 * @param {string} cara cara del cubo de la casilla apoyada
 * @param {number} archivo
 * @param {number} fila
 * @returns {Array<{ casilla: number, normal: number[], derecha: number[],
 *   arriba: number[], centro: number[], apoyada: boolean }>} el apoyado primero
 */
export function suelosDeLaPieza(cara, archivo, fila) {
  return planosDeLaPieza(cara, archivo, fila).map((plano) => ({
    casilla: plano.casilla,
    nombre: `suelo-${plano.cara}`,
    normal: plano.w,
    derecha: plano.u,
    arriba: plano.v,
    centro: plano.centro,
    apoyada: plano.apoyada,
  }));
}

/**
 * Las cuatro esquinas de un suelo, en el orden en que se les asignan las
 * coordenadas de textura `(0,0)`, `(1,0)`, `(1,1)`, `(0,1)`.
 *
 * La primera es la de abajo a la izquierda según los ejes de ese suelo, que es
 * lo que hace que el símbolo se lea derecho y no girado ni en espejo.
 */
export function esquinasDeCara(suelo) {
  const mitad = ARISTA_PIEZA / 2;
  return [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ].map(([sd, sa]) =>
    suma(suelo.centro, escalar(suelo.derecha, sd * mitad), escalar(suelo.arriba, sa * mitad)),
  );
}

/** Coordenadas de textura que acompañan a {@link esquinasDeCara}, en el mismo orden. */
export const COORDENADAS_TEXTURA = Object.freeze([
  Object.freeze([0, 0]),
  Object.freeze([1, 0]),
  Object.freeze([1, 1]),
  Object.freeze([0, 1]),
]);
