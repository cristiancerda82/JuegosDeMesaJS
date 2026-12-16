/**
 * El recuento: quién va con quién, qué ha comido y perdido cada equipo y cuánto vale.
 *
 * Como el resto de `board/`, este módulo NO importa Three.js ni toca la página.
 * Todo sale de la partida —sus `equipos` y sus `bajas`—, así que se puede
 * comprobar en Node con partidas enteras que lo que come un equipo es lo que
 * pierde otro. La página sólo pinta lo que aquí se cuenta, y los textos también
 * se redactan aquí, para que no haya dos sitios que puedan discrepar.
 */

import { BANDOS, NOMBRE_CORTO_DE_BANDO, NOMBRE_DE_BANDO, PIEZAS } from './pieces.js';

/**
 * Lo que suma cada pieza al material de quien se la come.
 *
 * Son los valores clásicos, y la CPU parte de esta misma tabla. **El rey no suma**:
 * comérselo acaba la partida o retira a su bando, y eso no se mide en peones.
 * Sale en las listas, pero no en los puntos.
 */
export const PUNTOS = Object.freeze({ PEON: 1, CABALLO: 3, ALFIL: 3, TORRE: 5, REINA: 9, REY: 0 });

/** El orden de los tipos dentro de cada bando en una lista: de más a menos. */
export const ORDEN_DE_TIPOS = Object.freeze(['REY', 'REINA', 'TORRE', 'ALFIL', 'CABALLO', 'PEON']);

const PLURAL = Object.freeze({
  REY: 'reyes', REINA: 'reinas', TORRE: 'torres', ALFIL: 'alfiles', CABALLO: 'caballos', PEON: 'peones',
});

/** Para concordar «retirado» con la pieza: la torre y la reina, retiradas. */
const FEMENINAS = Object.freeze(new Set(['REINA', 'TORRE']));

/**
 * Si un bando participa de verdad en esta partida: tiene una pieza ahora o la
 * tuvo alguna vez.
 *
 * Con el modo de tres jugadores, Blancas no juega y nunca tiene ninguna pieza,
 * ni al empezar ni después —a diferencia de un bando normal que, aunque acabe
 * retirado o comido entero, deja rastro en `bajas`—. Es lo que separa a un
 * bando que no está en la partida de uno que sólo se quedó sin piezas.
 */
const participa = (partida, bando) =>
  partida.piezas.some((p) => p.bando === bando) || partida.bajas.some((b) => b.pieza.bando === bando);

/**
 * Los equipos de la partida con sus bandos: los equipos por número, y dentro de
 * cada uno los bandos en el orden de la rueda. Un bando que no participa —ver
 * {@link participa}— no aparece en ningún equipo.
 *
 * @returns {Array<{ equipo: number, bandos: string[] }>}
 */
export function enfrentamiento(partida) {
  const juegan = BANDOS.filter((bando) => participa(partida, bando));
  const numeros = [...new Set(juegan.map((bando) => partida.equipos[bando]))].sort((a, b) => a - b);
  return numeros.map((equipo) => Object.freeze({
    equipo,
    bandos: Object.freeze(juegan.filter((bando) => partida.equipos[bando] === equipo)),
  }));
}

/**
 * Junta en un grupo las bajas del mismo bando, tipo y motivo, y los ordena:
 * primero lo comido y después lo retirado, y en cada parte por bando en la rueda
 * y por tipo de más a menos.
 */
function agrupar(bajas) {
  const grupos = new Map();
  for (const { pieza, motivo } of bajas) {
    const retirada = motivo === 'RETIRADA';
    const clave = `${retirada}|${pieza.bando}|${pieza.tipo}`;
    const grupo = grupos.get(clave);
    if (grupo !== undefined) grupo.cuantas += 1;
    else grupos.set(clave, { bando: pieza.bando, tipo: pieza.tipo, cuantas: 1, retirada });
  }
  const rango = ({ retirada, bando, tipo }) =>
    (retirada ? 100 : 0) + BANDOS.indexOf(bando) * 10 + ORDEN_DE_TIPOS.indexOf(tipo);
  return Object.freeze([...grupos.values()].sort((a, b) => rango(a) - rango(b)).map(Object.freeze));
}

/**
 * Los puntos de unas bajas. Lo retirado no suma: nadie se lo ha comido. Un rey en
 * jaque mate cuenta como comido, y como todo rey no suma.
 */
const sumar = (bajas) => bajas.reduce(
  (total, { pieza, motivo }) => total + (motivo === 'RETIRADA' ? 0 : PUNTOS[pieza.tipo]), 0,
);

/**
 * Lo que ha comido y perdido cada equipo, en el orden de {@link enfrentamiento}.
 *
 * - `comidas`: lo que se ha comido cualquier bando del equipo, contando como
 *   comido el rey al que ha dado jaque mate. Como un aliado no se come, son
 *   siempre piezas de otros equipos. Las piezas que un bando hereda de su aliado
 *   no son bajas de nadie: siguen en el tablero.
 * - `perdidas`: las piezas de los bandos del equipo que han caído, comidas o
 *   retiradas.
 * - `balance`: puntos comidos menos puntos perdidos. Coronar no lo toca: los
 *   puntos salen sólo de lo comido.
 */
export function recuento(partida) {
  return enfrentamiento(partida).map(({ equipo, bandos }) => {
    const delEquipo = (bando) => bando !== null && partida.equipos[bando] === equipo;
    const comidas = partida.bajas.filter((baja) => baja.motivo !== 'RETIRADA' && delEquipo(baja.por));
    const perdidas = partida.bajas.filter((baja) => delEquipo(baja.pieza.bando));
    const puntosComidos = sumar(comidas);
    const puntosPerdidos = sumar(perdidas);
    return Object.freeze({
      equipo,
      bandos,
      comidas: agrupar(comidas),
      perdidas: agrupar(perdidas),
      puntosComidos,
      puntosPerdidos,
      balance: puntosComidos - puntosPerdidos,
    });
  });
}

/** «a», «a y b», «a, b y c». */
export const enumerar = (partes) => (partes.length <= 1
  ? partes.join('')
  : `${partes.slice(0, -1).join(', ')} y ${partes.at(-1)}`);

/** «Hueso y Blancas vs Café y Negras». */
export const textoDelEnfrentamiento = (partida) => enfrentamiento(partida)
  .map(({ bandos }) => enumerar(bandos.map((bando) => NOMBRE_CORTO_DE_BANDO[bando])))
  .join(' vs ');

/** «+5», «−5» —con el signo menos de verdad, no el guion— o «0». */
export const textoDeBalance = (balance) => {
  if (balance > 0) return `+${balance}`;
  if (balance < 0) return `−${-balance}`;
  return '0';
};

/**
 * Lo que dice un grupo sin glifo ni color, para lectores de pantalla:
 * «3 peones de las de café», «1 torre de las blancas, retirada».
 */
export function textoDelGrupo({ bando, tipo, cuantas, retirada }) {
  const texto = `${cuantas} ${cuantas === 1 ? PIEZAS[tipo].nombre : PLURAL[tipo]} de ${NOMBRE_DE_BANDO[bando]}`;
  if (!retirada) return texto;
  const final = `${FEMENINAS.has(tipo) ? 'a' : 'o'}${cuantas === 1 ? '' : 's'}`;
  return `${texto}, retirad${final}`;
}
