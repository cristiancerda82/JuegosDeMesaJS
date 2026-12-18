/**
 * Ajedrez Periférico para Cuatro Jugadores: cuatro bandos de ajedrez clásico
 * sobre un tablero hecho de cuatro cuñas fusionadas en pinwheel, generalizando
 * a cuatro el mismo mecanismo de "molinete" que ya resolvió, con fuente real,
 * el tablero hexagonal de Ajedrez para Tres Jugadores (`ajedrez-tres-jugadores-plano.js`)
 * y, sin fuente, el de Ajedrez para Cinco Jugadores (`ajedrez-5-jugadores.js`)
 * —ninguna de las dos se importa acá; ver el `design.md` de este change—.
 *
 * El catálogo no da ninguna fuente externa completa: "Four Circular Chess"
 * (greenchess.net), lo más parecido por nombre y forma de anillo, es un juego
 * por equipos con aliados enfrentados, una estructura que este catálogo no
 * menciona. Pero la restricción que sí pide —"sólo puede interactuar con los
 * dos jugadores a sus costados"— sale sola, por aritmética modular, de
 * generalizar a cuatro bandos la misma fórmula de pliegue ya probada: conecta
 * cada sección sólo con la anterior y la siguiente en la rueda, nunca con la
 * opuesta, y ninguna pieza cruza el pliegue dos veces en una sola jugada (ver
 * `design.md`, Decisión 1).
 *
 * El tablero: cuatro secciones de 4×8 —Amarillo, Azul, Rojo, Verde, en
 * rueda—, acomodadas en un pinwheel de verdad dentro de un tablero de 12×12
 * con un agujero central de 4×4: dos brazos horizontales (Azul arriba, Verde
 * abajo) y dos verticales (Amarillo a la izquierda, Rojo a la derecha). La
 * fila 3 de cada sección
 * es su propia fila trasera, la fila 0 la más cercana al pliegue.
 *
 * Sin conexión-puente en el peón —sin fuente que la pida, mismo criterio que
 * Ajedrez para Cinco Jugadores—. El peón que cruza se transforma en "peón
 * flecha" (mueve como torre, captura en diagonal a un paso, nunca vuelve a su
 * sección de origen). El final: el primero en dar jaque mate gana, de
 * inmediato, revisando a los tres bandos restantes de una sola vez para no
 * perder el crédito de un mate dado a dos pasos de distancia en la rueda de
 * turno —mismo criterio que la Decisión 5 de Ajedrez para Cinco Jugadores—.
 * El ahogado no es tablas ni elimina: pierde el turno hasta recuperar alguna
 * jugada legal.
 *
 * Como `plano/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { mismaCasilla } from '../tablero.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezaEn, piezasReemplazando, piezasSinLaDe, siguienteBando,
} from '../partida.js';
import { reyDe } from './ajedrez-estandar.js';

const ANCHO = 12;
const ALTO = 12;
const BANDOS = Object.freeze(['AMARILLO', 'AZUL', 'ROJO', 'VERDE']);

export const CORONACIONES = Object.freeze(['DAMA', 'TORRE', 'ALFIL', 'CABALLO']);

// ---------------------------------------------------------- molinete: local <-> global
/**
 * Las cuatro secciones de 4×8 se acomodan en un pinwheel de verdad dentro de un tablero de 12×12: ocho bloques
 * de 4×4 en el perímetro de una grilla de 3×3 bloques, con el bloque central como único agujero. Ver
 * `design.md`, Decisión 2.
 *
 *   Azul (arriba):     columnas 0-7,  filas 0-3    (brazo horizontal)
 *   Rojo (derecha):    columnas 8-11, filas 0-7    (brazo vertical)
 *   Verde (abajo):     columnas 4-11, filas 8-11   (brazo horizontal)
 *   Amarillo (izquierda): columnas 0-3, filas 4-11 (brazo vertical)
 *   (agujero: columnas 4-7, filas 4-7)
 */
