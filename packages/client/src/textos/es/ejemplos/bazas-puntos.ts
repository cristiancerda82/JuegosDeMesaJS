/** Textos de los ejemplos de las guías (`ayuda/ejemplos/bazas-puntos.ts`), por juego y ejemplo. */
export const BAZAS_PUNTOS = {
  brisca: {
    valores: {
      descripcion: 'Las cinco cartas que dan puntos, de la más fuerte a la más débil.',
    },
    baza: {
      descripcion:
        'Con triunfo de copas, juegas el As de oros y el rival echa el 2 de copas: gana el rival.',
      porque:
        'El 2 de copas es triunfo: gana aunque sea la carta más baja, y se lleva los 11 puntos del As.',
    },
    alReves: {
      descripcion:
        'Brisca al revés con triunfo de copas: el rival sale con el 3 de oros y tú tienes el As de oros, la Sota de copas y el 4 de espadas. Echas el 4.',
      porque:
        'El As de oros ganaría al 3 y la Sota de copas es triunfo: el 4 de espadas es la única que pierde, y los 10 tantos del 3 se los lleva el rival.',
    },
  },
  tute: {
    valores: {
      descripcion:
        'Las cinco cartas que dan puntos, de la más fuerte a la más débil, como en la Brisca.',
    },
    baza: {
      descripcion:
        'Con triunfo de bastos sale el 3 de espadas, siguen el Rey y el As de espadas, y el último echa el 7 de oros: gana el As de tu compañero.',
      porque:
        'Nadie ha echado triunfo: gana la carta más fuerte del palo que salió, el As de espadas. El 7 de oros no es de ese palo y no cuenta.',
    },
    cante: {
      descripcion:
        'El Rey y el Caballo de copas: un cante de 20, o de 40 si las copas son el triunfo.',
      resultado: '= 20 / 40',
    },
    capote: {
      descripcion:
        'Habanero con triunfo de oros. Al acabarse el mazo tienes estas 8 cartas, y por las que han salido sabes que tu rival no tiene ni oros ni copas: Ases, Treses, Reyes y Caballos de espadas y bastos.',
      resultado:
        'Capote seguro: sales con tus oros y tus copas, y el rival no puede ganar ninguna baza.',
    },
  },
  guinote: {
    valoresGuinote: {
      descripcion: 'Las cinco cartas que dan puntos en el Guiñote: As, Tres, Rey, Sota y Caballo.',
    },
    baza: {
      descripcion: 'Juegas la Sota de oros y el rival el Caballo de oros: gana tu Sota.',
      porque: 'En el Guiñote la Sota es más fuerte que el Caballo, al revés que en el Tute.',
    },
    arrastrado: {
      descripcion:
        'Arrastrado de 3 con pinte de oros. Sales con el As de espadas; Derecha no tiene espadas y falla con el 2 de oros; Izquierda tampoco tiene espadas y tiene el 4 de oros.',
      porque:
        'Sin el palo de salida hay que fallar y pisar el fallo de otro si se puede: Izquierda tiene que echar el 4 de oros, y gana la baza.',
    },
    canteGuinote: {
      descripcion:
        'El Rey y la Sota de copas: un cante de 20, o de 40 si las copas son el triunfo.',
      resultado: '= 20 / 40',
    },
  },
  tressette: {
    orden: {
      descripcion:
        'El orden de las cartas, de mayor a menor: 3, 2, As, Rey, Caballo, Sota, 7… El As vale 1 punto, y el 3, el 2 y las figuras un tercio.',
      cartas: [
        {
          etiqueta: '⅓',
        },
        {
          etiqueta: '⅓',
        },
        {
          etiqueta: '1',
        },
        {
          etiqueta: '⅓',
        },
        {
          etiqueta: '⅓',
        },
        {
          etiqueta: '⅓',
        },
        {
          etiqueta: '0',
        },
      ],
      nota: 'Debajo de cada carta, lo que vale: los tercios se juntan de tres en tres para hacer un punto.',
    },
    baza: {
      descripcion:
        'Sale el As de copas, siguen el 3 y el Rey de copas, y el último echa el 3 de oros: gana el 3 de copas.',
      porque:
        'No hay triunfo: gana la más alta del palo de salida, y el 3 está por encima del As. El 3 de oros no es de copas y no gana.',
    },
  },
  schnapsen: {
    valores: {
      descripcion: 'Las cartas del Schnapsen, de mayor a menor, con sus puntos.',
    },
    baza: {
      descripcion:
        'Con triunfo de picas, juegas el 10 de corazones y el rival el As de corazones: gana el rival.',
      porque:
        'Los dos son del palo de salida y el As es más alto que el 10. El rival se lleva 21 puntos.',
    },
    cante: {
      descripcion:
        'El K y la Q de diamantes: un cante de 20, o de 40 si los diamantes son el triunfo.',
      resultado: '= 20 / 40',
    },
  },
  sixtySix: {
    valores: {
      descripcion: 'Las cartas del Sixty-six, de mayor a menor, con sus puntos.',
    },
    baza: {
      descripcion:
        'Con triunfo de tréboles, el rival sale con el K de diamantes y tú echas el 9 de tréboles: ganas tú.',
      porque:
        'Mientras queda mazo puedes jugar cualquier carta, y un triunfo, aunque sea el 9, gana a cualquier carta de otro palo.',
    },
  },
  belote: {
    triunfo: {
      descripcion:
        'En el palo de triunfo mandan la J y el 9; después, el As, el 10, el K, la Q, el 8 y el 7.',
      nota: 'Con triunfo de corazones. En los otros palos la J vale 2 y el 9 nada.',
    },
    baza: {
      descripcion:
        'Con triunfo de corazones salen el As, el 10 y el K de picas, y el último falla con el 7 de corazones: gana él.',
      porque:
        'Quien no tiene el palo de salida tiene que fallar con triunfo, y el triunfo más bajo gana a cualquier carta de otro palo.',
    },
    belote: {
      descripcion:
        'El K y la Q del triunfo en la misma mano: «Belote» y «Rebelote», 20 puntos para tu pareja.',
      resultado: '= 20',
    },
  },
  klaverjas: {
    baza: {
      descripcion:
        'Con triunfo de picas salen el As y el 10 de tréboles; tu compañero falla con el 9 de picas y el último sube con la Jota de picas: gana él.',
      porque:
        'En el triunfo la Jota es la más alta y el 9 la segunda. Si ya hay un triunfo en la baza, hay que echar uno más alto si se puede.',
    },
    roem: {
      descripcion:
        'El roem que se anota al ganar una baza con estas cartas, con triunfo de corazones.',
      filas: [
        {
          nombre: 'Escalera de 3: 20',
        },
        {
          nombre: 'Escalera de 4: 50',
        },
        {
          nombre: 'Stuk (K y Q de triunfo): 20',
        },
        {
          nombre: 'Cuatro Reyes: 100',
        },
      ],
      nota: 'Con triunfo de corazones.',
    },
  },
  jass: {
    triunfo: {
      descripcion: 'En el palo de triunfo, la Jota (Buur) y el 9 (Nell) son las más altas.',
      nota: 'Con triunfo de corazones, de mayor a menor. En los otros palos la Jota vale 2 y el 9 nada.',
    },
    baza: {
      descripcion:
        'En Obenabe sale el K de diamantes, siguen el As y el 6 de diamantes y el último echa el As de picas: gana el As de diamantes.',
      porque:
        'En Obenabe no hay triunfo y el As es la más alta. El As de picas no es del palo de salida y no gana.',
    },
    weis: {
      descripcion: 'Declaraciones (Weis) que se anotan al acabar la primera baza.',
      filas: [
        {
          nombre: 'Tres seguidas: 20',
        },
        {
          nombre: 'Cuatro seguidas: 50',
        },
        {
          nombre: 'Cuatro nueves: 150',
        },
        {
          nombre: 'Cuatro Jotas: 200',
        },
      ],
    },
  },
  sueca: {
    valores: {
      descripcion: 'Las cartas que dan puntos, de mayor a menor: el 7 gana al Rey.',
    },
    baza: {
      descripcion:
        'Con triunfo de diamantes salen el K y el 7 de picas, y siguen la Q y el 2 de picas: gana el 7.',
      porque: 'En la Sueca el 7 es la segunda carta más alta, solo por debajo del As: gana al Rey.',
    },
  },
  bezique: {
    cantes: {
      descripcion: 'Algunos cantes del Bezique, con triunfo de picas.',
      filas: [
        {
          nombre: 'Matrimonio: 20',
        },
        {
          nombre: 'Bézique: 40',
        },
        {
          nombre: 'Cuatro Ases: 100',
        },
        {
          nombre: 'Escalera de triunfo: 250',
        },
      ],
      nota: 'Con triunfo de picas. El matrimonio de triunfo vale 40.',
    },
    baza: {
      descripcion:
        'El rival sale con el 10 de tréboles y tú echas el otro 10 de tréboles: gana el rival.',
      porque: 'Hay dos barajas: si las dos cartas son iguales, gana la primera que se jugó.',
    },
  },
  skat: {
    jotas: {
      descripcion:
        'Con triunfo de corazones, los triunfos de mayor a menor: las cuatro J (tréboles, picas, corazones, diamantes) y después el As y el 10 de corazones.',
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
    },
    baza: {
      descripcion:
        'Con triunfo de tréboles juegas el As de corazones, sigue el 10 de corazones y el último echa la J de diamantes: gana la J.',
      porque:
        'Las J son siempre triunfo: la de diamantes, la más baja de las cuatro, gana al As de corazones.',
      textoTriunfo: 'Triunfos: las cuatro J y los tréboles',
    },
  },
  doppelkopf: {
    triunfos: {
      descripcion: 'Los triunfos del juego normal, de mayor a menor.',
      filas: [
        {
          nombre: 'El 10 de corazones',
        },
        {
          nombre: 'Las Damas',
        },
        {
          nombre: 'Las Jotas',
        },
        {
          nombre: 'Los diamantes',
        },
      ],
    },
    baza: {
      descripcion:
        'Sale la J de diamantes, sigue la Q de tréboles, después el 9 de diamantes y la otra Q de tréboles: gana la primera Q.',
      porque:
        'Las dos Damas de tréboles son iguales: gana la primera que se jugó. Quien la echó es del bando Re.',
      textoTriunfo: 'Triunfos: el 10 de corazones, las Damas, las Jotas y los diamantes',
    },
  },
  schafkopf: {
    triunfos: {
      descripcion:
        'Los triunfos del Rufspiel, de mayor a menor: las damas, las jotas y los corazones.',
      filas: [
        {
          nombre: 'Las damas (Ober)',
        },
        {
          nombre: 'Las jotas (Unter)',
        },
        {
          nombre: 'Los corazones',
        },
      ],
    },
    baza: {
      descripcion:
        'En un Rufspiel salen el As y el rey de picas, el tercero echa el 7 de corazones y el último el 10 de picas: gana el 7.',
      porque: 'En el Rufspiel los corazones son triunfo: hasta el 7 gana al As de picas.',
      textoTriunfo: 'Triunfos: las damas, las jotas y los corazones',
    },
  },
  sheepshead: {
    triunfos: {
      descripcion: 'Los 14 triunfos, de mayor a menor: las Q, las J y los diamantes.',
      filas: [
        {
          nombre: 'Las Q',
        },
        {
          nombre: 'Las J',
        },
        {
          nombre: 'Los diamantes',
        },
      ],
    },
    baza: {
      descripcion:
        'Salen el As y el 10 de tréboles, el tercero echa el 7 de diamantes, el cuarto el K de tréboles y el quinto la J de picas: gana la J.',
      porque:
        'El 7 de diamantes y la J de picas son triunfos, y la J es más alta. Los tréboles no ganan a un triunfo.',
      textoTriunfo: 'Triunfos: las Q, las J y los diamantes',
    },
  },
  tysiacha: {
    valores: {
      descripcion: 'Las cartas, de mayor a menor, con sus puntos.',
    },
    matrimonios: {
      descripcion: 'Lo que vale cantar cada matrimonio (el K y la Q de un palo).',
      filas: [
        {
          nombre: 'Corazones: 100',
        },
        {
          nombre: 'Diamantes: 80',
        },
        {
          nombre: 'Tréboles: 60',
        },
        {
          nombre: 'Picas: 40',
        },
      ],
      nota: 'Al cantarlo, su palo pasa a ser el triunfo.',
    },
    baza: {
      descripcion:
        'Todavía sin triunfo, sales con el 10 de picas, sigue el As de picas y el último echa el As de corazones: gana el As de picas.',
      porque:
        'Sin triunfo gana la más alta del palo de salida. El As de corazones no es de picas y no gana.',
    },
  },
  piquet: {
    declaraciones: {
      descripcion: 'Las tres declaraciones del Piquet, con lo que valen.',
      filas: [
        {
          nombre: 'Punto de 5: 5',
        },
        {
          nombre: 'Secuencia de 5: 15',
        },
        {
          nombre: 'Conjunto de 4: 14',
        },
        {
          nombre: 'Conjunto de 3: 3',
        },
      ],
    },
    baza: {
      descripcion: 'Sales con el K de diamantes y el rival echa el As de diamantes: gana el rival.',
      porque: 'No hay triunfo, y el As es la carta más alta de cada palo.',
    },
  },
  ecarte: {
    orden: {
      descripcion: 'El orden de cada palo, de mayor a menor: K, Q, J, As, 10, 9, 8 y 7.',
      cartas: [
        {
          etiqueta: '1.ª',
        },
        {
          etiqueta: '2.ª',
        },
        {
          etiqueta: '3.ª',
        },
        {
          etiqueta: '4.ª',
        },
        {
          etiqueta: '5.ª',
        },
        {
          etiqueta: '6.ª',
        },
      ],
    },
    baza: {
      descripcion:
        'Con triunfo de tréboles, sales con el As de corazones y el rival echa la J de corazones: gana el rival.',
      porque: 'En el Écarté el As va entre la J y el 10: la J le gana.',
    },
  },
  butifarra: {
    valoresButifarra: {
      descripcion:
        'Las cartas que dan puntos, de la más fuerte a la más débil: la manilla (el 9), el As, el Rey, el Caballo y la Sota.',
    },
    baza: {
      descripcion:
        'Con triunfo de espadas, sales con el As de bastos y el siguiente echa el 9 de bastos: gana el 9.',
      porque: 'La manilla, el 9, es la carta más fuerte de cada palo: gana al As.',
    },
  },
  manilla: {
    valoresManilla: {
      descripcion:
        'Las cartas que dan puntos, de la más fuerte a la más débil: la manilla (el 9), el As, el Rey, el Caballo y la Sota.',
    },
    baza: {
      descripcion:
        'El pinte es el 4 de copas. Sales con el As de oros, la Derecha echa el 9 de oros, tu compañero no tiene oros y falla con el 2 de copas, y la Izquierda echa el 3 de oros: gana el 2 de copas.',
      porque:
        'El 2 de copas es triunfo y gana al 9 de oros: tu pareja se lleva la manilla y el As, 10 puntos con la baza.',
    },
    puntuacion: {
      descripcion:
        'Tu pareja reparte, vuelve el 9 de oros y hace 40 puntos entre cartas y bazas: se anota 4 por pasar de 36 y 5 por el pinte, 9 en total.',
      titulo: 'Tu pareja reparte con el 9 de oros de pinte',
      filas: [
        ['Cartas y bazas', '40'],
        ['Lo que pasa de 36', '4'],
        ['El pinte, la manilla', '5'],
        ['Se anota', '9'],
      ],
    },
  },
  cuarentaYTres: {
    baza: {
      descripcion:
        'La muestra es el 4 de espadas. Sales con el As de copas, la Derecha no tiene copas y falla con el 2 de espadas, y la Izquierda, que no puede superar el fallo, echa el Tres de copas: gana el 2 de espadas.',
      porque:
        'El 2 de espadas es triunfo y gana a las copas: la Derecha se lleva 21 tantos con la carta más baja de la baraja.',
    },
    cambio: {
      descripcion:
        'Con qué carta se cambia la muestra: si es mayor que el 7, con el 7 de su palo; si es el 7 o menor, con el 2.',
      titulo: 'La muestra y la carta con la que se cambia',
      filas: [
        ['As de oros', '7 de oros'],
        ['Sota de oros', '7 de oros'],
        ['7 de oros', '2 de oros'],
        ['5 de oros', '2 de oros'],
        ['2 de oros', 'No se puede cambiar'],
      ],
    },
    liquidacion: {
      descripcion:
        'Los dos ejemplos del libro: cada uno cobra lo que pasa de 43 tantos y paga lo que le falta.',
      titulo: 'Tantos de los tres y lo que cobra (+) o paga (−) cada uno',
      filas: [
        ['50, 55 y 24', '+7, +12 y −19'],
        ['100, 10 y 19', '+57, −33 y −24'],
      ],
    },
  },
} as const;
