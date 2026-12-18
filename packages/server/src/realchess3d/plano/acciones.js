/**
 * Las jugadas del tablero plano como acciones JSON, iguales para todas las variantes: lo que se manda por
 * la red y lo que decide la CPU. El tablero (main-plano.js) las usa para su CPU local y para «Jugar en
 * red»; el servidor de salas de JuegosDeMesaJS copia esta carpeta (`src/plano`) entera y juega con
 * ellas las salas `plano`, con las mismas reglas que una partida local.
 *
 * Las acciones son:
 *
 * - `{ tipo: 'mover', desde, hasta }`: mueve la pieza de la casilla `desde` a `hasta`.
 * - `{ tipo: 'coronar', pieza }`: elige la coronación que dejó pendiente la última jugada (`coronando`).
 * - `{ tipo: 'colocar', pieza, casilla }`: pone una pieza de la mano o de las que quedan por colocar
 *   (Shōgi, Sittuyin, Blancas Sin Piezas).
 * - `{ tipo: 'coronarPeon', casilla }`: corona en su sitio el peón de esa casilla (Sittuyin).
 * - `{ tipo: 'voltear', casilla }`: destapa la ficha de esa casilla (Banqi).
 * - `{ tipo: 'pasar' }`: deja los dados que quedan del turno (Chaturaji).
 *
 * Una casilla es `{ columna, fila }`. Sólo se usa lo que el motor de la variante exporta: las funciones
 * que no tiene se saltan.
 *
 * Sin DOM: se prueba en Node.
 */

const casilla = ({ columna, fila }) => ({ columna, fila });

/** El bando que decide el turno: el que controla al bando en turno (Chaturaji), o él mismo. */
export const bandoQueDecide = (partida) => partida.controlDe?.[partida.turno] ?? partida.turno;

/** Todas las acciones legales del turno, o `[]` con la partida acabada. */
export function accionesLegales(motor, partida) {
  if (partida.acabada) return [];
  const {
    jugadasLegalesDe, CORONACIONES = [], colocar, tiposDisponiblesParaColocar, coronarPeon, peonesCoronablesDe,
    voltear, casillasVolteablesDe, pasarTurno, piezaEn,
  } = motor;
  if ((partida.coronando ?? null) !== null) return CORONACIONES.map((pieza) => ({ tipo: 'coronar', pieza }));
  const bando = partida.turno;
  const acciones = [];

  for (const pieza of partida.piezas) {
    if (pieza.bando !== bando || pieza.bocaAbajo) continue;
    for (const destino of jugadasLegalesDe(partida, pieza)) {
      acciones.push({ tipo: 'mover', desde: casilla(pieza), hasta: casilla(destino) });
    }
  }

  if (colocar !== undefined && tiposDisponiblesParaColocar !== undefined) {
    const { ancho, alto } = partida.variante;
    for (let fila = 0; fila < alto; fila += 1) {
      for (let columna = 0; columna < ancho; columna += 1) {
        if (piezaEn(partida, columna, fila) !== null) continue;
        for (const pieza of tiposDisponiblesParaColocar(partida, columna, fila)) {
          acciones.push({ tipo: 'colocar', pieza, casilla: { columna, fila } });
        }
      }
    }
  }

  if (coronarPeon !== undefined && peonesCoronablesDe !== undefined) {
    for (const peon of peonesCoronablesDe(partida, bando)) acciones.push({ tipo: 'coronarPeon', casilla: casilla(peon) });
  }

  if (voltear !== undefined && casillasVolteablesDe !== undefined) {
    for (const c of casillasVolteablesDe(partida)) acciones.push({ tipo: 'voltear', casilla: casilla(c) });
  }

  if (pasarTurno !== undefined) acciones.push({ tipo: 'pasar' });
  return acciones;
}

/** La partida tras `accion`. No comprueba que sea legal: eso lo hace quien la recibe, con `accionesLegales`. */
export function aplicarAccion(motor, partida, accion) {
  switch (accion.tipo) {
    case 'mover': {
      const pieza = motor.piezaEn(partida, accion.desde.columna, accion.desde.fila);
      if (pieza === null) throw new Error('No hay ninguna pieza en la casilla de salida');
      // Sólo la casilla, como la da el puntero: el motor reconoce solo el enroque o la captura al paso.
      return motor.jugar(partida, pieza, casilla(accion.hasta));
    }
    case 'coronar':
      return motor.coronar(partida, accion.pieza);
    case 'colocar':
      return motor.colocar(partida, accion.pieza, casilla(accion.casilla));
    case 'coronarPeon':
      return motor.coronarPeon(partida, motor.piezaEn(partida, accion.casilla.columna, accion.casilla.fila));
    case 'voltear':
      return motor.voltear(partida, casilla(accion.casilla));
    case 'pasar':
      return motor.pasarTurno(partida);
    default:
      throw new Error(`Acción desconocida: ${accion.tipo}`);
  }
}

/** Si dos acciones son la misma. */
export const mismaAccion = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ------------------------------------------------------------------- CPU

/** La de más puntos; entre las empatadas, una al azar. */
function mejorDe(candidatas, azar) {
  let mejor = -Infinity;
  let empatadas = [];
  for (const c of candidatas) {
    if (c.puntos > mejor) {
      mejor = c.puntos;
      empatadas = [c];
    } else if (c.puntos === mejor) {
      empatadas.push(c);
    }
  }
  if (empatadas.length === 0) return null;
  return empatadas[Math.min(empatadas.length - 1, Math.floor(azar() * empatadas.length))].accion;
}

const mover = (pieza, destino) => ({ tipo: 'mover', desde: casilla(pieza), hasta: casilla(destino) });

