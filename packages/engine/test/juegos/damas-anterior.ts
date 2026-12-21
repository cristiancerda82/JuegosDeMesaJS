// Copia del generador de jugadas de las Damas de antes de las brasileñas y las rusas, para
// comprobar que las españolas y las internacionales no cambian.
import type { Asiento } from '../../src/motor/contrato';
import type { AccionDamas, PiezaDamas, TableroDamas } from '../../src/juegos/damas';

type VarianteDamas = 'espanola' | 'internacional';
const ladoDamas = (v: VarianteDamas) => (v === 'espanola' ? 8 : 10);
const adelante = (asiento: Asiento, blancas: Asiento) => (asiento === blancas ? 1 : -1);

const DIAGONALES = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
] as const;

/**
 * Todas las jugadas legales de `asiento` (spec juego-damas): si hay capturas, solo las de más
 * piezas (y, en las españolas, a igualdad, las de más damas); si no, los movimientos simples.
 */
export function jugadasDamasAnterior(
  tablero: TableroDamas,
  asiento: Asiento,
  variante: VarianteDamas,
  blancas: Asiento,
): AccionDamas[] {
  const n = ladoDamas(variante);
  const dentro = (f: number, c: number) => f >= 0 && f < n && c >= 0 && c < n;
  const capturas: AccionDamas[] = [];
  const simples: AccionDamas[] = [];
  const dir = adelante(asiento, blancas);
  const peonAtras = variante === 'internacional';

  function saltos(
    desde: number,
    dama: boolean,
    camino: number[],
    capturadas: number[],
    tab: (PiezaDamas | null)[],
  ) {
    const fila = Math.floor(desde / n);
    const col = desde % n;
    let siguio = false;
    for (const [df, dc] of DIAGONALES) {
      if (!dama && !peonAtras && df !== dir) continue;
      if (dama) {
        // La dama avanza por casillas libres hasta una pieza rival, y cae en las libres de detrás.
        let f = fila + df;
        let c = col + dc;
        while (dentro(f, c) && tab[f * n + c] === null) {
          f += df;
          c += dc;
        }
        if (!dentro(f, c)) continue;
        const salto = f * n + c;
        const p = tab[salto];
        if (!p || p.duenio === asiento || capturadas.includes(salto)) continue;
        let lf = f + df;
        let lc = c + dc;
        while (dentro(lf, lc) && tab[lf * n + lc] === null) {
          const cae = lf * n + lc;
          siguio = true;
          saltos(cae, true, [...camino, cae], [...capturadas, salto], tab);
          lf += df;
          lc += dc;
        }
      } else {
        const f = fila + df;
        const c = col + dc;
        const lf = fila + 2 * df;
        const lc = col + 2 * dc;
        if (!dentro(lf, lc)) continue;
        const salto = f * n + c;
        const p = tab[salto];
        const cae = lf * n + lc;
        if (!p || p.duenio === asiento || capturadas.includes(salto) || tab[cae] !== null) continue;
        siguio = true;
        saltos(cae, false, [...camino, cae], [...capturadas, salto], tab);
      }
    }
    if (!siguio && capturadas.length > 0) capturas.push({ tipo: 'mover', camino, capturadas });
  }

  tablero.forEach((pieza, i) => {
    if (!pieza || pieza.duenio !== asiento) return;
    // La pieza que salta deja su casilla libre mientras salta.
    const tab = [...tablero];
    tab[i] = null;
    saltos(i, pieza.dama, [i], [], tab);
    if (capturas.length > 0) return;
    const fila = Math.floor(i / n);
    const col = i % n;
    for (const [df, dc] of DIAGONALES) {
      if (!pieza.dama && df !== dir) continue;
      let f = fila + df;
      let c = col + dc;
      while (dentro(f, c) && tablero[f * n + c] === null) {
        simples.push({ tipo: 'mover', camino: [i, f * n + c], capturadas: [] });
        if (!pieza.dama) break;
        f += df;
        c += dc;
      }
    }
  });

  if (capturas.length === 0) return simples;
  const max = Math.max(...capturas.map((a) => a.capturadas.length));
  let mejores = capturas.filter((a) => a.capturadas.length === max);
  if (variante === 'espanola') {
    const damas = (a: AccionDamas) => a.capturadas.filter((s) => tablero[s]!.dama).length;
    const maxDamas = Math.max(...mejores.map(damas));
    mejores = mejores.filter((a) => damas(a) === maxDamas);
  }
  // Sin recorridos repetidos.
  const vistos = new Set<string>();
  return mejores.filter((a) => {
    const clave = a.camino.join('-');
    if (vistos.has(clave)) return false;
    vistos.add(clave);
    return true;
  });
}
