import { cartaDeId, PALOS_FRANCESES, type PaloFrances } from '../baraja/cartas';
import {
  baseRemigio,
  claveRemigio,
  esComodinRemigio,
  numeroRemigio,
  type CartaRemigio,
} from './remigio-combinaciones';

/**
 * Combinaciones del Continental (spec juego-continental): tríos de 3 o más del mismo número y
 * escaleras de 4 o más seguidas del mismo palo, con comodines (nunca dos seguidos en una
 * escalera, ni una combinación solo de comodines). Con las reglas Continental la escalera puede
 * dar la vuelta por el As (Q-K-A-2); con las del Carioca, el As va solo al principio o al final.
 * Lo comparten el motor, la IA y el cliente.
 */

export type ReglasContinental = 'continental' | 'carioca';
/** Trío (`T`) o escalera (`E`) de un contrato. */
export type TipoContrato = 'T' | 'E';

export const MINIMO_TRIO = 3;
export const MINIMO_ESCALERA = 4;
/** Lo más larga que puede ser una escalera: las trece cartas de un palo. */
export const MAXIMO_ESCALERA = 13;

// ── Cartas ───────────────────────────────────────────────────────────────────

/** Dos o tres barajas francesas de 52 con dos comodines cada una. */
export function cartasContinental(barajas: number): CartaRemigio[] {
  const cartas: CartaRemigio[] = [];
  for (let copia = 0; copia < barajas; copia++) {
    for (const palo of PALOS_FRANCESES) {
      for (let v = 1; v <= 13; v++) cartas.push(`${palo}-${v}#${copia}`);
    }
    cartas.push(`comodin-1#${copia}`, `comodin-2#${copia}`);
  }
  return cartas;
}

export const paloContinental = (c: CartaRemigio): PaloFrances | null =>
  esComodinRemigio(c) ? null : (cartaDeId(baseRemigio(c))!.palo as PaloFrances);

/** Lo que vale una carta que se queda en la mano: As 20, figuras 10, números su valor. */
export function puntosCartaContinental(c: CartaRemigio, reglas: ReglasContinental): number {
  if (esComodinRemigio(c)) return reglas === 'carioca' ? 30 : 50;
  const n = numeroRemigio(c);
  return n === 1 ? 20 : n >= 11 ? 10 : n;
}

// ── Combinaciones ────────────────────────────────────────────────────────────

export interface TrioContinental {
  readonly tipo: 'T';
  readonly id: number;
  readonly duenio: number;
  readonly numero: number;
  readonly cartas: readonly CartaRemigio[];
}

/**
 * Una escalera: `puestos[i]` ocupa el puesto `desde + i`. Con vuelta, los puestos van del 1 (As)
 * al 13 y siguen en el 1; sin vuelta, del 1 al 14 (el As alto).
 */
export interface EscaleraContinental {
  readonly tipo: 'E';
  readonly id: number;
  readonly duenio: number;
  readonly palo: PaloFrances;
  readonly desde: number;
  readonly puestos: readonly CartaRemigio[];
}

export type CombinacionContinental = TrioContinental | EscaleraContinental;

/** Una combinación tal como se baja. */
export type NuevaCombinacionContinental =
  | { readonly tipo: 'T'; readonly cartas: readonly CartaRemigio[] }
  | {
      readonly tipo: 'E';
      readonly palo: PaloFrances;
      readonly desde: number;
      readonly puestos: readonly CartaRemigio[];
    };

export const cartasCombinacionContinental = (
  c: CombinacionContinental | NuevaCombinacionContinental,
): readonly CartaRemigio[] => (c.tipo === 'T' ? c.cartas : c.puestos);

/** El número que representa el puesto `p` de una escalera (1 a 13). */
export const numeroPuesto = (p: number, vuelta: boolean): number =>
  vuelta ? ((((p - 1) % 13) + 13) % 13) + 1 : p === 14 ? 1 : p;

/** El puesto del puesto `i` de la escalera, en su numeración. */
const puestoEn = (e: { desde: number }, i: number) => e.desde + i;

/** Una carta natural cabe en ese puesto de escalera de ese palo. */
const cabeEn = (c: CartaRemigio, palo: PaloFrances, puesto: number, vuelta: boolean) =>
  !esComodinRemigio(c) &&
  paloContinental(c) === palo &&
  numeroRemigio(c) === numeroPuesto(puesto, vuelta);

