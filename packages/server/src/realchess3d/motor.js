// Lo que el servidor usa del motor del cubo de RealChess3d (change salas-de-realchess3d). `board/`
// es una copia sin cambios de `RealChess3d/src/board/`; sus tipos están en `motor.d.ts`.
export {
  CAIDAS,
  CORONACIONES,
  FINALES,
  SUCESIONES,
  casillaDe,
  coronar,
  crearPartida,
  jugablesDe,
  jugar,
  mueve,
  piezaEn,
} from './board/partida.js';
export { REPARTOS, bandosDe, colocacionDe, opcionesDePartida } from './board/configuracion.js';
export { elegirCoronacion, elegirJugada } from './board/cpu.js';
