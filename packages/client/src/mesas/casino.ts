import type { Asiento, ConfigCasino } from '@juegos/engine';
import type { InfoRed } from '../sesion/sesion-mesa';
import { nombreJugador, nombresBandos } from './bandos';

/** Nombre de un asiento en el Casino: en parejas, «Compañero»; si no, «Rival 1», «Rival 2»… */
export function nombreCasino(
  config: ConfigCasino,
  asiento: Asiento,
  yo: Asiento,
  red: InfoRed | null,
): string {
  return nombreJugador(config, asiento, yo, red);
}

/** Nombre de cada jugador o pareja, por bando: «Tú» o «Nosotros» para el del jugador. */
export function nombresBandoCasino(
  config: ConfigCasino,
  yo: Asiento,
  red: InfoRed | null,
): string[] {
  return nombresBandos(config, yo, red);
}