function aGlobal(bando, filaLocal, columnaLocal) {
  if (bando === 'AZUL') return { columna: columnaLocal, fila: 3 - filaLocal };
  if (bando === 'ROJO') return { columna: 8 + filaLocal, fila: columnaLocal };
  if (bando === 'VERDE') return { columna: 4 + columnaLocal, fila: 8 + filaLocal };
  return { columna: 3 - filaLocal, fila: 4 + columnaLocal }; // AMARILLO
}

/** La sección y la fila/columna locales de una casilla del tablero grande, o `null` si cae en el agujero. */
function aLocal(columna, fila) {
  if (columna >= 0 && columna < 8 && fila >= 0 && fila < 4) {
    return { bando: 'AZUL', filaLocal: 3 - fila, columnaLocal: columna };
  }
  if (columna >= 8 && columna < 12 && fila >= 0 && fila < 8) {
    return { bando: 'ROJO', filaLocal: columna - 8, columnaLocal: fila };
  }
  if (columna >= 4 && columna < 12 && fila >= 8 && fila < 12) {
    return { bando: 'VERDE', filaLocal: fila - 8, columnaLocal: columna - 4 };
  }
  if (columna >= 0 && columna < 4 && fila >= 4 && fila < 12) {
    return { bando: 'AMARILLO', filaLocal: 3 - columna, columnaLocal: fila - 4 };
  }
  return null;
}

function esAgujero(columna, fila) {
  return aLocal(columna, fila) === null;
}

// -------------------------------------------------------------------- el pliegue
/**
 * El destino de cruzar el pliegue desde `bando`, con `excedente` filas de más allá de la fila 0 (k ≥ 1) y
 * `columnaVirtual` (0..7) la columna a la que hubiera llegado el movimiento o salto de no plegarse el tablero
 * ahí. Misma fórmula que las variantes hermanas, con aritmética módulo 4: nunca produce la sección opuesta
 * —`(indice + 2) % 4`—, sólo la anterior o la siguiente (ver `design.md`, Decisión 1).
 */
function plegar(bando, excedente, columnaVirtual) {
  const indice = BANDOS.indexOf(bando);
  const destinoIndice = columnaVirtual <= 3 ? (indice + 3) % 4 : (indice + 1) % 4;
  return aGlobal(BANDOS[destinoIndice], excedente - 1, 7 - columnaVirtual);
}

/**
 * La casilla vecina de `(columna, fila)` al moverse `(dFilaLocal, dColumnaLocal)` en coordenadas locales: la
 * misma sección si el destino cae dentro de ella; el pliegue si cae más allá de la fila 0 y el movimiento tiene
 * componente de columna (diagonal o salto de caballo); `null` si cae fuera por cualquier otro borde, o si es
 * puramente ortogonal hacia la fila 0. Copiada sin cambios de forma de las variantes hermanas.
 */
function vecina(columna, fila, dFilaLocal, dColumnaLocal) {
  const { bando, filaLocal, columnaLocal } = aLocal(columna, fila);
  const columnaNueva = columnaLocal + dColumnaLocal;
  const filaNueva = filaLocal + dFilaLocal;
  if (columnaNueva < 0 || columnaNueva > 7 || filaNueva > 3) return null;
  if (filaNueva >= 0) return { ...aGlobal(bando, filaNueva, columnaNueva), dFilaLocal, dColumnaLocal };
  if (dColumnaLocal === 0) return null;
  const destino = plegar(bando, -filaNueva, columnaNueva);
  return { ...destino, dFilaLocal: -dFilaLocal, dColumnaLocal: -dColumnaLocal };
}

// ------------------------------------------------------------------------ piezas
const RECTAS_LOCALES = Object.freeze([
  Object.freeze([1, 0]), Object.freeze([-1, 0]), Object.freeze([0, 1]), Object.freeze([0, -1]),
]);
const DIAGONALES_LOCALES = Object.freeze([
  Object.freeze([1, 1]), Object.freeze([1, -1]), Object.freeze([-1, 1]), Object.freeze([-1, -1]),
]);
const RECTAS_Y_DIAGONALES_LOCALES = Object.freeze([...RECTAS_LOCALES, ...DIAGONALES_LOCALES]);
/** Los ocho desplazamientos (2,1): el caballo los aplica completos, de un saque, nunca como una secuencia de pasos más chicos. */
const SALTOS_DE_CABALLO_LOCALES = Object.freeze([
  Object.freeze([1, 2]), Object.freeze([1, -2]), Object.freeze([-1, 2]), Object.freeze([-1, -2]),
  Object.freeze([2, 1]), Object.freeze([2, -1]), Object.freeze([-2, 1]), Object.freeze([-2, -1]),
]);

