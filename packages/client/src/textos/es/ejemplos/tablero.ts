/** Textos de los ejemplos de las guías (`ayuda/ejemplos/tablero.ts`), por juego y ejemplo. */
export const TABLERO = {
  ajedrez: {
    valores: {
      descripcion:
        'Lo que vale cada pieza, en peones, para saber si un cambio te conviene. El rey no tiene precio.',
      titulo: 'Valor de las piezas',
      piezas: ['Peón', 'Caballo', 'Alfil', 'Torre', 'Dama'],
      peones: (n: number) => (n === 1 ? '1 peón' : `${n} peones`),
    },
    pastor: {
      descripcion:
        'El mate del pastor: la dama y el alfil atacan f7, que solo defiende el rey, y la dama lo captura con jaque mate.',
      titulo: 'El mate del pastor',
    },
  },
  backgammon: {
    valor: {
      descripcion:
        'Lo que vale una partida según cómo se gana y el valor del cubo; si se rechaza un doble, se pierde lo que valía antes de doblar.',
      titulo: 'Valor de la partida',
      simple: 'Simple, con el cubo en 1',
      gammon: 'Gammon, con el cubo en 2',
      backgammon: 'Backgammon, con el cubo en 4',
      rechazo: 'Rechazar un doble con el cubo en 2',
    },
  },
  damas: {
    mayoria: {
      descripcion:
        'Un peón blanco puede capturar una pieza y otro puede capturar dos seguidas: solo vale la de dos.',
      titulo: 'Ley de la mayoría',
      uno: 'Capturar 1 pieza',
      dos: 'Capturar 2 piezas en cadena',
      noVale: 'No vale',
      obligatoria: 'Obligatoria',
    },
  },
  molino: {
    molino: {
      descripcion:
        'Las rojas ponen su tercera ficha en el lado de arriba del cuadrado exterior y hacen molino.',
      explicacion: 'Con el molino, quitan una ficha amarilla.',
    },
  },
  reversi: {
    voltear: {
      descripcion:
        'Las negras ponen en f3 y encierran dos fichas blancas: e3 en horizontal y e4 en diagonal.',
      explicacion: 'Las dos blancas encerradas se voltean a la vez.',
    },
  },
  generala: {
    jugadas: {
      descripcion: 'Lo que vale cada jugada en su casilla.',
      titulo: 'Jugadas y puntos',
      etiquetas: ['Tres cuatros en los cuatros', 'Escalera', 'Full', 'Póker', 'Generala'],
    },
    servida: {
      descripcion: 'Un full sacado en la primera tirada vale 5 más que en la segunda o la tercera.',
      titulo: 'El full, servido o no',
      etiquetas: ['Full en la segunda tirada', 'Full servido'],
    },
  },
  domino: {
    puntos: {
      descripcion: 'Los puntos de una ficha son la suma de sus dos números.',
      titulo: 'Puntos de cada ficha',
    },
    cierre: {
      descripcion:
        'Una mano cerrada en parejas: gana el bando con menos puntos en la mano y se lleva los del otro.',
      titulo: 'Cierre: puntos en la mano',
      nosotros: 'Nosotros: 1-1 y 0-2',
      ellos: 'Ellos: 5-5, 4-4, 2-2 y 3-3',
      ganan: 'Ganan',
      nosotrosSuman: (n: number) => `Nosotros, que suman ${n}`,
    },
  },
  cuatroEnRaya: {
    linea: {
      descripcion:
        'Las rojas tienen tres fichas seguidas en la fila de abajo: soltando en la columna 5 juntan cuatro y ganan la ronda.',
      explicacion: 'Cuatro rojas en horizontal: ganan la ronda.',
    },
    bloquear: {
      descripcion:
        'Las amarillas tienen tres fichas en la columna 7: si las rojas no sueltan ahí, las amarillas ganan en su turno.',
      explicacion: 'Tapar la columna 7 corta la línea de las amarillas.',
    },
  },
};
