/**
 * La CPU: qué jugada hace un ejército que no lleva nadie.
 *
 * Como el resto de `board/`, este módulo NO importa Three.js. Elegir una jugada
 * es preguntarle a la partida, y la partida se juega en Node: por eso se puede
 * afirmar que la CPU se come el rey que tiene delante o que no regala piezas sin
 * abrir un navegador.
 *
 * **Mira una jugada y nada más.** Para cada jugada posible la hace, mira lo que
 * gana y mira si la pieza que ha movido queda al alcance de algún enemigo. No
 * prevé lo que hará nadie después, no defiende a las demás piezas y no se pone
 * de acuerdo con su aliado. Es la CPU sencilla que se pidió, y lo que la hace
 * sencilla es justo eso.
 */

import { BANDOS } from './pieces.js';
import {
  CORONACIONES, alcancesDeEnemigos, casillaDe, coronar, destinosDe, enJaque, jugablesDe, jugar, mueve, piezaEn, reyDe,
  sigueJugando, sonAliados, tieneJugadas,
} from './partida.js';
import { PUNTOS } from './recuento.js';
import { casillasDelMismoCubito } from './surface.js';
import { TOTAL_CASILLAS, caraOpuesta, desdeIndiceCasilla } from './model.js';
import { avancesDePeon } from './moves.js';

/**
 * Lo que vale cada pieza, en peones, para decidir.
 *
 * Son los mismos `PUNTOS` que cuenta el marcador, salvo el rey. En el recuento
 * el rey no suma material; aquí su valor **no es para comérselo** —comerse un rey
 * se puntúa aparte, por encima de todo—, sino para arriesgarlo: dejar al rey al
 * alcance de un enemigo tiene que costar más que cualquier cosa que se pueda
 * ganar comiendo.
 */
export const VALOR = Object.freeze({ ...PUNTOS, REY: 1000 });

/** En qué corona siempre la CPU. Es lo que se elige casi siempre. */
export const CORONACION_DE_LA_CPU = CORONACIONES[0];

/** La coronación de la CPU: siempre la misma, sin preguntar a nadie. */
export const elegirCoronacion = () => CORONACION_DE_LA_CPU;

/**
 * Tope de avances que se recorren buscando la coronación de un peón.
 *
 * Medido a mano sobre las 384 casillas por sus sentidos y posibles caras de
 * salida, el camino más largo real llega a necesitar más de veinte pasos
 * —la intuición de «cruza dos caras y ya está» se queda corta—, así que el
 * tope no puede ser una cifra pequeña inventada. `TOTAL_CASILLAS` es una cota
 * de verdad —el camino nunca repite un estado, así que no puede medir más
 * casillas que el tablero entero— y como sólo se avanza tantas rondas como
 * en verdad haga falta, no cuesta nada extra para el caso normal, de unos
 * pocos pasos.
 */
const TOPE_PASOS_CORONAR = TOTAL_CASILLAS;

/**
 * Cuántos avances le faltan a un peón para pisar la cara opuesta a la de su
 * salida —su coronación—, siguiendo `avancesDePeon` paso a paso. En un
 * vértice el paso se bifurca en dos y se siguen las dos ramas a la vez, así
 * que la distancia que sale es la de la rama más corta.
 *
 * `null` si no se llega dentro de {@link TOPE_PASOS_CORONAR}, que no debería
 * pasar nunca —es sólo una red de seguridad—.
 */
function pasosParaCoronar(pieza) {
  const objetivo = caraOpuesta(pieza.caraDeSalida);
  if (desdeIndiceCasilla(casillaDe(pieza)).cara === objetivo) return 0;

  let frontera = [{ casilla: casillaDe(pieza), sentido: pieza.sentido }];
  const visitados = new Set([`${frontera[0].casilla}|${frontera[0].sentido}`]);
  for (let pasos = 1; pasos <= TOPE_PASOS_CORONAR && frontera.length > 0; pasos += 1) {
    const siguiente = [];
    for (const estado of frontera) {
      for (const paso of avancesDePeon(estado.casilla, estado.sentido)) {
        if (desdeIndiceCasilla(paso.casilla).cara === objetivo) return pasos;
        const clave = `${paso.casilla}|${paso.sentido}`;
        if (visitados.has(clave)) continue;
        visitados.add(clave);
        siguiente.push(paso);
      }
    }
    frontera = siguiente;
  }
  return null;
}

