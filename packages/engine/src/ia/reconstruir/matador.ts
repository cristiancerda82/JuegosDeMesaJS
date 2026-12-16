import type { EstadoAzar } from '../../baraja/azar';
import { barajar } from '../../baraja/barajar';
import { fichasDomino, numerosFicha, puntosMano, type FichaDomino } from '../../juegos/domino';
import {
  esMatadora,
  fichasMatador,
  matador,
  type AccionMatador,
  type ConfigMatador,
  type EstadoMatador,
  type VistaMatador,
} from '../../juegos/matador';
import type { Asiento } from '../../motor/contrato';
import type { Simulable } from '../niveles';
import { bonoPartida } from './comun';

/** Intentos de reparto que respete lo que se sabe antes de repartir sin restricciones. */
const INTENTOS = 20;

/**
 * Un estado de Matador coherente con la vista (spec niveles-ia, «Reconstrucción del Matador»):
 * las fichas que no se ven se reparten entre las manos ajenas y el pozo, con su tamaño, y a quien
 * pasó no le toca un número que no tiene ni una matadora. Si no sale, se reparte sin condiciones.
 */
export function reconstruirMatador(vista: VistaMatador, azar: EstadoAzar): EstadoMatador {
  const yo = vista.asiento;
  const vistas = new Set<FichaDomino>([
    ...(vista.miMano ?? []),
    ...vista.linea.map((l) => l.ficha),
  ]);
  const ocultas = fichasDomino(fichasMatador(vista.config)).filter((f) => !vistas.has(f));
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
    manos: manos!,
    pozo,
    linea: vista.linea,
    turno: vista.turno ?? 0,
    salida: vista.salida,
    salidaObligada: vista.salidaObligada,
    noTiene: vista.noTiene,
    sinMatadoras: vista.sinMatadoras,
    marcador: vista.marcador,
    resultadosManos: vista.resultadosManos,
    ultimaAccion: vista.ultimaAccion,
  };
}

/** Reparte las fichas ocultas a las manos ajenas; con `respetar`, evitando lo que no tienen. */
function repartir(
  vista: VistaMatador,
  fichas: readonly FichaDomino[],
  respetar: boolean,
): FichaDomino[][] | null {
  const yo = vista.asiento;
  const juego = fichasMatador(vista.config);
  const manos: FichaDomino[][] = vista.fichasEnMano.map(() => []);
  const libres = [...fichas];
  const restriccion = (a: Asiento) =>
    (vista.noTiene[a]?.length ?? 0) + (vista.sinMatadoras[a] ? 10 : 0);
  // Los más restringidos primero: tienen menos fichas posibles.
  const orden = vista.fichasEnMano
    .map((_, a) => a)
    .filter((a) => a !== yo)
    .sort((x, y) => restriccion(y) - restriccion(x));
  for (const a of orden) {
    const prohibidos = respetar ? (vista.noTiene[a] ?? []) : [];
    const sinMatadoras = respetar && vista.sinMatadoras[a] === true;
    for (let k = 0; k < vista.fichasEnMano[a]!; k++) {
      const i = libres.findIndex(
        (f) =>
          !numerosFicha(f).some((n) => prohibidos.includes(n)) &&
          !(sinMatadoras && esMatadora(f, juego)),
      );
      if (i < 0) return null;
      manos[a]!.push(libres.splice(i, 1)[0]!);
    }
  }
  return manos;
}

export const SIMULABLE_MATADOR: Simulable<
  ConfigMatador,
  EstadoMatador,
  AccionMatador,
  VistaMatador
> = {
  juego: matador,
  reconstruir: reconstruirMatador,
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
    return valor + bonoPartida(matador.resultado(final), asiento);
  },
  reconstrucciones: 12,
  presupuesto: 60,
};
