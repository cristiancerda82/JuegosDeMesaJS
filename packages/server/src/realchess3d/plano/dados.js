/**
 * El dado de las variantes del *Libro de los Juegos* de Alfonso X (1283) que se juegan con un dado: el
 * códice dice que el ajedrez común «se torna por suerte de dados en seys» —el 6 al rey, el 5 a la alferza,
 * el 4 al roque, el 3 al caballo, el 2 al alfil, el 1 al peón (fol. 4v)— y que el Grant Acedrex se juega
 * igual con un dado de ocho caras, del 8 del rey al 1 del peón (fol. 82r).
 *
 * El dado decide qué TIPO de pieza mueve el bando en turno. Si ninguna pieza de ese tipo tiene jugada, ese
 * bando pierde el turno —la regla de la reconstrucción de Murray para el ajedrez de los cuatro tiempos; el
 * códice no la dice— y tira el siguiente. Quedan anotados en `turnosPerdidos`, para que la interfaz cuente
 * por qué se saltó un turno.
 *
 * Todo esto es estado de la partida, no de la interfaz: `dado` es la tirada del bando en turno, y la tira el
 * propio motor al pasar el turno —con un `azar` inyectable, para que las pruebas puedan fijarlo—.
 */

/** Un entero al azar de 1 a `caras`. */
export function tirarDado(caras, azar = Math.random) {
  return 1 + Math.min(caras - 1, Math.floor(azar() * caras));
}

/**
 * Cuántas tiradas seguidas sin ninguna jugada posible se aceptan antes de dar la partida por tablas: con
 * cualquier posición real hace falta una racha de mala suerte imposible para llegar acá, salvo que de
 * verdad nadie pueda mover nada.
 */
const TIRADAS_SIN_JUGADA_MAXIMAS = 60;

/**
 * Deja la partida lista para el bando en turno: tira su dado y, mientras ninguna de sus piezas del tipo que
 * salió tenga jugada, le hace perder el turno y tira el siguiente bando.
 *
 * @param {object} partida una partida con el turno ya pasado y sin ganador
 * @param {{ caras: number, tipoDeCara: Readonly<Record<number, string>>,
 *   jugadasDeTipo: (partida: object, pieza: object) => object[], siguienteBando: (partida: object) => string }} reglas
 * @param {() => number} azar
 */
export function tirarParaElTurno(partida, reglas, azar = Math.random) {
  if (partida.acabada) return { ...partida, dado: null, turnosPerdidos: [] };
  const turnosPerdidos = [];
  let actual = partida;
  for (let intento = 0; intento < TIRADAS_SIN_JUGADA_MAXIMAS; intento += 1) {
    const dado = tirarDado(reglas.caras, azar);
    actual = { ...actual, dado };
    const tipo = reglas.tipoDeCara[dado];
    const puedeMover = actual.piezas.some((pieza) => pieza.bando === actual.turno && pieza.tipo === tipo
      && reglas.jugadasDeTipo(actual, pieza).length > 0);
    if (puedeMover) return { ...actual, turnosPerdidos };
    turnosPerdidos.push({ bando: actual.turno, dado });
    actual = { ...actual, turno: reglas.siguienteBando(actual) };
  }
  return {
    ...actual, dado: null, turnosPerdidos, acabada: true, ganador: null, motivoTablas: 'SIN_JUGADAS',
  };
}

/** Los reyes de cada bando que siguen en el tablero: con dados no hay jaque mate, el rey se captura. */
function bandoSinRey(partida) {
  return partida.variante.bandos.find(
    (bando) => !partida.piezas.some((pieza) => pieza.bando === bando && pieza.tipo === 'REY'),
  );
}

/** Con dados se gana capturando al rey rival: no hay jaque mate ni ahogado, porque no hay jugadas obligadas. */
export function condicionDeVictoriaConDados(partida) {
  const perdedor = bandoSinRey(partida);
  if (perdedor === undefined) return { acabada: false, ganador: null };
  return { acabada: true, ganador: partida.variante.bandos.find((bando) => bando !== perdedor) };
}

/** Por qué terminó una partida con dados, para el cartel; las tablas del reglamento traen su propio motivo. */
export function motivoDelFinalConDados(partida) {
  if (!partida.acabada) return null;
  if (partida.ganador !== null) return 'rey capturado';
  if (partida.motivoTablas === 'SIN_JUGADAS') return 'ningún bando puede mover';
  return null;
}

/**
 * Arma el motor de una variante con dado a partir del de su variante sin dado: las mismas piezas, los mismos
 * movimientos y la misma coronación, más el dado que decide qué tipo de pieza mueve.
 *
 * `base` da lo propio de esa variante: `crearPartida()` —sin tirar nada todavía—, `jugadasCrudasDe` —las
 * jugadas de una pieza sin ningún filtro de jaque: el rey puede quedar atacado, y se lo puede capturar—,
 * `jugar` y `coronar`, que ya consultan `partida.variante.condicionDeVictoria`.
 */
export function crearMotorConDados({
  caras, tipoDeCara, base, siguienteBando,
}) {
  const reglas = {
    caras,
    tipoDeCara,
    jugadasDeTipo: base.jugadasCrudasDe,
    siguienteBando: (partida) => siguienteBando(partida.variante, partida.turno),
  };
  const jugadasLegalesDe = (partida, pieza) => {
    if (partida.acabada || partida.coronando !== null || partida.dado === null) return [];
    if (pieza.bando !== partida.turno || pieza.tipo !== tipoDeCara[partida.dado]) return [];
    return base.jugadasCrudasDe(partida, pieza);
  };
  return {
    jugadasLegalesDe,
    sePuede: (partida, pieza, destino) => jugadasLegalesDe(partida, pieza)
      .some((d) => d.columna === destino.columna && d.fila === destino.fila),
    jugar(partida, pieza, destino, azar = Math.random) {
      const tras = base.jugar(partida, pieza, destino);
      if (tras.coronando !== null) return tras; // el dado sigue siendo el de esta jugada hasta coronar
      return tirarParaElTurno({ ...tras, turnosPerdidos: [] }, reglas, azar);
    },
    coronar(partida, tipo, azar = Math.random) {
      return tirarParaElTurno({ ...base.coronar(partida, tipo), turnosPerdidos: [] }, reglas, azar);
    },
    crearPartida(azar = Math.random) {
      return tirarParaElTurno({ ...base.crearPartida(), turnosPerdidos: [] }, reglas, azar);
    },
  };
}
