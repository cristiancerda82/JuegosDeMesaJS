/**
 * Ajedrez Persa (sub-variante «Celtic Citadel»): un cuadrado de 9×9 —columnas b
 * a j, filas 2 a 10— con cuatro casillas-ciudadela sueltas en las esquinas del
 * cuadrado mayor de 11×11 que las contiene: a1 y k1 para Blancas, a11 y k11
 * para Negras. El resto del anillo exterior de ese cuadrado de 11×11 no existe:
 * se declara con `esAgujero`, el mismo mecanismo que ya usa
 * `ajedrez-circunferencial.js` para su agujero central, y que `plano/tablero.js`,
 * `rayos.js` y `saltos.js` ya respetan en cada paso de cualquier desplazamiento,
 * sin ningún cambio de infraestructura. Una consecuencia directa de esa forma:
 * ninguna pieza que desliza en recta —torre, alfil, dama, o el componente de
 * rayo de la Princesa o la Fortaleza— puede alcanzar una esquina, porque el
 * camino se corta en el anillo que no existe; sólo se entra en diagonal, desde
 * la única casilla del cuadrado interior que la toca (a1 con b2, k1 con j2,
 * a11 con b10, k11 con j10), o de un salto de caballo.
 *
 * Dos piezas no existen en el ajedrez moderno: la **Princesa**, que se mueve
 * como un alfil más un caballo combinados, y la **Fortaleza**, como una torre
 * más un caballo. Se arman concatenando los generadores que ya existen —
 * `casillasDeRayo` con `DIAGONALES` o `RECTAS`, más `casillasDeSalto` con
 * `SALTOS_DE_CABALLO`—, sin ningún generador nuevo.
 *
 * La posición inicial es un espejo vertical exacto —a diferencia de Shatranj,
 * Makruk y Chaturanga, acá el rey y las demás piezas comparten columna entre
 * los dos bandos, sin ningún cruce—: de b a j, torre, caballo, alfil, dama,
 * rey, alfil, Princesa, caballo, torre, con el rey en la columna central. La
 * fuente (persianchess.com) tiene un error de imprenta en su propio texto —dice
 * que la Princesa arranca en g2—, pero el diagrama de la posición inicial la
 * muestra en h2, y es lo que se usa acá.
 *
 * El peón tiene el doble paso y la captura al paso de siempre —a diferencia de
 * Shatranj/Makruk/Chaturanga—, así que reutiliza el generador `PEON` tal cual,
 * sin ningún truco de `seMovio`. La coronación también es la de siempre, con
 * elección entre dama, torre, alfil y caballo —ninguna fuente menciona coronar
 * en Princesa o en Fortaleza—.
 *
 * El enroque es asimétrico —2 casillas hacia la dama, 3 hacia la Princesa—, con
 * las torres en las columnas 1 y 9, no en los extremos del tablero: no encaja
 * con `destinosDeEnroque` ni con `piezasTrasJugada` de `ajedrez-estandar.js`,
 * que asumen torres en columna 0/ancho-1 y un desplazamiento fijo de 2. Por eso
 * este módulo escribe `destinosDeEnroquePersa` y `piezasTrasJugadaPersa`,
 * calcadas en estructura de las del motor estándar pero con esos dos datos
 * propios, y su propia `jugadasLegalesDe`/`sePuede` para usarlas. El resto de
 * las piezas —torre, alfil, dama, caballo, rey de un paso, peón— y `enJaque`,
 * `estaAtacada`, `casillasAmenazadasPor`, `piezaEn` y `coronarPieza` se
 * reutilizan tal cual de `ajedrez-estandar.js`: ninguno depende del enroque.
 *
 * El final tiene una regla propia además de jaque mate y ahogado: si el rey de
 * un bando está en una de las dos esquinas del bando rival —la «ciudadela»—,
 * la partida termina en tablas. Como un rey sólo se mueve una casilla por vez
 * salvo enroque, que nunca termina en una esquina, alcanza con mirar dónde
 * está cada rey ahora mismo, sin ningún caso especial en `jugar`.
 */

import {
  AVANCE, CORONACIONES, PIEZAS as PIEZAS_ESTANDAR, coronarPieza as coronar, crearPartidaEstandar, enJaque,
  enJaqueConPiezas, estaAtacada, piezaEn, piezasTrasJugada,
} from './ajedrez-estandar.js';
import { casillasDeRayo, DIAGONALES, RECTAS } from '../rayos.js';
import { casillasDeSalto, SALTOS_DE_CABALLO } from '../saltos.js';
import { mismaCasilla } from '../tablero.js';
import { jugadasDe, piezasReemplazando, siguienteBando } from '../partida.js';

export { CORONACIONES, coronar, enJaque, piezaEn };

/** El borde del cuadrado de 11×11, salvo las cuatro esquinas exactas —a1, k1, a11, k11—. */
function esAgujero(columna, fila) {
  const enBorde = columna === 0 || columna === 10 || fila === 0 || fila === 10;
  const esEsquina = (columna === 0 || columna === 10) && (fila === 0 || fila === 10);
  return enBorde && !esEsquina;
}

