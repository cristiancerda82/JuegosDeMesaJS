/**
 * La CPU de cualquier variante que juegue las reglas estándar completas del
 * ajedrez —hoy Ajedrez Clásico, Revuelta de Campesinos, Horda Ajedrecista,
 * Ajedrez Esquinas, Ajedrez Circunferencial, Ajedrez Republicano y Rincón
 * Ajedrez, entre otras—: qué jugada hace un bando que no lleva nadie.
 *
 * Mismo criterio que `board/cpu.js`, la del cubo: mira cada jugada legal un
 * movimiento por delante, prefiere la de mejor ganancia material y evita
 * dejar la pieza que mueve al alcance de un enemigo. No prevé lo que hará
 * nadie después. Es una reimplementación, no una reutilización: `board/cpu.js`
 * está resuelto contra la topología del cubo (`surface.js`, `model.js`) y aquí
 * no hace falta nada de eso —ni sus optimizaciones de rendimiento, pensadas
 * para 384 casillas y cuatro bandos—, así que mirar cada jugada de verdad,
 * sin más, alcanza.
 *
 * No asume las reglas de `ajedrez-estandar.js`: recibe el `motor` de la
 * variante en juego —`jugadasLegalesDe`, `jugar`, `piezaEn`, `coronar`— y
 * pregunta siempre a través de él, nunca a un motor fijo. Antes llamaba
 * directo a `ajedrez-estandar.js`, lo que le hacía ofrecer el enroque incluso
 * en variantes que lo apagan a mano —como Ajedrez Mezclado o Ajedrez
 * Separados—: con las torres en la fila del rey y sin moverse, esa versión
 * fija encontraba un enroque "legal" que la variante nunca ofrece del lado
 * humano, y podía llegar a jugarlo. Sin `motor` explícito, por compatibilidad,
 * usa el de `ajedrez-estandar.js` —el mismo comportamiento de siempre para
 * cualquier variante que lo reutilice sin cambios—. Lo único que sí varía de
 * una variante a otra además del motor es en qué puede coronar un peón
 * —Ajedrez Republicano no tiene dama—, así que quien llama pasa la
 * `coronaciones` de la variante que está jugando; sin eso, se corona en
 * dama, como siempre.
 */

import {
  coronarPieza, jugadasLegalesDe as jugadasLegalesDeEstandar, jugar as jugarEstandar, piezaEn as piezaEnEstandar,
} from './variantes/ajedrez-estandar.js';

/** El motor que se usa cuando quien llama no pasa el suyo: el de `ajedrez-estandar.js`, mismo comportamiento de siempre. */
const MOTOR_POR_DEFECTO = Object.freeze({
  jugadasLegalesDe: jugadasLegalesDeEstandar, jugar: jugarEstandar, piezaEn: piezaEnEstandar, coronar: coronarPieza,
});

