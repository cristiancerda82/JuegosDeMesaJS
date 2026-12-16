/**
 * Quién lleva cada bando, cómo se reparten en equipos y con qué final y reglas se juega.
 *
 * Como el resto de `board/`, este módulo NO importa Three.js ni toca la página.
 * **Quién mueve no es una regla**: a la partida le da igual que una jugada la
 * pulse una persona o la elija la CPU, así que esto no vive en `partida.js`. Lo
 * necesitan dos sitios —el menú, para enseñar lo elegido, y `main.js`, para
 * saber si espera un clic o le pide la jugada a la CPU— y aquí está lo que
 * comparten, de modo que se puede probar en Node.
 *
 * Una configuración es un valor congelado:
 *
 *     { jugadores: { HUESO: 'HUMANO', CAFE: 'CPU', BLANCO: 'HUMANO', NEGRO: 'CPU' },
 *       reparto:   'DOS_CONTRA_DOS',
 *       final:     'ULTIMO_REY',
 *       caida:     'JAQUE_MATE',
 *       sucesion:  'REY_PUESTO' }
 *
 * y nadie la cambia por dentro: `conJugador`, `conReparto`, `conFinal`,
 * `conCaida` y `conSucesion` devuelven otra.
 *
 * **El reparto es uno de dos, y no un equipo por bando.** Un valor que sólo puede
 * ser `DOS_CONTRA_DOS` o `TODOS` no hay que validarlo; uno por bando podría
 * formar un uno contra tres. `partida.js` sigue aceptando cualquier reparto: lo
 * que se estrecha es lo que se puede elegir.
 */

import { BANDOS } from './pieces.js';
import {
  ATAQUE_TRES, CADA_UNO_SU_EQUIPO, CAIDAS, CARAS_TRES_JUGADORES, FINALES, RESPALDO_TRES, SUCESIONES,
  colocacionInicial, colocacionInicialTresJugadores,
} from './partida.js';

/** Quién puede llevar un bando. */
export const JUGADORES = Object.freeze(['HUMANO', 'CPU']);

/** Cómo se llama cada clase de jugador delante de su número. */
const ETIQUETA_DE_JUGADOR = Object.freeze({ HUMANO: 'Humano', CPU: 'CPU' });

/**
 * Los tres repartos que se pueden jugar.
 *
 * El dos contra dos es siempre **hueso y blanco contra café y negro**: así negras
 * y blancas van en equipos contrarios, y hueso y café también, que son los dos
 * duelos de cada cara. No es la única pareja que lo cumple —hueso y negro contra
 * café y blanco también—, pero es la única con la que los equipos se alternan en
 * la rueda hueso → café → blanco → negro, 1-2-1-2. Con la otra, café y blanco
 * moverían seguidos.
 *
 * **Tres jugadores** es Hueso, Café y Negro, cada uno su propio equipo; Blancas
 * no juega este modo —lleva un equipo propio que nunca se usa, sólo para que
 * `partida.js` siga viendo un equipo por cada uno de los cuatro bandos— y el
 * menú y el marcador no le hacen sitio. Ver `tablero-tres-jugadores`.
 */
export const REPARTOS = Object.freeze([
  Object.freeze({
    id: 'DOS_CONTRA_DOS', nombre: '2 contra 2', equipos: Object.freeze({ HUESO: 1, CAFE: 2, BLANCO: 1, NEGRO: 2 }),
  }),
  Object.freeze({ id: 'TODOS', nombre: 'Todos contra todos', equipos: CADA_UNO_SU_EQUIPO }),
  Object.freeze({
    id: 'TRES_JUGADORES',
    nombre: 'Tres jugadores',
    equipos: Object.freeze({ HUESO: 1, CAFE: 2, NEGRO: 3, BLANCO: 4 }),
  }),
]);

/** Los bandos que de verdad juegan con ese reparto. Con los dos de cuatro, los cuatro. */
export const bandosDe = (reparto) => (reparto === 'TRES_JUGADORES' ? ['HUESO', 'CAFE', 'NEGRO'] : BANDOS);

