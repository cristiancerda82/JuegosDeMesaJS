/**
 * Ajedrez para Cinco Jugadores: cinco bandos de ajedrez clásico sobre un
 * tablero hecho de cinco cuñas fusionadas, generalizando a cinco el mismo
 * mecanismo de "molinete" (pliegue entre secciones) que ya resolvió, con
 * fuente real, el tablero hexagonal de Ajedrez para Tres Jugadores
 * (`ajedrez-tres-jugadores-plano.js`, que esta variante no importa —no hay
 * fuente para este juego, así que es una construcción propia, confirmada con
 * el usuario; ver el `design.md` de este change—.
 *
 * El tablero: cinco secciones de 4 filas × 8 columnas cada una —Blanco, Rojo,
 * Negro, Amarillo, Verde, en rueda—, acomodadas en espiral dentro de un
 * tablero rectangular de 16×16 con un agujero sólido en el medio (columnas
 * 0-11, filas 4-11), con forma de "C": una barra superior completa (Blanco y
 * Rojo), una barra derecha (Negro) y una barra inferior completa (Verde y
 * Amarillo). La fila 3 de cada sección es su propia fila trasera, y la fila 0
 * la más cercana al pliegue. El borde interior (la fila 0) es un pliegue
 * diagonal hacia las dos secciones vecinas en la rueda —misma fórmula que la
 * variante hermana, con aritmética módulo 5 en vez de módulo 3—: el alfil, el
 * componente diagonal de la dama, el caballo y el rey cruzan ahí; la torre y
 * el componente ortogonal de la dama se detienen, como en cualquier borde.
 *
 * A diferencia de la variante hermana, el peón NO tiene ninguna
 * "conexión-puente" en las columnas de dama o de rey: esa regla sale de una
 * cita textual concreta de la fuente de Three-man chess, específica de ese
 * juego; acá no hay ninguna fuente que la pida, así que cualquier peón, en su
 * propia fila 0, tiene como mucho dos capturas cruzadas, nunca tres.
 *
 * `main-plano.js` no tiene ningún gancho para una escena, cámara o buscador
 * de clics propios, así que las 160 casillas en juego se acomodan en un único
 * tablero rectangular de 16×16 con agujeros, reutilizando `scene-plano/escena.js`
 * sin cambiarlo —mismo criterio que la variante hermana—. `crearPartida`,
 * `piezaEn`, `piezasReemplazando`, `piezasSinLaDe`, `siguienteBando` y
 * `jugadasDe` de `plano/partida.js` se reutilizan sin cambios; `reyDe`, de
 * `ajedrez-estandar.js`, también.
 *
 * El peón tiene las reglas completas de ajedrez clásico —doble paso inicial,
 * captura al paso, enroque para el rey— más las especiales de esta variante:
 * al cruzar el pliegue, avanzando o capturando, se transforma en "peón
 * flecha" (mueve como torre, captura en diagonal a un paso, nunca vuelve a su
 * sección de origen). Corona en la fila trasera de cualquiera de las otras
 * cuatro secciones.
 *
 * El final: el primero en dar jaque mate gana, de inmediato. El ahogado no es
 * tablas ni elimina: el bando ahogado pierde su turno hasta recuperar alguna
 * jugada legal, sin que eso lo proteja de un jaque mate mientras tanto.
 *
 * Como `plano/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { mismaCasilla } from '../tablero.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezaEn, piezasReemplazando, piezasSinLaDe, siguienteBando,
} from '../partida.js';
import { reyDe } from './ajedrez-estandar.js';

const ANCHO = 16;
const ALTO = 16;
const BANDOS = Object.freeze(['BLANCO', 'ROJO', 'NEGRO', 'AMARILLO', 'VERDE']);

export const CORONACIONES = Object.freeze(['DAMA', 'TORRE', 'ALFIL', 'CABALLO']);

// ---------------------------------------------------------- molinete: local <-> global
/**
 * Las cinco secciones de 4×8 se acomodan en espiral dentro de un tablero de 16×16, con su fila 0 —el borde del
 * pliegue— pegada al agujero central y su fila 3 —la trasera— en el borde exterior. Ver `design.md`, Decisión 1.
 *
 *   Blanco:   columnas 0-7,   filas 0-3    (barra superior, mitad izquierda)
 *   Rojo:     columnas 8-15,  filas 0-3    (barra superior, mitad derecha)
 *   Negro:    columnas 12-15, filas 4-11   (barra derecha)
 *   Amarillo: columnas 8-15,  filas 12-15  (barra inferior, mitad derecha)
 *   Verde:    columnas 0-7,   filas 12-15  (barra inferior, mitad izquierda)
 *   (agujero: columnas 0-11, filas 4-11)
 */
