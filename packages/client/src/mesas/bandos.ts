import { bandoSegun, enParejas, numBandos, type Asiento, type ConfigBandos } from '@juegos/engine';
import type { InfoRed } from '../sesion/sesion-mesa';
import { T } from '../textos';
import { nombreAsiento, nombreNumerado } from './bazas/asientos';

/**
 * Nombre de un asiento en los juegos que se juegan en parejas o cada uno por su cuenta: en
 * parejas, «Compañero», «Rival 1»…; sin parejas, «Rival 1», «Rival 2»… (o «Rival» con 2).
 */
export function nombreJugador(
  config: ConfigBandos,
  asiento: Asiento,
  yo: Asiento,
  red: InfoRed | null,
): string {
  return enParejas(config)
    ? nombreAsiento(asiento, config.jugadores, yo, red)
    : nombreNumerado(asiento, config.jugadores, yo, red, T.brisca.rivalN, T.brisca.rival);
}

/** Nombre de cada bando, por bando: «Nosotros» y «Ellos» en parejas; si no, el de cada jugador. */
export function nombresBandos(config: ConfigBandos, yo: Asiento, red: InfoRed | null): string[] {
  const mio = bandoSegun(config, yo);
  return Array.from({ length: numBandos(config) }, (_, b) =>
    enParejas(config)
      ? b === mio
        ? T.brisca.nosotros
        : T.brisca.ellos
      : nombreJugador(config, b, yo, red),
  );
}

/** Los bandos en el orden en que se muestran: el del jugador primero y luego los demás. */
export function ordenBandos(config: ConfigBandos, yo: Asiento): number[] {
  const mio = bandoSegun(config, yo);
  const n = numBandos(config);
  return Array.from({ length: n }, (_, k) => (mio + k) % n);
}

/** Un valor por bando en el orden en que se muestran: el del jugador primero. */
export const enOrden = <V>(config: ConfigBandos, valores: readonly V[], yo: Asiento): V[] =>
  ordenBandos(config, yo).map((b) => valores[b]!);

/** Las columnas de un resumen por bandos: el del jugador primero, cada uno con su nombre. */
export function columnasBandos(
  config: ConfigBandos,
  yo: Asiento,
  red: InfoRed | null,
): { readonly b: number; readonly nombre: string }[] {
  const nombres = nombresBandos(config, yo, red);
  return ordenBandos(config, yo).map((b) => ({ b, nombre: nombres[b]! }));
}