/** Lo más que puede sumar el bono de cercanía: menos de lo que vale comerse un peón. */
const BONO_MAXIMO_CERCANIA = VALOR.PEON / 2;

/**
 * Cuánto vale que un peón esté cerca de coronar: nada si no es un peón, y si
 * lo es, más cuantos menos avances le falten. Se usa igual para el peón
 * propio que avanza que para el enemigo que se come —es la misma cercanía
 * vista desde los dos lados—, y siempre queda por debajo de `VALOR.PEON`
 * para no competir con una captura de verdad.
 */
function bonoDeCercania(pieza) {
  if (pieza === null || pieza.tipo !== 'PEON') return 0;
  const pasos = pasosParaCoronar(pieza);
  return pasos === null || pasos <= 0 ? 0 : BONO_MAXIMO_CERCANIA / pasos;
}

/**
 * Todas las jugadas del bando en turno: cada pieza que mueve —las suyas y las que
 * haya heredado— con cada uno de sus destinos jugables. Con jaque mate, ninguna
 * deja a su rey en jaque.
 */
export function jugadasDe(partida) {
  if (partida.acabada || partida.coronando !== null) return [];
  return partida.piezas
    .filter((pieza) => mueve(partida, pieza) === partida.turno)
    .flatMap((pieza) => jugablesDe(partida, pieza).map((casilla) => ({ pieza, casilla })));
}

/**
 * Si alguna pieza de otro equipo puede comerse a esa pieza.
 *
 * Basta con preguntar los destinos de cada enemigo: una pieza rival apoyada sólo
 * sale como destino si se la puede comer, y la de un peón sólo por su diagonal,
 * así que el avance de frente no cuenta como amenaza.
 */
export function quedaAlAlcance(partida, pieza) {
  const casilla = casillaDe(pieza);
  return partida.piezas.some((otra) =>
    !sonAliados(partida, otra.bando, pieza.bando) && destinosDe(partida, otra).includes(casilla));
}

/**
 * Lo mismo que {@link quedaAlAlcance} sobre la partida de después de una jugada,
 * pero preguntando sólo a los enemigos que `alcancesDeEnemigos` dice que
 * llegaban al cubito de salida o al de llegada. La respuesta es la misma; la
 * tanda lo comprueba jugada por jugada.
 */
function quedaAlAlcanceTras(tras, llegada, salida, alcances, comida) {
  const destino = casillaDe(llegada);
  const origen = casillaDe(salida);
  const cerca = [destino, origen, ...casillasDelMismoCubito(destino), ...casillasDelMismoCubito(origen)];
  return alcances.some(({ pieza: otra, alcance }) =>
    otra !== comida
    && cerca.some((casilla) => alcance.has(casilla))
    && destinosDe(tras, otra).includes(destino));
}

/**
 * Si tras la jugada algún rey enemigo queda en jaque y sin ninguna jugada que lo
 * saque: dar jaque mate, mirado justo después, sin prever lo que moverán los
 * demás antes de que le toque.
 *
 * Preguntar con `enJaque` a cada enemigo en la partida de después costaría
 * calcular sus alcances en cada jugada posible. No hace falta: si un rey no
 * estaba en jaque, después sólo se lo puede dar **la pieza que ha llegado** o una
 * línea que pasaba por **el cubito que la pieza ha dejado**, porque es el único
 * que se vacía. Sólo si ya estaba en jaque, o si la jugada ha tirado algún rey y
 * con él piezas del tablero, se pregunta del todo.
 */
function dejaEnMate(partida, { pieza, casilla }, tras, caidas) {
  if (tras.caida !== 'JAQUE_MATE' || tras.acabada) return false;
  const quien = partida.turno;
  const salida = casillasDelMismoCubito(casillaDe(pieza));
  const llegada = piezaEn(tras, casilla);
  const comida = piezaEn(partida, casilla);
  return BANDOS.some((otro) => {
    if (sonAliados(tras, otro, quien) || !sigueJugando(tras, otro)) return false;
    const rey = reyDe(tras, otro);
    if (rey === null) return false;
    const delRey = casillaDe(rey);
    const enJaqueTras = caidas.length > 0 || enJaque(partida, otro)
      ? enJaque(tras, otro)
      : (llegada !== null && destinosDe(tras, llegada).includes(delRey))
        || alcancesDeEnemigos(partida, otro).some(({ pieza: otra, alcance }) => otra !== pieza && otra !== comida
          && salida.some((c) => alcance.has(c)) && tras.piezas.includes(otra) && destinosDe(tras, otra).includes(delRey));
    return enJaqueTras && !tieneJugadas(tras, otro);
  });
}

