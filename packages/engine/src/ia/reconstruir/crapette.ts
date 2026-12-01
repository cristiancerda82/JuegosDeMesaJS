import type { EstadoAzar } from '../../baraja/azar';
import {
  barajaCrapette,
  cartasRestantesCrapette,
  crapette,
  type AccionCrapette,
  type CartaCrapette,
  type ConfigCrapette,
  type EstadoCrapette,
  type VistaCrapette,
} from '../../juegos/crapette';
import type { Asiento } from '../../motor/contrato';
import { ordenCrapette } from '../crapette-basica';
import type { Simulable } from '../niveles';
import { bonoPartida, Ocultas } from './comun';

/** Acciones de la base que se simulan (las mejores según ella). */
const CANDIDATAS = 4;

/**
 * Un estado de Crapette coherente con la vista: las cartas tapadas de los dos (la crapette por
 * debajo de la de arriba y el mazo) se reparten al azar entre todas las que no se ven. No se
 * reparten por barajas: al cargar al rival, las cartas de uno acaban tapadas en la crapette o en
 * el mazo del otro, y de quién es una carta no cambia ninguna regla.
 */
export function reconstruirCrapette(vista: VistaCrapette, azar: EstadoAzar): EstadoCrapette {
  const vistas = new Set<CartaCrapette>([
    ...vista.crapettes.flatMap((p) => (p.arriba ? [p.arriba] : [])),
    ...vista.pozos.flat(),
    ...vista.casillas.flat(),
    ...vista.bases.flat(),
    ...(vista.vuelta ? [vista.vuelta] : []),
  ]);
  const ocultas = new Ocultas(
    [...barajaCrapette(0), ...barajaCrapette(1)].filter((c) => !vistas.has(c)),
    azar,
  );
  const crapettes: CartaCrapette[][] = [];
  const mazos: CartaCrapette[][] = [];
  for (const a of [0, 1] as const) {
    const pila = vista.crapettes[a]!;
    const tapadas = ocultas.tomar(Math.max(0, pila.cartas - 1));
    crapettes.push(pila.arriba ? [...tapadas, pila.arriba] : tapadas);
    mazos.push(ocultas.tomar(vista.mazos[a]!));
  }
  return {
    config: vista.config,
    azar,
    crapettes,
    mazos,
    pozos: vista.pozos.map((p) => [...p]),
    vuelta: vista.vuelta,
    casillas: vista.casillas.map((c) => [...c]),
    bases: vista.bases.map((b) => [...b]),
    turno: vista.turno ?? 0,
    turnos: vista.turnos,
    movimientos: vista.movimientos,
    vueltasSinBase: vista.vueltasSinBase,
    ganador: vista.ganador,
    bloqueada: vista.bloqueada,
    ultimaAccion: vista.ultimaAccion,
  };
}

export const SIMULABLE_CRAPETTE: Simulable<
  ConfigCrapette,
  EstadoCrapette,
  AccionCrapette,
  VistaCrapette
> = {
  juego: crapette,
  reconstruir: reconstruirCrapette,
  // Se simula el resto del turno y el del rival: hasta que vuelve a tocarle.
  manoTerminada: (inicio, e) => e.turnos >= inicio.turnos + 2,
  valorar(_inicio, final, asiento: Asiento) {
    const rival = asiento === 0 ? 1 : 0;
    return (
      cartasRestantesCrapette(final, rival) -
      cartasRestantesCrapette(final, asiento) +
      bonoPartida(crapette.resultado(final), asiento)
    );
  },
  candidatas: (vista, acciones) => ordenCrapette(vista, acciones).slice(0, CANDIDATAS),
  reconstrucciones: 6,
  presupuesto: 24,
};