/** Las jugadas de tablero del bando en turno, puntuadas con el `puntuar` de la CPU. */
function movimientosPuntuados(motor, cpu, partida, coronaciones) {
  const {
    jugadasLegalesDe, jugar, piezaEn, coronar,
  } = motor;
  const motorCpu = {
    jugadasLegalesDe,
    jugar,
    piezaEn,
    coronar: coronar ?? (() => { throw new Error('Esta variante no corona jugadas de tablero.'); }),
  };
  return partida.piezas
    .filter((pieza) => !pieza.bocaAbajo && pieza.bando === partida.turno)
    .flatMap((pieza) => jugadasLegalesDe(partida, pieza).map((destino) => ({
      accion: mover(pieza, destino), puntos: cpu.puntuar(partida, { pieza, destino }, coronaciones, motorCpu),
    })));
}

/** Una colocación vale 0, o lo que vale la pieza en negativo si queda al alcance de alguna rival. */
function puntuarColocacion(motor, cpu, partida, tipo, destino) {
  const tras = motor.colocar(partida, tipo, destino);
  if (tras.acabada && tras.ganador === partida.turno) return Infinity;
  const colocada = motor.piezaEn(tras, destino.columna, destino.fila);
  if (colocada === null) return 0;
  const atacada = tras.piezas.some((otra) => otra.bando !== colocada.bando
    && motor.jugadasLegalesDe(tras, otra).some((d) => d.columna === destino.columna && d.fila === destino.fila));
  return atacada ? -cpu.valorDe(tipo) : 0;
}

/** Las colocaciones legales del turno, recorriendo el tablero. */
function colocacionesDe(motor, partida) {
  return accionesLegales({ ...motor, jugadasLegalesDe: () => [], pasarTurno: undefined }, partida)
    .filter((a) => a.tipo === 'colocar');
}

/**
 * La acción que elige la CPU para el turno, la misma que en una partida local: la CPU de la variante para
 * las jugadas de tablero y, para lo que esa CPU no sabe hacer (colocar, coronar un peón de Sittuyin,
 * destapar en Banqi, pasar en Chaturaji), las reglas simples de abajo. `null` si no hay ninguna.
 *
 * @param {string} idVariante
 * @param {object} motor el módulo del motor de la variante
 * @param {object} cpu el módulo de su CPU
 * @param {object} partida
 * @param {() => number} [azar]
 */
export function elegirAccionCPU(idVariante, motor, cpu, partida, azar = Math.random) {
  if (partida.acabada) return null;
  const { CORONACIONES } = motor;
  if ((partida.coronando ?? null) !== null) return { tipo: 'coronar', pieza: cpu.elegirCoronacion(CORONACIONES) };
  const bando = partida.turno;

  if (idVariante === 'SHOGI') {
    // La CPU de siempre no conoce la mano: junta sus jugadas con las colocaciones.
    const colocaciones = colocacionesDe(motor, partida).map((accion) => ({
      accion, puntos: puntuarColocacion(motor, cpu, partida, accion.pieza, accion.casilla),
    }));
    return mejorDe([...movimientosPuntuados(motor, cpu, partida, CORONACIONES), ...colocaciones], azar);
  }

  if (idVariante === 'SITTUYIN') {
    const restantes = partida.restantesPorColocar[bando];
    if (Object.values(restantes).some((cantidad) => cantidad > 0)) {
      // En el despliegue no hay nada contra qué comparar: la pieza que más vale, en la primera casilla legal.
      const tipos = Object.keys(restantes).filter((tipo) => restantes[tipo] > 0)
        .sort((a, b) => cpu.valorDe(b) - cpu.valorDe(a));
      for (const tipo of tipos) {
        const legales = motor.colocacionesLegalesDe(partida, bando, tipo);
        if (legales.length > 0) return { tipo: 'colocar', pieza: tipo, casilla: casilla(legales[0]) };
      }
      return null;
    }
    const coronables = motor.peonesCoronablesDe(partida, bando).map((peon) => ({
      accion: { tipo: 'coronarPeon', casilla: casilla(peon) }, puntos: cpu.valorDe('GENERAL_SITTUYIN'),
    }));
    return mejorDe([...movimientosPuntuados(motor, cpu, partida, undefined), ...coronables], azar);
  }

  if (idVariante === 'BANQI') {
    // Destapar vale 0: no mira qué hay debajo, igual que no lo vería una persona.
    const destapes = motor.casillasVolteablesDe(partida)
      .map((c) => ({ accion: { tipo: 'voltear', casilla: casilla(c) }, puntos: 0 }));
    return mejorDe([...movimientosPuntuados(motor, cpu, partida, undefined), ...destapes], azar);
  }

  if (motor.colocar !== undefined && motor.tiposDisponiblesParaColocar !== undefined) {
    // Blancas Sin Piezas: mientras le queda algo por colocar, sólo coloca.
    const colocaciones = colocacionesDe(motor, partida);
    if (colocaciones.length > 0) {
      return mejorDe(colocaciones.map((accion) => ({
        accion, puntos: puntuarColocacion(motor, cpu, partida, accion.pieza, accion.casilla),
      })), azar);
    }
  }

  const {
    jugadasLegalesDe, jugar, piezaEn, coronar,
  } = motor;
  const jugada = cpu.elegirJugada(partida, {
    azar,
    coronaciones: CORONACIONES,
    motor: {
      jugadasLegalesDe, jugar, piezaEn, coronar,
    },
  });
  if (jugada !== null && jugada !== undefined) return mover(jugada.pieza, jugada.destino);
  // Chaturaji: sin jugada con los dados del turno no se acaba la partida, se pasa.
  if (motor.pasarTurno !== undefined) return { tipo: 'pasar' };
  return null;
}
