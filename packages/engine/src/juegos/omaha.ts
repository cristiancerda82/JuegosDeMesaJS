import {
  juegoDeComunes,
  type AccionHoldem,
  type ConfigHoldem,
  type EstadoComunes,
  type VistaComunes,
} from './holdem';
import { mejorManoOmaha } from './holdem-manos';

/**
 * Omaha (spec juego-omaha): el Texas Hold'em de la suite con 4 cartas propias, la jugada de
 * exactamente dos propias y tres comunes, y por defecto el límite del bote.
 */

export interface ConfigOmaha extends ConfigHoldem {
  /** Con límite del bote o sin límite. */
  readonly limite: 'bote' | 'sin';
}

export const CONFIG_OMAHA_POR_DEFECTO: ConfigOmaha = { jugadores: 4, limite: 'bote' };

export type EstadoOmaha = EstadoComunes<ConfigOmaha>;
export type VistaOmaha = VistaComunes<ConfigOmaha>;
export type AccionOmaha = AccionHoldem;

export const omaha = juegoDeComunes<ConfigOmaha>(
  'omaha',
  (config) => {
    if (![2, 3, 4, 5, 6].includes(config.jugadores)) return 'El Omaha se juega de 2 a 6 jugadores';
    if (config.limite !== 'bote' && config.limite !== 'sin') {
      return 'El Omaha se juega con límite del bote o sin límite';
    }
    return { jugadores: config.jugadores, limite: config.limite };
  },
  (config) => ({
    cartasPropias: 4,
    mejorMano: mejorManoOmaha,
    limiteBote: config.limite === 'bote',
  }),
);