const PIEZAS = Object.freeze({
  TORRE: PIEZAS_ESTANDAR.TORRE,
  ALFIL: PIEZAS_ESTANDAR.ALFIL,
  DAMA: PIEZAS_ESTANDAR.DAMA,
  CABALLO: PIEZAS_ESTANDAR.CABALLO,
  REY: PIEZAS_ESTANDAR.REY,
  PEON: PIEZAS_ESTANDAR.PEON,
  PRINCESA: (c) => [
    ...casillasDeRayo(c.tablero, c.piezaEn, c.origen, DIAGONALES, c.bando),
    ...casillasDeSalto(c.tablero, c.piezaEn, c.origen, SALTOS_DE_CABALLO, c.bando),
  ],
  FORTALEZA: (c) => [
    ...casillasDeRayo(c.tablero, c.piezaEn, c.origen, RECTAS, c.bando),
    ...casillasDeSalto(c.tablero, c.piezaEn, c.origen, SALTOS_DE_CABALLO, c.bando),
  ],
});

// De b a j: torre, caballo, alfil, dama, rey, alfil, Princesa, caballo, torre. El rey queda en la columna
// central (f, columna 5); la dama a su izquierda («lado dama»); la Princesa dos casillas a la derecha del
// rey, con un alfil de por medio («lado Princesa»). Negras es el espejo vertical exacto: misma columna.
const FILA_TRASERA = Object.freeze(['TORRE', 'CABALLO', 'ALFIL', 'DAMA', 'REY', 'ALFIL', 'PRINCESA', 'CABALLO', 'TORRE']);

function filaTraseraDe(bando, fila) {
  return FILA_TRASERA.map((tipo, indice) => ({
    tipo, bando, columna: indice + 1, fila, seMovio: false,
  }));
}
function peonesDe(bando, fila) {
  return Array.from({ length: 9 }, (_, indice) => ({
    tipo: 'PEON', bando, columna: indice + 1, fila, seMovio: false,
  }));
}
function fortalezasDe(bando, fila) {
  return [
    { tipo: 'FORTALEZA', bando, columna: 0, fila, seMovio: false },
    { tipo: 'FORTALEZA', bando, columna: 10, fila, seMovio: false },
  ];
}

const POSICION_INICIAL = Object.freeze([
  ...fortalezasDe('BLANCO', 0), ...filaTraseraDe('BLANCO', 1), ...peonesDe('BLANCO', 2),
  ...peonesDe('NEGRO', 8), ...filaTraseraDe('NEGRO', 9), ...fortalezasDe('NEGRO', 10),
]);

// ----------------------------------------------------------- el enroque asimétrico
/**
 * Los destinos de enroque de `rey`: 2 casillas hacia la torre de la columna 1 (lado de la dama), o 3 hacia
 * la de la columna 9 (lado de la Princesa) —no siempre 2, y las torres no están en las columnas extremas del
 * tablero—, con el mismo resto de condiciones que `destinosDeEnroque` de `ajedrez-estandar.js`: ni el rey ni
 * la torre correspondiente se movieron, las casillas entre los dos están vacías, y ninguna de las que el rey
 * cruza está atacada.
 */
function destinosDeEnroquePersa(partida, rey) {
  if (rey.seMovio || enJaque(partida, rey.bando)) return [];
  const rival = siguienteBando(partida.variante, rey.bando);
  const resultado = [];
  for (const alLadoDeLaPrincesa of [true, false]) {
    const columnaTorre = alLadoDeLaPrincesa ? 9 : 1;
    const distancia = alLadoDeLaPrincesa ? 3 : 2;
    const torre = piezaEn(partida, columnaTorre, rey.fila);
    if (torre === null || torre.tipo !== 'TORRE' || torre.bando !== rey.bando || torre.seMovio) continue;
    const paso = alLadoDeLaPrincesa ? 1 : -1;
    const columnasEntre = [];
    for (let c = rey.columna + paso; c !== columnaTorre; c += paso) columnasEntre.push(c);
    if (!columnasEntre.every((c) => piezaEn(partida, c, rey.fila) === null)) continue;
    const columnasQuePasa = Array.from({ length: distancia }, (_, i) => rey.columna + paso * (i + 1));
    if (columnasQuePasa.every((c) => !estaAtacada(partida, c, rey.fila, rival))) {
      resultado.push({ columna: rey.columna + distancia * paso, fila: rey.fila });
    }
  }
  return resultado;
}

function esEnroquePersa(pieza, destino) {
  return pieza.tipo === 'REY' && Math.abs(destino.columna - pieza.columna) >= 2;
}

/**
 * Las piezas después de mover `pieza` a `destino`: para cualquier jugada que no sea un enroque, delega en
 * `piezasTrasJugada` de `ajedrez-estandar.js` —captura y captura al paso incluidas—; para un enroque, mueve
 * el rey y la torre correspondiente a mano, con las columnas propias de este tablero (1 y 9, no las
 * extremas), porque `piezasTrasJugada` estándar buscaría la torre en la columna equivocada.
 */
