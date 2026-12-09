import { Generador, type EstadoAzar } from '../../baraja/azar';
import { barajar } from '../../baraja/barajar';
import { cartasFuera, crearBaraja, type IdCarta, type PaloEspanol } from '../../baraja/cartas';
import {
  tomate,
  type AccionTomate,
  type ConfigTomate,
  type EstadoTomate,
  type VistaTomate,
} from '../../juegos/tomate';
import type { Simulable } from '../niveles';
import { repartirConFallos } from './butifarra';
import { bonoPartida } from './comun';
import { fallosJulepe } from './julepe';

/**
 * Un estado de Tomate coherente con la vista (design, decisión 4): las manos ajenas, el mazo y
 * los descartes al azar, respetando los fallos vistos en las bazas. La muestra, en la mesa o en
 * la mano de quien la tomó, no se reparte.
 */
export function reconstruirTomate(vista: VistaTomate, azar: EstadoAzar): EstadoTomate {
  const n = vista.config.jugadores;
  const yo = vista.asiento;
  const jugadas = vista.bazasJugadas.flatMap((b) => b.cartas.map((j) => j.carta));
  const mia = vista.miMano ?? [];
  // La muestra tomada va en la mano de quien da, si no es la propia.
  const muestraAjena =
    vista.muestraEnMano !== null && vista.repartidor !== yo ? vista.muestraEnMano : null;
  const { cartas, azar: azarReparto } = barajar(
    cartasFuera(
      crearBaraja('espanola40'),
      mia,
      vista.mesa.map((j) => j.carta),
      jugadas,
      vista.muestra === null ? [] : [vista.muestra],
      muestraAjena === null ? [] : [muestraAjena],
    ),
    azar,
  );
  // Los descartes: la carta que soltó quien tomó la muestra y la mano de quien tomó la baceta.
  const descartes =
    (vista.tomoMuestra && vista.fase !== 'descartar' ? 1 : 0) + (vista.baceta === null ? 0 : 3);
  // A ciegas, quien da tampoco conoce sus cartas: también son huecos.
  const huecos = [
    ...vista.cartasEnMano.map((c, a) =>
      a === yo ? c - mia.length : a === vista.repartidor && muestraAjena !== null ? c - 1 : c,
    ),
    vista.mazo,
    descartes,
  ];
  const fallos = [
    ...fallosJulepe([...vista.bazasJugadas.map((b) => b.cartas), vista.mesa], vista.triunfo, n),
    new Set<PaloEspanol>(),
    new Set<PaloEspanol>(),
  ];
  const repartidas = repartirConFallos(cartas, huecos, fallos, new Generador(azarReparto));
  const manos = Array.from({ length: n }, (_, a): IdCarta[] => {
    if (a === yo) return [...repartidas[a]!, ...mia];
    if (muestraAjena !== null && a === vista.repartidor) return [...repartidas[a]!, muestraAjena];
    return repartidas[a]!;
  });
  return {
    config: vista.config,
    azar,
    numeroMano: vista.numeroMano,
    repartidor: vista.repartidor,
    manos,
    mazo: repartidas[n]!,
    muestra: vista.muestra,
    triunfo: vista.triunfo,
    tomoMuestra: vista.tomoMuestra,
    muestraTomada: vista.muestraEnMano,
    descartes: repartidas[n + 1]!,
    fase: vista.fase,
    turno: vista.turno ?? 0,
    juega: [...vista.juega],
    baceta: vista.baceta,
    mesa: [...vista.mesa],
    bazasJugadas: [...vista.bazasJugadas],
    bazas: [...vista.bazas],
    plato: vista.plato,
    platoMano: vista.platoMano,
    fichas: [...vista.fichas],
    eliminados: [...vista.eliminados],
    resultadosManos: [...vista.resultadosManos],
    ultimaBaza: vista.ultimaBaza,
  };
}

export const SIMULABLE_TOMATE: Simulable<ConfigTomate, EstadoTomate, AccionTomate, VistaTomate> = {
  juego: tomate,
  reconstruir: reconstruirTomate,
  manoTerminada: (inicio, e) => e.resultadosManos.length > inicio.resultadosManos.length,
  valorar(inicio, final, asiento) {
    const bono = bonoPartida(tomate.resultado(final), asiento);
    const r = final.resultadosManos[inicio.resultadosManos.length];
    if (!r) return bono;
    return r.cobrado[asiento]! - r.tomate[asiento]! + bono;
  },
  // Tomar la muestra se decide a ciegas: lo decide la base.
  decideLaBase: (vista) => vista.fase === 'muestra',
  reconstrucciones: 24,
  presupuesto: 160,
};
