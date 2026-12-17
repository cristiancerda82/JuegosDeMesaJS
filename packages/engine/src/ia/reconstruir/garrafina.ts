import type { EstadoAzar } from '../../baraja/azar';
import { barajar } from '../../baraja/barajar';
import { numerosFicha, puntosMano, type FichaDomino } from '../../juegos/domino';
import {
  FICHAS_GARRAFINA,
  garrafina,
  type AccionGarrafina,
  type ConfigGarrafina,
  type EstadoGarrafina,
  type VistaGarrafina,
} from '../../juegos/garrafina';
import type { Asiento } from '../../motor/contrato';
import type { Simulable } from '../niveles';
import { bonoPartida } from './comun';

/** Intentos de reparto que respete lo que se sabe antes de repartir sin restricciones. */
const INTENTOS = 20;

/**
 * Un estado de Garrafina coherente con la vista (spec niveles-ia, «Reconstrucción de la
 * Garrafina»): las fichas que no se ven se reparten entre las manos ajenas y el montón, con su
 * tamaño, y a quien pasó no le toca un número que no tiene. Si el asiento cambió, el montón es el
 * que conoce. Si no sale, se reparte sin condiciones.
 */
export function reconstruirGarrafina(vista: VistaGarrafina, azar: EstadoAzar): EstadoGarrafina {
  const yo = vista.asiento;
  const vistas = new Set<FichaDomino>([
    ...(vista.miMano ?? []),
    ...(vista.montonConocido ?? []),
    ...(vista.centro === null ? [] : [vista.centro]),
    ...vista.brazos.flatMap((b) => b.fichas.map((l) => l.ficha)),
  ]);
  const ocultas = FICHAS_GARRAFINA.filter((f) => !vistas.has(f));
  let a = azar;
  let manos: FichaDomino[][] | null = null;
  let monton: FichaDomino[] = [...(vista.montonConocido ?? [])];
  // El último intento ya no respeta lo que se sabe, así que siempre sale un reparto.
  for (let intento = 0; intento <= INTENTOS && manos === null; intento++) {
    const barajadas = barajar(ocultas, a);
    a = barajadas.azar;
    manos = repartir(vista, barajadas.cartas, intento < INTENTOS);
    if (manos && vista.montonConocido === null)
      monton = barajadas.cartas.filter((f) => !manos!.some((m) => m.includes(f)));
  }
  if (yo !== null) manos![yo] = [...vista.miMano!];
  return {
    config: vista.config,
    azar: a,
    centro: vista.centro,
    manos: manos!,
    monton,
    brazos: vista.brazos,
    fase: vista.fase,
    turno: vista.turno ?? 0,
    salida: vista.salida,
    cambio: vista.cambio,
    yaJugo: vista.yaJugo,
    pasesSeguidos: vista.pasesSeguidos,
    noTiene: vista.noTiene,
    marcador: vista.marcador,
    resultadosManos: vista.resultadosManos,
    ultimaAccion: vista.ultimaAccion,
  };
}

/** Reparte las fichas ocultas a las manos ajenas; con `respetar`, evitando lo que no tienen. */
function repartir(
  vista: VistaGarrafina,
  fichas: readonly FichaDomino[],
  respetar: boolean,
): FichaDomino[][] | null {
  const yo = vista.asiento;
  const manos: FichaDomino[][] = vista.fichasEnMano.map(() => []);
  const libres = [...fichas];
  // Los más restringidos primero: tienen menos fichas posibles.
  const orden = vista.fichasEnMano
    .map((_, a) => a)
    .filter((a) => a !== yo)
    .sort((x, y) => (vista.noTiene[y]?.length ?? 0) - (vista.noTiene[x]?.length ?? 0));
  for (const a of orden) {
    const prohibidos = respetar ? (vista.noTiene[a] ?? []) : [];
    for (let k = 0; k < vista.fichasEnMano[a]!; k++) {
      const i = libres.findIndex((f) => !numerosFicha(f).some((n) => prohibidos.includes(n)));
      if (i < 0) return null;
      manos[a]!.push(libres.splice(i, 1)[0]!);
    }
  }
  return manos;
}

export const SIMULABLE_GARRAFINA: Simulable<
  ConfigGarrafina,
  EstadoGarrafina,
  AccionGarrafina,
  VistaGarrafina
> = {
  juego: garrafina,
  reconstruir: reconstruirGarrafina,
  manoTerminada: (inicio, e) => e.resultadosManos.length > inicio.resultadosManos.length,
  valorar(inicio, final, asiento: Asiento) {
    const r = final.resultadosManos[inicio.resultadosManos.length];
    let valor: number;
    if (r) valor = r.ganador === null ? 0 : r.ganador === asiento ? r.puntos : -r.puntos;
    else {
      // Sin terminar la mano: la media de lo que tienen los demás menos lo propio.
      const otros = final.manos.filter((_, a) => a !== asiento).map(puntosMano);
      const media = otros.reduce((s, p) => s + p, 0) / Math.max(1, otros.length);
      valor = media - puntosMano(final.manos[asiento]!);
    }
    return valor + bonoPartida(garrafina.resultado(final), asiento);
  },
  reconstrucciones: 12,
  presupuesto: 60,
};