/** Las casillas que alcanza una pieza deslizante, por cada dirección local de partida; sigue cruzando el pliegue tantas veces como haga falta —en la práctica, una sola, por la inversión de dirección al cruzar—. */
function deslizar(piezaEnTablero, origen, bando, direccionesLocales) {
  const resultado = [];
  for (const [dFilaLocal, dColumnaLocal] of direccionesLocales) {
    let paso = vecina(origen.columna, origen.fila, dFilaLocal, dColumnaLocal);
    while (paso !== null) {
      const ocupante = piezaEnTablero(paso.columna, paso.fila);
      if (ocupante !== null) {
        if (ocupante.bando !== bando) resultado.push({ columna: paso.columna, fila: paso.fila });
        break;
      }
      resultado.push({ columna: paso.columna, fila: paso.fila });
      paso = vecina(paso.columna, paso.fila, paso.dFilaLocal, paso.dColumnaLocal);
    }
  }
  return resultado;
}

/** Las casillas que alcanza un salto de un solo paso (caballo, rey), sin deslizarse más allá. */
function saltar(piezaEnTablero, origen, bando, desplazamientosLocales) {
  const resultado = [];
  for (const [dFilaLocal, dColumnaLocal] of desplazamientosLocales) {
    const destino = vecina(origen.columna, origen.fila, dFilaLocal, dColumnaLocal);
    if (destino === null) continue;
    const ocupante = piezaEnTablero(destino.columna, destino.fila);
    if (ocupante === null || ocupante.bando !== bando) resultado.push({ columna: destino.columna, fila: destino.fila });
  }
  return resultado;
}

function torre(c) {
  return deslizar(c.piezaEn, c.origen, c.bando, RECTAS_LOCALES);
}
function alfil(c) {
  return deslizar(c.piezaEn, c.origen, c.bando, DIAGONALES_LOCALES);
}
function dama(c) {
  return deslizar(c.piezaEn, c.origen, c.bando, RECTAS_Y_DIAGONALES_LOCALES);
}
function caballo(c) {
  return saltar(c.piezaEn, c.origen, c.bando, SALTOS_DE_CABALLO_LOCALES);
}
/** El rey: el paso de siempre. El enroque se agrega aparte, en `jugadasLegalesDe` (necesita mirar jaque). */
function rey(c) {
  return saltar(c.piezaEn, c.origen, c.bando, RECTAS_Y_DIAGONALES_LOCALES);
}

/**
 * El peón: dentro de su propia sección, ajedrez clásico completo —avance, doble paso inicial, capturas
 * diagonales, captura al paso—. En su propia fila 0, tanto el avance como las capturas cruzan siempre el
 * pliegue, sin ninguna conexión-puente extra —ver `design.md`—. La transformación en peón flecha de lo que
 * cruce queda a cargo de `piezasTrasJugada`, más abajo, no de este generador.
 */
