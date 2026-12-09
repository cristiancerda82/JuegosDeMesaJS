import { Generador } from '../baraja/azar';
import { cartaDeId, cartasFuera, crearBaraja, type IdCarta } from '../baraja/cartas';
import { CATEGORIAS_POKER, mejorManoOmaha, rangoPoker } from '../juegos/holdem-manos';
import type { AccionOmaha, VistaOmaha } from '../juegos/omaha';
import type { Agente } from './agente';
import { igualarOPasar, pasarORetirarse, situacionHoldem, subirA } from './holdem-basica';
import { valorCincoRapido } from './poker-chino-basica';

/**
 * IAs del Omaha (design, decisión 4): la básica juega por la fuerza de sus cuatro cartas y de su
 * jugada con dos propias y tres comunes; la experta estima su probabilidad de ganar como la del
 * Texas Hold'em, con la misma regla.
 */

const categoria = (mano: readonly IdCarta[], comunes: readonly IdCarta[]) =>
  CATEGORIAS_POKER.indexOf(mejorManoOmaha(mano, comunes).categoria);

const ESCALERA = CATEGORIAS_POKER.indexOf('escalera');
const TRIO = CATEGORIAS_POKER.indexOf('trio');
const DOBLE_PAREJA = CATEGORIAS_POKER.indexOf('doblePareja');
const PAREJA = CATEGORIAS_POKER.indexOf('pareja');

/**
 * Puntuación de las cuatro cartas antes del flop: las parejas (más las altas), los palos dobles
 * (más con el As), las cartas que se conectan y las altas. Un trío en la mano resta: dos de sus
 * cartas no sirven.
 */
export function puntosPreflopOmaha(mano: readonly IdCarta[]): number {
  const rangos = mano.map(rangoPoker);
  const cuenta = new Map<number, number>();
  for (const r of rangos) cuenta.set(r, (cuenta.get(r) ?? 0) + 1);
  const valorPareja = (r: number) =>
    r === 14 ? 10 : r === 13 ? 8 : r === 12 ? 7 : r === 11 ? 6 : r / 2;
  const parejas = [...cuenta.entries()]
    .filter(([, n]) => n >= 2)
    .map(([r]) => r)
    .sort((a, b) => b - a);
  let puntos = 0;
  if (parejas[0] !== undefined) puntos += valorPareja(parejas[0]);
  if (parejas[1] !== undefined) puntos += valorPareja(parejas[1]) / 2;
  if ([...cuenta.values()].some((n) => n >= 3)) puntos -= 4;
  const porPalo = new Map<string, number[]>();
  for (const c of mano) {
    const p = cartaDeId(c)!.palo;
    porPalo.set(p, [...(porPalo.get(p) ?? []), rangoPoker(c)]);
  }
  const palos = [...porPalo.values()].filter((rs) => rs.length >= 2).slice(0, 2);
  for (const rs of palos) puntos += Math.max(...rs) === 14 ? 3 : 1.5;
  const distintos = [...cuenta.keys()].sort((a, b) => b - a);
  let conectadas = 0;
  for (let i = 1; i < distintos.length; i++) {
    if (distintos[i - 1]! - distintos[i]! <= 2) conectadas++;
  }
  puntos += Math.min(conectadas, 3);
  puntos += rangos.filter((r) => r >= 10).length / 2;
  return puntos;
}

/** Proyecto de color o de escalera con exactamente dos cartas propias, antes del river. */
function tieneProyectoOmaha(mano: readonly IdCarta[], comunes: readonly IdCarta[]): boolean {
  if (comunes.length >= 5) return false;
  const palo = (c: IdCarta) => cartaDeId(c)!.palo;
  // Color: dos propias de un palo y dos comunes del mismo.
  for (const p of new Set(mano.map(palo))) {
    if (
      mano.filter((c) => palo(c) === p).length >= 2 &&
      comunes.filter((c) => palo(c) === p).length === 2
    ) {
      return true;
    }
  }
  // Escalera: dos propias y dos comunes con cuatro de cinco valores seguidos.
  const rc = new Set(comunes.map(rangoPoker));
  for (let a = 0; a < mano.length; a++) {
    for (let b = a + 1; b < mano.length; b++) {
      const rangos = new Set([rangoPoker(mano[a]!), rangoPoker(mano[b]!), ...rc]);
      if (rangos.has(14)) rangos.add(1);
      for (let desde = 1; desde <= 10; desde++) {
        const en = [0, 1, 2, 3, 4].filter((k) => rangos.has(desde + k)).length;
        if (en >= 4) return true;
      }
    }
  }
  return false;
}

