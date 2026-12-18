/**
 * Chaturaji: el ajedrez de cuatro jugadores más antiguo documentado (Al-Biruni,
 * c. 1030). Tablero liso de 8×8 con cuatro ejércitos —Amarillo, Azul, Rojo,
 * Verde— en un arreglo de molinete, cada uno en un rectángulo de 2×4 en su
 * propia esquina, moviendo en ese orden, en el sentido de las agujas del reloj.
 *
 * Sin jaque ni jaque mate: el rey se captura como cualquier otra pieza —de
 * hecho, esto simplifica el motor respecto de toda variante anterior, porque
 * `jugadasLegalesDe` no necesita ningún filtro de seguridad—. En su lugar, cada
 * turno se tiran dos dados que restringen qué TIPO de pieza se puede mover, con
 * hasta dos jugadas por turno —una por cada dado, la misma pieza o dos
 * distintas—, pudiendo saltearse una o las dos. El objetivo es acumular puntos
 * por captura, con un bono si un jugador captura los tres reyes rivales
 * manteniendo el propio.
 *
 * Sólo dos tipos de pieza son enteramente nuevos —el rey y el elefante, porque
 * valen puntos distintos de `REY`/`ELEFANTE` de las demás variantes, aunque
 * compartan su silueta—; el caballo y el peón reutilizan `CABALLO` y `PEON`
 * tal cual, mismo valor y misma silueta. El barco (`BARCO`) no tiene
 * equivalente en ningún otro lado: salta dos casillas en diagonal sin mirar la
 * casilla intermedia, y su «bote triunfante» —cuatro barcos en un cuadrado de
 * 2×2 capturan a los otros tres de un saque— es la única captura múltiple de
 * todo el catálogo.
 *
 * El sinhasana —mover el rey a la casilla original del rey del propio
 * aliado da el control del ejército aliado entero— se guarda en la propia
 * `partida`, como un mapa bando→bando de quién controla a quién
 * (`controlDe`): no reetiqueta ninguna pieza, sólo cambia quién decide.
 * `main-plano.js` lo usa para saber, en cada turno, si el humano que eligió
 * ese bando (o la CPU) es realmente quien tiene que jugarlo.
 */

import { dentroDelTablero } from '../tablero.js';
import { casillasDeRayo, RECTAS } from '../rayos.js';
import { casillasDeSalto, PASOS_DE_REY, SALTOS_DE_CABALLO } from '../saltos.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezasReemplazando, piezasSinLaDe, siguienteBando,
} from '../partida.js';

const ANCHO = 8;
const ALTO = 8;
const BANDOS = Object.freeze(['AMARILLO', 'AZUL', 'ROJO', 'VERDE']);

/** El aliado de cada bando: la esquina diagonalmente opuesta del molinete. */
const ALIADO = Object.freeze({
  AMARILLO: 'ROJO', ROJO: 'AMARILLO', AZUL: 'VERDE', VERDE: 'AZUL',
});

/** Dónde arranca el rey de cada bando: la casilla de su propio trono, para el sinhasana y la coronación. */
const REY_ORIGEN = Object.freeze({
  AMARILLO: Object.freeze({ columna: 0, fila: 4 }),
  AZUL: Object.freeze({ columna: 4, fila: 7 }),
  ROJO: Object.freeze({ columna: 7, fila: 3 }),
  VERDE: Object.freeze({ columna: 3, fila: 0 }),
});

