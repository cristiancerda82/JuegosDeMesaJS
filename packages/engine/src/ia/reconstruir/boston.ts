import { Generador, type EstadoAzar } from '../../baraja/azar';
import { barajar } from '../../baraja/barajar';
import { cartasFuera, crearBaraja } from '../../baraja/cartas';
import {
  boston,
  paloBoston,
  type AccionBoston,
  type ConfigBoston,
  type EstadoBoston,
  type VistaBoston,
} from '../../juegos/boston';
import type { Simulable } from '../niveles';
import { bonoPartida } from './comun';
import { repartirConPermitidos } from './cuatrola';

/**
 * Un estado de Boston coherente con la vista, como el del Whist: las manos ajenas al azar entre
 * las cartas que no se ven, sin los palos de salida que cada uno no siguió (con el boston como
 * triunfo), y con la carta del triunfo en la mano del repartidor mientras no la haya jugado.
 */
export function reconstruirBoston(vista: VistaBoston, azar: EstadoAzar): EstadoBoston {
  const yo = vista.asiento;
  const triunfoAjeno =
    vista.cartaTriunfo !== null && vista.repartidor !== yo ? vista.cartaTriunfo : null;
  const { cartas, azar: azarReparto } = barajar(
    cartasFuera(
      crearBaraja('francesa52'),
      vista.miMano ?? [],
      vista.jugadas,
      vista.mesa.map((j) => j.carta),
      triunfoAjeno ? [triunfoAjeno] : [],
    ),
    azar,
  );
  const huecos = vista.cartasEnMano.map((n, a) =>
    a === yo ? 0 : a === vista.repartidor && triunfoAjeno ? n - 1 : n,
  );
  const repartidas = repartirConPermitidos(
    cartas,
    huecos,
    (a, c) => !vista.fallos[a]!.includes(paloBoston(c, vista.triunfo)),
    new Generador(azarReparto),
  );
  const manos = repartidas.map((m, a) => {
    if (a === yo && vista.miMano) return [...vista.miMano];
    if (a === vista.repartidor && triunfoAjeno) return [...m, triunfoAjeno];
    return m;
  });
  return {
    config: vista.config,
    azar,
    repartidor: vista.repartidor,
    manosJugadas: vista.manosJugadas,
    repartos: vista.repartos,
    manos,
    triunfo: vista.triunfo,
    cartaTriunfo: vista.cartaTriunfo,
    fase: vista.fase,
    turno: vista.turno ?? 0,
    dichos: [...vista.dichos],
    contrato: vista.contrato,
    mesa: [...vista.mesa],
    ultimaBaza: vista.ultimaBaza,
    bazas: [...vista.bazas],
    fallos: vista.fallos.map((f) => [...f]),
    plato: vista.plato,
    saldos: [...vista.saldos],
    resultadosManos: [...vista.resultadosManos],
  };
}

export const SIMULABLE_BOSTON: Simulable<ConfigBoston, EstadoBoston, AccionBoston, VistaBoston> = {
  juego: boston,
  reconstruir: reconstruirBoston,
  // Una mano en la que todos pasan también termina: se vuelve a repartir.
  manoTerminada: (inicio, e) =>
    e.resultadosManos.length > inicio.resultadosManos.length || e.repartos > inicio.repartos,
  valorar(inicio, final, asiento) {
    const cerrada = final.resultadosManos[inicio.resultadosManos.length];
    if (!cerrada) return 0;
    const media = cerrada.fichasMano.reduce((s, f) => s + f, 0) / cerrada.fichasMano.length;
    return cerrada.fichasMano[asiento]! - media + bonoPartida(boston.resultado(final), asiento);
  },
  reconstrucciones: 12,
  presupuesto: 80,
};
