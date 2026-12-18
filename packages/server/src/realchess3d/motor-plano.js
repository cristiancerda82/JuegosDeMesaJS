// Lo que el servidor usa del tablero plano de RealChess3d (change variantes-planas-en-red). `plano/`
// es una copia sin cambios de `RealChess3d/src/plano/`; sus tipos están en `motor-plano.d.ts`.
export { MOTORES, tieneRed } from './plano/motores.js';
export {
  accionesLegales,
  aplicarAccion,
  bandoQueDecide,
  elegirAccionCPU,
  mismaAccion,
} from './plano/acciones.js';