// ------------------------------------------------------------ posición inicial
// La del diagrama de la fuente, con la fila 0 en la fila 1 del tablero: Amarillo en a5-a8 (oeste), Azul en
// e8-h8 (norte), Rojo en h1-h4 (este) y Verde en a1-d1 (sur). Así la rueda Amarillo→Azul→Rojo→Verde gira en el
// sentido de las agujas del reloj, como manda la fuente; con el molinete reflejado giraría al revés.
function piezasDeAmarillo() {
  return [
    { tipo: 'BARCO', bando: 'AMARILLO', columna: 0, fila: 7 },
    { tipo: 'CABALLO', bando: 'AMARILLO', columna: 0, fila: 6 },
    { tipo: 'ELEFANTE_CHATURAJI', bando: 'AMARILLO', columna: 0, fila: 5 },
    { tipo: 'REY_CHATURAJI', bando: 'AMARILLO', columna: 0, fila: 4 },
    { tipo: 'PEON', bando: 'AMARILLO', columna: 1, fila: 7 },
    { tipo: 'PEON', bando: 'AMARILLO', columna: 1, fila: 6 },
    { tipo: 'PEON', bando: 'AMARILLO', columna: 1, fila: 5 },
    { tipo: 'PEON', bando: 'AMARILLO', columna: 1, fila: 4 },
  ];
}
function piezasDeAzul() {
  return [
    { tipo: 'REY_CHATURAJI', bando: 'AZUL', columna: 4, fila: 7 },
    { tipo: 'ELEFANTE_CHATURAJI', bando: 'AZUL', columna: 5, fila: 7 },
    { tipo: 'CABALLO', bando: 'AZUL', columna: 6, fila: 7 },
    { tipo: 'BARCO', bando: 'AZUL', columna: 7, fila: 7 },
    { tipo: 'PEON', bando: 'AZUL', columna: 4, fila: 6 },
    { tipo: 'PEON', bando: 'AZUL', columna: 5, fila: 6 },
    { tipo: 'PEON', bando: 'AZUL', columna: 6, fila: 6 },
    { tipo: 'PEON', bando: 'AZUL', columna: 7, fila: 6 },
  ];
}
function piezasDeRojo() {
  return [
    { tipo: 'REY_CHATURAJI', bando: 'ROJO', columna: 7, fila: 3 },
    { tipo: 'ELEFANTE_CHATURAJI', bando: 'ROJO', columna: 7, fila: 2 },
    { tipo: 'CABALLO', bando: 'ROJO', columna: 7, fila: 1 },
    { tipo: 'BARCO', bando: 'ROJO', columna: 7, fila: 0 },
    { tipo: 'PEON', bando: 'ROJO', columna: 6, fila: 3 },
    { tipo: 'PEON', bando: 'ROJO', columna: 6, fila: 2 },
    { tipo: 'PEON', bando: 'ROJO', columna: 6, fila: 1 },
    { tipo: 'PEON', bando: 'ROJO', columna: 6, fila: 0 },
  ];
}
function piezasDeVerde() {
  return [
    { tipo: 'BARCO', bando: 'VERDE', columna: 0, fila: 0 },
    { tipo: 'CABALLO', bando: 'VERDE', columna: 1, fila: 0 },
    { tipo: 'ELEFANTE_CHATURAJI', bando: 'VERDE', columna: 2, fila: 0 },
    { tipo: 'REY_CHATURAJI', bando: 'VERDE', columna: 3, fila: 0 },
    { tipo: 'PEON', bando: 'VERDE', columna: 0, fila: 1 },
    { tipo: 'PEON', bando: 'VERDE', columna: 1, fila: 1 },
    { tipo: 'PEON', bando: 'VERDE', columna: 2, fila: 1 },
    { tipo: 'PEON', bando: 'VERDE', columna: 3, fila: 1 },
  ];
}
const POSICION_INICIAL = Object.freeze([
  ...piezasDeAmarillo(), ...piezasDeAzul(), ...piezasDeRojo(), ...piezasDeVerde(),
]);

// -------------------------------------------------------------------- piezas
/** El paso al frente de cada bando: su propio eje, según su lugar en el molinete. */
const AVANCE = Object.freeze({
  AMARILLO: Object.freeze({ dc: 1, df: 0 }),
  AZUL: Object.freeze({ dc: 0, df: -1 }),
  ROJO: Object.freeze({ dc: -1, df: 0 }),
  VERDE: Object.freeze({ dc: 0, df: 1 }),
});
/** Las dos diagonales-adelante de cada bando, para la captura del peón. */
const CAPTURAS_DE_PEON = Object.freeze({
  AMARILLO: Object.freeze([Object.freeze({ dc: 1, df: 1 }), Object.freeze({ dc: 1, df: -1 })]),
  AZUL: Object.freeze([Object.freeze({ dc: 1, df: -1 }), Object.freeze({ dc: -1, df: -1 })]),
  ROJO: Object.freeze([Object.freeze({ dc: -1, df: 1 }), Object.freeze({ dc: -1, df: -1 })]),
  VERDE: Object.freeze([Object.freeze({ dc: 1, df: 1 }), Object.freeze({ dc: -1, df: 1 })]),
});
const SALTOS_DE_BARCO = Object.freeze([
  Object.freeze([2, 2]), Object.freeze([2, -2]), Object.freeze([-2, 2]), Object.freeze([-2, -2]),
]);

