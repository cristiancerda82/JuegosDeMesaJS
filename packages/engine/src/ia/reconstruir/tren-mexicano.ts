import type { EstadoAzar } from '../../baraja/azar';
import { barajar } from '../../baraja/barajar';
import { numerosFicha, puntosMano, type FichaDomino } from '../../juegos/domino';
import {
  FICHAS_TREN_MEXICANO,
  trenMexicano,
  type AccionTrenMexicano,
  type ConfigTrenMexicano,
  type EstadoTrenMexicano,
  type VistaTrenMexicano,
} from '../../juegos/tren-mexicano';
import type { Asiento } from '../../motor/contrato';
import type { Simulable } from '../niveles';
import { bonoPartida } from './comun';

/** Intentos de reparto que respete lo que se sabe antes de repartir sin restricciones. */
const INTENTOS = 20;

/**
 * Un estado de Tren mexicano coherente con la vista (spec niveles-ia, «Reconstrucción del Tren
 * mexicano»): las fichas que no se ven se reparten entre las manos ajenas y el pozo, con su tamaño,
 * y a quien pasó no le toca un número que no tiene. Si no sale, se reparte sin condiciones.
 */
export function reconstruirTrenMexicano(
  vista: VistaTrenMexicano,
  azar: EstadoAzar,
): EstadoTrenMexicano {
  const yo = vista.asiento;
  const vistas = new Set<FichaDomino>([
    ...(vista.miMano ?? []),
    `${vista.estacion}-${vista.estacion}`,
    ...[...vista.trenes, vista.mexicano].flatMap((t) => t.fichas.map((l) => l.ficha)),
  ]);
  const ocultas = FICHAS_TREN_MEXICANO.filter((f) => !vistas.has(f));
  let a = azar;
  let manos: FichaDomino[][] | null = null;
  let pozo: FichaDomino[] = [];
  // El último intento ya no respeta lo que se sabe, así que siempre sale un reparto.
  for (let intento = 0; intento <= INTENTOS && manos === null; intento++) {
    const barajadas = barajar(ocultas, a);
    a = barajadas.azar;
    manos = repartir(vista, barajadas.cartas, intento < INTENTOS);
    if (manos) pozo = barajadas.cartas.filter((f) => !manos!.some((m) => m.includes(f)));
  }
  if (yo !== null) manos![yo] = [...vista.miMano!];
  return {
    config: vista.config,
    azar: a,
    estacion: vista.estacion,
    manos: manos!,
    pozo,
    trenes: vista.trenes,
    mexicano: vista.mexicano,
    dobleAbierto: vista.dobleAbierto,
    repetir: vista.repetir,
    haRobado: vista.haRobado,
    pasesSeguidos: vista.pasesSeguidos,
    turno: vista.turno ?? 0,
    salida: vista.salida,
    noTiene: vista.noTiene,
    marcador: vista.marcador,
    resultadosManos: vista.resultadosManos,
    ultimaAccion: vista.ultimaAccion,
  };
}

/** Reparte las fichas ocultas a las manos ajenas; con `respetar`, evitando lo que no tienen. */
function repartir(
  vista: VistaTrenMexicano,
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

export const SIMULABLE_TREN_MEXICANO: Simulable<
  ConfigTrenMexicano,
  EstadoTrenMexicano,
  AccionTrenMexicano,
  VistaTrenMexicano
> = {
  juego: trenMexicano,
  reconstruir: reconstruirTrenMexicano,
  manoTerminada: (inicio, e) => e.resultadosManos.length > inicio.resultadosManos.length,
  valorar(inicio, final, asiento: Asiento) {
    const r = final.resultadosManos[inicio.resultadosManos.length];
    // Lo que suman los demás menos lo propio: al terminar la mano, sus puntos; si no, lo que tienen.
    const puntos = r ? r.puntos : final.manos.map(puntosMano);
    const otros = puntos.filter((_, a) => a !== asiento);
    const media = otros.reduce((s, p) => s + p, 0) / Math.max(1, otros.length);
    return media - puntos[asiento]! + bonoPartida(trenMexicano.resultado(final), asiento);
  },
  // Con hasta 8 jugadores de 15 fichas, la mitad que en el Matador para decidir a tiempo.
  reconstrucciones: 6,
  presupuesto: 30,
};
