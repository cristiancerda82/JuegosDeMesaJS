/** Textos de los ejemplos de las guías (`ayuda/ejemplos/bazas-contrato.ts`), por juego y ejemplo. */
export const BAZAS_CONTRATO = {
  bridge: {
    baza: {
      descripcion:
        'En sin triunfo sale el K de corazones, sigue el As de corazones, tu compañero echa el 2 de picas y el último el 3 de corazones: gana el As.',
      porque:
        'En sin triunfo siempre gana la más alta del palo de salida. El 2 de picas no es de corazones y no gana.',
    },
    puntos: {
      descripcion: 'Lo que suman algunos contratos cumplidos y uno fallado.',
      titulo: 'Contrato y resultado → puntos',
      filas: [
        ['4♥ justo, no vulnerable (manga)', '4 × 30 + 300 = 420'],
        ['3 ST justo, vulnerable (manga)', '40 + 30 + 30 + 500 = 600'],
        ['2♣ con una baza de más (parcial)', '2 × 20 + 20 + 50 = 110'],
        ['4♠ con 2 bazas de menos, no vulnerable', '100 para el rival'],
      ],
    },
  },
  whist: {
    baza: {
      descripcion:
        'Con triunfo de diamantes salen la Q y el As de tréboles; tu compañero, sin tréboles, echa el 2 de diamantes, y el último el 5 de tréboles: gana tu compañero.',
      porque:
        'Quien no tiene el palo de salida puede echar triunfo, y el más bajo gana al As de otro palo.',
    },
  },
  boston: {
    baza: {
      descripcion:
        'El ejemplo del libro, con triunfo de picas: salen el 5 y el 7 de picas, el tercero echa la Reina de triunfo y el cuarto la Jota de diamantes.',
      porque:
        'La Jota de diamantes es el boston: un triunfo más, por encima incluso del As de triunfo.',
    },
    fichas: {
      descripcion:
        'Lo que gana o pierde quien pidió solo (5 bazas), con 20 fichas en el plato: con 7 se lleva el plato y cobra 2 de cada uno; con 3 dobla el plato (pone 20) y paga 2 a cada uno.',
      titulo: 'Bazas hechas → fichas',
      filas: [
        ['Hace 5', '+20'],
        ['Hace 7', '+26'],
        ['Hace 3', '−26'],
      ],
    },
  },
  picas: {
    baza: {
      descripcion:
        'Salen el As y el K de corazones; tu compañero, sin corazones, echa el 2 de picas, y el último el 10 de corazones: gana el 2 de picas.',
      porque: 'Las picas son siempre triunfo: la más baja gana a cualquier carta de otro palo.',
    },
    puntos: {
      descripcion: 'Lo que suma una pareja con un contrato de 5 bazas, según las que hace.',
      titulo: 'Contrato 5 → bazas hechas → puntos',
      filas: [
        ['Hace 5', '+50'],
        ['Hace 7 (2 sacos)', '+52'],
        ['Hace 4', '−50'],
      ],
    },
  },
  ohHell: {
    baza: {
      descripcion:
        'Con triunfo de tréboles sale el 10 de corazones, siguen la J de corazones y el 3 de tréboles: gana el 3.',
      porque:
        'Quien no tiene el palo de salida puede echar un triunfo, y cualquier triunfo gana a las cartas de otro palo.',
    },
  },
  pocha: {
    baza: {
      descripcion:
        'Con triunfo de copas sale el 3 de oros, el siguiente echa el As de oros, el tercero falla con el 2 de copas y el último echa el Rey de oros: gana el 2 de copas.',
      porque: 'Sin oros hay que echar triunfo: el 2 de copas gana al As de oros.',
    },
    puntosPocha: {
      descripcion: 'Ejemplos de puntuación: aciertos y fallos según la apuesta y las bazas hechas.',
      filas: [['2 / 2'], ['0 / 0'], ['1 / 3']],
    },
  },
  fiveHundred: {
    triunfos: {
      descripcion:
        'Con triunfo de corazones, los triunfos más altos: el comodín, la J de corazones, la J de diamantes (del mismo color) y después el As, el K y la Q de corazones.',
      cartas: [
        {
          etiqueta: '1.º',
        },
        {
          etiqueta: '2.º',
        },
        {
          etiqueta: '3.º',
        },
        {
          etiqueta: '4.º',
        },
        {
          etiqueta: '5.º',
        },
        {
          etiqueta: '6.º',
        },
      ],
      nota: 'La J de diamantes cuenta como un corazón, no como un diamante.',
    },
    pujas: {
      descripcion: 'Lo que valen algunas pujas.',
      titulo: 'Puja → valor',
      filas: [
        ['6 picas', '40'],
        ['7 corazones', '200'],
        ['8 sin triunfo', '320'],
        ['Misère', '250'],
        ['10 sin triunfo', '520'],
      ],
    },
  },
  tresillo: {
    matadores: {
      descripcion:
        'Con triunfo de oros, los tres matadores y el punto: la espadilla, la malilla (el 7 de oros), el basto y el As de oros.',
      nota: 'Con triunfo de oros. Con espadas o bastos, la malilla es el 2.',
    },
    baza: {
      descripcion:
        'Con triunfo de copas sale el Rey de oros, sigue el Caballo de oros y el último echa el basto: gana el basto.',
      porque:
        'El basto (el As de bastos) es siempre triunfo, sea cual sea el palo: gana al Rey de oros.',
    },
  },
  twentyNine: {
    orden: {
      descripcion: 'El orden de cada palo y lo que vale cada carta: J, 9, As, 10, K, Q, 8 y 7.',
    },
    baza: {
      descripcion:
        'Con el triunfo de picas ya descubierto salen el As y la J de diamantes, tu compañero echa el 9 de diamantes y el último el 7 de picas: gana el 7.',
      porque:
        'Con el triunfo descubierto, el 7 de picas gana a la J de diamantes. Mientras el triunfo estaba oculto no habría ganado.',
    },
  },
  briscolaChiamata: {
    valores: {
      descripcion: 'Las cinco cartas que dan puntos, de la más fuerte a la más débil.',
    },
    baza: {
      descripcion:
        'Con triunfo de oros salen el 3 y el As de copas, el tercero echa el 2 de oros, el cuarto el Rey de copas y el quinto el 7 de oros: gana el 7 de oros.',
      porque: 'No hay que seguir el palo. Los dos oros son triunfo, y el 7 es más fuerte que el 2.',
    },
  },
  preference: {
    baza: {
      descripcion:
        'Con triunfo de picas, sales con el As de corazones, sigue el 7 de corazones y el último, sin corazones, echa el 7 de picas: gana el 7 de picas.',
      porque: 'Sin el palo de salida hay que echar triunfo, y el triunfo más bajo gana al As.',
    },
    contratos: {
      descripcion: 'Lo que vale cada contrato.',
      titulo: 'Contrato → valor',
      filas: [
        ['6 bazas', '2'],
        ['7 bazas', '4'],
        ['8 bazas', '6'],
        ['9 bazas', '8'],
        ['10 bazas', '10'],
        ['Miseria', '10'],
      ],
    },
  },
  tuteSubastado: {
    valores: {
      descripcion:
        'Las cinco cartas que dan puntos, de la más fuerte a la más débil, como en el Tute.',
    },
    cante: {
      descripcion:
        'El Rey y el Caballo de copas: un cante de 20, o de 40 si las copas son el triunfo.',
      resultado: '= 20 / 40',
    },
    baza: {
      descripcion:
        'Con triunfo de oros sale el Rey de copas, siguen el As, el 3 y el Caballo de copas: gana el As.',
      porque:
        'Hay que superar la carta que va ganando si se puede, aunque sea de un compañero; el As es la más fuerte.',
    },
  },
  cuatrola: {
    matadores: {
      descripcion:
        'Con triunfo de oros, los cuatro matadores de mayor a menor: la espadilla, la malilla (el 7 de oros), el basto y el punto (el As de oros).',
      nota: 'Con triunfo de oros. Son triunfo aunque sean de otro palo.',
    },
    baza: {
      descripcion:
        'Con triunfo de oros salen el Rey y el 2 de copas, el tercero echa el basto y el último el As de copas: gana el basto.',
      porque: 'El basto es un matador: es triunfo, sea del palo que sea, y gana a todas las copas.',
    },
  },
  tomate: {
    baza: {
      descripcion:
        'Con triunfo de bastos sale el Rey de copas, la Derecha no tiene copas y echa el 4 de bastos, y la Izquierda el As de copas: gana el 4 de bastos.',
      porque: 'Sin copas hay que fallar con triunfo, y el triunfo más bajo gana a todas las copas.',
    },
    cobro: {
      descripcion:
        'Con un plato de 9 juegan tres: cada baza vale 3. Quien no hace ninguna se lleva tomate y paga 9 al plato de la mano siguiente.',
      titulo: 'Bazas y fichas',
      filas: [
        ['Tú: 2 bazas', 'cobras 6'],
        ['Derecha: 1 baza', 'cobra 3'],
        ['Izquierda: ninguna', 'tomate: paga 9'],
      ],
    },
  },
  julepe: {
    baza: {
      descripcion:
        'Con triunfo de espadas salen el Rey y el As de oros, el tercero falla con el 2 de espadas y el último echa el 3 de oros: gana el 2 de espadas.',
      porque:
        'Sin oros hay que echar triunfo: el 2 de espadas, aunque es la carta más baja, gana a los oros.',
    },
  },
  euchre: {
    jotas: {
      descripcion:
        'Con triunfo de corazones, los triunfos de mayor a menor: la J de corazones, la J de diamantes, el As, el K, la Q, el 10 y el 9 de corazones.',
      cartas: [
        {
          etiqueta: '1.º',
        },
        {
          etiqueta: '2.º',
        },
        {
          etiqueta: '3.º',
        },
        {
          etiqueta: '4.º',
        },
        {
          etiqueta: '5.º',
        },
        {
          etiqueta: '6.º',
        },
        {
          etiqueta: '7.º',
        },
      ],
    },
    baza: {
      descripcion:
        'Con triunfo de corazones salen el As y el K de diamantes, tu compañero echa la J de diamantes y el último el 9 de diamantes: gana la J.',
      porque:
        'Con corazones de triunfo, la J de diamantes es un corazón: gana como triunfo, por encima del As de diamantes.',
    },
  },
  bourre: {
    baza: {
      descripcion:
        'Con triunfo de picas salen el K y el As de tréboles, el tercero echa el 2 de picas, el cuarto el 5 de tréboles y el quinto el 10 de picas: gana el 10 de picas.',
      porque:
        'Sin el palo hay que echar triunfo y superar el triunfo más alto si se puede: el 10 de picas gana al 2.',
    },
  },
  tarot: {
    puntos: {
      descripcion:
        'Lo que vale cada carta: los oudlers y los Reyes 4,5; las Damas 3,5; los Caballos 2,5…',
      cartas: [
        {
          etiqueta: '4,5',
        },
        {
          etiqueta: '4,5',
        },
        {
          etiqueta: '4,5',
        },
        {
          etiqueta: '4,5',
        },
        {
          etiqueta: '3,5',
        },
        {
          etiqueta: '2,5',
        },
        {
          etiqueta: '1,5',
        },
        {
          etiqueta: '0,5',
        },
      ],
    },
    baza: {
      descripcion:
        'Sale el 5 de corazones, sigue el Rey de corazones, el tercero echa el triunfo 2 y el último el triunfo 15: gana el 15.',
      porque:
        'Sin corazones hay que jugar triunfo, y más alto que los que haya si se puede. El triunfo más alto gana la baza.',
      textoTriunfo: 'Triunfos: los 21 triunfos, del 1 al 21',
    },
  },
} as const;
