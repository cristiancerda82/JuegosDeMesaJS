/**
 * Mini Ajedrez Silverman 4×4: el ajedrez en miniatura que el matemático David
 * Silverman propuso en 1981. Un tablero de cuatro columnas —de la a a la d— por
 * cuatro filas, con las dieciséis casillas ocupadas: Blancas lleva en la primera
 * fila, de a1 a d1, torre, dama, rey y torre, y cuatro peones en la segunda;
 * Negras es el espejo vertical, en las mismas columnas —dama contra dama, rey
 * contra rey—, en la cuarta y la tercera fila. No queda ninguna fila vacía, y no
 * hay alfiles ni caballos.
 *
 * Como ningún peón puede avanzar de frente en el primer turno, las únicas
 * jugadas son las seis capturas de peón de cada bando. La posición está decidida:
 * Blancas fuerza el mate en siete plies (`Pa2xb3 Qb4xb3 Pc2xb3 Kc4xb3 Qb1-a2
 * Kb3-b4 Pb2xc3`), lo que coincide con lo que dice Wikipedia: "el primer jugador
 * gana fácilmente". Es el juego, y no se corrige.
 *
 * El peón avanza una sola casilla, como fija el catálogo. Un peón corona en dama
 * o torre —decisión de este change, porque no hay alfiles ni caballos—, y la dama
 * va primera porque es la que elige la CPU.
 *
 * No hay enroque. Ojo con esto: `destinosDeEnroque` no comprueba que el destino
 * del rey esté dentro del tablero, y con el enroque activado ofrecería al rey de
 * c1 una casilla en la columna 4. Se evita porque `sinEnroque` queda en su valor
 * por defecto, `true`, con lo que el rey sale marcado como ya movido.
 */

import {
  coronar, crearVarianteMini, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
} from './mini-ajedrez.js';

const FILA_TRASERA = ['TORRE', 'DAMA', 'REY', 'TORRE'];

const { variante, crearPartida, CORONACIONES } = crearVarianteMini({
  id: 'MINI_AJEDREZ_SILVERMAN_4X4',
  ancho: 4,
  alto: 4,
  blancas: [
    ...FILA_TRASERA.map((tipo, columna) => [tipo, columna, 0]),
    ...FILA_TRASERA.map((_, columna) => ['PEON', columna, 1]),
  ],
  negras: 'ESPEJO',
  coronaciones: ['DAMA', 'TORRE'],
});

export const VARIANTE_MINI_AJEDREZ_SILVERMAN_4X4 = variante;

export {
  CORONACIONES, coronar, crearPartida, enJaque, jugadasLegalesDe, jugar, piezaEn, sePuede,
};