/** Una escalera es válida: sus naturales en su sitio, sin dos comodines seguidos. */
export function escaleraValida(
  palo: PaloFrances,
  desde: number,
  puestos: readonly CartaRemigio[],
  vuelta: boolean,
): boolean {
  if (puestos.length < MINIMO_ESCALERA || puestos.length > MAXIMO_ESCALERA) return false;
  if (!vuelta && (desde < 1 || desde + puestos.length - 1 > 14)) return false;
  let comodinAntes = false;
  let naturales = 0;
  for (let i = 0; i < puestos.length; i++) {
    const c = puestos[i]!;
    if (esComodinRemigio(c)) {
      if (comodinAntes) return false;
      comodinAntes = true;
    } else {
      if (!cabeEn(c, palo, puestoEn({ desde }, i), vuelta)) return false;
      comodinAntes = false;
      naturales++;
    }
  }
  return naturales > 0;
}

/** Un trío es válido: 3 o más cartas, todas las naturales del mismo número, alguna natural. */
export function trioValido(cartas: readonly CartaRemigio[]): boolean {
  const naturales = cartas.filter((c) => !esComodinRemigio(c));
  return (
    cartas.length >= MINIMO_TRIO &&
    naturales.length > 0 &&
    naturales.every((c) => numeroRemigio(c) === numeroRemigio(naturales[0]!))
  );
}

/** Clave de una combinación por cómo queda, sin copias ni el orden de un trío. */
export function formaContinental(c: CombinacionContinental | NuevaCombinacionContinental): string {
  const claves = cartasCombinacionContinental(c).map(claveRemigio);
  return c.tipo === 'T'
    ? `T:${[...claves].sort().join(',')}`
    : `E:${c.palo}:${c.desde}:${claves.join(',')}`;
}

// ── Bajadas del contrato ─────────────────────────────────────────────────────

/** Los tríos mínimos (3 cartas) que se pueden hacer con la mano, sin repetir forma. */
export function triosMinimos(mano: readonly CartaRemigio[]): NuevaCombinacionContinental[] {
  const comodines = mano.filter(esComodinRemigio);
  const trios: NuevaCombinacionContinental[] = [];
  const vistos = new Set<string>();
  const numeros = mano.map(numeroRemigio);
  for (let n = 1; n <= 13; n++) {
    const naturales = mano.filter((_, i) => numeros[i] === n);
    if (naturales.length === 0) continue;
    // Elegir k naturales (sin repetir clase de más) y 3 − k comodines.
    const elegir = (desde: number, k: number, actual: CartaRemigio[]) => {
      if (actual.length === k) {
        const j = MINIMO_TRIO - k;
        if (j > comodines.length) return;
        const cartas = [...actual, ...comodines.slice(0, j)];
        const t: NuevaCombinacionContinental = { tipo: 'T', cartas };
        const f = formaContinental(t);
        if (!vistos.has(f)) {
          vistos.add(f);
          trios.push(t);
        }
        return;
      }
      for (let i = desde; i < naturales.length; i++) elegir(i + 1, k, [...actual, naturales[i]!]);
    };
    for (let k = 1; k <= Math.min(MINIMO_TRIO, naturales.length); k++) elegir(0, k, []);
  }
  return trios;
}

/** Las escaleras mínimas (4 cartas) que se pueden hacer con la mano, sin repetir forma. */
export function escalerasMinimas(
  mano: readonly CartaRemigio[],
  reglas: ReglasContinental,
): NuevaCombinacionContinental[] {
  const vuelta = reglas === 'continental';
  const comodines = mano.filter(esComodinRemigio);
  const escaleras: NuevaCombinacionContinental[] = [];
  const vistos = new Set<string>();
  const ultimoDesde = vuelta ? 13 : 14 - MINIMO_ESCALERA + 1;
  // La primera carta natural de cada palo y número (se lee la mano una sola vez).
  const primera: (CartaRemigio | undefined)[] = new Array(PALOS_FRANCESES.length * 14);
  for (const c of mano) {
    if (esComodinRemigio(c)) continue;
    const i = PALOS_FRANCESES.indexOf(paloContinental(c)!) * 14 + numeroRemigio(c);
    primera[i] ??= c;
  }
  PALOS_FRANCESES.forEach((palo, p) => {
    for (let desde = 1; desde <= ultimoDesde; desde++) {
      // En cada puesto, la carta natural (si se tiene) o un comodín.
      const naturales: (CartaRemigio | undefined)[] = [];
      let tiene = 0;
      for (let i = 0; i < MINIMO_ESCALERA; i++) {
        const c = primera[p * 14 + numeroPuesto(desde + i, vuelta)];
        naturales.push(c);
        if (c) tiene++;
      }
      if (tiene === 0 || tiene + comodines.length < MINIMO_ESCALERA) continue;
      const total = 1 << MINIMO_ESCALERA;
      for (let mascara = 0; mascara < total; mascara++) {
        // Bit a 1: comodín en ese puesto.
        let usados = 0;
        let valida = true;
        const puestos: CartaRemigio[] = [];
        for (let i = 0; i < MINIMO_ESCALERA && valida; i++) {
          if (mascara & (1 << i)) {
            if (usados >= comodines.length) valida = false;
            else puestos.push(comodines[usados++]!);
          } else if (naturales[i]) puestos.push(naturales[i]!);
          else valida = false;
        }
        if (!valida || !escaleraValida(palo, desde, puestos, vuelta)) continue;
        const e: NuevaCombinacionContinental = { tipo: 'E', palo, desde, puestos };
        const f = formaContinental(e);
        if (!vistos.has(f)) {
          vistos.add(f);
          escaleras.push(e);
        }
      }
    }
  });
  return escaleras;
}

