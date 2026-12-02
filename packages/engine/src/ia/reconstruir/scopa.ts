import type { EstadoAzar } from '../../baraja/azar';
import { cartasFuera, crearBaraja } from '../../baraja/cartas';
import {
  puntuarManoScopa,
  scopa,
  type AccionScopa,
  type ConfigScopa,
  type EstadoScopa,
  type ResultadoManoScopa,
  type VistaScopa,
} from '../../juegos/scopa';
import { bandoSegun } from '../../motor/bazas';
import type { Simulable } from '../niveles';
import { bonoPartida, manosOcultas, Ocultas } from './comun';

/**
 * Un estado de Scopa coherente con la vista: manos ajenas, mazo y cartas recogidas, al azar.
 * Las recogidas quedan boca abajo (spec juego-scopa): de ellas solo se sabe cuántas son.
 */
export function reconstruirScopa(vista: VistaScopa, azar: EstadoAzar): EstadoScopa {
  const ocultas = new Ocultas(
    cartasFuera(crearBaraja('espanola40'), vista.miMano ?? [], vista.mesa),
    azar,
  );
  const manos = manosOcultas(vista.cartasEnMano, vista.asiento, vista.miMano, ocultas);
  const recogidas = vista.cartasRecogidas.map((n) => ocultas.tomar(n));
  return {
    config: vista.config,
    azar,
    repartidor: vista.repartidor,
    mazo: ocultas.tomar(vista.mazo),
    mesa: [...vista.mesa],
    manos,
    turno: vista.turno ?? 0,
    recogidas,
    scopas: [...vista.scopas],
    ultimoEnRecoger: vista.ultimoEnRecoger,
    ultimaJugada: vista.ultimaJugada,
    puntos: vista.puntos,
    resultadosManos: [...vista.resultadosManos],
  };
}

/** Puntos de la mano del bando `mio` menos la media de los demás, con el recuento para desempatar. */
function diferencia(r: Pick<ResultadoManoScopa, 'recuento' | 'puntos'>, mio: number): number {
  const valor = (b: number) => {
    const c = r.recuento[b]!;
    return r.puntos[b]!.total + 0.02 * c.cartas + 0.05 * c.oros + 0.01 * c.primiera;
  };
  const otros = r.puntos.map((_, b) => b).filter((b) => b !== mio);
  return valor(mio) - otros.reduce((s, b) => s + valor(b), 0) / otros.length;
}

export const SIMULABLE_SCOPA: Simulable<ConfigScopa, EstadoScopa, AccionScopa, VistaScopa> = {
  juego: scopa,
  reconstruir: reconstruirScopa,
  manoTerminada: (inicio, e) => e.resultadosManos.length > inicio.resultadosManos.length,
  valorar(inicio, final, asiento) {
    const r =
      final.resultadosManos[inicio.resultadosManos.length] ??
      puntuarManoScopa(final.recogidas, final.scopas);
    return (
      diferencia(r, bandoSegun(final.config, asiento)) +
      bonoPartida(scopa.resultado(final), asiento)
    );
  },
  reconstrucciones: 30,
  presupuesto: 300,
  // Con 4, la mano entera son 40 jugadas: se simulan 24 para no pasar del tiempo.
  horizonte: 24,
};
