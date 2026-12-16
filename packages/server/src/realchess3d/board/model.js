/**
 * Modelo del tablero: la cáscara del cubo y las 384 casillas de su superficie.
 *
 * Este módulo NO importa Three.js y no debe hacerlo nunca. Es la frontera que
 * permite que el motor de reglas se escriba y se pruebe sin navegador ni render.
 *
 * Hay dos entidades distintas, y conviene no confundirlas:
 *
 * - **Cubito**: uno de los 296 cubos que forman la cáscara. Es lo que se dibuja.
 *   Son los que tocan el exterior; los 216 interiores no existen.
 * - **Casilla**: una cara exterior de un cubito. Es lo único que el juego usa
 *   como posición. Hay 384: cada una de las 6 caras del cubo es un tablero 8×8.
 *   Un cubito de cara aporta 1 casilla, uno de arista 2 y uno de esquina 3.
 *
 * Ejes del mundo: X crece hacia el este, Y hacia arriba, Z hacia el sur.
 */

/** Casillas por arista del cubo. */
export const LADO = 8;

/** Distancia entre los centros de dos cubitos contiguos. */
export const PASO = 1;

/** Arista del cubito. Igual al paso: los cubitos van pegados, sin separación. */
export const ARISTA_CUBITO = PASO;

/** Desplazamiento que deja el cubo centrado en el origen de la escena. */
const CENTRADO = ((LADO - 1) * PASO) / 2;