function aGlobal(bando, filaLocal, columnaLocal) {
  if (bando === 'BLANCO') return { columna: columnaLocal, fila: 3 - filaLocal };
  if (bando === 'ROJO') return { columna: 8 + columnaLocal, fila: 3 - filaLocal };
  if (bando === 'NEGRO') return { columna: 12 + filaLocal, fila: 4 + columnaLocal };
  if (bando === 'AMARILLO') return { columna: 8 + columnaLocal, fila: 12 + filaLocal };
  return { columna: columnaLocal, fila: 12 + filaLocal }; // VERDE
}

/** La sección y la fila/columna locales de una casilla del tablero grande, o `null` si cae en el agujero. */
function aLocal(columna, fila) {
  if (columna >= 0 && columna < 8 && fila >= 0 && fila < 4) {
    return { bando: 'BLANCO', filaLocal: 3 - fila, columnaLocal: columna };
  }
  if (columna >= 8 && columna < 16 && fila >= 0 && fila < 4) {
    return { bando: 'ROJO', filaLocal: 3 - fila, columnaLocal: columna - 8 };
  }
  if (columna >= 12 && columna < 16 && fila >= 4 && fila < 12) {
    return { bando: 'NEGRO', filaLocal: columna - 12, columnaLocal: fila - 4 };
  }
  if (columna >= 8 && columna < 16 && fila >= 12 && fila < 16) {
    return { bando: 'AMARILLO', filaLocal: fila - 12, columnaLocal: columna - 8 };
  }
  if (columna >= 0 && columna < 8 && fila >= 12 && fila < 16) {
    return { bando: 'VERDE', filaLocal: fila - 12, columnaLocal: columna };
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
 * ahí. Misma fórmula que Ajedrez para Tres Jugadores, con aritmética módulo 5 en vez de módulo 3: el flanco de
 * dama (columnas 0-3) da a la sección que juega después; el de rey, a la que jugó antes.
 */
function plegar(bando, excedente, columnaVirtual) {
  const indice = BANDOS.indexOf(bando);
  const destinoIndice = columnaVirtual <= 3 ? (indice + 1) % 5 : (indice + 4) % 5;
  return aGlobal(BANDOS[destinoIndice], excedente - 1, 7 - columnaVirtual);
}

/**
 * La casilla vecina de `(columna, fila)` al moverse `(dFilaLocal, dColumnaLocal)` en coordenadas locales: la
 * misma sección si el destino cae dentro de ella; el pliegue si cae más allá de la fila 0 y el movimiento tiene
 * componente de columna (diagonal o salto de caballo); `null` si cae fuera por cualquier otro borde, o si es
 * puramente ortogonal hacia la fila 0. Copiada sin cambios de forma de la variante hermana.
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

/** Las casillas que alcanza una pieza deslizante, por cada dirección local de partida; sigue cruzando el pliegue tantas veces como haga falta. */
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
 * pliegue; a diferencia de la variante hermana, sin ninguna conexión-puente extra en las columnas de dama o de
 * rey —ver `design.md`, Decisión 3—. La transformación en peón flecha de lo que cruce queda a cargo de
 * `piezasTrasJugada`, más abajo, no de este generador.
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
 * Revisa, después de la jugada de `bandoQueMovio`, a cada uno de los otros cuatro bandos: si alguno ya no tiene
 * ninguna jugada legal y está en jaque, es jaque mate —ahora mismo, sin esperar a que la rueda de turno llegue
 * hasta él—, con el crédito para `bandoQueMovio`, haya pasado por el medio el turno de algún otro bando o no.
 * Con sólo tres bandos, el siguiente en la rueda después de quien movió es, como mucho, a dos pasos de
 * cualquier otro, así que revisar nomás "el siguiente" alcanzaba casi siempre; con cinco, un bando puede quedar
 * en jaque mate a tres pasos de distancia del que dio el mate, y la rueda de turno le daría a dos bandos más un
 * turno entero antes de notar nada —el mismo tipo de bug ya encontrado y corregido en Ajedrez para 4 Jugadores
 * (ver su `design.md`, Decisión 4)—. Por eso esta variante revisa a los cuatro bandos restantes de una, en vez
 * de sólo al siguiente en la rueda.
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
  // Los cinco bandos sin jugadas a la vez: caso de borde que no debería alcanzarse en una partida real (ver
  // `design.md` de la variante hermana); se deja el turno donde arrancó a girar, sin terminar la partida.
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

/** Arma Ajedrez para Cinco Jugadores en su posición inicial. */
export function crearPartida() {
  return { ...crearPartidaGenerica(VARIANTE_AJEDREZ_5_JUGADORES), alPaso: null, coronando: null };
}

/** El único final posible de esta variante es el jaque mate: ver el requirement del final de partida en la spec. */
function motivoDelFinal(partida) {
  return partida.acabada && partida.ganador !== null ? 'jaque mate' : null;
}

export const VARIANTE_AJEDREZ_5_JUGADORES = Object.freeze({
  id: 'AJEDREZ_5_JUGADORES',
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