const aOjo = (base: number, rivales: number) => base ** Math.max(1, rivales);

export function elegirOmahaBasica(
  vista: VistaOmaha,
  acciones: readonly AccionOmaha[],
): AccionOmaha {
  const mano = vista.miMano ?? [];
  const { aIgualar, bote, grande, pila } = situacionHoldem(vista);
  const rivales = vista.cartasEnMano.filter((n, a) => n > 0 && !vista.retirados[a]).length - 1;
  const precio = aIgualar === 0 ? 0 : aIgualar / (bote + aIgualar);
  const seguirSiCompensa = (base: number) =>
    precio <= aOjo(base, rivales) ? igualarOPasar(acciones) : pasarORetirarse(acciones);

  if (vista.fase === 'preflop') {
    const puntos = puntosPreflopOmaha(mano);
    if (pila < 10 * grande) {
      if (puntos >= 14) return subirA(acciones, Infinity) ?? igualarOPasar(acciones);
      return pasarORetirarse(acciones);
    }
    const objetivo = vista.apuestaMaxima <= grande ? 3 * grande : 3 * vista.apuestaMaxima;
    if (puntos >= 14) return subirA(acciones, objetivo) ?? igualarOPasar(acciones);
    if (puntos >= 10 && vista.apuestaMaxima <= grande) {
      return subirA(acciones, objetivo) ?? igualarOPasar(acciones);
    }
    return seguirSiCompensa(Math.min(0.3 + 0.02 * puntos, 0.55));
  }

  // En el Omaha las manos son fuertes: una pareja vale poco.
  const cat = categoria(mano, vista.comunes);
  if (cat >= ESCALERA || cat === TRIO) {
    if (aIgualar === 0) return subirA(acciones, bote * 0.75) ?? igualarOPasar(acciones);
    if (cat >= ESCALERA) {
      return subirA(acciones, vista.apuestaMaxima + bote * 0.75) ?? igualarOPasar(acciones);
    }
    return igualarOPasar(acciones);
  }
  if (cat === DOBLE_PAREJA) return seguirSiCompensa(0.5);
  if (tieneProyectoOmaha(mano, vista.comunes)) return seguirSiCompensa(0.35);
  if (cat === PAREJA) return seguirSiCompensa(0.3);
  return pasarORetirarse(acciones);
}

export const iaOmahaBasica: Agente<VistaOmaha, AccionOmaha> = {
  id: 'omaha-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    return { accion: elegirOmahaBasica(vista, acciones), azar };
  },
};

// ── Experta: equity ──────────────────────────────────────────────────────────

const SIMULACIONES = 150;
const SIMULACIONES_PREFLOP = 80;
const FAROL = 0.1;
/** Quien ha apostado o subido en la ronda tiene casi siempre cuatro cartas jugables. */
const MINIMO_AGRESOR = 9;
const INTENTOS_RANGO = 20;

const PALOS_N: Record<string, number> = { picas: 0, corazones: 1, diamantes: 2, treboles: 3 };
const rN = (c: IdCarta) => rangoPoker(c);
const pN = (c: IdCarta) => PALOS_N[cartaDeId(c)!.palo]!;

/** El valor de la mejor mano del Omaha con cartas numéricas (dos propias y tres comunes). */
function valorOmaha(
  pr: readonly number[],
  pp: readonly number[],
  cr: readonly number[],
  cp: readonly number[],
): number {
  let mejor = 0;
  const r = [0, 0, 0, 0, 0];
  const p = [0, 0, 0, 0, 0];
  for (let a = 0; a < pr.length; a++) {
    for (let b = a + 1; b < pr.length; b++) {
      r[0] = pr[a]!;
      p[0] = pp[a]!;
      r[1] = pr[b]!;
      p[1] = pp[b]!;
      for (let x = 0; x < cr.length; x++) {
        for (let y = x + 1; y < cr.length; y++) {
          for (let z = y + 1; z < cr.length; z++) {
            r[2] = cr[x]!;
            p[2] = cp[x]!;
            r[3] = cr[y]!;
            p[3] = cp[y]!;
            r[4] = cr[z]!;
            p[4] = cp[z]!;
            const v = valorCincoRapido(r, p);
            if (v > mejor) mejor = v;
          }
        }
      }
    }
  }
  return mejor;
}

