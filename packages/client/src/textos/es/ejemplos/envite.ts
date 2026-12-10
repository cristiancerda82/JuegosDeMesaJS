/** Textos de los ejemplos de las guías (`ayuda/ejemplos/envite.ts`), por juego y ejemplo. */
export const ENVITE = {
  comun: {
    MANOS_POKER: {
      descripcion: 'Las nueve manos del póker, de la mejor a la peor, con un ejemplo de cada una.',
      nota: 'La escalera del As al 5 es la más baja: aquí el As va bajo.',
    },
  },
  mus: {
    ochoReyes: {
      descripcion: 'Con ocho reyes, el 3 cuenta como un Rey y el 2 como un As.',
      cartas: [
        {
          etiqueta: 'Rey',
        },
        {
          etiqueta: 'Rey',
        },
        {
          etiqueta: 'As',
        },
        {
          etiqueta: 'As',
        },
      ],
    },
    jugadas: {
      descripcion:
        'Una 31 (Rey, Caballo, Sota y As), unos duples (Rey y 3, que es otro rey, y dos cincos), unas medias de sietes y una pareja de caballos.',
      filas: [
        {
          nombre: 'Juego: la 31',
        },
        {
          nombre: 'Duples',
        },
        {
          nombre: 'Medias',
        },
        {
          nombre: 'Pareja',
        },
      ],
    },
    tresJugadores: {
      descripcion: 'Mus de 3, a Grande: envidas 2, el Rival 1 lo quiere y el Rival 2 no lo quiere.',
      filas: [
        {
          nombre: 'Tú: envidas 2',
        },
        {
          nombre: 'Rival 1: quiere',
        },
        {
          nombre: 'Rival 2: no quiere',
        },
      ],
      nota: 'La mejor Grande es la del Rival 2 (el Rey), pero se ha retirado: entre los que siguen gana tu Caballo, y las 2 piedras son para ti.',
    },
  },
  truco: {
    jerarquia: {
      descripcion:
        'Las cartas más fuertes, de mayor a menor: el As de espadas, el As de bastos, el 7 de espadas, el 7 de oros y un 3.',
      nota: 'Los cuatro treses empatan entre sí, y lo mismo pasa con las demás cartas del mismo número.',
    },
    envido: {
      descripcion: 'El 7 y el 5 de copas y el Rey de oros: 20 + 7 + 5 = 32 de envido.',
      resultado: '= 32',
      nota: 'Dos del mismo palo: 20 más sus valores. El Rey es de otro palo y no cuenta.',
    },
  },
  truc: {
    jerarquia: {
      descripcion:
        'Las cuatro cartas más fuertes: el As de espadas, el As de bastos, el 7 de espadas y el 7 de oros.',
    },
    envit: {
      descripcion: 'El 7 y el 6 de copas y el Rey de oros: 20 + 7 + 6 = 33 de envit.',
      resultado: '= 33',
      nota: 'El Rey no cuenta: es de otro palo, y las figuras valen 0.',
    },
  },
  omaha: {
    color: {
      descripcion: 'Tienes cuatro corazones, pero en la mesa solo hay uno.',
      filas: ['Tus cartas', 'La mesa'],
      nota: 'Para el color harían falta tres corazones en la mesa: solo cuentan dos de tus cartas. Tu jugada es carta alta.',
    },
    limite: {
      descripcion: 'En el flop hay 100 en el bote, un rival apuesta 100 y te toca.',
      titulo: 'Tu subida máxima',
      filas: [
        ['Para igualar', '100'],
        ['En la mesa tras igualar', '100 + 100 + 100 = 300'],
        ['Subida máxima', 'hasta 400 en total'],
      ],
    },
  },
  pokerChino: {
    filas: {
      descripcion: 'Una colocación válida: cada fila vale al menos tanto como la de encima.',
      filas: ['Arriba: pareja', 'En medio: doble pareja', 'Abajo: escalera'],
      nota: 'Con la escalera en medio y la doble pareja abajo sería falta, y pagarías 6 a cada rival.',
    },
    puntos: {
      descripcion:
        'Tus filas de antes contra un rival con carta alta arriba, una pareja en medio y doble pareja abajo.',
      titulo: 'Fila por fila',
      filas: [
        ['Arriba: pareja contra carta alta', 'ganas'],
        ['En medio: doble pareja contra pareja', 'ganas'],
        ['Abajo: escalera contra doble pareja', 'ganas'],
        ['Las tres filas', 'scoop: +6'],
      ],
    },
  },
  giley: {
    puntos: {
      descripcion:
        'Los puntos de algunas manos de cuatro cartas: solo cuenta el palo que más suma.',
      filas: ['41: giley', '40: giley', '38: giley', '37: giley', '31', '28'],
      nota: 'Con 31 y 28 la cuarta carta es de otro palo y no cuenta.',
    },
    desempate: {
      descripcion:
        'Das tú, así que la mano es el Rival 1. El Rival 1 y el Rival 2 enseñan 40 puntos cada uno.',
      filas: ['Rival 1: 40', 'Rival 2: 40'],
      nota: 'Gana el Rival 1, que es la mano: en el Giley el bote no se reparte.',
    },
  },
  pokerCinco: {
    descarte: {
      descripcion:
        'Con una pareja de ochos, se cambian las otras tres cartas y llega un tercer 8: de pareja a trío.',
      antes: [
        {
          nombre: 'Tu mano',
        },
      ],
      despues: [
        {
          nombre: 'Tu mano',
        },
      ],
      explicacion: 'Cambias hasta 3 cartas, o 4 si te quedas con un As. Las nuevas salen del mazo.',
    },
  },
  blackjack: {
    valores: {
      descripcion: 'Lo que vale cada carta: el As 11 o 1, las figuras 10 y el resto su número.',
      cartas: [
        {
          etiqueta: '11 o 1',
        },
        {
          etiqueta: '10',
        },
        {
          etiqueta: '10',
        },
        {
          etiqueta: '7',
        },
      ],
    },
    blackjack: {
      descripcion: 'Un As y una Q de entrada: 21, un blackjack.',
      resultado: '= 21',
      nota: 'Es un blackjack: cobra 3 por cada 2 apostadas.',
    },
    blanda: {
      descripcion: 'Un As, un 6 y un 9: el As vale 1 para no pasarte, y sumas 16.',
      resultado: '= 16',
      nota: 'Con el As como 11 sumarías 26 y te pasarías.',
    },
  },
  sieteYMedia: {
    valores: {
      descripcion: 'Lo que vale cada carta: del As al 7 su número, y las figuras medio punto.',
    },
    natural: {
      descripcion: 'Un 7 y un Caballo con las dos primeras cartas: siete y media natural.',
      resultado: '= 7,5',
      nota: 'Con las dos primeras cartas, cobras el doble.',
    },
  },
  treintaYUno: {
    manos: {
      descripcion:
        'Tres manos de mayor a menor: As, K y 10 de corazones (31), tres sietes (30,5), y As y 9 de picas con la K de diamantes (20).',
      filas: [
        {
          nombre: '31',
        },
        {
          nombre: '30,5',
        },
        {
          nombre: '20',
        },
      ],
      nota: 'Solo cuenta el palo que más suma: la K de diamantes no se suma a las picas.',
    },
    viuda: {
      descripcion:
        'Con viuda: tienes la K y el 9 de corazones y el 2 de picas, y en la viuda está el As de corazones. Cambias el 2 de picas por el As y tu mano pasa de 19 a 30.',
      antes: [
        {
          nombre: 'Tu mano',
        },
        {
          nombre: 'Viuda',
        },
      ],
      despues: [
        {
          nombre: 'Tu mano',
        },
        {
          nombre: 'Viuda',
        },
      ],
      explicacion: 'La carta que dejas queda en la viuda, a la vista de todos.',
    },
  },
  rams: {
    baza: {
      descripcion:
        'El triunfo es picas. Sales con la Jota de corazones, la Derecha no tiene corazones y falla con el Rey de picas, y Enfrente tampoco tiene corazones: solo tiene el 8 de picas y diamantes, así que tiene que echar el 8 de picas aunque no supere al Rey. La Izquierda sube con la Dama de corazones.',
      porque:
        'Gana el Rey de picas, el triunfo más alto. En el Rams, sin el palo y sin poder superar el fallo, hay que echar triunfo igualmente.',
    },
    fichas: {
      descripcion:
        'Una mano de 4 con la canasta llena: cada uno empieza con 3 fichas. La Izquierda pasa y no juega la mano.',
      titulo: 'Bazas y fichas',
      filas: [
        ['Tú: 3 bazas', '0 fichas: te retiras'],
        ['Derecha: 2 bazas', '1 ficha'],
        ['Enfrente: ninguna baza', '8 fichas: ramsé'],
        ['Izquierda: pasa', '3 fichas'],
      ],
    },
  },
} as const;
