import type { EstadoAzar } from '../../baraja/azar';
import { cartasFuera, type IdCarta } from '../../baraja/cartas';
import {
  barajaBrisca,
  brisca,
  type AccionBrisca,
  type ConfigBrisca,
  type EstadoBrisca,
  type VistaBrisca,
  paloDe,
  puntosDe,
} from '../../juegos/brisca';
import { bandoSegun, numBandos } from '../../motor/bazas';
import type { Simulable } from '../niveles';
import { bonoPartida, Ocultas } from './comun';

/** Un estado de Brisca coherente con la vista: manos ajenas y mazo, al azar. */
export function reconstruirBrisca(vista: VistaBrisca, azar: EstadoAzar): EstadoBrisca {
  const ocultas = new Ocultas(
    cartasFuera(
      barajaBrisca(vista.config),
      vista.miMano ?? [],
      vista.mesa.map((j) => j.carta),
      vista.muestra === null ? [] : [vista.muestra],
      vista.jugadas,
    ),
    azar,
  );
  const companero = vista.senas ? (vista.asiento! + 2) % 4 : -1;
  // Con señas, el compañero recibe primero sus cartas señaladas y luego otras que no las contradigan.
  const manoCompanero = vista.senas ? manoSegunSenas(vista, ocultas) : null;
  // A ciegas la mano propia tampoco se ve: se reconstruye como las demás.
  const ciegas = vista.config.ciegas === true;
  const manos = vista.cartasEnMano.map((n, a) =>
    a === vista.asiento && vista.miMano && !ciegas
      ? [...vista.miMano]
      : a === companero
        ? manoCompanero!
        : ocultas.tomar(n),
  );
  return {
    config: vista.config,
    azar,
    repartidor: vista.repartidor,
    mazo: ocultas.tomar(vista.mazo),
    muestra: vista.muestra,
    triunfo: vista.triunfo,
    manos,
    mesa: [...vista.mesa],
    turno: vista.turno ?? 0,
    puntos: [...vista.puntos],
    bazas: [...vista.bazas],
    ultimaBaza: vista.ultimaBaza,
    resultadosManos: [...vista.resultadosManos],
  };
}

function manoSegunSenas(vista: VistaBrisca, ocultas: Ocultas<IdCarta>): IdCarta[] {
  const { cartas, sinTriunfo } = vista.senas!;
  const n = vista.cartasEnMano[(vista.asiento! + 2) % 4]!;
  const triunfoSinPuntos = (c: IdCarta) => paloDe(c) === vista.triunfo && puntosDe(c) === 0;
  // «Ninguna»: tiene triunfos, pero sin puntos, así que al menos uno de esos.
  const fijas = [
    ...cartas,
    ...(cartas.length === 0 && !sinTriunfo ? [ocultas.todas.find(triunfoSinPuntos)!] : []),
  ];
  const elegidas = ocultas.sacar(fijas);
  const admite = (c: IdCarta) =>
    paloDe(c) !== vista.triunfo || (!sinTriunfo && triunfoSinPuntos(c));
  return [...elegidas, ...ocultas.sacar(ocultas.todas.filter(admite).slice(0, n - fijas.length))];
}

/** Puntos de la mano por bando: los del resultado si ya se cerró, o los que lleva. */
function puntosMano(inicio: EstadoBrisca, final: EstadoBrisca): number[] {
  const cerrada = final.resultadosManos[inicio.resultadosManos.length];
  if (cerrada) return [...cerrada.puntos];
  const puntos = new Array<number>(numBandos(final.config)).fill(0);
  final.puntos.forEach((p, a) => (puntos[bandoSegun(final.config, a)]! += p));
  return puntos;
}

export const SIMULABLE_BRISCA: Simulable<ConfigBrisca, EstadoBrisca, AccionBrisca, VistaBrisca> = {
  juego: brisca,
  reconstruir: reconstruirBrisca,
  manoTerminada: (inicio, e) => e.resultadosManos.length > inicio.resultadosManos.length,
  valorar(inicio, final, asiento) {
    const puntos = puntosMano(inicio, final);
    const mio = bandoSegun(final.config, asiento);
    // Lo propio frente a la media de los demás bandos (al revés, cuanto menos, mejor).
    const otros = puntos.filter((_, b) => b !== mio);
    const media = otros.reduce((s, p) => s + p, 0) / otros.length;
    const diferencia = final.config.alReves === true ? media - puntos[mio]! : puntos[mio]! - media;
    return diferencia + bonoPartida(brisca.resultado(final), asiento);
  },
  reconstrucciones: 40,
  presupuesto: 160,
};
