import { cartasFuera, crearBaraja, type IdCarta, type PaloEspanol } from '../baraja/cartas';
import { cartaGanadora, cartasObligadas, fuerza, paloDe, type CartaJugada } from '../motor/bazas';
import type { VistaTute } from '../juegos/tute';

/** En la búsqueda, el asiento propio es el 0 y el del rival el 1 (bandos distintos). */
const YO = 0;
const RIVAL = 1;

interface Busqueda {
  readonly triunfo: PaloEspanol;
  readonly sobrefalloLibre: boolean;
  readonly memo: Map<string, IdCarta | null>;
}

/**
 * Lo calculado para cada posición es una función pura de la posición, el triunfo y el
 * sobrefallo, así que se comparte entre llamadas: la IA difícil repite la búsqueda en cada
 * simulación y las posiciones finales se repiten mucho. Se vacía al llegar al tope.
 */
const MEMO: Map<string, IdCarta | null> = new Map();
const TOPE_MEMO = 200_000;

/** Cada carta, un bit (como potencia de 2: 40 bits caben en un número sin perder precisión). */
const BIT: ReadonlyMap<IdCarta, number> = new Map(
  crearBaraja('espanola40').map((c, i) => [c, 2 ** i] as const),
);
const mascara = (cartas: readonly IdCarta[]) => cartas.reduce((m, c) => m + BIT.get(c)!, 0);

const legales = (
  b: Busqueda,
  mano: readonly IdCarta[],
  mesa: readonly CartaJugada[],
  asiento: number,
) =>
  cartasObligadas(mano, mesa, b.triunfo, {
    asiento,
    montarSobreCompanero: true,
    sobrefalloLibre: b.sobrefalloLibre,
  });

/**
 * Si el asiento propio puede ganar todas las bazas que quedan contra cualquier juego legal del
 * rival: devuelve la carta propia que lo asegura cuando es su turno (o `true` si es el del rival),
 * o `null` si no está asegurado.
 */
function asegura(
  b: Busqueda,
  mia: readonly IdCarta[],
  rival: readonly IdCarta[],
  mesa: readonly CartaJugada[],
  mascaraMia = mascara(mia),
  mascaraRival = mascara(rival),
): IdCarta | true | null {
  if (mesa.length === 2) {
    if (cartaGanadora(mesa, b.triunfo).asiento !== YO) return null;
    if (mia.length === 0) return true;
    return asegura(b, mia, rival, [], mascaraMia, mascaraRival);
  }
  // Sale quien ganó la baza anterior: siempre el propio, salvo en la baza en curso.
  const turnoMio = mesa.length === 0 || mesa[0]!.asiento === RIVAL;
  const enMesa = mesa.length === 0 ? '' : `${mesa[0]!.asiento}${mesa[0]!.carta}`;
  const clave = `${b.triunfo}${b.sobrefalloLibre ? '!' : ''}${mascaraMia},${mascaraRival},${enMesa}`;
  if (b.memo.has(clave)) {
    const guardada = b.memo.get(clave)!;
    return guardada === null ? null : turnoMio ? guardada : true;
  }
  let resultado: IdCarta | null = null;
  if (turnoMio) {
    for (const carta of legales(b, mia, mesa, YO)) {
      const resto = mia.filter((c) => c !== carta);
      const tras = [...mesa, { asiento: YO, carta }];
      if (asegura(b, resto, rival, tras, mascaraMia - BIT.get(carta)!, mascaraRival) !== null) {
        resultado = carta;
        break;
      }
    }
  } else {
    const todas = legales(b, rival, mesa, RIVAL).every(
      (carta) =>
        asegura(
          b,
          mia,
          rival.filter((c) => c !== carta),
          [...mesa, { asiento: RIVAL, carta }],
          mascaraMia,
          mascaraRival - BIT.get(carta)!,
        ) !== null,
    );
    // Para el turno del rival se guarda una carta cualquiera como marca de «asegurado».
    resultado = todas ? (mia[0] ?? 'oros-1') : null;
  }
  b.memo.set(clave, resultado);
  if (resultado === null) return null;
  return turnoMio ? resultado : true;
}

/**
 * Con el mazo agotado en el Tute de 2, la mano del rival son las cartas que faltan por salir.
 * Devuelve la carta propia que asegura ganar todas las bazas que quedan (la baza en curso
 * incluida), o `null` si el rival puede ganar alguna con un juego legal.
 */
export function cartaDeCapote(vista: VistaTute): IdCarta | null {
  const mia = vista.miMano;
  if (mia === null || vista.asiento === null || vista.config.jugadores !== 2) return null;
  if (vista.mazo > 0 || vista.muestra !== null || mia.length === 0) return null;
  const rival = cartasFuera(
    crearBaraja('espanola40'),
    mia,
    vista.jugadas,
    vista.mesa.map((j) => j.carta),
  );
  // Descarte rápido: un triunfo del rival que ninguno propio supera acaba ganando una baza.
  const mayorTriunfo = (cartas: readonly IdCarta[]) =>
    Math.max(-1, ...cartas.filter((c) => paloDe(c) === vista.triunfo).map((c) => fuerza(c)));
  if (mayorTriunfo(rival) > mayorTriunfo(mia)) return null;
  // Y cada triunfo del rival tiene que caer sobre un triunfo propio: si no, fallará y ganará.
  const triunfos = (cartas: readonly IdCarta[]) =>
    cartas.filter((c) => paloDe(c) === vista.triunfo).length;
  if (triunfos(rival) > triunfos(mia)) return null;
  const mesa = vista.mesa.map((j) => ({
    asiento: j.asiento === vista.asiento ? YO : RIVAL,
    carta: j.carta,
  }));
  if (MEMO.size > TOPE_MEMO) MEMO.clear();
  const b: Busqueda = {
    triunfo: vista.triunfo,
    sobrefalloLibre: vista.config.sobrefalloLibre === true,
    memo: MEMO,
  };
  const r = asegura(b, mia, rival, mesa);
  return r === null || r === true ? null : r;
}
