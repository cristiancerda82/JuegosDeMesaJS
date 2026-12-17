import type { EstadoAzar } from '../../baraja/azar';
import { barajar } from '../../baraja/barajar';
import {
  bandoDomino,
  domino,
  fichasDe,
  fichasDomino,
  numerosFicha,
  puntosMano,
  puntuacionDe,
  puntuaDuranteMano,
  type AccionDomino,
  type ConfigDomino,
  type EstadoDomino,
  type FichaDomino,
  type VistaDomino,
} from '../../juegos/domino';
import type { Asiento } from '../../motor/contrato';
import type { Simulable } from '../niveles';
import { bonoPartida } from './comun';

/** Intentos de reparto que respete lo que se sabe antes de repartir sin restricciones. */
const INTENTOS = 20;

/**
 * Un estado de Dominó coherente con la vista (spec niveles-ia, «Reconstrucción del Dominó»):
 * las fichas que no se ven se reparten entre las manos ajenas y el pozo, con su tamaño, y a
 * nadie le toca un número que se sabe que no tiene. Si no sale un reparto así, se reparte sin
 * esa condición.
 */
export function reconstruirDomino(vista: VistaDomino, azar: EstadoAzar): EstadoDomino {
  const yo = vista.asiento;
  const vistas = new Set<FichaDomino>([
    ...(vista.miMano ?? []),
    ...vista.linea.map((l) => l.ficha),
  ]);
  const ocultas = fichasDomino(fichasDe(vista.config)).filter((f) => !vistas.has(f));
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
    // La ficha de salida solo la ve quien sale; si sale otro, su mano ya la tendrá por azar.
    salidaObligada: vista.salidaObligada,
    // Solo la ve quien la robó: desde otra vista, la ficha está en su mano y no se sabe cuál es.
    robada: vista.robada,
    noTiene: vista.noTiene,
    marcador: vista.marcador,
    tantos: vista.tantos,
    resultadosManos: vista.resultadosManos,
    ultimaAccion: vista.ultimaAccion,
  };
}

/** Reparte las fichas ocultas a las manos ajenas; con `respetar`, evitando los números prohibidos. */
function repartir(
  vista: VistaDomino,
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

export const SIMULABLE_DOMINO: Simulable<ConfigDomino, EstadoDomino, AccionDomino, VistaDomino> = {
  juego: domino,
  reconstruir: reconstruirDomino,
  manoTerminada: (inicio, e) => e.resultadosManos.length > inicio.resultadosManos.length,
  valorar(inicio, final, asiento: Asiento) {
    const bando = bandoDomino(final.config, asiento);
    const r = final.resultadosManos[inicio.resultadosManos.length];
    const puntuacion = puntuacionDe(final.config);
    let valor: number;
    if (puntuaDuranteMano(puntuacion)) {
      // Con puntos durante la mano: lo que gana mi bando en el marcador menos lo que gana el
      // rival que más gana, y sin terminar la mano, una estimación del final a su escala.
      const ganado = final.marcador.map((p, b) => p - (inicio.marcador[b] ?? 0));
      const rival = Math.max(...ganado.filter((_, b) => b !== bando));
      valor = ganado[bando]! - rival;
      if (!r && puntuacion !== 'bergen') {
        const diferencia = final.manos.reduce(
          (s, m, a) => s + (bandoDomino(final.config, a) === bando ? -1 : 1) * puntosMano(m),
          0,
        );
        valor += puntuacion === 'cinco' ? diferencia : diferencia / 5;
      }
    } else if (r) valor = r.ganador === null ? 0 : r.ganador === bando ? r.puntos : -r.puntos;
    else {
      // Sin terminar la mano: menos puntos en la mano propia que en las de los rivales.
      valor = final.manos.reduce(
        (s, m, a) => s + (bandoDomino(final.config, a) === bando ? -1 : 1) * puntosMano(m),
        0,
      );
      // En el Gana-pierde, al revés: lo propio menos la media de los demás.
      if (puntuacion === 'ganaPierde') {
        const n = final.manos.length;
        const mio = puntosMano(final.manos[asiento]!);
        const otros = final.manos.reduce((s, m) => s + puntosMano(m), 0) - mio;
        valor = mio - otros / (n - 1);
      }
    }
    return valor + bonoPartida(domino.resultado(final), asiento);
  },
  reconstrucciones: 12,
  presupuesto: 60,
};