function peon(c) {
  const { columna, fila } = c.origen;
  const { bando: seccion, filaLocal, columnaLocal } = aLocal(columna, fila);
  const resultado = [];
  if (filaLocal > 0) {
    const unPaso = vecina(columna, fila, -1, 0);
    if (c.piezaEn(unPaso.columna, unPaso.fila) === null) {
      resultado.push({ columna: unPaso.columna, fila: unPaso.fila });
      if (!c.pieza.seMovio && filaLocal === 2) {
        const dosPasos = vecina(unPaso.columna, unPaso.fila, unPaso.dFilaLocal, unPaso.dColumnaLocal);
        if (dosPasos !== null && c.piezaEn(dosPasos.columna, dosPasos.fila) === null) {
          resultado.push({ columna: dosPasos.columna, fila: dosPasos.fila });
        }
      }
    }
    for (const dColumnaLocal of [-1, 1]) {
      const diagonal = vecina(columna, fila, -1, dColumnaLocal);
      if (diagonal === null) continue;
      const ocupante = c.piezaEn(diagonal.columna, diagonal.fila);
      if (ocupante !== null && ocupante.bando !== c.bando) resultado.push({ columna: diagonal.columna, fila: diagonal.fila });
      else if (c.partida.alPaso !== null && mismaCasilla(c.partida.alPaso, diagonal)) resultado.push({ columna: diagonal.columna, fila: diagonal.fila });
    }
    return resultado;
  }
  const avance = plegar(seccion, 1, columnaLocal);
  if (c.piezaEn(avance.columna, avance.fila) === null) resultado.push(avance);
  const capturasPosibles = [];
  if (columnaLocal - 1 >= 0) capturasPosibles.push(plegar(seccion, 1, columnaLocal - 1));
  if (columnaLocal + 1 <= 7) capturasPosibles.push(plegar(seccion, 1, columnaLocal + 1));
  for (const destino of capturasPosibles) {
    const ocupante = c.piezaEn(destino.columna, destino.fila);
    if (ocupante !== null && ocupante.bando !== c.bando) resultado.push(destino);
  }
  return resultado;
}

/**
 * El peón flecha: se mueve como una torre clásica, captura dando un paso en cualquiera de las cuatro
 * diagonales, y nunca entra —ni moviéndose ni capturando— a la sección de su propio bando, la que fue su
 * sección de origen como peón.
 */
function peonFlecha(c) {
  const resultado = deslizar(c.piezaEn, c.origen, c.bando, RECTAS_LOCALES)
    .filter((destino) => aLocal(destino.columna, destino.fila).bando !== c.bando);
  for (const [dFilaLocal, dColumnaLocal] of DIAGONALES_LOCALES) {
    const destino = vecina(c.origen.columna, c.origen.fila, dFilaLocal, dColumnaLocal);
    if (destino === null) continue;
    if (aLocal(destino.columna, destino.fila).bando === c.bando) continue;
    const ocupante = c.piezaEn(destino.columna, destino.fila);
    if (ocupante !== null && ocupante.bando !== c.bando) resultado.push({ columna: destino.columna, fila: destino.fila });
  }
  return resultado;
}

const PIEZAS = Object.freeze({
  TORRE: torre, ALFIL: alfil, DAMA: dama, CABALLO: caballo, REY: rey, PEON: peon, PEON_FLECHA: peonFlecha,
});

// ------------------------------------------------------------------- amenazas
/** Las casillas diagonales que un peón amenaza, haya o no algo en ellas: lo que hace falta para el jaque. */
function amenazaDePeon(pieza) {
  const { bando, filaLocal, columnaLocal } = aLocal(pieza.columna, pieza.fila);
  if (filaLocal > 0) {
    return [-1, 1]
      .map((dColumnaLocal) => vecina(pieza.columna, pieza.fila, -1, dColumnaLocal))
      .filter((destino) => destino !== null)
      .map(({ columna, fila }) => ({ columna, fila }));
  }
  const resultado = [];
  if (columnaLocal - 1 >= 0) resultado.push(plegar(bando, 1, columnaLocal - 1));
  if (columnaLocal + 1 <= 7) resultado.push(plegar(bando, 1, columnaLocal + 1));
  return resultado;
}

/** Las casillas diagonales que un peón flecha amenaza: sus cuatro capturas posibles, haya o no algo ahí. */
function amenazaDePeonFlecha(pieza) {
  return DIAGONALES_LOCALES
    .map(([dFilaLocal, dColumnaLocal]) => vecina(pieza.columna, pieza.fila, dFilaLocal, dColumnaLocal))
    .filter((destino) => destino !== null && aLocal(destino.columna, destino.fila).bando !== pieza.bando)
    .map(({ columna, fila }) => ({ columna, fila }));
}

