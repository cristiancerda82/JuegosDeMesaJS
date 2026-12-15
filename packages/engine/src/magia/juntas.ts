import type { IdCarta } from '../baraja/cartas';
import { contarAlReves, pasarAbajo, repartirEnMonton, sacar, type Mazo } from './baraja';

// ── Cartas simpáticas ────────────────────────────────────────────────────────

/** El número que piensa el espectador para cada paquete. */
export const NUMERO_MINIMO_SIMPATIA = 1;
export const NUMERO_MAXIMO_SIMPATIA = 12;

/** Cada paquete tiene que tener sitio para el número más alto y la carta elegida. */
export const PAQUETE_MINIMO_SIMPATIA = NUMERO_MAXIMO_SIMPATIA + 1;

/**
 * Esconde la carta elegida en su paquete: se reparten tantas cartas como el número pensado, se
 * pone encima la elegida y encima el resto del paquete.
 */
export function esconderElegida(paquete: Mazo, elegida: IdCarta, numero: number): IdCarta[] {
  const sin = sacar(paquete, elegida);
  if (numero < NUMERO_MINIMO_SIMPATIA || numero > NUMERO_MAXIMO_SIMPATIA || numero > sin.length) {
    throw new RangeError(`Número no válido: ${numero}`);
  }
  const { monton, resto } = repartirEnMonton(sin, numero);
  return [...resto, elegida, ...monton];
}

/**
 * «Contrarresta el número fatídico»: cuenta el paquete carta a carta en otro montón (queda al
 * revés) y pasa de arriba abajo tantas cartas como el número. La elegida queda arriba.
 */
export function contarYPasar(paquete: Mazo, numero: number): IdCarta[] {
  return pasarAbajo(contarAlReves(paquete), numero);
}

/**
 * Echa `cuantas` cartas de `de`, una a una, sobre el paquete `sobre`; las que no se echan se
 * apartan. Hay que echar al menos una.
 */
export function echarSobre(de: Mazo, sobre: Mazo, cuantas: number): IdCarta[] {
  if (cuantas < 1 || cuantas > de.length)
    throw new RangeError(`Hay que echar de 1 a ${de.length} cartas`);
  const { monton } = repartirEnMonton(de, cuantas);
  return [...monton, ...sobre];
}

// ── La frase mágica ──────────────────────────────────────────────────────────

/** Cartas que puede tener cada montón: así una frase de 11 letras siempre basta. */
export const MONTON_MAXIMO_FRASE = 10;
export const LETRAS_MINIMAS_FRASE = MONTON_MAXIMO_FRASE + 1;
/** Con la baraja española y diez cartas apartadas quedan 30 en el paquete: no se deletrea más. */
export const LETRAS_MAXIMAS_FRASE = 30;

/** Las letras de una frase, sin espacios, cifras ni signos. */
export function letrasFrase(frase: string): number {
  return [...frase.normalize('NFC')].filter((c) => /\p{L}/u.test(c)).length;
}

/**
 * El espectador reparte dos montones de `n` cartas, guarda uno, mira la carta de arriba del resto
 * de la baraja y pone encima el otro montón.
 */
export function prepararFrase(
  mazo: Mazo,
  n: number,
): { apartado: IdCarta[]; paquete: IdCarta[]; vista: IdCarta } {
  if (n < 1 || n > MONTON_MAXIMO_FRASE || 2 * n >= mazo.length) {
    throw new RangeError(`Los montones son de 1 a ${MONTON_MAXIMO_FRASE} cartas`);
  }
  const primero = repartirEnMonton(mazo, n);
  const segundo = repartirEnMonton(primero.resto, n);
  return {
    apartado: primero.monton,
    paquete: [...segundo.monton, ...segundo.resto],
    vista: segundo.resto[0]!,
  };
}

/**
 * El mago «enseña» a deletrear: reparte una carta por letra en un montón, lo vuelve a poner
 * encima y el espectador añade encima las cartas apartadas. El mago no sabe cuántas son.
 */
export function deletrearMago(paquete: Mazo, frase: string, apartado: Mazo): IdCarta[] {
  const letras = letrasFrase(frase);
  if (letras < LETRAS_MINIMAS_FRASE || letras > LETRAS_MAXIMAS_FRASE) {
    throw new RangeError(
      `La frase tiene que tener de ${LETRAS_MINIMAS_FRASE} a ${LETRAS_MAXIMAS_FRASE} letras`,
    );
  }
  const { monton, resto } = repartirEnMonton(paquete, letras);
  return [...apartado, ...monton, ...resto];
}

/** El espectador deletrea la frase: la carta de la última letra. */
export function cartaDeletreada(mazo: Mazo, frase: string): IdCarta {
  const letras = letrasFrase(frase);
  if (letras < 1 || letras > mazo.length) throw new RangeError('La frase no cabe en la baraja');
  return mazo[letras - 1]!;
}