/** Letras de los archivos de cada cara, de la `a` a la `h`. */
export const ARCHIVOS = Object.freeze(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']);

/**
 * Las seis caras, cada una con inicial propia: Arriba, aBajo, Norte, Sur,
 * Este, Oeste. Las seis letras son distintas, así que la coordenada se escribe
 * pegada y sin ambigüedad: `Aa1`, `Nh8`.
 */
export const CARAS = Object.freeze(['A', 'B', 'N', 'S', 'E', 'O']);

/**
 * Orientación de cada cara: hacia dónde mira, hacia dónde crecen sus archivos y
 * hacia dónde crecen sus filas. Fijas para siempre: son las que hacen que `Aa1`
 * signifique siempre la misma esquina.
 *
 * Las cuatro caras laterales siguen lo que espera cualquiera que las mire de
 * frente desde fuera: la fila crece hacia arriba y el archivo hacia la derecha.
 *
 * Arriba y abajo no tienen un «arriba» natural, así que se fijan por convenio
 * con la orientación de un mapa —el norte al fondo— vista desde fuera de cada
 * una: en ambas el archivo crece hacia el este, y la fila se aleja del norte en
 * la cara de arriba y se acerca a él en la de abajo.
 *
 * El convenio está elegido para que en las seis caras se cumpla
 * `archivo × fila = normal`, es decir, que mirando la cara desde fuera los
 * archivos y las filas giren siempre en el mismo sentido. Sin esa coherencia,
 * cruzar una arista invertiría el sentido de avance en unas caras y no en otras.
 */
export const EJES_DE_CARA = Object.freeze({
  A: { normal: [0, 1, 0], archivo: [1, 0, 0], fila: [0, 0, -1] },
  B: { normal: [0, -1, 0], archivo: [1, 0, 0], fila: [0, 0, 1] },
  N: { normal: [0, 0, -1], archivo: [-1, 0, 0], fila: [0, 1, 0] },
  S: { normal: [0, 0, 1], archivo: [1, 0, 0], fila: [0, 1, 0] },
  E: { normal: [1, 0, 0], archivo: [0, 0, -1], fila: [0, 1, 0] },
  O: { normal: [-1, 0, 0], archivo: [0, 0, 1], fila: [0, 1, 0] },
});

/** Total de cubitos de la cáscara: 8³ menos los 6³ interiores. */

/** Total de cubitos de la cáscara: 8³ menos los 6³ interiores. */
export const TOTAL_CUBITOS = LADO ** 3 - (LADO - 2) ** 3;

/** Total de casillas de la superficie: 6 caras × 8 × 8. */
export const TOTAL_CASILLAS = 6 * LADO * LADO;

const PATRON_TEXTO = /^([ABNSEO])([a-h])([1-8])$/;

// ---------------------------------------------------------------- cubitos

function esIndiceValido(...indices) {
  return indices.every((i) => Number.isInteger(i) && i >= 0 && i < LADO);
}

function exigirCubito(gx, gy, gz) {
  if (!esIndiceValido(gx, gy, gz)) {
    throw new RangeError(`Cubito fuera de la retícula: (${gx}, ${gy}, ${gz}); se esperaban tres enteros 0..${LADO - 1}.`);
  }
}

/** Un cubito pertenece a la cáscara si toca el exterior por alguno de los tres ejes. */
export function esCubitoDeContorno(gx, gy, gz) {
  exigirCubito(gx, gy, gz);
  return [gx, gy, gz].some((i) => i === 0 || i === LADO - 1);
}

/**
 * Recorre los 296 cubitos de la cáscara, en orden de retícula.
 *
 * @returns {Generator<{ gx: number, gy: number, gz: number }>}
 */
export function* cubitos() {
  for (let gx = 0; gx < LADO; gx += 1) {
    for (let gy = 0; gy < LADO; gy += 1) {
      for (let gz = 0; gz < LADO; gz += 1) {
        if (esCubitoDeContorno(gx, gy, gz)) yield { gx, gy, gz };
      }
    }
  }
}

/** Centro del cubito en el espacio, con el cubo centrado en el origen. */
export function centroCubito(gx, gy, gz) {
  exigirCubito(gx, gy, gz);
  return {
    x: gx * PASO - CENTRADO,
    y: gy * PASO - CENTRADO,
    z: gz * PASO - CENTRADO,
  };
}

/**
 * Caras del cubo en las que este cubito asoma al exterior.
 *
 * @returns {string[]} de 0 a 3 caras: 0 si es interior, 1 si es de cara,
 *   2 si está en una arista, 3 si es una esquina
 */
export function carasExterioresDe(gx, gy, gz) {
  exigirCubito(gx, gy, gz);
  const indices = { 0: gx, 1: gy, 2: gz };
  return CARAS.filter((cara) => {
    const { normal } = EJES_DE_CARA[cara];
    const eje = normal.findIndex((componente) => componente !== 0);
    return indices[eje] === (normal[eje] > 0 ? LADO - 1 : 0);
  });
}

// ---------------------------------------------------------------- casillas

function exigirCasilla(cara, archivo, fila) {
  if (!CARAS.includes(cara)) {
    throw new RangeError(`Cara desconocida: ${cara}; se esperaba una de ${CARAS.join(', ')}.`);
  }
  if (!esIndiceValido(archivo, fila)) {
    throw new RangeError(`Casilla fuera de la cara: (${archivo}, ${fila}); se esperaban dos enteros 0..${LADO - 1}.`);
  }
}

/** Índice lineal de una casilla, en `0..383`. Las 64 de una cara van seguidas. */
export function aIndiceCasilla(cara, archivo, fila) {
  exigirCasilla(cara, archivo, fila);
  return CARAS.indexOf(cara) * LADO * LADO + fila * LADO + archivo;
}

/** Inversa de {@link aIndiceCasilla}. */
export function desdeIndiceCasilla(indice) {
  if (!Number.isInteger(indice) || indice < 0 || indice >= TOTAL_CASILLAS) {
    throw new RangeError(`Índice de casilla fuera de rango: ${indice}; se esperaba un entero 0..${TOTAL_CASILLAS - 1}.`);
  }
  const porCara = LADO * LADO;
  return {
    cara: CARAS[Math.floor(indice / porCara)],
    fila: Math.floor((indice % porCara) / LADO),
    archivo: indice % LADO,
  };
}

/**
 * Recorre las 384 casillas de la superficie, en orden de índice lineal.
 *
 * @returns {Generator<{ indice: number, cara: string, archivo: number, fila: number }>}
 */
export function* casillas() {
  for (let indice = 0; indice < TOTAL_CASILLAS; indice += 1) {
    yield { indice, ...desdeIndiceCasilla(indice) };
  }
}

/** Nombre legible de una casilla: `Aa1` … `Oh8`. */
export function aTexto(cara, archivo, fila) {
  exigirCasilla(cara, archivo, fila);
  return `${cara}${ARCHIVOS[archivo]}${fila + 1}`;
}

/**
 * Inversa de {@link aTexto}.
 *
 * @returns {{ cara: string, archivo: number, fila: number } | null} `null` si no es una casilla válida
 */
export function desdeTexto(texto) {
  const coincidencia = PATRON_TEXTO.exec(String(texto).trim());
  if (coincidencia === null) return null;
  const [, cara, letra, fila] = coincidencia;
  return { cara, archivo: ARCHIVOS.indexOf(letra), fila: Number(fila) - 1 };
}

/**
 * Color de un cubito: la paridad de sus tres índices de retícula.
 *
 * El color es del cubito, no de cada una de sus caras. Un cubito es un cubo, y
 * un cubo pintado enseña el mismo color por todos sus lados: el de arista lleva
 * su color envolviendo la arista, y el de esquina lo enseña en sus tres caras.
 *
 * Y sale gratis lo que importa: al fijar una coordenada —que es lo que define
 * una cara del cubo— las otras dos siguen alternando, así que cada una de las
 * seis caras es un damero 8×8 impecable.
 */
export function esCubitoClaro(gx, gy, gz) {
  exigirCubito(gx, gy, gz);
  return (gx + gy + gz) % 2 === 0;
}

/**
 * Color de la casilla: el de su cubito.
 *
 * Dos casillas que se tocan cruzando una arista del cubo son siempre dos caras
 * del mismo cubito, así que comparten color. Eso rompe la alternancia al cruzar
 * las doce aristas, y es deliberado: manda que el cubito se vea de una pieza.
 */
export function esClara(cara, archivo, fila) {
  const { gx, gy, gz } = cubitoDeCasilla(cara, archivo, fila);
  return esCubitoClaro(gx, gy, gz);
}

/**
 * La cara de enfrente: la que mira justo al revés.
 *
 * Es la meta del peón. Sobre una superficie cerrada no hay última fila —la recta
 * es un anillo y quien avanza siempre vuelve por detrás—, así que la coronación
 * se define por geometría y no por una fila del tablero.
 */
export function caraOpuesta(cara) {
  const normal = normalDeCara(cara);
  const opuesta = CARAS.find((otra) => {
    const n = normalDeCara(otra);
    return n.x === -normal.x && n.y === -normal.y && n.z === -normal.z;
  });
  return opuesta;
}

/** Vector unitario hacia donde mira la cara. */
export function normalDeCara(cara) {
  if (!CARAS.includes(cara)) {
    throw new RangeError(`Cara desconocida: ${cara}; se esperaba una de ${CARAS.join(', ')}.`);
  }
  const [x, y, z] = EJES_DE_CARA[cara].normal;
  return { x, y, z };
}

/**
 * Centro del cubito al que pertenece la casilla, en el espacio.
 *
 * Se compone desde los ejes de la cara: el paso a lo largo de la normal deja el
 * cubito en la capa exterior, y los de archivo y fila lo sitúan dentro de ella.
 */
function centroCubitoDeCasilla(cara, archivo, fila) {
  const { normal, archivo: ejeArchivo, fila: ejeFila } = EJES_DE_CARA[cara];
  const centro = [0, 1, 2].map(
    (eje) =>
      normal[eje] * CENTRADO +
      ejeArchivo[eje] * (archivo * PASO - CENTRADO) +
      ejeFila[eje] * (fila * PASO - CENTRADO),
  );
  return centro;
}

/** Cubito al que pertenece la casilla. */
export function cubitoDeCasilla(cara, archivo, fila) {
  exigirCasilla(cara, archivo, fila);
  const [x, y, z] = centroCubitoDeCasilla(cara, archivo, fila);
  return {
    gx: Math.round(x / PASO + CENTRADO),
    gy: Math.round(y / PASO + CENTRADO),
    gz: Math.round(z / PASO + CENTRADO),
  };
}

/** Centro de la casilla: el de su cubito, desplazado media arista hacia fuera. */
export function centroCasilla(cara, archivo, fila) {
  exigirCasilla(cara, archivo, fila);
  const centro = centroCubitoDeCasilla(cara, archivo, fila);
  const { normal } = EJES_DE_CARA[cara];
  const [x, y, z] = centro.map((valor, eje) => valor + (normal[eje] * ARISTA_CUBITO) / 2);
  return { x, y, z };
}

/**
 * Las cuatro esquinas de la casilla, en orden alrededor de ella.
 *
 * Con el cubo centrado en el origen y el paso a 1, todas caen en puntos de
 * coordenadas enteras. Es lo que permite decidir la vecindad entre casillas
 * comparando esquinas compartidas, sin enumerar los casos de cada arista.
 */
export function esquinasCasilla(cara, archivo, fila) {
  exigirCasilla(cara, archivo, fila);
  const centro = centroCasilla(cara, archivo, fila);
  const { archivo: ejeArchivo, fila: ejeFila } = EJES_DE_CARA[cara];
  const mitad = ARISTA_CUBITO / 2;
  const base = [centro.x, centro.y, centro.z];
  return [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ].map(([sa, sf]) =>
    base.map((valor, eje) => valor + sa * mitad * ejeArchivo[eje] + sf * mitad * ejeFila[eje]),
  );
}
