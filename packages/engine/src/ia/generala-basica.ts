import {
  categoriasGenerala,
  esEscalera,
  esFull,
  esGenerala,
  esPoker,
  ganaServida,
  puntosGenerala,
  reglasGenerala,
  TIRADAS_GENERALA,
  type AccionGenerala,
  type CategoriaGenerala,
  type ConfigGenerala,
  type HojaGenerala,
  type VistaGenerala,
} from '../juegos/generala';
import type { Agente } from './agente';

/** Lo que suele aportar cada casilla (design de juego-generala, decisión 3). */
export const VALOR_MEDIO_GENERALA: Readonly<Partial<Record<CategoriaGenerala, number>>> = {
  n1: 2,
  n2: 5,
  n3: 8,
  n4: 11,
  n5: 14,
  n6: 17,
  escalera: 15,
  full: 20,
  poker: 15,
  generala: 12,
  dobleGenerala: 3,
};

/** Lo que suele aportar cada casilla del Yacht (design de opcion-yacht-generala, decisión 4). */
export const VALOR_MEDIO_YACHT: Readonly<Partial<Record<CategoriaGenerala, number>>> = {
  n1: 2,
  n2: 5,
  n3: 8,
  n4: 11,
  n5: 14,
  n6: 17,
  full: 15,
  poker: 10,
  escaleraMenor: 12,
  escaleraMayor: 12,
  eleccion: 22,
  yacht: 10,
};

/** Lo que suele valer una casilla con las reglas de la partida. */
export const valorMedioGenerala = (config: Pick<ConfigGenerala, 'reglas'>, c: CategoriaGenerala) =>
  (reglasGenerala(config) === 'yacht' ? VALOR_MEDIO_YACHT : VALOR_MEDIO_GENERALA)[c] ?? 0;

/** Lo que vale apuntar en una casilla frente a lo que suele valer; la generala que gana, lo máximo. */
export function rindeGenerala(vista: VistaGenerala, categoria: CategoriaGenerala): number {
  const hoja = vista.hojas[vista.turno ?? vista.asiento ?? 0]!;
  if (categoria === 'generala' && ganaServida(vista, hoja)) return 10_000;
  const puntos = puntosGenerala(
    vista.dados,
    categoria,
    vista.tiradas === 1,
    hoja,
    reglasGenerala(vista.config),
  );
  // Tachar: se pierde lo que la casilla suele valer.
  return puntos - valorMedioGenerala(vista.config, categoria);
}

/** La mejor casilla para apuntar ahora. */
export function mejorCasillaGenerala(vista: VistaGenerala, hoja: HojaGenerala): CategoriaGenerala {
  const libres = categoriasGenerala(vista.config).filter((c) => hoja[c] === null);
  return libres.reduce((mejor, c) =>
    rindeGenerala(vista, c) > rindeGenerala(vista, mejor) ? c : mejor,
  );
}

/** Qué dados guardar: los del valor más repetido, o los de una escalera casi hecha. */
export function guardarGenerala(dados: readonly number[], hoja: HojaGenerala): number[] {
  const cuenta = [0, 0, 0, 0, 0, 0, 0];
  for (const d of dados) cuenta[d]!++;
  const max = Math.max(...cuenta);
  // Alguna escalera libre: la de la Generala o la menor o la mayor del Yacht.
  const escaleraLibre =
    hoja.escalera === null || hoja.escaleraMenor === null || hoja.escaleraMayor === null;
  if (escaleraLibre && max < 3) {
    for (const tramo of [
      [2, 3, 4, 5],
      [1, 2, 3, 4],
      [3, 4, 5, 6],
    ]) {
      if (tramo.every((v) => cuenta[v]! > 0)) {
        const usados = new Set<number>();
        return dados.flatMap((d, i) =>
          tramo.includes(d) && !usados.has(d) && usados.add(d) ? [i] : [],
        );
      }
    }
  }
  // El valor más repetido; a igualdad, el más alto con su casilla libre (o el más alto).
  let valor = 0;
  for (let v = 6; v >= 1; v--) {
    const libre = hoja[`n${v}` as CategoriaGenerala] === null;
    const mejorLibre = valor > 0 && hoja[`n${valor}` as CategoriaGenerala] === null;
    if (cuenta[v]! > cuenta[valor]! || (cuenta[v] === cuenta[valor] && libre && !mejorLibre))
      valor = v;
  }
  return dados.flatMap((d, i) => (d === valor ? [i] : []));
}

const jugadaMayor = (dados: readonly number[]) =>
  esGenerala(dados) || esPoker(dados) || esFull(dados) || esEscalera(dados);

/**
 * IA básica de la Generala (spec ia-jugadores): apunta tras la tercera tirada o con una jugada
 * mayor que le rinde; si no, guarda los repetidos (o la escalera) y vuelve a tirar. Es
 * determinista y solo usa su vista.
 */
export const iaGeneralaBasica: Agente<VistaGenerala, AccionGenerala> = {
  id: 'generala-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    if (vista.tiradas === 0) return { accion: acciones[0]!, azar };
    const hoja = vista.hojas[vista.turno ?? 0]!;
    const casilla = mejorCasillaGenerala(vista, hoja);
    const apuntar: AccionGenerala = { tipo: 'anotar', categoria: casilla };
    const yaBien = jugadaMayor(vista.dados) && rindeGenerala(vista, casilla) > 0;
    if (vista.tiradas >= TIRADAS_GENERALA || yaBien) return { accion: apuntar, azar };
    const guardar = guardarGenerala(vista.dados, hoja);
    if (guardar.length === 5) return { accion: apuntar, azar };
    return { accion: { tipo: 'tirar', guardar }, azar };
  },
};