/** Saca de la mano las cartas de una combinación (las copias valen igual: la primera libre). */
function sacar(
  mano: readonly CartaRemigio[],
  c: NuevaCombinacionContinental,
): { mano: CartaRemigio[]; combinacion: NuevaCombinacionContinental } | null {
  const quedan = [...mano];
  const tomar = (x: CartaRemigio): CartaRemigio | null => {
    const i = quedan.findIndex((y) => claveRemigio(y) === claveRemigio(x));
    if (i < 0) return null;
    return quedan.splice(i, 1)[0]!;
  };
  const cartas = cartasCombinacionContinental(c).map(tomar);
  if (cartas.some((x) => x === null)) return null;
  const reales = cartas as CartaRemigio[];
  const combinacion: NuevaCombinacionContinental =
    c.tipo === 'T' ? { tipo: 'T', cartas: reales } : { ...c, puestos: reales };
  return { mano: quedan, combinacion };
}

/** Las combinaciones mínimas de un tipo con la mano. */
const minimas = (mano: readonly CartaRemigio[], tipo: TipoContrato, reglas: ReglasContinental) =>
  tipo === 'T' ? triosMinimos(mano) : escalerasMinimas(mano, reglas);

/**
 * Todas las bajadas del contrato con la mano: una combinación mínima por cada una del contrato,
 * sin compartir cartas, sin repetir forma. Los tríos y las escaleras del mismo contrato se eligen
 * en orden de forma, para no dar la misma bajada en otro orden.
 */
export function bajadasContrato(
  mano: readonly CartaRemigio[],
  contrato: readonly TipoContrato[],
  reglas: ReglasContinental,
  limite = 400,
): NuevaCombinacionContinental[][] {
  const orden = [...contrato].sort();
  const bajadas: NuevaCombinacionContinental[][] = [];
  const vistas = new Set<string>();
  const buscar = (
    i: number,
    resto: readonly CartaRemigio[],
    hechas: NuevaCombinacionContinental[],
    formaAnterior: string,
  ) => {
    if (bajadas.length >= limite) return;
    if (i === orden.length) {
      const clave = hechas.map(formaContinental).sort().join('|');
      if (!vistas.has(clave)) {
        vistas.add(clave);
        bajadas.push(hechas);
      }
      return;
    }
    const tipo = orden[i]!;
    const mismaQueAntes = i > 0 && orden[i - 1] === tipo;
    for (const c of minimas(resto, tipo, reglas)) {
      const forma = formaContinental(c);
      if (mismaQueAntes && forma < formaAnterior) continue;
      const tras = sacar(resto, c);
      if (tras === null) continue;
      buscar(i + 1, tras.mano, [...hechas, tras.combinacion], forma);
    }
  };
  buscar(0, mano, [], '');
  return bajadas;
}

// ── Colocar y cambiar ────────────────────────────────────────────────────────

export interface ColocacionContinental {
  readonly carta: CartaRemigio;
  readonly combinacion: number;
  /** En una escalera, el puesto que ocupa la carta. */
  readonly puesto?: number;
}

/** Una carta de cada clase de la mano (las copias son iguales). */
export function unaPorClaseContinental(mano: readonly CartaRemigio[]): CartaRemigio[] {
  const vistas = new Set<string>();
  return mano.filter((c) => {
    if (vistas.has(claveRemigio(c))) return false;
    vistas.add(claveRemigio(c));
    return true;
  });
}