function reyChaturaji(c) {
  return casillasDeSalto(c.tablero, c.piezaEn, c.origen, PASOS_DE_REY, c.bando);
}
function elefanteChaturaji(c) {
  return casillasDeRayo(c.tablero, c.piezaEn, c.origen, RECTAS, c.bando);
}
function caballo(c) {
  return casillasDeSalto(c.tablero, c.piezaEn, c.origen, SALTOS_DE_CABALLO, c.bando);
}
/** Salta exactamente dos casillas en diagonal: `casillasDeSalto` ya ignora la casilla intermedia por diseño. */
function barco(c) {
  return casillasDeSalto(c.tablero, c.piezaEn, c.origen, SALTOS_DE_BARCO, c.bando);
}
/** Un paso al frente si está despejado —sin doble avance inicial—, más captura en las dos diagonales-adelante. */
function peon(c) {
  const resultado = [];
  const { dc, df } = AVANCE[c.bando];
  const frente = { columna: c.origen.columna + dc, fila: c.origen.fila + df };
  if (dentroDelTablero(c.tablero, frente.columna, frente.fila) && c.piezaEn(frente.columna, frente.fila) === null) {
    resultado.push(frente);
  }
  for (const { dc: cc, df: cf } of CAPTURAS_DE_PEON[c.bando]) {
    const destino = { columna: c.origen.columna + cc, fila: c.origen.fila + cf };
    if (!dentroDelTablero(c.tablero, destino.columna, destino.fila)) continue;
    const ocupante = c.piezaEn(destino.columna, destino.fila);
    if (ocupante !== null && ocupante.bando !== c.bando) resultado.push(destino);
  }
  return resultado;
}

const PIEZAS = Object.freeze({
  REY_CHATURAJI: reyChaturaji,
  ELEFANTE_CHATURAJI: elefanteChaturaji,
  CABALLO: caballo,
  BARCO: barco,
  PEON: peon,
});

// ------------------------------------------------------------------ dados
/** Qué tipo(s) habilita cada valor de dado. 1 y 5 dejan elegir entre peón y rey. Exportado para que la UI pueda mostrarlo. */
export const TIPOS_POR_DADO = Object.freeze({
  1: Object.freeze(['PEON', 'REY_CHATURAJI']),
  2: Object.freeze(['BARCO']),
  3: Object.freeze(['CABALLO']),
  4: Object.freeze(['ELEFANTE_CHATURAJI']),
  5: Object.freeze(['PEON', 'REY_CHATURAJI']),
  6: Object.freeze(['ELEFANTE_CHATURAJI']),
});

function tirarDados(azar) {
  return [
    { valor: 1 + Math.floor(azar() * 6), usado: false },
    { valor: 1 + Math.floor(azar() * 6), usado: false },
  ];
}

function tiposJugables(dados) {
  const tipos = new Set();
  for (const dado of dados) {
    if (dado.usado) continue;
    for (const tipo of TIPOS_POR_DADO[dado.valor]) tipos.add(tipo);
  }
  return tipos;
}

/** Marca usado el primer dado sin usar cuyo tipo coincida con `tipo`. */
function marcarDadoUsado(dados, tipo) {
  const indice = dados.findIndex((dado) => !dado.usado && TIPOS_POR_DADO[dado.valor].includes(tipo));
  if (indice === -1) return dados;
  return dados.map((dado, i) => (i === indice ? { ...dado, usado: true } : dado));
}

