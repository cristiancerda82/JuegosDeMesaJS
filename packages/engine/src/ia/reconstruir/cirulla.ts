import type { EstadoAzar } from '../../baraja/azar';
import { cartasFuera, crearBaraja } from '../../baraja/cartas';
import {
  cirulla,
  puntuarManoCirulla,
  type AccionCirulla,
  type ConfigCirulla,
  type EstadoCirulla,
  type ResultadoManoCirulla,
  type VistaCirulla,
} from '../../juegos/cirulla';
import { bandoSegun } from '../../motor/bazas';
import type { Simulable } from '../niveles';
import { bonoPartida, Ocultas } from './comun';

/**
 * Un estado de Cirulla coherente con la vista: las cartas acusadas, en la mano de quien las
 * enseñó; el resto de las manos ajenas, el mazo y las recogidas, al azar (de las recogidas solo
 * se sabe cuántas son).
 */
export function reconstruirCirulla(vista: VistaCirulla, azar: EstadoAzar): EstadoCirulla {
  const yo = vista.asiento;
  const acusadasAjenas = vista.acusadas.flatMap((m, a) => (a === yo ? [] : m));
  const ocultas = new Ocultas(
    cartasFuera(crearBaraja('espanola40'), vista.miMano ?? [], vista.mesa, acusadasAjenas),
    azar,
  );
  const manos = vista.cartasEnMano.map((n, a) => {
    if (a === yo && vista.miMano) return [...vista.miMano];
    const vistas = vista.acusadas[a] ?? [];
    return [...vistas, ...ocultas.tomar(n - vistas.length)];
  });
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
    acusadas: vista.acusadas.map((m) => [...m]),
    acuses: [...vista.acuses],
    mesaInicial: vista.mesaInicial,
    ultimoEnRecoger: vista.ultimoEnRecoger,
    ultimaJugada: vista.ultimaJugada,
    puntos: vista.puntos,
    resultadosManos: [...vista.resultadosManos],
  };
}

/** Puntos de la mano del bando `mio` menos la media de los demás, con el recuento para desempatar. */
function diferencia(r: Pick<ResultadoManoCirulla, 'recuento' | 'puntos'>, mio: number): number {
  const valor = (b: number) => {
    const c = r.recuento[b]!;
    return r.puntos[b]!.total + 0.02 * c.cartas + 0.05 * c.oros + 0.01 * c.primiera;
  };
  const otros = r.puntos.map((_, b) => b).filter((b) => b !== mio);
  return valor(mio) - otros.reduce((s, b) => s + valor(b), 0) / otros.length;
}

export const SIMULABLE_CIRULLA: Simulable<
  ConfigCirulla,
  EstadoCirulla,
  AccionCirulla,
  VistaCirulla
> = {
  juego: cirulla,
  reconstruir: reconstruirCirulla,
  manoTerminada: (inicio, e) => e.resultadosManos.length > inicio.resultadosManos.length,
  valorar(inicio, final, asiento) {
    const r =
      final.resultadosManos[inicio.resultadosManos.length] ??
      puntuarManoCirulla(final.recogidas, final.scopas);
    return (
      diferencia(r, bandoSegun(final.config, asiento)) +
      bonoPartida(cirulla.resultado(final), asiento)
    );
  },
  reconstrucciones: 30,
  presupuesto: 300,
  // Como en la Scopa: con 4 se simulan 24 jugadas para no pasar del tiempo.
  horizonte: 24,
};
