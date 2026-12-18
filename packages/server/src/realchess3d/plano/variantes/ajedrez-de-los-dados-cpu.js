/** La CPU de Ajedrez de los dados: la de las variantes con dado (`plano/dados-cpu.js`), con el dado de 6 caras de este motor. */

import * as motor from './ajedrez-de-los-dados.js';
import { crearCpuDeDados, elegirCoronacion, valorDe } from '../dados-cpu.js';

export { elegirCoronacion, valorDe };
export const { elegirJugada, puntuar } = crearCpuDeDados({
  ...motor, caras: 6, tipoDeCara: motor.TIPO_POR_CARA,
});
