import { Generador } from '../baraja/azar';
import { cartaDeId, cartasFuera, type IdCarta } from '../baraja/cartas';
import {
  BARAJA_GILEY,
  esGiley,
  puntosGiley,
  valorGiley,
  type AccionGiley,
  type VistaGiley,
} from '../juegos/giley';
import { ordenarCambio } from '../juegos/poker-cinco';
import type { Agente } from './agente';

/**
 * IAs del Giley (design, decisión 5): la básica sigue los consejos de los libros y juega el
 * envite final por sus puntos; la experta estima su probabilidad de ganar repartiendo al azar las
 * cartas que no ve, como la del Póker de cinco cartas.
 */

type Subir = Extract<AccionGiley, { tipo: 'subir' }>;

const palo = (c: IdCarta) => cartaDeId(c)!.palo;
const esAs = (c: IdCarta) => cartaDeId(c)!.valor === 1;

/** Las cartas del palo que más suma (a igualdad, el de más cartas). */
export function mejorPaloGiley(mano: readonly IdCarta[]): IdCarta[] {
  const porPalo = new Map<string, IdCarta[]>();
  for (const c of mano) porPalo.set(palo(c), [...(porPalo.get(palo(c)) ?? []), c]);
  const suma = (cs: readonly IdCarta[]) => cs.reduce((s, c) => s + valorGiley(c), 0);
  return [...porPalo.values()].sort((a, b) => suma(b) - suma(a) || b.length - a.length)[0] ?? [];
}

/** Las cartas de las que se descarta la IA básica: todas las que no son de su mejor palo. */
export function descarteGiley(mano: readonly IdCarta[]): IdCarta[] {
  const guarda = mejorPaloGiley(mano);
  return ordenarCambio(mano.filter((c) => !guarda.includes(c)));
}

// ── Envites ──────────────────────────────────────────────────────────────────

function situacion(vista: VistaGiley) {
  const yo = vista.asiento ?? 0;
  const aIgualar = vista.apuestaMaxima - vista.apuestas[yo]!;
  const bote = vista.botes.reduce((s, b) => s + b.cantidad, 0);
  const pila = vista.fichas[yo]! + vista.apuestas[yo]!;
  // Cada uno envida o reenvida como mucho una vez por ronda: no hay guerras de reenvites.
  const primeraVez = vista.apuestas[yo] === 0;
  return { yo, aIgualar, bote, pila, primeraVez };
}

/** El envite legal más cercano a `hasta` (el mínimo si se pide menos, con todo si más). */
function subirA(acciones: readonly AccionGiley[], hasta: number): Subir | null {
  const subidas = acciones.filter((a): a is Subir => a.tipo === 'subir');
  if (subidas.length === 0) return null;
  const objetivo = Math.round(hasta);
  return (
    subidas.find((a) => a.hasta === objetivo) ??
    (objetivo < subidas[0]!.hasta ? subidas[0]! : subidas.at(-1)!)
  );
}

const pasarORetirarse = (acciones: readonly AccionGiley[]): AccionGiley =>
  acciones.find((a) => a.tipo === 'pasar') ?? { tipo: 'retirarse' };

const igualarOPasar = (acciones: readonly AccionGiley[]): AccionGiley =>
  acciones.find((a) => a.tipo === 'pasar' || a.tipo === 'igualar')!;

