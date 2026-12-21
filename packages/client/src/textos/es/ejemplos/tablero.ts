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
    enroques960: {
      descripcion:
        'En el 960 el rey y la torre acaban donde en el clásico, salgan de donde salgan. Estos enroques se han jugado con el motor.',
      titulo: 'Enroques del 960',
      antes: (enroque: string, rey: string, torre: string) =>
        `${enroque} con el rey en ${rey} y la torre en ${torre}`,
      despues: (rey: string, torre: string) => `Rey en ${rey}, torre en ${torre}`,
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
    salidas: {
      descripcion: 'Salida de cada jugador, en su numeración: cuántas fichas hay en cada punto.',
      titulo: 'Las dos salidas',
      punto: (p: number) => `Punto ${p}`,
      clasica: 'Clásica',
      nackgammon: 'Nackgammon',
    },
  },
  plakoto: {
    atrapar: {
      descripcion:
        'Una ficha tuya del punto 10 cae con un 3 sobre una ficha sola del rival en tu punto 7, y más tarde se va con otro 3. Esta jugada se ha jugado con el motor.',
      titulo: 'Atrapar y soltar',
      atrapa: 'Atrapa la ficha del rival: el punto es tuyo',
      suelta: 'La ficha del rival queda libre',
    },
    valor: {
      descripcion: 'Lo que vale cada partida según cómo se gana.',
      titulo: 'Valor de la partida',
      simple: 'Sacar todas, con el rival habiendo sacado alguna',
      doble: 'Sacar todas sin que el rival haya sacado ninguna',
      madre: 'Atrapar la madre del rival',
    },
  },
  fevga: {
    primera: {
      descripcion:
        'Al empezar sacas un 5 y un 3, con las 15 fichas en tu punto 24. Las jugadas se han comprobado con el motor.',
      titulo: 'La primera ficha',
      vale: 'Vale: una sola ficha juega los dos dados',
      noVale: 'No vale: saldría una segunda ficha del 24',
    },
    barrera: {
      descripcion:
        'Tienes dos fichas en cada uno de tus puntos 18 a 22, una en el 24 y el resto en casa, y sacas un 1: 24/23 haría seis puntos seguidos en el camino del rival. Comprobado con el motor.',
      titulo: 'La barrera de seis',
      sinRival: 'Todas las fichas del rival detrás de la barrera',
      conRival: 'Una ficha del rival delante, en tu punto 15',
      vale: '24/23 vale',
      noVale: '24/23 no vale',
    },
    valor: {
      descripcion: 'Lo que vale cada partida según cómo se gana.',
      titulo: 'Valor de la partida',
      simple: 'Sacar todas, con el rival habiendo sacado alguna',
      doble: 'Sacar todas sin que el rival haya sacado ninguna',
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
    alPaso: {
      descripcion:
        'Un peón blanco en c6 y dos negros en d7 y g6: el blanco salta d7 y llega a la última fila en e8. Lo que pasa después depende de la variante. Esta jugada se ha jugado con el motor.',
      titulo: 'Coronar en mitad de la captura',
      brasilenas: 'Brasileñas',
      rusas: 'Rusas',
      jugada: (recorrido: string, capturadas: number, corona: boolean) =>
        `${recorrido}: se lleva ${capturadas === 1 ? '1 pieza' : `${capturadas} piezas`}${corona ? ' y acaba siendo dama' : ''}`,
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
  poquerDados: {
    jugadas: {
      descripcion: 'Una mano de cada jugada, de la más baja a la más alta.',
      titulo: 'Las jugadas',
    },
    desempate: {
      descripcion:
        'Con la misma jugada deciden la figura, la segunda figura y los dados sueltos; si todo es igual, se tira otra vez.',
      titulo: 'Desempates',
      contra: (a: string, b: string) => `${a} contra ${b}`,
      ganaPrimero: (j: string) => `Gana el primero (${j})`,
      ganaSegundo: (j: string) => `Gana el segundo (${j})`,
      empate: 'Empate: tirada de desempate',
    },
  },
  farkle: {
    puntuacion: {
      descripcion: 'Lo que valen unos dados apartados de una misma tirada.',
      titulo: 'La puntuación',
      no: 'No se puede apartar: el 3 no puntúa',
    },
    turno: {
      descripcion: 'Un turno que termina en farkle.',
      titulo: 'Un turno',
      fila: (k: number, dados: string) => `Tirada ${k}: ${dados}`,
      aparta: (dados: string, total: string) => `Aparta ${dados}: ${total} en el turno`,
      farkle: (total: string) => `¡Farkle! Pierde los ${total} del turno`,
    },
  },
  cerdo: {
    turno: {
      descripcion: 'Un turno con un dado que termina en un 1.',
      titulo: 'Un turno',
      fila: (k: number, dado: number) => `Tirada ${k}: ${dado}`,
      suma: (total: number) => `${total} en el turno`,
      uno: (total: number) => `¡Un 1! Pierde los ${total} del turno`,
    },
    final: {
      descripcion: 'La última ronda de una partida a 100 entre tres jugadores.',
      titulo: 'El final',
      jugador: (n: number) => `Jugador ${n}`,
      fila: (antes: number, apunta: number, total: number, llega: boolean) =>
        `Tenía ${antes} y se planta con ${apunta}: ${total}${llega ? ', llega a la meta' : ''}`,
      gana: 'Gana',
    },
  },
  dudo: {
    subidas: {
      descripcion: 'Si una apuesta puede subir a otra, en una ronda normal con 20 dados.',
      titulo: 'Las subidas',
      fila: (a: string, b: string) => `De ${a} a ${b}`,
      si: 'Se puede',
      no: 'No se puede',
    },
    contar: {
      descripcion: (mesa: string) => `Dos jugadores levantan los cubiletes: ${mesa}.`,
      titulo: 'Contar los dados',
      y: ' y ',
      fila: (numeros: string, comodin: boolean) =>
        comodin ? `Los ${numeros}, con los ases` : `Los ${numeros} en la ronda palafico`,
    },
    dudar: {
      descripcion: (a: string) => `La apuesta es ${a}, contando los ases.`,
      titulo: 'Dudar y calzar',
      caso: (calza: boolean, hay: number) => `${calza ? 'Calza' : 'Duda'} y hay ${hay}`,
      pierdeDuda: 'Pierde un dado quien duda',
      pierdeApuesta: 'Pierde un dado quien apostó',
      calzaBien: 'Quien calza recupera un dado',
      calzaMal: 'Quien calza pierde un dado',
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
    yacht: {
      descripcion: 'Lo que valen las jugadas en las casillas del Yacht.',
      titulo: 'Las casillas del Yacht',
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
    ganaPierde: {
      descripcion:
        'Una mano del Gana-pierde entre tres en la que el rival 1 dominó: gana quien se queda con más puntos en la mano y suma los de los demás.',
      titulo: 'Gana-pierde: quién gana la mano',
      tu: 'Tú: 6-6 y 5-4',
      rival1: 'Rival 1: dominó, sin fichas',
      rival2: 'Rival 2: 3-1',
      ganas: 'Ganas tú y sumas',
    },
  },
  matador: {
    suma: {
      descripcion:
        'Con doble 6, la ficha que se pone tiene que sumar 7 con el extremo que toca; las matadoras (0-0, 6-1, 5-2 y 4-3) entran siempre. Con la mano 2-4, 3-3, 6-1 y 0-0:',
      titulo: 'Qué fichas se pueden poner',
      extremo: (n: number) => `Extremo ${n}`,
    },
    cierre: {
      descripcion:
        'Una mano cerrada entre tres: gana quien tiene menos puntos en la mano y suma lo que cada rival tiene de más.',
      titulo: 'Cierre: las diferencias',
      tu: 'Tú: 1-2',
      rival1: 'Rival 1: 5-5',
      rival2: 'Rival 2: 6-4 y 3-3',
      ganas: 'Ganas tú y sumas',
    },
  },
  trenMexicano: {
    donde: {
      descripcion:
        'Con la estación del 12, tu tren termina en 5 y el mexicano en 9; el tren del rival 1 está abierto y termina en 3, y el del rival 2 está cerrado y termina en 7. Con la mano 5-8, 9-1, 3-6, 7-2 y 4-4:',
      titulo: 'Dónde se puede poner',
      propio: (n: number) => `Tu tren (${n})`,
      mexicano: (n: number) => `Tren mexicano (${n})`,
      abierto: (n: number) => `Rival 1, abierto (${n})`,
      cerrado: (n: number) => `Rival 2, cerrado (${n})`,
      ninguna: 'Ninguna',
    },
    doble: {
      descripcion:
        'Pones el 7-7 en tu tren: hay que cubrirlo con un 7 antes de que nadie ponga en otro tren.',
      titulo: 'El doble por cubrir',
      filas: [
        ['Pones el 7-7', 'Vuelves a jugar'],
        ['Tienes el 7-2', 'Lo pones en tu tren y cubres el doble'],
        ['No tienes un 7', 'Robas; si sigues sin poder, pasas y tu tren queda abierto'],
        ['Mientras no se cubre', 'Los demás solo pueden poner un 7 en tu tren'],
      ],
    },
  },
  garrafina: {
    donde: {
      descripcion:
        'A 4, con el 6-6 en el centro: tu brazo termina en 2; el rival 3, que juega antes que tú, pasó y su brazo libre termina en 5; el rival 1 también pasó y el suyo termina en 4, y el del rival 2 no está libre y termina en 1. Con la mano 2-3, 5-0, 4-0 y 1-3:',
      titulo: 'Dónde se puede poner',
      propio: (n: number) => `Tu brazo (${n})`,
      vecino: (n: number) => `Rival 3, a tu izquierda, libre (${n})`,
      derecha: (n: number) => `Rival 1, a tu derecha, libre (${n})`,
      cerrado: (n: number) => `Rival 2, no libre (${n})`,
      ninguna: 'Ninguna',
    },
    cierre: {
      descripcion:
        'Una cruz cerrada entre tres: todos pasan seguidos, gana quien tiene menos puntos en la mano y suma los de los demás.',
      titulo: 'La cruz cerrada',
      tu: 'Tú: 1-2',
      rival1: 'Rival 1: 5-5',
      rival2: 'Rival 2: 6-4 y 3-3',
      ganas: 'Ganas tú y sumas',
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