/** Cómo se llama cada final y la frase que lo explica en el menú. */
export const TEXTO_DE_FINAL = Object.freeze({
  PRIMER_REY: Object.freeze({
    nombre: 'Primer rey',
    frase: 'La partida se acaba en cuanto cae un rey: pierde su equipo y gana el equipo que lo derribó.',
  }),
  ULTIMO_REY: Object.freeze({
    nombre: 'Último rey',
    frase: 'Cuando cae un rey la partida sigue; gana el último equipo al que le queda algún rey.',
  }),
});

/** Cómo se llama cada regla de cómo cae un rey, y su frase. */
export const TEXTO_DE_CAIDA = Object.freeze({
  REY_MUERTO: Object.freeze({
    nombre: 'Rey muerto',
    frase: 'Un rey cae cuando se lo comen. No hay jaque: dejar al rey al alcance es una jugada como otra.',
  }),
  JAQUE_MATE: Object.freeze({
    nombre: 'Jaque mate',
    frase: 'Nadie puede dejar a su rey en jaque, y un rey cae cuando le toca a su bando y no tiene salida.',
  }),
});

/** Cómo se llama cada regla de qué pasa con las piezas del bando que pierde su rey, y su frase. */
export const TEXTO_DE_SUCESION = Object.freeze({
  ELIMINACION_TOTAL: Object.freeze({
    nombre: 'Eliminación total',
    frase: 'El bando que pierde su rey se retira del tablero con todas sus piezas.',
  }),
  REY_PUESTO: Object.freeze({
    nombre: 'Rey muerto, rey puesto',
    frase: 'Sólo sale el rey: sus piezas pasan al rey aliado que sigue vivo. Sin aliado con rey, el bando se retira.',
  }),
});

const configuracion = ({ jugadores, reparto, final, caida, sucesion }) => Object.freeze({
  jugadores: Object.freeze(Object.fromEntries(BANDOS.map((bando) => [bando, jugadores[bando]]))),
  reparto,
  final,
  caida,
  sucesion,
});

const todos = (valor) => Object.fromEntries(BANDOS.map((bando) => [bando, valor]));

/** Las reglas de siempre: todos contra todos, primer rey, rey muerto y eliminación total. */
const DE_SIEMPRE = Object.freeze({
  reparto: 'TODOS', final: 'PRIMER_REY', caida: 'REY_MUERTO', sucesion: 'ELIMINACION_TOTAL',
});

/**
 * Lo que el menú trae al abrir la página: **hueso para un humano y los otros tres
 * para la CPU, con las reglas de siempre.** Es lo que necesita una persona sola
 * que abre la página: pulsar «Empezar» y jugar.
 */
export const CONFIGURACION_INICIAL = configuracion({ ...DE_SIEMPRE, jugadores: { ...todos('CPU'), HUESO: 'HUMANO' } });

/**
 * La partida de antes de que hubiera menú: los cuatro bandos para humanos, con
 * las reglas de siempre. Es la que se juega saltándose el menú, y la que esperan
 * las pruebas de navegador.
 */
export const CONFIGURACION_SIN_MENU = configuracion({ ...DE_SIEMPRE, jugadores: todos('HUMANO') });

function comprobarBando(bando) {
  if (!BANDOS.includes(bando)) {
    throw new RangeError(`Bando desconocido: ${bando}; se esperaba uno de ${BANDOS.join(', ')}.`);
  }
}

function comprobarUnaDe(valor, validos, que) {
  if (!validos.includes(valor)) {
    throw new RangeError(`${que} desconocido: ${valor}; se esperaba uno de ${validos.join(', ')}.`);
  }
}

/** La misma configuración, con ese bando llevado por otro jugador. */
export function conJugador(actual, bando, jugador) {
  comprobarBando(bando);
  comprobarUnaDe(jugador, JUGADORES, 'Jugador');
  return configuracion({ ...actual, jugadores: { ...actual.jugadores, [bando]: jugador } });
}

