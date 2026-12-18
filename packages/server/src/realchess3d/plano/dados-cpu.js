/**
 * La CPU de las variantes con dado. La de `cpu.js` mide qué arriesga una jugada con las jugadas legales del
 * rival en la posición siguiente; con dado, esas jugadas dependen de una tirada que todavía no se hizo, así
 * que acá el riesgo se cuenta en promedio: cada pieza propia que el rival podría capturar pesa su valor por
 * la probabilidad de que el dado le dé una pieza que llegue a ella. Con el rey capturable y su cota alta de
 * valor, la CPU evita dejarlo atacado mientras pueda.
 */

import { elegirCoronacion, valorDe } from './cpu.js';

export { elegirCoronacion, valorDe };

/**
 * @param {{ caras: number, tipoDeCara: Readonly<Record<number, string>>, jugadasCrudasDe: Function,
 *   jugar: Function, coronar: Function, piezaEn: Function, CORONACIONES: readonly string[] }} motor
 */
export function crearCpuDeDados(motor) {
  const carasDeTipo = {};
  for (const tipo of Object.values(motor.tipoDeCara)) carasDeTipo[tipo] = (carasDeTipo[tipo] ?? 0) + 1;

  /** Lo que se espera perder en la jugada del rival: cada pieza de `bando` atacada, por la chance de que la ataquen. */
  function perdidaEsperada(partida, bando) {
    const atacantes = new Map(); // casilla -> tipos rivales que llegan a ella
    for (const rival of partida.piezas) {
      if (rival.bando === bando) continue;
      for (const destino of motor.jugadasCrudasDe(partida, rival)) {
        const clave = `${destino.columna},${destino.fila}`;
        if (!atacantes.has(clave)) atacantes.set(clave, new Set());
        atacantes.get(clave).add(rival.tipo);
      }
    }
    let perdida = 0;
    for (const propia of partida.piezas) {
      if (propia.bando !== bando) continue;
      const tipos = atacantes.get(`${propia.columna},${propia.fila}`);
      if (tipos === undefined) continue;
      let caras = 0;
      for (const tipo of tipos) caras += carasDeTipo[tipo] ?? 0;
      perdida += valorDe(propia.tipo) * Math.min(1, caras / motor.caras);
    }
    return perdida;
  }

  /** Lo que vale una jugada: lo que come y lo que gana al coronar, menos lo que se espera perder después. */
  function puntuar(partida, { pieza, destino }) {
    const comida = motor.piezaEn(partida, destino.columna, destino.fila);
    let ganado = comida === null ? 0 : valorDe(comida.tipo);
    let tras = motor.jugar(partida, pieza, destino, () => 0);
    if (tras.coronando !== null) tras = motor.coronar(tras, elegirCoronacion(motor.CORONACIONES), () => 0);
    if (tras.acabada && tras.ganador === pieza.bando) return Infinity;
    const llegada = tras.piezas.find((p) => p.id === pieza.id);
    if (llegada !== undefined && llegada.tipo !== pieza.tipo) ganado += valorDe(llegada.tipo) - valorDe(pieza.tipo);
    // El turno del rival, sea cual sea el que el dado dejó en `tras`.
    const posicion = { ...tras, acabada: false, coronando: null };
    return ganado - perdidaEsperada(posicion, pieza.bando);
  }

  /** La jugada de la CPU con el dado que salió, o `null` si no tiene ninguna. */
  function elegirJugada(partida, { azar = Math.random, motor: motorDeLaPartida } = {}) {
    const jugadasLegalesDe = motorDeLaPartida?.jugadasLegalesDe ?? motor.jugadasLegalesDe;
    const jugadas = partida.piezas
      .filter((pieza) => pieza.bando === partida.turno)
      .flatMap((pieza) => jugadasLegalesDe(partida, pieza).map((destino) => ({ pieza, destino })));
    if (jugadas.length === 0) return null;
    let mejor = -Infinity;
    let empatadas = [];
    for (const jugada of jugadas) {
      const puntos = puntuar(partida, jugada);
      if (puntos > mejor) {
        mejor = puntos;
        empatadas = [jugada];
      } else if (puntos === mejor) {
        empatadas.push(jugada);
      }
    }
    return empatadas[Math.min(empatadas.length - 1, Math.floor(azar() * empatadas.length))];
  }

  return { elegirJugada, puntuar };
}