/** Lo que amenaza una pieza: igual que sus jugadas, salvo el peón y el peón flecha, que amenazan en diagonal aunque esté vacía. */
function casillasAmenazadasPor(partida, pieza) {
  if (pieza.tipo === 'PEON') return amenazaDePeon(pieza);
  if (pieza.tipo === 'PEON_FLECHA') return amenazaDePeonFlecha(pieza);
  return jugadasDe(partida, pieza);
}

function estaAtacada(partida, columna, fila, porBandoDistintoDe) {
  return partida.piezas.some((pieza) => pieza.bando !== porBandoDistintoDe
    && casillasAmenazadasPor(partida, pieza).some((c) => c.columna === columna && c.fila === fila));
}

function enJaqueConPiezas(piezas, bando, variante) {
  const rival = reyDe(piezas, bando);
  if (rival === null) return false;
  const partidaMinima = { variante, piezas, alPaso: null };
  return piezas.some((pieza) => pieza.bando !== bando
    && casillasAmenazadasPor(partidaMinima, pieza).some((c) => c.columna === rival.columna && c.fila === rival.fila));
}

export function enJaque(partida, bando) {
  return enJaqueConPiezas(partida.piezas, bando, partida.variante);
}

// -------------------------------------------------------------- posición inicial
const ORDEN_PRIMERA_FILA = Object.freeze(['TORRE', 'CABALLO', 'ALFIL', 'DAMA', 'REY', 'ALFIL', 'CABALLO', 'TORRE']);

function filaBaseDe(bando) {
  return ORDEN_PRIMERA_FILA.map((tipo, columnaLocal) => ({
    tipo, bando, ...aGlobal(bando, 3, columnaLocal), seMovio: false,
  }));
}
function filaDePeonesDe(bando) {
  return Array.from({ length: 8 }, (_, columnaLocal) => ({
    tipo: 'PEON', bando, ...aGlobal(bando, 2, columnaLocal), seMovio: false,
  }));
}

const POSICION_INICIAL = Object.freeze(
  BANDOS.flatMap((bando) => [...filaBaseDe(bando), ...filaDePeonesDe(bando)]),
);

// -------------------------------------------------------------------- jugar
function esDoblePaso(origen, destino) {
  const o = aLocal(origen.columna, origen.fila);
  const d = aLocal(destino.columna, destino.fila);
  return o.bando === d.bando && o.columnaLocal === d.columnaLocal && Math.abs(o.filaLocal - d.filaLocal) === 2;
}
function casillaAlPaso(origen, destino) {
  const o = aLocal(origen.columna, origen.fila);
  const d = aLocal(destino.columna, destino.fila);
  return aGlobal(o.bando, (o.filaLocal + d.filaLocal) / 2, o.columnaLocal);
}

function esEnroque(pieza, destino) {
  if (pieza.tipo !== 'REY') return false;
  const o = aLocal(pieza.columna, pieza.fila);
  const d = aLocal(destino.columna, destino.fila);
  return o.bando === d.bando && Math.abs(d.columnaLocal - o.columnaLocal) === 2;
}

/** La casilla que cruzó, dejó vacía su destino y por lo tanto es una captura al paso: la columna local cambió sin que hubiera nada ahí. */
function esCapturaAlPaso(pieza, destino, piezaEnDestino) {
  if (pieza.tipo !== 'PEON' || piezaEnDestino !== null) return false;
  const o = aLocal(pieza.columna, pieza.fila);
  const d = aLocal(destino.columna, destino.fila);
  return o.bando === d.bando && o.columnaLocal !== d.columnaLocal;
}

