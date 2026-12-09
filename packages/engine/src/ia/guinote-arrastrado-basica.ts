import { crearBaraja, PALOS_ESPANOLES, type IdCarta } from '../baraja/cartas';
import type { AccionGuinoteArrastrado, VistaGuinoteArrastrado } from '../juegos/guinote-arrastrado';
import {
  cartaDeCambio,
  cartaGanadora,
  fuerza,
  paloDe,
  puntosDe,
  VALORES_GUINOTE,
} from '../motor/bazas';
import { fallosArrastrado } from './reconstruir/guinote-arrastrado';
import type { Agente } from './agente';
import { cartaParaResponder, cartaParaSalir } from './bazas-heuristica';

/**
 * IA básica del Guiñote arrastrado: la del Tute arrastrado con el orden del Guiñote y la Sota
 * en los cantes. Es determinista: no usa el azar que recibe.
 */
export const iaGuinoteArrastradoBasica: Agente<VistaGuinoteArrastrado, AccionGuinoteArrastrado> = {
  id: 'guinote-arrastrado-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    return { accion: elegir(vista, acciones), azar };
  },
};

function elegir(
  vista: VistaGuinoteArrastrado,
  acciones: readonly AccionGuinoteArrastrado[],
): AccionGuinoteArrastrado {
  // 1. El tute gana la partida en el acto.
  const tute = acciones.find((a) => a.tipo === 'cantarTute');
  if (tute) return tute;

  // 2. Cantar siempre que se pueda (el motor ya obliga a las cuarenta antes que las veinte).
  const cante = acciones.find((a) => a.tipo === 'cantar');
  if (cante) return cante;

  // 3. El pinte se cambia salvo que la carta de cambio sea el único triunfo y el pinte no sea el As.
  const cambio = acciones.find((a) => a.tipo === 'cambiarSiete');
  if (cambio && cambiaElPinte(vista)) return cambio;

  // 4. Se guardan el Rey y la Sota de las parejas que aún se pueden cantar.
  const cartas = acciones.flatMap((a) => (a.tipo === 'jugar' ? [a.carta] : []));
  const guardadas = cartasDeParejas(vista);
  const libres = cartas.filter((c) => !guardadas.has(c));
  const candidatas = libres.length > 0 ? libres : cartas;

  const carta =
    vista.mesa.length === 0
      ? (salidaMaestra(vista, candidatas) ??
        cartaParaSalir(vista.triunfo, candidatas, VALORES_GUINOTE))
      : (respuestaMaestra(vista, candidatas) ??
        cartaParaResponder(
          {
            asiento: vista.asiento!,
            jugadores: vista.config.jugadores,
            triunfo: vista.triunfo,
            mesa: vista.mesa,
            valores: VALORES_GUINOTE,
            // Cada uno por su cuenta: nadie es compañero.
            companero: () => false,
          },
          candidatas,
        ));
  return { tipo: 'jugar', carta };
}

/** Las cartas que aún no ha visto: ni en su mano, ni jugadas, ni a la vista en la mesa. */
function noVistas(vista: VistaGuinoteArrastrado): Set<IdCarta> {
  const vistas = new Set<IdCarta>([
    ...(vista.miMano ?? []),
    ...vista.jugadas,
    ...vista.mesa.map((j) => j.carta),
    ...(vista.pinte === undefined ? [] : [vista.pinte]),
  ]);
  return new Set(crearBaraja('espanola40').filter((c) => !vistas.has(c)));
}

/** Ninguna carta que no ha visto la supera dentro de su palo. */
function esMaestra(c: IdCarta, ocultas: Set<IdCarta>): boolean {
  const f = fuerza(c, VALORES_GUINOTE);
  for (const o of ocultas) {
    if (paloDe(o) === paloDe(c) && fuerza(o, VALORES_GUINOTE) > f) return false;
  }
  return true;
}

/**
 * Al salir, «arrastrar»: con el triunfo más alto que queda y al menos 3 triunfos, sale con él para
 * sacar los triunfos de los demás; si no, con una carta de puntos que nadie supera en un palo que
 * ningún rival ha demostrado no tener (o que ya no puede fallar).
 */