export function elegirGileyBasica(
  vista: VistaGiley,
  acciones: readonly AccionGiley[],
): AccionGiley {
  const mano = vista.miMano ?? [];
  if (vista.fase === 'descarte') return { tipo: 'cambiar', cartas: descarteGiley(mano) };
  const { aIgualar, bote, pila, primeraVez } = situacion(vista);
  const envidar = (hasta: number) => subirA(acciones, hasta) ?? igualarOPasar(acciones);
  // Un envite caro (más de la cuarta parte de lo que tiene) solo se acepta con buena mano.
  const caro = aIgualar > pila / 4;
  const delPalo = mejorPaloGiley(mano);

  if (vista.fase === 'envite1') {
    const mismoPalo = mano.length === 2 && delPalo.length === 2;
    const conAs = mano.some(esAs);
    if (mismoPalo && conAs) {
      if (aIgualar === 0) return envidar(vista.postura);
      return primeraVez ? envidar(2 * vista.apuestaMaxima) : igualarOPasar(acciones);
    }
    if (mismoPalo) return aIgualar === 0 ? envidar(vista.postura) : igualarOPasar(acciones);
    if (conAs && !caro) return igualarOPasar(acciones);
    return pasarORetirarse(acciones);
  }

  if (vista.fase === 'envite2') {
    const buena = delPalo.length >= 3 || (delPalo.length === 2 && delPalo.some(esAs));
    if (!buena || (caro && delPalo.length < 3)) return pasarORetirarse(acciones);
    return aIgualar === 0 ? envidar(bote / 2) : igualarOPasar(acciones);
  }

  // Envite final, por puntos.
  const puntos = puntosGiley(mano);
  if (puntos >= 37) {
    if (aIgualar === 0) return envidar(bote * 0.75);
    return primeraVez ? envidar(vista.apuestaMaxima + bote) : igualarOPasar(acciones);
  }
  if (puntos >= 30) return igualarOPasar(acciones);
  return pasarORetirarse(acciones);
}

export const iaGileyBasica: Agente<VistaGiley, AccionGiley> = {
  id: 'giley-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    return { accion: elegirGileyBasica(vista, acciones), azar };
  },
};

// ── Experta: equity ──────────────────────────────────────────────────────────

const SIMULACIONES = 300;
/**
 * Probabilidad de ir de farol cuando nadie ha envidado y la mano es mala: alta, porque quien
 * juega prudente (como la básica) deja la mano casi siempre que no lleva nada.
 */
const FAROL = 0.4;
/** Cuánto por encima de su parte justa tiene que estar la equity para envidar. */
const VENTAJA_PARA_ENVIDAR = 1.2;
/** Intentos para darle a un rival una mano de lo que se sabe de él. */
const INTENTOS = 30;

/** Lo que la mano de un rival debe cumplir por cómo ha envidado, en cada fase (spec ia-jugadores). */
function cumpleLoEnvidado(fase: VistaGiley['fase'], m: readonly IdCarta[], subio: boolean) {
  const delPalo = mejorPaloGiley(m);
  if (fase === 'envite1') return delPalo.length === 2;
  if (fase === 'envite2')
    return delPalo.length >= 3 || (delPalo.length === 2 && delPalo.some(esAs));
  return subio ? esGiley(m) : puntosGiley(m) >= 30;
}

/**
 * Probabilidad de ganar repartiendo al azar las cartas que no ve (design, decisión 5):
 * - quien ya se descartó de k cartas guarda 4 − k de un mismo palo, como la básica;
 * - a quien ha envidado o aceptado en la ronda se le da una mano con la que la básica lo haría;
 * - antes del descarte se completan las manos y se simulan los descartes de todos.
 * A igualdad gana el más cercano a la mano.
 */