/** Las jugadas legales de `pieza`: sólo si su tipo coincide con algún dado sin usar; si no, sin ningún filtro de jaque. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada) return [];
  if (!tiposJugables(partida.dados).has(pieza.tipo)) return [];
  return jugadasDe(partida, pieza);
}

/** Si el bando en turno tiene alguna jugada legal, con los dados que le quedan. */
function quedaAlgoJugable(partida) {
  return partida.piezas.some((pieza) => pieza.bando === partida.turno && jugadasLegalesDe(partida, pieza).length > 0);
}

// ------------------------------------------------------ turno activo y control
function reyVivo(piezas, bando) {
  return piezas.some((pieza) => pieza.tipo === 'REY_CHATURAJI' && pieza.bando === bando);
}
/** Un bando sigue activo si su rey está en el tablero, o si ya fue adoptado por un sinhasana. */
function bandoActivo(partida, bando) {
  return reyVivo(partida.piezas, bando) || partida.controlDe[bando] !== bando;
}
/**
 * El siguiente bando activo en la rueda Amarillo→Azul→Rojo→Verde, saltando a los eliminados y no adoptados.
 * En una partida real esto siempre encuentra uno: `condicionDeVictoria` ya termina la partida apenas queda un
 * solo rey, antes de que se necesite buscar más allá de él. Si alguna vez no hay ninguno —una `partida` armada
 * a mano sin ningún rey vivo, por ejemplo en una prueba—, falla con un mensaje claro en vez de girar para
 * siempre.
 */
function siguienteBandoActivo(partida) {
  let bando = siguienteBando(partida.variante, partida.turno);
  for (let vueltas = 0; vueltas < BANDOS.length; vueltas += 1) {
    if (bandoActivo(partida, bando)) return bando;
    bando = siguienteBando(partida.variante, bando);
  }
  throw new RangeError('Chaturaji: no queda ningún bando activo al que pasarle el turno.');
}

// -------------------------------------------------------------- coronación
/**
 * A qué pieza corona el peón de cada bando, según la fila o columna transversal a su avance —el eje que NO
 * llega al borde—, tomada de la posición inicial de cada pieza de ese ejército. Sin entrada para el rey: nunca
 * corona ahí (Non-Goal, ver design). Una fila o columna fuera de la propia banda del ejército —adonde un peón
 * puede llegar tras varias capturas— tampoco tiene entrada: ese peón no corona.
 */
const CORONACION = Object.freeze({
  AMARILLO: Object.freeze({
    eje: 'columna', valor: ANCHO - 1, mapa: Object.freeze({ 7: 'BARCO', 6: 'CABALLO', 5: 'ELEFANTE_CHATURAJI' }),
  }),
  AZUL: Object.freeze({
    eje: 'fila', valor: 0, mapa: Object.freeze({ 5: 'ELEFANTE_CHATURAJI', 6: 'CABALLO', 7: 'BARCO' }),
  }),
  ROJO: Object.freeze({
    eje: 'columna', valor: 0, mapa: Object.freeze({ 2: 'ELEFANTE_CHATURAJI', 1: 'CABALLO', 0: 'BARCO' }),
  }),
  VERDE: Object.freeze({
    eje: 'fila', valor: ALTO - 1, mapa: Object.freeze({ 0: 'BARCO', 1: 'CABALLO', 2: 'ELEFANTE_CHATURAJI' }),
  }),
});

/** A qué tipo corona `pieza` (un peón, ya movido), o `null` si no corona: fuera de la banda, en la casilla del rey, o la pieza sigue viva. */
function tipoDeCoronacion(pieza, piezas) {
  const config = CORONACION[pieza.bando];
  if (pieza[config.eje] !== config.valor) return null;
  const clave = config.eje === 'columna' ? pieza.fila : pieza.columna;
  const tipo = config.mapa[clave];
  if (tipo === undefined) return null;
  const yaHayUna = piezas.some((otra) => otra.bando === pieza.bando && otra.tipo === tipo);
  return yaHayUna ? null : tipo;
}