/**
 * Lo que vale cada pieza, en peones, para decidir. El rey no se puede llegar a capturar: es sólo una cota alta.
 * El ferz y el pil —las piezas del Shatranj— valen 2, los valores históricos de as-Suli: por debajo del caballo
 * y de la torre, por encima del peón. El khon del Makruk vale 3, a la par del caballo: la fuente no da una
 * cifra propia, sólo el orden relativo —torre > khon > caballo > semilla— de su tabla de conteo. La Princesa
 * (alfil más caballo) y la Fortaleza (torre más caballo) del Ajedrez Persa valen 7 y 8: la fuente del juego no
 * da valores —no tiene CPU—, así que se toman de la literatura de Capablanca Chess, que trae las mismas dos
 * piezas compuestas con otro nombre (Archbishop y Chancellor), con dos tablas citadas que coinciden en el
 * orden alfil+caballo < torre+caballo < dama. Los valores de Xiangqi —asesor y elefante 2, corcel y cañón 4,
 * carro 9, soldado 1 antes de cruzar el río y 2 después— son los de H. T. Lau (1985), citados por la propia
 * Wikipedia; el general, como el rey, es sólo una cota alta: nunca se llega a capturar en una partida legal,
 * pero conviene que tenga un valor igual de alto para no romper si alguna vez se lo llega a mirar. Janggi
 * reutiliza el `GENERAL` de Xiangqi tal cual —mismo rol, misma cota alta—, pero el resto de sus piezas valen
 * distinto de sus equivalentes de Xiangqi, con la tabla de puntos propia de esa variante (citada también por
 * su artículo de Wikipedia): guardia y elefante coreano 3, caballo coreano 5, cañón coreano 7, carro
 * coreano 13, soldado coreano 2 —un solo valor, sin el antes/después de Xiangqi, porque Janggi no tiene río—.
 * Chaturaji es la única variante donde el rey de verdad se captura y cuenta como puntos, así que su
 * `REY_CHATURAJI` no reutiliza la cota alta de `REY`: vale 5, el tope de la propia tabla de puntos de la
 * fuente (peón 1, barco 2, caballo 3, elefante 4, rey 5); su elefante —que se mueve como una torre, no en
 * diagonal— vale 4, con el mismo criterio, y su barco —sin ningún equivalente en ninguna otra variante— vale
 * 2. El caballo y el peón de Chaturaji reutilizan `CABALLO` y `PEON` tal cual: la tabla de la fuente les da
 * el mismo valor que ya está cargado. Shōgi no tiene una tabla oficial única —la propia Wikipedia lo dice—,
 * así que sus valores son los de Grimbergen, citados por el artículo "Shogi strategy": peón 1, lanza y
 * caballo 3, plata y oro 5, alfil 8, torre 9, alfil coronado 12, torre coronada 13. Las otras cuatro formas
 * coronadas —plata, caballo, lanza y peón, que se mueven todas como el oro— no tienen un valor propio en esa
 * tabla: se simplifica a que valgan lo mismo que el oro, 5, en vez de distinguir cuánto perderían si se las
 * vuelve a capturar (una tabla más fina que la fuente sí menciona, pero no formaliza con números concretos).
 * El rey de Shōgi reutiliza `REY` tal cual: mismo rol, misma cota alta. Sittuyin tampoco tiene una tabla de
 * puntos propia: su general (`GENERAL_SITTUYIN`, un paso en diagonal) vale igual que `FERZ`, la pieza de
 * movimiento idéntico ya cargada; su elefante (`ELEFANTE_SITTUYIN`, diagonal o un paso recto adelante) vale
 * igual que `PLATA` de Shōgi, por el mismo criterio. Banqi tampoco tiene una tabla de puntos propia: sus siete
 * piezas —de movimiento y captura completamente distintos de las de Xiangqi, pese al mismo nombre— valen
 * enteros correlativos según el único orden que la fuente sí da, el de rango de captura: soldado 1, caballo 2,
 * carro 3, elefante 4, asesor 5, general 6. El cañón, que la fuente deja fuera de ese ranking —captura
 * cualquier pieza saltando, y da posiciones distintas e incompatibles para él en sus otras dos versiones
 * regionales—, vale igual que el asesor: una asunción documentada, no una cifra de la fuente. Hiashatar reutiliza
 * casi todos sus valores tal cual —rey, dama, alfil, caballo, torre y peón son, en todo, los de ajedrez
 * clásico—; su única pieza propia, el Guardaespaldas, no tiene ninguna fuente con una cifra: vale 4, junto al
 * corcel y al cañón de Xiangqi, piezas de utilidad media ya cargadas con ese mismo valor —otra asunción
 * documentada, no una cifra de la fuente—. Hnefatafl tiene sólo dos tipos propios: el rey, con la misma cota
 * alta que `REY` —perderlo termina la partida de inmediato, igual que dejarlo en jaque mate—, y el soldado
 * —compartido por atacantes y defensores—, con el valor del peón, la pieza más baja ya cargada, ya que la
 * fuente tampoco da ninguna tabla de puntos propia. Ajedrez de Capablanca tiene dos piezas propias, el Arzobispo
 * (alfil + caballo) y el Canciller (torre + caballo), que son, movimiento por movimiento, las mismas piezas
 * compuestas que ya trae el Ajedrez Persa con otro nombre: valen lo mismo que `PRINCESA` y `FORTALEZA`, 7 y 8,
 * en vez de una cifra nueva —la misma pieza vale lo mismo sin importar en qué variante aparece—. Ajedrez para
 * Cuatro Personas no tiene jaque: su rey, `REY_4_PERSONAS`, se captura de verdad en vez de ser una cota alta
 * intocable, así que no puede reutilizar `REY`; ninguna fuente da una cifra para esto —igual que con
 * `REY_CHATURAJI`—, así que se documenta como asunción propia: vale 10, un punto por encima de la dama, porque
 * perder el rey elimina a un bando entero de la partida, la pérdida más grave posible. Ajedrez para Cuatro
 * Jugadores por equipos, la variante por parejas del mismo juego, es distinta: ahí perder cualquier rey termina
 * la partida entera de inmediato, con el equipo rival ganando en el acto —la misma gravedad que el jaque mate
 * real—, así que su rey, `REY_EQUIPOS`, sí reutiliza la cota alta de `REY` en vez del valor bajo de
 * `REY_4_PERSONAS`. El Ajedrez Unicornio (Grant Acedrex) tampoco tiene una tabla de puntos propia —es una
 * reconstrucción histórica sin partidas de torneo—: el león y la jirafa, saltos fijos de doce u ocho destinos
 * sin deslizamiento, valen como el caballo (3), la pieza ya cargada de alcance más parecido; el unicornio y el
 * aanca, saltos que se extienden en línea recta, valen 5 cada uno —más que un caballo o un alfil solos, por el
 * agregado del deslizamiento, pero menos que el Arzobispo de Ajedrez de Capablanca (7), que combina el
 * movimiento completo de alfil y caballo en vez de una sola dirección de salida—. Ajedrez para Tres Jugadores
 * tampoco tiene una tabla de puntos propia —es una pieza fairy sin partidas de torneo—: su peón flecha, que
 * combina el movimiento de torre con la captura de alfil a un paso, vale 4, más que un peón (1) por el
 * movimiento de torre completo que gana, pero menos que una torre (5) porque no puede capturar a distancia ni
 * volver nunca a su sección de origen. El Guerrero de Ajedrez Guerrero —una pieza de fantasía de 1770 (el
 * Fusilier de *Jeu de la Guerre*) sin partidas de torneo registradas— vale 3, lo mismo que el caballo y el
 * alfil ya cargados: su alcance total —cuatro casillas para moverse sin capturar más cuatro diagonales para
 * capturar— cubre las mismas ocho casillas adyacentes que un rey en un solo paso, más que un ferz o un pil (2),
 * sin llegar a ser una pieza deslizante. La Reina Peón de Ajedrez con la Reina Peón —descripta completa en el
 * propio catálogo, sin ninguna pieza de fantasía real detrás— vale lo mismo que el Guerrero, 3, por el mismo
 * alcance de ocho adyacentes; su habilidad de empujar peones propios no suma puntos aparte, porque es una
 * ventaja táctica situacional que esta heurística de material no evalúa en ninguna pieza. El rey de Ajedrez de
 * 4 Jugadores (esquinas), `REY_ESQUINAS`, se captura de verdad en vez de ser la cota alta intocable de `REY`,
 * mismo caso que `REY_4_PERSONAS` y por la misma razón: vale 10, un punto por encima de la dama, porque perder
 * el rey elimina a un bando entero de la partida. Cada variante con piezas nuevas suma aquí las suyas.
 */
