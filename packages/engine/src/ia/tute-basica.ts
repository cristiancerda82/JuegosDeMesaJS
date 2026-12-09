import { PALOS_ESPANOLES, type IdCarta } from '../baraja/cartas';
import { cartaDeCambio, cartaGanadora, fuerza, paloDe } from '../motor/bazas';
import type { AccionTute, VistaTute } from '../juegos/tute';
import type { Agente } from './agente';
import { cartaParaResponder, cartaParaSalir } from './bazas-heuristica';
import { cartaDeCapote } from './tute-capote';

/**
 * IA básica del Tute: la heurística de bazas de la Brisca más los cantes.
 * Es determinista: no usa el azar que recibe.
 */
export const iaTuteBasica: Agente<VistaTute, AccionTute> = {
  id: 'tute-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    return { accion: elegir(vista, acciones, true), azar };
  },
};

/**
 * La IA básica en las simulaciones de la difícil: igual, pero sin buscar si el capote es seguro
 * para cantarlo, que es caro y en una simulación apenas cambia su valor. Quien ya lo cantó sí
 * juega la línea que lo asegura.
 */
export const iaTuteBasicaEnSimulacion: Agente<VistaTute, AccionTute> = {
  id: 'tute-basica-simulacion',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    return { accion: elegir(vista, acciones, false), azar };
  },
};

function elegir(
  vista: VistaTute,
  acciones: readonly AccionTute[],
  buscaCapote: boolean,
): AccionTute {
  // 1. El tute gana la mano en el acto.
  const tute = acciones.find((a) => a.tipo === 'cantarTute');
  if (tute) return tute;

  // 2. Cantar siempre que se pueda: las 40 antes que las 20.
  const cantes = acciones.filter(
    (a): a is Extract<AccionTute, { tipo: 'cantar' }> => a.tipo === 'cantar',
  );
  const cante = cantes.find((a) => a.palo === vista.triunfo) ?? cantes[0];
  if (cante) return cante;

  // 3. En el habanero, capote solo si está asegurado; y quien lo cantó juega la carta que lo asegura.
  const cartas = acciones.flatMap((a) => (a.tipo === 'jugar' ? [a.carta] : []));
  if (vista.config.modalidad === 'habanero') {
    const capote = acciones.find((a) => a.tipo === 'cantarCapote');
    if (capote && buscaCapote && cartaDeCapote(vista) !== null) return capote;
    if (vista.capote === vista.asiento && cartas.length > 0) {
      const segura = cartaDeCapote(vista);
      if (segura !== null && cartas.includes(segura)) return { tipo: 'jugar', carta: segura };
    }
    // Contra un capote, ganar la baza en curso en cuanto se pueda, con la carta más baja.
    if (vista.capote !== undefined && vista.capote !== vista.asiento && vista.mesa.length > 0) {
      const ganan = cartas
        .filter((c) => {
          const mesa = [...vista.mesa, { asiento: vista.asiento!, carta: c }];
          return cartaGanadora(mesa, vista.triunfo).asiento === vista.asiento;
        })
        .sort((a, b) => fuerzaConTriunfo(a, vista) - fuerzaConTriunfo(b, vista));
      if (ganan.length > 0) return { tipo: 'jugar', carta: ganan[0]! };
    }
  }

  // 4. La muestra que se recibe siempre vale más que la carta que se entrega. Con 3, el pinte
  //    se cambia salvo que la carta de cambio sea el único triunfo y el pinte no sea el As.
  const cambio = acciones.find((a) => a.tipo === 'cambiarSiete');
  if (cambio && cambiaElPinte(vista)) return cambio;

  // 5. Se guardan el rey y el caballo de las parejas que aún se pueden cantar.
  const guardadas = cartasDeParejas(vista);
  const libres = cartas.filter((c) => !guardadas.has(c));
  const candidatas = libres.length > 0 ? libres : cartas;

  const carta =
    vista.mesa.length === 0
      ? cartaParaSalir(vista.triunfo, candidatas)
      : cartaParaResponder(
          {
            asiento: vista.asiento!,
            jugadores: vista.config.jugadores,
            triunfo: vista.triunfo,
            mesa: vista.mesa,
          },
          candidatas,
        );
  return { tipo: 'jugar', carta };
}

/** Los triunfos valen más que cualquier carta de otro palo. */
const fuerzaConTriunfo = (c: IdCarta, vista: VistaTute) =>
  fuerza(c) + (paloDe(c) === vista.triunfo ? 100 : 0);

function cambiaElPinte(vista: VistaTute): boolean {
  if (vista.pinte === undefined) return true;
  const mano = vista.miMano ?? [];
  const triunfos = mano.filter((c) => paloDe(c) === vista.triunfo);
  const soloElDeCambio = triunfos.length === 1 && triunfos[0] === cartaDeCambio(vista.pinte);
  return !soloElDeCambio || vista.pinte === `${vista.triunfo}-1`;
}

/** Reyes y caballos de los palos en los que la mano propia aún puede cantar. */
function cartasDeParejas(vista: VistaTute): Set<IdCarta> {
  const mano = vista.miMano ?? [];
  const guardadas = new Set<IdCarta>();
  for (const palo of PALOS_ESPANOLES) {
    const rey: IdCarta = `${palo}-12`;
    const caballo: IdCarta = `${palo}-11`;
    const cantado = vista.cantes.some((c) => c.palo === palo);
    if (!cantado && mano.includes(rey) && mano.includes(caballo)) {
      guardadas.add(rey);
      guardadas.add(caballo);
    }
  }
  return guardadas;
}