function piezasTrasJugadaPersa(partida, pieza, destino) {
  if (!esEnroquePersa(pieza, destino)) return piezasTrasJugada(partida, pieza, destino);
  const alLadoDeLaPrincesa = destino.columna > pieza.columna;
  const columnaTorreOrigen = alLadoDeLaPrincesa ? 9 : 1;
  const columnaTorreDestino = alLadoDeLaPrincesa ? destino.columna - 1 : destino.columna + 1;
  const torre = partida.piezas.find((p) => p.columna === columnaTorreOrigen && p.fila === pieza.fila);
  let piezas = piezasReemplazando(partida.piezas, pieza.id, { columna: destino.columna, fila: destino.fila, seMovio: true });
  piezas = piezasReemplazando(piezas, torre.id, { columna: columnaTorreDestino, fila: pieza.fila, seMovio: true });
  return piezas;
}

/** Las jugadas legales de `pieza`: sus candidatas —más el enroque propio, para el rey—, sin ninguna que deje al propio rey en jaque. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada || partida.coronando !== null) return [];
  const candidatas = [...jugadasDe(partida, pieza)];
  if (pieza.tipo === 'REY') candidatas.push(...destinosDeEnroquePersa(partida, pieza));
  return candidatas.filter((destino) => !enJaqueConPiezas(piezasTrasJugadaPersa(partida, pieza, destino), pieza.bando, partida.variante));
}

/** Si `destino` es una de las jugadas legales de `pieza`. */
export function sePuede(partida, pieza, destino) {
  return jugadasLegalesDe(partida, pieza).some((c) => mismaCasilla(c, destino));
}

// ----------------------------------------------------------------------- el final
const CIUDADELA_RIVAL = Object.freeze({
  BLANCO: Object.freeze([[0, 10], [10, 10]]),
  NEGRO: Object.freeze([[0, 0], [10, 0]]),
});

/** Si el rey de `bando` está en una de las dos esquinas del bando rival —la ciudadela—. */
function reyEnCiudadelaRival(piezas, bando) {
  const rey = piezas.find((p) => p.bando === bando && p.tipo === 'REY');
  return rey !== undefined && CIUDADELA_RIVAL[bando].some(([c, f]) => rey.columna === c && rey.fila === f);
}

/**
 * El final de Ajedrez Persa: si el rey de cualquiera de los dos bandos está en la ciudadela rival, tablas,
 * revisado antes que cualquier otra cosa; si no, jaque mate gana y ahogado es tablas, igual que Ajedrez
 * Clásico.
 */
function condicionDeVictoria(partida) {
  for (const bando of partida.variante.bandos) {
    if (reyEnCiudadelaRival(partida.piezas, bando)) return { acabada: true, ganador: null };
  }
  const bando = partida.turno;
  const tieneJugadas = partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
  if (tieneJugadas) return { acabada: false, ganador: null };
  const rival = siguienteBando(partida.variante, bando);
  return { acabada: true, ganador: enJaque(partida, bando) ? rival : null };
}

export const VARIANTE_AJEDREZ_PERSA = Object.freeze({
  id: 'AJEDREZ_PERSA',
  ancho: 11,
  alto: 11,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  esAgujero,
  condicionDeVictoria,
});

/** Arma Ajedrez Persa en su posición inicial. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_PERSA);
}

// La última fila real para coronar es la 9 o la 1 —el borde del cuadrado interior, donde arranca la fila
// trasera del rival—, no la 10 ni la 0: esas son las filas de las esquinas-ciudadela, casi todas agujero, y
// un peón nunca llega más allá de la 9/1 porque el resto de su columna en esa fila no existe.
function ultimaFilaDe(bando) {
  return AVANCE[bando] === 1 ? 9 : 1;
}

/**
 * Mueve `pieza` a `destino`: arma `alPaso` para la captura al paso siguiente, deja `coronando` puesto si un
 * peón llega a la última fila del rival —sin elegir todavía—, y si no, pasa el turno y evalúa
 * `condicionDeVictoria`. La columna del rey no dice si moverse dos o tres casillas fue un enroque válido —eso
 * ya lo filtró `jugadasLegalesDe`—, así que alcanza con reconocerlo por la distancia, como en
 * `piezasTrasJugadaPersa`.
 */
export function jugar(partida, pieza, destino) {
  const alPasoTrasEsteMovimiento = pieza.tipo === 'PEON' && Math.abs(destino.fila - pieza.fila) === 2
    ? { columna: pieza.columna, fila: (pieza.fila + destino.fila) / 2 }
    : null;
  const piezas = piezasTrasJugadaPersa(partida, pieza, destino);
  if (pieza.tipo === 'PEON' && destino.fila === ultimaFilaDe(pieza.bando)) {
    return {
      ...partida, piezas, alPaso: null, coronando: piezas.find((p) => p.id === pieza.id),
    };
  }
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = {
    ...partida, piezas, alPaso: alPasoTrasEsteMovimiento, coronando: null, turno,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}
