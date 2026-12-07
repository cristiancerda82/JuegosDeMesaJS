import type { EstadoAzar } from '../../baraja/azar';
import {
  barajasContinental,
  cartasContinental,
  cartasCombinacionContinental,
  continental,
  contratoDe,
  puntosCartaContinental,
  type AccionContinental,
  type ConfigContinental,
  type EstadoContinental,
  type VistaContinental,
} from '../../juegos/continental';
import type { CartaRemigio } from '../../juegos/remigio-combinaciones';
import type { Asiento } from '../../motor/contrato';
import { descartesContinental, planContinental } from '../continental-basica';
import type { Simulable } from '../niveles';
import { bonoPartida, Ocultas } from './comun';

/** Descartes de la base que se simulan (los mejores según ella). */
const DESCARTES_SIMULADOS = 3;
/** Lo que pesa cada carta que le falta para el contrato a quien no se ha bajado. */
const COSTE_POR_FALTA = 8;

/**
 * Un estado de Continental coherente con la vista: la mesa, la carta de arriba del pozo y las
 * cartas que cada uno se llevó a la vista son públicas; el resto de cada mano, el mazo y las cartas
 * de debajo del pozo se reparten al azar con las cartas que no se ven.
 */
export function reconstruirContinental(
  vista: VistaContinental,
  azar: EstadoAzar,
): EstadoContinental {
  const propias = vista.miMano ?? [];
  const conocidas = vista.conocidas.map((l, a) => (a === vista.asiento ? [] : l));
  const vistas = new Set<CartaRemigio>([
    ...propias,
    ...(vista.pozoArriba ? [vista.pozoArriba] : []),
    ...vista.combinaciones.flatMap(cartasCombinacionContinental),
    ...conocidas.flat(),
  ]);
  const ocultas = new Ocultas(
    cartasContinental(barajasContinental(vista.config.jugadores)).filter((c) => !vistas.has(c)),
    azar,
  );
  const manos = vista.cartasEnMano.map((n, a) =>
    a === vista.asiento
      ? [...propias]
      : [...conocidas[a]!, ...ocultas.tomar(n - conocidas[a]!.length)],
  );
  const debajo = ocultas.tomar(Math.max(0, vista.pozo - 1));
  const pozo = vista.pozoArriba ? [...debajo, vista.pozoArriba] : debajo;
  const mazo = ocultas.tomar(ocultas.quedan);
  return {
    config: vista.config,
    azar,
    repartidor: vista.repartidor,
    numeroMano: vista.numeroMano,
    manos,
    mazo,
    pozo,
    combinaciones: [...vista.combinaciones],
    siguienteId: vista.siguienteId,
    turno: vista.deTurno,
    fase: vista.fase,
    pendientes: [...vista.pendientes],
    bajados: [...vista.bajados],
    bajoEnTurno: vista.bajoEnTurno,
    compras: [...vista.compras],
    conocidas: vista.conocidas.map((l) => [...l]),
    rehechos: vista.rehechos,
    puntos: [...vista.puntos],
    resultadosManos: [...vista.resultadosManos],
    ultimaAccion: vista.ultimaAccion,
  };
}

/**
 * Puntos de cada jugador en la mano: los del resultado si se cerró; si no, sus cartas y lo que le
 * falta para el contrato a quien no se ha bajado.
 */
function puntosDeLaMano(inicio: EstadoContinental, final: EstadoContinental): readonly number[] {
  const cerrada = final.resultadosManos[inicio.resultadosManos.length];
  if (cerrada) return cerrada.puntosMano;
  const reglas = final.config.reglas;
  const contrato = contratoDe(final.config, final.numeroMano).contrato;
  return final.manos.map((m, a) => {
    const cartas = m.reduce((s, c) => s + puntosCartaContinental(c, reglas), 0);
    if (final.bajados[a]) return cartas;
    return cartas + COSTE_POR_FALTA * planContinental(m, contrato, reglas).faltan;
  });
}

export const SIMULABLE_CONTINENTAL: Simulable<
  ConfigContinental,
  EstadoContinental,
  AccionContinental,
  VistaContinental
> = {
  juego: continental,
  reconstruir: reconstruirContinental,
  manoTerminada: (inicio, e) => e.resultadosManos.length > inicio.resultadosManos.length,
  valorar(inicio, final, asiento: Asiento) {
    const puntos = puntosDeLaMano(inicio, final);
    const rivales = puntos.filter((_, a) => a !== asiento);
    const media = rivales.reduce((s, p) => s + p, 0) / Math.max(1, rivales.length);
    return media - puntos[asiento]! + bonoPartida(continental.resultado(final), asiento);
  },
  // Solo se simula qué descartar: con unos turnos por delante no se ve lo que vale robar o comprar
  // de contra (y simularlo la hacía más floja que la normal); eso y bajarse lo decide la normal.
  candidatas(vista, acciones, deLaBase) {
    if (vista.fase === 'jugar' && deLaBase.tipo === 'descartar') {
      return descartesContinental(vista, acciones).slice(0, DESCARTES_SIMULADOS);
    }
    return [deLaBase];
  },
  reconstrucciones: 8,
  presupuesto: 24,
  horizonte: 10,
};