export function equityGiley(vista: VistaGiley, simulaciones: number, g: Generador): number {
  const yo = vista.asiento ?? 0;
  const n = vista.config.jugadores;
  const mano = vista.miMano ?? [];
  const rivales = vista.cartasEnMano.flatMap((k, a) =>
    a !== yo && k > 0 && !vista.retirados[a] ? [a] : [],
  );
  if (rivales.length === 0) return 1;
  const orden = (a: number) => (a - vista.mano + n) % n;
  const antesDelDescarte = vista.fase === 'envite1' || vista.fase === 'envite2';
  const yaCambio = (a: number) => vista.cambiadas[a] !== null;
  const envido = (a: number) =>
    vista.fase !== 'descarte' &&
    vista.apuestaMaxima > 0 &&
    vista.apuestas[a] === vista.apuestaMaxima;
  const u = vista.ultimaAccion;
  const subio = (a: number) => u !== null && u.asiento === a && u.tipo === 'subir';
  const ocultas = cartasFuera([...BARAJA_GILEY], mano);
  const palos = [...new Set(BARAJA_GILEY.map(palo))];
  let ganadas = 0;
  for (let s = 0; s < simulaciones; s++) {
    const resto = [...ocultas];
    const quitar = (i: number) => {
      const carta = resto[i]!;
      resto[i] = resto[resto.length - 1]!;
      resto.pop();
      return carta;
    };
    const sacar = () => quitar(g.enteroHasta(resto.length));
    /** Hasta `k` cartas de un palo al azar (las que queden de él). */
    const delPalo = (k: number) => {
      const p = palos[g.enteroHasta(palos.length)]!;
      const cartas: IdCarta[] = [];
      for (let j = 0; j < k; j++) {
        const i = resto.findIndex((c) => palo(c) === p);
        if (i < 0) break;
        cartas.push(quitar(i));
      }
      return cartas;
    };
    const llenar = (m: readonly IdCarta[]) => {
      const llena = [...m];
      while (llena.length < 4) llena.push(sacar());
      return llena;
    };
    /** Se descarta como la básica, si aún no se ha descartado. */
    const descartar = (m: readonly IdCarta[], cambio: boolean) => {
      if (!cambio) return m;
      // Si en la simulación no quedan cartas para todos, se queda con las que no puede cambiar.
      const tira = descarteGiley(m).slice(0, resto.length);
      return [...m.filter((c) => !tira.includes(c)), ...tira.map(() => sacar())];
    };
    const repartidas = rivales.map((a) => {
      const total = vista.cartasEnMano[a]!;
      const k = vista.cambiadas[a];
      const nueva = () => {
        const base = k === null || k === undefined ? [] : delPalo(4 - k);
        while (base.length < total) base.push(sacar());
        return base;
      };
      let m = nueva();
      for (
        let j = 0;
        j < INTENTOS && envido(a) && !cumpleLoEnvidado(vista.fase, m, subio(a));
        j++
      ) {
        resto.push(...m);
        m = nueva();
      }
      return m;
    });
    // Primero se completan todas las manos y después se descartan, como en la mesa.
    const llenas = repartidas.map(llenar);
    const mia0 = llenar(mano);
    const finales = llenas.map((m, i) => descartar(m, !yaCambio(rivales[i]!)));
    const mia = puntosGiley(antesDelDescarte ? descartar(mia0, true) : mano);
    const gana = rivales.every((a, i) => {
      const suya = puntosGiley(finales[i]!);
      return mia > suya || (mia === suya && orden(yo) < orden(a));
    });
    if (gana) ganadas += 1;
  }
  return ganadas / simulaciones;
}

export function elegirGileyExperta(
  vista: VistaGiley,
  acciones: readonly AccionGiley[],
  g: Generador,
): AccionGiley {
  if (vista.fase === 'descarte') return elegirGileyBasica(vista, acciones);
  const { aIgualar, bote, primeraVez } = situacion(vista);
  const enMano = vista.cartasEnMano.filter((k, a) => k > 0 && !vista.retirados[a]).length;
  const equity = equityGiley(vista, SIMULACIONES, g);
  const justa = 1 / Math.max(1, enMano);
  const precio = aIgualar === 0 ? 0 : aIgualar / (bote + aIgualar);

  // Con ventaja: envida o reenvida entre medio bote y el bote.
  if (equity > justa * VENTAJA_PARA_ENVIDAR && equity > precio && primeraVez) {
    const tamano = bote * Math.min(1, 0.5 + (equity - justa));
    const envite = subirA(acciones, vista.apuestaMaxima + Math.max(tamano, vista.postura));
    if (envite) return envite;
  }
  if (equity >= precio) {
    // Farol a menudo si nadie ha envidado y la mano no da para seguir.
    if (aIgualar === 0 && equity < justa && g.enteroHasta(1000) < FAROL * 1000) {
      const farol = subirA(acciones, bote * 0.5);
      if (farol) return farol;
    }
    return igualarOPasar(acciones);
  }
  return pasarORetirarse(acciones);
}

export const iaGileyExperta: Agente<VistaGiley, AccionGiley> = {
  id: 'giley-experta',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    if (acciones.length === 1) return { accion: acciones[0]!, azar };
    const g = new Generador(azar);
    const accion = elegirGileyExperta(vista, acciones, g);
    return { accion, azar: g.estado() };
  },
};
