import { Generador, type EstadoAzar } from '../../baraja/azar';
import {
  cartasCombinacionCuarenta,
  escaleraACuarenta,
  puedeTirarConCuarenta,
  puntosEnManoCuarenta,
  sePuedeUsarCuarenta,
  type AccionEscaleraCuarenta,
  type ConfigEscaleraCuarenta,
  type EstadoEscaleraCuarenta,
  type VistaEscaleraCuarenta,
} from '../../juegos/escalera-cuarenta';
import { cartasRemigio, type CartaRemigio } from '../../juegos/remigio-combinaciones';
import type { Asiento } from '../../motor/contrato';
import { descartesCuarenta, utilidadCuarenta } from '../escalera-cuarenta-basica';
import type { Simulable } from '../niveles';
import { bonoPartida, manosOcultas, Ocultas } from './comun';

/** Repartos que se prueban para que el del turno pueda poner la carta del montón. */
const INTENTOS_OBLIGADA = 60;

/** Descartes de la base que se simulan (los mejores según ella). */
const DESCARTES_SIMULADOS = 3;

/**
 * Un estado de Escalera a cuarenta coherente con la vista: el montón y las combinaciones son
 * públicos; las manos ajenas y el mazo se reparten al azar con las cartas que no se ven.
 */
export function reconstruirEscaleraCuarenta(
  vista: VistaEscaleraCuarenta,
  azar: EstadoAzar,
): EstadoEscaleraCuarenta {
  const vistas = new Set<CartaRemigio>([
    ...(vista.miMano ?? []),
    ...vista.monton,
    ...vista.combinaciones.flatMap(cartasCombinacionCuarenta),
  ]);
  // La carta que el del turno cogió del montón y aún no ha puesto sigue en su mano, la primera.
  const turno = vista.turno ?? 0;
  const obligada =
    vista.obligada !== null && turno !== vista.asiento && !vistas.has(vista.obligada)
      ? vista.obligada
      : null;
  if (obligada !== null) vistas.add(obligada);
  const cuantas = vista.cartasEnMano.map((n, a) => (obligada !== null && a === turno ? n - 1 : n));
  const repartir = (az: EstadoAzar) => {
    const ocultas = new Ocultas(
      cartasRemigio(true).filter((c) => !vistas.has(c)),
      az,
    );
    const manos = manosOcultas(cuantas, vista.asiento, vista.miMano, ocultas);
    return { manos, mazo: ocultas.tomar(ocultas.quedan) };
  };
  // Se sabe que con su mano puede poner esa carta (y, sin haber tirado, tirar con ella): se
  // reparte hasta que pueda, y si no se consigue, se queda el último reparto.
  const puede = (resto: readonly CartaRemigio[]) =>
    vista.tirado[turno]
      ? sePuedeUsarCuarenta(resto, obligada!, vista.combinaciones)
      : puedeTirarConCuarenta(resto, obligada!);
  const g = new Generador(azar);
  let reparto = repartir(azar);
  for (let intento = 1; obligada !== null && intento < INTENTOS_OBLIGADA; intento++) {
    if (puede(reparto.manos[turno]!)) break;
    g.siguiente();
    reparto = repartir(g.estado());
  }
  const manos = reparto.manos.map((m, a) =>
    obligada !== null && a === turno ? [obligada, ...m] : m,
  );
  const mazo = reparto.mazo;
  return {
    config: vista.config,
    azar,
    repartidor: vista.repartidor,
    numeroMano: vista.numeroMano,
    manos,
    mazo,
    monton: [...vista.monton],
    combinaciones: [...vista.combinaciones],
    siguienteId: vista.siguienteId,
    turno,
    fase: vista.fase,
    tirado: [...vista.tirado],
    provisionales: [...vista.provisionales],
    obligada: vista.obligada,
    rehechos: vista.rehechos,
    puntos: [...vista.puntos],
    eliminados: [...vista.eliminados],
    resultadosManos: [...vista.resultadosManos],
    ultimaAccion: vista.ultimaAccion,
  };
}

/** Lo que pesa cada carta que queda en la mano, además de sus puntos: acerca o aleja el cierre. */
const COSTE_POR_CARTA = 3;

/**
 * Puntos de cada jugador en la mano: los del resultado si se cerró; si no, los de las cartas que
 * no le sirven (una carta útil apenas cuenta) más un coste por carta.
 */
function puntosDeLaMano(
  inicio: EstadoEscaleraCuarenta,
  final: EstadoEscaleraCuarenta,
): readonly number[] {
  const cerrada = final.resultadosManos[inicio.resultadosManos.length];
  if (cerrada) return cerrada.puntosMano;
  return final.manos.map((m) =>
    m.reduce(
      (s, c) =>
        s +
        COSTE_POR_CARTA +
        (puntosEnManoCuarenta(c) *
          (100 - Math.min(100, 2 * utilidadCuarenta(c, m, final.combinaciones)))) /
          100,
      0,
    ),
  );
}

export const SIMULABLE_ESCALERA_CUARENTA: Simulable<
  ConfigEscaleraCuarenta,
  EstadoEscaleraCuarenta,
  AccionEscaleraCuarenta,
  VistaEscaleraCuarenta
> = {
  juego: escaleraACuarenta,
  reconstruir: reconstruirEscaleraCuarenta,
  manoTerminada: (inicio, e) => e.resultadosManos.length > inicio.resultadosManos.length,
  valorar(inicio, final, asiento: Asiento) {
    const puntos = puntosDeLaMano(inicio, final);
    const rivales = puntos.filter((_, a) => a !== asiento && !inicio.eliminados[a]);
    const media = rivales.reduce((s, p) => s + p, 0) / Math.max(1, rivales.length);
    return media - puntos[asiento]! + bonoPartida(escaleraACuarenta.resultado(final), asiento);
  },
  // Solo se simula robar (mazo o montón) y qué descartar; lo que se baja lo decide la normal.
  candidatas(vista, acciones, deLaBase) {
    if (vista.fase === 'robar') return acciones;
    if (deLaBase.tipo === 'descartar') {
      return descartesCuarenta(vista, acciones).slice(0, DESCARTES_SIMULADOS);
    }
    return [deLaBase];
  },
  reconstrucciones: 8,
  presupuesto: 24,
  // Las manos son largas: se simulan unos turnos y se valora lo que hay en ese punto.
  horizonte: 10,
};