/** La misma configuración, con otro de los {@link REPARTOS}. Quién lleva cada bando no cambia. */
export function conReparto(actual, reparto) {
  comprobarUnaDe(reparto, REPARTOS.map((r) => r.id), 'Reparto');
  return configuracion({ ...actual, reparto });
}

/**
 * La misma configuración, con otro final. **La sucesión se conserva** aunque con
 * primer rey no cuente: el menú la esconde y, al volver a último rey, está como
 * estaba.
 */
export function conFinal(actual, final) {
  comprobarUnaDe(final, FINALES, 'Final');
  return configuracion({ ...actual, final });
}

/** La misma configuración, con otra regla de cómo cae un rey. */
export function conCaida(actual, caida) {
  comprobarUnaDe(caida, CAIDAS, 'Regla de caída');
  return configuracion({ ...actual, caida });
}

/** La misma configuración, con otra regla de qué pasa con las piezas del bando que pierde su rey. */
export function conSucesion(actual, sucesion) {
  comprobarUnaDe(sucesion, SUCESIONES, 'Regla de sucesión');
  return configuracion({ ...actual, sucesion });
}

/**
 * El nombre de quien lleva cada bando: *Humano n* o *CPU n*.
 *
 * Humanos y CPU llevan **cada uno su cuenta**, y se numeran en el orden de la
 * rueda del turno. El número no lo elige nadie: con hueso y blanco humanos salen
 * *Humano 1* y *Humano 2*, y pasar café a humano los renumera a los tres.
 */
export function nombresDeJugadores(actual) {
  const cuenta = Object.fromEntries(JUGADORES.map((jugador) => [jugador, 0]));
  // Un bando que no juega con este reparto —Blancas, con tres jugadores— no
  // cuenta para la numeración: si contara, el que mueve justo después en la
  // rueda podría salir "Humano 2" en vez de "Humano 1" por un jugador fantasma.
  return Object.freeze(Object.fromEntries(bandosDe(actual.reparto).map((bando) => {
    const jugador = actual.jugadores[bando];
    cuenta[jugador] += 1;
    return [bando, `${ETIQUETA_DE_JUGADOR[jugador]} ${cuenta[jugador]}`];
  })));
}

/** El equipo de cada bando con el reparto de esa configuración. */
export const equiposDe = (actual) => REPARTOS.find((r) => r.id === actual.reparto).equipos;

/**
 * Lo que `crearPartida` necesita saber de una configuración.
 *
 * Con el reparto de tres jugadores lleva además `carasActivas`, `ataque` y
 * `respaldo` del molinete de `tablero-tres-jugadores`; con los otros dos,
 * ninguno de los tres, para que `crearPartida` use sus valores de siempre —el
 * cubo entero y el molinete de cuatro ejércitos—.
 */
export const opcionesDePartida = (actual) => ({
  equipos: equiposDe(actual),
  final: actual.final,
  caida: actual.caida,
  sucesion: actual.sucesion,
  ...(actual.reparto === 'TRES_JUGADORES'
    ? { carasActivas: CARAS_TRES_JUGADORES, ataque: ATAQUE_TRES, respaldo: RESPALDO_TRES }
    : {}),
});

/**
 * La colocación de salida de una configuración: la del molinete de tres con el
 * reparto de tres jugadores, y la de siempre con los otros dos.
 */
export const colocacionDe = (actual) => (actual.reparto === 'TRES_JUGADORES'
  ? colocacionInicialTresJugadores()
  : colocacionInicial());

/** Si ese bando lo lleva la CPU. */
export const esDeCPU = (actual, bando) => actual.jugadores[bando] === 'CPU';

/**
 * Si algún equipo junta a más de un bando. Es cuando el marcador tiene que decir
 * el equipo: en todos contra todos el equipo es el bando y nombrarlo sobra.
 */
export const hayEquiposDeVarios = (equipos) => new Set(BANDOS.map((bando) => equipos[bando])).size < BANDOS.length;
