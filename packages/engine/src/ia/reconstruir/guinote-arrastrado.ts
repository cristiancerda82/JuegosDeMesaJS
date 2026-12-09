import { Generador, type EstadoAzar } from '../../baraja/azar';
import { barajar } from '../../baraja/barajar';
import { cartasFuera, crearBaraja, type IdCarta, type PaloEspanol } from '../../baraja/cartas';
import {
  guinoteArrastrado,
  type AccionGuinoteArrastrado,
  type EstadoGuinoteArrastrado,
  type VistaGuinoteArrastrado,
} from '../../juegos/guinote-arrastrado';
import type { ConfigGuinote } from '../../juegos/guinote';
import { cartaGanadora, paloDe, VALORES_GUINOTE, type CartaJugada } from '../../motor/bazas';
import type { Asiento } from '../../motor/contrato';
import type { Simulable } from '../niveles';
import { repartirConFallos } from './butifarra';
import { bonoPartida } from './comun';

/** Ganar la partida pesa más que los tantos de una mano. */
const PREMIO_LIDER = 20;

/**
 * Palos que cada asiento seguro que no tiene: quien no siguió el palo de salida no lo tiene, y
 * quien además no echó triunfo no tiene triunfos, salvo que pudiera contrafallar (la baza la
 * ganaba ya un triunfo y el contrafallo está permitido).
 */
export function fallosArrastrado(
  bazas: readonly (readonly CartaJugada[])[],
  triunfo: PaloEspanol,
  jugadores: number,
  contrafallo: boolean,
): Set<PaloEspanol>[] {
  const fallos = Array.from({ length: jugadores }, () => new Set<PaloEspanol>());
  for (const cartas of bazas) {
    if (cartas.length === 0) continue;
    const salida = paloDe(cartas[0]!.carta);
    cartas.forEach((j, i) => {
      if (i === 0 || paloDe(j.carta) === salida) return;
      fallos[j.asiento]!.add(salida);
      if (paloDe(j.carta) === triunfo) return;
      const gana = cartaGanadora(cartas.slice(0, i), triunfo, VALORES_GUINOTE).carta;
      if (!contrafallo || paloDe(gana) !== triunfo) fallos[j.asiento]!.add(triunfo);
    });
  }
  return fallos;
}

/**
 * Un estado coherente con la vista: las manos ajenas al azar, sin los palos que cada uno ha
 * demostrado no tener, y con la carta del que reparte en su mano mientras no la juegue.
 */
export function reconstruirGuinoteArrastrado(
  vista: VistaGuinoteArrastrado,
  azar: EstadoAzar,
): EstadoGuinoteArrastrado {
  const yo = vista.asiento;
  const triunfoAjeno =
    vista.cartaTriunfo !== null && vista.repartidor !== yo ? vista.cartaTriunfo : null;
  const ocultas = cartasFuera(
    crearBaraja('espanola40'),
    vista.miMano ?? [],
    vista.mesa.map((j) => j.carta),
    vista.pinte === undefined ? [] : [vista.pinte],
    triunfoAjeno === null ? [] : [triunfoAjeno],
    vista.jugadas,
  );
  // Los palos que cada uno no tiene, también por lo que ha echado en la baza en curso.
  const fallos = fallosArrastrado(
    [...vista.bazasJugadas, vista.mesa],
    vista.triunfo,
    vista.cartasEnMano.length,
    vista.config.sobrefalloLibre === true,
  );
  const huecos = vista.cartasEnMano.map((n, a) =>
    a === yo ? 0 : a === vista.repartidor && triunfoAjeno !== null ? n - 1 : n,
  );
  const { cartas, azar: azarReparto } = barajar(ocultas, azar);
  let repartidas: IdCarta[][];
  try {
    repartidas = repartirConFallos(cartas, huecos, fallos, new Generador(azarReparto));
  } catch {
    // Sin poder cumplir lo que se sabe (no debería pasar), al azar respetando los tamaños.
    let i = 0;
    repartidas = huecos.map((n) => cartas.slice(i, (i += n)));
  }
  const manos = vista.cartasEnMano.map((_, a) => {
    if (a === yo && vista.miMano) return [...vista.miMano];
    if (a === vista.repartidor && triunfoAjeno !== null) {
      return [...repartidas[a]!, triunfoAjeno];
    }
    return repartidas[a]!;
  });
  return {
    config: vista.config,
    azar,
    repartidor: vista.repartidor,
    ...(vista.pinte !== undefined && { pinte: vista.pinte }),
    cartaTriunfo: vista.cartaTriunfo,
    triunfo: vista.triunfo,
    manos,
    mesa: [...vista.mesa],
    turno: vista.turno ?? 0,
    puntos: [...vista.puntos],
    bazas: [...vista.bazas],
    bazasJugadas: [...vista.bazasJugadas],
    ultimaBaza: vista.ultimaBaza,
    cantes: [...vista.cantes],
    puedeCantar: vista.puedeCantar,
    resultadosManos: [...vista.resultadosManos],
    totales: [...vista.totales],
  };
}

/** Tantos de la mano de cada uno: los del resultado si se cerró, o bazas y cantes si no. */
function tantosMano(inicio: EstadoGuinoteArrastrado, final: EstadoGuinoteArrastrado): number[] {
  const cerrada = final.resultadosManos[inicio.resultadosManos.length];
  if (cerrada) return [...cerrada.puntos];
  const tantos = [...final.puntos];
  for (const c of final.cantes) tantos[c.asiento]! += c.puntos;
  return tantos;
}

export const SIMULABLE_GUINOTE_ARRASTRADO: Simulable<
  ConfigGuinote,
  EstadoGuinoteArrastrado,
  AccionGuinoteArrastrado,
  VistaGuinoteArrastrado
> = {
  juego: guinoteArrastrado,
  reconstruir: reconstruirGuinoteArrastrado,
  manoTerminada: (inicio, e) => e.resultadosManos.length > inicio.resultadosManos.length,
  valorar(inicio, final, asiento: Asiento) {
    const tantos = tantosMano(inicio, final);
    // Los acumulados tras la mano: cuenta ir por delante del mejor de los rivales.
    const totales = inicio.totales.map((t, a) => t + tantos[a]!);
    const mejorRival = Math.max(...totales.filter((_, a) => a !== asiento));
    const otros = tantos.filter((_, a) => a !== asiento);
    const media = otros.reduce((s, t) => s + t, 0) / otros.length;
    const lider = totales[asiento]! > mejorRival ? PREMIO_LIDER : 0;
    return (
      tantos[asiento]! -
      media +
      (totales[asiento]! - mejorRival) / 2 +
      lider +
      bonoPartida(guinoteArrastrado.resultado(final), asiento)
    );
  },
  reconstrucciones: 24,
  presupuesto: 200,
};
