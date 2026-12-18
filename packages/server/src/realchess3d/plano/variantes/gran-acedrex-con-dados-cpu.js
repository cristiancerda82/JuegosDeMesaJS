/** La CPU de Gran Acedrex con dados: la de las variantes con dado (`plano/dados-cpu.js`), con el dado de 8 caras de este motor. */

import * as motor from './gran-acedrex-con-dados.js';
import { crearCpuDeDados, elegirCoronacion, valorDe } from '../dados-cpu.js';

export { elegirCoronacion, valorDe };
export const { elegirJugada, puntuar } = crearCpuDeDados({
  ...motor, caras: 8, tipoDeCara: motor.TIPO_POR_CARA,
});