/** Las piezas después de mover `pieza` a `destino`: captura, al paso, enroque y transformación en peón flecha incluidos. */
function piezasTrasJugada(partida, pieza, destino) {
  const piezaEnDestino = piezaEn(partida, destino.columna, destino.fila);
  let piezas = piezasSinLaDe(partida.piezas, destino.columna, destino.fila);
  if (esCapturaAlPaso(pieza, destino, piezaEnDestino)) {
    const o = aLocal(pieza.columna, pieza.fila);
    const d = aLocal(destino.columna, destino.fila);
    const { columna, fila } = aGlobal(o.bando, o.filaLocal, d.columnaLocal);
    piezas = piezasSinLaDe(piezas, columna, fila);
  }
  let tipo = pieza.tipo;
  if (pieza.tipo === 'PEON') {
    const o = aLocal(pieza.columna, pieza.fila);
    const d = aLocal(destino.columna, destino.fila);
    if (o.bando !== d.bando) tipo = 'PEON_FLECHA';
  }
  piezas = piezasReemplazando(piezas, pieza.id, {
    columna: destino.columna, fila: destino.fila, seMovio: true, tipo,
  });
  if (esEnroque(pieza, destino)) {
    const o = aLocal(pieza.columna, pieza.fila);
    const d = aLocal(destino.columna, destino.fila);
    const alLadoDelRey = d.columnaLocal > o.columnaLocal;
    const { columna: ctOrigen, fila: ftOrigen } = aGlobal(o.bando, 3, alLadoDelRey ? 7 : 0);
    const torreDelEnroque = piezaEn(partida, ctOrigen, ftOrigen);
    if (torreDelEnroque !== null) {
      const { columna: ctDestino, fila: ftDestino } = aGlobal(o.bando, 3, alLadoDelRey ? d.columnaLocal - 1 : d.columnaLocal + 1);
      piezas = piezasReemplazando(piezas, torreDelEnroque.id, { columna: ctDestino, fila: ftDestino, seMovio: true });
    }
  }
  return piezas;
}

/** Si corona: una pieza de tipo PEON o PEON_FLECHA que llega a la fila 3 de una sección que no es la del propio bando. */
function corona(bando, tipoTrasMover, destino) {
  if (tipoTrasMover !== 'PEON' && tipoTrasMover !== 'PEON_FLECHA') return false;
  const { bando: seccion, filaLocal } = aLocal(destino.columna, destino.fila);
  return filaLocal === 3 && seccion !== bando;
}

function destinosDeEnroque(partida, rey_) {
  if (rey_.seMovio || enJaque(partida, rey_.bando)) return [];
  const resultado = [];
  for (const alLadoDelRey of [true, false]) {
    const columnaTorreLocal = alLadoDelRey ? 7 : 0;
    const { columna: ct, fila: ft } = aGlobal(rey_.bando, 3, columnaTorreLocal);
    const torre_ = piezaEn(partida, ct, ft);
    if (torre_ === null || torre_.tipo !== 'TORRE' || torre_.bando !== rey_.bando || torre_.seMovio) continue;
    const paso = alLadoDelRey ? 1 : -1;
    const columnasEntreLocal = [];
    for (let c = 4 + paso; c !== columnaTorreLocal; c += paso) columnasEntreLocal.push(c);
    const vacias = columnasEntreLocal.every((c) => {
      const { columna, fila } = aGlobal(rey_.bando, 3, c);
      return piezaEn(partida, columna, fila) === null;
    });
    if (!vacias) continue;
    const columnasQuePasaLocal = [4 + paso, 4 + 2 * paso];
    const libre = columnasQuePasaLocal.every((c) => {
      const { columna, fila } = aGlobal(rey_.bando, 3, c);
      return !estaAtacada(partida, columna, fila, rey_.bando);
    });
    if (libre) resultado.push(aGlobal(rey_.bando, 3, 4 + 2 * paso));
  }
  return resultado;
}

/** Las jugadas legales de `pieza`: sus candidatas, sin ninguna que deje al propio rey en jaque. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada || partida.coronando !== null) return [];
  const candidatas = [...jugadasDe(partida, pieza)];
  if (pieza.tipo === 'REY') candidatas.push(...destinosDeEnroque(partida, pieza));
  return candidatas.filter((destino) => !enJaqueConPiezas(piezasTrasJugada(partida, pieza, destino), pieza.bando, partida.variante));
}

export function sePuede(partida, pieza, destino) {
  return jugadasLegalesDe(partida, pieza).some((c) => mismaCasilla(c, destino));
}

function tieneJugadas(partida, bando) {
  return partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
}

/**
 * Revisa, después de la jugada de `bandoQueMovio`, a cada uno de los otros tres bandos: si alguno ya no tiene
 * ninguna jugada legal y está en jaque, es jaque mate —ahora mismo, sin esperar a que la rueda de turno llegue
 * hasta él—, con el crédito para `bandoQueMovio`. Mismo criterio que Ajedrez para Cinco Jugadores, Decisión 5 de
 * su `design.md`: revisar sólo "el siguiente en la rueda" puede perder el crédito de un mate dado a dos pasos de
 * distancia.
 */