/**
 * Probabilidad de ganar repartiendo al azar las cartas que no ve: cuatro a cada rival que sigue
 * y las comunes que faltan. A quien ha apostado o subido se le dan cuatro cartas jugables.
 */
export function equityOmaha(vista: VistaOmaha, simulaciones: number, g: Generador): number {
  const yo = vista.asiento ?? 0;
  const mano = vista.miMano ?? [];
  const rivales = vista.cartasEnMano.flatMap((n, a) =>
    a !== yo && n > 0 && !vista.retirados[a] ? [a] : [],
  );
  if (rivales.length === 0) return 1;
  const umbral = vista.fase === 'preflop' ? vista.ciegas[1] : 0;
  const agresor = (a: number) =>
    vista.apuestaMaxima > umbral && vista.apuestas[a] === vista.apuestaMaxima;
  const ocultas = cartasFuera(crearBaraja('francesa52'), mano, vista.comunes);
  const faltan = 5 - vista.comunes.length;
  const miR = mano.map(rN);
  const miP = mano.map(pN);
  let ganadas = 0;
  for (let s = 0; s < simulaciones; s++) {
    const resto = [...ocultas];
    const sacar = () => {
      const i = g.enteroHasta(resto.length);
      const carta = resto[i]!;
      resto[i] = resto[resto.length - 1]!;
      resto.pop();
      return carta;
    };
    const cuatro = () => [sacar(), sacar(), sacar(), sacar()];
    const manos = rivales.map((a) => {
      let m = cuatro();
      for (
        let k = 0;
        agresor(a) && puntosPreflopOmaha(m) < MINIMO_AGRESOR && k < INTENTOS_RANGO;
        k++
      ) {
        resto.push(...m);
        m = cuatro();
      }
      return m;
    });
    const comunes = [...vista.comunes, ...Array.from({ length: faltan }, sacar)];
    const cr = comunes.map(rN);
    const cp = comunes.map(pN);
    const mio = valorOmaha(miR, miP, cr, cp);
    const valores = manos.map((m) => valorOmaha(m.map(rN), m.map(pN), cr, cp));
    const mejorRival = Math.max(...valores);
    if (mio > mejorRival) ganadas += 1;
    else if (mio === mejorRival) ganadas += 1 / (1 + valores.filter((v) => v === mio).length);
  }
  return ganadas / simulaciones;
}

export function elegirOmahaExperta(
  vista: VistaOmaha,
  acciones: readonly AccionOmaha[],
  g: Generador,
): AccionOmaha {
  const { aIgualar, bote } = situacionHoldem(vista);
  const enMano = vista.cartasEnMano.filter((n, a) => n > 0 && !vista.retirados[a]).length;
  const equity = equityOmaha(
    vista,
    vista.fase === 'preflop' ? SIMULACIONES_PREFLOP : SIMULACIONES,
    g,
  );
  const justa = 1 / Math.max(1, enMano);
  const precio = aIgualar === 0 ? 0 : aIgualar / (bote + aIgualar);
  if (equity > justa * 1.5 && equity > precio) {
    const tamano = bote * Math.min(1, 0.5 + (equity - justa));
    const subida = subirA(acciones, vista.apuestaMaxima + Math.max(tamano, vista.ciegas[1]));
    if (subida) return subida;
    return igualarOPasar(acciones);
  }
  if (equity >= precio) {
    if (aIgualar === 0 && equity < justa && g.enteroHasta(1000) < FAROL * 1000) {
      const farol = subirA(acciones, bote * 0.5);
      if (farol) return farol;
    }
    return igualarOPasar(acciones);
  }
  return pasarORetirarse(acciones);
}

export const iaOmahaExperta: Agente<VistaOmaha, AccionOmaha> = {
  id: 'omaha-experta',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    if (acciones.length === 1) return { accion: acciones[0]!, azar };
    const g = new Generador(azar);
    const accion = elegirOmahaExperta(vista, acciones, g);
    return { accion, azar: g.estado() };
  },
};
