import {
  AS_DUDO,
  contarDudo,
  DADOS_DUDO,
  type AccionDudo,
  type ApuestaDudo,
  type VistaDudo,
} from '../juegos/dudo';
import type { Agente } from './agente';

/**
 * IAs del Dudo (design, decisión 7). Ninguna simula: al repartir al azar los dados ocultos la
 * simulación no ve los faroles, como en el Mentiroso. La básica espera la media en los dados
 * ocultos; la experta calcula la probabilidad de cada apuesta suponiendo que quien apuesta a un
 * número tiene algo de él.
 */

type Apostar = Extract<AccionDudo, { tipo: 'apostar' }>;

const esApuesta = (a: AccionDudo): a is Apostar => a.tipo === 'apostar';

/** Los ases cuentan como comodín en esta ronda (no en la palafico). */
const hayComodin = (vista: VistaDudo) => vista.palafico === null;

/** Lo probable que es un dado oculto de cualquiera de la cara: un tercio con comodín, un sexto sin. */
export const probabilidadCaraDudo = (cara: number, comodin: boolean) =>
  comodin && cara !== AS_DUDO ? 1 / 3 : 1 / 6;

const misDados = (vista: VistaDudo) => vista.misDados ?? [];

const ocultos = (vista: VistaDudo) =>
  vista.cuantos.reduce((s, n) => s + n, 0) - misDados(vista).length;

/** Lo que la básica espera que haya de la cara: los suyos y la media de los ocultos. */
export function estimacionDudo(vista: VistaDudo, cara: number): number {
  const comodin = hayComodin(vista);
  return (
    contarDudo(misDados(vista), cara, comodin) +
    ocultos(vista) * probabilidadCaraDudo(cara, comodin)
  );
}

/** La apuesta más baja de cada cara entre las legales. */
function minimasPorCara(acciones: readonly AccionDudo[]): Apostar[] {
  const minimas = new Map<number, Apostar>();
  for (const a of acciones) {
    if (esApuesta(a) && !minimas.has(a.cara)) minimas.set(a.cara, a);
  }
  return [...minimas.values()];
}

/** La cara con más estimación entre las dadas; a igualdad, la más alta. */
function mejorCara(vista: VistaDudo, caras: readonly number[]): number {
  return [...caras].sort(
    (a, b) => estimacionDudo(vista, b) - estimacionDudo(vista, a) || b - a,
  )[0]!;
}

export const iaDudoBasica: Agente<VistaDudo, AccionDudo> = {
  id: 'dudo-basica',
  decidir(vista, acciones, azar) {
    const decide = (accion: AccionDudo) => ({ accion, azar });
    const anterior = vista.apuestas.at(-1) ?? null;
    const dudar = acciones.find((a) => a.tipo === 'dudar');
    if (anterior !== null && dudar && anterior.cantidad > estimacionDudo(vista, anterior.cara)) {
      return decide(dudar);
    }
    const minimas = minimasPorCara(acciones);
    if (minimas.length === 0) return decide(dudar ?? acciones[0]!);
    const cara = mejorCara(
      vista,
      minimas.map((a) => a.cara),
    );
    if (anterior === null) {
      // Al abrir, su mejor cara con lo que espera, sin pasar de lo legal.
      const cantidad = Math.max(1, Math.floor(estimacionDudo(vista, cara)));
      const apuesta = acciones.find(
        (a) => esApuesta(a) && a.cara === cara && a.cantidad === cantidad,
      );
      if (apuesta) return decide(apuesta);
    }
    return decide(minimas.find((a) => a.cara === cara)!);
  },
};

// ── Experta ──────────────────────────────────────────────────────────────────

/** Lo que sube la probabilidad de la cara en los dados de quien la ha apostado en la ronda. */
const PESO_APUESTA = 0.2;
const TOPE_PROBABILIDAD = 0.9;

/**
 * La distribución de cuántos dados ocultos son de la cara: la suma de una binomial por rival, con
 * la probabilidad más alta si ese rival ha apostado a la cara.
 */
export function distribucionOcultosDudo(vista: VistaDudo, cara: number): number[] {
  const comodin = hayComodin(vista);
  const base = probabilidadCaraDudo(cara, comodin);
  let dist = [1];
  vista.cuantos.forEach((n, a) => {
    if (a === vista.asiento || n === 0) return;
    const apostada = vista.apuestas.some(
      (x) =>
        x.asiento === a && (x.cara === cara || (comodin && cara !== AS_DUDO && x.cara === AS_DUDO)),
    );
    const p = apostada ? Math.min(TOPE_PROBABILIDAD, base + PESO_APUESTA) : base;
    for (let k = 0; k < n; k++) {
      const sig = new Array<number>(dist.length + 1).fill(0);
      dist.forEach((v, i) => {
        sig[i]! += v * (1 - p);
        sig[i + 1]! += v * p;
      });
      dist = sig;
    }
  });
  return dist;
}

/** La probabilidad de que haya al menos `cantidad` de la cara (o exactamente, con `exacta`). */
export function probabilidadApuestaDudo(
  vista: VistaDudo,
  apuesta: ApuestaDudo,
  exacta = false,
): number {
  const propios = contarDudo(misDados(vista), apuesta.cara, hayComodin(vista));
  const faltan = apuesta.cantidad - propios;
  const dist = distribucionOcultosDudo(vista, apuesta.cara);
  if (exacta) return faltan < 0 ? 0 : (dist[faltan] ?? 0);
  return dist.reduce((s, v, i) => (i >= faltan ? s + v : s), 0);
}

/** Al abrir, la cantidad más alta que aún es probable. */
const PROBABLE_AL_ABRIR = 0.6;

/** Lo probable que tiene que ser acertar para calzar: más con los cinco dados, que no gana nada. */
const umbralCalzar = (dados: number) => (dados < DADOS_DUDO ? 0.4 : 0.6);

export const iaDudoExperta: Agente<VistaDudo, AccionDudo> = {
  id: 'dudo-experta',
  decidir(vista, acciones, azar) {
    const decide = (accion: AccionDudo) => ({ accion, azar });
    const anterior = vista.apuestas.at(-1) ?? null;
    const apuestas = acciones.filter(esApuesta);
    const prob = (a: ApuestaDudo) => probabilidadApuestaDudo(vista, a);
    // La subida más probable; a igualdad, la más baja (las acciones van de menor a mayor).
    let mejor: Apostar | null = null;
    let pMejor = -1;
    for (const a of apuestas) {
      const p = prob(a);
      if (p > pMejor + 1e-9) {
        mejor = a;
        pMejor = p;
      }
    }
    if (anterior === null) {
      // Al abrir, la apuesta más alta que siga siendo probable, de la cara más probable.
      const altas = apuestas.filter((a) => prob(a) >= PROBABLE_AL_ABRIR);
      const alta = altas.sort((a, b) => b.cantidad - a.cantidad || prob(b) - prob(a))[0];
      return decide(alta ?? mejor ?? acciones[0]!);
    }
    const pActual = prob(anterior);
    const dudar = acciones.find((a) => a.tipo === 'dudar')!;
    const calzar = acciones.find((a) => a.tipo === 'calzar');
    if (calzar) {
      const pExacta = probabilidadApuestaDudo(vista, anterior, true);
      if (pExacta >= umbralCalzar(misDados(vista).length)) return decide(calzar);
    }
    if (pActual === 0 || mejor === null || pActual < 1 - pMejor) return decide(dudar);
    return decide(mejor);
  },
};