function salidaMaestra(
  vista: VistaGuinoteArrastrado,
  candidatas: readonly IdCarta[],
): IdCarta | null {
  const ocultas = noVistas(vista);
  const triunfos = candidatas.filter((c) => paloDe(c) === vista.triunfo);
  const triunfosFuera = [...ocultas].some((c) => paloDe(c) === vista.triunfo);
  if (triunfosFuera && triunfos.length >= 3) {
    const alto = triunfos.find((c) => esMaestra(c, ocultas));
    if (alto) return alto;
  }
  const fallos = fallosArrastrado(
    vista.bazasJugadas,
    vista.triunfo,
    vista.cartasEnMano.length,
    vista.config.sobrefalloLibre === true,
  );
  // Un rival que no tiene el palo puede fallar, salvo que tampoco tenga triunfos.
  const seguro = (c: IdCarta) =>
    fallos.every((f, a) => a === vista.asiento || !f.has(paloDe(c)) || f.has(vista.triunfo));
  const maestras = candidatas.filter(
    (c) =>
      paloDe(c) !== vista.triunfo &&
      puntosDe(c, VALORES_GUINOTE) > 0 &&
      esMaestra(c, ocultas) &&
      seguro(c),
  );
  return (
    maestras.sort((a, b) => puntosDe(b, VALORES_GUINOTE) - puntosDe(a, VALORES_GUINOTE))[0] ?? null
  );
}

/**
 * Al responder sin ser el último: si puede ganar con una carta que nadie supera en su palo y
 * todos los que faltan por jugar tienen que seguirlo (o no tienen triunfos), la baza es suya.
 */
function respuestaMaestra(
  vista: VistaGuinoteArrastrado,
  candidatas: readonly IdCarta[],
): IdCarta | null {
  const n = vista.cartasEnMano.length;
  if (vista.mesa.length === n - 1) return null;
  const ocultas = noVistas(vista);
  const fallos = fallosArrastrado(
    [...vista.bazasJugadas, vista.mesa],
    vista.triunfo,
    n,
    vista.config.sobrefalloLibre === true,
  );
  const salida = paloDe(vista.mesa[0]!.carta);
  const faltan = Array.from(
    { length: n - 1 - vista.mesa.length },
    (_, i) => (vista.asiento! + 1 + i) % n,
  );
  const gana = (c: IdCarta) =>
    cartaGanadora(
      [...vista.mesa, { asiento: vista.asiento!, carta: c }],
      vista.triunfo,
      VALORES_GUINOTE,
    ).asiento === vista.asiento;
  const seguras = candidatas.filter((c) => {
    if (!gana(c) || !esMaestra(c, ocultas)) return false;
    if (paloDe(c) === vista.triunfo) return true;
    // Sin triunfo, solo si nadie de los que faltan puede fallar.
    return faltan.every((a) => !fallos[a]!.has(salida) || fallos[a]!.has(vista.triunfo));
  });
  if (seguras.length === 0) return null;
  const enMesa = vista.mesa.reduce((s, j) => s + puntosDe(j.carta, VALORES_GUINOTE), 0);
  // La que menos cuesta entre las seguras, si la baza tiene puntos o la carta los suma.
  const mejor = [...seguras].sort(
    (a, b) =>
      (paloDe(a) === vista.triunfo ? 1 : 0) - (paloDe(b) === vista.triunfo ? 1 : 0) ||
      fuerza(a, VALORES_GUINOTE) - fuerza(b, VALORES_GUINOTE),
  )[0]!;
  return enMesa + puntosDe(mejor, VALORES_GUINOTE) > 0 ? mejor : null;
}

export function cambiaElPinte(vista: VistaGuinoteArrastrado): boolean {
  if (vista.pinte === undefined) return false;
  const triunfos = (vista.miMano ?? []).filter((c) => paloDe(c) === vista.triunfo);
  const soloElDeCambio =
    triunfos.length === 1 && triunfos[0] === cartaDeCambio(vista.pinte, VALORES_GUINOTE);
  return !soloElDeCambio || vista.pinte === `${vista.triunfo}-1`;
}

/** Reyes y Sotas de los palos en los que la mano propia aún puede cantar. */
function cartasDeParejas(vista: VistaGuinoteArrastrado): Set<IdCarta> {
  const mano = vista.miMano ?? [];
  const guardadas = new Set<IdCarta>();
  for (const palo of PALOS_ESPANOLES) {
    const rey: IdCarta = `${palo}-12`;
    const sota: IdCarta = `${palo}-10`;
    if (!vista.cantes.some((c) => c.palo === palo) && mano.includes(rey) && mano.includes(sota)) {
      guardadas.add(rey);
      guardadas.add(sota);
    }
  }
  return guardadas;
}