// ------------------------------------------------------------ bote triunfante
function celdasDelCuadrado(columna, fila) {
  return [
    { columna, fila }, { columna: columna + 1, fila }, { columna, fila: fila + 1 }, { columna: columna + 1, fila: fila + 1 },
  ];
}
/** Si mover un barco a `destino` completa un cuadrado de 2×2 con los otros tres barcos, esos otros tres; si no, `null`. */
function boteTriunfante(piezaEnTablero, destino) {
  const tablero = { ancho: ANCHO, alto: ALTO };
  const esquinas = [
    { columna: destino.columna - 1, fila: destino.fila - 1 }, { columna: destino.columna, fila: destino.fila - 1 },
    { columna: destino.columna - 1, fila: destino.fila }, { columna: destino.columna, fila: destino.fila },
  ];
  for (const esquina of esquinas) {
    const celdas = celdasDelCuadrado(esquina.columna, esquina.fila);
    if (!celdas.every((c) => dentroDelTablero(tablero, c.columna, c.fila))) continue;
    const ocupantes = celdas.map((c) => piezaEnTablero(c.columna, c.fila));
    if (ocupantes.every((o) => o !== null && o.tipo === 'BARCO')) return ocupantes;
  }
  return null;
}

// -------------------------------------------------------------------- puntaje
/**
 * La tabla de puntos de la fuente —peón 1, barco 2, caballo 3, elefante 4, rey 5—, propia de esta variante y
 * separada de `cpu.js`: aunque los números coinciden a propósito con `VALOR`, una es la regla del juego —cuánto
 * suma una captura— y la otra es sólo la heurística de la CPU para decidir su jugada; no tiene sentido que la
 * primera dependa de la segunda.
 */
const PUNTOS_POR_TIPO = Object.freeze({
  PEON: 1, BARCO: 2, CABALLO: 3, ELEFANTE_CHATURAJI: 4, REY_CHATURAJI: 5,
});
/** Cuántos reyes rivales capturó cada bando con sus propias piezas, para el bono de los tres reyes. */
const REYES_COMIDOS_EN_CERO = Object.freeze(Object.fromEntries(BANDOS.map((bando) => [bando, 0])));
/**
 * El bono de la fuente para quien captura él mismo los tres reyes rivales con el suyo todavía en el tablero: la
 * suma de los tres ejércitos completos, 3 × (5 + 4 + 3 + 2 + 4 × 1) = 54.
 */
const BONO_TRES_REYES = 3 * (5 + 4 + 3 + 2 + 4 * 1);

function sumarPuntos(puntos, bando, cuanto) {
  return { ...puntos, [bando]: puntos[bando] + cuanto };
}

/** La partida termina cuando queda un solo rey en el tablero; gana quien tenga más puntos en ese momento. */
function condicionDeVictoria(partida) {
  const reyesVivos = BANDOS.filter((bando) => reyVivo(partida.piezas, bando));
  if (reyesVivos.length > 1) return { acabada: false, ganador: null };
  const ganador = BANDOS.reduce((mejor, bando) => (partida.puntos[bando] > partida.puntos[mejor] ? bando : mejor), BANDOS[0]);
  return { acabada: true, ganador };
}

// -------------------------------------------------------------------- jugar
function piezasTrasJugada(piezas, pieza, destino) {
  const sinLaCapturada = piezasSinLaDe(piezas, destino.columna, destino.fila);
  return piezasReemplazando(sinLaCapturada, pieza.id, { columna: destino.columna, fila: destino.fila });
}

