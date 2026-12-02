import type { EstadoAzar } from '../../baraja/azar';
import { cartasFuera, crearBaraja } from '../../baraja/cartas';
import {
  escoba,
  puntuarMano,
  type AccionEscoba,
  type ConfigEscoba,
  type EstadoEscoba,
  type ResultadoManoEscoba,
  type VistaEscoba,
} from '../../juegos/escoba';
import { bandoSegun } from '../../motor/bazas';
import type { Simulable } from '../niveles';
import { bonoPartida, manosOcultas, Ocultas } from './comun';

/**
 * Un estado de Escoba coherente con la vista: manos ajenas, mazo y cartas recogidas, al azar.
 * Las recogidas quedan boca abajo y no se pueden consultar (spec juego-escoba): de ellas solo
 * se sabe cuántas son.
 */
export function reconstruirEscoba(vista: VistaEscoba, azar: EstadoAzar): EstadoEscoba {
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
    escobas: [...vista.escobas],
    ultimoEnRecoger: vista.ultimoEnRecoger,
    ultimaJugada: vista.ultimaJugada,
    resultadosManos: [...vista.resultadosManos],
  };
}

/**
 * Puntos de la mano para el bando `mio` menos la media de los demás. Los puntos van de uno en
 * uno y empatan a menudo: el recuento (cartas, oros y sietes) desempata.
 */
function diferencia(r: ResultadoManoEscoba, mio: number): number {
  const valor = (b: number) => {
    const c = r.recuento[b]!;
    return r.puntos[b]!.total + 0.02 * c.cartas + 0.05 * c.oros + 0.1 * c.sietes;
  };
  const otros = r.puntos.map((_, b) => b).filter((b) => b !== mio);
  return valor(mio) - otros.reduce((s, b) => s + valor(b), 0) / otros.length;
}

export const SIMULABLE_ESCOBA: Simulable<ConfigEscoba, EstadoEscoba, AccionEscoba, VistaEscoba> = {
  juego: escoba,
  reconstruir: reconstruirEscoba,
  manoTerminada: (inicio, e) => e.resultadosManos.length > inicio.resultadosManos.length,
  valorar(inicio, final, asiento) {
    const r =
      final.resultadosManos[inicio.resultadosManos.length] ??
      puntuarMano(final.recogidas, final.escobas, final.config.premios === true);
    return (
      diferencia(r, bandoSegun(final.config, asiento)) +
      bonoPartida(escoba.resultado(final), asiento)
    );
  },
  reconstrucciones: 20,
  presupuesto: 120,
};