/**
 * Lo que vale una jugada: lo que come, más lo que gana coronando, menos lo que
 * arriesga si la pieza queda al alcance de un enemigo.
 *
 * Comerse un rey enemigo vale infinito: gana a cualquier otra jugada. Con jaque
 * mate vale lo mismo derribarlo de la otra forma, dejándolo en mate.
 *
 * La amenaza se mide **haciendo la jugada**, no suponiéndola. Así se ven las
 * líneas que la propia jugada abre —la pieza que se aparta deja pasar a una
 * torre hacia su propia casilla de llegada— y se respeta el comer por casilla,
 * que en un cubito de arista decide si la pieza se puede comer o no.
 *
 * @param {object} partida
 * @param {{ pieza: object, casilla: number }} jugada
 * @param {Array|null} [alcances] los de {@link alcancesDeEnemigos} para el bando
 *   en turno; sin ellos se pregunta a todos los enemigos, que es más lento y da
 *   lo mismo
 */
export function puntuar(partida, { pieza, casilla }, alcances = null) {
  const comida = piezaEn(partida, casilla);
  if (comida !== null && comida.tipo === 'REY') return Infinity;

  // Comerse un peón enemigo vale más cuanto menos le falte para coronar.
  let ganado = (comida === null ? 0 : VALOR[comida.tipo]) + bonoDeCercania(comida);
  let { partida: tras, caidas } = jugar(partida, pieza, casilla);
  if (tras.coronando !== null) {
    const coronado = coronar(tras, CORONACION_DE_LA_CPU);
    tras = coronado.partida;
    caidas = [...caidas, ...coronado.caidas];
    ganado += VALOR[CORONACION_DE_LA_CPU] - VALOR.PEON;
  }
  // Un mate que la rueda ya ha resuelto al pasar el turno llega en `caidas`; uno
  // que le llegará más tarde a su bando, no.
  if (caidas.some((c) => !sonAliados(partida, c.bando, partida.turno))
    || dejaEnMate(partida, { pieza, casilla }, tras, caidas)) {
    return Infinity;
  }
  const llegada = piezaEn(tras, casilla);
  if (llegada === null) return ganado;
  // Si `llegada` sigue siendo un peón es que la jugada no ha coronado —si
  // hubiera coronado, `llegada` ya sería la reina de más arriba—, así que
  // avanzarlo sin comer nada también vale más cuanto menos le falte.
  if (comida === null && llegada.tipo === 'PEON') ganado += bonoDeCercania(llegada);
  const alAlcance = alcances === null
    ? quedaAlAlcance(tras, llegada)
    : quedaAlAlcanceTras(tras, llegada, pieza, alcances, comida);
  return alAlcance ? ganado - VALOR[llegada.tipo] : ganado;
}

/**
 * La jugada que hace la CPU con el bando en turno, o `null` si no tiene ninguna.
 *
 * Se queda con la de más puntuación, y entre las empatadas elige con `azar`: en
 * la misma posición no hace siempre lo mismo. `azar` es inyectable para que las
 * pruebas puedan fijarlo y comprobar qué elige.
 *
 * @param {object} partida
 * @param {{ azar?: () => number }} [opciones] un número en [0, 1); por defecto `Math.random`
 * @returns {{ pieza: object, casilla: number } | null}
 */
export function elegirJugada(partida, { azar = Math.random } = {}) {
  const jugadas = jugadasDe(partida);
  if (jugadas.length === 0) return null;
  const alcances = alcancesDeEnemigos(partida, partida.turno);
  // Con jaque mate, cada jugada que se prueba pasa el turno y pregunta las
  // jugadas del siguiente, que necesitan sus alcances. Calculados aquí una sola
  // vez, la partida de después de cada jugada los saca de éstos.
  if (partida.caida === 'JAQUE_MATE') {
    for (const bando of BANDOS) if (sigueJugando(partida, bando)) alcancesDeEnemigos(partida, bando);
  }
  let mejor = -Infinity;
  let empatadas = [];
  for (const jugada of jugadas) {
    const puntos = puntuar(partida, jugada, alcances);
    if (puntos > mejor) {
      mejor = puntos;
      empatadas = [jugada];
    } else if (puntos === mejor) {
      empatadas.push(jugada);
    }
  }
  return empatadas[Math.min(empatadas.length - 1, Math.floor(azar() * empatadas.length))];
}