/** Mueve `pieza` a `destino`: captura, bote triunfante, coronación, sinhasana, dados, puntaje y el final, en ese orden. */
export function jugar(partida, pieza, destino, azar = Math.random) {
  const capturada = partida.piezas.find((p) => p.columna === destino.columna && p.fila === destino.fila) ?? null;
  let piezas = piezasTrasJugada(partida.piezas, pieza, destino);
  let puntos = partida.puntos;
  let reyesComidos = partida.reyesComidos ?? REYES_COMIDOS_EN_CERO;
  if (capturada !== null) puntos = sumarPuntos(puntos, pieza.bando, PUNTOS_POR_TIPO[capturada.tipo]);
  if (capturada?.tipo === 'REY_CHATURAJI') {
    reyesComidos = { ...reyesComidos, [pieza.bando]: reyesComidos[pieza.bando] + 1 };
    if (reyesComidos[pieza.bando] === BANDOS.length - 1 && reyVivo(piezas, pieza.bando)) {
      puntos = sumarPuntos(puntos, pieza.bando, BONO_TRES_REYES);
    }
  }

  if (pieza.tipo === 'BARCO') {
    const piezaEnTablero = (columna, fila) => piezas.find((p) => p.columna === columna && p.fila === fila) ?? null;
    const cuadrado = boteTriunfante(piezaEnTablero, destino);
    if (cuadrado !== null) {
      for (const otroBarco of cuadrado) {
        if (otroBarco.bando === pieza.bando) continue;
        piezas = piezasSinLaDe(piezas, otroBarco.columna, otroBarco.fila);
        puntos = sumarPuntos(puntos, pieza.bando, PUNTOS_POR_TIPO.BARCO);
      }
    }
  }

  if (pieza.tipo === 'PEON') {
    const piezaMovida = piezas.find((p) => p.id === pieza.id);
    const tipoNuevo = tipoDeCoronacion(piezaMovida, piezas);
    if (tipoNuevo !== null) piezas = piezasReemplazando(piezas, pieza.id, { tipo: tipoNuevo });
  }

  let controlDe = partida.controlDe;
  if (pieza.tipo === 'REY_CHATURAJI') {
    const aliado = ALIADO[pieza.bando];
    const trono = REY_ORIGEN[aliado];
    if (destino.columna === trono.columna && destino.fila === trono.fila) {
      controlDe = { ...controlDe, [aliado]: controlDe[pieza.bando] };
    }
  }

  const dados = marcarDadoUsado(partida.dados, pieza.tipo);
  const partidaTrasLaJugada = {
    ...partida, piezas, dados, controlDe, puntos, reyesComidos,
  };
  const quedaSinUsar = dados.some((dado) => !dado.usado);
  const debePasarElTurno = !quedaSinUsar || !quedaAlgoJugable(partidaTrasLaJugada);

  let turno = partida.turno;
  let dadosDelTurno = dados;
  if (debePasarElTurno) {
    turno = siguienteBandoActivo(partidaTrasLaJugada);
    dadosDelTurno = tirarDados(azar);
  }

  const provisional = {
    ...partida, piezas, dados: dadosDelTurno, controlDe, puntos, reyesComidos, turno, coronando: null,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

/** Saltea las jugadas que queden en el turno actual, sin mover ninguna pieza, y pasa el turno. */
export function pasarTurno(partida, azar = Math.random) {
  const dados = partida.dados.map((dado) => ({ ...dado, usado: true }));
  const turno = siguienteBandoActivo({ ...partida, dados });
  const provisional = {
    ...partida, dados: tirarDados(azar), turno, coronando: null,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

export const VARIANTE_CHATURAJI = Object.freeze({
  id: 'CHATURAJI',
  ancho: ANCHO,
  alto: ALTO,
  bandos: BANDOS,
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria,
});

export const CORONACIONES = Object.freeze([]);

/** Arma Chaturaji en su posición inicial, con los dos dados de Amarillo ya tirados. */
export function crearPartida(azar = Math.random) {
  return {
    ...crearPartidaGenerica(VARIANTE_CHATURAJI),
    dados: tirarDados(azar),
    puntos: Object.freeze(Object.fromEntries(BANDOS.map((bando) => [bando, 0]))),
    controlDe: Object.freeze(Object.fromEntries(BANDOS.map((bando) => [bando, bando]))),
    reyesComidos: REYES_COMIDOS_EN_CERO,
    coronando: null,
  };
}

/** Chaturaji no tiene jaque: siempre `false`, para que `main-plano.js` no necesite ninguna rama nueva ahí. */
export function enJaque() {
  return false;
}

export { piezaEn } from '../partida.js';
