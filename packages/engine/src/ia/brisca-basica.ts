import type { IdCarta } from '../baraja/cartas';
import type { AccionBrisca, VistaBrisca } from '../juegos/brisca';
import { bandoSegun, cartaGanadora, fuerza, paloDe, puntosDe } from '../motor/bazas';
import { aleatorio, type Agente } from './agente';
import { cartaParaResponder, cartaParaSalir } from './bazas-heuristica';

/**
 * IA básica de la Brisca: reglas en orden de prioridad, sin búsqueda.
 * Es determinista: no usa el azar que recibe.
 */
export const iaBriscaBasica: Agente<VistaBrisca, AccionBrisca> = {
  id: 'brisca-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    // A ciegas no hay nada que decidir: una carta cualquiera.
    if (vista.config.ciegas === true)
      return aleatorio<VistaBrisca, AccionBrisca>().decidir(vista, acciones, azar);
    if (vista.config.alReves === true) return { accion: elegirAlReves(vista, acciones), azar };
    return { accion: elegir(vista, acciones), azar };
  },
};

function elegir(vista: VistaBrisca, acciones: readonly AccionBrisca[]): AccionBrisca {
  // La muestra que se recibe siempre vale más que la carta que se entrega.
  const cambio = acciones.find((a) => a.tipo === 'cambiarMuestra');
  if (cambio) return cambio;

  const cartas = acciones.flatMap((a) => (a.tipo === 'jugar' ? [a.carta] : []));
  const carta =
    vista.mesa.length === 0
      ? cartaParaSalir(vista.triunfo, cartas)
      : cartaParaResponder(
          {
            asiento: vista.asiento!,
            jugadores: vista.config.jugadores,
            triunfo: vista.triunfo,
            mesa: vista.mesa,
          },
          cartas,
        );
  return { tipo: 'jugar', carta };
}

/**
 * Al revés: no ganar bazas. Responde con la carta que no gana y más tantos regala; si todas
 * ganan, la que menos suma. Sale con la que menos puede ganar. No cambia la muestra: solo le
 * daría un triunfo más alto que el que entrega.
 */
function elegirAlReves(vista: VistaBrisca, acciones: readonly AccionBrisca[]): AccionBrisca {
  const cartas = acciones.flatMap((a) => (a.tipo === 'jugar' ? [a.carta] : []));
  return { tipo: 'jugar', carta: cartaAlReves(vista, cartas) };
}

/** La carta que echa la básica al revés entre las jugables. */
export function cartaAlReves(vista: VistaBrisca, cartas: readonly IdCarta[]): IdCarta {
  const triunfo = (c: IdCarta) => (paloDe(c) === vista.triunfo ? 1 : 0);
  if (vista.mesa.length === 0) {
    // Lo que menos gana: no triunfo, pocos tantos y poca fuerza.
    return menor(cartas, (c) => [triunfo(c), puntosDe(c), fuerza(c)]);
  }
  const asiento = vista.asiento!;
  const mio = bandoSegun(vista.config, asiento);
  const gana = (c: IdCarta) => {
    const mejor = cartaGanadora([...vista.mesa, { asiento, carta: c }], vista.triunfo);
    return bandoSegun(vista.config, mejor.asiento) === mio;
  };
  const pierden = cartas.filter((c) => !gana(c));
  if (pierden.length > 0) {
    // Regalar la carta con más tantos (y, a igualdad, la más fuerte, que más ganaría después).
    return menor(pierden, (c) => [-puntosDe(c), -fuerza(c)]);
  }
  // Todas ganan: sumar lo mínimo y quitarse de paso la carta más fuerte.
  return menor(cartas, (c) => [puntosDe(c), -fuerza(c)]);
}

/** La carta con la clave menor, comparando las claves en orden. */
function menor(cartas: readonly IdCarta[], clave: (c: IdCarta) => readonly number[]): IdCarta {
  let mejor = cartas[0]!;
  let claveMejor = clave(mejor);
  for (const c of cartas.slice(1)) {
    const k = clave(c);
    const i = k.findIndex((v, j) => v !== claveMejor[j]);
    if (i !== -1 && k[i]! < claveMejor[i]!) {
      mejor = c;
      claveMejor = k;
    }
  }
  return mejor;
}