const VALOR = Object.freeze({
  PEON: 1,
  CABALLO: 3,
  ALFIL: 3,
  TORRE: 5,
  DAMA: 9,
  REY: 1000,
  FERZ: 2,
  PIL: 2,
  KHON: 3,
  PRINCESA: 7,
  FORTALEZA: 8,
  ASESOR: 2,
  ELEFANTE: 2,
  CORCEL: 4,
  CANON: 4,
  CARRO: 9,
  SOLDADO: 1,
  SOLDADO_CRUZADO: 2,
  GENERAL: 1000,
  GUARDIA: 3,
  ELEFANTE_COREANO: 3,
  CORCEL_COREANO: 5,
  CANON_COREANO: 7,
  CARRO_COREANO: 13,
  SOLDADO_COREANO: 2,
  REY_CHATURAJI: 5,
  ELEFANTE_CHATURAJI: 4,
  BARCO: 2,
  TORRE_SHOGI: 9,
  ALFIL_SHOGI: 8,
  ORO: 5,
  PLATA: 5,
  CABALLO_SHOGI: 3,
  LANZA: 3,
  PEON_SHOGI: 1,
  TORRE_PROMOVIDA: 13,
  ALFIL_PROMOVIDO: 12,
  PLATA_PROMOVIDA: 5,
  CABALLO_SHOGI_PROMOVIDO: 5,
  LANZA_PROMOVIDA: 5,
  PEON_SHOGI_PROMOVIDO: 5,
  GENERAL_SITTUYIN: 2,
  ELEFANTE_SITTUYIN: 5,
  SOLDADO_BANQI: 1,
  CABALLO_BANQI: 2,
  CARRO_BANQI: 3,
  ELEFANTE_BANQI: 4,
  ASESOR_BANQI: 5,
  GENERAL_BANQI: 6,
  CANON_BANQI: 5,
  GUARDAESPALDAS: 4,
  REY_HNEFATAFL: 1000,
  SOLDADO_HNEFATAFL: 1,
  ARZOBISPO: 7,
  CANCILLER: 8,
  REY_4_PERSONAS: 10,
  REY_EQUIPOS: 1000,
  LEON: 3,
  JIRAFA: 3,
  UNICORNIO: 5,
  AANCA: 5,
  PEON_FLECHA: 4,
  GUERRERO: 3,
  REINA_PEON: 3,
  REY_ESQUINAS: 10,
});