/** Dónde se puede colocar cada carta de la mano en las combinaciones de la mesa. */
export function colocacionesContinental(
  mano: readonly CartaRemigio[],
  mesa: readonly CombinacionContinental[],
  reglas: ReglasContinental,
): ColocacionContinental[] {
  const vuelta = reglas === 'continental';
  const lista: ColocacionContinental[] = [];
  for (const carta of unaPorClaseContinental(mano)) {
    for (const c of mesa) {
      if (c.tipo === 'T') {
        if (esComodinRemigio(carta) || numeroRemigio(carta) === c.numero) {
          lista.push({ carta, combinacion: c.id });
        }
        continue;
      }
      if (c.puestos.length >= MAXIMO_ESCALERA) continue;
      for (const puesto of [c.desde - 1, c.desde + c.puestos.length]) {
        const delante = puesto < c.desde;
        const puestos = delante ? [carta, ...c.puestos] : [...c.puestos, carta];
        const desde = delante ? c.desde - 1 : c.desde;
        // Con vuelta, el puesto 0 es el 13 (la escalera se describe desde el 13).
        const desdeNormal = vuelta && desde < 1 ? desde + 13 : desde;
        if (escaleraValida(c.palo, desdeNormal, puestos, vuelta)) {
          lista.push({ carta, combinacion: c.id, puesto });
        }
      }
    }
  }
  return lista;
}

/** Las cartas naturales de la mano que pueden ocupar el sitio de un comodín de una escalera. */
export function cambiosContinental(
  mano: readonly CartaRemigio[],
  mesa: readonly CombinacionContinental[],
  reglas: ReglasContinental,
): ColocacionContinental[] {
  const vuelta = reglas === 'continental';
  const lista: ColocacionContinental[] = [];
  for (const carta of unaPorClaseContinental(mano)) {
    if (esComodinRemigio(carta)) continue;
    for (const c of mesa) {
      if (c.tipo !== 'E') continue;
      const i = c.puestos.findIndex(
        (x, k) => esComodinRemigio(x) && cabeEn(carta, c.palo, c.desde + k, vuelta),
      );
      if (i >= 0) lista.push({ carta, combinacion: c.id });
    }
  }
  return lista;
}

/** Coloca una carta (sin comprobar) en una combinación de la mesa. */
export function colocarContinental(
  mesa: readonly CombinacionContinental[],
  col: ColocacionContinental,
  reglas: ReglasContinental,
): CombinacionContinental[] {
  const vuelta = reglas === 'continental';
  return mesa.map((c): CombinacionContinental => {
    if (c.id !== col.combinacion) return c;
    if (c.tipo === 'T') return { ...c, cartas: [...c.cartas, col.carta] };
    if (col.puesto !== undefined && col.puesto < c.desde) {
      const desde = c.desde - 1;
      return {
        ...c,
        desde: vuelta && desde < 1 ? desde + 13 : desde,
        puestos: [col.carta, ...c.puestos],
      };
    }
    return { ...c, puestos: [...c.puestos, col.carta] };
  });
}

/** Cambia el comodín de una escalera por la carta; devuelve la mesa y el comodín liberado. */
export function cambiarContinental(
  mesa: readonly CombinacionContinental[],
  col: ColocacionContinental,
  reglas: ReglasContinental,
): { mesa: CombinacionContinental[]; comodin: CartaRemigio } {
  const vuelta = reglas === 'continental';
  let comodin: CartaRemigio | null = null;
  const nueva = mesa.map((c): CombinacionContinental => {
    if (c.id !== col.combinacion || c.tipo !== 'E') return c;
    const i = c.puestos.findIndex(
      (x, k) => esComodinRemigio(x) && cabeEn(col.carta, c.palo, c.desde + k, vuelta),
    );
    comodin = c.puestos[i]!;
    return { ...c, puestos: c.puestos.map((x, k) => (k === i ? col.carta : x)) };
  });
  return { mesa: nueva, comodin: comodin! };
}

/** Convierte una combinación bajada en una de la mesa. */
export function enMesaContinental(
  c: NuevaCombinacionContinental,
  id: number,
  duenio: number,
): CombinacionContinental {
  if (c.tipo === 'T') {
    const natural = c.cartas.find((x) => !esComodinRemigio(x))!;
    return { tipo: 'T', id, duenio, numero: numeroRemigio(natural), cartas: [...c.cartas] };
  }
  return { tipo: 'E', id, duenio, palo: c.palo, desde: c.desde, puestos: [...c.puestos] };
}
