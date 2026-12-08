import type { EstadoAzar } from '../../baraja/azar';
import { crearBaraja, type IdCarta } from '../../baraja/cartas';
import {
  PUESTOS_CONOCIDOS_TAMALOU,
  tamalou,
  valorTamalou,
  type AccionTamalou,
  type ConfigTamalou,
  type EstadoTamalou,
  type PuestoTamalou,
  type VistaTamalou,
} from '../../juegos/tamalou';
import type { Asiento } from '../../motor/contrato';
import type { Simulable } from '../niveles';
import { bonoPartida, Ocultas } from './comun';

/**
 * Un estado de Tamalou coherente con la vista: las cartas boca arriba, las que el asiento conoce y
 * la de arriba del pozo son las que se ven; las demás (los puestos que no conoce, la carta que robó
 * un rival, el mazo y el resto del pozo) se reparten al azar con las cartas que no ha visto.
 *
 * Lo que sabe cada rival no está en la vista: se aproxima con que cada uno conoce sus puestos
 * boca abajo del centro.
 */
export function reconstruirTamalou(vista: VistaTamalou, azar: EstadoAzar): EstadoTamalou {
  const yo = vista.asiento;
  const n = vista.config.jugadores;
  const vistas = new Set<IdCarta>();
  for (const f of vista.filas) {
    for (const p of f) if (p.estado !== 'vacio' && p.carta) vistas.add(p.carta);
  }
  if (vista.pozoArriba) vistas.add(vista.pozoArriba);
  if (vista.robada) vistas.add(vista.robada);
  const ocultas = new Ocultas(
    crearBaraja('francesa52').filter((c) => !vistas.has(c)),
    azar,
  );
  const filas = vista.filas.map((f, duenio) =>
    f.map((p, i): PuestoTamalou | null => {
      if (p.estado === 'vacio') return null;
      if (p.estado === 'arriba')
        return { carta: p.carta, arriba: true, conocen: new Array(n).fill(true) };
      const conocen = Array.from(
        { length: n },
        (_, a) =>
          (a === yo && p.carta !== null) ||
          (a !== yo && a === duenio && PUESTOS_CONOCIDOS_TAMALOU.includes(i)),
      );
      return { carta: p.carta ?? ocultas.tomar(1)[0]!, arriba: false, conocen };
    }),
  );
  // La carta que acaba de robar un rival.
  const robada = vista.fase === 'robada' ? (vista.robada ?? ocultas.tomar(1)[0]!) : null;
  const debajo = ocultas.tomar(Math.max(0, vista.pozo - 1));
  const pozo = vista.pozoArriba ? [...debajo, vista.pozoArriba] : debajo;
  const mazo = ocultas.tomar(ocultas.quedan);
  return {
    config: vista.config,
    azar,
    repartidor: vista.repartidor,
    filas,
    mazo,
    pozo,
    turno: vista.deTurno,
    fase: vista.fase,
    robada,
    poder: vista.poder,
    pendientes: [...vista.pendientes],
    cantor: vista.cantor,
    quedan: vista.quedan,
    puntos: [...vista.puntos],
    resultadosRondas: [...vista.resultadosRondas],
    ultimaAccion: vista.ultimaAccion,
  };
}

/** La suma de cada fila en un estado completo. */
const sumas = (e: EstadoTamalou) =>
  e.filas.map((f) => f.reduce((s, p) => s + (p ? valorTamalou(p.carta) : 0), 0));

export const SIMULABLE_TAMALOU: Simulable<
  ConfigTamalou,
  EstadoTamalou,
  AccionTamalou,
  VistaTamalou
> = {
  juego: tamalou,
  reconstruir: reconstruirTamalou,
  manoTerminada: (inicio, e) => e.resultadosRondas.length > inicio.resultadosRondas.length,
  valorar(inicio, final, asiento: Asiento) {
    const cerrada = final.resultadosRondas[inicio.resultadosRondas.length];
    const puntos = cerrada ? cerrada.puntosRonda : sumas(final);
    const rivales = puntos.filter((_, a) => a !== asiento);
    const media = rivales.reduce((s, p) => s + p, 0) / Math.max(1, rivales.length);
    return media - puntos[asiento]! + bonoPartida(tamalou.resultado(final), asiento);
  },
  // Cambiar con un rival tiene muchas combinaciones: de esas, solo la de la normal.
  candidatas(vista, acciones, deLaBase) {
    if (vista.fase === 'poder' && vista.poder === 'intercambiar') return [deLaBase];
    return acciones;
  },
  reconstrucciones: 10,
  presupuesto: 40,
  horizonte: 40,
};