/** Lo que vale una pieza de ese tipo; si no hay valor, falla y dice cuál falta, en vez de puntuar con `undefined`. */
export function valorDe(tipo) {
  const valor = VALOR[tipo];
  if (valor === undefined) throw new RangeError(`La CPU no tiene valor para la pieza «${tipo}».`);
  return valor;
}

/** En qué corona la CPU si nadie le dice qué coronaciones tiene la variante: la lista de siempre, dama primero. */
const CORONACIONES_POR_DEFECTO = Object.freeze(['DAMA', 'TORRE', 'ALFIL', 'CABALLO']);

/** En qué corona la CPU: siempre en la primera opción de `coronaciones`, sin preguntar. */
export function elegirCoronacion(coronaciones = CORONACIONES_POR_DEFECTO) {
  return coronaciones[0];
}

function piezaConId(piezas, id) {
  return piezas.find((pieza) => pieza.id === id) ?? null;
}

/** Todas las jugadas del bando en turno: cada pieza que mueve con cada uno de sus destinos legales. */
export function jugadasDe(partida, motor = MOTOR_POR_DEFECTO) {
  if (partida.acabada || partida.coronando !== null) return [];
  return partida.piezas
    .filter((pieza) => pieza.bando === partida.turno)
    .flatMap((pieza) => motor.jugadasLegalesDe(partida, pieza).map((destino) => ({ pieza, destino })));
}

/** Si alguna pieza rival puede llegar, en su jugada, a la casilla de `pieza`. */
function quedaAlAlcance(partida, pieza, motor) {
  return partida.piezas.some((otra) => otra.bando !== pieza.bando
    && motor.jugadasLegalesDe(partida, otra).some((d) => d.columna === pieza.columna && d.fila === pieza.fila));
}

/**
 * Lo que vale una jugada: lo que come —con el bono de coronar en la primera
 * opción de `coronaciones`, si corona—, menos lo que arriesga si la pieza que
 * llega queda al alcance de un enemigo. Dar jaque mate vale infinito, por
 * encima de cualquier otra cosa.
 */
export function puntuar(partida, { pieza, destino }, coronaciones = CORONACIONES_POR_DEFECTO, motor = MOTOR_POR_DEFECTO) {
  const comida = motor.piezaEn(partida, destino.columna, destino.fila);
  let ganado = comida === null ? 0 : valorDe(comida.tipo);
  let tras = motor.jugar(partida, pieza, destino);
  if (tras.coronando !== null) tras = motor.coronar(tras, elegirCoronacion(coronaciones));
  if (tras.acabada && tras.ganador === pieza.bando) return Infinity;
  const llegada = piezaConId(tras.piezas, pieza.id);
  if (llegada === null) return ganado; // no debería pasar: la pieza propia no se captura a sí misma
  // Coronar cuenta por el tipo con que llega la pieza, no por el estado de la partida: lo mismo si la variante
  // pregunta en qué corona —y se coronó arriba en la primera opción— que si corona sola, como el Shatranj.
  if (llegada.tipo !== pieza.tipo) ganado += valorDe(llegada.tipo) - valorDe(pieza.tipo);
  return quedaAlAlcance(tras, llegada, motor) ? ganado - valorDe(llegada.tipo) : ganado;
}

/**
 * La jugada que hace la CPU con el bando en turno, o `null` si no tiene ninguna.
 *
 * Entre las de más puntuación, elige con `azar` —inyectable para que las
 * pruebas puedan fijarlo—: en la misma posición no hace siempre lo mismo.
 *
 * @param {object} partida
 * @param {{ azar?: () => number, coronaciones?: string[], motor?: { jugadasLegalesDe: Function, jugar: Function, piezaEn: Function, coronar: Function } }} [opciones]
 * @returns {{ pieza: object, destino: {columna: number, fila: number} } | null}
 */
export function elegirJugada(partida, { azar = Math.random, coronaciones = CORONACIONES_POR_DEFECTO, motor = MOTOR_POR_DEFECTO } = {}) {
  const jugadas = jugadasDe(partida, motor);
  if (jugadas.length === 0) return null;
  let mejor = -Infinity;
  let empatadas = [];
  for (const jugada of jugadas) {
    const puntos = puntuar(partida, jugada, coronaciones, motor);
    if (puntos > mejor) {
      mejor = puntos;
      empatadas = [jugada];
    } else if (puntos === mejor) {
      empatadas.push(jugada);
    }
  }
  return empatadas[Math.min(empatadas.length - 1, Math.floor(azar() * empatadas.length))];
}