function hayJaqueMate(partida, bandoQueMovio) {
  for (const candidato of BANDOS) {
    if (candidato === bandoQueMovio) continue;
    if (!tieneJugadas(partida, candidato) && enJaqueConPiezas(partida.piezas, candidato, partida.variante)) {
      return candidato;
    }
  }
  return null;
}

/**
 * Avanza el turno desde `partida.turno` —quien acaba de jugar—: si algún otro bando quedó en jaque mate por esa
 * jugada, termina la partida ahí mismo, con su victoria. Si no, pasa al próximo bando con alguna jugada legal,
 * saltando a los que estén ahogados sin terminar la partida.
 */
function avanzarTurno(partida) {
  const bandoQueMovio = partida.turno;
  const mateado = hayJaqueMate(partida, bandoQueMovio);
  if (mateado !== null) return { turno: mateado, acabada: true, ganador: bandoQueMovio };
  let turno = siguienteBando(partida.variante, bandoQueMovio);
  for (let vueltas = 0; vueltas < BANDOS.length; vueltas += 1) {
    if (tieneJugadas(partida, turno)) return { turno, acabada: false, ganador: null };
    turno = siguienteBando(partida.variante, turno);
  }
  // Los cuatro bandos sin jugadas a la vez: caso de borde que no debería alcanzarse en una partida real (ver
  // `design.md` de Ajedrez para Tres Jugadores); se deja el turno donde arrancó a girar, sin terminar la partida.
  return { turno, acabada: false, ganador: null };
}

export function jugar(partida, pieza, destino) {
  const piezas = piezasTrasJugada(partida, pieza, destino);
  const piezaMovida = piezas.find((p) => p.id === pieza.id);
  const alPaso = pieza.tipo === 'PEON' && esDoblePaso(pieza, destino)
    ? casillaAlPaso(pieza, destino) : null;
  if (corona(pieza.bando, piezaMovida.tipo, destino)) {
    return {
      ...partida, piezas, alPaso: null, coronando: piezaMovida,
    };
  }
  const provisional = {
    ...partida, piezas, alPaso, coronando: null,
  };
  const { turno, acabada, ganador } = avanzarTurno(provisional);
  return {
    ...provisional, turno, acabada, ganador,
  };
}

export function coronar(partida, tipo) {
  const piezas = piezasReemplazando(partida.piezas, partida.coronando.id, { tipo });
  const provisional = { ...partida, piezas, coronando: null };
  const { turno, acabada, ganador } = avanzarTurno(provisional);
  return {
    ...provisional, turno, acabada, ganador,
  };
}

/** Arma Ajedrez Periférico para Cuatro Jugadores en su posición inicial. */
export function crearPartida() {
  return { ...crearPartidaGenerica(VARIANTE_AJEDREZ_PERIFERICO_4_JUGADORES), alPaso: null, coronando: null };
}

/** El único final posible de esta variante es el jaque mate: ver el requirement del final de partida en la spec. */
function motivoDelFinal(partida) {
  return partida.acabada && partida.ganador !== null ? 'jaque mate' : null;
}

export const VARIANTE_AJEDREZ_PERIFERICO_4_JUGADORES = Object.freeze({
  id: 'AJEDREZ_PERIFERICO_4_JUGADORES',
  ancho: ANCHO,
  alto: ALTO,
  esAgujero,
  bandos: BANDOS,
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  // El final de esta variante se resuelve en `jugar`/`coronar`, antes del camino genérico: nunca se llama.
  condicionDeVictoria: () => ({ acabada: false, ganador: null }),
  motivoDelFinal,
});

export { piezaEn } from '../partida.js';
