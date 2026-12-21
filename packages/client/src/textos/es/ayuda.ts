import { SOLITARIOS } from './ejemplos/solitarios';
import { BAZAS_PUNTOS } from './ejemplos/bazas-puntos';
import { BAZAS_CONTRATO } from './ejemplos/bazas-contrato';
import { BAZAS_EVITAR } from './ejemplos/bazas-evitar';
import { COMBINACIONES } from './ejemplos/combinaciones';
import { CAPTURA } from './ejemplos/captura';
import { DESCARTE } from './ejemplos/descarte';
import { ENVITE } from './ejemplos/envite';
import { TABLERO } from './ejemplos/tablero';

/** Guía para quien no ha jugado nunca (`T.ayuda`). */
export const AYUDA = {
  boton: '¿Cómo se juega?',
  botonCorto: 'Cómo se juega',
  cerrar: 'Entendido',
  antes: 'Antes',
  despues: 'Después',
  triunfo: (palo: string) => `Triunfo: ${palo}`,
  sinTriunfo: 'Sin triunfo',
  gana: 'Gana',
  titulo: {
    klondike: 'Cómo se juega al Klondike',
    brisca: 'Cómo se juega a la Brisca',
    tute: 'Cómo se juega al Tute',
    escoba: 'Cómo se juega a la Escoba',
    chinchon: 'Cómo se juega al Chinchón',
    guinote: 'Cómo se juega al Guiñote',
    sieteYMedia: 'Cómo se juega a la Siete y media',
    freecell: 'Cómo se juega al FreeCell',
    cinquillo: 'Cómo se juega al Cinquillo',
    cuatroSeises: 'Cómo se juega al Cuatro seises',
    cirulla: 'Cómo se juega a la Cirulla',
    rams: 'Cómo se juega al Rams',
    escaleraCuarenta: 'Cómo se juega a la Escalera a cuarenta',
    boston: 'Cómo se juega al Boston',
    crapette: 'Cómo se juega al Crapette',
    cuatroEnRaya: 'Cómo se juega al 4 en raya',
    domino: 'Cómo se juega al Dominó',
    matador: 'Cómo se juega al Matador',
    trenMexicano: 'Cómo se juega al Tren mexicano',
    garrafina: 'Cómo se juega a la Garrafina',
    generala: 'Cómo se juega a la Generala',
    poquerDados: 'Cómo se juega al Póquer de dados',
    dudo: 'Cómo se juega al Dudo',
    farkle: 'Cómo se juega al Farkle',
    cerdo: 'Cómo se juega al Cerdo',
    reversi: 'Cómo se juega al Reversi',
    molino: 'Cómo se juega al Molino',
    damas: 'Cómo se juega a las Damas',
    backgammon: 'Cómo se juega al Backgammon',
    plakoto: 'Cómo se juega al Plakoto',
    fevga: 'Cómo se juega al Fevga',
    ajedrez: 'Cómo se juega al Ajedrez',
    continental: 'Cómo se juega al Continental',
    tamalou: 'Cómo se juega al Tamalou',
    eleusis: 'Cómo se juega al Eleusis',
    giley: 'Cómo se juega al Giley',
    pokerChino: 'Cómo se juega al Póker chino',
    omaha: 'Cómo se juega al Omaha',
    spider: 'Cómo se juega al Spider',
    piramide: 'Cómo se juega a la Pirámide',
    golf: 'Cómo se juega al Golf',
    tripeaks: 'Cómo se juega a TriPeaks',
    yukon: 'Cómo se juega al Yukon',
    canfield: 'Cómo se juega al Canfield',
    cuarentaLadrones: 'Cómo se juega a Cuarenta ladrones',
    scorpion: 'Cómo se juega al Scorpion',
    belleLucie: 'Cómo se juega a La Belle Lucie',
    corazones: 'Cómo se juega a los Corazones',
    pocha: 'Cómo se juega a la Pocha',
    mus: 'Cómo se juega al Mus',
    burro: 'Cómo se juega al Burro',
    burroBazas: 'Cómo se juega al Burro de bazas',
    manilla: 'Cómo se juega a la Manilla',
    tuteGanaPierde: 'Cómo se juega al Tute gana-pierde',
    cuarentaYTres: 'Cómo se juega al Cuarenta y tres',
    pinacle: 'Cómo se juega al Pinacle',
    butifarra: 'Cómo se juega a la Butifarra',
    truc: 'Cómo se juega al Truc',
    julepe: 'Cómo se juega al Julepe',
    tomate: 'Cómo se juega al Tomate',
    tuteSubastado: 'Cómo se juega al Tute subastado',
    cuatrola: 'Cómo se juega a la Cuatrola',
    mentiroso: 'Cómo se juega al Mentiroso',
    ochoLoco: 'Cómo se juega al Ocho loco',
    picas: 'Cómo se juega a Picas',
    blackjack: 'Cómo se juega al Blackjack',
    ginRummy: 'Cómo se juega al Gin Rummy',
    rummy500: 'Cómo se juega al Rummy 500',
    holdem: 'Cómo se juega al Texas Hold’em',
    pokerCinco: 'Cómo se juega al Póker de cinco cartas',
    culo: 'Cómo se juega al Culo',
    canasta: 'Cómo se juega a la Canasta',
    whist: 'Cómo se juega al Whist',
    sevens: 'Cómo se juega al Sevens',
    casino: 'Cómo se juega al Casino',
    durak: 'Cómo se juega al Durak',
    euchre: 'Cómo se juega al Euchre',
    bigTwo: 'Cómo se juega al Big Two',
    cribbage: 'Cómo se juega al Cribbage',
    belote: 'Cómo se juega al Belote',
    schnapsen: 'Cómo se juega al Schnapsen',
    sixtySix: 'Cómo se juega al Sixty-six',
    skat: 'Cómo se juega al Skat',
    ohHell: 'Cómo se juega al Oh Hell',
    spiteMalice: 'Cómo se juega al Spite and Malice',
    bridge: 'Cómo se juega al Bridge',
    pesca: 'Cómo se juega a la Pesca',
    kingsCorner: 'Cómo se juega a Kings in the Corner',
    bezique: 'Cómo se juega al Bezique',
    doppelkopf: 'Cómo se juega al Doppelkopf',
    tarot: 'Cómo se juega al Tarot',
    sueca: 'Cómo se juega a la Sueca',
    piquet: 'Cómo se juega al Piquet',
    jass: 'Cómo se juega al Jass',
    klaverjas: 'Cómo se juega al Klaverjas',
    barbu: 'Cómo se juega al Barbu',
    fiveHundred: 'Cómo se juega al Five Hundred',
    scopa: 'Cómo se juega a la Scopa',
    tressette: 'Cómo se juega al Tressette',
    schafkopf: 'Cómo se juega al Schafkopf',
    truco: 'Cómo se juega al Truco',
    preference: 'Cómo se juega al Préférence',
    cuarenta: 'Cómo se juega al Cuarenta',
    pishti: 'Cómo se juega al Pishti',
    casitaRobada: 'Cómo se juega a la Casita robada',
    ecarte: 'Cómo se juega al Écarté',
    tysiacha: 'Cómo se juega al Tysiącha',
    sheepshead: 'Cómo se juega al Sheepshead',
    rentz: 'Cómo se juega al Rentz',
    polignac: 'Cómo se juega al Polignac',
    bourre: 'Cómo se juega al Bourré',
    tresillo: 'Cómo se juega al Tresillo',
    conquian: 'Cómo se juega al Conquián',
    treintaYUno: 'Cómo se juega al Treinta y uno',
    twentyNine: 'Cómo se juega al Twenty-Nine',
    briscolaChiamata: 'Cómo se juega a la Briscola Chiamata',
    handAndFoot: 'Cómo se juega al Hand and Foot',
    remigio: 'Cómo se juega al Remigio',
    red: 'Cómo se juega en red',
  },
  puntos: (n: number) => (n === 1 ? '1 punto' : `${n} puntos`),
  matadores: ['Espadilla', 'Malilla', 'Basto', 'Punto'],
  /** Los asientos de los ejemplos de bazas, por orden de juego desde el tuyo. */
  asientos: {
    dos: ['Tú', 'Rival'],
    tres: ['Tú', 'Derecha', 'Izquierda'],
    parejas: ['Tú', 'Derecha', 'Compañero', 'Izquierda'],
    cuatro: ['Tú', 'Derecha', 'Enfrente', 'Izquierda'],
    cinco: ['Tú', 'Jugador 2', 'Jugador 3', 'Jugador 4', 'Jugador 5'],
  },
  /** El puesto de una carta en la jerarquía: 1.ª, 2.ª… */
  puesto: (n: number) => `${n}.ª`,
  /** Los textos de los ejemplos (`ayuda/ejemplos/`), por juego y ejemplo. */
  ejemplos: {
    ...SOLITARIOS,
    ...BAZAS_PUNTOS,
    ...BAZAS_CONTRATO,
    ...BAZAS_EVITAR,
    ...COMBINACIONES,
    ...CAPTURA,
    ...DESCARTE,
    ...ENVITE,
    ...TABLERO,
  },

  klondike: [
    {
      titulo: 'El objetivo',
      texto: [
        'Es un solitario: juegas tú solo. Ganas cuando consigues llevar las 52 cartas a las 4 pilas de arriba a la derecha, llamadas fundaciones.',
        'Cada fundación es de un solo palo (♠ ♥ ♦ ♣) y se llena en orden, empezando por el As: As, 2, 3… hasta la J, la Q y el K (Rey).',
      ],
    },
    {
      titulo: 'Las columnas',
      texto: [
        'Abajo hay 7 columnas. Puedes poner una carta sobre otra que valga uno más y sea del color contrario: un 6 rojo sobre un 7 negro, una Q negra sobre un K rojo…',
      ],
      ejemplo: 'escalera',
    },
    {
      titulo: '',
      texto: [
        'También puedes mover un grupo de cartas boca arriba si ya está bien ordenado.',
        'Cuando quitas la última carta descubierta de una columna, la de debajo se da la vuelta sola.',
        'En una columna vacía solo se puede poner un Rey (K), o un grupo que empiece por Rey.',
      ],
    },
    {
      titulo: 'El mazo',
      texto: [
        'Arriba a la izquierda está el mazo. Tócalo para sacar cartas: la de encima del descarte se puede jugar como cualquier otra.',
        'Cuando el mazo se acaba, tócalo otra vez para volver a usar las cartas del descarte.',
      ],
    },
    {
      titulo: 'Cómo mover las cartas',
      texto: [
        'Arrastra la carta hasta donde quieras ponerla, o tócala y luego toca el destino. Los sitios válidos se iluminan en amarillo.',
        'Con un doble toque, la carta va sola a su sitio (normalmente, a una fundación).',
        'Si te equivocas, usa Deshacer. Cuando todas las cartas están boca arriba aparece Autocompletar, que termina la partida por ti.',
      ],
    },
    {
      titulo: 'Consejo',
      texto: [
        'Intenta primero descubrir las cartas boca abajo de las columnas más largas: ahí suelen estar las que necesitas.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Debe su nombre a la fiebre del oro del Klondike, en el Yukón canadiense, a finales del siglo XIX: se cuenta que los buscadores de oro lo jugaban para pasar las noches. Se hizo famoso en todo el mundo cuando Windows lo incluyó, con el nombre de «Solitario», en 1990.',
      ],
    },
  ],

  brisca: [
    {
      titulo: 'El objetivo',
      texto: [
        'Juegas contra la máquina con la baraja española de 40 cartas, que tiene 4 palos: oros, copas, espadas y bastos.',
        'En total hay 120 puntos en la baraja. Ganas si al final has conseguido más de 60.',
      ],
    },
    {
      titulo: 'Lo que vale cada carta',
      texto: [
        'Solo cinco cartas dan puntos. Están ordenadas de la más fuerte a la más débil: el As, el Tres, el Rey (12), el Caballo (11) y la Sota (10). Las demás (7, 6, 5, 4 y 2) no valen puntos, y el 2 es la más débil.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'El triunfo',
      texto: [
        'Al empezar se pone una carta boca arriba debajo del mazo: es la muestra, y su palo es el triunfo. Una carta de triunfo, aunque sea un 2, gana a cualquier carta de otro palo.',
      ],
    },
    {
      titulo: 'Cómo se juega una baza',
      texto: [
        'Cada jugador tiene 3 cartas. Por turnos, cada uno pone una carta en la mesa: eso es una baza. Puedes jugar la carta que quieras, no hace falta seguir el palo.',
        'Gana la baza el triunfo más alto. Si nadie ha echado triunfo, gana la carta más fuerte del palo que salió primero; las cartas de otros palos no ganan.',
        'Quien gana se lleva las cartas de la baza con sus puntos, roba primero del mazo y sale en la siguiente baza. Cuando el mazo se acaba, se juegan las cartas que quedan en la mano.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Cambiar la muestra',
      texto: [
        'Si tienes el 7 del palo de triunfo, en tu turno puedes cambiarlo por la muestra (si la muestra es baja, se cambia con el 2). Cuando puedas, aparecerá un botón.',
      ],
    },
    {
      titulo: 'Cómo jugar una carta',
      texto: [
        'Arrastra la carta a la mesa, o tócala y toca la mesa. Con un doble toque también se juega.',
      ],
    },
    {
      titulo: 'Con 4 jugadores',
      texto: [
        'Se juega en parejas: tu compañero es el que está sentado enfrente, y los puntos de los dos se suman.',
      ],
    },
    {
      titulo: 'Variante: con señas',
      texto: [
        'Con la opción «Con señas», que solo cuenta con 4 jugadores, los compañeros se avisan de sus cartas buenas de triunfo sin que lo vean los rivales.',
        'En la mesa real se hace con gestos acordados: torcer la boca, guiñar un ojo, encoger los hombros… Aquí verás las señas de tu compañero junto al triunfo: sus triunfos con puntos (As, Tres, Rey, Caballo y Sota), «ninguna» si sus triunfos no tienen puntos, o «sin triunfo» si no tiene ninguno.',
        'Las señas siempre dicen la verdad y se ponen al día cada vez que tu compañero roba. Sirven para saber si puedes cargarle puntos en una baza que él va a ganar.',
      ],
    },
    {
      titulo: 'Con 3 jugadores',
      texto: [
        'Cada uno juega por su cuenta. Antes de repartir se quita el 2 de oros: quedan 39 cartas y todos juegan las mismas, 13 bazas.',
        'Gana la mano quien sume más puntos; si dos empatan arriba, es empate. Con 3 no hay señas.',
      ],
    },
    {
      titulo: 'Variantes: al revés y a ciegas',
      texto: [
        'Fournier las cuenta como caprichos que dan lances divertidísimos, y se pueden combinar. Al revés, la mano la gana quien menos tantos se lleva: hay que regalar las briscas al rival y evitar las bazas. Con dos, gana quien hace menos de 60.',
        'A ciegas, nadie ve sus cartas: tu mano está boca abajo y tocas una sin saber cuál es; se descubre al echarla. Se ven la muestra, la mesa y las bazas. Como no se puede elegir, no hay cambio de la muestra, ni arrastre, ni señas.',
      ],
      ejemplo: 'alReves',
    },
    {
      titulo: 'Consejos',
      texto: [
        'No gastes un triunfo en una baza que no tiene puntos.',
        'Si no puedes ganar una baza, echa una carta que no valga nada.',
        'Guarda los Ases y los Treses: son los que dan casi todos los puntos.',
        'Lleva la cuenta de los puntos que han salido más que de las cartas: hay 120 en juego, y saber cuántos te faltan te dice cuándo merece la pena gastar un triunfo.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es uno de los juegos de naipes más antiguos que se siguen jugando en España y en Italia, donde se llama «briscola». Se cree que viene de un juego francés, la «brusquembille», y que llegó hacia el siglo XVII. Su sencillez la hizo popular en casas, tabernas y cuarteles.',
      ],
    },
  ],

  tute: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja española de 40 cartas (oros, copas, espadas y bastos), contra la máquina: con 2 jugadores, con 3 cada uno por su cuenta o con 4 en parejas.',
        'Gana la mano quien suma más puntos al final, contando las bazas que gana, los cantes y los 10 de últimas.',
      ],
    },
    {
      titulo: 'Lo que vale cada carta',
      texto: [
        'Igual que en la Brisca: de la más fuerte a la más débil, el As, el Tres, el Rey (12), el Caballo (11) y la Sota (10) dan puntos; el 7, 6, 5, 4 y 2 no valen nada. Quien gana la última baza suma 10 puntos más (los «10 de últimas»).',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'El triunfo',
      texto: [
        'Con 2 jugadores, cada uno recibe 8 cartas y la siguiente se pone boca arriba debajo del mazo: es la muestra, y su palo es el triunfo.',
        'Con 4 jugadores se reparten todas las cartas (10 a cada uno); la última, que le toca al que reparte, marca el triunfo y todos la ven hasta que la juega.',
        'Una carta de triunfo, aunque sea un 2, gana a cualquier carta de otro palo.',
      ],
    },
    {
      titulo: 'Cómo se juega una baza',
      texto: [
        'Por turnos, cada jugador pone una carta en la mesa. Gana el triunfo más alto o, si nadie echó triunfo, la carta más fuerte del palo que salió primero. Quien gana se lleva la baza y sale en la siguiente.',
        'Con 2 jugadores, después de cada baza se roba del mazo (primero el que ganó) hasta que se acaba.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Las obligaciones',
      texto: [
        'Con 4 jugadores desde el principio, y con 2 en cuanto se acaba el mazo, hay que seguir el palo que salió y ganar la baza si se puede. Si no tienes ese palo, tienes que echar triunfo, y superar el triunfo que haya en la mesa si puedes.',
        'Con 4 jugadores, si la baza ya es de tu compañero no hace falta superarla (salvo que actives esa opción).',
        'No te preocupes: la mesa solo te deja jugar las cartas permitidas.',
        'Variante (opción «Sobrefallo libre»): si no tienes el palo que salió y no puedes superar el triunfo que gana la baza, puedes echar cualquier carta en vez de un triunfo menor. Así lo cuentan los libros clásicos del Tute.',
      ],
    },
    {
      titulo: 'Los cantes',
      texto: [
        'Si tienes el Rey y el Caballo del mismo palo, puedes cantarlos justo después de ganar una baza, antes de salir: valen 20 puntos, o 40 si son del palo de triunfo (las «cuarenta»).',
        'Solo se canta una vez por cada baza ganada, y cada palo una vez por mano. Cuando puedas cantar, aparecerá un botón.',
      ],
      ejemplo: 'cante',
    },
    {
      titulo: 'El tute',
      texto: [
        'Si juntas los 4 Reyes o los 4 Caballos, cántalo tras ganar una baza: es el tute, y ganas la mano en el acto.',
      ],
    },
    {
      titulo: 'Cambiar la muestra',
      texto: [
        'Con 2 jugadores, si tienes el 7 de triunfo puedes cambiarlo por la muestra (por defecto, después de haber ganado alguna baza).',
      ],
    },
    {
      titulo: 'Cómo jugar una carta',
      texto: [
        'Arrastra la carta a la mesa, o tócala y toca la mesa. Con un doble toque también se juega.',
      ],
    },
    {
      titulo: 'Con 3 jugadores: el Tute arrastrado',
      texto: [
        'Cada uno juega por su cuenta. Se reparten 13 cartas a cada uno y no queda mazo. La que sobra se pone boca arriba en la mesa: es el pinte. Su palo es el triunfo y nadie la juega.',
        'Las obligaciones rigen desde la primera baza y siempre hay que montar, porque no hay compañero. Gana la mano quien sume más puntos con sus bazas, sus cantes y el 10 de últimas.',
        'Durante la primera baza, antes de echar tu carta, puedes cambiar el pinte por el 7 de triunfo (por el 2 si el pinte es un 7 o menor). El 7 queda en la mesa como pinte.',
        'Si puedes cantar las cuarenta, tienen que ir antes que cualquier veinte.',
        'En el arrastrado de los libros se juega con contrafallo: si no puedes pisar el triunfo que gana la baza, echas cualquier carta. Actívalo con la opción «Contrafallo».',
      ],
    },
    {
      titulo: 'El Tute habanero',
      texto: [
        'Es la modalidad preferida para dos jugadores (opción «Modalidad: habanero»). Se juega como el de 2, con tres diferencias.',
        'Mientras queda mazo, si sale triunfo tienes que echar triunfo si tienes, aunque no ganes la baza. Con cualquier otra salida puedes echar lo que quieras.',
        'El tute de Reyes o Caballos no vale.',
        'El capote: al acabarse el mazo, en la primera de las 8 bazas que quedan, puedes cantar capote antes de echar tu carta. Si ganas las 8 bazas, ganas la mano sean cuales sean los puntos; si tu rival gana una sola, la mano es suya. Como ya sabes qué cartas le quedan (las que no han salido), puedes saber si es seguro.',
      ],
      ejemplo: 'capote',
    },
    {
      titulo: 'Consejos',
      texto: [
        'No juegues el Rey ni el Caballo de una pareja que todavía puedes cantar.',
        'Ganar bazas no solo da puntos: también te da la oportunidad de cantar.',
        'Si no puedes ganar una baza, echa una carta que no valga nada.',
        'Contra el As de triunfo no arrastres: lo único que consigues es que el rival lo guarde y gane con él una baza buena.',
        'Si te falta una carta para cantar, busca antes ese cante con el As de su palo, y arrastra después.',
        'Si tu compañero ha enseñado el As de triunfo, arrastra en cuanto ganes una baza: le ayudas a sacar los triunfos de los rivales.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'El nombre viene del italiano «tutti», «todos», por la jugada de reunir los cuatro reyes o los cuatro caballos. Se cree que llegó desde Italia en el siglo XIX, y es pariente de la Brisca, con la que comparte el valor de las cartas. Hoy es uno de los juegos más populares de España, con muchas variantes regionales.',
      ],
    },
  ],

  escoba: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja española de 40 cartas, contra la máquina: con 2 o 3 jugadores, o con 4 en parejas o cada uno por su cuenta.',
        'Al jugar una carta, intentas recoger cartas de la mesa que, junto con la tuya, sumen exactamente 15. Al final de cada mano se reparten puntos, y gana quien llega primero a los puntos de la partida (21 por defecto).',
      ],
    },
    {
      titulo: 'Lo que vale cada carta para sumar',
      texto: [
        'El As vale 1, del 2 al 7 lo que dice su número, la Sota 8, el Caballo 9 y el Rey 10.',
      ],
      ejemplo: 'sumas',
    },
    {
      titulo: 'Cómo se juega',
      texto: [
        'Cada jugador recibe 3 cartas y se ponen 4 boca arriba en la mesa. Por turnos, cada uno juega una carta de su mano.',
        'Si tu carta suma 15 con una o varias cartas de la mesa, te las llevas junto con la tuya. Si no puedes (o no quieres) recoger, tu carta se queda en la mesa.',
        'Cuando todos se quedan sin cartas, se reparten 3 más, hasta que se acaba el mazo.',
      ],
      ejemplo: 'captura',
    },
    {
      titulo: 'La escoba',
      texto: [
        'Si al recoger dejas la mesa vacía, haces escoba: vale 1 punto.',
        'Al final de la mano, las cartas que queden en la mesa se las lleva el último que recogió (eso no es escoba).',
      ],
      ejemplo: 'escoba',
    },
    {
      titulo: 'Los puntos de cada mano',
      texto: [
        '1 punto por cada escoba, 1 para quien tenga más cartas, 1 para quien tenga más oros, 1 para quien tenga el 7 de oros y 1 para quien tenga más sietes. Si hay empate en cartas, oros o sietes, ese punto no es para nadie.',
        'Variante (opción «Premios de los oros y los sietes»): quien se lleva los 10 oros se apunta 2 puntos por los oros, y quien se lleva los 4 sietes, 3 por los sietes, en lugar de 1.',
        'En otros sitios la partida se juega a 31 puntos en lugar de a 21: puedes elegirlo, o una más corta a 15, en las opciones.',
      ],
      ejemplo: 'premios',
    },
    {
      titulo: 'Cómo jugar una carta',
      texto: [
        'Toca una carta de tu mano: se iluminan las cartas de la mesa que puedes recoger con ella. Toca las que quieras llevarte (verás la suma) y pulsa Recoger, o pulsa Dejar en la mesa.',
        'También puedes arrastrar la carta a la mesa o tocarla dos veces: si hay varias formas de recoger, te preguntará cuál prefieres.',
      ],
    },
    {
      titulo: 'Con 3 o 4, cada uno por su cuenta',
      texto: [
        'Con 3 jugadores, o con 4 si eliges jugar sin parejas, cada uno recoge y suma para sí. El reparto es el de siempre: 3 cartas a cada uno.',
        'El punto de las cartas, el de los oros y el de los sietes es para quien tenga más que cada uno de los demás. Si dos empatan arriba, ese punto no es para nadie.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Cuida el 7 de oros y los sietes: dan puntos por sí solos.',
        'Si no recoges, intenta no dejar en la mesa una suma entre 5 y 14: al rival le bastaría una carta para hacer escoba.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es pariente de la Scopa italiana («scopa» también significa escoba), y su nombre viene de la jugada de «barrer» todas las cartas de la mesa. Se juega desde hace siglos en España y en varios países de América, y la versión de sumar 15 es la más extendida.',
      ],
    },
  ],

  chinchon: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja española, contra la máquina, de 2 a 4 jugadores, cada uno por su cuenta.',
        'Intentas ligar tus 7 cartas en combinaciones para cerrar la mano antes que los demás. Las cartas que te queden sin ligar suman puntos en tu contra: quien pasa de 100 queda eliminado, y gana el último que queda.',
      ],
    },
    {
      titulo: 'Las combinaciones',
      texto: [
        'Escalera: 3 o más cartas seguidas del mismo palo (en la baraja de 40, después del 7 va la Sota). Trío o cuarteto: 3 o 4 cartas del mismo número.',
        'El comodín sustituye a cualquier carta, pero cada combinación puede llevar uno como mucho.',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'Cómo se juega un turno',
      texto: [
        'Primero robas una carta: la de arriba del mazo (boca abajo) o la de arriba del descarte (boca arriba). Después descartas una carta, para volver a tener 7.',
        'Si robas del descarte, no puedes devolver esa misma carta en el mismo turno.',
      ],
    },
    {
      titulo: 'Cerrar',
      texto: [
        'En vez de solo descartar, puedes cerrar si, tras el descarte, todas tus cartas quedan ligadas o te queda solo una suelta pequeña (de 3 o menos, por defecto). Al cerrar termina la mano.',
        'Si cierras con todo ligado, te restas 10 puntos. Si cierras con las 7 cartas en escalera del mismo palo y sin comodín, haces chinchón y ganas la partida.',
      ],
      ejemplo: 'cerrar',
    },
    {
      titulo: 'Los puntos',
      texto: [
        'Al cerrar alguien, el resto suma lo que valen sus cartas sin ligar: el As 1, del 2 al 9 su número, las figuras 10 y el comodín 25. La mesa agrupa tus cartas de la mejor forma posible: no tienes que declarar nada.',
        'Variante (opción «Colocar las sueltas»): al cerrar, cada uno coloca sus cartas sin ligar en las combinaciones que ya están a la vista (las de quien cierra y las de los que enseñaron antes), y esas no le suman. Se colocan solas; no vale si quien cierra lo hace con todo ligado.',
        'Variante (opción «Reenganche»): quien pasa del límite vuelve a entrar una sola vez, con los puntos del jugador que más tenga entre los que siguen.',
      ],
      ejemplos: ['puntos', 'colocar'],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Toca el mazo o el descarte para robar (o arrastra la carta a tu mano). Para descartar, arrastra una carta al descarte, tócala dos veces, o elígela y pulsa Descartar o Cerrar.',
        'Tus combinaciones se marcan con colores y verás cuántos puntos te quedan sin ligar. Con «Ordenar» puedes agrupar la mano por combinaciones, por palo o por valor.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Deshazte pronto de las figuras sueltas: son las que más puntos suman.',
        'Fíjate en lo que descartan los rivales: te dice qué cartas no necesitan.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego español de la familia del Rummy, nacido en el siglo XX a partir de juegos de combinar cartas. Su nombre recuerda al pueblo madrileño de Chinchón; se cuenta que se popularizó allí, aunque no hay pruebas firmes. Es uno de los juegos más jugados en España, Argentina y Uruguay.',
      ],
    },
  ],

  guinote: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja española de 40 cartas contra la máquina: con 2 jugadores, o con 4 en parejas (tu compañero es el de enfrente y los puntos de los dos se suman).',
        'Gana la partida el primero que llega a 101 puntos. Si al acabar una mano nadie llega, se juega otra «de vueltas» y los puntos se siguen sumando.',
      ],
    },
    {
      titulo: 'Lo que vale cada carta',
      texto: [
        'De la más fuerte a la más débil: el As, el Tres, el Rey (12), la Sota (10) y el Caballo (11) dan puntos; el 7, 6, 5, 4 y 2 no valen nada. Ojo: a diferencia del Tute, la Sota gana al Caballo.',
        'Quien gana la última baza suma 10 puntos más (los «10 de últimas»). En total, cada mano reparte 130 puntos más los cantes.',
      ],
      ejemplo: 'valoresGuinote',
    },
    {
      titulo: 'El triunfo',
      texto: [
        'Cada jugador recibe 6 cartas y la siguiente se pone boca arriba debajo del mazo: es la muestra, y su palo es el triunfo. Una carta de triunfo, aunque sea un 2, gana a cualquier carta de otro palo.',
      ],
    },
    {
      titulo: 'Cómo se juega una baza',
      texto: [
        'Por turnos, cada jugador pone una carta en la mesa. Gana el triunfo más alto o, si nadie echó triunfo, la carta más fuerte del palo que salió primero. Quien gana se lleva la baza y sale en la siguiente.',
        'Después de cada baza se roba del mazo, primero el que ganó. Mientras queda mazo puedes echar la carta que quieras.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'El arrastre',
      texto: [
        'Cuando se acaba el mazo empieza el arrastre: hay que seguir el palo que salió y ganar la baza si se puede. Si no tienes ese palo, tienes que echar triunfo, y superar el triunfo que haya en la mesa si puedes.',
        'Con 4 jugadores, si la baza ya es de tu compañero no hace falta superarla (salvo que actives esa opción). La mesa solo te deja jugar las cartas permitidas.',
        'Variante (opción «Sobrefallo libre»): en el arrastre, si no tienes el palo que salió y no puedes superar el triunfo que gana la baza, puedes echar cualquier carta en vez de un triunfo menor.',
      ],
    },
    {
      titulo: 'Los cantes',
      texto: [
        'Si tienes el Rey y la Sota del mismo palo, puedes cantarlos justo después de ganar una baza, antes de salir: valen 20 puntos, o 40 si son del palo de triunfo (las «cuarenta»).',
        'Solo se canta mientras queda mazo, una vez por cada baza ganada y cada palo una vez por mano. Cuando puedas cantar, aparecerá un botón.',
      ],
      ejemplo: 'canteGuinote',
    },
    {
      titulo: 'Cambiar la muestra',
      texto: [
        'Si tienes el 7 de triunfo puedes cambiarlo por la muestra mientras queda mazo (por defecto, después de que tu bando haya ganado alguna baza). Si la muestra es un 7 o menos, se cambia con el 2.',
      ],
    },
    {
      titulo: 'Variante: el Guiñote arrastrado',
      texto: [
        'Con la modalidad arrastrado se juega de 3, 4 o 5, cada uno por su cuenta, y no hay mazo. Con 3 se reparten 13 cartas a cada uno y la que sobra queda boca arriba (el pinte): marca el triunfo y nadie la juega. Con 4 se reparten 10 y con 5, 8: la última carta del que da se enseña, marca el triunfo y es suya.',
        'Desde la primera baza hay que asistir y montar; sin el palo hay que fallar, y pisar el fallo de otro si se puede. Con la opción «Contrafallo», quien no puede pisar el fallo echa la carta que quiera. Con 3, durante la primera baza, quien tiene el 7 de triunfo puede cambiarlo por el pinte (por el 2 si el pinte es un 7 o menos).',
        'Quien gana una baza puede cantar una pareja de Rey y Sota que tenga: un cante por baza ganada, y las cuarenta antes que las veinte. Quien reúne los cuatro Reyes o las cuatro Sotas canta el tute y gana la partida.',
        'Cada uno suma sus tantos de mano en mano y gana quien llega a la meta con más que nadie; si hay empate en lo más alto, se juega otra mano.',
      ],
      ejemplo: 'arrastrado',
    },
    {
      titulo: 'Cómo jugar una carta',
      texto: [
        'Arrastra la carta a la mesa, o tócala y toca la mesa. Con un doble toque también se juega.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'No gastes un triunfo en una baza que no tiene puntos.',
        'Guarda el Rey y la Sota de un palo hasta que puedas cantarlos.',
        'En el arrastre cuenta los triunfos que han salido: el que tenga el último manda.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es el juego típico de Aragón, muy extendido por la mitad norte de España. Es primo del Tute y de la Brisca, de los que toma el valor de las cartas, los cantes y el arrastre. Se juega mucho en parejas, y hay campeonatos en las fiestas de muchos pueblos.',
      ],
    },
  ],

  remigio: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con dos barajas españolas de 40 cartas y 4 comodines, de 2 a 5 jugadores. Cada uno recibe 7 cartas. Gana la mano quien se queda antes sin cartas, bajándolas a la mesa en combinaciones.',
        'Los demás suman los puntos de las cartas que les quedan: cada número lo que vale, las figuras 10 y el comodín 25. Quien pasa de 100 queda eliminado, y gana la partida el último que queda.',
      ],
    },
    {
      titulo: 'Las combinaciones',
      texto: [
        'Escalera: 3 o más cartas seguidas del mismo palo. El orden es As, 2, 3, 4, 5, 6, 7, Sota, Caballo y Rey: el 7 y la Sota van seguidos, y el As solo puede ir abajo.',
        'Grupo: 3 o 4 cartas del mismo número, todas de palos distintos.',
        'El comodín sustituye a cualquier carta, pero cada combinación necesita al menos 2 cartas de verdad.',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'Tu turno',
      texto: [
        'Roba una carta del mazo o la de arriba del montón. Después puedes bajar combinaciones: elige las cartas y pulsa «Bajar». Al final, descarta una carta al montón.',
        'Cuando ya has bajado alguna combinación en la mano, puedes añadir cartas a las combinaciones de cualquier jugador (elige la carta y toca la combinación) y cambiar un comodín de la mesa por la carta que representa: el comodín se va a tu mano.',
      ],
    },
    {
      titulo: 'Cerrar y remigio',
      texto: [
        'Cierras cuando te quedas sin cartas, bajando o descartando la última. Si lo bajas todo en un mismo turno sin haber bajado nada antes, es «remigio»: los demás pagan el doble.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'No tengas prisa por bajar si estás cerca de cerrarlo todo de golpe: un remigio hace mucho daño.',
        'Pero si un rival tiene pocas cartas, baja lo que puedas: los comodines y las figuras en la mano cuestan muchos puntos.',
      ],
    },
    {
      titulo: 'Variante: diez cartas',
      texto: [
        'Con la opción «Diez cartas» se juega otra versión, la que cuentan algunos libros clásicos: con dos barajas francesas de 52 cartas y 4 comodines, y 10 cartas para cada uno. Nadie baja durante la mano: en tu turno robas y descartas.',
        'Cierras en lugar de descartar cuando, al soltar una carta, las otras diez quedan ligadas. Ligan los grupos de 3 o más cartas del mismo número y las escaleras de 3 o más cartas seguidas, en las dos de cualquier palo. El As va abajo (A-2-3) o arriba (Q-K-A). El comodín sustituye a cualquier carta, y cada combinación lleva al menos 2 de verdad. También ligan diez cartas del mismo palo o del mismo color aunque no combinen: es un «color».',
        'Los demás suman solo las cartas que no pueden ligar: los números lo que valen, la J 10, la Q 11, la K 12 y el comodín 25. Según cómo cierres, pagan más: el doble si cierras sin comodines; por 3 con color (por 4 sin comodines); por 5 con una escalera de diez (por 6 sin comodines), y por 8 con una escalera de color (por 10 sin comodines).',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego de combinaciones de la familia del Rummy, muy jugado en España durante el siglo XX, con baraja española o francesa. Se cree que su nombre viene de «Rummy», adaptado al oído español, aunque no es seguro.',
      ],
    },
  ],

  tomate: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega de 3 a 6, cada uno por su cuenta, con la baraja española de 40 cartas. Cada uno empieza con 30 fichas y recibe 3 cartas en cada mano: hay que hacer al menos una baza para que no te den «tomate». Gana quien tiene más fichas al acabar las manos.',
      ],
    },
    {
      titulo: 'La muestra',
      texto: [
        'Quien da pone 3 fichas en el plato, reparte 3 cartas a cada uno y vuelve la siguiente: la muestra, que marca el triunfo. Antes de mirar sus cartas, quien da puede tomar la muestra y soltar una carta; entonces juega por obligación y necesita 2 bazas en vez de una.',
      ],
    },
    {
      titulo: 'Jugar o pasar',
      texto: [
        'Desde la mano, el siguiente a quien da, cada uno dice si juega o pasa. Quien pasa no juega esa mano, ni cobra ni paga. Si no juega nadie, el plato se queda para la mano siguiente.',
      ],
    },
    {
      titulo: 'La baceta',
      texto: [
        'Si juega uno solo, los que pasaron pueden, por orden desde la mano, tomar la baceta: las 3 cartas de arriba del mazo, con las que juegan contra él. Si nadie la toma, el que juega se lleva el plato sin jugar.',
        'En las opciones se elige cómo se juega la baceta: para la mesa, quien la toma no cobra ni paga; para sí, juega como uno más.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Se juegan 3 bazas con el orden de la Brisca: As, Tres, Rey, Caballo, Sota, 7, 6, 5, 4 y 2. Hay que seguir el palo y superar la carta que gana si se puede; sin el palo, hay que echar triunfo y superar el más alto; y si no, cualquier carta.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'El cobro y el tomate',
      texto: [
        'Cada baza vale la tercera parte del plato. Quien juega y no hace ninguna baza se lleva tomate: paga lo que valía el plato, que va al plato de la mano siguiente.',
      ],
      ejemplo: 'cobro',
    },
    {
      titulo: 'Consejos',
      texto: [
        'Con un As o un Tres de triunfo, juega: casi seguro haces una baza. Con cartas bajas y sin triunfos, pasa. La baceta para la mesa no arriesga nada: tómala siempre que puedas.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'El Tomate es un juego de bazas muy extendido por toda España por su sencillez, y el antepasado del Julepe: el Julepe es un Tomate con 5 cartas en el que hay que hacer 2 bazas. «Dar tomate» a alguien es dejarlo sin ninguna baza.',
      ],
    },
  ],

  julepe: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja española de 40 cartas, de 3 a 6 jugadores, cada uno por su cuenta. Todos empiezan con 50 fichas y gana quien más tenga al acabar las manos (12 por defecto). Quien se queda sin fichas queda eliminado.',
      ],
    },
    {
      titulo: 'El reparto y el bote',
      texto: [
        'Cada uno recibe 5 cartas. La última carta del que reparte se enseña a todos: su palo es el triunfo, y esa carta se queda en su mano.',
        'Al empezar cada mano, el que reparte pone 10 fichas en el bote.',
        'Variantes (en las opciones): con «Bailarla», el que reparte decide antes de mirar sus cartas, viendo solo la muestra, si la baila. Si la baila juega seguro: cada baza suya vale el doble (sin pasar de lo que quede en el bote) y, si no hace 2, paga julepe doble. Con «Defensa del bote», si solo juega uno antes del que reparte, este defiende el bote: recibe una sexta carta, suelta una sin robar y, si no hace 2 bazas, no paga julepe.',
      ],
    },
    {
      titulo: '¿Juegas o pasas?',
      texto: [
        'Mirando tus cartas, decides si juegas la mano o pasas. Si pasas, ni ganas ni pierdes nada en esa mano. Decide primero el siguiente al que reparte, y el que reparte el último.',
        'Si antes del que reparte solo ha querido jugar uno, el que reparte está obligado a jugar. Si no ha querido nadie, el que reparte se lleva el bote.',
      ],
    },
    {
      titulo: 'El descarte',
      texto: [
        'Los que juegan pueden cambiar las cartas que quieran por otras del mazo, mientras queden. Toca las cartas que quieres cambiar y pulsa el botón.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Se juegan 5 bazas entre los que juegan. El orden es el de la Brisca: As, 3, Rey, Caballo, Sota, 7, 6, 5, 4 y 2. Gana el triunfo más alto o, si no hay, la carta más alta del palo que salió.',
        'Hay que seguir el palo y superar la carta que va ganando si puedes. Si no tienes de ese palo, tienes que echar triunfo, y superar el triunfo de la mesa si puedes.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'El cobro y el julepe',
      texto: [
        'Cada baza vale la quinta parte del bote. Pero quien juega y no hace al menos 2 bazas paga «julepe»: lo que valía el bote, que va al bote de la mano siguiente.',
        'Por ejemplo: con un bote de 10 juegan tres. Quien hace 3 bazas cobra 6, quien hace 2 cobra 4, y quien no hace ninguna paga 10 de julepe.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Juega cuando tengas triunfos altos o Ases: con el descarte puedes mejorar el resto.',
        'Con muchos jugadores en la mano, es más difícil hacer dos bazas: piénsalo antes de entrar.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego español de bazas y bote, muy popular en el siglo XIX y en el XX, sobre todo en el norte de España. «Dar un julepe» es dar un escarmiento, y así se queda quien no gana sus dos bazas y tiene que pagar el bote.',
      ],
    },
  ],

  tuteSubastado: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja española de 40 cartas y 4 jugadores, sin parejas fijas. En cada mano se subastan los puntos que se van a hacer, y quien gana la subasta juega solo contra los otros tres, que esa mano son compañeros.',
        'Se cobra en fichas. Todos empiezan con 0 y gana quien más tenga al acabar las manos (8 por defecto).',
        'Variante (opción «3 jugadores»): como cuenta Núñez Elvira, se juega entre 3. Se quitan los doses y cada uno recibe 12 cartas, la primera puja es de 70 como mínimo y no se canta el tute. El pujador juega contra los otros dos y cobra de cada uno, o les paga, una ficha por cada 10 puntos pujados.',
      ],
    },
    {
      titulo: 'Las cartas',
      texto: [
        'Cada uno recibe 10 cartas. El orden y los puntos son los del Tute: As (11), 3 (10), Rey (4), Caballo (3) y Sota (2); el 7, 6, 5, 4 y 2 no valen puntos. Las bazas suman 120, y la última vale 10 más.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'La subasta',
      texto: [
        'Empieza a hablar el siguiente al que reparte. En tu turno pasas o pujas: la primera puja es de 60 como mínimo y cada una sube la anterior de 10 en 10. Quien pasa ya no vuelve a pujar.',
        'Cuando los otros tres han pasado, el último que pujó gana la subasta: es el pujador. Si pasan los cuatro, se reparte otra vez.',
      ],
    },
    {
      titulo: 'El triunfo y las bazas',
      texto: [
        'El pujador mira su mano, elige el palo de triunfo y sale en la primera baza.',
        'Hay que seguir el palo y superar la carta que va ganando si puedes, aunque sea de un compañero. Si no tienes de ese palo, tienes que echar triunfo, y superar el triunfo de la mesa si puedes.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Los cantes',
      texto: [
        'Quien acaba de ganar una baza puede cantar, antes de salir, el Rey y el Caballo de un palo: 40 si es el triunfo y 20 si no. Los cantes suman al bando de quien canta.',
        'Con los 4 Reyes o los 4 Caballos se canta el tute: si lo canta el pujador, cumple en el acto; si lo canta otro, el pujador falla.',
      ],
      ejemplo: 'cante',
    },
    {
      titulo: 'El cobro',
      texto: [
        'El pujador cumple si sus bazas, sus cantes y las 10 de últimas llegan a lo que pujó. Si cumple, cobra de cada rival una ficha por cada 10 puntos pujados; si no, se las paga a cada uno.',
        'Por ejemplo: con una puja de 80 hace 85 puntos. Cobra 8 fichas de cada rival: gana 24 y cada uno pierde 8.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Cuenta tus Ases, tus Treses y tus cantes antes de pujar: es mejor pujar poco y cumplir que pujar mucho y pagar a los tres.',
        'Si defiendes y la baza ya es de un compañero, échale tus cartas de puntos.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es una versión moderna del Tute en la que, antes de jugar, se subastan los puntos que cada uno se compromete a hacer. La subasta lo acerca a juegos de contrato como el Tresillo o el Bridge, y es muy popular en España.',
      ],
    },
  ],

  spiteMalice: [
    {
      titulo: 'El objetivo',
      texto: [
        'Una carrera para dos con dos barajas francesas. Cada uno tiene un montón de 20 cartas con la de arriba a la vista: gana quien lo vacía antes.',
      ],
    },
    {
      titulo: 'Las escaleras',
      texto: [
        'En el centro hay hasta 4 escaleras comunes. Se empiezan con un As y suben de una en una: 2, 3, 4… hasta la Q. Cuando una llega a la Q, sale de la mesa.',
        'Los K son comodines: valen la carta que haga falta, también para empezar una escalera.',
      ],
      ejemplo: 'escaleras',
    },
    {
      titulo: 'Tu turno',
      texto: [
        'Al empezar robas hasta tener 5 cartas. Después juegas a las escaleras todas las cartas que quieras: de tu mano, la de arriba de tu montón o la de arriba de tus descartes. Si vacías la mano, robas otras 5.',
        'El turno termina cuando descartas una carta de la mano en uno de tus 4 descartes.',
        'Para jugar, toca la carta y después la escalera o el descarte.',
      ],
    },
    {
      titulo: 'El mazo',
      texto: [
        'Cuando el mazo se acaba, las escaleras completas se barajan y forman uno nuevo. Si no hay ninguna y nadie puede mover, la partida termina en empate.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Busca cadenas: juega las cartas de la mano y de tus descartes que dejen una escalera justo antes de la carta de tu montón.',
        'Mira la carta del montón del rival y no le dejes la escalera en el número anterior. Guarda los K para cuando te hagan falta.',
        'Descarta en escalera descendente (un 9 sobre un 10) para poder jugar luego varias seguidas.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego de paciencia para dos jugadores, de la familia de la «Banca rusa», en el que los dos juegan a la vez. Su nombre, «Rencor y malicia», viene de que se juega también para estorbar al otro.',
      ],
    },
  ],

  ohHell: [
    {
      titulo: 'El objetivo',
      texto: [
        'De 3 a 7 jugadores, cada uno por su cuenta, con la baraja francesa de 52. En cada mano tienes que acertar exactamente cuántas bazas harás.',
        'Gana quien tenga más puntos al acabar la última mano.',
      ],
    },
    {
      titulo: 'Las manos',
      texto: [
        'La primera mano reparte todas las cartas posibles dejando una (17 con 3 jugadores, 12 con 4, 10 con 5, 8 con 6 y 7 con 7). Cada mano reparte una carta menos hasta llegar a 1, y después vuelven a subir hasta el máximo.',
        'Tras repartir se pone boca arriba la siguiente carta: su palo es el triunfo.',
        'Variante (opción «Empezar con 1 carta»): la primera mano es de 1 carta y cada mano reparte una más hasta el máximo, donde termina la partida. Es más corta (12 manos con 4 jugadores) y las manos grandes, las que más puntos dan, quedan para el final.',
      ],
    },
    {
      titulo: 'Las apuestas',
      texto: [
        'Desde la izquierda del repartidor, cada uno dice cuántas bazas hará, de 0 a las cartas de la mano.',
        'El repartidor apuesta el último y no puede elegir el número que haría que la suma de las apuestas fuera igual a las cartas repartidas: siempre falla alguien.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Sale el de la izquierda del repartidor. Hay que seguir el palo de salida si se puede; si no, se juega cualquier carta, sin obligación de fallar.',
        'La baza la gana el triunfo más alto o, si no hay, la carta más alta del palo de salida. El As es la carta más alta de cada palo.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Los puntos',
      texto: [
        'Si haces exactamente las bazas que apostaste, sumas 10 más lo apostado: apostar 0 y no hacer ninguna vale 10.',
        'Si haces más o menos, no sumas nada.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Cuenta como bazas seguras los Ases y los triunfos altos; los reyes solo valen si hay pocos jugadores.',
        'Cuando ya tengas tus bazas, juega la carta más alta que no gane para deshacerte del peligro.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego inglés de bazas en el que cada uno dice cuántas va a ganar, conocido al menos desde principios del siglo XX y con muchos nombres, como «Up and Down the River». Su nombre, «¡Oh, demonios!», es lo que se dice al fallar por una baza.',
      ],
    },
  ],

  twentyNine: [
    {
      titulo: 'El objetivo',
      texto: [
        'El gran juego de bazas de la India, para cuatro por parejas (tú y tu compañero, enfrente). Se juega con 32 cartas, del 7 al As.',
        'Gana la pareja que llega a 6 puntos de juego; si una pareja baja a −6, gana la otra.',
      ],
    },
    {
      titulo: 'Orden y puntos',
      texto: [
        'En cada palo, de mayor a menor: J, 9, As, 10, K, Q, 8 y 7. La J vale 3 puntos, el 9 2, el As y el 10 1 cada uno; las demás, nada. En total hay 28 puntos.',
      ],
      ejemplo: 'orden',
    },
    {
      titulo: 'La subasta y el triunfo',
      texto: [
        'Con 4 cartas en la mano, cada uno puja de 16 a 28 (los puntos que su pareja promete hacer) o pasa. Quien gana elige el triunfo en secreto, o juega sin triunfo.',
        'Los rivales pueden doblar la puja y quien pujó redoblar: la mano vale 2 o 4 puntos de juego. Después se reparten 4 cartas más.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Hay que seguir el palo. Si no tienes, puedes echar cualquier carta o pedir el triunfo: entonces se descubre para todos y tienes que echar triunfo si tienes.',
        'Mientras el triunfo está oculto, sus cartas no ganan bazas. Con el triunfo descubierto, quien tiene el K y la Q del triunfo puede cantar la pareja: baja la puja 4 si es del lado que pujó y la sube 4 si es del otro.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Los puntos de juego',
      texto: [
        'Si la pareja que pujó hace al menos su puja, gana 1 punto de juego (2 si se dobló, 4 si se redobló); si no, los pierde.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Cuenta jotas y nueves antes de pujar: son la mitad de los puntos. Si tu compañero gana la baza, échale tus cartas con puntos.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego de bazas de la India y Bangladés, de la familia del Jass europeo, en el que la J y el 9 son las cartas más fuertes. Es muy popular en el norte de la India.',
      ],
    },
  ],

  handAndFoot: [
    {
      titulo: 'El objetivo',
      texto: [
        'La canasta americana para cuatro por parejas (tú y tu compañero, enfrente), con 5 barajas y sus comodines. Cada uno recibe dos montones de 11 cartas: la mano, que juega primero, y el pie, que toma cuando se queda sin mano.',
        'La partida tiene 4 rondas y gana la pareja que más puntos suma.',
      ],
    },
    {
      titulo: 'El turno',
      texto: [
        'Roba 2 cartas del mazo, baja lo que quieras y descarta una. Si tu pareja ya ha bajado y tienes dos cartas del valor de la de arriba del descarte, puedes tomarlo: las tres forman una combinación y te llevas las 6 cartas siguientes.',
        'Los treses rojos se ponen en la mesa en cuanto los tienes (valen 100) y robas otra. Un 3 negro o un comodín arriba del descarte lo bloquean.',
      ],
      ejemplo: 'descarte',
    },
    {
      titulo: 'Combinaciones y libros',
      texto: [
        'Una combinación tiene de 3 a 7 cartas del mismo valor (del 4 al As), con al menos 2 naturales y como mucho 3 comodines (doses y comodines); también puede ser solo de comodines. Con 7 cartas es un libro: limpio sin comodines (500), sucio con ellos (300) o de comodines (1500).',
        'La primera bajada de cada ronda tiene que sumar al menos 50, 90, 120 o 150 puntos. Mientras no llegues, puedes deshacerla.',
      ],
      ejemplo: 'libros',
    },
    {
      titulo: 'El pie y cerrar',
      texto: [
        'Cuando te quedas sin mano tomas el pie: si fue bajando, sigues jugando; si fue al descartar, lo juegas en tu siguiente turno.',
        'Con el pie, solo puedes quedarte sin cartas si tu pareja tiene 2 libros limpios y 2 sucios: es cerrar, vale 100 y acaba la ronda. Si no, guárdate al menos 2 cartas antes de descartar.',
      ],
    },
    {
      titulo: 'Los puntos',
      texto: [
        'Al final de la ronda sumas tus cartas bajadas, los libros, los treses rojos y el cierre, y restas lo que te queda en la mano y en el pie si no lo tomaste. Comodín 50, 2 y As 20, del 8 al K 10, del 4 al 7 y el 3 negro 5.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Llegar pronto al pie te da 11 cartas nuevas. Guarda los comodines para terminar libros, y mira cuántos libros les faltan antes de quedarte sin cartas.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es una variante americana de la Canasta, de finales del siglo XX, en la que cada jugador tiene dos montones de cartas: la «mano» y el «pie».',
      ],
    },
  ],

  briscolaChiamata: [
    {
      titulo: 'El objetivo',
      texto: [
        'La brisca italiana para cinco, con la baraja española de 40. En cada mano, quien gana la subasta juega con un compañero secreto contra los otros tres.',
        'La partida dura 5 manos y gana quien más puntos de partida tiene al final.',
      ],
    },
    {
      titulo: 'Orden y puntos',
      texto: [
        'En cada palo, de mayor a menor: As, 3, Rey, Caballo, Sota, 7, 6, 5, 4 y 2. El As vale 11 puntos, el 3 10, el Rey 4, el Caballo 3 y la Sota 2; las demás, nada. En total hay 120.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'La subasta',
      texto: [
        'Con tus 8 cartas, pujas una carta más baja que la última, del As al 2, o pasas (y ya no vuelves a pujar). Cuanto más baja es la carta, más flojo será tu compañero. Cada puja de carta obliga a hacer 61 puntos.',
        'Después del 2 se puja por puntos: «2 con 62», «2 con 63»… hasta 120. Si los cuatro primeros pasan, el que reparte tiene que pujar el As.',
      ],
    },
    {
      titulo: 'La llamada',
      texto: [
        'Quien gana la subasta nombra un palo: la carta de su puja en ese palo es la carta llamada, y ese palo es el triunfo. Quien la tiene es su compañero, pero no lo dice: se sabe cuando la juega.',
        'Si llamas una carta que tienes tú, juegas solo contra los otros cuatro.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'No hay que seguir el palo: puedes echar cualquier carta. Gana el triunfo más alto o, si no hay, la carta más alta del palo de salida.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Los puntos de partida',
      texto: [
        'Si el bando del llamador llega a lo que pujó, el llamador gana 2 puntos de partida, su compañero 1, y cada uno de los otros pierde 1. Si no llega, al revés. Jugando solo, el llamador gana o pierde 4.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Llama en tu palo más largo: tendrás muchos triunfos. Mientras no se sepa quién es el compañero, fíjate en quién carga puntos en las bazas del llamador.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es la Brisca italiana para cinco jugadores. Quien gana la subasta «llama» a una carta, y su dueño es su compañero en secreto: «chiamata» significa «llamada».',
      ],
    },
  ],

  treintaYUno: [
    {
      titulo: 'El objetivo',
      texto: [
        'De 2 a 6 jugadores con la baraja francesa. Cada uno tiene 3 cartas y 3 vidas: en cada ronda, la peor mano pierde una vida. El último que queda con vidas gana.',
      ],
    },
    {
      titulo: 'El valor de la mano',
      texto: [
        'Cuenta la mayor suma de cartas de un mismo palo: el As vale 11, las figuras 10 y las demás su número. Lo máximo es 31 (el As y dos cartas de 10 del mismo palo).',
        'Tres cartas del mismo número valen 30,5.',
      ],
      ejemplo: 'manos',
    },
    {
      titulo: 'El turno',
      texto: [
        'Toca el mazo o el descarte para robar una carta y después toca la carta de tu mano que descartas (no puedes devolver la que acabas de tomar del descarte).',
        'En lugar de robar, puedes plantarte si crees que no tendrás la peor mano. Entonces cada uno de los demás juega un último turno y se enseñan las manos.',
      ],
    },
    {
      titulo: 'Con viuda',
      texto: [
        'Variante (opción «Con viuda»): no se roba ni se descarta. Hay tres cartas boca arriba en la mesa, la «viuda», y en tu turno cambias una de tus cartas por una de la viuda, cambias las tres por las tres, pasas o te plantas.',
        'Si pasan todos seguidos, la viuda se aparta y se ponen tres cartas nuevas del mazo. Lo demás es igual: plantarse, el último turno de los demás y las vidas.',
      ],
      ejemplo: 'viuda',
    },
    {
      titulo: 'Las vidas',
      texto: [
        'Al enseñar las manos, quien tiene la de menos valor pierde una vida; si empatan varios abajo, todos la pierden. Quien se queda sin vidas queda fuera.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Junta cartas altas de un mismo palo y plántate pronto si tienes una buena mano: cuantos más turnos pasan, más mejoran los demás. Fíjate en lo que toman los rivales del descarte.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es uno de los juegos de cartas más antiguos de Europa: ya se conocía en el siglo XV, y en España se jugaba en el Siglo de Oro. Se trata de sumar 31 con cartas de un mismo palo.',
      ],
    },
  ],

  conquian: [
    {
      titulo: 'El objetivo',
      texto: [
        'El rummy mexicano, mano a mano y con la baraja española de 40 cartas. Cada uno recibe 10 cartas; gana la mano quien consigue tener 11 cartas bajadas en combinaciones.',
        'La partida es al mejor de 5: gana quien gana 3 manos. Las manos en tablas no cuentan.',
      ],
    },
    {
      titulo: 'Las combinaciones',
      texto: [
        'Grupo: 3 o 4 cartas del mismo número. Escalera: 3 o más cartas seguidas del mismo palo, en el orden As, 2… 7, sota, caballo y rey (el 7 y la sota van seguidos, y no se da la vuelta del rey al As).',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'La carta descubierta',
      texto: [
        'Nunca se roba a la mano. Por turno se descubre la primera carta del mazo: quien la descubre puede usarla y, si no, puede usarla el rival. Si nadie la usa, queda muerta y el otro descubre la siguiente.',
        'Usarla es bajarla: elige cartas de tu mano y pulsa «Bajar» para formar una combinación nueva con ella, o toca una de tus combinaciones para añadírsela (con las cartas elegidas, si hacen falta).',
        'Tras usarla, descarta una carta. Tu descarte solo se le ofrece a tu rival.',
      ],
      ejemplo: 'descubierta',
    },
    {
      titulo: 'Ganar la mano',
      texto: [
        'Cuando bajas tu última carta tienes 11 bajadas y ganas la mano. Si se acaba el mazo sin que nadie lo consiga, la mano es tablas.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Guarda parejas y cartas seguidas del mismo palo: son las que te dejan usar más cartas descubiertas. Y no descartes una carta que encaje en las combinaciones del rival.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Se cree que es el antepasado de los juegos de Rummy, y que nació en México o en el sur de Estados Unidos en el siglo XIX. Se juega con la baraja española de 40 cartas.',
      ],
    },
  ],

  tresillo: [
    {
      titulo: 'El objetivo',
      texto: [
        'El gran juego español de bazas, para tres, con la baraja de 40 cartas. Quien gana la subasta (el hombre) juega solo contra los otros dos.',
        'Cada uno empieza con 100 fichas y pone 1 en el bote en cada mano. Tras 12 manos (o cuando alguien se queda sin fichas) gana quien tiene más.',
      ],
    },
    {
      titulo: 'Los matadores y el orden',
      texto: [
        'La espadilla (As de espadas) y el basto (As de bastos) son siempre triunfo. La malilla es el 2 del triunfo si es espadas o bastos, y el 7 si es oros o copas. Son los tres triunfos más altos: espadilla, malilla y basto.',
        'Con triunfo de espadas o bastos siguen el rey, el caballo, la sota y del 7 al 3. Con oros o copas, tras los matadores va el punto (el As del triunfo), luego el rey, el caballo, la sota y del 2 al 6.',
        'En los palos que no son triunfo: los negros van rey, caballo, sota y del 7 al 2; los rojos, rey, caballo, sota, As y del 2 al 7.',
      ],
      ejemplo: 'matadores',
    },
    {
      titulo: 'La subasta',
      texto: [
        'Cada uno recibe 9 cartas y quedan 13 en el monte. Desde el mano, se puja más alto o se pasa (y quien pasa ya no vuelve). De menor a mayor:',
        'Entrada: eliges el triunfo y cambias cartas con el monte. Vuelta: se descubre la primera carta del monte, su palo es el triunfo y te la quedas al cambiar. Solo: eliges el triunfo y juegas sin cambiar.',
        'Tras el hombre, cada defensor también puede cambiar cartas con lo que quede del monte. Si pasan los tres, la mano no se juega y el bote crece.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Se juegan 9 bazas y sale el mano. Hay que seguir el palo; si no tienes, puedes echar cualquier carta, sin obligación de fallar.',
        'Si sale triunfo y solo tienes matadores, no estás obligado a echarlos, salvo que la carta de salida sea un matador más alto que el tuyo.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Sacada, puesta y codillo',
      texto: [
        'El contrato vale 2 la entrada, 4 la vuelta y 6 el solo. Sacada: si el hombre hace más bazas que cada defensor, se lleva el bote y cada defensor le paga el contrato.',
        'Puesta: si empata con el defensor que más hace, paga al bote tanto como había y el contrato a cada defensor. Codillo: si un defensor le gana, le paga lo que hay en el bote, y el contrato a cada uno.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Los matadores son la clave: con dos o tres y unos cuantos triunfos más, puja. Como defensor, ayuda a tu compañero y no gastes cartas altas en una baza que ya es suya.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Viene del «Hombre», el juego español del siglo XVII que conquistó las cortes de Europa: en Inglaterra se llamó «Ombre». Fue el juego de bazas más importante de Europa durante dos siglos, y se llama Tresillo porque se juega entre tres.',
      ],
    },
  ],

  bourre: [
    {
      titulo: 'El objetivo',
      texto: [
        'El juego de bazas y apuestas de Luisiana, para cinco. Cada uno empieza con 100 fichas; tras 15 manos (o cuando solo queda uno con fichas) gana quien tiene más.',
        'Se juega con la baraja francesa, con el orden As, K, Q, J, 10… hasta el 2.',
      ],
    },
    {
      titulo: 'La mano',
      texto: [
        'Al empezar, cada uno pone 1 ficha en el bote y recibe 5 cartas. La última carta del que reparte se enseña: su palo es el triunfo.',
        'Por turno, cada uno decide si juega o pasa. Los que juegan pueden cambiar de 0 a 5 cartas por otras del mazo.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Si sales y tienes el As de triunfo, tienes que salir con él. Hay que seguir el palo y ganar la baza si se puede.',
        'Sin el palo hay que echar triunfo, y superar el triunfo más alto de la baza si se puede.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'El bote y el bourré',
      texto: [
        'Quien hace más bazas se lleva el bote; si hay empate, se queda para la mano siguiente.',
        'Quien juega y no hace ninguna baza hace «bourré»: paga al bote tanto como había. Si solo juega uno, se lleva el bote sin jugar.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Pasa con una mano floja: el bourré cuesta caro cuando el bote ha crecido. Con dos o tres triunfos altos, juega y cambia lo demás.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Viene de un juego francés y se juega sobre todo en Luisiana, en Estados Unidos, adonde llegó con los colonos franceses. Quien no gana ninguna baza queda «bourré» y tiene que pagar el bote.',
      ],
    },
  ],

  rentz: [
    {
      titulo: 'El objetivo',
      texto: [
        'El gran juego de compromisos alemán para cuatro. Se juega con 32 cartas, del 7 al As, con el orden As, K, Q, J, 10, 9, 8 y 7 y sin triunfo.',
        'Cada jugador elige, cuando reparte, uno de sus siete contratos. Tras 28 manos (los siete de cada uno), gana quien tiene más puntos.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Sale el que eligió. Hay que seguir el palo de salida; si no tienes, puedes echar cualquier carta. Gana la carta más alta del palo de salida.',
      ],
    },
    {
      titulo: 'Los contratos',
      texto: [
        'Sin bazas: −5 por baza. Sin corazones: −5 por corazón. Sin damas: −10 por dama. Sin el K de corazones: −40 a quien se lo lleve. Sin la última baza: −40 a quien la gane.',
        'Bazas: +5 por cada baza que ganes. En sin corazones, sin damas y sin el K, la mano se acaba en cuanto se han ganado todas las cartas que restan.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'El dominó',
      texto: [
        'Abre el que eligió. Cada palo empieza por su J y crece de uno en uno hacia arriba y hacia abajo. Si no tienes ninguna carta que encaje, pasas.',
        'Por orden de acabar se anotan +40, +20, +10 y 0.',
      ],
      ejemplo: 'domino',
    },
    {
      titulo: 'Consejos',
      texto: [
        'Guarda el contrato de bazas para una mano con muchos Ases y K, y el dominó para una con J y cartas seguidas.',
        'En los contratos de evitar, deshazte pronto de tus cartas altas cuando no tengas el palo.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego de varios contratos, parecido al Barbu francés, que se juega en Europa central y del Este. En cada ronda cambia lo que hay que conseguir o evitar.',
      ],
    },
  ],

  polignac: [
    {
      titulo: 'El objetivo',
      texto: [
        'El clásico francés de bazas para evitar, de 3 a 6 jugadores. Se juega con 32 cartas, del 7 al As, con el orden As, K, Q, J, 10, 9, 8 y 7 y sin triunfo. Con 3, 5 o 6 jugadores se quitan el 7 de picas y el de tréboles, y quedan 30.',
        'Se reparten todas las cartas. Cada J que te llevas resta, y la partida acaba cuando alguien llega al límite (−10 si no se elige otro). Gana quien tiene más puntos.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Sale el jugador siguiente al que reparte. Hay que seguir el palo de salida; si no tienes, puedes echar cualquier carta. Gana la carta más alta del palo de salida, y quien gana sale en la siguiente.',
        'Variante (opción «Orden antiguo»): el As va por debajo de la J (K, Q, J, A, 10, 9, 8 y 7), así que las J ganan más bazas. Y quien no tiene el palo de salida tiene que soltar una J si la tiene: la de picas primero, luego cualquier otra. Solo sin J puedes echar lo que quieras, y entonces todos saben que no te quedan.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Las sotas',
      texto: [
        'Cada J que ganas resta 1 punto, y la J de picas, el «Polignac», resta 2. La mano se acaba en cuanto se han ganado las cuatro J.',
      ],
      ejemplo: 'sotas',
    },
    {
      titulo: 'El general',
      texto: [
        'Antes de la primera baza, empezando por el que sale, cada jugador puede anunciar que ganará todas las bazas. El primero que lo anuncia sale él.',
        'Si las gana todas, cada uno de los demás resta 5. En cuanto pierde una, la mano se acaba y resta 5 él. En esa mano, las J no cuentan.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Cuando no tengas el palo, deshazte primero de la J de picas y luego de las otras J.',
        'Sal con cartas bajas de tus palos cortos y no ganes una baza con una J si puedes evitarlo. Anuncia el general solo si tus cartas son las más altas de cada palo.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego francés del siglo XIX que lleva el nombre de Jules de Polignac, ministro de Carlos X. Se cuenta que el nombre era una burla: el ministro sería la J de picas, la carta que nadie quiere.',
      ],
    },
  ],

  sheepshead: [
    {
      titulo: 'El objetivo',
      texto: [
        'El gran juego de bazas de Wisconsin, para cinco. Se juega con 32 cartas, del 7 al As, que valen As 11, 10 10, K 4, Q 3 y J 2 (120 en total).',
        'Se juegan 10 manos y gana quien tiene más puntos al final.',
      ],
    },
    {
      titulo: 'Los triunfos',
      texto: [
        'Hay 14 triunfos: las cuatro Q (tréboles, picas, corazones y diamantes), las cuatro J en el mismo orden y los diamantes (As, 10, K, 9, 8 y 7).',
        'En los otros palos el orden es As, 10, K, 9, 8 y 7.',
      ],
      ejemplo: 'triunfos',
    },
    {
      titulo: 'Tomar el blind',
      texto: [
        'Cada uno recibe 6 cartas y quedan 2 boca abajo: el blind. Por turno, cada uno lo toma o pasa. Quien lo toma es el picker: se queda las 2 cartas y entierra otras 2, que cuentan para él.',
        'Su compañero es quien tiene la J de diamantes, y nadie lo sabe hasta que la juega. Si la tiene el picker, juega solo.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Hay que seguir el palo de salida; todos los triunfos cuentan como un palo. Si no tienes, puedes echar cualquier carta. No hay que ganar ni fallar.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Los puntos',
      texto: [
        'El bando del picker gana con 61 o más: el picker anota +2, el compañero +1 y cada rival −1. Con 91 o más (schneider) se dobla, y con todas las bazas (schwarz), se triplica.',
        'Si pierde, el picker anota −4, el compañero −2 y cada rival +2, doble con 30 o menos y triple sin bazas. Solo, el picker se lleva lo suyo y lo del compañero.',
      ],
    },
    {
      titulo: 'El leaster',
      texto: [
        'Si nadie toma, cada uno juega para sí y gana quien hace menos puntos con al menos una baza: anota +4 y los demás −1. El blind es para quien gana la última baza.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es la versión americana del Schafkopf bávaro, llevada a Estados Unidos por inmigrantes alemanes en el siglo XIX. Es muy popular en Wisconsin, donde se celebran torneos.',
      ],
    },
  ],

  tysiacha: [
    {
      titulo: 'El objetivo',
      texto: [
        'El gran juego de bazas para tres de Rusia, Polonia y Ucrania. Se juega con 24 cartas: As, 10, K, Q, J y 9 de cada palo, que valen 11, 10, 4, 3, 2 y 0 (120 en total).',
        'Gana quien, siendo el declarante, cumple su contrato y llega a 1000 puntos.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'La subasta',
      texto: [
        'Cada uno recibe 7 cartas y quedan 3 boca abajo: el prikup. El que sigue al que reparte abre con 100; después cada uno sube de 5 en 5 o pasa, y quien pasa ya no vuelve.',
        'Para pujar más de 120 hay que tener un matrimonio (el K y la Q de un palo).',
      ],
    },
    {
      titulo: 'El prikup y el contrato',
      texto: [
        'Quien gana la subasta enseña el prikup, se lo queda y da una carta a cada rival. Después puede subir el contrato, hasta 120 más lo que valen sus matrimonios.',
      ],
    },
    {
      titulo: 'Las bazas y los matrimonios',
      texto: [
        'Sale el declarante. Hay que seguir el palo; sin él, hay que echar triunfo si lo hay. No hay que ganar la baza.',
        'Al empezar no hay triunfo. Si ya ganaste una baza y sales con el K o la Q de un matrimonio, lo cantas: corazones 100, diamantes 80, tréboles 60 y picas 40, y su palo pasa a ser el triunfo.',
      ],
      ejemplos: ['matrimonios', 'baza'],
    },
    {
      titulo: 'Los puntos',
      texto: [
        'El declarante suma sus cartas y sus matrimonios: si llega al contrato lo anota, y si no, lo resta. Los rivales anotan lo suyo redondeado a 5.',
        'Quien llega a 880 se sube al barril: desde ahí solo suma ganando un contrato que le lleve a 1000. Si en 3 manos no lo consigue, baja a 760.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Los matrimonios dan muchos puntos: puja fuerte si tienes uno, y procura ganar pronto una baza para poder cantarlo.',
        'Da a los rivales tus cartas más flojas, los nueves y las jotas sueltas.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego ruso y ucraniano de bazas y cantes. «Tysiacha» significa «mil», los puntos que hay que alcanzar para ganar. Es pariente del Sesenta y seis.',
      ],
    },
  ],

  ecarte: [
    {
      titulo: 'El objetivo',
      texto: [
        'El clásico francés de bazas para dos, con 32 cartas (del 7 al As). Cada mano son solo 5 bazas: gana la mano quien hace 3. Gana la partida el primero que llega a 5 puntos.',
        'En cada palo, el orden es K, Q, J, As, 10, 9, 8 y 7: el As va entre la J y el 10.',
      ],
      ejemplo: 'orden',
    },
    {
      titulo: 'El reparto',
      texto: [
        'Cada uno recibe 5 cartas y la siguiente se pone boca arriba: es la vuelta, y su palo es el triunfo. Si la vuelta es un rey, el que reparte anota 1 punto.',
      ],
    },
    {
      titulo: 'Proponer o jugar',
      texto: [
        'El que no reparte (el mano) puede proponer cambiar cartas o jugar. Si propone, el otro acepta o rehúsa.',
        'Si acepta, el mano se descarta de 1 a 5 cartas y roba otras tantas, y luego el que reparte cambia las que quiera. Después el mano puede volver a proponer, mientras quede montón.',
      ],
    },
    {
      titulo: 'Jugar de autoridad',
      texto: [
        'Si el mano juega sin proponer, o el que reparte rehúsa la primera propuesta, juega de autoridad: está seguro de su mano.',
        'Si luego no hace 3 bazas, el otro anota 2 puntos en lugar de 1.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Sale el mano. Hay que seguir el palo y, si puedes, ganar la baza. Si no tienes el palo, hay que fallar con un triunfo si tienes.',
        'Quien tiene el rey de triunfo lo anuncia al jugar su primera carta y anota 1 punto.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Los puntos',
      texto: [
        'Quien hace 3 o 4 bazas anota 1 punto (2 si el otro jugó de autoridad). Con las 5 bazas, el vole, 2 puntos.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Con tres triunfos, o con triunfos altos y un rey, juega de autoridad: el rival no podrá mejorar su mano.',
        'Al cambiar, quédate los triunfos y los reyes y deja lo demás.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Nació en Francia a principios del siglo XIX y se extendió por Europa con el ejército de Napoleón. Fue el juego de moda en los salones parisinos. Su nombre viene de «écarter», descartar.',
      ],
    },
  ],

  casitaRobada: [
    {
      titulo: 'El objetivo',
      texto: [
        'Un juego de captura de 2 a 4 jugadores con la baraja española de 40 cartas. Gana quien acaba con más cartas en su casita, el montón de lo que se ha llevado.',
      ],
    },
    {
      titulo: 'El reparto',
      texto: [
        'Se ponen 4 cartas boca arriba en la mesa y se reparten 3 a cada jugador. Cuando todos se quedan sin cartas, se reparten otras 3, hasta acabar el mazo.',
      ],
    },
    {
      titulo: 'Llevarse cartas',
      texto: [
        'En tu turno juegas una carta. Te llevas todas las de la mesa del mismo número y las pones en tu casita con la tuya arriba, a la vista. Si no te llevas nada, tu carta se queda en la mesa.',
      ],
      ejemplo: 'captura',
    },
    {
      titulo: 'Robar la casita',
      texto: [
        'Si la carta de arriba de la casita de un rival es del mismo número que la que juegas, puedes robarle la casita entera: pasa a la tuya, con tu carta arriba.',
      ],
      ejemplo: 'robo',
    },
    {
      titulo: 'El final',
      texto: [
        'Cuando se acaban el mazo y las manos, las cartas que quedan en la mesa son para el último que se llevó cartas. Gana quien tiene más cartas en su casita.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Fíjate en la carta de arriba de tu casita: si quedan otras de ese número por salir, te la pueden robar.',
        'Cuando no te llevas nada, deja en la mesa una carta de un número que ya ha salido mucho: es más difícil que alguien se la lleve.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'La casita robada es un juego tradicional de baraja española con el que muchos niños de España y de Hispanoamérica aprenden a jugar a las cartas. No se conoce su origen; se juega en casa y se transmite de mayores a pequeños, con pequeñas variantes según la familia y el país.',
      ],
    },
  ],

  pishti: [
    {
      titulo: 'El objetivo',
      texto: [
        'El juego de pesca más popular de Turquía, con la baraja francesa de 52 cartas. Se juega entre dos, entre tres o entre cuatro, en parejas o cada uno por su cuenta.',
        'Te llevas el montón de la mesa y, al acabar cada mano, se reparten puntos. Gana el primero que llega a 151.',
      ],
    },
    {
      titulo: 'El reparto',
      texto: [
        'Se ponen 4 cartas en el montón: 3 tapadas y la de arriba a la vista. Cada uno recibe 4 cartas, y cuando todos se quedan sin cartas, otras 4 hasta acabar el mazo.',
      ],
    },
    {
      titulo: 'Jugar',
      texto: [
        'Echas una carta sobre el montón. Si es del mismo número que la de arriba, te llevas el montón entero, tapadas incluidas.',
        'Una J se lleva siempre el montón, sea cual sea la carta de arriba. Si no te llevas nada, tu carta se queda arriba.',
      ],
    },
    {
      titulo: 'El pishti',
      texto: [
        'Si el montón tiene una sola carta y te la llevas con otra del mismo número, haces pishti: 10 puntos. Si las dos son J, 20.',
        'Llevarte con una J una carta sola que no es J no es pishti.',
      ],
      ejemplo: 'pishti',
    },
    {
      titulo: 'Los puntos',
      texto: [
        'Al acabar la mano, el montón es para el último que se llevó uno. 3 puntos por tener más cartas, 1 por cada As y cada J, 2 por el 2 de tréboles y 3 por el 10 de diamantes, más los pishtis.',
      ],
    },
    {
      titulo: 'Con 3 o 4, cada uno por su cuenta',
      texto: [
        'Con 3 jugadores, o con 4 si eliges jugar sin parejas, cada uno se lleva y suma lo suyo. Se reparten 4 cartas a cada uno, como siempre.',
        'Los 3 puntos de las cartas son para quien tenga más que cada uno de los demás; si dos empatan arriba, no son para nadie.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Guarda las J para cuando el montón valga la pena: con muchas cartas, o con Ases, J, el 2 de tréboles o el 10 de diamantes.',
        'Cuando el montón está vacío, echa una carta de un número que ya haya salido: así el siguiente no te hará pishti.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego de captura muy popular en Turquía y los Balcanes. «Pişti» es la jugada de capturar una carta sola de la mesa con otra igual, que da puntos extra.',
      ],
    },
  ],

  cuarenta: [
    {
      titulo: 'El objetivo',
      texto: [
        'El juego de cartas de Ecuador: se juega entre dos o entre cuatro en parejas, con la baraja francesa sin los 8, 9 y 10.',
        'Se capturan cartas de la mesa y se anotan puntos durante la mano (rondas, caídas y limpias) y al final (cartones). Gana el primero que llega a 40, en cuanto llega.',
      ],
    },
    {
      titulo: 'El reparto y la ronda',
      texto: [
        'Cada uno recibe 5 cartas y la mesa empieza vacía; cuando todos se quedan sin cartas, se reparten otras 5 hasta acabar el mazo.',
        'Si te tocan tres cartas del mismo número (o cuatro), tienes ronda: 4 puntos, y los demás ven de qué número es.',
      ],
    },
    {
      titulo: 'Capturar',
      texto: [
        'Juegas una carta y puedes llevarte una de la mesa de su mismo número, o, con una carta del As al 7, varias del As al 7 que sumen su valor. La J, la Q y la K no suman.',
        'Después te llevas en escalera la carta siguiente, si está en la mesa, y la siguiente, mientras haya: As, 2… 7, J, Q, K. Capturar no es obligatorio: puedes dejar tu carta en la mesa.',
      ],
      ejemplo: 'captura',
    },
    {
      titulo: 'Caída y limpia',
      texto: [
        'Caída: si te llevas por su número la carta que acaba de echar el jugador anterior, 2 puntos. La carta que queda en la mesa de un reparto anterior no da caída.',
        'Limpia: si al capturar dejas la mesa vacía, 2 puntos. Caída y limpia a la vez valen 4.',
      ],
    },
    {
      titulo: 'Los cartones',
      texto: [
        'Al acabar la mano, las cartas de la mesa son para el último que capturó, y cada bando cuenta sus cartas.',
        'Con 20 cartas, 6 puntos, y 1 más por cada carta pasada de 20, redondeando al par de arriba: 21 o 22 cartas, 8; 23 o 24, 10. Con menos de 20, nada; con 20 y 20, nadie.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Antes de soltar una carta, piensa si el siguiente puede tener otra igual: te haría caída. Las cartas de las que ya han salido las otras tres son las más seguras.',
        'No dejes la mesa con una sola carta ni con pocas que sumen 7 o menos: es una limpia fácil para el rival.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es el juego de cartas nacional de Ecuador, muy popular en Quito y en la sierra. Se juega a llegar a 40 puntos, de ahí su nombre, y es pariente de la Escoba.',
      ],
    },
  ],

  preference: [
    {
      titulo: 'El objetivo',
      texto: [
        'El gran juego de Rusia, para tres, con 32 cartas francesas (del 7 al As). Cada uno recibe 10 cartas y quedan 2 en la viuda.',
        'En cada mano uno se compromete a ganar un número de bazas y los otros deciden si juegan contra él. Se apunta en tres columnas: la pulka (lo bueno), la montaña (lo malo) y los whists (lo que te deben los demás).',
      ],
    },
    {
      titulo: 'La subasta',
      texto: [
        'Empezando por el siguiente al que reparte, cada uno puja más alto o pasa, y quien pasa ya no vuelve. Las pujas van de 6 a 10 bazas y, en cada número, de picas, tréboles, diamantes, corazones y sin triunfo.',
        'La miseria (no ganar ninguna baza) va entre el 8 sin triunfo y el 9 de picas, y solo se puede pujar como primera puja. Si pasan los tres, se juega la raspasy.',
      ],
    },
    {
      titulo: 'La viuda y el contrato',
      texto: [
        'Quien gana la subasta enseña la viuda, se la queda y descarta 2 cartas. Después declara su contrato: igual o más alto que su puja.',
        'Cada uno de los otros dos dice si hace whist (juega a quitarle bazas) o pasa. Si pasan los dos, el contrato se da por cumplido. Entre los que hacen whist deben ganar 4 bazas contra un 6, 2 contra un 7, 1 contra un 8 o un 9, y ninguna contra un 10.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Hay que seguir el palo; si no tienes, tienes que echar triunfo; y si tampoco, cualquier carta. Gana el triunfo más alto o la carta más alta del palo de salida.',
        'En la raspasy no hay triunfo y cada uno juega para sí: cada baza que ganas suma 1 a tu montaña.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'La cuenta',
      texto: [
        'Los contratos valen 2, 4, 6, 8 y 10 (de 6 a 10 bazas) y la miseria 10. Si cumples, sumas el valor a tu pulka; si fallas, sumas a tu montaña el valor por cada baza que te falta.',
        'Quien hace whist se apunta whists contra el que juega: el valor por cada baza que gana. Si entre los que hacen whist no llegan a sus bazas, suman montaña.',
      ],
      ejemplo: 'contratos',
    },
    {
      titulo: 'El cierre',
      texto: [
        'La partida termina cuando las pulkas de los tres suman 30. Cada punto de montaña (menos tu pulka) por encima de la media te cuesta 10 whists, y se suman los whists que te deben los demás. Gana quien acaba con el saldo más alto.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es el juego de bazas clásico de Rusia y de Europa del Este, nacido en el siglo XIX. Su nombre viene del palo «preferido», que en las primeras versiones valía más que los demás.',
      ],
    },
  ],

  truco: [
    {
      titulo: 'El objetivo',
      texto: [
        'El juego de cartas más popular de Argentina y Uruguay, con la baraja española de 40 cartas. Se juega mano a mano o entre cuatro en parejas, y cada uno recibe 3 cartas.',
        'Se gana con buenas cartas y con faroles: se apuesta al envido y al truco. Gana la partida el primer bando que llega a 30 puntos; los 15 primeros son las malas y los 15 siguientes, las buenas.',
      ],
    },
    {
      titulo: 'Las cartas y las bazas',
      texto: [
        'De mayor a menor: As de espadas, As de bastos, 7 de espadas, 7 de oros, treses, doses, Ases de copas y de oros, reyes, caballos, sotas, 7 de copas y de bastos, seises, cincos y cuatros. No hace falta seguir el palo.',
        'Gana la mano quien gana dos de las tres bazas. Si una baza empata, es parda: si la primera es parda, decide la segunda; si la segunda es parda, gana quien ganó la primera; si todo es pardo, gana el que es mano.',
      ],
      ejemplo: 'jerarquia',
    },
    {
      titulo: 'El envido',
      texto: [
        'Con dos cartas del mismo palo, tus puntos son 20 más sus valores (las figuras valen 0); si no, la carta más alta. Solo se canta en la primera baza, antes de jugar tu carta y antes de que se acepte un truco.',
        'Puedes cantar envido (2), real envido (3) o falta envido (lo que le falta al que va ganando para llegar a 30). El rival quiere, no quiere o sube: hasta dos envidos, luego el real y al final la falta. Querido, se comparan los puntos y gana el más alto; no querido, cobra el que cantó lo último lo querido antes, o 1.',
      ],
      ejemplo: 'envido',
    },
    {
      titulo: 'El truco',
      texto: [
        'Sin truco la mano vale 1. Con el truco aceptado vale 2, con el retruco 3 y con el vale cuatro 4. Solo sube quien aceptó la última apuesta, y quien no quiere da el valor anterior.',
        'El envido está primero: si te cantan truco en la primera baza y aún no has jugado, puedes cantar envido antes de responder.',
      ],
    },
    {
      titulo: 'Irse al mazo',
      texto: [
        'En tu turno o al responder puedes irte al mazo: el rival gana la mano y cobra lo que valga. Al final de la mano se suma primero el envido y después el truco.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Con 30 o más de envido, cántalo. Guarda tus cartas altas para la segunda baza si ya ganaste la primera.',
        'Un truco con mala mano puede salir bien: el rival no ve tus cartas. Pero si te lo quieren, prepárate a perder dos puntos.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es el juego de envite más popular de Argentina, Uruguay y el sur de Brasil, adonde llegó desde España. Las señas, los versos al cantar y el arte de engañar al rival son parte del juego.',
      ],
    },
  ],

  schafkopf: [
    {
      titulo: 'El objetivo',
      texto: [
        'El juego tradicional de Baviera, para cuatro. Se juega con 32 cartas francesas: las damas hacen de Ober y las jotas de Unter. Las cartas valen As 11, 10 10, rey 4, dama 3 y jota 2: en total, 120.',
        'En cada mano uno elige el contrato y su lado tiene que hacer 61 puntos o más. Se cobran y se pagan fichas, y tras 12 manos gana quien más tiene.',
      ],
    },
    {
      titulo: 'Los contratos',
      texto: [
        'Empezando por el siguiente al que reparte, cada uno pasa o anuncia un contrato más alto que el anunciado: Rufspiel, Wenz y Solo, de menor a mayor. Juega el que anuncia el más alto; si todos pasan, se reparte otra mano.',
        'En el Rufspiel llamas a un As de tréboles, picas o diamantes que no tienes, de un palo del que tienes alguna carta: quien lo tiene es tu compañero, pero nadie lo sabe hasta que lo echa. En el Wenz y el Solo juegas tú solo contra los otros tres.',
      ],
    },
    {
      titulo: 'Los triunfos',
      texto: [
        'En el Rufspiel, los triunfos son, de mayor a menor, las damas (tréboles, picas, corazones y diamantes), las jotas en el mismo orden y los corazones. En el Solo, igual, con el palo que eliges en lugar de los corazones.',
        'En el Wenz solo son triunfo las cuatro jotas, y las damas van en su palo, entre el rey y el 9. En los demás palos el orden es As, 10, rey, 9, 8 y 7.',
      ],
      ejemplo: 'triunfos',
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Hay que seguir el palo de salida, y todos los triunfos cuentan como un palo: si sale una dama, hay que echar triunfo. Si no puedes, echas cualquier carta. Gana el triunfo más alto o la carta más alta del palo de salida.',
        'Quien tiene el As llamado tiene que echarlo cuando sale su palo, no puede descartarlo en otro palo hasta la última baza y, si sale con ese palo, tiene que salir con el As.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Las fichas',
      texto: [
        'El Rufspiel vale 10 y el Wenz y el Solo 50. Se suman 10 si el que pierde hace 30 puntos o menos (Schneider), otros 10 si no gana ninguna baza (Schwarz) y 10 por cada Laufende: los triunfos más altos seguidos que tiene un mismo lado, desde 3 (desde 2 en el Wenz).',
        'En el Rufspiel, cada uno de los que pierden paga la tarifa a uno de los que ganan. En el Wenz y el Solo, los otros tres pagan cada uno la tarifa al que juega solo, o la cobran de él si pierde.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Para un Rufspiel bastan cuatro triunfos con dos damas o jotas; llama al As del palo del que menos tienes. Para un Solo hacen falta seis triunfos o más.',
        'Si juegas, saca los triunfos pronto para quitárselos a los rivales. Si defiendes, sal con el palo llamado para que salga el As y se sepa quién es el compañero.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es el juego tradicional de Baviera, en Alemania, conocido desde el siglo XVIII. Su nombre significa «cabeza de oveja»; hay quien dice que es porque los puntos se apuntaban dibujando una cabeza de oveja, pero no es seguro.',
      ],
    },
  ],

  tressette: [
    {
      titulo: 'El objetivo',
      texto: [
        'El gran juego de bazas de Italia. Se juega entre cuatro, en parejas: tu compañero se sienta enfrente. Se usa la baraja española de 40 cartas y cada uno recibe 10.',
        'Cada mano se juegan 10 bazas y cada pareja suma los puntos de las cartas que gana. Gana la partida la pareja que llega antes a 21.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'No hay triunfo. Hay que seguir el palo de la carta de salida si se puede; si no, se puede echar cualquier carta, pero no gana.',
        'Gana la carta más alta del palo de salida. El orden, de mayor a menor, es 3, 2, As, rey, caballo, sota, 7, 6, 5 y 4. Quien gana la baza sale en la siguiente.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Los puntos',
      texto: [
        'El As vale 1 punto; el 3, el 2, el rey, el caballo y la sota, un tercio de punto cada uno; las demás, nada. La última baza vale 1 punto más.',
        'Al acabar la mano, cada pareja anota solo los puntos enteros, sin los tercios que sobran: entre las dos siempre suman 11.',
      ],
      ejemplo: 'orden',
    },
    {
      titulo: 'La partida',
      texto: [
        'Se juega a 21. Si las dos parejas pasan de 21 en la misma mano, gana la que tiene más; si empatan, se juega otra mano.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Los Ases valen tanto como tres figuras: no los sueltes si un rival puede llevárselos con el 3 o el 2.',
        'Cuenta los treses y los doses que han salido: cuando tu carta es la más alta que queda de su palo, la baza es tuya. Si la baza es segura para tu compañero, cárgale puntos.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego italiano de bazas, conocido desde el siglo XVIII y muy popular en el sur de Italia. Se cree que su nombre, «tres sietes», viene de una antigua jugada que premiaba reunir tres sietes.',
      ],
    },
  ],

  scopa: [
    {
      titulo: 'El objetivo',
      texto: [
        'El juego de capturas más popular de Italia, con la baraja española de 40 cartas. Se juega entre dos, entre tres cada uno por su cuenta o entre cuatro en parejas (Scopone).',
        'Se capturan cartas de la mesa y, al acabar cada mano, se reparten puntos. Gana el primero que llega a 11.',
      ],
    },
    {
      titulo: 'El reparto',
      texto: [
        'Con dos, cada uno recibe 3 cartas y se ponen 4 en la mesa; cuando los dos se quedan sin cartas, se reparten otras 3 hasta acabar el mazo.',
        'Con cuatro (Scopone), cada uno recibe 10 cartas y la mesa empieza vacía.',
      ],
    },
    {
      titulo: 'Capturar',
      texto: [
        'Las cartas valen su número; la sota 8, el caballo 9 y el rey 10. Juegas una carta: si en la mesa hay una de su mismo valor, te la llevas; si no, te llevas varias que sumen su valor.',
        'Capturar es obligatorio, y si hay una carta igual hay que llevarse esa antes que una suma. Si no puedes capturar, tu carta se queda en la mesa.',
      ],
      ejemplo: 'captura',
    },
    {
      titulo: 'La scopa',
      texto: [
        'Si al capturar dejas la mesa vacía, haces scopa: 1 punto. La última jugada de la mano no cuenta como scopa.',
        'Al acabar la mano, las cartas que quedan en la mesa son para el último que capturó.',
      ],
    },
    {
      titulo: 'Los puntos',
      texto: [
        '1 punto por tener más de 20 cartas, 1 por más de 5 oros, 1 por el siete de oros (settebello) y 1 por cada scopa.',
        'Y 1 por la primiera: se suma la mejor carta de cada palo, con el 7 a 21, el 6 a 18, el As a 16, el 5 a 15, el 4 a 14, el 3 a 13, el 2 a 12 y las figuras a 10. Gana la primiera más alta.',
      ],
    },
    {
      titulo: 'Con 3 jugadores',
      texto: [
        'Cada uno juega por su cuenta, con las mismas reglas que con 2: 4 cartas a la mesa y 3 a cada jugador.',
        'Los puntos de las cartas, los oros y la primiera son para quien tenga más que cada uno de los demás; con empate arriba, no son para nadie. Con 4 se juega siempre en parejas (Scopone).',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Los sietes valen mucho para la primiera: llévatelos siempre que puedas, sobre todo el de oros.',
        'No dejes en la mesa cartas que sumen 10 o menos: el rival podría llevárselas todas de una vez y hacer scopa.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es uno de los juegos más populares de Italia, conocido al menos desde el siglo XVIII. «Scopa» significa escoba: se gana un punto cada vez que se barre la mesa.',
      ],
    },
  ],

  fiveHundred: [
    {
      titulo: 'El objetivo',
      texto: [
        'Para cuatro en parejas: tu compañero se sienta enfrente. Se usan 43 cartas: del 5 al As de cada palo, los cuatros rojos y un comodín.',
        'Gana la pareja que llega a 500 puntos cumpliendo su contrato. La que baja a −500 pierde.',
      ],
    },
    {
      titulo: 'La subasta',
      texto: [
        'Cada uno recibe 10 cartas y quedan 3 en la viuda. Se puja por turnos: cuántas bazas (de 6 a 10) ganará tu pareja y con qué triunfo, o sin triunfo. Cada puja tiene que valer más que la anterior; quien pasa ya no vuelve a pujar.',
        'Los valores van de 40 (6 picas) a 520 (10 sin triunfo): picas, tréboles, diamantes, corazones y sin triunfo, cada uno 20 más, y cada baza más, 100.',
        'El misère (250) y el misère abierto (500, con tus cartas boca arriba) son contratos de no ganar ninguna baza, jugando solo: tu compañero no juega.',
      ],
      ejemplo: 'pujas',
    },
    {
      titulo: 'La viuda',
      texto: [
        'Quien gana la subasta se queda las 3 cartas de la viuda y se descarta de 3. Después sale en la primera baza.',
      ],
    },
    {
      titulo: 'Los triunfos',
      texto: [
        'El comodín es el triunfo más alto; luego la Jota del triunfo y la otra Jota del mismo color, que cuenta como triunfo (no de su palo); luego As, Rey, Dama, 10…',
        'Sin triunfo, el comodín gana cualquier baza, pero solo se puede echar si no tienes del palo; si sales con él, nombras el palo que hay que seguir.',
      ],
      ejemplo: 'triunfos',
    },
    {
      titulo: 'Los puntos',
      texto: [
        'Hay que seguir el palo. Si tu pareja cumple su contrato, suma su valor; si no, lo resta. Con las 10 bazas se suman al menos 250.',
        'Los rivales suman 10 por cada baza que ganan, pero no pueden pasar de 490: hay que ganar la partida jugando un contrato.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Cuenta tus triunfos altos y tus Ases, y cuenta con una o dos bazas de tu compañero.',
        'En la viuda, quédate sin un palo para poder fallar.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Lo creó la United States Playing Card Company en 1904 a partir del Euchre. Fue el juego de bazas más popular de Estados Unidos hasta que llegó el Bridge, y hoy se juega sobre todo en Australia.',
      ],
    },
  ],

  barbu: [
    {
      titulo: 'El objetivo',
      texto: [
        'Para cuatro jugadores, cada uno contra todos, con 52 cartas. Cada uno recibe 13.',
        'En cada mano, quien reparte elige un contrato entre los que aún no se han jugado. Tras 7 manos se han jugado los siete y gana quien más puntos suma.',
      ],
    },
    {
      titulo: 'Los contratos de bazas',
      texto: [
        'Sale quien reparte y hay que seguir el palo. Gana la baza la carta más alta del palo de salida (el As es la más alta).',
        'Sin bazas: −2 por baza. Sin corazones: −2 por corazón y −6 por el As de corazones. Sin damas: −6 por dama. Sin el Rey de corazones: −20 a quien se lo lleve. Sin las dos últimas: −10 la penúltima baza y −20 la última.',
        'En sin corazones y sin el Rey de corazones no se puede salir de corazones si tienes otros palos, y en el del Rey, si no puedes seguir el palo y lo tienes, tienes que echarlo. La mano acaba en cuanto no quedan cartas que penalicen.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'El triunfo',
      texto: [
        'Quien reparte elige el palo de triunfo y cada baza vale +5. Si no tienes del palo, tienes que fallar y, si ya hay triunfo en la baza, subir si puedes.',
      ],
    },
    {
      titulo: 'El dominó',
      texto: [
        'Se juega desde las Jotas. Una Jota abre la fila de su palo; luego encajan la carta siguiente y la anterior de cada fila (del 2 al As).',
        'Si no tienes ninguna carta que encaje, pasas. El primero que se queda sin cartas anota +45, el segundo +20, el tercero +5 y el último −5.',
        'Variante (opción «Dominó: elige el número»): quien reparte, al elegir el dominó, decide con qué número se abren las filas, del 2 al As, en lugar de las Jotas. Las filas crecen igual, y si se empieza por el As o por el 2 solo crecen hacia un lado. Elige el número del que más cartas tengas, y mejor si son seguidas.',
      ],
      ejemplo: 'domino',
    },
    {
      titulo: 'Consejos',
      texto: [
        'Elige primero los contratos que mejor te vienen: el triunfo con un palo largo y Ases, el dominó con Jotas y cartas seguidas.',
        'En los contratos negativos, deshazte pronto de las cartas altas y de las que penalizan cuando no puedas seguir el palo.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego francés de bazas del siglo XX, con siete contratos distintos en cada ronda. Su nombre, «el barbudo», viene del rey de corazones, que se dibuja con barba.',
      ],
    },
  ],

  klaverjas: [
    {
      titulo: 'El objetivo',
      texto: [
        'El juego de cartas de los Países Bajos. Se juega entre cuatro, en parejas: tu compañero se sienta enfrente. Se usan 32 cartas, del 7 al As de cada palo.',
        'Se juegan 8 manos y gana la pareja con más puntos al final.',
      ],
    },
    {
      titulo: 'El triunfo',
      texto: [
        'Cada uno recibe 8 cartas y se propone un palo al azar. Por turnos, cada uno dice si juega con ese triunfo o pasa. El primero que juega hace de su pareja la que juega la mano.',
        'Si pasan los cuatro, el siguiente al repartidor tiene que jugar y elige el palo que quiera. Sale siempre el siguiente al repartidor.',
      ],
    },
    {
      titulo: 'Las cartas',
      texto: [
        'En el triunfo, la Jota (20 puntos) es la más alta y el 9 (14) la segunda; siguen As 11, 10 10, Rey 4, Dama 3, 8 y 7.',
        'En los otros palos: As 11, 10 10, Rey 4, Dama 3, Jota 2, 9, 8 y 7. La última baza vale 10 más: 162 por mano.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Hay que seguir el palo. Si no tienes, hay que fallar con un triunfo, aunque la baza sea de tu compañero.',
        'Si ya hay triunfo en la baza, hay que echar uno más alto si puedes; si no puedes, no se echa uno más bajo salvo que solo te queden triunfos. Si sale triunfo, también hay que subir.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Roem',
      texto: [
        'Quien gana una baza anota el roem de sus cartas: escalera de 3 del mismo palo 20, de 4 50; cuatro iguales 100 (cuatro Jotas 200); el Rey y la Dama del triunfo juntos (stuk) 20.',
        'Ganar las 8 bazas (pit) vale 100 de roem más.',
      ],
      ejemplo: 'roem',
    },
    {
      titulo: 'Nat',
      texto: [
        'La pareja que juega tiene que hacer más puntos (cartas y roem) que la otra. Si no, está «nat»: la otra pareja se lleva los 162 y todo el roem de la mano.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Juega con el triunfo propuesto si tienes la Jota o el 9 y algún triunfo más.',
        'Si la baza es de tu compañero, cárgale un 10 o un As. Cuidado con regalar roem al rival.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es el juego de bazas más popular de los Países Bajos, conocido desde el siglo XVIII, y pariente del Belote y del Jass. «Klaver» significa trébol.',
      ],
    },
  ],

  jass: [
    {
      titulo: 'El objetivo',
      texto: [
        'El Schieber es el Jass más jugado en Suiza. Se juega entre cuatro, en parejas: tu compañero se sienta enfrente. Se usan 36 cartas, del 6 al As de cada palo.',
        'Gana la primera pareja que llega a 1.000 puntos, en el momento en que llega, aunque sea en mitad de una mano.',
      ],
    },
    {
      titulo: 'Elegir el modo',
      texto: [
        'Cada uno recibe 9 cartas. El siguiente al repartidor elige el modo: un palo de triunfo, Obenabe (sin triunfo, el As es la más alta) o Undenufe (sin triunfo, el 6 es la más alta).',
        'Si no le gusta su mano, puede pasar la elección a su compañero (Schieben), que tiene que elegir. Sale siempre quien tenía la elección.',
        'Los puntos se multiplican: diamantes y tréboles ×1, corazones y picas ×2, Obenabe y Undenufe ×3.',
      ],
    },
    {
      titulo: 'Las cartas',
      texto: [
        'En el triunfo, la Jota (Buur, 20 puntos) es la más alta y el 9 (Nell, 14) la segunda; siguen As, Rey, Dama, 10, 8, 7 y 6.',
        'En los otros palos el orden es el normal: As 11, Rey 4, Dama 3, Jota 2 y 10 10. En Obenabe y Undenufe el 8 vale 8, y en Undenufe el 6 vale 11 y el As nada.',
        'Cada mano reparte 157 puntos con los 5 de la última baza. Quien se lleva las 9 bazas (Match) suma 257.',
      ],
      ejemplo: 'triunfo',
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Hay que seguir el palo de salida, pero siempre puedes echar un triunfo aunque tengas del palo. Si no tienes, cualquier carta.',
        'Si sale triunfo, hay que echar triunfo, salvo que el único que tengas sea la Jota: el Buur nunca es obligatorio.',
        'No se puede echar un triunfo más bajo que el que ya hay en la baza, salvo que solo te queden triunfos.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Weis y Stöck',
      texto: [
        'Las declaraciones se comparan solas al acabar la primera baza: escaleras del mismo palo (3 cartas 20, 4 cartas 50, 5 cartas 100…) y cuatro iguales (Jotas 200, nueves 150, Ases, Reyes, Damas o dieces 100).',
        'Solo anota la pareja con la mejor declaración, y anota todas las suyas. El Rey y la Dama del triunfo en la misma mano (Stöck) valen 20 al jugar la segunda.',
      ],
      ejemplo: 'weis',
    },
    {
      titulo: 'Consejos',
      texto: [
        'Elige triunfo con la Jota y el 9 del palo; si no tienes nada claro, pasa a tu compañero.',
        'Si la baza es de tu compañero, cárgale un 10 o un As. Guarda el Buur: ninguna carta lo gana.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es el juego nacional de Suiza. Se cree que llegó desde los Países Bajos a finales del siglo XVIII, y que su nombre era el de la J de triunfo, la carta más fuerte.',
      ],
    },
  ],

  piquet: [
    {
      titulo: 'El objetivo',
      texto: [
        'Para dos jugadores, con 32 cartas: del 7 al As de cada palo. El orden es A, K, Q, J, 10, 9, 8 y 7.',
        'Se juega un rubber de 6 manos. En cada una se anotan puntos por las combinaciones de la mano y por las bazas. Gana quien más suma.',
      ],
    },
    {
      titulo: 'El cambio',
      texto: [
        'Cada uno recibe 12 cartas y quedan 8 en el montón. El que no reparte es el mayor: descarta de 1 a 5 cartas y roba otras tantas.',
        'Después el menor puede cambiar como mucho las que quedan, o ninguna. Toca las cartas que quieres descartar y después «Robar».',
      ],
    },
    {
      titulo: 'Las declaraciones',
      texto: [
        'El punto: gana el palo más largo (con empate, el que suma más: As 11, figuras 10). Vale tantos puntos como cartas.',
        'La secuencia: gana la escalera más larga del mismo palo, de 3 o más. Vale 3, 4, o 10 más que su largo con 5 o más; quien gana anota también sus otras escaleras.',
        'El conjunto: tres o cuatro cartas iguales del 10 al As. Gana el de cuatro (vale 14) y, si no, el más alto (vale 3); quien gana anota también sus otros conjuntos.',
      ],
      ejemplo: 'declaraciones',
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Sale el mayor. Hay que seguir el palo; no hay triunfo. Salir en una baza vale 1, ganar una baza en que salió el otro vale 1 y la última baza vale 1 más.',
        'Quien gana más bazas anota 10; quien las gana todas (capote), 40.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Repique y pique',
      texto: [
        'Repique: si llegas a 30 solo con las declaraciones y el otro no ha ganado ninguna, sumas 60 más.',
        'Pique: si eres mayor y llegas a 30 antes de que el otro anote nada en la mano, sumas 30 más.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Al cambiar, quédate con el palo más largo, las escaleras y los Ases, Reyes y Damas. Siendo mayor, cambia casi siempre las 5.',
        'Gana las bazas con la carta justa y sal de tu palo más largo.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es uno de los juegos de cartas más antiguos que se siguen jugando, conocido en Francia desde el siglo XVI. Para él se usó la baraja corta de 32 cartas, del 7 al As.',
      ],
    },
  ],

  sueca: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega entre cuatro, en parejas: tu compañero se sienta enfrente. Se usan 40 cartas francesas, sin ochos, nueves ni dieces.',
        'Cada mano se juegan 10 bazas y la pareja que hace más de 60 puntos gana juegos. Gana la partida la pareja que llega antes a 4 juegos.',
      ],
    },
    {
      titulo: 'Las cartas',
      texto: [
        'El orden, de mayor a menor, es A, 7, K, J, Q, 6, 5, 4, 3 y 2: el 7 gana al Rey.',
        'Valen puntos el As (11), el 7 (10), el Rey (4), la Jota (3) y la Reina (2). En total hay 120.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'El triunfo',
      texto: [
        'Cada uno recibe 10 cartas. La última del repartidor se enseña: su palo es el triunfo, y la carta sigue siendo suya hasta que la juega.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Sale el siguiente al repartidor. Hay que seguir el palo de salida; si no tienes, puedes jugar cualquier carta, también un triunfo.',
        'Gana la baza el triunfo más alto o, si no hay, la carta más alta del palo de salida. Quien la gana sale en la siguiente.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Los juegos',
      texto: [
        'Al acabar la mano, la pareja con 61 a 90 puntos gana 1 juego; con 91 a 119, 2 juegos; y con los 120, 4 juegos. Con 60 a 60 no gana nadie.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Si la baza es de tu compañero, cárgale un As o un 7. Si es de un rival, no le regales puntos.',
        'Guarda los triunfos para cazar los Ases y los sietes de los rivales.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es el juego de bazas más popular de Portugal, y se juega en parejas con 40 cartas. Su nombre significa «sueca», de Suecia, aunque nadie sabe muy bien por qué.',
      ],
    },
  ],

  tarot: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega entre 3, 4 o 5 con la baraja de Tarot: los cuatro palos con Sota, Caballo, Dama y Rey, 21 triunfos y la Excusa.',
        'En cada mano, uno (el preneur) apuesta un contrato contra los demás. La partida dura una ronda en la que cada uno reparte dos veces, y gana quien más puntos sume.',
      ],
    },
    {
      titulo: 'La subasta',
      texto: [
        'Cada uno, por orden y una sola vez, pasa o sube: Petite (×1), Garde (×2), Garde sans le chien (×4) o Garde contre le chien (×6). Quien pide más es el preneur; si todos pasan, la mano es nula.',
        'Con 5 jugadores, el preneur llama a un Rey que no tenga: quien lo tiene juega con él, en secreto, hasta que lo saca.',
      ],
    },
    {
      titulo: 'El perro',
      texto: [
        'En la Petite y la Garde, el perro se enseña y el preneur se lo queda, y descarta otras tantas cartas (ni Reyes ni el 1, el 21 o la Excusa; triunfos solo si no tiene otra cosa).',
        'En la Garde sans, el perro cuenta para el preneur sin verse; en la Garde contre, cuenta para la defensa.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Hay que seguir el palo de salida. Si no tienes, tienes que jugar triunfo, y más alto que los que haya en la baza si puedes. Sin palo ni triunfos, juegas lo que quieras.',
        'La Excusa se puede jugar siempre: no gana nunca y vuelve a tu bando, que da medio punto a cambio.',
        'Con muchos triunfos puedes enseñar una poignée en tu primer turno: vale 20, 30 o 40 para el bando que gane la mano.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Los puntos',
      texto: [
        'Reyes y oudlers (el 1, el 21 y la Excusa) valen 4,5; Damas 3,5; Caballos 2,5; Sotas 1,5; el resto 0,5. En total, 91.',
        'El preneur necesita 56 sin oudlers, 51 con uno, 41 con dos y 36 con tres. La mano vale (25 + la diferencia) por el multiplicador del contrato; cobra o paga a cada defensor.',
        'Petit au bout: quien gana la última baza con el 1 de triunfo suma 10 por el multiplicador.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Consejos',
      texto: [
        'Puja con triunfos altos y oudlers: el 21 y la Excusa no se pierden nunca. Guarda el Petit: si te lo cazan, lo pierdes.',
        'Si tu bando va ganando la baza, cárgale un Rey o una Dama.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Las cartas del tarot nacieron en Italia en el siglo XV para jugar, no para adivinar: el uso esotérico llegó mucho después. El juego de Tarot francés, con sus 21 triunfos y la Excusa, es muy popular en Francia.',
      ],
    },
  ],

  doppelkopf: [
    {
      titulo: 'El objetivo',
      texto: [
        'Para cuatro jugadores, con 48 cartas: el A, 10, K, Q, J y 9 de cada palo, dos copias de cada una. Valen A 11, 10 10, K 4, Q 3, J 2 y 9 nada: 240 puntos en total.',
        'Se juegan 8 manos y gana quien más puntos sume. En cada mano, un bando gana o pierde según los puntos de las cartas que se lleva en las bazas.',
      ],
    },
    {
      titulo: 'Los triunfos',
      texto: [
        'Son triunfo, de mayor a menor: el 10 de corazones, las Damas (♣, ♠, ♥, ♦), las Jotas (en el mismo orden) y el A, 10, K y 9 de diamantes.',
        'Los demás palos son tréboles y picas (A, 10, K y 9) y corazones (A, K y 9). Hay que seguir el palo de salida (los triunfos son un palo); si no puedes, juegas lo que quieras. Con dos cartas iguales, gana la primera.',
      ],
      ejemplos: ['triunfos', 'baza'],
    },
    {
      titulo: 'Las parejas secretas',
      texto: [
        'Los dos que tienen las Damas de tréboles forman el bando Re, y los otros dos el bando Contra. Tú sabes tu bando, pero no quién es tu pareja hasta que se juega una Dama de tréboles o alguien anuncia.',
      ],
    },
    {
      titulo: 'Reservas: boda y solos',
      texto: [
        'Antes de jugar, cada uno dice «sano» o pide un juego especial. Si tienes las dos Damas de tréboles, tienes que pedir boda o un solo.',
        'Boda: tu pareja es el primero que gane una de las tres primeras bazas; si las ganas tú todas, juegas solo.',
        'Solo de Damas (solo las Damas son triunfo), solo de Jotas (solo las Jotas) o solo de triunfo (los triunfos normales): juegas solo contra los otros tres y cobras o pagas el triple. Un solo gana a la boda.',
      ],
    },
    {
      titulo: 'Anuncios',
      texto: [
        'En tu turno, antes de jugar, puedes anunciar «Re» o «Contra» por tu bando mientras te queden 11 cartas o más. Cada anuncio vale 2 puntos para el ganador y descubre tu bando.',
        'Después vienen las bajadas: «no 90» (10 cartas), «no 60» (9), «no 30» (8) y «negro» (7). Prometen que el rival no llegará a esos puntos o no ganará ninguna baza; si no se cumplen, pierdes la mano.',
      ],
    },
    {
      titulo: 'Los puntos',
      texto: [
        'Re gana con 121 o más; con 120 a 120 gana Contra. El ganador suma 1 por ganar, 1 por cada umbral que no alcanza el rival (90, 60, 30, ninguna baza), los anuncios y las bajadas anunciadas. Si gana Contra suma uno más, «contra los viejos».',
        'Puntos especiales: el zorro (ganar el As de diamantes del rival), el doppelkopf (una baza de 40 puntos o más) y Carlitos (ganar la última baza con la J de tréboles).',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Si tu pareja va ganando la baza, cárgale puntos: un As o un 10. Guarda los triunfos altos para las bazas que valen.',
        'Anuncia solo con muchos triunfos altos: el anuncio dobla lo que está en juego.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego alemán de bazas de la familia del Schafkopf, con una baraja doble; su nombre significa «cabeza doble». Se juega sobre todo en el norte de Alemania.',
      ],
    },
  ],

  bezique: [
    {
      titulo: 'El objetivo',
      texto: [
        'Para dos jugadores, con dos barajas de piquet: 64 cartas, del 7 al As de cada palo, dos copias de cada una. El orden es A, 10, K, Q, J, 9, 8 y 7.',
        'Se suman puntos cantando combinaciones y ganando Ases y dieces en las bazas. Gana quien llega antes a 1.000 puntos.',
      ],
    },
    {
      titulo: 'El reparto y el triunfo',
      texto: [
        'Cada uno recibe 8 cartas y la siguiente se vuelve: su palo es el triunfo. Si es un 7, el que reparte suma 10. El resto forma el mazo.',
      ],
    },
    {
      titulo: 'Las bazas con mazo',
      texto: [
        'Mientras quede mazo puedes jugar cualquier carta: no hace falta seguir el palo. Gana el triunfo más alto o la carta más alta del palo de salida; si son iguales, gana la primera.',
        'Tras cada baza roba primero el que la ganó y después el otro. La última carta del mazo es para el ganador y la vuelta para el otro.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Los cantes',
      texto: [
        'Quien gana una baza puede cantar una combinación: matrimonio (K y Q del mismo palo) 20, o 40 si es de triunfo; bézique (Q de picas y J de diamantes) 40; doble bézique 500; cuatro J 40, cuatro Q 60, cuatro K 80 y cuatro A 100; escalera de triunfo (A, 10, K, Q y J) 250.',
        'Las cartas cantadas quedan boca arriba, pero siguen en tu mano. Cada cante necesita al menos una carta nueva, y una carta no vale dos veces para el mismo tipo de combinación.',
        'En vez de cantar, puedes declarar el 7 de triunfo (10) o cambiarlo por la carta vuelta (10).',
      ],
      ejemplo: 'cantes',
    },
    {
      titulo: 'Las últimas bazas',
      texto: [
        'Cuando se acaba el mazo se juegan las 8 últimas bazas, sin cantes: hay que seguir el palo y ganar si se puede; si no tienes el palo, fallar con triunfo. La última baza vale 10.',
        'Al acabar la mano, cada As y cada 10 ganado en las bazas vale 10 (las brisques).',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Guarda los K, las Q, la Q de picas y la J de diamantes: con ellos se canta. Gana bazas para poder cantar.',
        'No regales Ases ni dieces mientras quede mazo: guárdalos para las últimas bazas.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego francés del siglo XIX que se puso de moda en Inglaterra hacia 1860; se dice que Winston Churchill era muy aficionado. Se juega con dos barajas cortas y es el antepasado del Pinochle.',
      ],
    },
  ],

  kingsCorner: [
    {
      titulo: 'El objetivo',
      texto: [
        'De 2 a 4 jugadores, cada uno por su cuenta, con la baraja francesa de 52. Gana quien se queda antes sin cartas.',
      ],
    },
    {
      titulo: 'La mesa',
      texto: [
        'Cada uno recibe 7 cartas. En el centro queda el mazo y, a su alrededor, 4 cartas boca arriba en cruz. Las 4 esquinas empiezan vacías.',
      ],
    },
    {
      titulo: 'Las pilas',
      texto: [
        'Sobre una carta se pone otra un punto más baja y del color contrario: un 7 rojo sobre un 8 negro, un 6 negro sobre ese 7… El As es la más baja y el K la más alta.',
        'Las esquinas solo se empiezan con un K. Un hueco de la cruz admite cualquier carta.',
      ],
      ejemplo: 'pilas',
    },
    {
      titulo: 'El turno',
      texto: [
        'Al empezar tu turno robas una carta del mazo. Después juegas todas las cartas que quieras y, cuando no quieras jugar más, pasas.',
        'También puedes mover una pila de la cruz entera sobre otra pila si su primera carta encaja; su sitio queda libre para cualquier carta. Toca la pila y después el destino.',
      ],
    },
    {
      titulo: 'El final',
      texto: [
        'Gana quien juega su última carta. Si el mazo se acaba y todos pasan seguidos sin jugar, gana quien tenga menos cartas.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Mueve pilas para abrir huecos: en un hueco puedes empezar una escalera con tus propias cartas.',
        'Guarda los K para las esquinas y no dejes huecos que le vengan bien a tu rival.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego americano del siglo XX, como un solitario en grupo, en el que los reyes se colocan en las esquinas y desde ellos se forman escaleras hacia abajo.',
      ],
    },
  ],

  pesca: [
    {
      titulo: 'El objetivo',
      texto: [
        'De 2 a 6 jugadores, cada uno por su cuenta, con la baraja francesa de 52. Hay que reunir cuartetos: las cuatro cartas de un mismo valor.',
        'Gana quien tenga más cuartetos cuando se hayan bajado los 13.',
      ],
    },
    {
      titulo: 'El reparto',
      texto: [
        'Con 2 o 3 jugadores se reparten 7 cartas a cada uno; con 4 a 6, 5. El resto forma el mar, boca abajo.',
      ],
    },
    {
      titulo: 'Pedir',
      texto: [
        'En tu turno pides a un rival todas las cartas de un valor del que tengas al menos una: toca el valor en tu mano y después al rival.',
        'Si tiene, te las da todas y vuelves a pedir. Si no, te dice «¡A pescar!» y robas una carta del mar: si es del valor que pediste, la enseñas y sigues; si no, le toca al de tu izquierda.',
      ],
      ejemplo: 'pedir',
    },
    {
      titulo: 'Cuartetos y cartas',
      texto: [
        'En cuanto reúnes las cuatro cartas de un valor, las bajas delante de ti.',
        'Si te quedas sin cartas, robas una del mar y sigues; si el mar está vacío, quedas fuera hasta el final.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Fíjate en lo que piden los demás: quien pide un valor lo tiene. Si luego te toca a ti, pídeselo.',
        'Quien dijo «¡A pescar!» no tenía ese valor; no se lo pidas hasta que vuelva a robar.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego infantil muy conocido, «Go Fish» en inglés, en el que se piden cartas a los demás para reunir cuatro iguales. Cuando no te las dan, «vas a pescar» al montón.',
      ],
    },
  ],

  bridge: [
    {
      titulo: 'El objetivo',
      texto: [
        'Cuatro jugadores en dos parejas: tu compañero se sienta enfrente. Se juega con la baraja francesa de 52 y cada uno recibe 13 cartas.',
        'Cada mano, las parejas pujan por un contrato y después se juegan las 13 bazas. Gana la pareja con más puntos al acabar el Chicago (4 manos por ciclo).',
      ],
    },
    {
      titulo: 'La subasta',
      texto: [
        'Empieza el repartidor. Cada puja dice cuántas bazas por encima de 6 se compromete a hacer tu pareja (de 1 a 7) y en qué denominación: ♣, ♦, ♥, ♠ o ST (sin triunfo), de menor a mayor.',
        'Cada puja tiene que ser más alta que la anterior: de más nivel, o del mismo nivel con una denominación mayor. También puedes pasar, doblar la puja del rival o redoblar si te doblan.',
        'La subasta acaba con tres pases seguidos tras una puja. Si pasan los cuatro, se reparte de nuevo.',
      ],
    },
    {
      titulo: 'El declarante y el muerto',
      texto: [
        'Juega el contrato el de la pareja ganadora que nombró primero su denominación: es el declarante. Sale el jugador a su izquierda.',
        'Tras la primera carta, el compañero del declarante pone su mano boca arriba: es el muerto. El declarante juega las cartas de las dos manos.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Hay que seguir el palo de salida si se puede; si no, se juega cualquier carta. Gana el triunfo más alto o, si no hay, la carta más alta del palo de salida (el As es la más alta).',
        'En sin triunfo no hay triunfos: siempre gana la carta más alta del palo de salida.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Los puntos',
      texto: [
        'Si cumples, cada baza del contrato vale 20 en ♣ y ♦, 30 en ♥ y ♠, y en sin triunfo 40 la primera y 30 las demás. Con 100 o más es manga: 300 de premio, o 500 si eres vulnerable; si no, es un parcial y vale 50.',
        'Los slams dan más: 500 o 750 el pequeño (nivel 6) y 1000 o 1500 el grande (nivel 7). Las bazas de más suman lo que vale una baza.',
        'Si no cumples, el rival suma 50 por cada baza que falte, o 100 si eres vulnerable. Doblar y redoblar multiplican los puntos y las multas.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Chicago y vulnerabilidad',
      texto: [
        'Cada ciclo tiene 4 manos: en la primera no es vulnerable nadie, en la segunda y la tercera la pareja del repartidor, y en la cuarta las dos.',
        'Ser vulnerable da más premio por las mangas y los slams, pero las multas también son mayores.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Cuenta tus puntos de honores: As 4, K 3, Q 2 y J 1. Con 12 o más puedes abrir; con 15–17 y una mano equilibrada, 1 ST.',
        'Entre los dos, 25 puntos suelen dar manga (3 ST o 4 en un mayor con 8 cartas entre los dos) y 33, pequeño slam.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Viene del Whist. El Bridge de contrato, el que se juega hoy, lo creó Harold Vanderbilt en 1925 durante un viaje en barco. Es el juego de cartas con más competiciones del mundo, con olimpiadas y campeonatos mundiales.',
      ],
    },
  ],

  skat: [
    {
      titulo: 'El objetivo',
      texto: [
        'Tres jugadores con 32 cartas de la baraja francesa, del 7 al As. En cada mano, uno juega solo (el solista) contra los otros dos.',
        'El solista suma el valor de su juego si gana y resta el doble si pierde. Tras las rondas elegidas, gana quien tiene más puntos.',
      ],
    },
    {
      titulo: 'La subasta',
      texto: [
        'Cada uno recibe 10 cartas y quedan 2 boca abajo: el Skat. El de la izquierda del repartidor es Vorhand, el siguiente Mittelhand y el repartidor Hinterhand.',
        'Mittelhand puja a Vorhand (18, 20, 22, 23, 24, 27…) y Vorhand responde «sí» o pasa. El que queda se enfrenta a Hinterhand. Quien gana es el solista.',
        'Si nadie puja, Vorhand puede jugar con 18 o pasar, y se reparte de nuevo.',
      ],
    },
    {
      titulo: 'El Skat y el juego',
      texto: [
        'El solista puede tomar el Skat y descartarse de 2 cartas, o jugar de mano sin mirarlo. Los puntos del Skat son suyos.',
        'Después elige el juego: un palo de triunfo, Grand (solo las J son triunfo) o Nulo (no hacer ninguna baza). Jugando de mano puede anunciar schneider, schwarz u ouvert.',
      ],
    },
    {
      titulo: 'Las cartas y las bazas',
      texto: [
        'Las cuatro J son los triunfos más altos: J♣, J♠, J♥ y J♦. Después van el As, el 10, el K, la Q, el 9, el 8 y el 7. Las J cuentan como triunfo, no como su palo.',
        'Hay que seguir el palo de salida si se puede, pero no hay obligación de fallar. Las cartas valen As 11, 10 10, K 4, Q 3 y J 2: 120 en total.',
        'En Nulo no hay triunfo y el orden es A, K, Q, J, 10, 9, 8 y 7.',
      ],
      ejemplos: ['jotas', 'baza'],
    },
    {
      titulo: 'Ganar y el valor del juego',
      texto: [
        'El solista gana con 61 puntos o más. Si el perdedor hace 30 o menos es schneider, y si no hace ninguna baza, schwarz.',
        'El valor es la base (♦ 9, ♥ 10, ♠ 11, ♣ 12, Grand 24) por el multiplicador: las J seguidas que tiene o le faltan desde la de tréboles, más 1 por el juego y 1 por mano, schneider, schwarz y cada anuncio. El Nulo vale 23, 35 de mano, 46 ouvert o 59 ouvert de mano.',
        'Si el juego vale menos de lo pujado, el solista pierde.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Puja con J y un palo largo, o con varias J y Ases para un Grand. Calcula el valor antes de seguir subiendo.',
        'Como defensor, si tu compañero va ganando la baza y juegas el último, échale tus cartas de más puntos.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Nació en Altenburg, en Alemania, hacia 1810, y es el juego nacional alemán; en Altenburg hay incluso una fuente dedicada a él. Su nombre viene del italiano «scartare», descartar, por las dos cartas que se apartan.',
      ],
    },
  ],

  sixtySix: [
    {
      titulo: 'El objetivo',
      texto: [
        'El clásico alemán para dos del que nació el Schnapsen. Se juega con 24 cartas: As, 10, K, Q, J y 9 de cada palo, que valen 11, 10, 4, 3, 2 y 0.',
        'Gana la mano quien llega a 66 puntos con sus bazas y sus cantes, y la partida quien suma 7 puntos de partida.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'El reparto y las bazas',
      texto: [
        'Cada uno recibe 6 cartas y la siguiente se pone boca arriba: su palo es el triunfo. Mientras haya mazo puedes jugar cualquier carta, y tras cada baza roba primero el que la ganó.',
        'Si tienes el 9 del triunfo, al salir puedes cambiarlo por la carta vuelta.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Cantes y cerrar',
      texto: [
        'Al salir, si tienes el K y la Q de un palo puedes cantarlos: 20 puntos, o 40 en el triunfo, y sales con uno de los dos. Los cantes cuentan cuando ya tienes alguna baza.',
        'También puedes cerrar el mazo: desde entonces hay que seguir el palo, ganar si se puede y fallar si no se tiene, y tienes que llegar a 66.',
      ],
    },
    {
      titulo: 'Diez de últimas',
      texto: [
        'Si el mazo se acaba sin cerrarse, las reglas también se vuelven estrictas, y quien gana la última baza suma 10 puntos más.',
      ],
    },
    {
      titulo: 'Los puntos de partida',
      texto: [
        'El ganador de la mano se apunta 1 punto, 2 si el otro no llegó a 33 y 3 si no hizo ninguna baza. Si quien cerró no llega a 66, el otro se apunta 2 (o 3).',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Los nueves no valen nada: úsalos para perder bazas sin regalar puntos.',
        'Guarda los Ases y los dieces para cuando se cierre el mazo, y cierra cuando sepas que llegas a 66.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego alemán muy antiguo; se cuenta que nació en Paderborn en el siglo XVII. Se llama así porque gana la mano quien llega a 66 puntos, y de él vienen el Schnapsen y otros juegos de Europa central.',
      ],
    },
  ],

  schnapsen: [
    {
      titulo: 'El objetivo',
      texto: [
        'Un juego de bazas para dos con 20 cartas de la baraja francesa: As, 10, K, Q y J de cada palo. Gana la mano quien llega antes a 66 puntos.',
        'Cada mano da 1, 2 o 3 puntos de partida, y gana la partida quien llega antes a 7.',
      ],
    },
    {
      titulo: 'Las cartas',
      texto: [
        'El orden es As (11 puntos), 10 (10), K (4), Q (3) y J (2). La carta vuelta, boca arriba bajo el mazo, marca el triunfo.',
        'La baza la gana el triunfo más alto o, si no hay, la más alta del palo de salida. Tras cada baza roba primero quien la ganó.',
      ],
      ejemplos: ['valores', 'baza'],
    },
    {
      titulo: 'Con el mazo abierto',
      texto: [
        'Mientras quedan cartas en el mazo se puede jugar cualquier carta, sin seguir el palo.',
        'Al salir, si tienes la J del triunfo puedes cambiarla por la carta vuelta.',
        'Al salir, si tienes el K y la Q de un palo puedes cantarlos: 20 puntos, o 40 en el triunfo. Después sales con uno de los dos. Los puntos del cante cuentan cuando hayas ganado alguna baza.',
      ],
      ejemplo: 'cante',
    },
    {
      titulo: 'Cerrar el mazo',
      texto: [
        'Al salir puedes cerrar el mazo: ya no se roba y se juega como cuando el mazo se acaba, con reglas estrictas.',
        'Con reglas estrictas hay que seguir el palo y ganar la baza si se puede; sin el palo, hay que fallar con triunfo.',
        'Si cierras, tienes que llegar a 66. Si no lo consigues, gana la mano el rival.',
      ],
    },
    {
      titulo: 'Los puntos de partida',
      texto: [
        'Quien gana la mano se apunta 3 si el rival no hizo ninguna baza, 2 si hizo menos de 33 puntos y 1 si no.',
        'Si nadie llega a 66 con el mazo agotado, gana quien hace la última baza. Si quien cerró no llega, el rival se apunta 2, o 3 si no tenía bazas al cerrar.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Con el mazo abierto, sal con cartas bajas y guarda los triunfos y las parejas para cantar.',
        'Cierra el mazo cuando tengas los 66 casi asegurados, sobre todo si el rival aún no ha hecho bazas.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es el juego clásico de Austria y de los países del antiguo Imperio austrohúngaro, de la familia del Sesenta y seis. Su nombre viene de «Schnaps», el aguardiente: se jugaba por una copa.',
      ],
    },
  ],

  belote: [
    {
      titulo: 'El objetivo',
      texto: [
        'Cuatro jugadores en dos parejas: tu compañero se sienta enfrente. Se juega con 32 cartas de la baraja francesa, del 7 al As, y se trata de hacer con tu pareja más puntos que la otra en las bazas.',
        'Gana la pareja que tiene más puntos al terminar una mano en la que alguna llega a 501.',
      ],
    },
    {
      titulo: 'Elegir el triunfo',
      texto: [
        'Cada uno recibe 5 cartas y se pone una boca arriba: la carta vuelta. Por turno, cada jugador puede tomarla, y su palo es el triunfo. Si todos pasan, hay una segunda vuelta para nombrar cualquier otro palo; si vuelven a pasar todos, se reparte de nuevo.',
        'Quien elige el triunfo se lleva la carta vuelta y 2 cartas más, y los demás 3: todos acaban con 8.',
      ],
    },
    {
      titulo: 'Las cartas',
      texto: [
        'En el triunfo mandan la J (20 puntos) y el 9 (14), y después el As (11), el 10 (10), el K (4), la Q (3), el 8 y el 7.',
        'En los demás palos el orden es As (11), 10 (10), K (4), Q (3), J (2), 9, 8 y 7. Las cartas suman 152 puntos, y la última baza vale 10 más.',
      ],
      ejemplo: 'triunfo',
    },
    {
      titulo: 'Jugar las bazas',
      texto: [
        'Hay que seguir el palo de salida. Si se sale de triunfo, hay que montar: jugar un triunfo más alto si se tiene.',
        'Si no tienes el palo, tienes que fallar con un triunfo (montando si ya hay otro), salvo que la baza la vaya ganando tu compañero.',
        'Si tienes el K y la Q del triunfo, al jugarlos dices «Belote» y «Rebelote» y tu pareja suma 20.',
      ],
      ejemplos: ['baza', 'belote'],
    },
    {
      titulo: 'Los puntos',
      texto: [
        'La pareja que eligió el triunfo tiene que hacer al menos tantos puntos como la otra. Si lo consigue, cada pareja se apunta los suyos.',
        'Si no, está dentro: los rivales se apuntan los 162. Si una pareja hace las 8 bazas, es capot y se apunta 252.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Toma con la J o el 9 del triunfo y al menos dos triunfos más. Los Ases de otros palos ayudan mucho.',
        'Cuando la baza ya es de tu compañero y juegas el último, échale tus cartas de más valor.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es el juego de cartas más popular de Francia, conocido desde principios del siglo XX. Viene de juegos de bazas de los Países Bajos, como el Klaverjas, en los que la J y el 9 de triunfo son las cartas más fuertes.',
      ],
    },
  ],

  cribbage: [
    {
      titulo: 'El objetivo',
      texto: [
        'Dos jugadores con la baraja francesa. Se suman puntos al jugar las cartas y al contar la mano, y gana el primero que llega a 121, aunque sea a mitad de mano.',
        'Cada uno recibe 6 cartas y echa 2 al crib, una mano extra que cuenta para el que reparte. Después se descubre el starter, que cuenta para todas las manos; si es una J, el que reparte suma 2.',
      ],
    },
    {
      titulo: 'Jugar las cartas',
      texto: [
        'Por turnos, cada uno juega una carta y se suma su valor (el As 1, las figuras 10) sin pasar de 31. Sumas 2 si llegas a 15 o a 31, 2 por pareja con la carta anterior (6 por trío, 12 por póker) y 1 por carta si las últimas forman una escalera de 3 o más, aunque estén desordenadas.',
        'Si no te cabe ninguna carta, dices «go» y el otro sigue mientras pueda; el último en jugar suma 1. La cuenta vuelve a 0, y la última carta de la mano también suma 1.',
      ],
      ejemplo: 'jugar',
    },
    {
      titulo: 'El recuento',
      texto: [
        'Al acabar se cuentan, con el starter: primero la mano del que no reparte, después la del que reparte y al final su crib. Cada combinación que suma 15 vale 2; cada pareja, 2; cada escalera, 1 por carta; el color, 4 (5 con el starter; en el crib, solo 5), y la J del palo del starter, 1.',
      ],
      ejemplo: 'recuento',
    },
    {
      titulo: 'Consejos',
      texto: [
        'Guarda los cincos y las parejas, y si el crib es del otro, no le eches cincos ni cartas que sumen 15.',
        'Al jugar, evita dejar la cuenta en 5 o en 21: un 10 del otro le da 15 o 31.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Se atribuye al poeta inglés John Suckling, hacia 1630, a partir de un juego más antiguo llamado «Noddy». Se apunta con clavijas en un tablero agujereado, y fue muy popular entre los marineros.',
      ],
    },
  ],

  bigTwo: [
    {
      titulo: 'El objetivo',
      texto: [
        'Cuatro jugadores, cada uno por su cuenta, con la baraja francesa entera: 13 cartas cada uno. Hay que quedarse sin cartas antes que nadie.',
        'Al acabar cada mano, los demás suman un punto por cada carta que les queda (el doble con 10 o más, el triple con 13). Cuando alguien llega a 50, gana quien menos puntos tiene.',
      ],
    },
    {
      titulo: 'El orden',
      texto: [
        'De menor a mayor: 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K, A y 2. A igual número desempata el palo: ♦, ♣, ♥ y ♠, de menor a mayor.',
      ],
      ejemplo: 'orden',
    },
    {
      titulo: 'Las jugadas',
      texto: [
        'Puedes soltar una carta, una pareja, un trío o una jugada de 5. Las de 5, de menor a mayor: escalera (5 números seguidos, sin dar la vuelta), color (5 del mismo palo), full (trío y pareja), póker (cuatro iguales y otra) y escalera de color.',
        'Una jugada solo se supera con otra del mismo número de cartas y más alta.',
      ],
      ejemplo: 'jugadas',
    },
    {
      titulo: 'Las rondas',
      texto: [
        'Empieza quien tiene el 3♦, y su primera jugada tiene que llevarlo. Por turno, cada uno supera la jugada de la mesa o pasa; pasar no impide jugar después.',
        'Cuando los otros tres pasan seguidos, quien hizo la última jugada sale con lo que quiera.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Suelta pronto tus cartas bajas en parejas o jugadas de 5, y guarda los 2 para recuperar la salida cuando haga falta.',
        'Si a un rival le quedan pocas cartas, no le dejes salir con sueltas: juega fuerte.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Nació en el sur de China a mediados del siglo XX y es muy popular en Hong Kong, Taiwán y el sudeste asiático. Se llama así porque el 2 es la carta más alta.',
      ],
    },
  ],

  euchre: [
    {
      titulo: 'El objetivo',
      texto: [
        'Cuatro jugadores en dos parejas: tu compañero se sienta enfrente. Se juega con 24 cartas de la baraja francesa, del 9 al As, y se trata de hacer al menos 3 de las 5 bazas de cada mano.',
        'Gana la pareja que llega antes a 10 puntos.',
      ],
    },
    {
      titulo: 'Elegir el triunfo',
      texto: [
        'Cada uno recibe 5 cartas y se pone una boca arriba: la carta vuelta. Por turno, cada jugador puede pedir su palo como triunfo; si alguien lo pide, el repartidor se queda la carta vuelta y se descarta de otra.',
        'Si todos pasan, hay una segunda vuelta para nombrar cualquier otro palo. Si vuelven a pasar todos, se reparte de nuevo. Quien elige el triunfo puede jugar solo: su compañero deja la mano.',
      ],
    },
    {
      titulo: 'Las jotas',
      texto: [
        'La J del triunfo es la carta más alta. La segunda es la J del otro palo del mismo color, que pasa a ser del triunfo: con corazones de triunfo, la J de diamantes es un corazón. Después van el As, el K, la Q, el 10 y el 9.',
        'Hay que seguir el palo de salida si se puede, y la baza la gana el triunfo más alto o la carta más alta del palo de salida.',
      ],
      ejemplos: ['jotas', 'baza'],
    },
    {
      titulo: 'Los puntos',
      texto: [
        'Si la pareja que eligió el triunfo hace 3 o 4 bazas, gana 1 punto; si hace las 5, 2 puntos, o 4 si jugaba solo.',
        'Si hace menos de 3, es un euchre: los rivales ganan 2 puntos.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Pide con las dos jotas o con tres triunfos buenos. Si el repartidor es rival, recuerda que la carta vuelta se la queda él.',
        'Si tu compañero eligió el triunfo, no gastes tus triunfos en bazas que ya lleva él.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Se cree que llegó a Estados Unidos con inmigrantes alemanes, desde un juego de Alsacia, y en el siglo XIX fue de los juegos más populares del país. Para jugarlo se añadió a la baraja una carta especial, y de ahí nació el comodín.',
      ],
    },
  ],

  durak: [
    {
      titulo: 'El objetivo',
      texto: [
        'De 2 a 6 jugadores, cada uno por su cuenta, con una baraja francesa de 36 cartas: del 6 al As, y el As es la más alta. Hay que quedarse sin cartas: el último que se queda con ellas es el durak, el tonto, y pierde.',
        'Cada uno recibe 6 cartas. La última del mazo se pone boca arriba debajo de él y marca el triunfo.',
      ],
    },
    {
      titulo: 'Atacar y defender',
      texto: [
        'Empieza quien tiene el triunfo más bajo, atacando al de su izquierda con una carta cualquiera. El defensor tiene que ganarla con una más alta del mismo palo o con un triunfo, o llevarse las cartas de la mesa.',
        'Cuando ha ganado todo lo que hay, los demás pueden echar más cartas de un número que ya esté en la mesa, empezando por el atacante. Como mucho hay 6 ataques por ronda.',
      ],
      ejemplos: ['defensa', 'triunfo'],
    },
    {
      titulo: 'Fin de la ronda',
      texto: [
        'Si el defensor lo gana todo, las cartas van al descarte y él ataca después. Si se las lleva, pierde su turno de atacar.',
        'Después todos roban hasta tener 6, el defensor el último. Con el mazo vacío, quien se queda sin cartas sale y ya está a salvo.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Guarda los triunfos para el final: con el mazo vacío deciden la partida.',
        'Ataca con números que tengas repetidos, para echar después la pareja. A veces conviene llevarse cartas bajas al principio en vez de gastar un triunfo alto.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es el juego de cartas más popular de Rusia, extendido por toda la antigua Unión Soviética. «Durak» significa «tonto»: no hay ganador, sino un perdedor, el último que se queda con cartas.',
      ],
    },
  ],

  casino: [
    {
      titulo: 'El objetivo',
      texto: [
        'De 2 a 4 jugadores con la baraja francesa de 52 cartas; con 4 se puede jugar en parejas. Se trata de recoger cartas de la mesa, sobre todo las que dan puntos.',
        'Cada uno recibe 4 cartas y se ponen 4 boca arriba en la mesa. Cuando todos se quedan sin cartas, se reparten otras 4 hasta acabar el mazo. Gana quien llega antes a 21 puntos.',
      ],
    },
    {
      titulo: 'Recoger',
      texto: [
        'En tu turno juegas una carta. El As vale 1 y del 2 al 10, su número. Con ella recoges las cartas iguales de la mesa, las combinaciones que suman su valor (un 8 recoge un 5 con un 3) y las construcciones de ese valor.',
        'Las figuras (J, Q y K) solo recogen otra igual. Si al recoger dejas la mesa vacía, haces barrida.',
      ],
      ejemplo: 'captura',
    },
    {
      titulo: 'Construir',
      texto: [
        'También puedes juntar tu carta con cartas de la mesa en un montón con un valor, si tienes en la mano otra carta de ese valor para recogerlo después: con un 3 sobre un 5, teniendo un 8, construyes un 8.',
        'Puedes subir una construcción, también la de un rival (un 2 sobre un 6 la sube a 8), o hacerla múltiple añadiéndole cartas que sumen lo mismo; una múltiple ya no se sube. Mientras tengas una construcción en la mesa, no puedes dejar cartas sin más.',
      ],
    },
    {
      titulo: 'Los puntos',
      texto: [
        'Al acabar la mano, lo que queda en la mesa es del último que recogió. Más cartas: 3 puntos. Más picas: 1. El 10 de diamantes (Big Casino): 2. El 2 de picas (Little Casino): 1. Cada As: 1. Cada barrida: 1.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Construye para asegurarte cartas que nadie más puede llevarse, pero vigila: un rival puede subir tu construcción y quitártela.',
        'No dejes en la mesa Ases, picas ni los dos Casinos si puedes evitarlo.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego de captura que ya se jugaba en Inglaterra a finales del siglo XVIII, pariente de la Escoba y de la Scopa. Se cree que su nombre viene del italiano «casino», que era una casa pequeña o un club, y no de las salas de juego.',
      ],
    },
  ],

  sevens: [
    {
      titulo: 'El objetivo',
      texto: [
        'De 3 a 6 jugadores, cada uno por su cuenta, con la baraja francesa de 52 cartas. Hay que quedarse sin cartas antes que nadie.',
        'Al acabar cada mano, los demás suman un punto por cada carta que les queda. Cuando alguien llega a 50, gana quien menos puntos tiene.',
      ],
    },
    {
      titulo: 'Las escaleras',
      texto: [
        'Abre la mano quien tiene el 7 de diamantes. Cada palo forma en la mesa una escalera que empieza por su 7.',
        'Puedes poner el 7 de un palo que aún no está, o alargar una escalera con la carta siguiente: hacia arriba hasta la K y hacia abajo hasta el As.',
      ],
      ejemplo: 'escalera',
    },
    {
      titulo: 'Jugar o pasar',
      texto: ['Si puedes jugar, tienes que hacerlo. Si no tienes ninguna carta que encaje, pasas.'],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Guarda las cartas que abren camino a los rivales y juega primero las que te acercan otras tuyas.',
        'Los sietes de palos donde tienes pocas cartas pueden esperar: abrirlos ayuda a los demás.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es la versión inglesa del juego de colocar las cartas en filas a partir de los sietes, como el Cinquillo español. También se le llama «Fan Tan» o «Domino».',
      ],
    },
  ],

  whist: [
    {
      titulo: 'El objetivo',
      texto: [
        'Cuatro jugadores en dos parejas: tu compañero se sienta enfrente. Se juega con la baraja francesa de 52 cartas y se trata de hacer bazas.',
        'La partida se juega al mejor de tres juegos, y cada juego se gana al llegar a 5 puntos.',
      ],
    },
    {
      titulo: 'El triunfo',
      texto: [
        'Cada jugador recibe 13 cartas. La última es para el repartidor y se enseña: su palo es el triunfo de la mano.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Sale el jugador a la izquierda del repartidor. Hay que seguir el palo de salida si se puede; si no, se juega cualquier carta.',
        'Gana la baza el triunfo más alto o, si no hay triunfos, la carta más alta del palo de salida (el As es la más alta). Quien la gana sale en la siguiente.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Los puntos',
      texto: [
        'Al acabar la mano, la pareja que ha hecho más de 6 bazas suma 1 punto por cada baza de más: con 9 bazas, 3 puntos.',
        'La primera pareja que llega a 5 gana el juego; los puntos que sobren se pierden y el juego siguiente empieza de 0.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Si tu compañero ya gana la baza, no se la quites: juega una carta baja.',
        'Sal de tu palo más largo y guarda los triunfos para fallar las cartas buenas de los rivales.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es el gran juego de bazas inglés de los siglos XVIII y XIX, y de él vienen el Bridge y las Picas. Edmond Hoyle escribió su famoso tratado sobre el Whist en 1742. Se cree que su nombre viene de «¡whist!», «¡silencio!», porque se jugaba callado.',
      ],
    },
  ],

  canasta: [
    {
      titulo: 'El objetivo',
      texto: [
        'Cuatro jugadores en dos parejas, con dos barajas francesas y cuatro jokers. Se juega a 5.000 puntos: la pareja que llega primero gana.',
        'Los puntos se ganan bajando combinaciones de cartas del mismo valor, y sobre todo canastas: combinaciones de siete cartas.',
      ],
    },
    {
      titulo: 'El turno',
      texto: [
        'Roba una carta del mazo o llévate el pozo entero. Después baja combinaciones o añade cartas a las de tu pareja, y termina descartando una carta.',
        'Una combinación tiene 3 o más cartas del mismo valor, al menos dos naturales y como mucho tres comodines (jokers y doses). Una canasta de siete sin comodines es limpia (500) y con comodines, sucia (300).',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'La primera bajada',
      texto: [
        'La primera vez que tu pareja baja en cada mano, lo que bajes en ese turno tiene que sumar un mínimo: 50 al empezar, 90 desde 1.500 y 120 desde 3.000 (15 si vais en negativo).',
        'Mientras no llegues al mínimo puedes deshacer lo que has bajado.',
      ],
    },
    {
      titulo: 'El pozo',
      texto: [
        'Para llevarte el pozo tienes que bajar en el momento la carta de arriba con cartas de tu mano. Si está congelado (tiene un comodín, o tu pareja aún no ha bajado), necesitas dos naturales de ese valor.',
        'Con un 3 negro o un comodín arriba no se puede tomar: descartar un 3 negro tapa el pozo para el siguiente.',
      ],
      ejemplo: 'pozo',
    },
    {
      titulo: 'Los treses rojos y cerrar',
      texto: [
        'Los treses rojos se bajan solos y valen 100 (800 los cuatro), a favor si tu pareja ha bajado y en contra si no.',
        'Para quedarte sin cartas y cerrar, tu pareja necesita al menos una canasta. Cerrar vale 100. Al final, lo que queda en la mano resta.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'El pozo grande vale mucho: guarda parejas para poder llevártelo, y congélalo con un comodín si los rivales lo van a tomar.',
        'No descartes cartas del valor de las combinaciones de los rivales.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Nació en Uruguay en los años 40, se cree que en Montevideo, y su nombre es «cesta» en español. Llegó a Estados Unidos y a Europa hacia 1950, donde fue una auténtica moda.',
      ],
    },
  ],

  culo: [
    {
      titulo: 'El objetivo',
      texto: [
        'De 3 a 6 jugadores, cada uno por su cuenta, con la baraja española de 40 cartas. En cada mano hay que quedarse sin cartas antes que los demás.',
        'La partida dura 5 manos. Cada puesto da puntos: el último 0, el penúltimo 1, y así hasta el primero. Gana quien más puntos suma.',
      ],
    },
    {
      titulo: 'Las cartas',
      texto: ['De menor a mayor: 3, 4, 5, 6, 7, sota, caballo, rey, As y 2. Los palos no cuentan.'],
      ejemplo: 'orden',
    },
    {
      titulo: 'Las rondas',
      texto: [
        'Quien abre juega de 1 a 4 cartas del mismo valor. Los siguientes tienen que jugar el mismo número de cartas de un valor más alto, o pasar.',
        'Pasar no te saca de la ronda: si te vuelve a tocar, puedes jugar. Cuando todos los demás pasan, la ronda se limpia y abre quien jugó el último.',
        'Los doses cortan: limpian la ronda al instante y vuelve a abrir quien los jugó.',
        'En la primera mano abre quien tiene el 3 de oros; en las siguientes, el culo.',
      ],
      ejemplo: 'ronda',
    },
    {
      titulo: 'Los cargos y el intercambio',
      texto: [
        'El primero en quedarse sin cartas es el presidente y el último el culo. Con 4 o más, el segundo es el vicepresidente y el penúltimo el viceculo.',
        'Desde la segunda mano, el culo da sus 2 mejores cartas al presidente, que le devuelve 2 a su elección. El viceculo da su mejor carta al vicepresidente, que le devuelve 1.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Quítate pronto las cartas bajas, mejor por parejas o tríos, y no rompas los grupos si puedes evitarlo.',
        'Guarda los doses para el final: cortar y abrir con tus últimas cartas es la forma más segura de salir.',
        'Si eres presidente, devuelve las cartas sueltas más bajas.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego de deshacerse de las cartas muy extendido en reuniones, con nombres distintos en cada país: «President» en Francia o «Daifugō» en Japón. Quien acaba primero manda en la siguiente mano, y quien acaba el último es el «culo», que tiene que darle sus mejores cartas.',
      ],
    },
  ],

  holdem: [
    {
      titulo: 'El objetivo',
      texto: [
        'Un torneo de póker de 2 a 6 jugadores. Cada uno empieza con 100 fichas; quien se queda sin ellas queda eliminado, y gana el último que queda.',
        'Las ciegas empiezan en 1/2 y suben cada 10 manos.',
      ],
    },
    {
      titulo: 'La mano',
      texto: [
        'Cada jugador recibe dos cartas tapadas. Hay cuatro rondas de apuestas: antes del flop, con el flop (tres cartas comunes), con el turn (una más) y con el river (la quinta).',
        'En tu turno puedes retirarte, pasar si no hay nada que igualar, igualar o subir. Sin límite: puedes subir lo que quieras, hasta todas tus fichas (all-in). La subida mínima es la última subida de la ronda.',
      ],
    },
    {
      titulo: 'El showdown',
      texto: [
        'Si todos se retiran menos uno, ese se lleva el bote. Si no, se enseñan las cartas y gana la mejor mano de cinco cartas entre tus dos y las cinco comunes.',
        'Si alguien va all-in, lo que los demás apuestan por encima va a un bote aparte que solo pueden ganar ellos.',
      ],
    },
    {
      titulo: 'Las manos',
      texto: [
        'Gana la mano más alta de las nueve del ejemplo. El As puede ir alto o bajo en una escalera (A-2-3-4-5). Con la misma mano, gana la de cartas más altas.',
      ],
      ejemplo: 'manos',
    },
    {
      titulo: 'Consejos',
      texto: [
        'Juega pocas manos antes del flop y apuesta fuerte las buenas.',
        'Fíjate en lo que te cuesta igualar frente a lo que hay en el bote: si es caro y tu mano es floja, retírate.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Se cree que nació en Robstown, Texas, a principios del siglo XX, y llegó a Las Vegas en los años 60. Desde que se televisaron los torneos y llegó el póquer en línea, a principios de este siglo, es la forma de póquer más jugada del mundo.',
      ],
    },
  ],

  pokerCinco: [
    {
      titulo: 'El objetivo',
      texto: [
        'Un torneo de póker de 2 a 6 jugadores. Cada uno empieza con 100 fichas; quien se queda sin ellas queda eliminado, y gana el último que queda.',
        'Las ciegas empiezan en 1/2 y suben cada 10 manos, como en el Texas Hold’em.',
      ],
    },
    {
      titulo: 'La mano',
      texto: [
        'Cada jugador recibe cinco cartas tapadas y hay una ronda de apuestas: habla primero el siguiente a la ciega grande.',
        'En tu turno puedes retirarte, pasar si no hay nada que igualar, igualar o subir. Sin límite: puedes subir lo que quieras, hasta todas tus fichas (all-in).',
      ],
    },
    {
      titulo: 'El descarte',
      texto: [
        'Después, empezando por el siguiente al botón, cada uno cambia de 0 a 3 cartas, o 4 si se queda con un As y lo enseña. Todos ven cuántas cambia cada uno: quien no cambia ninguna va «servido».',
        'Luego hay otra ronda de apuestas, en la que habla primero el siguiente al botón.',
      ],
      ejemplo: 'descarte',
    },
    {
      titulo: 'El showdown y las manos',
      texto: [
        'Si todos se retiran menos uno, ese se lleva el bote. Si no, se enseñan las cartas y gana la mejor mano de las nueve del ejemplo.',
        'Si alguien va all-in, lo que los demás apuestan por encima va a un bote aparte que solo pueden ganar ellos.',
      ],
      ejemplo: 'manos',
    },
    {
      titulo: 'Consejos',
      texto: [
        'Con una pareja, cambia tres; con doble pareja, una; con un trío, dos. Con cuatro cartas de color, cambia la otra.',
        'Fíjate en lo que cambian los demás: quien cambia tres suele tener una pareja, y quien va servido, una jugada hecha o un farol.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'El póquer nació en Nueva Orleans a principios del siglo XIX, a partir de juegos de apuestas europeos, y se extendió río arriba por el Misisipi en los barcos de vapor. El póquer cerrado de cinco cartas es la forma clásica, la de las películas del Oeste.',
      ],
    },
  ],

  rummy500: [
    {
      titulo: 'El objetivo',
      texto: [
        'De 2 a 4 jugadores, cada uno por su cuenta, con la baraja francesa. Se reparten 13 cartas a cada uno con 2 jugadores y 7 con 3 o 4.',
        'Gana quien más puntos tenga cuando alguien llega a 500.',
      ],
    },
    {
      titulo: 'Combinaciones',
      texto: [
        'Grupos de 3 o 4 cartas del mismo número, o escaleras de 3 o más cartas seguidas del mismo palo. El As va abajo (A-2-3) o arriba (Q-K-A), pero no da la vuelta (K-A-2 no vale).',
        'Puedes añadir cartas a cualquier combinación de la mesa, también a las de los demás: la cuarta de un grupo o la que alarga una escalera. Cada carta cuenta para quien la pone.',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'El turno',
      texto: [
        'Roba la carta de arriba del mazo, o toma cualquier carta del descarte (que está abierto) con todas las que tiene encima. Si te llevas más de una, tienes que bajar o añadir enseguida la de más abajo.',
        'Después baja y añade lo que quieras y termina descartando una carta. La que tomas sola de arriba del descarte no la puedes soltar en el mismo turno.',
      ],
      ejemplo: 'descarte',
    },
    {
      titulo: 'Fin de la mano',
      texto: [
        'La mano termina cuando alguien descarta su última carta (siempre tiene que quedarte una para descartar) o cuando se acaba el mazo.',
        'Cada uno suma los puntos de lo que ha puesto en la mesa y resta los de lo que le queda en la mano. El As vale 15 (1 en A-2-3), las figuras 10 y el resto su número.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Baja pronto: lo que tengas en la mano cuando alguien cierre te resta.',
        'Mira el descarte entero: a veces compensa llevarse muchas cartas por una que te deja bajar.',
        'No sueltes cartas que encajen en la mesa: el siguiente se las apunta.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un Rummy americano del siglo XX en el que también se pueden añadir cartas a las combinaciones de los demás. Se llama así porque la partida acaba cuando alguien llega a 500 puntos.',
      ],
    },
  ],

  ginRummy: [
    {
      titulo: 'El objetivo',
      texto: [
        'Un duelo de dos con la baraja francesa. Cada uno tiene 10 cartas y quiere ligarlas en combinaciones para quedarse con pocos puntos sueltos.',
        'Gana la partida quien llega antes a 100 puntos.',
      ],
    },
    {
      titulo: 'Combinaciones',
      texto: [
        'Grupos de 3 o 4 cartas del mismo número, o escaleras de 3 o más cartas seguidas del mismo palo. El As va siempre abajo: A-2-3 vale, Q-K-A no.',
        'Las cartas sueltas suman puntos: el As 1, del 2 al 10 su número, y la J, la Q y la K 10.',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'El turno',
      texto: [
        'Al empezar cada mano, quien no reparte puede quedarse la carta descubierta o pasar; si pasa, puede quedársela el otro.',
        'Después, en tu turno robas una carta (del mazo o la de arriba del descarte) y descartas otra. La que tomas del descarte no la puedes soltar en el mismo turno, y el rival la ve.',
      ],
    },
    {
      titulo: 'Cerrar',
      texto: [
        'Si al descartar te quedan 10 puntos sueltos o menos, puedes cerrar. Con 0 es Gin.',
        'Al cerrar se destapan las dos manos. Si no es Gin, el rival coloca sus cartas sueltas en tus combinaciones (lo hace la máquina, lo mejor posible para él).',
      ],
      ejemplo: 'cerrar',
    },
    {
      titulo: 'Puntos',
      texto: [
        'Si tienes menos puntos sueltos que el rival, ganas la diferencia. Si él tiene los mismos o menos, es un undercut: gana él la diferencia más 25. Con Gin ganas sus puntos sueltos más 25.',
        'Si en el mazo quedan solo 2 cartas y se descarta sin cerrar, la mano es nula.',
        'Al final, cada mano ganada suma 25 y el ganador suma 100 más; si el rival no ganó ninguna mano, el ganador dobla su marcador.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Suelta pronto las figuras que no te sirven: pesan mucho si el rival cierra.',
        'Fíjate en lo que toma el rival del descarte, y no le sueltes cartas que le liguen.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Se cree que lo inventaron en Nueva York, en 1909, Elwood Baker y su hijo, a partir del Rummy. Se puso de moda en los años 30 y 40 entre las estrellas de Hollywood. El nombre sería un juego de palabras: la ginebra («gin») después del ron («rum»).',
      ],
    },
  ],

  blackjack: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja francesa contra la banca, que lleva la máquina. Cada jugador empieza con 100 fichas y gana quien más tenga al acabar las manos (jugando solo, si acabas con más de 100).',
        'En cada mano tienes que acercarte a 21 más que la banca, sin pasarte.',
      ],
    },
    {
      titulo: 'Valores',
      texto: [
        'Del 2 al 10, su número; la J, la Q y la K valen 10; el As vale 11 o 1, lo que más te convenga.',
        'Un As y una carta de 10 de entrada son un blackjack, la mejor mano: cobra 3 por cada 2 apostadas.',
      ],
      ejemplos: ['valores', 'blanda', 'blackjack'],
    },
    {
      titulo: 'La mano',
      texto: [
        'Primero apuestas de 2 a 20 fichas. Recibes dos cartas boca arriba; la banca, una a la vista y otra tapada.',
        'Puedes pedir carta las veces que quieras o plantarte. Con tus dos primeras cartas también puedes doblar (doblas la apuesta y recibes una sola carta más) o, si son del mismo valor, separarlas en dos manos.',
      ],
    },
    {
      titulo: 'La banca',
      texto: [
        'Cuando todos han jugado, la banca descubre su carta y pide mientras tenga 16 o menos; con 17 o más se planta.',
        'Si te pasas de 21 pierdes aunque la banca también se pase. Si empatas, recuperas tu apuesta.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Si la banca enseña un 2 al 6, es fácil que se pase: con 12 o más, plántate.',
        'Dobla con 11, y separa siempre los ases y los ochos.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Viene del Veintiuno («Vingt-et-un»), que ya se jugaba en Francia en el siglo XVIII. Se cuenta que algunos casinos de Estados Unidos pagaban un premio por tener el As y la J de picas, una J negra: de ahí el nombre. Es el juego de banca más jugado en los casinos.',
      ],
    },
  ],

  picas: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja francesa entre 4, en dos parejas: tu compañero es el de enfrente. Cada uno recibe 13 cartas.',
        'Antes de jugar, cada pareja se compromete a hacer un número de bazas. Gana la primera pareja que llega a 500 puntos.',
      ],
    },
    {
      titulo: 'Apostar',
      texto: [
        'Por turnos, cada uno dice cuántas bazas hará, de 1 a 13. El contrato de la pareja es la suma de las dos apuestas.',
        'También puedes decir Nil: que no harás ninguna baza. Si lo cumples, tu pareja suma 100; si no, resta 100.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Hay que seguir el palo de salida si se tiene; si no, puedes echar cualquier carta. Las picas son siempre triunfo: la pica más alta gana la baza, y si no hay picas, la más alta del palo de salida. El As es la carta más alta.',
        'No se puede salir de picas hasta que alguien haya echado una pica sobre otro palo («picas rotas»), salvo que solo te queden picas.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Puntos',
      texto: [
        'Si la pareja llega a su contrato, suma 10 por cada baza apostada y 1 por cada baza de más. Si no llega, resta 10 por cada baza apostada.',
        'Cada baza de más es un saco. Al juntar 10 sacos, la pareja pierde 100 puntos: no conviene pasarse.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Consejos',
      texto: [
        'Cuenta como bazas los ases, los reyes acompañados y las picas altas o largas.',
        'Si tu compañero dice Nil, intenta ganar tú las bazas que él podría llevarse.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Nació en Estados Unidos hacia 1930, de la familia del Whist y del Bridge, y se hizo muy popular entre los soldados durante la Segunda Guerra Mundial. Se llama así porque las picas son siempre el triunfo.',
      ],
    },
  ],

  ochoLoco: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja francesa, de 2 a 5 jugadores, cada uno por su cuenta. Se reparten 7 cartas con 2 jugadores y 5 con más, y se pone una boca arriba para empezar el descarte.',
        'Quien se queda antes sin cartas gana la mano. Se juegan manos hasta que alguien llega a 100 puntos.',
      ],
    },
    {
      titulo: 'Jugar',
      texto: [
        'En tu turno juegas una carta del palo que toca o del mismo número que la de arriba del descarte. Por ejemplo, sobre el 9 de corazones vale cualquier corazón o cualquier 9.',
        'El 8 se juega siempre, encima de cualquier carta, y eliges el palo que sigue.',
      ],
      ejemplo: 'jugar',
    },
    {
      titulo: 'Robar',
      texto: [
        'Si no tienes ninguna carta que case, robas una del mazo. Si la robada casa, puedes jugarla; si no, pasas.',
        'Cuando se acaba el mazo, se baraja el descarte (menos la de arriba) para hacer uno nuevo.',
      ],
    },
    {
      titulo: 'Cartas especiales (opción)',
      texto: [
        'Variante del Ocho americano (opción «Cartas especiales»): el 10 cambia el sentido del juego; el As obliga al siguiente a echar otro As o a robar 2; el 6, a echar otro 6 o a robar 1; el 7 hace que el siguiente pierda el turno.',
        'Tras un 9, quien no puede echar ninguna carta roba una y pierde el turno. Quien roba por un As o un 6 sigue jugando con normalidad, y la mesa te avisa de lo que tienes que hacer.',
      ],
    },
    {
      titulo: 'Puntos',
      texto: [
        'Quien se queda sin cartas se apunta lo que les queda a los demás: el 8 vale 50, las figuras 10, el As 1 y el resto su número.',
        'Si nadie puede jugar ni robar, la mano se bloquea y la gana quien tenga menos puntos en la mano.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Consejos',
      texto: [
        'Guarda los ochos para cuando no tengas otra cosa: te salvan de robar. Pero si alguien está a punto de quedarse sin cartas, un 8 en la mano son 50 puntos para él.',
        'Al elegir palo con un 8, elige el que más tienes.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Se popularizó en Estados Unidos a mediados del siglo XX, y de él vienen juegos comerciales como el UNO. Su nombre viene de los ochos, que se pueden echar siempre y cambian el palo. En Europa ya existían juegos parecidos, como el Mau-Mau alemán.',
      ],
    },
  ],

  mentiroso: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja francesa, de 3 a 6 jugadores, cada uno por su cuenta. Se reparten todas las cartas, y gana el primero que se queda sin ninguna.',
      ],
    },
    {
      titulo: 'Bajar cartas',
      texto: [
        'En cada turno toca un valor, en orden: Ases, doses, treses… hasta reyes, y vuelta a empezar. Bajas boca abajo de 1 a 4 cartas diciendo que son de ese valor.',
        'Puedes decir la verdad o mentir: nadie ve las cartas. Toca las cartas para marcarlas y pulsa «Bajar».',
      ],
      ejemplo: 'bajar',
    },
    {
      titulo: '¡Mentiroso!',
      texto: [
        'Antes de bajar, puedes decir «¡Mentiroso!» al jugador que acaba de bajar. Se descubren sus cartas: si alguna no era del valor que dijo, se lleva él todo el montón; si era verdad, te lo llevas tú.',
        'Después bajas tú, con el valor siguiente.',
      ],
    },
    {
      titulo: 'Ganar',
      texto: [
        'Cuando alguien baja sus últimas cartas, el siguiente decide: si le cree, gana. Si dice «¡Mentiroso!» y mentía, se lleva el montón y sigue jugando.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Fíjate en tus cartas: si tienes dos reyes y alguien dice que baja tres, miente seguro.',
        'Mentir con muchas cartas a la vez es arriesgado si el montón es grande: si te pillan, te lo llevas entero.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego de faroles muy extendido, que en inglés se llama «Cheat» o «I doubt it». Las cartas se dejan boca abajo y se puede mentir sobre lo que son. Es un juego de fiestas y reuniones, más de cara que de cálculo.',
      ],
    },
  ],

  cuatrola: [
    {
      titulo: 'El objetivo',
      texto: [
        'Es el Tresillo para 4 jugadores, con la baraja española de 40 cartas. Cada uno recibe 10. En cada mano, uno se compromete a hacer 6 bazas de 10: solo, o con un compañero que elige llamando a un rey.',
        'Se cobra en fichas. Todos empiezan con 0 y gana quien más tenga al acabar las manos (8 por defecto).',
      ],
    },
    {
      titulo: 'La subasta',
      texto: [
        'Empieza a hablar el siguiente al que reparte. En tu turno pasas, pujas «con rey» o pujas «solo», que vale más. Se puede subir de «con rey» a «solo», y quien pasa ya no vuelve a hablar.',
        'Gana quien hizo la última puja: es el jugador. Si pasan los cuatro, se reparte otra vez.',
      ],
    },
    {
      titulo: 'El triunfo y el rey',
      texto: [
        'El jugador elige el palo de triunfo. Si juega con rey, nombra un rey que no tenga: quien lo tenga es su compañero, pero nadie lo sabe hasta que lo juega. Los otros dos defienden juntos.',
      ],
    },
    {
      titulo: 'Los matadores',
      texto: [
        'Hay cartas que son siempre triunfo, aunque sean de otro palo: la espadilla (As de espadas), la malilla (el 7 del triunfo, o el 2 si es espadas o bastos), el basto (As de bastos) y, si el triunfo es oros o copas, el punto (su As). Son las más altas, en ese orden.',
        'Después van el Rey, el Caballo y la Sota del triunfo, y sus números. Ojo: en oros y copas los números van al revés, el 2 gana al 7, y el As va justo después de la Sota.',
      ],
      ejemplo: 'matadores',
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Sale el siguiente al que reparte. Hay que seguir el palo si puedes; si no, echas lo que quieras: no hay obligación de fallar ni de superar. Gana el triunfo más alto o, si no hay, la carta más alta del palo que salió.',
        'Los matadores tienen privilegio: si se sale de triunfo con una carta más baja que tu matador, no estás obligado a echarlo.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'El cobro',
      texto: [
        'El jugador (con su compañero) gana si hace 6 bazas o más. Con rey, si ganan, cada defensor paga 1 ficha a cada uno de la pareja; si pierden, solo paga el jugador: 2 a cada defensor. Solo, cobra o paga 2 a cada uno de los otros tres.',
        'Si un bando hace las 10 bazas, es bola y el cobro se dobla.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Cuenta tus matadores antes de pujar: con dos o tres y unos cuantos triunfos, ya puedes jugar con rey.',
        'Llama el rey del palo en que tienes menos cartas: tu compañero te ganará esas bazas.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego asturiano de bazas para cuatro, descendiente del Tresillo, que todavía se juega en bares y sidrerías de Asturias. Su nombre viene de que se juega entre cuatro.',
      ],
    },
  ],

  belleLucie: [
    {
      titulo: 'El objetivo',
      texto: [
        'Un solitario con la baraja francesa de 52. Hay que subir todas las cartas a las 4 fundaciones, una por palo, del As al K.',
      ],
    },
    {
      titulo: 'Los abanicos',
      texto: [
        'Las cartas se reparten boca arriba en 18 abanicos: 17 de 3 cartas y uno de 1. Solo se puede mover la carta de arriba de cada abanico.',
      ],
    },
    {
      titulo: 'Mover',
      texto: [
        'La carta de arriba de un abanico puede subir a su fundación si es la siguiente, o ir sobre la de arriba de otro abanico si es la siguiente más baja del mismo palo: el 6 de picas sobre el 7 de picas.',
        'Toca la carta y después el destino; tocándola dos veces sube a su fundación. Los abanicos vacíos no se rellenan.',
      ],
      ejemplo: 'mover',
    },
    {
      titulo: 'Rebarajes y merci',
      texto: [
        'Dos veces por partida puedes rebarajar: se recogen las cartas de los abanicos, se barajan y se reparten de nuevo de tres en tres.',
        'Después del último rebaraje tienes una merci: toca «Merci» y después una carta de debajo de un abanico para ponerla arriba.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Antes de mover, mira qué carta queda debajo: lo mejor es liberar un As o la siguiente de una fundación.',
        'Una carta del mismo palo encima de otra más baja la bloquea; rebaraja cuando ya no puedas deshacer esos nudos.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un solitario francés del siglo XIX, «La Belle Lucie» («la bella Lucía»), en el que las cartas se reparten en abanicos de tres. Por eso también se llama «Los abanicos».',
      ],
    },
  ],

  scorpion: [
    {
      titulo: 'El objetivo',
      texto: [
        'Con una baraja francesa, hay que formar en la mesa las cuatro escaleras, una por palo, de la K al As.',
      ],
    },
    {
      titulo: 'El reparto',
      texto: [
        'Hay 7 columnas de 7 cartas. En las 4 primeras, las 3 de abajo están tapadas. Las 3 cartas que sobran forman la reserva.',
      ],
    },
    {
      titulo: 'Mover',
      texto: [
        'Puedes mover cualquier carta descubierta, con todas las que tenga encima aunque estén desordenadas, sobre la siguiente de su palo: el 6 de picas sobre el 7 de picas.',
        'En una columna vacía solo puede ir una K, con lo que lleve encima. Cuando una carta tapada queda arriba, se descubre sola.',
      ],
      ejemplo: 'mover',
    },
    {
      titulo: 'La reserva',
      texto: [
        'Cuando quieras, toca la reserva para repartirla: pone una carta encima de cada una de las 3 primeras columnas. Solo se reparte una vez.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Lo primero es descubrir las cartas tapadas: busca los movimientos que las dejan arriba.',
        'Una columna vacía es valiosa: guárdala para una K que tenga debajo cartas que necesitas.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un solitario del siglo XIX, pariente del Spider, en el que también se forman escaleras de un mismo palo, pero con todas las cartas repartidas desde el principio. El origen de su nombre, «escorpión», no se conoce bien.',
      ],
    },
  ],

  cuarentaLadrones: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con dos barajas francesas. Hay que subir las 104 cartas a las 8 fundaciones: dos por palo, del As a la K.',
      ],
    },
    {
      titulo: 'Las columnas',
      texto: [
        'Al empezar hay 10 columnas de 4 cartas, todas a la vista. Sobre cada carta va la de un número menos y del mismo palo: el 7 de picas sobre el 8 de picas.',
        'En una columna vacía puede ir cualquier carta.',
      ],
      ejemplo: 'mover',
    },
    {
      titulo: 'Mover',
      texto: [
        'Se mueve una carta cada vez: la última de una columna o la de arriba del descarte.',
        'Para ahorrar pasos, puedes mover un grupo ordenado del mismo palo si podrías hacerlo carta a carta usando las columnas vacías: con una vacía, dos cartas; con dos, cuatro…',
      ],
    },
    {
      titulo: 'El mazo',
      texto: [
        'Toca el mazo para pasar una carta al descarte. El mazo solo se pasa una vez: cuando se acaba, no vuelve.',
        'Haz doble toque en una carta para subirla a una fundación. Si te atascas, pide una pista o deshaz movimientos.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Las columnas vacías valen oro: no las llenes con cualquier cosa.',
        'Antes de robar, mira si puedes mover algo: cada carta del mazo solo pasa una vez.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un solitario de dos barajas del siglo XIX, y de los más difíciles de ganar. Su nombre recuerda el cuento de Alí Babá y los cuarenta ladrones: son las cuarenta cartas que se reparten al empezar.',
      ],
    },
  ],

  canfield: [
    {
      titulo: 'El objetivo',
      texto: [
        'Subir las 52 cartas a las cuatro fundaciones, una por palo.',
        'Las fundaciones no empiezan por el As: la primera carta que sale va a una fundación y su número es la base de las cuatro. Después de la K va el As, hasta completar 13 cartas.',
      ],
      ejemplo: 'fundacion',
    },
    {
      titulo: 'La mesa',
      texto: [
        'Hay una reserva de 13 cartas, de la que solo ves la de arriba, cuatro columnas de una carta y el mazo.',
        'Cuando una columna se queda vacía, la llena enseguida la carta de arriba de la reserva. Si la reserva ya está vacía, puedes poner ahí la carta que quieras.',
      ],
    },
    {
      titulo: 'Mover',
      texto: [
        'En las columnas se construye bajando y alternando colores, también con vuelta: una K puede ir sobre un As. Puedes mover una carta o un tramo ordenado.',
        'La carta de arriba de la reserva y la del descarte se pueden jugar a las columnas y a las fundaciones. Haz doble toque en una carta para subirla directamente.',
      ],
      ejemplo: 'vuelta',
    },
    {
      titulo: 'El mazo',
      texto: [
        'Roba de 3 en 3 (o de 1 en 1, si lo eliges en las opciones) y vuelve a pasar el descarte al mazo cuantas veces quieras.',
        'Puedes deshacer, pedir una pista y, cuando no queda mazo, descarte ni reserva, autocompletar si todo puede subir.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Vacía la reserva cuanto antes: es lo que más cuesta del Canfield.',
        'Una columna vacía saca una carta de la reserva, así que a veces compensa vaciarla.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Lleva el nombre de Richard Canfield, dueño de un famoso casino de Saratoga, en Estados Unidos, a finales del siglo XIX. Se cuenta que vendía la baraja por 50 dólares y pagaba 5 por cada carta que el jugador subiera a las bases. En Inglaterra se conoce como «Demon».',
      ],
    },
  ],

  yukon: [
    {
      titulo: 'El objetivo',
      texto: [
        'Subir las 52 cartas a las cuatro fundaciones, una por palo, del As al Rey.',
        'No hay mazo: todas las cartas están repartidas en las 7 columnas desde el principio, muchas boca abajo.',
      ],
    },
    {
      titulo: 'Mover',
      texto: [
        'Puedes mover cualquier carta boca arriba junto con todas las que tiene encima, aunque no estén ordenadas.',
        'La carta que mueves tiene que ir sobre una de un valor más y de color contrario (un 9 negro sobre un 10 rojo). En el Solitario ruso, del mismo palo.',
        'Solo un Rey, con lo que tenga encima, puede ocupar una columna vacía.',
      ],
      ejemplo: 'mover',
    },
    {
      titulo: 'Fundaciones',
      texto: [
        'Sube a las fundaciones la última carta de una columna. Haz doble toque en una carta para subirla directamente.',
        'Al quedar boca abajo la última carta de una columna, se da la vuelta sola.',
      ],
    },
    {
      titulo: 'Ayudas',
      texto: [
        'Puedes deshacer, pedir una pista y, cuando todo está boca arriba y cada columna ordenada, autocompletar.',
        'Se guardan tu mejor tiempo y tus menos movimientos.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Destapa primero las columnas con más cartas boca abajo.',
        'No vacíes una columna si no tienes un Rey que poner en ella.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es pariente del Klondike y, como él, lleva el nombre de una región del noroeste de Canadá, la del Yukón. Se diferencia en que se pueden mover grupos de cartas aunque no estén ordenados. Aparece en libros de solitarios del siglo XX.',
      ],
    },
  ],

  tripeaks: [
    {
      titulo: 'El objetivo',
      texto: [
        'Hay tres picos de cartas en cuatro filas. Solo la fila de abajo empieza boca arriba. Hay que quitar las 28 cartas de los picos pasándolas al descarte.',
      ],
    },
    {
      titulo: 'Quitar cartas',
      texto: [
        'Puedes quitar una carta sin nada encima si vale uno más o uno menos que la de arriba del descarte, sea cual sea el palo. La K y el As se tocan: sobre una K va una Q o un As.',
        'Al quitar las dos cartas que tapan a otra, esa se vuelve boca arriba.',
      ],
    },
    {
      titulo: 'El mazo',
      texto: [
        'Si no puedes quitar nada, toca el mazo para pasar una carta al descarte. El mazo se recorre una sola vez.',
      ],
    },
    {
      titulo: 'Puntos',
      texto: [
        'Cada carta de una racha suma su número en la racha: la primera 1, la segunda 2, la tercera 3… Robar corta la racha.',
        'Despejar un pico suma 15, y despejar los tres, 30 más. La mejor puntuación queda como récord, aunque no ganes.',
      ],
      ejemplo: 'racha',
    },
    {
      titulo: 'Consejos',
      texto: [
        'Antes de quitar, mira qué carta te deja encadenar más: una racha larga vale mucho más que varias cortas.',
        'Si puedes elegir, quita las cartas que destapan otras.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Lo inventó Robert Hogue en 1989 a partir del Golf, y su nombre, «tres picos», viene de la forma que tienen las cartas en la mesa. Se hizo muy popular en los ordenadores y después en los móviles.',
      ],
    },
  ],

  golf: [
    {
      titulo: 'El objetivo',
      texto: [
        'Es un solitario con la baraja francesa. Hay 7 columnas de 5 cartas boca arriba, y ganas cuando las pasas todas al descarte, aunque queden cartas en el mazo.',
      ],
    },
    {
      titulo: 'Mover cartas',
      texto: [
        'Toca la última carta de una columna para pasarla al descarte. Solo se puede si vale exactamente una más o una menos que la de arriba del descarte, sea del palo que sea: sobre un 7 va un 6 o un 8.',
        'El As vale 1, la J 11, la Q 12 y la K 13. Sobre una K no va nada y sobre un As solo un 2, salvo que en las opciones elijas que la K y el As se toquen.',
      ],
      ejemplo: 'mover',
    },
    {
      titulo: 'El mazo',
      texto: [
        'Cuando no puedas mover, toca el mazo: su carta de arriba pasa al descarte y puedes seguir desde ella. El mazo solo se recorre una vez.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Antes de mover, mira hasta dónde llega cada cadena: a veces conviene empezar por una carta que deja seguir más.',
        'No vacíes primero las columnas cortas: las cartas de las largas son las más difíciles de sacar.',
        'Si te atascas, puedes deshacer o pedir una pista.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un solitario inglés que se llama así porque, como en el golf, se busca la puntuación más baja: cuantas menos cartas te queden, mejor. Ya aparece en libros de solitarios de principios del siglo XX.',
      ],
    },
  ],

  piramide: [
    {
      titulo: 'El objetivo',
      texto: [
        'Es un solitario con la baraja francesa. Hay 28 cartas boca arriba en forma de pirámide, y ganas cuando las quitas todas, aunque queden cartas en el mazo.',
      ],
    },
    {
      titulo: 'Quitar cartas',
      texto: [
        'Se quitan parejas de cartas que sumen 13. El As vale 1, los números lo que marcan, la J 11 y la Q 12. La K vale 13 y se quita sola.',
        'Solo se pueden quitar cartas libres: las de la pirámide que no tienen ninguna carta encima, y la de arriba del descarte. Toca una carta y luego la otra; la K se quita con un toque.',
      ],
      ejemplo: 'parejas',
    },
    {
      titulo: 'El mazo',
      texto: [
        'Toca el mazo para pasar su carta de arriba al descarte. Cuando se acaba, tócalo otra vez para darle la vuelta al descarte. Por defecto puedes recorrer el mazo 3 veces.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Antes de usar una carta del descarte, mira si hay en la pirámide otra que haga la pareja: liberar la pirámide es lo que importa.',
        'Fíjate en qué cartas tapan a otras: a veces conviene esperar para quitar una pareja que libera más cartas.',
        'Si te atascas, puedes deshacer o pedir una pista.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un solitario antiguo de parejas que suman 13, con las cartas colocadas en forma de pirámide. Ya aparece en colecciones de solitarios del siglo XIX, y se hizo muy popular en los ordenadores a partir de los años 90.',
      ],
    },
  ],

  truc: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja española de 40 cartas, con 2 jugadores o con 4 en parejas (tu compañero es el de enfrente). Cada uno recibe solo 3 cartas.',
        'Cada mano reparte piedras y la primera pareja que llega a 12 gana una came. Gana la partida quien gana dos cames (o una, si lo eliges en las opciones).',
      ],
    },
    {
      titulo: 'Las cartas',
      texto: [
        'El orden no es el de otros juegos. De la más fuerte a la más débil: el As de espadas, el As de bastos, el 7 de espadas, el 7 de oros, los treses, los doses, los Ases de copas y oros, los Reyes, los Caballos, las Sotas, los 7 de copas y bastos, los seises, los cincos y los cuatros.',
        'No hay triunfo y puedes jugar la carta que quieras: no hay que seguir el palo.',
      ],
      ejemplo: 'jerarquia',
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Gana la mano quien gana dos de las tres bazas. Si dos cartas iguales empatan, la baza es «parda»: si la primera es parda, decide la segunda; si la primera la ganó alguien y luego hay parda, gana ese.',
        'Si las tres bazas son pardas, gana quien es mano (el siguiente al que reparte). Sin apuestas, la mano vale 1 piedra.',
      ],
    },
    {
      titulo: 'El envit',
      texto: [
        'En la primera baza, antes de jugar tu carta, puedes «envidar»: apostar a que tienes más puntos de envit. Dos cartas del mismo palo valen 20 más sus números (las figuras valen 0); si no tienes dos del mismo palo, vale tu carta más alta.',
        'El rival puede decir «vull» (vale 2), «no vull» (cobras 1), «torne» (sube a 4) o «falta» (lo que le falta al que va ganando para acabar la came). Con empate gana el más cercano a la mano. El envit se cobra al terminar la mano.',
      ],
      ejemplo: 'envit',
    },
    {
      titulo: 'El truc',
      texto: [
        'En tu turno puedes «trucar»: la mano pasa a valer 2. El rival dice «vull», «no vull» (y cobras 1) o sube con «retruc» (3). Después vienen «quatre val» (4) y «joc fora»: quien gana esa mano gana la came entera.',
        'Solo puede subir quien aceptó la última apuesta. Si en la primera baza te trucan y aún no has jugado, puedes envidar antes de responder: el envit va primero.',
        "Con «me'n vaig» te vas de la mano: el rival cobra lo que valga en ese momento.",
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Trucar con malas cartas es un farol: a veces el rival no quiere y te llevas la mano.',
        'Si ya ganaste una baza, tu mano vale más: con una carta alta guardada puedes subir.',
        'Fíjate en los puntos de envit que muestra el rival: te dicen qué cartas tiene.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es el juego de envite de Cataluña, Valencia y Baleares, y tiene las mismas raíces que el Truco de Argentina y Uruguay. Se cree que es de los juegos de cartas más antiguos de la península, y su gracia está en el envite, las señas y el farol.',
      ],
    },
  ],

  butifarra: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja española de 48 cartas (con ochos y nueves), 4 jugadores en dos parejas: tu compañero es el de enfrente. Cada uno recibe 12 cartas y se reparte toda la baraja.',
        'Gana la partida la pareja que antes llega a 101 puntos (o a 51 o 151, si lo cambias en las opciones).',
      ],
    },
    {
      titulo: 'Lo que vale cada carta',
      texto: [
        'De la más fuerte a la más débil: el 9 (la manilla), el As, el Rey, el Caballo, la Sota, y después el 8, 7, 6, 5, 4, 3 y 2.',
        'La manilla vale 5 puntos, el As 4, el Rey 3, el Caballo 2 y la Sota 1; las demás no valen nada. Además, cada baza vale 1 punto: en total, cada mano reparte 72 puntos.',
      ],
      ejemplo: 'valoresButifarra',
    },
    {
      titulo: 'Elegir el triunfo',
      texto: [
        'Antes de jugar, quien reparte elige el palo de triunfo mirando sus cartas. También puede jugar «butifarra»: sin triunfo, y la mano vale el doble.',
        'Si no tiene buen juego, puede «delegar» en su compañero, que entonces tiene que elegir él (no puede devolverlo).',
      ],
    },
    {
      titulo: 'Contro, recontro y Sant Vicenç',
      texto: [
        'Cuando se ha elegido el triunfo, los rivales pueden decir «contro» si creen que van a ganar la mano: entonces vale el doble. Si lo dicen, la pareja que eligió puede contestar con «recontro» (×4), y los rivales todavía con «Sant Vicenç» (×8).',
        'Cada pareja decide por turnos y basta con que uno de los dos lo diga. Si los dos pasan, empieza el juego.',
      ],
    },
    {
      titulo: 'Cómo se juega una baza',
      texto: [
        'Sale el jugador siguiente al que reparte. Gana la baza el triunfo más alto o, si no hay triunfos, la carta más fuerte del palo que salió. Quien la gana sale en la siguiente.',
        'Hay que seguir el palo que salió y, si puedes, superar la carta que va ganando. Si no tienes de ese palo, tienes que fallar con triunfo (y superar el triunfo más alto si puedes).',
        'Si la baza la va ganando tu compañero, solo tienes que seguir el palo: no hace falta superarle ni fallar. La mesa solo te deja jugar las cartas permitidas.',
        'Variante (opción «Sobrefallo libre»): si un rival ha fallado y ninguno de tus triunfos lo supera, puedes echar cualquier carta en vez de un triunfo menor.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'La puntuación',
      texto: [
        'Al acabar las 12 bazas, cada pareja cuenta sus puntos. La que pasa de 36 se anota lo que pasa, multiplicado por la butifarra y los contros; la otra no se anota nada. Con 36 a 36 nadie se anota.',
        'Por ejemplo: se juega butifarra con contro (×4) y tu pareja hace 42 puntos. Se anotan (42 − 36) × 4 = 24.',
      ],
    },
    {
      titulo: 'Cómo jugar una carta',
      texto: [
        'Arrastra la carta a la mesa, o tócala y toca la mesa. Con un doble toque también se juega.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Elige de triunfo el palo en el que tengas más cartas y la manilla o el As.',
        'Si tu compañero va ganando la baza y nadie se la puede quitar, échale puntos.',
        'Cuenta las manillas que han salido: cuando ya no queda ninguna de un palo, su As manda.',
        'Elige triunfo cuando tengas muchas cartas de un palo con el As o la manilla. Canta butifarra si tienes ases y manillas en varios palos, porque sin triunfo valen más.',
        'Si tu mano no es clara para ningún palo, delega: tu compañero quizá tenga el juego que te falta.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es el juego de bazas de Cataluña, popular desde el siglo XIX, con campeonatos en casinos y fiestas mayores. Comparte nombre con el embutido catalán, aunque no se sabe bien por qué; «hacer butifarra» es jugar sin triunfo.',
      ],
    },
  ],

  sieteYMedia: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja española de 40 cartas, contra la máquina, de 2 a 4 jugadores. Uno hace de banca y los demás juegan contra ella.',
        'Hay que acercarse lo más posible a 7 y medio sin pasarse. Al final de la partida gana quien tiene más fichas.',
      ],
    },
    {
      titulo: 'Lo que vale cada carta',
      texto: [
        'Del As al 7, cada carta vale su número. La Sota, el Caballo y el Rey valen medio punto.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'Cómo se juega una mano',
      texto: [
        'Primero, cada jugador que no es la banca apuesta unas fichas. Después todos reciben una carta boca abajo, que solo ve su dueño.',
        'Por turnos, cada uno pide cartas (llegan boca arriba, todos las ven) o se planta. Si pasas de 7 y medio, te has pasado y pierdes tu apuesta en el acto.',
        'La banca juega la última, viendo las cartas boca arriba de los demás (pero no su carta tapada).',
        'Variante (opción «Pedir tapada»): al pedir, eliges si la carta llega boca arriba o boca abajo. Las tapadas solo las ves tú hasta el final de la mano, así que los demás no saben cuánto sumas. Si te pasas con una tapada, pierdes igual, pero nadie ve con qué.',
      ],
    },
    {
      titulo: 'Quién gana',
      texto: [
        'Al final se destapan las cartas. Si tienes más que la banca, o la banca se pasa, la banca te paga tu apuesta. Si tienes lo mismo o menos, la cobra la banca: los empates son para la banca.',
        'Si consigues siete y media con tus dos primeras cartas (un 7 y una figura), cobras el doble.',
        'Variante (opción «Con cualquier siete y media»): como cuenta Núñez Elvira, cobra el doble cualquier siete y media que gane a la banca, también con más cartas, como un 4, un 3 y una figura. Los empates siguen siendo para la banca.',
      ],
      ejemplo: 'natural',
    },
    {
      titulo: 'La banca y el final',
      texto: [
        'La banca pasa al siguiente jugador en cada mano (o, si lo eliges en las opciones, a quien le gana con siete y media).',
        'La partida termina al acabar las manos elegidas o cuando alguien se queda sin fichas.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Elige tu apuesta con los botones − y + y pulsa «Apostar». En tu turno, pulsa «Pedir carta» o «Plantarse». Junto a tus cartas verás cuánto sumas.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Con 5 o más, lo normal es plantarse: hay muchas cartas que te harían pasarte.',
        'Fíjate en lo que enseñan los demás: su carta tapada suele ser alta si se plantan pronto.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego de banca español, pariente del Veintiuno (el Blackjack), que se juega sobre todo en Navidad, en familia y por poco dinero. Se cree que ya se jugaba en el siglo XIX. Su nombre sale de la mejor jugada: sumar siete y medio, porque las figuras valen medio punto.',
      ],
    },
  ],

  freecell: [
    {
      titulo: 'El objetivo',
      texto: [
        'Es un solitario con la baraja francesa de 52 cartas. Ganas cuando llevas todas las cartas a las 4 fundaciones de arriba a la derecha, cada una de un palo y en orden: As, 2, 3… hasta el Rey (K).',
        'Todas las cartas están boca arriba desde el principio, así que no depende de la suerte: casi todas las partidas tienen solución. Cada partida tiene un número, por si quieres repetirla o compartirla.',
      ],
    },
    {
      titulo: 'Las columnas',
      texto: [
        'Abajo hay 8 columnas. Solo se mueve la última carta de cada una. Puedes ponerla sobre otra carta que sea justo un valor más alta y de color contrario: un 9 negro sobre un 10 rojo. En una columna vacía puedes poner cualquier carta.',
      ],
      ejemplo: 'escalera',
    },
    {
      titulo: 'Las celdas libres',
      texto: [
        'Arriba a la izquierda hay 4 celdas. En cada una cabe una carta cualquiera, para apartarla un momento. Úsalas con cuidado: si se llenan, te quedas sin espacio para maniobrar.',
      ],
    },
    {
      titulo: 'Mover varias cartas',
      texto: [
        'Si al final de una columna hay una escalera ordenada y de colores alternos, puedes moverla entera de una vez. Cuantas más celdas libres y columnas vacías tengas, más cartas puedes mover: la mesa te dice cuántas.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Arrastra una carta (o una escalera) a su destino, o tócala y toca el destino: se iluminan los sitios donde puede ir. Con un doble toque, la carta va a su fundación o, si no puede, a una celda libre.',
        'Las cartas que ya no hacen falta suben solas a las fundaciones (puedes quitarlo en las opciones). También puedes deshacer, y cuando todo esté ordenado aparecerá «Autocompletar».',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Busca pronto los Ases y los 2: suelen estar enterrados.',
        'Una columna vacía vale más que una celda: te deja mover el doble de cartas.',
        'Antes de llenar la última celda, piensa si podrás vaciarla.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Tiene sus raíces en solitarios antiguos con casillas libres, pero la versión actual la popularizó Paul Alfille en 1978, en un ordenador de su universidad. Llegó a todo el mundo con Windows en los años 90. Casi todas sus manos tienen solución: de las 32.000 primeras de Windows, solo una no la tiene.',
      ],
    },
  ],

  cinquillo: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja española de 40 cartas, contra la máquina, de 2 a 4 jugadores. Se reparten todas las cartas.',
        'Gana la mano el primero que se queda sin cartas. Los demás se apuntan un punto por cada carta que les quede. Al final de la partida gana quien tiene menos puntos.',
      ],
    },
    {
      titulo: 'Cómo se empieza',
      texto: [
        'Empieza quien tiene el 5 de oros, y tiene que jugarlo: es la primera carta de la mesa.',
      ],
    },
    {
      titulo: 'Las escaleras',
      texto: [
        'En la mesa se forma una escalera por palo, que empieza siempre por el 5. En tu turno puedes poner el 5 de un palo que aún no esté en la mesa, o alargar una escalera por uno de sus extremos.',
        'Por arriba va el 6, el 7, la Sota, el Caballo y el Rey; por abajo, el 4, el 3, el 2 y el As. Siempre la carta justo siguiente: sin saltarse ninguna.',
      ],
      ejemplo: 'escalera',
    },
    {
      titulo: 'Jugar o pasar',
      texto: [
        'Si tienes alguna carta que se pueda poner, estás obligado a jugarla. Si no tienes ninguna, pasas y le toca al siguiente.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Tus cartas jugables se iluminan. Arrastra una a la mesa, o tócala y toca la mesa; con un doble toque también se juega. Cuando no tengas jugada, pulsa «Paso».',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Juega primero las cartas que te abren camino a ti: si tienes el 6 y el 7 de un palo, el 6 te deja jugar luego el 7.',
        'Retén los cincos y las cartas que abrirían camino a los demás si no te hacen falta.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego español muy familiar, de una familia que en otros países se llama «Domino» o «Sevens», porque las cartas se colocan en fila como fichas de dominó. Se llama así porque se empieza por los cincos, y es de los primeros juegos que se aprenden de niño.',
      ],
    },
  ],

  cuatroSeises: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega de 4 a 8 jugadores, cada uno por su cuenta, con la baraja española de 40 cartas o con la de 48, que tiene también los ochos y los nueves. Se reparte toda la baraja, de una en una, y todos tienen las mismas cartas: por eso con la de 40 se juega entre 4, 5 u 8, y con la de 48, entre 4, 6 u 8.',
        'Gana la mano el primero que se queda sin cartas, y se lleva el fondo. La partida dura 3 manos (o 1 o 5, si lo cambias en las opciones) y gana quien acaba con más fichas.',
      ],
    },
    {
      titulo: 'Las escaleras',
      texto: [
        'Empieza quien tiene el 6 de oros, y tiene que jugarlo. En la mesa se forma una escalera por palo, que empieza siempre por el 6: en tu turno puedes poner el 6 de un palo que aún no esté en la mesa, o alargar una escalera por uno de sus extremos.',
        'Por arriba va el 7 y, con la baraja de 48, el 8 y el 9; después, la Sota, el Caballo y el Rey. Por abajo, el 5, el 4, el 3, el 2 y el As. Siempre la carta justo siguiente.',
      ],
      ejemplo: 'escalera',
    },
    {
      titulo: 'Jugar o pasar',
      texto: [
        'Si tienes alguna carta que se pueda poner, estás obligado a jugarla. Si no tienes ninguna, pasas y pones una ficha en el fondo.',
      ],
    },
    {
      titulo: 'El fondo',
      texto: [
        'Al empezar cada mano, cada jugador pone 1 ficha en el fondo, y cada vez que alguien pasa pone otra. Quien se queda antes sin cartas se lleva todas. Las cartas que les quedan a los demás no cuentan.',
      ],
      ejemplo: 'fondo',
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Tus cartas jugables se iluminan. Arrastra una a la mesa, o tócala y toca la mesa; con un doble toque también se juega. Cuando no tengas jugada, pulsa «Paso».',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Si tienes seises en la mano, no los sueltes: mientras no estén en la mesa, nadie puede jugar las cartas de ese palo. Pero cuidado con atraparte en tus propias redes: si con ese 6 tienes el As o el Rey del palo, no podrás librarte de ellos hasta que lo pongas.',
        'Guarda también dos cartas seguidas que cierran el paso a las de los demás, hasta que no tengas otra salida. Cada vez que pasan, ponen una ficha en el fondo que te puedes llevar.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Núñez Elvira lo cuenta entre los juegos «simples», sin jugadas intrincadas, muy jugado en familia por quienes buscan un entretenimiento más que un quebradero de cabeza. Es pariente cercano del Cinquillo, que empieza por los cincos, y de los juegos que en otros países se llaman «Domino» o «Sevens». Se jugaba con un plato en el centro de la mesa, donde iba el fondo.',
      ],
    },
  ],

  cirulla: [
    {
      titulo: 'El objetivo',
      texto: [
        'Es la variante de la Escoba típica de Liguria, en Italia. Se juega entre 2, entre 3 cada uno por su cuenta o entre 4 en parejas con la baraja española de 40 cartas: cada carta vale su número, la Sota 8, el Caballo 9 y el Rey 10.',
        'Hay que llevarse cartas de la mesa. Al acabar cada mano se cuentan los puntos, y la partida es a 51; quien se lleva los diez oros en una mano gana en el acto.',
      ],
    },
    {
      titulo: 'El reparto',
      texto: [
        'Se ponen 4 cartas boca arriba en la mesa y se dan 3 a cada uno; cuando todos las han jugado, otras 3, hasta acabar el mazo. Si en la mesa salen dos Ases, se vuelve a repartir.',
        'Si las cartas de la mesa suman 15, el que reparte se las lleva y se anota una escoba; si suman 30, dos. El 7 de copas vale lo que haga falta para llegar.',
      ],
    },
    {
      titulo: 'Cómo se captura',
      texto: [
        'Como en la Scopa, con tu carta te llevas una de la mesa del mismo valor o, si no hay ninguna, varias que sumen lo mismo. En la Cirulla, además, puedes llevarte las cartas que, sumadas a la tuya, dan 15. Si puedes capturar, tienes que hacerlo.',
        'Si dejas la mesa vacía, es escoba, salvo en la última jugada de la mano. Las cartas que quedan al final son para el último que capturó.',
      ],
      ejemplo: 'quince',
    },
    {
      titulo: 'El As',
      texto: [
        'Si en la mesa no hay ningún As, el As se la lleva entera y es escoba. Si hay un As, el tuyo captura como cualquier otra carta.',
      ],
      ejemplo: 'as',
    },
    {
      titulo: 'Los acuses',
      texto: [
        'Al recibir tus 3 cartas, si son iguales las enseñas y te anotas 10 escobas; si suman menos de 10, te anotas 3. El 7 de copas vale lo que haga falta. Las cartas enseñadas quedan a la vista de todos hasta que se juegan, y el acuse es automático.',
      ],
      ejemplo: 'acuses',
    },
    {
      titulo: 'Los puntos de cada mano',
      texto: [
        'Como en la Scopa: 1 punto por tener más cartas, 1 por más oros, 1 por el 7 de oros, 1 por la mejor primera y 1 por cada escoba.',
        'Además, la cirulla grande, la Sota, el Caballo y el Rey de oros juntos, vale 5 puntos, y la pequeña, el As, el 2 y el 3 de oros, vale 3 y uno más por cada oro seguido, del 4 al 6.',
      ],
      ejemplo: 'pequena',
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Arrastra una carta a la mesa, o tócala y toca la mesa. Si puede capturar de varias formas, eliges cuál; también puedes tocar las cartas de la mesa que quieres llevarte y pulsar «Capturar». La suma te dice el valor de tu carta y lo que le falta para 15.',
      ],
    },
    {
      titulo: 'Con 3 jugadores',
      texto: [
        'Cada uno juega por su cuenta, con las mismas reglas: 4 cartas a la mesa y 3 a cada jugador, con sus acuses.',
        'Los puntos de las cartas, los oros y la primiera son para quien tenga más que cada uno de los demás; con empate arriba, no son para nadie. Con 4 se juega siempre en parejas.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Guarda los Ases: con la mesa sin Ases, se la llevan entera. Y no dejes en la mesa cartas que sumen 15 con algo, ni una sola carta que se pueda igualar.',
        'Los oros valen el doble que en la Scopa: el 7 de oros, la grande y la pequeña. Llévatelos en cuanto puedas.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'La Cirulla es la variante de la Scopa típica de Liguria, en el noroeste de Italia, aunque se juega también fuera de allí. El libro la explica con la baraja francesa, en la que el comodín es el 7 de corazones y la cirulla grande son la Jota, la Reina y el Rey de diamantes; con la española, son el 7 de copas y la Sota, el Caballo y el Rey de oros.',
      ],
    },
  ],

  rams: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega de 3 a 6, cada uno por su cuenta, con la baraja francesa de 32 cartas: del As al 7 de cada palo. Cada uno empieza con 5 fichas y se quita una por cada baza que hace.',
        'Quien se queda sin fichas se retira, porque ya ha ganado. La partida acaba cuando solo uno conserva fichas: ese pierde. Gana el primero que se quedó sin ellas.',
      ],
    },
    {
      titulo: 'El reparto',
      texto: [
        'Reciben cartas solo los que aún tienen fichas: 5 cada uno o, si son 6, 4. Se dejan aparte otras tantas boca abajo, la niña, y la siguiente se vuelve: es el pinte, y su palo es el triunfo.',
      ],
    },
    {
      titulo: 'Jugar o pasar',
      texto: [
        'Empezando por el siguiente al que reparte, cada uno dice si juega («¡Rams!») o pasa. Quien pasa no juega la mano y se queda con sus fichas. Mientras nadie la haya tomado, puedes cambiar tu mano por la niña, y entonces juegas.',
        'El que reparte juega siempre: deja una carta y se queda el pinte, que todos ven hasta que lo juega. Si todos pasan, gana la mano sin jugarla y se quita una ficha por cada baza.',
      ],
    },
    {
      titulo: 'Cómo se juega una baza',
      texto: [
        'Las cartas van de la más fuerte a la más débil: As, Rey, Dama, Jota, 10, 9, 8 y 7. Hay que seguir el palo y subir si se puede. Sin el palo, hay que fallar con un triunfo y, si ya han fallado, subir el triunfo; si no puedes, echas triunfo igualmente. Sin triunfos, cualquiera.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Las fichas',
      texto: [
        'Al acabar la mano, cada uno que jugó se quita una ficha por baza. Quien jugó y no hizo ninguna queda «ramsé»: toma 5 fichas de la canasta, que empieza con 5 por jugador; cuando se vacía, ya no se toma nada.',
      ],
      ejemplo: 'fichas',
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Para hablar, usa los botones «¡Rams!», «Paso» o «Tomar la niña». Si repartes, toca la carta que dejas por el pinte. Para jugar, arrastra la carta a la mesa, o tócala y toca la mesa.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Juega cuando tengas Ases o triunfos altos: con una sola baza ya te quitas una ficha. Con una mano sin nada, pasa o toma la niña.',
        'Como en el Tute, lleva la cuenta de los triunfos que han salido. Aquí las cartas no valen puntos: solo cuenta hacer bazas.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Núñez Elvira lo presenta como un juego de Francia y Bélgica, sin reglas fijas, que cambia de una región a otra; su nombre vendría de «recoger». Se jugaba con dinero: cada uno ponía sus fichas en una canasta y, al final, el gran ganador cobraba del gran perdedor, o se repartía el bote entre los que se habían quedado sin fichas.',
      ],
    },
  ],

  crapette: [
    {
      titulo: 'El objetivo',
      texto: [
        'Es un solitario para dos: cada uno juega con su propia baraja sobre una mesa compartida. Gana el primero que se queda sin cartas en su crapette, su mazo y su pozo, y se apunta las que le quedan al rival.',
      ],
    },
    {
      titulo: 'La mesa',
      texto: [
        'Cada uno tiene su crapette (11 cartas, con la de arriba a la vista), su mazo y su pozo, y pone 4 cartas en su lado de la mesa: son las ocho casillas. En el centro hay ocho bases, de los dos.',
      ],
    },
    {
      titulo: 'Las bases y las casillas',
      texto: [
        'En las bases se empieza con un As y se sube por palo hasta el Rey. En las casillas se baja alternando colores: sobre el 9 de picas, un 8 rojo. Una casilla vacía admite cualquier carta.',
      ],
      ejemplo: 'casillas',
    },
    {
      titulo: 'Cargar al rival',
      texto: [
        'En la carta de arriba de la crapette o del pozo del rival puedes poner una carta del mismo palo, un número arriba o abajo. Es una carta más que tendrá que colocar él.',
      ],
      ejemplo: 'cargar',
    },
    {
      titulo: 'El turno',
      texto: [
        'Mueves la carta de arriba de tu crapette, la de arriba de una casilla o la que acabas de volver de tu mazo. Cuando no puedes o no quieres mover más, vuelves una carta del mazo: si no la colocas, va a tu pozo y el turno pasa al rival. Tu pozo no se juega; cuando se acaba el mazo, el pozo se da la vuelta.',
        'Hay un orden: lo que puede subir a una base sube antes que nada, y no se vuelve del mazo mientras la carta de tu crapette tenga sitio. Si la partida se atasca (seis vueltas al pozo sin subir nada), gana quien tiene menos cartas.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Toca la carta que quieres mover (se marca) y después su destino (los posibles se marcan con línea discontinua). Toca tu mazo para volver una carta y «Al pozo» para dejarla.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Tu crapette es lo que más pesa: juégala siempre que puedas, también cargando al rival. Deja casillas vacías para tener dónde poner sus cartas.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'El Crapette es la versión francesa de la «banca rusa», un solitario a dos que se juega desde el siglo XIX. «Juegos de cartas» lo cuenta con un castigo, el «stop»: quien se salta el orden pierde el turno si el rival lo ve. Aquí el orden se cumple solo, porque la mesa no deja hacer las jugadas que se lo saltan.',
      ],
    },
  ],

  cuatroEnRaya: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega entre dos, cada uno con fichas de un color, en un tablero de pie de 7 columnas y 6 filas. Gana la ronda quien consigue cuatro fichas suyas seguidas en horizontal, en vertical o en diagonal.',
      ],
    },
    {
      titulo: 'Soltar una ficha',
      texto: [
        'Por turnos, cada uno suelta una ficha en una columna que tenga hueco. La ficha cae hasta la casilla libre más baja de esa columna: no se puede dejar en el aire. Una columna llena ya no admite más fichas.',
      ],
    },
    {
      titulo: 'Cuatro en línea',
      texto: [
        'En cuanto alguien junta cuatro fichas suyas en línea, gana la ronda. La línea puede ser horizontal, vertical o diagonal, hacia cualquiera de los dos lados.',
      ],
      ejemplo: 'linea',
    },
    {
      titulo: 'Tablas y rondas',
      texto: [
        'Si se llena el tablero sin que nadie haga línea, la ronda es tablas y no cuenta para nadie.',
        'Antes de empezar eliges a cuántas rondas ganadas se juega: una, tres o cinco. En cada ronda empieza quien no empezó la anterior. En las partidas a 3 o 5 rondas puedes terminar antes, con el marcador de las rondas jugadas.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Cuando te toca, las casillas de las columnas con hueco se iluminan: toca cualquiera de ellas y tu ficha cae hasta su sitio. Con el teclado, muévete con las flechas y suelta con Intro. Al terminar una ronda se resalta la línea ganadora; pulsa «Siguiente ronda» para seguir.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Juega por el centro: la columna del medio forma parte de más líneas que ninguna otra.',
        'Antes de soltar, mira si el rival tiene tres en línea con la cuarta casilla a punto, y tápasela. Fíjate también en la casilla que queda libre encima de la tuya: a veces le regala al rival justo la que necesita.',
        'La mejor jugada crea dos amenazas a la vez: el rival solo puede tapar una.',
      ],
      ejemplo: 'bloquear',
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Los juegos de alinear fichas son muy antiguos, y el de soltarlas en un tablero de pie para que caigan por su peso se hizo popular en los años setenta del siglo XX. En 1988 se demostró con ordenadores que quien empieza gana siempre si pone su primera ficha en el centro y juega perfecto. La IA de esta app no juega perfecto: mira varias jugadas por delante, más en el nivel difícil.',
      ],
    },
  ],

  domino: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con las 28 fichas del doble seis: cada una tiene dos números del 0 al 6, y sus puntos son la suma. Lo normal es jugar 4 en parejas, el compañero enfrente; también se puede jugar de 2 a 4, cada uno por su cuenta. Gana la partida el primer bando que llega a 100 puntos.',
      ],
    },
    {
      titulo: 'El reparto y la salida',
      texto: [
        'Cada uno recibe 7 fichas. Con menos de 4 jugadores sobran fichas: forman el pozo, boca abajo.',
        'En la primera mano sale quien tiene el doble más alto (con 4, el doble seis), y sale con él. En las siguientes sale quien ganó la mano anterior, con la ficha que quiera.',
      ],
    },
    {
      titulo: 'Poner, robar y pasar',
      texto: [
        'Por turnos, cada uno pone una ficha que case con uno de los dos extremos de la línea: el número que toca tiene que ser igual. Los dobles se ponen atravesados.',
        'Si no tienes ninguna ficha que case, robas del pozo hasta poder; si no queda pozo, pasas, y todos saben que no tienes esos números.',
      ],
    },
    {
      titulo: 'Dominó y cierre',
      texto: [
        'La mano termina cuando alguien pone su última ficha (dominó): su bando suma los puntos de las fichas que les quedan a los rivales.',
        'Si nadie puede poner y no queda pozo, la mano está cerrada: gana el bando con menos puntos en la mano y suma los de los rivales. Si empatan, nadie suma.',
      ],
      ejemplos: ['puntos', 'cierre'],
    },
    {
      titulo: 'Las opciones',
      texto: [
        'Con doble 9, el dominó cubano, se juega con 55 fichas, del blanco al nueve doble, y de 2 a 6 jugadores: 10 fichas a cada uno (9 si son 6) y el resto al pozo. Con 4 se puede jugar en parejas; con 5 y 6, cada uno por su cuenta.',
        'Si no tienes ficha que case, según la opción robas hasta poder (lo normal), robas una sola (si casa, la pones; si no, pasas con ella) o pasas sin robar. Sin robar, el pozo se queda apartado, y la mano se cierra en cuanto nadie puede poner.',
        'Con la capicúa, si dominas con una ficha que casa en los dos extremos de la línea, y esos extremos son distintos, la mano vale el doble: por ejemplo, con los extremos en 3 y 5, dominar con el 3-5.',
      ],
    },
    {
      titulo: 'Las puntuaciones',
      texto: [
        'Además de la clásica, hay tres puntuaciones en las que también se suma durante la mano, según cómo quedan los extremos después de cada ficha. Cada extremo vale su número, o el doble si es un doble; la primera ficha cuenta entera. La jugada que puntúa muestra «+N» y suma al momento.',
        'Siempre cinco (o Muggins): si la suma de los extremos es múltiplo de 5, tu bando la suma. Por ejemplo, con el doble 4 en un extremo y un 2 en el otro, 10 puntos. Al final, se suma lo que les queda a los rivales redondeado a 5 (o, en el cierre, la diferencia). Con doble 6, 5 fichas a cada uno si son 3 o 4. Se juega a 100, 150 o 200.',
        'Treses y cincos: un punto por cada 3 y otro por cada 5 que caben en la suma: 15 vale 8, 10 vale 2 y 9 vale 3. Al final, un punto por cada 5 de lo redondeado. Se juega a 31, 61 o 121.',
        'Bergen: dejar los dos extremos en el mismo número vale 2, o 3 si uno de ellos es un doble, y salir con un doble vale 2. Ganar la mano vale 1; en el cierre gana quien tiene menos dobles y, si empatan, menos puntos. Se reparten 6 fichas, se roba una y en la primera mano sale el doble más bajo. Se juega a 10, 15 o 21.',
        'En todas, la partida se decide al terminar la mano: aunque alguien pase de los puntos en mitad de la mano, se juega hasta el final. La capicúa es solo de la clásica.',
      ],
    },
    {
      titulo: 'El Gana-pierde',
      texto: [
        'Con la puntuación Gana-pierde, el objetivo se da la vuelta: gana la mano quien se queda con más puntos en la mano, y suma los de los demás. Dominar no sirve para ganar: quien pone su última ficha se queda con 0. Si empatan los que más tienen, nadie suma.',
        'Se juega con doble 6, de 3 o 4 jugadores, cada uno por su cuenta, con 7 fichas cada uno. En la mano siguiente sale quien ganó la anterior. Se juega a 50, 100 o 200.',
      ],
      ejemplos: ['ganaPierde'],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Cuando te toca, tus fichas que casan se marcan: toca una para ponerla. Si casa con los dos extremos, elige junto a cuál la pones. Si no tienes ninguna, pulsa «Robar» o «Pasar». La línea se dobla en filas cuando no cabe.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Suelta pronto los dobles y las fichas de muchos puntos: son las que más pesan si te quedas con ellas.',
        'Quédate con números variados para tener respuesta. Fíjate en lo que pasa cada uno: si el rival de tu derecha pasó con un 4, ponle un 4; y no le cierres a tu compañero los números que no tiene.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Las fichas de dominó vienen de China, donde ya se jugaba con ellas hace siglos, y el juego llegó a Italia en el siglo XVIII; desde allí se extendió por Europa y, con los emigrantes, por América. El nombre se suele relacionar con el «domino», una capucha negra con forro blanco, por el color de las fichas antiguas. Hoy es el juego de bar por excelencia en España, Cuba, Puerto Rico o Venezuela, casi siempre en parejas.',
      ],
    },
  ],

  matador: [
    {
      titulo: 'El objetivo',
      texto: [
        'Es un dominó de sumar, con las 28 fichas del doble seis y de 2 a 4 jugadores, cada uno por su cuenta. En lugar de casar números iguales, la ficha que pones tiene que sumar 7 con el extremo que toca. Gana la partida quien llega primero a 100 puntos.',
      ],
    },
    {
      titulo: 'El reparto y la salida',
      texto: [
        'Con 2 jugadores se reparten 7 fichas a cada uno; con 3 o 4, 5. Las que sobran forman el pozo, boca abajo.',
        'En la primera mano sale quien tiene el doble más alto (sin dobles, la ficha de más puntos), y sale con ella. En las siguientes sale quien ganó la mano anterior, con la ficha que quiera.',
      ],
    },
    {
      titulo: 'Poner: sumar 7',
      texto: [
        'Por turnos, cada uno pone una ficha junto a uno de los dos extremos de la línea, con el número que toca sumando 7 con él: junto a un 5 va un 2, junto a un 6 un 1 y junto a un 3 un 4. Un 0 en un extremo es un blanco: ningún número suma 7 con él.',
      ],
      ejemplos: ['suma'],
    },
    {
      titulo: 'Las matadoras',
      texto: [
        'Las matadoras son las fichas que ya suman 7 (6-1, 5-2 y 4-3) y el doble blanco (0-0). Se ponen en cualquier extremo sin sumar: van atravesadas, y quien la pone elige cuál de sus dos números deja abierto. Son las únicas que cubren un blanco.',
      ],
    },
    {
      titulo: 'Robar y pasar',
      texto: [
        'Mientras el pozo tenga más de 2 fichas, en tu turno puedes robar en lugar de poner, aunque tengas ficha: robas una y sigues tú. Las 2 últimas del pozo no se roban. Si no puedes poner ni robar, pasas.',
      ],
    },
    {
      titulo: 'Dominó y cierre',
      texto: [
        'La mano termina cuando alguien pone su última ficha (dominó): suma los puntos de las fichas que les quedan a todos los demás.',
        'Si nadie puede poner ni robar, la mano está cerrada: gana quien tiene menos puntos en la mano y suma lo que cada rival tiene de más. Si dos empatan con lo menos, nadie suma.',
      ],
      ejemplos: ['cierre'],
    },
    {
      titulo: 'Las opciones',
      texto: [
        'Con doble 9 se juega con 55 fichas, de 2 a 6 jugadores y 7 fichas a cada uno. Las fichas tienen que sumar 10, y las matadoras son el 0-0 y las que suman 10 (9-1, 8-2, 7-3, 6-4 y 5-5). Se juega a 200.',
        'La partida se puede jugar a 50, 100 o 200 puntos.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Cuando te toca, tus fichas que se pueden poner se marcan, y las matadoras llevan una raya dorada. Toca una para ponerla; si se puede poner de varias formas, elige junto a qué extremo y, con una matadora, qué número deja. «Robar» aparece mientras queden más de 2 fichas en el pozo.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Suelta pronto las fichas de muchos puntos y guarda las matadoras para cuando no tengas otra.',
        'Un blanco en un extremo obliga al siguiente a tener una matadora: si ya pasó una vez ante un blanco, déjale otro. Fíjate también en lo que pasa cada uno: no tiene el número que sumaba 7.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'El Matador aparece en los libros de juegos ingleses del siglo XIX entre los dominós de bloqueo, y en inglés también se le llama «All Sevens» (todo sietes). El nombre se suele explicar por las fichas que «matan» cualquier extremo. No se sabe bien dónde nació, y hoy lo juegan sobre todo los aficionados al dominó.',
      ],
    },
  ],

  trenMexicano: [
    {
      titulo: 'El objetivo',
      texto: [
        'Es un dominó con las 91 fichas del doble 12, de 2 a 8 jugadores, cada uno por su cuenta. Cada uno alarga su propio tren desde la estación del centro, y hay además un tren común, el mexicano. Se juegan 13 manos y gana quien suma menos puntos al final.',
      ],
    },
    {
      titulo: 'El reparto y la salida',
      texto: [
        'La primera mano se juega con el doble 12 en el centro, como estación; la segunda con el doble 11, y así hasta el doble blanco en la última. Ese doble se aparta y el resto se baraja.',
        'Con 2 a 4 jugadores se reparten 15 fichas a cada uno; con 5 o 6, 12, y con 7 u 8, 10. Las que sobran forman el pozo. En cada mano empieza el jugador siguiente al que empezó la anterior.',
      ],
    },
    {
      titulo: 'Poner en los trenes',
      texto: [
        'En tu turno pones una ficha que case con el extremo de un tren: el de tu propio tren, el del tren mexicano o el de un tren abierto de otro jugador. Un tren vacío sale del número de la estación.',
        'Tu tren está cerrado para los demás hasta que pasas: entonces queda abierto y cualquiera puede poner en él. Cuando vuelves a poner en tu tren, se cierra otra vez. El tren mexicano está siempre abierto.',
      ],
      ejemplos: ['donde'],
    },
    {
      titulo: 'Los dobles',
      texto: [
        'Cuando pones un doble, vuelves a jugar para cubrirlo con una ficha de ese número en el mismo tren. Si no puedes, robas; si sigues sin poder, pasas y tu tren queda abierto.',
        'Mientras el doble no está cubierto, nadie puede poner en otro tren: el siguiente tiene que cubrirlo, o robar y pasar.',
      ],
      ejemplos: ['doble'],
    },
    {
      titulo: 'Robar y pasar',
      texto: [
        'Si no tienes ficha que case en ningún tren, robas una del pozo. Si ahora puedes poner, pones; si no, pasas y tu tren queda abierto. Con el pozo vacío, pasas directamente.',
      ],
    },
    {
      titulo: 'El fin de la mano',
      texto: [
        'La mano termina cuando alguien pone su última ficha, o cuando, con el pozo vacío, todos pasan seguidos. Cada uno suma los puntos de las fichas que le quedan; quien se quedó sin fichas no suma nada.',
      ],
    },
    {
      titulo: 'La partida',
      texto: [
        'Tras la última mano, la del doble blanco, gana quien tiene menos puntos. En las opciones hay una partida corta de 7 manos, del doble 12 al doble 6.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Arriba está la estación, y debajo una fila por tren: el tuyo, el mexicano y los de los rivales, con sus últimas fichas y el extremo marcado. Junto a cada jugador ves cuántas fichas tiene y sus puntos, y un punto verde si su tren está abierto.',
        'Toca una ficha marcada para ponerla; si casa en varios trenes, elige en cuál. El tren de un doble por cubrir se marca en dorado.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Pon en tu tren siempre que puedas, para no tener que abrirlo, y deja el mexicano y los trenes abiertos para cuando no tengas otra.',
        'Suelta pronto las fichas pesadas y los dobles que puedas cubrir: un doble sin cubrir te obliga a robar y a dejar tu tren abierto.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'El Tren mexicano es un dominó de doble 12 que se hizo popular en Estados Unidos y Canadá en la segunda mitad del siglo XX. Pese al nombre, no está claro que venga de México, y sus reglas cambian mucho de una casa a otra: aquí se usan las más habituales.',
      ],
    },
  ],

  garrafina: [
    {
      titulo: 'El objetivo',
      texto: [
        'Es un dominó en cruz con las 28 fichas del doble 6, de 3 o 4 jugadores, cada uno por su cuenta. Del doble del centro sale un brazo por jugador, y cada uno alarga el suyo. Quien gana la mano suma los puntos de las fichas de los demás, y la partida es a 50, 100 o 200 puntos.',
      ],
    },
    {
      titulo: 'El reparto y la salida',
      texto: [
        'Cada uno recibe 7 fichas. A 3 sobran 7, que forman el montón: no se roban.',
        'En la primera mano sale quien tiene el 6-6 (a 3, si está en el montón, quien tiene el doble más alto), y lo pone en el centro. En las siguientes, la salida pasa al jugador siguiente, que sale con el doble que quiera; si no tiene ninguno, pasa al siguiente. Después de la salida juega el de la derecha de quien salió, y así en orden.',
      ],
    },
    {
      titulo: 'Los brazos',
      texto: [
        'Tu brazo sale del doble del centro: la primera ficha tiene que tener su número, y cada una casa con el extremo de tu brazo.',
        'Si puedes poner en tu brazo, tienes que poner. Además puedes poner en el brazo de tu vecino de la izquierda (el que juega antes que tú) si está libre, pero eso es voluntario: si solo puedes poner ahí, también puedes pasar. En los demás brazos no se pone.',
      ],
      ejemplos: ['donde'],
    },
    {
      titulo: 'Pasar y los brazos libres',
      texto: [
        'Si no puedes poner en tu brazo, pasas, y tu brazo queda libre hasta el final de la mano: desde entonces el jugador de tu derecha también puede poner en él. Aunque vuelvas a poner en tu brazo, sigue libre.',
      ],
    },
    {
      titulo: 'El trueque',
      texto: [
        'Es una opción solo a 3. Quien sale, nada más poner el doble, puede cambiar las fichas que le quedan por las del montón, o quedarse con las suyas. Si no cambia, cada uno de los demás puede hacerlo en su primer turno, antes de poner, mientras nadie haya cambiado: solo hay un trueque por mano.',
        'Quien cambia ve el montón, que son sus fichas de antes. Si no gana la mano, la mano vale el doble.',
      ],
    },
    {
      titulo: 'El fin de la mano',
      texto: [
        'La mano termina cuando alguien pone su última ficha (dominó), y la gana él. También termina cuando todos pasan seguidos (la cruz está cerrada): la gana quien tiene menos puntos en la mano y, si los de menos empatan, nadie.',
        'Quien gana suma los puntos de las fichas que les quedan a los demás; el montón no cuenta.',
      ],
      ejemplos: ['cierre'],
    },
    {
      titulo: 'La partida',
      texto: [
        'La partida termina al acabar la mano en la que alguien llega a los puntos de la partida, y gana quien tiene más.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Arriba está el doble del centro, y debajo una fila por brazo: el tuyo y los de los rivales, con sus últimas fichas y el extremo marcado. Un punto verde marca los brazos libres.',
        'Toca una ficha marcada para ponerla; si casa en tu brazo y en el de tu vecino, elige en cuál. Cuando puedes, salen los botones «Pasar» y, con el trueque, «Cambiar por el montón».',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Suelta pronto las fichas pesadas y quédate con fichas que sigan tu brazo: si tienes que pasar, tu brazo queda libre para el de tu derecha.',
        'El brazo libre de tu vecino es una salida de más: úsalo para no tener que pasar, o para guardarte las fichas que siguen tu brazo.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'La Garrafina es una variante española del dominó en la que las fichas forman una cruz alrededor del doble de la salida, y así la recogen los manuales de juegos de mesa. Sus reglas, sobre todo las del trueque, que en origen iba con apuestas, cambian de un sitio a otro: aquí se siguen las de la Enciclopedia de los juegos de mesa.',
      ],
    },
  ],

  poquerDados: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con cinco dados de póquer, cuyas caras son 9, 10, J, Q, K y A, de 2 a 6 jugadores, cada uno por su cuenta. Cada ronda la gana quien consigue la mejor jugada, y la partida la gana quien gana antes 2, 3 o 5 rondas.',
      ],
    },
    {
      titulo: 'La ronda y las tiradas',
      texto: [
        'Cada ronda la abre un jugador, y después juegan los demás por turno. Quien abre va cambiando de una ronda a otra.',
        'En tu turno tiras los cinco dados. Después puedes plantarte o volver a tirar: guardas los dados que te sirven y tiras los demás. También puedes volver a tirar un dado que guardaste antes.',
        'Quien abre tiene hasta 3 tiradas, y las que usa son las que tienen como mucho los demás en esa ronda: si se planta en la primera, todos tienen una sola tirada. Al llegar a tu límite, te quedas con lo que tienes.',
      ],
    },
    {
      titulo: 'Las jugadas',
      texto: [
        'De menor a mayor: nada, pareja, doble pareja, trío, full (un trío y una pareja), escalera (A-K-Q-J-10 o K-Q-J-10-9), póquer (cuatro iguales) y repóquer (cinco iguales). La escalera gana al full.',
      ],
      ejemplos: ['jugadas'],
    },
    {
      titulo: 'Los desempates',
      texto: [
        'Con la misma jugada gana la de figura más alta: un trío de K gana a un trío de Q. Si la figura es la misma, decide la segunda figura (la pareja menor en la doble pareja, la pareja en el full) y luego los dados sueltos, de mayor a menor.',
        'Si al terminar la ronda dos o más tienen la mejor jugada, iguales en todo, juegan un desempate: cada uno tira los cinco dados una sola vez, y gana el mejor. Si vuelven a empatar, se repite.',
      ],
      ejemplos: ['desempate'],
    },
    {
      titulo: 'Ases comodín',
      texto: [
        'Es una opción. Cada as vale por la figura que más te convenga, o como as: con K, K, K, A y 9 tienes póquer de K. Con comodín se puede formar cualquier jugada, también el full y la escalera.',
      ],
    },
    {
      titulo: 'La partida',
      texto: [
        'Quien gana una ronda suma una ronda ganada. Gana la partida quien llega antes a las rondas elegidas: 2, 3 o 5.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Toca un dado para guardarlo o soltarlo; los guardados se levantan. «Tirar» tira los demás y dice cuántas tiradas te quedan, y «Plantarse» te deja con lo que tienes. En la lista de la ronda ves la jugada de cada uno y quién va ganando. Al terminar la ronda sale un resumen con todas las jugadas.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Guarda tu grupo más alto y vuelve a tirar el resto: con dos tiradas más, tres dados sueltos mejoran a menudo una pareja o un trío.',
        'Si no abres, no te arriesgues: plántate en cuanto ganes a la mejor jugada de la mesa. Si abres, plantarte pronto con una buena jugada deja a los demás con menos tiradas para alcanzarte.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Los dados de póquer, con las figuras de la baraja en lugar de puntos, se usan al menos desde el siglo XIX, y en España son el juego de cubilete de bar por excelencia. Las reglas cambian de un sitio a otro, sobre todo el orden de la escalera y el full y lo que vale el as: aquí se siguen las de la Enciclopedia de los juegos de mesa.',
      ],
    },
  ],

  farkle: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con seis dados, de 2 a 6 jugadores, cada uno por su cuenta. En tu turno tiras los dados, apartas los que puntúan y decides si sigues tirando o te plantas. Gana quien llega antes a 10.000 puntos (o a 5.000 en la partida corta).',
      ],
    },
    {
      titulo: 'El turno',
      texto: [
        'Empiezas tirando los seis dados. De cada tirada tienes que apartar al menos un dado que puntúe, y puedes apartar todos los que quieras de los que puntúan. Después eliges: tirar los dados que quedan para sumar más o plantarte y apuntar los puntos del turno.',
        'Si apartas los seis, vuelves a tirar los seis y sigues sumando en el mismo turno.',
      ],
    },
    {
      titulo: 'La puntuación',
      texto: [
        'Cada 1 vale 100 y cada 5 vale 50. Tres dados iguales de una misma tirada valen 100 por su número (tres 4 son 400), salvo tres 1, que valen 1.000. La escalera del 1 al 6 vale 1.000. Los demás dados sueltos no puntúan y no se pueden apartar.',
        'Solo cuenta lo que sale en una misma tirada: dos 2 de una tirada y uno de la siguiente no son un trío.',
      ],
      ejemplos: ['puntuacion'],
    },
    {
      titulo: 'El farkle',
      texto: [
        'Si una tirada no tiene ningún dado que puntúe, es un farkle: pierdes los puntos del turno y pasa el turno al siguiente.',
        'Tres farkles seguidos quitan además 1.000 puntos del marcador, que nunca baja de 0, y la cuenta vuelve a empezar. Plantarse la pone a cero.',
      ],
      ejemplos: ['turno'],
    },
    {
      titulo: 'La entrada',
      texto: [
        'Para apuntar por primera vez necesitas al menos 500 puntos en un turno. Hasta entonces no puedes plantarte con menos y sigues tirando. Una vez dentro, te puedes plantar con lo que sea.',
      ],
    },
    {
      titulo: 'Quedarse con los puntos',
      texto: [
        'Es una opción: tras un farkle, el siguiente puede quedarse con los puntos que se perdieron. Si su primera tirada puntúa, se los suma a los de su turno; si es farkle, se pierden también.',
      ],
    },
    {
      titulo: 'El final',
      texto: ['La partida termina en cuanto alguien llega a la meta al plantarse, y gana él.'],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Arriba está el marcador de todos, con quién no ha entrado aún y sus farkles seguidos. Toca los dados que quieres apartar: abajo ves lo que valen. «Tirar» aparta lo elegido y tira el resto, y «Plantarse» lo suma al marcador; los botones solo se activan si lo elegido puntúa. Los dados apartados del turno se quedan a la vista.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Aparta solo lo necesario cuando te quedan muchos dados: a veces es mejor apartar un 1 y tirar cinco que apartar un 1 y un 5 y tirar cuatro.',
        'Con uno o dos dados por tirar, el farkle es muy probable: plántate si ya tienes unos cientos de puntos. Con los seis dados de nuevo, sigue tirando.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego de dados de origen incierto que se juega en muchos países con nombres como Diez mil, Zilch o Hot dice, cada uno con su propia puntuación. Aquí se sigue la más extendida, con la entrada de 500 y la penalización de los tres farkles, y quedarse con los puntos como opción.',
      ],
    },
  ],

  cerdo: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con un dado, de 2 a 6 jugadores, cada uno por su cuenta. En tu turno tiras el dado las veces que quieras sumando lo que sale, y te plantas para apuntar esos puntos. Gana quien tiene más cuando termina la ronda en la que alguien llega a 100 (o a 50 en la partida corta).',
      ],
    },
    {
      titulo: 'El turno',
      texto: [
        'Empiezas tirando. Cada tirada suma lo que sale a los puntos del turno, y después eliges: tirar otra vez para sumar más o plantarte y apuntar los puntos del turno en el marcador.',
        'Si sale un 1, pierdes los puntos del turno y pasa el turno al siguiente. Lo que ya tenías en el marcador no se pierde.',
      ],
      ejemplos: ['turno'],
    },
    {
      titulo: 'Con dos dados',
      texto: [
        'Es una opción: se tiran dos dados y se suman los dos. Si sale un solo 1, pierdes los puntos del turno; si salen dos unos, además tu marcador vuelve a 0.',
      ],
    },
    {
      titulo: 'El final',
      texto: [
        'Cuando alguien se planta y llega a la meta, los jugadores que le siguen hasta el último de la mesa juegan su turno. Después termina la partida y gana quien tiene más puntos; si empatan, quien llegó antes a la meta.',
        'Así el primero no gana solo por empezar: los que vienen detrás tienen su oportunidad de pasarle.',
      ],
      ejemplos: ['final'],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Arriba está el marcador de todos, con quién ha llegado a la meta. En medio ves los puntos del turno y lo que tendría quien juega si se planta. «Tirar» tira el dado y «Plantarse» apunta lo del turno; solo puedes plantarte después de tirar.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Con un dado, plantarse con unos 20 en el turno es una buena regla; con dos dados, con unos 15.',
        'Arriesga más si vas por detrás, y si un rival está cerca de la meta, sigue tirando: plantarte con poco no te salvará. En la última ronda no pares hasta pasar al que va primero.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es uno de los juegos de dados más sencillos. Lo describió por escrito por primera vez John Scarne en 1945, con el nombre inglés de Pig, y hoy se usa en clase para explicar la probabilidad y para estudiar estrategias óptimas. Aquí se siguen las reglas de la Enciclopedia de los juegos de mesa, con la última ronda para los demás, y los dos dados como opción.',
      ],
    },
  ],

  dudo: [
    {
      titulo: 'El objetivo',
      texto: [
        'Cada jugador tiene cinco dados bajo su cubilete y solo ve los suyos. Se juega de 2 a 6, cada uno por su cuenta. Se apuesta cuántos dados de un número hay en toda la mesa y, quien se equivoca, pierde un dado. Gana el último que conserva dados.',
      ],
    },
    {
      titulo: 'La ronda',
      texto: [
        'Al empezar cada ronda, todos tiran sus dados a la vez. Quien abre hace la primera apuesta y después, por turnos, cada uno sube la apuesta anterior o duda de ella.',
        'Una apuesta dice una cantidad y un número: «cinco cuatros» quiere decir que, contando los dados de todos, hay al menos cinco cuatros.',
      ],
    },
    {
      titulo: 'Las apuestas',
      texto: [
        'Para subir hay que apostar más dados del mismo número, o los mismos o más de un número mayor: tras cuatro cincos valen cuatro seises o cinco treses, pero no cuatro treses.',
        'La cantidad nunca pasa de los dados que hay en la mesa.',
      ],
      ejemplos: ['subidas'],
    },
    {
      titulo: 'Los ases',
      texto: [
        'Los ases (los unos) son comodín: cuentan para el número apostado. Por eso hay más de cada número, y menos ases.',
        'Para pasar a apostar ases basta la mitad de la cantidad, redondeando hacia arriba: tras cinco cuatros valen tres ases. Para volver de ases a otro número hace falta el doble más uno: tras tres ases, siete. Quien abre no puede empezar con ases.',
      ],
      ejemplos: ['contar'],
    },
    {
      titulo: 'Dudar y calzar',
      texto: [
        'Si crees que la apuesta es falsa, di «¡Dudo!»: se levantan los cubiletes y se cuentan los dados del número, con los ases. Si hay al menos los apostados, pierde un dado quien duda; si no, quien apostó. Quien pierde el dado abre la ronda siguiente.',
        'Calzar es una opción: en tu turno dices que la apuesta es exacta. Si hay justo esos, recuperas un dado (nunca más de cinco) y, si no, pierdes uno. En los dos casos abres tú la ronda siguiente.',
      ],
      ejemplos: ['dudar'],
    },
    {
      titulo: 'La ronda palafico',
      texto: [
        'La primera vez que un jugador se queda con un solo dado, la ronda siguiente es palafico: la abre él y puede empezar con ases, los ases no son comodín y nadie puede cambiar de número, solo subir la cantidad. A cada jugador le toca una sola vez en la partida.',
      ],
    },
    {
      titulo: 'El final',
      texto: [
        'Quien pierde su último dado se queda fuera, y la ronda siguiente la abre el siguiente a su izquierda. La partida termina cuando solo un jugador conserva dados, y lo gana él.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Abajo ves tus dados; de cada rival, solo cuántos le quedan. Elige la cantidad con «−» y «+» y el número tocando un dado: solo se pueden elegir apuestas legales. «Apostar» hace la apuesta, «¡Dudo!» duda y, con la opción, «Calzo» calza. Al terminar la ronda sale un resumen con los dados de todos y los que cuentan marcados.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Cuenta tus dados del número y tus ases, y espera un tercio de los dados que no ves: con 15 dados ocultos, unos cinco de cada número. Duda cuando la apuesta pasa mucho de eso.',
        'Al subir, apuesta al número del que más tienes, y fíjate en lo que apuestan los demás: suelen tener algo de lo que dicen, aunque a veces van de farol.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'El Dudo es un juego de dados de farol muy popular en Chile, Perú y Bolivia, donde también se le llama cacho, como el cubilete. Juegos parecidos, con dados ocultos y apuestas sobre lo que hay en la mesa, se conocen en muchos sitios como dados mentirosos. Aquí se siguen las reglas de la Enciclopedia de los juegos de mesa, con los ases de comodín, el palafico y calzar como opción, como se juega hoy.',
      ],
    },
  ],

  generala: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con 5 dados, de 2 a 4 jugadores. Cada uno tiene una hoja con 11 casillas, y en cada turno llena una. Cuando todos tienen la hoja llena, gana quien suma más puntos.',
      ],
    },
    {
      titulo: 'El turno',
      texto: [
        'Tiras los 5 dados. Si quieres, guardas los que te sirven y vuelves a tirar los demás, hasta 3 tiradas en total. Después de cualquier tirada, y siempre tras la tercera, apuntas el resultado en una casilla libre de tu hoja.',
      ],
    },
    {
      titulo: 'Las casillas',
      texto: [
        'Del 1 al 6 apuntas la suma de los dados de ese número: con tres cuatros, 12 en los cuatros. Las jugadas valen fijo: escalera (1 a 5 o 2 a 6) 20, full (tres iguales y dos iguales) 30, póker (cuatro iguales) 40 y generala (cinco iguales) 50. La doble generala, 100, solo si ya tienes la generala apuntada.',
        'Si los dados no te sirven para ninguna casilla libre, tienes que tachar una: apuntas 0 en la que menos pierdas.',
      ],
      ejemplo: 'jugadas',
    },
    {
      titulo: 'Servida',
      texto: [
        'Si la escalera, el full o el póker salen en la primera tirada del turno, son «servidos» y valen 5 más. Una generala servida gana la partida en el acto (se puede quitar en las opciones).',
      ],
      ejemplo: 'servida',
    },
    {
      titulo: 'El Yacht',
      texto: [
        'En las opciones puedes elegir las reglas del Yacht: se juega igual, con 5 dados y hasta 3 tiradas, pero la hoja tiene 12 casillas. Del 1 al 6, como en la Generala. El full vale la suma de los cinco dados y el póker, la de los cuatro iguales. La escalera menor (1 a 5) y la mayor (2 a 6) valen 30 cada una, «a elegir» vale la suma de los dados, sean los que sean, y el Yacht (cinco iguales) vale 50.',
        'En el Yacht no hay jugadas servidas ni bono: lo que sale en la primera tirada vale lo mismo, y el total es la suma de las casillas.',
      ],
      ejemplo: 'yacht',
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Pulsa «Tirar los dados». Toca los dados que quieras guardar (suben y se marcan) y vuelve a tirar. En tu columna de la hoja, cada casilla libre muestra los puntos que te daría; tócala para apuntar.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Guarda los dados del número que más se repite: abren el camino al póker y a la generala y, si no sale, sirven para su número.',
        'No taches pronto la generala ni el póker: son las casillas que más valen. Si tienes que tachar, empieza por los unos.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'La Generala desciende de los juegos de dados y cubilete que llegaron de España, emparentados con el póker de dados, y se juega en Argentina, Uruguay y Chile, donde es costumbre en reuniones familiares. Juegos parecidos, con hojas de casillas y tres tiradas, se hicieron populares en todo el mundo en el siglo XX.',
      ],
    },
  ],

  reversi: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega entre dos, uno con fichas negras y otro con blancas, en un tablero de 8 × 8. Empieza con cuatro fichas en el centro y empiezan las negras. Gana quien tiene más fichas de su color cuando ya nadie puede jugar.',
      ],
    },
    {
      titulo: 'Poner y voltear',
      texto: [
        'En tu turno pones una ficha de tu color de modo que encierre, en línea recta (horizontal, vertical o diagonal), una o más fichas del rival entre la nueva y otra tuya. Todas las fichas encerradas, en todas las direcciones a la vez, se voltean y pasan a ser tuyas.',
      ],
      ejemplo: 'voltear',
    },
    {
      titulo: 'Pasar y fin',
      texto: [
        'Si no puedes poner en ninguna casilla, pasas y vuelve a jugar el rival. La partida termina cuando ninguno de los dos puede poner, casi siempre con el tablero lleno: se cuentan las fichas.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Cuando te toca, las casillas donde puedes poner llevan un punto: toca una y las fichas que encierras giran a tu color. El número junto a cada nombre son sus fichas. Si no tienes jugada, pulsa «Pasar».',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Las esquinas valen oro: una ficha en una esquina ya no se puede voltear. Evita las casillas pegadas a una esquina libre, que se la regalan al rival.',
        'Al principio no importa tener muchas fichas: importa tener muchas jugadas y dejar pocas al rival.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'El Reversi se inventó en Inglaterra a finales del siglo XIX y fue muy popular en su época. En los años setenta del siglo XX se volvió a hacer famoso con otro nombre comercial, con la misma posición inicial que se usa aquí. Hoy hay torneos y campeonatos del mundo, y es uno de los primeros juegos de tablero en los que los ordenadores superaron a las personas.',
      ],
    },
  ],

  molino: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega entre dos, con 9 fichas cada uno, en un tablero de tres cuadrados unidos por líneas, con 24 puntos. Quien consigue tres fichas suyas en línea hace un molino y quita una ficha al rival. Pierde quien se queda con dos fichas o no puede mover.',
      ],
    },
    {
      titulo: 'Poner y mover',
      texto: [
        'Primero, por turnos, cada uno pone sus 9 fichas en puntos libres. Después, cada uno mueve una ficha suya por una línea a un punto vecino libre.',
        'Cuando a un jugador le quedan solo tres fichas, puede «volar»: llevar una a cualquier punto libre (se puede quitar en las opciones).',
      ],
    },
    {
      titulo: 'El molino',
      texto: [
        'Tres fichas tuyas en una línea del tablero (un lado de un cuadrado o una de las líneas que los unen) forman un molino. Al hacerlo, quitas una ficha del rival que no esté en un molino; si todas lo están, puedes quitar cualquiera. Abrir un molino y volver a cerrarlo vale otra vez.',
      ],
      ejemplo: 'molino',
    },
    {
      titulo: 'Fin',
      texto: [
        'Pierde quien se queda con dos fichas, o quien no puede mover cuando le toca. Si pasan 50 jugadas de mover sin que nadie haga molino, la partida es tablas.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Mientras pones, toca un punto marcado. Para mover, toca una ficha tuya y después uno de los puntos marcados. Tras un molino, las fichas del rival que puedes quitar se marcan: toca una.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Al poner, no busques el molino enseguida: ocupa los puntos de cruce (los medios del cuadrado del centro) y deja tus fichas con sitio para moverse.',
        'Lo mejor es un «molino de ida y vuelta»: dos molinos que comparten fichas, de modo que cada movimiento cierra uno.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es uno de los juegos de tablero más antiguos: se han encontrado tableros grabados en piedra de época romana y en templos de distintas épocas, y fue muy popular en la Europa medieval, donde aparece en el Libro de los juegos de Alfonso X. Se le conoce como molino, alquerque de nueve o tres en raya grande, y en inglés como «nine men’s morris».',
      ],
    },
  ],

  omaha: [
    {
      titulo: 'El objetivo',
      texto: [
        'Un torneo de póker de 2 a 6 jugadores, como el Texas Hold’em: cada uno empieza con 100 fichas, quien se queda sin ellas queda eliminado y gana el último. Las ciegas empiezan en 1/2 y suben cada 10 manos.',
      ],
    },
    {
      titulo: 'Dos propias y tres comunes',
      texto: [
        'Cada jugador recibe 4 cartas tapadas, y en la mesa salen 5 comunes: 3 en el flop, 1 en el turn y 1 en el river, con una ronda de apuestas antes y después de cada una.',
        'Tu jugada es la mejor mano de póker con exactamente dos de tus cartas y exactamente tres de la mesa. Ni una más ni una menos: con cuatro corazones en la mano y uno solo en la mesa no tienes color.',
      ],
      ejemplo: 'color',
    },
    {
      titulo: 'El límite del bote',
      texto: [
        'Con el límite del bote, que es como más se juega, nadie puede subir más que el bote. La subida más alta es igualar y añadir todo lo que haya en la mesa después de igualar. También se puede jugar sin límite, en las opciones.',
      ],
      ejemplo: 'limite',
    },
    {
      titulo: 'El showdown',
      texto: [
        'Si todos se retiran menos uno, ese se lleva el bote. Si no, se enseñan las cartas y gana la mejor jugada de dos propias y tres comunes. En el resumen se ven atenuadas las dos cartas de cada mano que no se usan.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Antes del flop busca cartas que trabajen juntas: parejas altas, cartas seguidas y dos de un mismo palo. Después, recuerda que con cuatro cartas todos tienen más opciones: una pareja o una doble pareja ganan menos que en el Hold’em, y un color sin el As puede perder contra otro más alto.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'El Omaha apareció en los casinos de Las Vegas en los años ochenta como una variante del Texas Hold’em con más cartas, y se hizo popular sobre todo en Europa con las apuestas con límite del bote. Hoy es el segundo póker más jugado del mundo.',
      ],
    },
  ],

  pokerChino: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega de 2 a 4, cada uno por su cuenta, con la baraja francesa y sin apuestas. Cada uno recibe 13 cartas y las ordena en tres manos de póker. Después se comparan con las de cada rival, y gana quien suma más puntos al acabar las manos.',
      ],
    },
    {
      titulo: 'Las tres filas',
      texto: [
        'Las cartas se colocan en tres filas: arriba 3, en medio 5 y abajo 5. Todos colocan a la vez, sin turnos, y cada uno confirma cuando ha terminado.',
        'Abajo tiene que valer al menos tanto como en medio, y en medio al menos tanto como arriba. Si no, la mano es falta. Arriba, con 3 cartas, solo cuentan la pareja, el trío y la carta alta: tres cartas seguidas o del mismo palo no son escalera ni color.',
      ],
      ejemplo: 'filas',
    },
    {
      titulo: 'Los puntos',
      texto: [
        'Cada jugador se compara con cada rival, fila por fila. Cada fila ganada vale +1 y cada fila perdida −1. Quien gana las tres filas a un rival le hace scoop y se lleva 6 en vez de 3. Quien hace falta paga 6 a cada rival que no la hace.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Los naturales',
      texto: [
        'Con la opción activada, algunas manos cobran sin comparar filas: el dragón (del 2 al As, 13 puntos), seis parejas (6 puntos), tres escaleras (4 puntos) y tres colores (3 puntos). Con el dragón o las seis parejas no hace falta ni colocar.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Toca una carta de tu mano y después la fila donde va. Para devolverla a la mano, tócala en su fila. Cada fila llena dice la jugada que forma, y la mesa te avisa si tus filas hacen falta.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Empieza por abajo: pon ahí tu mejor mano de cinco cartas, después la mejor del resto en medio, y mira qué queda arriba. A veces conviene bajar un poco abajo para poner una pareja arriba, que gana muchas veces.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'El póker chino viene de juegos de cartas del sur de China y del sudeste asiático, como el pusoy de Filipinas, en los que se ordenan las cartas en varias manos. Se hizo popular entre los jugadores de póker en los años noventa porque no tiene apuestas y se puede calcular la mejor colocación.',
      ],
    },
  ],

  giley: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega de 2 a 5, cada uno por su cuenta, con la baraja española sin ochos, nueves, cuatros, cincos ni seises: 28 cartas. Es un torneo: cada uno empieza con 100 fichas, quien se queda sin ellas queda eliminado y gana el último que queda.',
      ],
    },
    {
      titulo: 'Los puntos',
      texto: [
        'El As vale 11; el Rey, el Caballo, la Sota, el Tres y el Dos valen 10, y el Siete vale 7. Tu jugada es la suma de tus cartas de un mismo palo, el que más sume: las de otros palos no cuentan. Con las cuatro del mismo palo tienes un giley, la mejor jugada.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'La mano',
      texto: [
        'En cada mano, quien da pone una postura en el bote: 2 fichas, que suben cada 10 manos. Reparte 2 cartas a cada uno y hay un primer envite; los que siguen reciben 2 cartas más y hay un segundo envite; después cada uno se descarta de las cartas que quiera, de 0 a 4, y hay un envite final.',
        'Habla siempre primero la mano, el siguiente a quien da, y el turno de dar pasa al siguiente en cada mano.',
      ],
    },
    {
      titulo: 'Los envites',
      texto: [
        'En tu turno puedes pasar si nadie ha envidado, envidar, aceptar el envite más alto, reenvidar o decir «No quiero» y dejar la mano. No hay límite, pero nadie puede poner más fichas de las que tiene: quien las pone todas va con todo.',
        'Si pasan todos, siguen todos. Si alguien envida y nadie acepta, se lleva el bote sin enseñar sus cartas.',
      ],
    },
    {
      titulo: 'Quién gana',
      texto: [
        'Tras el envite final, los que siguen enseñan sus cartas, también si todos pasaron, y gana quien tiene más puntos. Si hay empate, gana el que esté más cerca de la mano.',
        'Si alguien va con todo, lo que los demás envidan por encima va a un bote aparte que solo pueden ganar ellos.',
      ],
      ejemplo: 'desempate',
    },
    {
      titulo: 'Consejos',
      texto: [
        'Con las dos primeras cartas, envida con dos del mismo palo y acepta con un As. Al descartarte, quédate con las cartas de tu mejor palo y cambia las demás.',
        'Fíjate en cuántas cartas cambia cada rival: quien se queda con todas suele tener un giley, y quien cambia tres no tenía casi nada.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'El giley es un viejo juego de envite español que se jugaba mucho en los pueblos con grandes ferias de ganado, y por eso también lo llamaban «juego de gitanos». Su nombre parece venir de la germanía, la jerga de los bajos fondos, y por su fama de juego de vicio se jugaba más en casinos y casas que a la vista de todos. Se parece al golfo y, de lejos, al póquer: también se envida entre reparto y reparto y se busca reunir cartas de un mismo palo.',
      ],
    },
  ],

  eleusis: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega de 2 a 6, cada uno por su cuenta, con dos barajas francesas. Al empezar cada ronda la app piensa una regla secreta que dice qué carta puede seguir a la anterior, y nadie la conoce. Cada uno recibe 12 cartas, y gana quien se queda con menos.',
      ],
    },
    {
      titulo: 'La regla secreta',
      texto: [
        'Una carta boca arriba empieza la fila. Cada carta que se juega se compara con la anterior, que es la última carta correcta de la fila: si cumple la regla, va a la fila; si no, queda debajo de la anterior, a la vista de todos. Las reglas hablan del color, del palo, del número o de si es par o impar.',
      ],
      ejemplo: 'jugar',
    },
    {
      titulo: 'El turno',
      texto: [
        'En tu turno juegas una carta de tu mano. Si no vale, robas 2. También puedes decir «No tengo jugada»: si tienes razón, te quedas con 4 cartas menos; si no, la app juega por ti una carta que valía y robas 3.',
        'O puedes adivinar la regla eligiéndola de la lista. Si aciertas, la ronda termina; si fallas, robas 3 y esa regla queda descartada.',
      ],
    },
    {
      titulo: 'Deducir la regla',
      texto: [
        'Cada carta de la fila y cada rechazada te dan pistas: las reglas que no las explican quedan descartadas. Mira qué tienen en común las correctas con su anterior, y qué falló en las rechazadas.',
      ],
      ejemplo: 'deducir',
    },
    {
      titulo: 'Fin de la ronda y puntos',
      texto: [
        'La ronda termina cuando alguien se queda sin cartas, cuando alguien adivina la regla o cuando se acaba el mazo, y entonces se desvela la regla. Cada uno se apunta las cartas que le quedan; quien se quedó sin cartas o adivinó se apunta 0.',
        'Se juegan tantas rondas como jugadores, cada una con una regla nueva, y gana quien tiene menos puntos al final.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Toca una carta de tu mano para jugarla. «Adivinar la regla» abre la lista de reglas; las descartadas aparecen tachadas. Con la opción «Todas» entran también las reglas que comparan números o combinan dos condiciones.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Al principio, juega cartas que te enseñen algo: una carta muy distinta de la anterior descarta muchas reglas de golpe. Cuando te queden pocas reglas posibles, arriésgate a adivinar: acertar te deja a 0 y fallar solo cuesta 3 cartas.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'El Eleusis lo inventó Robert Abbott en 1956 y lo dio a conocer Martin Gardner en sus columnas de juegos matemáticos. Se ha usado para explicar cómo trabaja la ciencia: se observan casos, se proponen hipótesis y se descartan las que no encajan. Su nombre viene de los misterios de Eleusis de la antigua Grecia.',
      ],
    },
  ],

  tamalou: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega de 2 a 6, cada uno por su cuenta, con una baraja francesa. Cada carta vale su número: el As 1, la J 11, la Q 12 y la K 13. Tienes una fila de cartas boca abajo y quieres que sumen lo menos posible; lo difícil es recordar qué tienes y dónde.',
        'Al empezar cada ronda recibes 4 cartas en fila y solo miras las 2 del centro. La fila no se puede reordenar.',
      ],
    },
    {
      titulo: 'El turno',
      texto: [
        'En tu turno puedes robar del mazo: ves la carta y la cambias por una de tu fila, que va boca arriba al pozo, o la descartas. También puedes tomar la carta del pozo y cambiarla por una de tu fila; esa carta queda boca arriba, a la vista de todos.',
        'O puedes cantar «¡Tamalou!» si crees que sumas menos que nadie: los demás juegan un último turno y se destapan las cartas.',
      ],
    },
    {
      titulo: 'Los poderes',
      texto: [
        'Si robas del mazo una carta del 7 a la Q y la descartas sin cambiarla, puedes usar su poder: el 7 y el 8 te dejan mirar una carta tuya, el 9 y el 10 espiar una de un rival, y la J y la Q cambiar una carta tuya por una de un rival sin mirarlas. Lo que ves solo lo ves tú, pero todos saben qué carta miraste.',
      ],
      ejemplo: 'poderes',
    },
    {
      titulo: 'Igualar',
      texto: [
        'Tras cada descarte, por orden y empezando por quien descartó, cada uno puede tirar al pozo una carta de su fila del mismo número. Si aciertas, te quitas la carta. Si fallas, la carta queda boca arriba y robas otra de castigo sin mirarla.',
      ],
    },
    {
      titulo: 'Fin de la ronda y puntos',
      texto: [
        'La ronda termina cuando todos han jugado tras el «¡Tamalou!» o cuando se acaba el mazo. Cada uno suma sus cartas. Si quien cantó tiene menos que nadie, se apunta 0; si empata, él y los empatados se apuntan 0; y si alguien tiene menos, quien cantó se apunta su suma más 10, y los que tienen menos, 0.',
        'Se juegan tantas rondas como jugadores, y gana quien tiene menos puntos al final.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Toca el mazo para robar, o el pozo y después tu carta para tomarlo. Con la carta robada, toca la carta de tu fila que cambias o pulsa «Descartar». Para usar un poder, toca las cartas; lo que miras se enseña un momento y vuelve a taparse, salvo que actives «Recordar las cartas vistas».',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Quítate pronto las cartas altas que conoces y usa el 7 y el 8 para conocer las tuyas. Fíjate en lo que miran y cambian los demás: si alguien cambia una carta contigo, probablemente te ha dado una alta.',
        'Canta cuando estés seguro: si alguien suma menos, te llevas 10 de castigo.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'El Tamalou pertenece a una familia de juegos de memoria con cartas boca abajo que se juegan en muchos países con nombres distintos; en España también se conoce como Cabo. Su nombre viene del francés «t’as mal où?» («¿dónde te duele?»), lo que se dice al cantar.',
      ],
    },
  ],

  continental: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega de 2 a 6, cada uno por su cuenta, con dos barajas francesas y 4 comodines (tres barajas y 6 comodines a partir de 5). La partida son siete manos y en cada una hay que hacer un contrato fijo. Las cartas que te quedan en la mano cuando otro cierra suman puntos, y gana quien tiene menos al final.',
      ],
    },
    {
      titulo: 'Tríos, escaleras y comodines',
      texto: [
        'Un trío son 3 o más cartas del mismo número, de cualquier palo. Una escalera son 4 o más cartas seguidas del mismo palo; puede dar la vuelta por el As (Q-K-A-2). El comodín sustituye a cualquier carta, pero en una escalera no puede haber dos comodines seguidos.',
      ],
    },
    {
      titulo: 'Los contratos',
      texto: [
        'Cada mano tiene su contrato, de menos a más difícil, y se reparte una carta más de las que hacen falta.',
      ],
      ejemplo: 'contratos',
    },
    {
      titulo: 'El turno',
      texto: [
        'En tu turno robas una carta del mazo o te llevas la del pozo, y terminas descartando una. Cuando tienes el contrato puedes bajarte: pones esas combinaciones en la mesa. Desde entonces, en tus turnos colocas cartas en cualquier combinación de la mesa, tuya o ajena, y puedes cambiar el comodín de una escalera por la carta que sustituye.',
      ],
    },
    {
      titulo: 'Robar de contra',
      texto: [
        'Si al que le toca no se lleva el descarte, los demás que aún no se han bajado pueden comprarlo por orden, llevándose además una carta del mazo como castigo. Cada uno puede comprar tres veces por mano como mucho.',
      ],
    },
    {
      titulo: 'Cerrar y puntuar',
      texto: [
        'Cierra quien se queda sin cartas, descartando la última o colocándolas todas. Los demás se apuntan sus cartas; quien se baja y cierra en el mismo turno se apunta −10.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Carioca',
      texto: [
        'Con la opción Carioca se juega como en Chile: ocho rondas de 12 cartas, la última con cuatro tríos, el comodín vale 30 y el As no puede ir entre el Rey y el 2. Las reglas del Carioca cambian de una familia a otra; esta es una versión común.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Para bajarte, elige las cartas de todo el contrato y pulsa «Bajarse». Para colocar, elige una carta y toca la combinación. Cuando puedes comprar de contra, la mesa te enseña la carta y eliges entre comprarla o dejarla.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'No te deshagas de los comodines: valen mucho y completan cualquier contrato. Compra de contra solo cartas que te acerquen al contrato, porque cada compra te deja una carta más en la mano.',
        'Cuando alguien se ha bajado, suelta las cartas altas que no te sirvan: si cierra, te pesarán menos.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'El Continental pertenece a la familia de los rummies por contratos, que se popularizaron en el siglo XX con nombres como Contract Rummy o Shanghai. En España se juega desde hace décadas con este nombre, y en Chile su pariente, el Carioca, es uno de los juegos de cartas más populares en las reuniones familiares.',
      ],
    },
  ],

  ajedrez: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega entre dos en un tablero de 8 × 8, uno con las blancas y otro con las negras, cada uno con un rey, una dama, dos torres, dos alfiles, dos caballos y ocho peones. Empiezan las blancas. Gana quien da jaque mate: ataca al rey rival de forma que no pueda escapar.',
      ],
    },
    {
      titulo: 'Cómo se mueven las piezas',
      texto: [
        'El rey se mueve una casilla en cualquier dirección. La dama, tantas como quiera en línea recta o en diagonal; la torre, en línea recta; el alfil, en diagonal. El caballo salta en «L» (dos casillas en una dirección y una de lado) por encima de las demás piezas. El peón avanza una casilla (dos desde su casilla inicial) y captura en diagonal hacia delante.',
        'Salvo el caballo, ninguna pieza salta por encima de otra. Se captura ocupando la casilla de una pieza rival.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'Jugadas especiales',
      texto: [
        'Enroque: el rey va dos casillas hacia una torre y la torre salta al otro lado del rey. Solo se puede si ninguno de los dos se ha movido, no hay piezas entre ellos, el rey no está en jaque y no pasa ni cae en una casilla atacada.',
        'Captura al paso: si un peón rival avanza dos casillas y queda al lado de uno tuyo, en la jugada siguiente puedes capturarlo como si hubiera avanzado una. Promoción: el peón que llega a la última fila se convierte en dama, torre, alfil o caballo.',
      ],
    },
    {
      titulo: 'El Ajedrez 960',
      texto: [
        'En las opciones puedes elegir la variante 960: las piezas de atrás se colocan al azar en cada partida, con los alfiles en casillas de distinto color y el rey entre las dos torres, y las negras quedan en espejo. Hay 960 posiciones posibles y la mesa te dice el número de la tuya; la clásica es la 518. Todo lo demás se juega igual.',
        'El enroque deja el rey y la torre donde en el clásico: en el corto, el rey en g1 y la torre en f1; en el largo, el rey en c1 y la torre en d1 (g8, f8, c8 y d8 con las negras). Las casillas por las que pasan tienen que estar libres y el rey no puede estar en jaque ni pasar por una casilla atacada. Para enrocar, toca el rey y después la casilla donde acaba o la torre; si el rey ya está en esa casilla, toca la torre. Si la casilla vale también para una jugada normal del rey, la mesa te pregunta qué quieres hacer.',
      ],
      ejemplo: 'enroques960',
    },
    {
      titulo: 'Jaque y jaque mate',
      texto: [
        'Un rey atacado está en jaque, y nunca puedes dejar tu rey en jaque: hay que salir moviendo el rey, tapando el ataque o capturando la pieza que ataca. Si no hay forma, es jaque mate y la partida termina.',
      ],
      ejemplo: 'pastor',
    },
    {
      titulo: 'Tablas',
      texto: [
        'La partida termina en tablas si el que mueve no está en jaque y no tiene ninguna jugada (rey ahogado), si la misma posición se repite tres veces, si pasan 50 movimientos de cada uno sin capturas ni movimientos de peón, o si no queda material para dar mate (por ejemplo, solo los reyes).',
      ],
    },
    {
      titulo: 'Reloj, tablas y rendirse',
      texto: [
        'Contra la IA y en red puedes jugar con reloj: 5, 10 o 15 minutos para cada uno. Corre el tuyo mientras te toca, también si tienes que contestar unas tablas. Si se te acaba el tiempo pierdes, salvo que el rival no tenga material para darte mate, y entonces son tablas. En red, el tiempo lo mide el servidor.',
        'En tu turno, antes de mover, puedes ofrecer tablas: la IA solo las acepta si va claramente peor. También puedes rendirte.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Toca una pieza y después una de las casillas marcadas; al coronar, elige la pieza. La última jugada se queda resaltada y el rey en jaque se marca en rojo. Debajo del tablero tienes la partida anotada. Contra la IA, «Deshacer» devuelve tu última jugada y la respuesta de la IA.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Al empezar, ocupa el centro con los peones, saca los caballos y los alfiles, y enroca pronto para poner el rey a salvo. No muevas la dama demasiado pronto.',
        'Antes de cada jugada, mira qué amenaza el rival y no dejes piezas sin defender. Cuenta el valor de lo que cambias: un caballo por un peón es un mal negocio.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'El ajedrez viene del chaturanga de la India, de hacia el siglo VI, que pasó a Persia y al mundo árabe y llegó a Europa por la península ibérica. Alfonso X lo describió en su libro de juegos de 1283. A finales del siglo XV la dama y el alfil ganaron sus movimientos largos, y así nació el ajedrez de hoy; el primer campeonato del mundo oficial se jugó en 1886.',
      ],
    },
  ],

  backgammon: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega entre dos, con 15 fichas cada uno, en un tablero de 24 puntos. Cada jugador mueve en sentido contrario al otro, desde su punto 24 hacia su casa (los puntos 1 a 6). Gana quien saca antes todas sus fichas del tablero.',
        'Para empezar, cada uno tira un dado: empieza quien saca más y juega como primera tirada esos dos dados. Después, en cada turno se tiran dos dados.',
      ],
    },
    {
      titulo: 'Mover',
      texto: [
        'Por cada dado se mueve una ficha tantos puntos como marca; puede ser la misma ficha dos veces. Con dobles, el número se juega cuatro veces. No se puede caer en un punto con dos o más fichas del rival.',
        'Hay que usar todos los dados que se pueda; si solo se puede usar uno, el mayor. Si no se puede mover nada, se pierde el turno.',
      ],
    },
    {
      titulo: 'Comer y la barra',
      texto: [
        'Si una ficha cae en un punto con una sola ficha del rival, la come: esa ficha va a la barra. Quien tiene fichas en la barra tiene que entrarlas en la casa del rival antes de mover ninguna otra: con un 4 entra en el punto 21, con un 1 en el 24.',
      ],
    },
    {
      titulo: 'Sacar fichas',
      texto: [
        'Cuando tienes las 15 fichas en tu casa, puedes empezar a sacarlas: con un 4 sacas una ficha del punto 4. Con un dado mayor que tu punto más alto, sacas una de ese punto. Si te comen una ficha mientras sacas, tienes que volver a tenerlas todas en casa antes de seguir.',
      ],
    },
    {
      titulo: 'Valor de la partida, el cubo y el match',
      texto: [
        'La partida vale 1 punto; 2 (gammon) si el rival no ha sacado ninguna ficha, y 3 (backgammon) si además le queda alguna en la barra o en tu casa. Ese valor se multiplica por el cubo.',
        'Antes de tirar, puedes doblar si el cubo está en el centro o es tuyo. El rival acepta, y se queda el cubo con el doble de valor, o rechaza y pierde la partida por lo que valía. Se juegan partidas hasta que alguien llega a los puntos del match; en la partida siguiente a que alguien se quede a un punto (la partida Crawford) no se puede doblar.',
      ],
      ejemplo: 'valor',
    },
    {
      titulo: 'El Nackgammon',
      texto: [
        'En las opciones puedes elegir la salida del Nackgammon: cada uno empieza con 2 fichas en su punto 24, 2 en el 23, 4 en el 13, 3 en el 8 y 4 en el 6. Con cuatro fichas atrás en vez de dos, las partidas son más largas y hay más lucha por los puntos de atrás. Todo lo demás se juega igual, y cada partida del match empieza con esa salida.',
      ],
      ejemplo: 'salidas',
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Toca una ficha marcada y después uno de sus destinos: cada movimiento usa un dado, y los dados usados se atenúan. «Deshacer» devuelve el último movimiento. Al usar todos los dados, el turno se juega solo. Si no puedes doblar, los dados se tiran solos. Los movimientos del rival se quedan resaltados.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Haz puntos (dos fichas juntas) en tu casa y delante de ella, sobre todo seguidos: le cierran el paso al rival. Evita dejar fichas solas donde el rival las alcance con muchas tiradas.',
        'Cuando vas por delante en la carrera, corre y deja de arriesgar. Dobla cuando tengas una ventaja clara, y acepta mientras te quede una de cada cuatro opciones de ganar.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Los juegos de carreras con dados son de los más antiguos que se conocen: hace casi 5.000 años ya se jugaban en Mesopotamia. Los romanos jugaban a la tabula, y en la Edad Media el juego de las tablas se describe en el libro de juegos de Alfonso X. El cubo de doblar se inventó en Nueva York en los años veinte del siglo XX, y con él llegaron los matches y los torneos.',
      ],
    },
  ],

  plakoto: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega entre dos en el tablero del Backgammon, con 15 fichas cada uno. Al empezar, cada jugador tiene sus 15 fichas en su punto 24, y las mueve en sentido contrario al otro hasta su casa (los puntos 1 a 6). Gana quien saca antes todas sus fichas del tablero.',
        'Para empezar, cada uno tira un dado: empieza quien saca más y juega como primera tirada esos dos dados. Después, en cada turno se tiran dos dados.',
      ],
    },
    {
      titulo: 'Mover',
      texto: [
        'Por cada dado se mueve una ficha tantos puntos como marca; puede ser la misma ficha dos veces. Con dobles, el número se juega cuatro veces. Hay que usar todos los dados que se pueda; si solo se puede usar uno, el mayor. Si no se puede mover nada, se pierde el turno.',
        'No se puede caer en un punto con dos o más fichas del rival, ni en uno donde el rival tiene una ficha atrapando a otra tuya.',
      ],
    },
    {
      titulo: 'Atrapar',
      texto: [
        'Aquí no se come. Si caes en un punto con una sola ficha del rival, la atrapas: se queda debajo de la tuya y no puede moverse, y el punto es tuyo. Puedes poner más fichas tuyas encima.',
        'Cuando la última ficha tuya se va de ese punto, la del rival queda libre. Una ficha atrapada lejos de su casa es un lastre: no puede avanzar y no deja sacar fichas a su dueño.',
      ],
      ejemplo: 'atrapar',
    },
    {
      titulo: 'La madre',
      texto: [
        'La madre es la última ficha que te queda sola en tu punto 24, el de salida. Si el rival la atrapa, pierdes la partida en el acto y vale 2 puntos. Por eso no conviene dejarla sola mientras las fichas del rival puedan llegar a ese punto.',
      ],
    },
    {
      titulo: 'Sacar fichas',
      texto: [
        'Cuando tienes las 15 fichas en tu casa, también las atrapadas, puedes sacar las libres: con un 4 sacas una ficha del punto 4. Con un dado mayor que tu punto más alto, sacas una de ese punto. Una ficha tuya atrapada fuera de casa no te deja sacar.',
      ],
    },
    {
      titulo: 'Valor de la partida y el match',
      texto: [
        'La partida vale 1 punto, o 2 si el rival no ha sacado ninguna ficha. Atrapar la madre del rival también vale 2. No hay cubo de doblar. Se juegan partidas hasta que alguien llega a los puntos del match.',
      ],
      ejemplo: 'valor',
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Pulsa «Tirar» y después toca una ficha marcada y uno de sus destinos: cada movimiento usa un dado, y los dados usados se atenúan. «Deshacer» devuelve el último movimiento. Al usar todos los dados, el turno se juega solo. Las fichas atrapadas se ven más pequeñas, debajo de la que las atrapa, y la madre lleva una marca.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Atrapar una ficha del rival cerca de su punto de salida es lo mejor que puede pasarte: se queda sin avanzar mucho tiempo. Al revés, no dejes fichas solas donde el rival pueda atraparlas.',
        'Saca pronto las fichas de tu punto 24, pero no dejes la madre sola cuando el rival pueda alcanzarla.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'El Plakoto es uno de los tres juegos del Tavli, la forma en que se juega a las tablas en Grecia, junto con el Portes, que es casi el Backgammon, y el Fevga. Su nombre viene de «plakono», aplastar. Juegos parecidos, en los que la ficha se atrapa en vez de comerse, se jugaban ya en el Imperio bizantino y en Turquía, donde se llama Mahbusa, y no se sabe bien cuál es el más antiguo.',
      ],
    },
  ],
  fevga: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega entre dos en el tablero del Backgammon, con 15 fichas cada uno. Al empezar, cada jugador tiene sus 15 fichas en su punto 24, en esquinas opuestas del tablero, y los dos las mueven en el mismo sentido, uno detrás del otro, hasta su casa (los puntos 1 a 6). El punto 24 de cada uno es el 12 del otro. Gana quien saca antes todas sus fichas.',
        'Para empezar, cada uno tira un dado: empieza quien saca más y juega como primera tirada esos dos dados. Después, en cada turno se tiran dos dados.',
      ],
    },
    {
      titulo: 'Mover',
      texto: [
        'Por cada dado se mueve una ficha tantos puntos como marca; puede ser la misma ficha dos veces. Con dobles, el número se juega cuatro veces. Hay que usar todos los dados que se pueda; si solo se puede usar uno, el mayor. Si no se puede mover nada, se pierde el turno.',
        'Aquí no se come ni se atrapa: no se puede caer en un punto donde hay fichas del rival, aunque sea una sola. Una ficha basta para cerrar un punto.',
      ],
    },
    {
      titulo: 'La primera ficha',
      texto: [
        'Al principio solo puede salir una ficha de tu punto 24. Hasta que esa primera ficha llega al cuadrante donde empieza el rival (tus puntos 7 a 12) o más allá, no puedes mover otra del 24; tus demás fichas, si ya habían salido, sí.',
      ],
      ejemplo: 'primera',
    },
    {
      titulo: 'Barreras',
      texto: [
        'No puedes tener seis puntos seguidos en el camino del rival si no le queda ninguna ficha delante de ellos: lo dejarías sin poder pasar. Con una ficha suya ya delante, la barrera sí vale. Esto se mira en cada movimiento.',
      ],
      ejemplo: 'barrera',
    },
    {
      titulo: 'Sacar fichas',
      texto: [
        'Cuando tienes las 15 fichas en tu casa, puedes sacarlas: con un 4 sacas una ficha del punto 4. Con un dado mayor que tu punto más alto, sacas una de ese punto.',
      ],
    },
    {
      titulo: 'Valor de la partida y el match',
      texto: [
        'La partida vale 1 punto, o 2 si el rival no ha sacado ninguna ficha. No hay cubo de doblar. Se juegan partidas hasta que alguien llega a los puntos del match.',
      ],
      ejemplo: 'valor',
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Pulsa «Tirar» y después toca una ficha marcada y uno de sus destinos: cada movimiento usa un dado, y los dados usados se atenúan. «Deshacer» devuelve el último movimiento. Al usar todos los dados, el turno se juega solo.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Lleva pronto tu primera ficha hasta el cuadrante de salida del rival, para poder sacar las demás. Después, ocupa puntos seguidos delante de las fichas del rival: con una sola ficha ya lo frenas.',
        'No te quedes atrás en la carrera: si el rival te cierra el camino, tus fichas se amontonan y pierdes tiradas.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'El Fevga es uno de los tres juegos del Tavli, la forma en que se juega a las tablas en Grecia, junto con el Portes y el Plakoto; en una partida de Tavli se van alternando. Su nombre significa «huye» o «vete». Es de la familia de las tablas en las que los dos corren en el mismo sentido, como el Narde de Rusia y Oriente Medio o el Moultezim turco, con los que comparte la regla de la primera ficha y la de las barreras.',
      ],
    },
  ],

  damas: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega entre dos, uno con piezas blancas y otro con negras, solo en las casillas oscuras. En las españolas, las brasileñas y las rusas, el tablero es de 8 × 8 con 12 piezas cada uno; en las internacionales, de 10 × 10 con 20. Empiezan las blancas. Gana quien deja al rival sin piezas o sin jugadas.',
      ],
    },
    {
      titulo: 'Mover',
      texto: [
        'Los peones avanzan en diagonal a una casilla vecina libre, siempre hacia delante. Las damas vuelan: se mueven en diagonal tantas casillas como quieran, hacia delante o hacia atrás, mientras el camino esté libre.',
      ],
    },
    {
      titulo: 'Capturar',
      texto: [
        'Se captura saltando una pieza rival en diagonal hasta la casilla libre de detrás. Capturar es obligatorio, y si tras un salto puedes saltar otra pieza, sigues en la misma jugada. Las piezas capturadas se quitan al terminar y no se puede saltar dos veces la misma.',
        'Hay que elegir la captura que más piezas se lleva y, en las españolas, a igualdad, la que más damas se lleva; en las rusas se puede elegir cualquiera. En las españolas los peones capturan solo hacia delante; en las demás, también hacia atrás. La dama captura a distancia y cae en cualquier casilla libre de detrás, pero si desde alguna puede seguir capturando, tiene que caer en una de esas.',
      ],
      ejemplo: 'mayoria',
    },
    {
      titulo: 'Brasileñas y rusas',
      texto: [
        'Las brasileñas son las internacionales en el tablero de 8 × 8: el peón captura también hacia atrás, la dama vuela y hay que llevarse el máximo de piezas, sin contar si son damas.',
        'Las rusas se juegan igual, con dos diferencias: se puede elegir cualquier captura, aunque se lleve menos piezas que otra, y un peón que llega a la última fila en mitad de una captura corona en el acto y sigue saltando como dama. En las demás variantes, ese peón sigue como peón y solo corona si termina allí.',
      ],
      ejemplo: 'alPaso',
    },
    {
      titulo: 'Coronar y fin',
      texto: [
        'Un peón que termina su jugada en la última fila del rival corona: pasa a ser dama. Pierde quien no tiene piezas o no puede mover, y si se hacen 50 jugadas seguidas sin capturas ni movimientos de peón, la partida es tablas.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Toca una pieza marcada y después su destino; en una captura larga, toca directamente la casilla donde termina; si varias capturas acaban en esa casilla, la mesa te pregunta por dónde. La última jugada del rival se queda resaltada. Las damas llevan corona.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'No dejes piezas sueltas que el rival pueda capturar gratis, y recuerda que capturar es obligatorio: a veces se ofrece una pieza para llevar al rival a donde conviene.',
        'Mantén los peones de tu última fila mientras puedas: impiden que el rival corone. Una dama vale mucho más que un peón.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Las Damas nacieron en la Edad Media, cuando se empezó a jugar al alquerque en un tablero de ajedrez; en España ya se describen a finales del siglo XV. La dama voladora y la captura obligatoria se extendieron después, y la variante internacional de 10 × 10 se popularizó en Francia y los Países Bajos y es la de los campeonatos del mundo. Las brasileñas llevan sus reglas al tablero de 8 × 8, y las rusas, o shashki, son las de Rusia y los países de su alrededor.',
      ],
    },
  ],

  boston: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega entre 4, cada uno por su cuenta, con la baraja francesa de 52 cartas. Cada uno recibe 13; la última, la del que reparte, se descubre y marca el triunfo, y se la queda él.',
        'En cada mano alguien se compromete a hacer unas bazas: si las hace, se lleva el plato de fichas; si no, lo dobla y paga. Gana quien acaba la partida con más fichas.',
      ],
    },
    {
      titulo: 'El boston',
      texto: [
        'La Jota de diamantes, «el boston», es la carta más fuerte: cuenta como un triunfo más, por encima incluso del As de triunfo. Si el triunfo es diamantes, el boston es la Jota de corazones. Las demás van del As al 2.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Hablar',
      texto: [
        'Desde la izquierda del que reparte, cada uno habla una vez. «Paso»: no juega el contrato. «Pido»: se compromete a hacer 5 bazas él solo. «Sostengo»: se asocia con quien pidió, y entre los dos tienen que hacer 8. «Independencia»: anula lo anterior y se compromete a hacer 8 él solo.',
        'Si todos pasan, el mismo jugador vuelve a repartir.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Sale el de la izquierda del que reparte. Hay que seguir el palo si se puede; si no, se echa cualquier carta, sin obligación de fallar. Gana el triunfo más alto o, sin triunfos, la carta más alta del palo de salida.',
      ],
    },
    {
      titulo: 'Las fichas',
      texto: [
        'El plato empieza con 20 fichas: 8 del que reparte y 4 de cada uno de los demás. Quien cumple se lo lleva (dos socios, a medias) y cobra de cada uno una ficha por baza de más, o 10 con independencia. Quien no cumple dobla el plato y paga a cada uno una ficha por baza que le falte, o 10 con independencia.',
        'Quien hace las 13 bazas, el capote, cobra 16 fichas de cada uno.',
      ],
      ejemplo: 'fichas',
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Para hablar, usa los botones «Paso», «Pido», «Sostengo» o «Independencia». Para jugar, arrastra la carta a la mesa, o tócala y toca la mesa. Arriba ves el triunfo, el contrato, el plato y tus fichas.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Pide con unas 5 bazas casi seguras: el boston, el As y el Rey de triunfo, triunfos de sobra y Ases. Sostener es más fácil: basta con 3 o 4 bazas.',
        'Contra un contrato, los otros tres son compañeros: no se quiten las bazas entre ustedes.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Los dos libros lo atribuyen a los bostonianos durante el asedio de su ciudad en la Guerra de la Independencia de los Estados Unidos; los franceses, aliados de los americanos, lo llevaron después a Europa. La versión de esta guía es el «Boston de Nantes» que recoge «Juegos de cartas».',
      ],
    },
  ],

  escaleraCuarenta: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega de 2 a 4, cada uno por su cuenta, con dos barajas francesas y 4 comodines. Cada uno recibe 13 cartas, y se descubre una para empezar el montón de descartes.',
        'En cada mano intentas quedarte sin cartas bajando combinaciones. Quien cierra resta 10 puntos, y los demás suman lo que valen las cartas que les quedan. Quien pasa de 101 queda eliminado, y gana el último que queda.',
      ],
    },
    {
      titulo: 'Las combinaciones',
      texto: [
        'Hay dos clases: grupos de 3 o 4 cartas del mismo número y palos distintos, y escaleras de 3 o más cartas seguidas del mismo palo. El As va antes del 2 o después del Rey, pero la escalera no da la vuelta.',
        'El comodín ocupa el sitio de la carta que falta, uno como mucho en cada combinación. Cada carta vale su número, las figuras 10 y el As 11, salvo al principio de una escalera (As, 2, 3), donde vale 1. El comodín vale lo que la carta cuyo sitio ocupa.',
      ],
      ejemplo: 'escaleras',
    },
    {
      titulo: 'Tirar',
      texto: [
        'En tu turno robas una carta, bajas lo que quieras y descartas una. La primera vez que bajas en una mano («tirar»), lo que bajas en ese turno tiene que sumar al menos 40 puntos; mientras no llegas, puedes retirarlo.',
        'Mientras no has tirado, solo robas del mazo, salvo que con la carta del montón puedas tirar: entonces la tomas y tiras en ese mismo turno, usándola en una de tus combinaciones.',
      ],
      ejemplo: 'tirar',
    },
    {
      titulo: 'Después de tirar',
      texto: [
        'Ya puedes tomar la carta del montón siempre que la pongas en la mesa en ese turno, y añadir cartas a cualquier combinación de la mesa, también a las de los demás. Si tienes la carta que sustituye un comodín de la mesa, puedes ponerla en su sitio y quedarte el comodín.',
      ],
    },
    {
      titulo: 'El cierre y los puntos',
      texto: [
        'Siempre terminas el turno descartando, así que para cerrar tienes que bajarlo todo menos una carta y descartarla. Quien cierra se apunta 10 puntos negativos; los demás, lo que valen las cartas que les quedan.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Toca el mazo o el montón para robar. Para bajar, elige las cartas de tu mano y pulsa «Bajar»; mientras no has tirado, la mesa dice cuántos puntos llevas de los 40, y «Retirar» te las devuelve. Para añadir, elige las cartas y toca la combinación; para cambiar un comodín, elige su carta y toca la combinación. Para descartar, elige una carta y pulsa «Descartar».',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Tira cuanto antes: mientras no lo haces, no puedes tomar el montón ni añadir a la mesa, y las cartas altas pesan mucho si otro cierra.',
        'Guarda los comodines para tus combinaciones: en la mano te suman 25.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'La Escalera a cuarenta es la Scala 40 italiana, una de las muchas versiones del Ramino (el rummy), y quizá la más difundida en Italia. El libro la presenta como el típico juego para el verano en la playa, que se juega también en bares y casinos, donde quien queda eliminado puede volver a entrar pagando, con reglas que cambian de un sitio a otro.',
      ],
    },
  ],

  corazones: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja francesa de 52 cartas, cuatro jugadores cada uno por su cuenta, contra la máquina. Cada uno recibe 13 cartas.',
        'Aquí no interesa ganar bazas con puntos: cada corazón que te llevas suma 1 punto y la Q de picas 13. Cuando alguien llega a 100 puntos, termina la partida y gana quien tiene menos.',
      ],
      ejemplo: 'puntosCorazones',
    },
    {
      titulo: 'El pase',
      texto: [
        'Antes de jugar, cada uno elige 3 cartas para pasárselas a otro jugador: en la primera mano, al siguiente en el turno; en la segunda, al anterior; en la tercera, al de enfrente; y en la cuarta no se pasa. Aprovecha para librarte de las cartas peligrosas.',
      ],
    },
    {
      titulo: 'Cómo se juega una baza',
      texto: [
        'Empieza quien tiene el 2 de tréboles, que tiene que jugarlo. Por turnos, cada uno echa una carta y hay que seguir el palo de salida si se tiene. Gana la carta más alta de ese palo (el As es la más alta) y no hay triunfo. Quien gana sale en la siguiente.',
        'Si no tienes el palo, puedes echar cualquier carta: es el momento de soltar la Q de picas o tus corazones.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Restricciones',
      texto: [
        'En la primera baza no se pueden echar corazones ni la Q de picas, salvo que no tengas otra cosa.',
        'No se puede salir con corazones hasta que alguien haya echado uno (los corazones están «rotos»), salvo que solo te queden corazones.',
      ],
    },
    {
      titulo: 'Tirar la luna',
      texto: [
        'Si un jugador se lleva todos los corazones y la Q de picas (los 26 puntos), ha «tirado la luna»: él no suma nada y cada uno de los demás suma 26.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Para pasar, toca 3 cartas y pulsa «Pasar». Para jugar, arrastra la carta a la mesa, o tócala y toca la mesa; con un doble toque también se juega. Solo se iluminan las cartas que puedes jugar.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Pasa la Q de picas, y el As y el Rey de picas si tienes pocas picas: con ellos te puede caer la Q.',
        'Quedarte sin un palo pronto te deja soltar cartas peligrosas.',
        'Vigila si alguien se está llevando todos los corazones: ¡puede ir a por la luna!',
      ],
    },
    {
      titulo: 'Con 3, 5 o 6 jugadores (Black Lady)',
      texto: [
        'En las opciones puedes jugar de 3 a 6. Para que todos tengan las mismas cartas se quitan algunos doses: con 3, el 2 de diamantes (17 cartas cada uno); con 5, también el 2 de picas (10 cada uno); y con 6, además el 3 de diamantes y el 3 de picas (8 cada uno).',
        'Con 3, 5 o 6 no hay pase. Siguen los 13 corazones y la Q de picas, así que la luna vale igual: 26 para cada uno de los demás.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Viene de una familia de juegos de bazas para evitar que ya se jugaban en el siglo XVIII, como el «Reversis». La versión moderna, con los corazones y la reina de picas, se popularizó en Estados Unidos a finales del siglo XIX y llegó a todo el mundo con Windows.',
      ],
    },
  ],

  burro: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja española, de 3 a 5 jugadores, contra la máquina. Cada uno recibe 4 cartas, y entre todas hay exactamente 4 de cada número en juego (por ejemplo, los cuatro reyes, los cuatro sietes…).',
        'Hay que juntar las 4 cartas de un mismo número. Pero lo importante es no ser el último en darse cuenta de que alguien lo ha conseguido.',
        'En muchos sitios se llama Burro a otro juego, de bazas, en el que hay que deshacerse de las cartas: también lo tienes en el menú, como «Burro de bazas».',
      ],
    },
    {
      titulo: 'Pasar cartas',
      texto: [
        'Todos a la vez eligen una carta de su mano y, cuando todos han elegido, cada uno se la pasa al siguiente jugador y recibe la del anterior. Se repite una y otra vez, sin turnos: elige rápido.',
      ],
      ejemplo: 'pasar',
    },
    {
      titulo: 'Plantarse',
      texto: [
        'Cuando juntas 4 cartas iguales, plántate pulsando «¡Me planto!». Lo hace en silencio: en la mesa solo se ve que tus cartas quedan tumbadas.',
        'En cuanto alguien se planta, todos los demás tienen que plantarse también, cuanto antes. El último en hacerlo pierde la mano y lleva una letra.',
        'Vigila las manos de los rivales: si ves unas cartas tumbadas, ¡plántate ya!',
      ],
    },
    {
      titulo: 'El burro',
      texto: [
        'Cada mano perdida suma una letra de B-U-R-R-O. Quien completa la palabra es el burro y pierde la partida; todos los demás ganan.',
        'Si en 50 intercambios nadie consigue plantarse, la mano se anula sin letras y se reparte otra.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Toca la carta que quieras pasar. La que recibes se ve resaltada un momento. El botón «¡Me planto!» está siempre a la vista: si lo pulsas cuando no puedes plantarte, no pasa nada.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Quédate con el número del que más cartas tienes y pasa las sueltas.',
        'No te quedes mirando solo tu mano: el peligro está en las manos ajenas.',
        'Fíjate en lo que te pasan los demás: si alguien suelta reyes, no los está juntando. Y no te quedes cartas de un número que ya otro va reuniendo.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego familiar muy extendido, de juntar cuatro cartas iguales y estar atento a la mesa. Juegos parecidos se conocen en otros países con nombres como «Spoons» o «Pig», y en todos pierde el último en darse cuenta, que es «el burro».',
      ],
    },
  ],

  manilla: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja española de 48 cartas (con ochos y nueves), 4 jugadores en dos parejas: tu compañero es el de enfrente. Cada uno recibe 12 cartas y se reparte toda la baraja.',
        'Gana la partida la pareja que antes llega a 40 puntos (o a 20, si lo cambias en las opciones).',
      ],
    },
    {
      titulo: 'El triunfo: el pinte',
      texto: [
        'Quien reparte da las cartas de cuatro en cuatro y vuelve la última, la suya: es el pinte, y su palo es el triunfo de la mano.',
        'El pinte se queda en la mano de quien reparte, a la vista de todos, hasta que lo juega.',
      ],
    },
    {
      titulo: 'Lo que vale cada carta',
      texto: [
        'De la más fuerte a la más débil: el 9 (la manilla), el As, el Rey, el Caballo, la Sota, y después el 8, 7, 6, 5, 4, 3 y 2.',
        'La manilla vale 5 puntos, el As 4, el Rey 3, el Caballo 2 y la Sota 1; las demás no valen nada. Además, cada baza vale 1 punto: en total, cada mano reparte 72 puntos.',
      ],
      ejemplo: 'valoresManilla',
    },
    {
      titulo: 'Cómo se juega una baza',
      texto: [
        'Sale el jugador siguiente al que reparte. Gana la baza el triunfo más alto o, si no hay triunfos, la carta más fuerte del palo que salió. Quien la gana sale en la siguiente.',
        'Si la baza la va ganando un rival, hay que seguir el palo y superar su carta si puedes; si no tienes el palo, fallar con triunfo, y superar el triunfo más alto si puedes. Si no puedes superarlo, puedes echar la carta que quieras.',
        'Si la baza la va ganando tu compañero, solo tienes que seguir el palo: no hace falta superarle ni fallar. La mesa solo te deja jugar las cartas permitidas.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'La puntuación',
      texto: [
        'Al acabar las 12 bazas, cada pareja cuenta sus puntos de cartas y bazas y se anota lo que pasa de 36. Con 36 a 36 nadie se anota nada por las cartas.',
        'Además, la pareja que reparte se anota lo que vale el pinte: 5 si es la manilla, 4 si es el As, y así.',
      ],
      ejemplo: 'puntuacion',
    },
    {
      titulo: 'Cuando el pinte da la partida',
      texto: [
        'Si con el pinte la pareja que reparte llegaría a los puntos de la partida, solo se lo anota si ha hecho al menos 36 en la mano. Si no, no lo anota y la partida sigue.',
      ],
    },
    {
      titulo: 'Cómo jugar una carta',
      texto: [
        'Arrastra la carta a la mesa, o tócala y toca la mesa. Con un doble toque también se juega.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Juega como en el Tute por parejas, salvo cuando la baza ya es de tu compañero: entonces no tienes que montar, y es el momento de cargarle puntos, como el As o el Rey.',
        'Sal con la manilla de un palo que no sea triunfo: gana seguro. Y lleva la cuenta de las manillas y los ases que han salido.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Se juega sobre todo en Cataluña, en la Comunidad Valenciana y en el sur de Francia. Los autores españoles dicen que viene de Francia, y los franceses, que viene de España; por lo extendida que está aquí, parece más probable lo segundo. De ella salió la Butifarra, en la que el triunfo ya no lo marca la carta vuelta, sino que lo elige quien reparte. El nombre viene de la «manilla», el 9, la carta más fuerte de cada palo.',
      ],
    },
  ],

  cuarentaYTres: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega entre 3, cada uno por su cuenta, con la baraja española de 40 cartas. Se dan 13 cartas a cada uno, de una en una, y la que sobra, la muestra, se queda boca arriba en la mesa: su palo es el triunfo.',
        'Las cartas de una mano suman, con las últimas, 129 tantos, y su tercio es 43: de ahí el nombre. Al acabar cada mano, cada uno cobra lo que pasa de 43 tantos y paga lo que le falta. La partida dura 6 manos (o 3, si lo cambias en las opciones) y gana quien acaba con más saldo.',
      ],
    },
    {
      titulo: 'Lo que vale cada carta',
      texto: [
        'Como en el Tute: de la más fuerte a la más débil, el As, el Tres, el Rey, el Caballo, la Sota, y después el 7, 6, 5, 4 y 2.',
        'El As vale 11 tantos, el Tres 10, el Rey 4, el Caballo 3 y la Sota 2; las demás no valen nada. Quien gana la última baza suma 9 más, las 9 de últimas, en lugar de las 10 del Tute. No hay cantes.',
      ],
    },
    {
      titulo: 'Cómo se juega una baza',
      texto: [
        'Sale el jugador siguiente al que reparte, y quien gana una baza sale en la siguiente. Gana el triunfo más alto o, si no hay triunfos, la carta más fuerte del palo que salió.',
        'Como en el Tute por parejas, hay que seguir el palo y superar la carta que va ganando si puedes. Sin el palo, hay que fallar con un triunfo y superar el triunfo más alto si puedes; si no puedes superarlo, puedes echar la carta que quieras. La mesa solo te deja jugar las cartas permitidas.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'El cambio de la muestra',
      texto: [
        'Una vez por mano, quien tenga el 7 de triunfo puede cambiarlo por la muestra si es mayor que el 7; si la muestra es el 7 o menor, se cambia por el 2. No hace falta haber ganado ninguna baza: se puede en cualquier turno tuyo, antes de jugar tu carta, con el botón que aparece junto a tu mano.',
        'La carta que entregas se queda en la mesa y no se juega. Si nadie cambia la muestra, sus tantos no son de nadie.',
      ],
      ejemplo: 'cambio',
    },
    {
      titulo: 'La cuenta de cada mano',
      texto: [
        'Cada uno suma los tantos de sus bazas y, quien ganó la última, las 9 de últimas. A tu saldo se suma lo que pasas de 43, o se resta lo que te falta.',
      ],
      ejemplo: 'liquidacion',
    },
    {
      titulo: 'Cómo jugar una carta',
      texto: [
        'Arrastra la carta a la mesa, o tócala y toca la mesa. Con un doble toque también se juega.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Sin cantes, no hay nada que guardar: juega los Ases en el momento oportuno, porque casi siempre sirven para arañar tantos a los demás.',
        'Si tienes un palo largo de triunfo, arrastra cuanto antes para quitar los triunfos a los demás y que no te fallen tus cartas buenas.',
        'Con 13 cartas cada uno es raro que alguien se quede sin un palo: si juegas el último y puedes llevarte la baza con puntos, llévatela. Y si tienes un Tres sin su As, intenta salvarlo jugando antes una carta alta del mismo palo, mejor el Rey que el Caballo.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Núñez Elvira lo presenta como una «variación sobre un mismo tema», el del Tute, igual que en algunas composiciones musicales. Se juega con las cartas y las obligaciones del Tute, pero sin cantes, y su nombre sale de la cuenta: 129 tantos en cada mano entre tres jugadores tocan a 43. Tradicionalmente se jugaba con dinero, cobrando y pagando cada tanto, y la partida duraba lo que los jugadores acordaban.',
      ],
    },
  ],

  tuteGanaPierde: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega entre 3, cada uno por su cuenta, con la baraja española de 40 cartas sin los doses: 36 cartas, 12 para cada uno.',
        'Al acabar cada mano hay que haber hecho más tantos que nadie o menos que nadie. Quien se queda en medio se lleva una penalización. La partida acaba cuando alguien llega a 6 penalizaciones (o a 3, si lo cambias en las opciones), y ganan los que tienen menos.',
      ],
    },
    {
      titulo: 'Lo que vale cada carta',
      texto: [
        'Como en el Tute: de la más fuerte a la más débil, el As, el Tres, el Rey, el Caballo, la Sota, y después el 7, 6, 5 y 4.',
        'El As vale 11 tantos, el Tres 10, el Rey 4, el Caballo 3 y la Sota 2; las demás no valen nada. Quien gana la última baza suma 10 más, las 10 de últimas: 130 tantos por mano.',
      ],
    },
    {
      titulo: 'Cómo se juega una baza',
      texto: [
        'Sale el jugador siguiente al que reparte, y quien gana una baza sale en la siguiente. Gana el triunfo más alto o, si no hay triunfos, la carta más fuerte del palo que salió.',
        'Hay que seguir el palo y superar la carta que va ganando si puedes. Sin el palo, si ya hay triunfo, hay que fallar con un triunfo y superar el triunfo más alto si puedes; si no puedes superarlo, puedes echar la carta que quieras. Mientras no hay triunfo, sin el palo se echa cualquiera. La mesa solo te deja jugar las cartas permitidas.',
      ],
    },
    {
      titulo: 'El triunfo y los cantes',
      texto: [
        'La mano empieza sin triunfo. Cuando en una baza caen el Rey y el Caballo del mismo palo, quien la gana canta a la fuerza las cuarenta: suma 40 tantos, y ese palo es triunfo desde la baza siguiente.',
        'Después, cada vez que caen juntos el Rey y el Caballo de otro palo, quien gana la baza canta las veinte: 20 tantos más. Puede acabar la mano sin que haya nacido el triunfo.',
      ],
      ejemplo: 'cuarenta',
    },
    {
      titulo: 'Quién se lleva la penalización',
      texto: [
        'Si los tres tienen tantos distintos, el del medio. Si dos empatan, los que no tienen el mínimo: el tercero si tiene más que ellos, o los dos si el tercero tiene menos.',
      ],
      ejemplo: 'penalizacion',
    },
    {
      titulo: 'Variante: el Tute cabrón',
      texto: [
        'Con la opción Tute cabrón se juega de 3 o de 4. Con 4 se usa la baraja de 40 cartas, con los doses, y cada uno recibe 10. Las bazas, el triunfo y los cantes son como siempre; con 4, si en una baza caen dos parejas, quien la gana canta las dos.',
        'Al acabar la mano se lleva la penalización quien no ha hecho ninguna baza. Si todos han hecho alguna, quien pasa de 100 tantos. Si nadie pasa de 100, los que no tienen para ellos solos ni el máximo ni el mínimo de tantos: con 4, normalmente dos.',
        'Cuando alguien llega al límite de penalizaciones, la partida sigue mientras haya empate entre los que tienen menos.',
      ],
      ejemplo: 'cabron',
    },
    {
      titulo: 'Cómo jugar una carta',
      texto: [
        'Arrastra la carta a la mesa, o tócala y toca la mesa. Con un doble toque también se juega.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Con las cartas en la mano, decide si vas a intentar hacer más tantos que nadie o menos, y cambia de idea si los demás te lo ponen fácil.',
        'Si vas a por menos, nunca salgas con un Rey: alguien te echará el Caballo para que cantes. Y carga tus Ases y Treses en las bazas que se lleven otros.',
        'Fíjate en quién quiere perder: si alguien no para de cargar Ases y Treses, mételo en baza en cuanto puedas.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es una variante del Tute, el juego de bazas con cantes más popular de España, en la que se gana al revés de lo normal. La describe Núñez Elvira, que la tiene por uno de los pocos pasatiempos en los que, por su rapidez y lo cambiante de los planes, se juega entre risas. Su idea, ganar haciendo lo contrario, es la misma de otros juegos «gana-pierde», como el Burro gana-pierde.',
      ],
    },
  ],

  burroBazas: [
    {
      titulo: 'El objetivo',
      texto: [
        'Un juego de bazas sin triunfo para 3 a 6 jugadores, con la baraja española de 48 cartas (con ochos y nueves). Hay que quedarse sin cartas: el último que se queda con alguna es el burro y suma una penalización.',
        'La partida acaba cuando alguien llega a 3 penalizaciones (o a 5, si lo eliges en las opciones), y ganan los que tienen menos.',
      ],
    },
    {
      titulo: 'El reparto',
      texto: [
        'Cada uno recibe 4 cartas y el resto queda boca abajo en el mazo. Sale el jugador siguiente al que reparte, y en cada mano reparte el siguiente.',
      ],
    },
    {
      titulo: 'Las bazas',
      texto: [
        'Quien sale echa la carta que quiera. Los demás tienen que seguir el palo, pero no hace falta echar una más alta. Gana la carta más alta del palo de salida, del Rey al As: aquí el As es la más baja. Quien gana sale en la siguiente.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Sin el palo',
      texto: [
        'Si no tienes el palo, robas del mazo hasta sacar una carta de ese palo y la echas; las demás que robas se quedan en tu mano. Cuando el mazo se acaba, quien no tiene el palo pasa sin echar carta.',
      ],
      ejemplo: 'robar',
    },
    {
      titulo: 'El burro',
      texto: [
        'Quien se queda sin cartas deja de jugar, y los demás siguen hasta que solo a uno le quedan cartas: ese es el burro. Si los últimos se quedan sin cartas en la misma baza, no hay burro.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Lleva la cuenta de las cartas que han salido para saber cuáles de las tuyas son ya las más altas de su palo, las «puntas». Cuando salgas, juégalas: ganas la baza y vuelves a salir.',
        'Al salir, elige un palo del que los demás tengan pocas cartas: quien no lo tenga tendrá que robar. Y procura no quedarte sin un palo del que aún quedan cartas, o te tocará robar a ti.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Con el nombre de Burro se juegan varios juegos distintos en España y en América. Este, de bazas y sin triunfo, se juega en varias regiones españolas, aunque no se sabe bien de dónde viene. Se parece a juegos de otros países en los que también hay que deshacerse de las cartas siguiendo el palo, como el «Getaway» inglés o el «Bhabhi» de la India, y como en ellos el que pierde es «el burro».',
      ],
    },
  ],

  spider: [
    {
      titulo: 'El objetivo',
      texto: [
        'Es un solitario con dos barajas francesas: 104 cartas. Ganas cuando formas 8 escaleras del Rey al As, cada una de un solo palo: al completarse, se retiran solas de la mesa.',
        'Con 1 palo todas las cartas son picas y es bastante asequible; con 2 o 4 palos es mucho más difícil.',
      ],
    },
    {
      titulo: 'Las columnas',
      texto: [
        'Hay 10 columnas con cartas boca abajo y solo la última a la vista. Puedes poner una carta sobre otra que valga justo uno más, sea del palo que sea: un 7 sobre cualquier 8. En una columna vacía puedes poner cualquier carta.',
        'Cuando una carta boca abajo queda al final de su columna, se da la vuelta sola.',
      ],
      ejemplo: 'escaleraSpider',
    },
    {
      titulo: 'Mover escaleras',
      texto: [
        'Varias cartas se pueden mover juntas solo si forman una escalera descendente del mismo palo, como 9, 8 y 7 de picas. Si se mezclan palos, solo se mueve la parte del final que es de un mismo palo.',
      ],
    },
    {
      titulo: 'El mazo',
      texto: [
        'Arriba está el mazo con las cartas que quedan. Al tocarlo, se reparte una carta boca arriba al final de cada columna (hay 5 repartos). No se puede repartir si hay alguna columna vacía, salvo que lo permitas en las opciones.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Arrastra una carta (o una escalera) a su destino, o tócala y toca el destino: se iluminan los sitios donde puede ir. Con un doble toque va al mejor sitio posible.',
        'Puedes deshacer todos los movimientos que quieras, también los repartos.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Intenta vaciar una columna: es el mejor sitio para reorganizar.',
        'Antes de repartir, coloca todo lo que puedas: el reparto tapará tus escaleras.',
        'Cuando puedas elegir, pon las cartas sobre otras de su mismo palo.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es uno de los solitarios de dos barajas más conocidos, y ya aparece en libros de solitarios de principios del siglo XX. Se cree que el nombre viene de las ocho escaleras completas que hay que formar, como las ocho patas de una araña. Se hizo muy popular al llegar a Windows en 1998.',
      ],
    },
  ],

  mus: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja española de 40 cartas, cuatro jugadores en dos parejas: tu compañero es el de enfrente. Cada uno recibe 4 cartas.',
        'Las parejas ganan piedras apostando en cuatro lances. La primera que llega a 40 piedras gana el juego, y la partida es al mejor de 3 juegos (se puede cambiar en las opciones).',
      ],
    },
    {
      titulo: 'La mano y el mus',
      texto: [
        'La «mano» es el jugador siguiente al que reparte: habla siempre el primero y gana todos los empates.',
        'Antes de apostar, cada uno dice «mus» si quiere cambiar cartas o «corto» si no. Si los cuatro dicen mus, cada uno descarta de 1 a 4 cartas y recibe otras tantas, y se vuelve a preguntar. En cuanto alguien corta, empiezan los lances.',
      ],
    },
    {
      titulo: 'Los ocho reyes',
      texto: [
        'Normalmente se juega con ocho reyes: los treses cuentan como reyes y los doses como ases. De más alta a más baja: Rey, Caballo, Sota, 7, 6, 5, 4 y As.',
      ],
      ejemplo: 'ochoReyes',
    },
    {
      titulo: 'Los cuatro lances',
      texto: [
        'Grande: gana quien tiene las cartas más altas (se compara la más alta, luego la siguiente…). Chica: gana quien tiene las más bajas.',
        'Pares: una pareja (dos iguales), unas medias (tres iguales) o unos duples (dos parejas o cuatro iguales). Los duples ganan a las medias y las medias a la pareja.',
        'Juego: se suman las cartas (figuras 10, As 1, el resto su número). Hay juego con 31 o más, y el mejor es la 31, luego la 32, la 40, la 37, 36, 35, 34 y 33. Si nadie tiene juego se juega al Punto: gana la suma más alta.',
      ],
      ejemplo: 'jugadas',
    },
    {
      titulo: 'Las apuestas',
      texto: [
        'En cada lance, por turnos desde la mano, se puede pasar, envidar 2 o 5 piedras o echar un órdago. Ante un envite contesta primero el rival siguiente y, si no lo quiere, su compañero: puede querer, no querer, subir o echar un órdago.',
        'Si se quiere, lo cobra al final la pareja con la mejor jugada. Si no se quiere, la pareja que envidó cobra lo que ya estaba aceptado, o 1 piedra. Un órdago querido se resuelve en el acto: quien gana ese lance gana el juego entero.',
        'En Pares y Juego solo apuestan los que tienen la jugada; al llegar a esos lances se ve quién tiene.',
      ],
    },
    {
      titulo: 'El conteo',
      texto: [
        'Al final se enseñan las cartas y se cuentan los lances en orden. Grande y Chica en paso valen 1 piedra. En Pares, la pareja que gana cobra además 1 por pareja, 2 por medias y 3 por duples de cada uno; en Juego, 3 por la 31 y 2 por otro juego; el Punto vale 1.',
        'En cuanto una pareja llega a 40 gana el juego, aunque queden lances por contar.',
      ],
    },
    {
      titulo: 'Mus de 2 o de 3',
      texto: [
        'En las opciones se puede jugar con 2 o 3 jugadores, cada uno por su cuenta. Las cartas, el mus, los lances y el conteo son los mismos, pero las piedras y los juegos son de cada uno, y en Pares y Juego cada uno cobra solo por su mano.',
        'Con 3, a un envite contestan por turno los otros dos. Quien no lo quiere se retira del lance: ya no habla en él ni cobra su apuesta, aunque tenga la mejor jugada. Si nadie lo quiere, el que envidó cobra lo aceptado antes o 1 piedra; si alguno lo quiere, la apuesta la cobra el mejor de los que siguen. Un órdago querido se decide entre el que lo echó y los que lo quisieron.',
      ],
      ejemplo: 'tresJugadores',
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Pulsa «Mus» o «Corto». Para descartar, toca las cartas que quieres cambiar y pulsa «Descartar». En los lances, los botones muestran solo lo que puedes decir. En el centro verás cómo va cada lance y junto a cada jugador lo último que ha dicho.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Ser mano es una gran ventaja: con jugadas iguales, ganas tú.',
        'No quieras envites grandes con jugadas regulares: cada piedra cuenta.',
        'Un órdago de farol solo funciona si el rival no tiene buena jugada.',
        'Corta el mus cuando tu jugada ya es buena para algún lance (duples, medias o 31): así los rivales no pueden mejorar con el descarte.',
        'Fíjate en cuántas cartas pide cada rival: quien pide cuatro no tenía nada que guardar; quien pide una suele ir ya bien en pares o en juego.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es el juego de envite más famoso de España, y probablemente nació en el País Vasco hacia el siglo XVIII. De su nombre hay varias explicaciones (del vasco «musu», beso, o de un juego francés), y ninguna es segura. Se juega en parejas, con señas permitidas, y hay campeonatos por todo el mundo.',
      ],
    },
  ],

  pocha: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con la baraja española de 40 cartas, contra la máquina, con 3 o 4 jugadores. Cada uno juega por su cuenta.',
        'En cada mano tienes que adivinar cuántas bazas vas a ganar, ni una más ni una menos. Al final de la partida gana quien tiene más puntos.',
      ],
    },
    {
      titulo: 'Las manos',
      texto: [
        'En la primera mano se reparte 1 carta a cada uno, en la segunda 2, y así hasta el máximo; después se vuelve a bajar hasta 1. En la partida corta el máximo es 5 (9 manos); en la completa se llega a repartir toda la baraja.',
        'Cada mano reparte el siguiente jugador.',
      ],
    },
    {
      titulo: 'El triunfo',
      texto: [
        'Después de repartir se pone boca arriba la siguiente carta del mazo: su palo es el triunfo. Si se reparte toda la baraja, el triunfo lo marca la última carta del que reparte, que todos pueden ver.',
      ],
    },
    {
      titulo: 'Las apuestas',
      texto: [
        'Antes de jugar, cada uno dice cuántas bazas hará, empezando por el siguiente al que reparte. Se puede apostar desde 0 hasta el número de cartas de la mano.',
        'El que reparte apuesta el último y no puede elegir el número que haría que las apuestas sumen tantas bazas como cartas hay: así siempre falla alguien. Esta regla se puede quitar en las opciones.',
      ],
    },
    {
      titulo: 'Cómo se juega una baza',
      texto: [
        'Sale el siguiente al que reparte. Hay que seguir el palo que salió y, si puedes, ganar la baza. Si no tienes ese palo, tienes que echar triunfo y superar el triunfo de la mesa si puedes. Si no tienes ni palo ni triunfo, echas cualquier carta.',
        'Gana el triunfo más alto o, si no hay, la carta más fuerte del palo que salió. De más fuerte a menos: As, 3, Rey, Caballo, Sota, 7, 6, 5, 4 y 2. Quien gana sale en la siguiente.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Los puntos',
      texto: [
        'Si haces justo las bazas que apostaste, sumas 10 puntos más 5 por cada baza apostada. Si fallas, restas 5 puntos por cada baza de diferencia, por arriba o por abajo.',
      ],
      ejemplo: 'puntosPocha',
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Para apostar, pulsa el botón con el número de bazas. Junto a cada jugador verás su apuesta, las bazas que lleva y sus puntos.',
        'Para jugar, arrastra la carta a la mesa, o tócala y toca la mesa; con un doble toque también se juega. Solo se iluminan las cartas que puedes jugar.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Los Ases y los triunfos altos suelen ganar baza; lo demás, casi nunca.',
        'Apostar 0 también vale 10 puntos: con una mano floja, intenta no ganar ninguna.',
        'Cuando ya tengas tus bazas, deshazte de las cartas altas en bazas que gane otro.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Es un juego español de bazas y apuestas que se jugó mucho en el siglo XX, en casas y bares. Pertenece a la familia del Oh Hell inglés, en la que cada uno dice cuántas bazas va a ganar antes de jugar. El origen de su nombre no está claro.',
      ],
    },
  ],
  pinacle: [
    {
      titulo: 'El objetivo',
      texto: [
        'Se juega con dos barajas francesas y 4 comodines (108 cartas), contra la máquina: con 2 jugadores, o con 4 en parejas (tu compañero es el de enfrente y los puntos de los dos se suman).',
        'Se juegan manos hasta que alguien llega a 1500 puntos al terminar una mano. Gana quien más puntos tenga.',
      ],
    },
    {
      titulo: 'Las cartas',
      texto: [
        'Los 4 comodines y los 8 doses son comodines: sustituyen a cualquier carta en una combinación. Un dos nunca cuenta como carta normal.',
        'Valores: comodín 30, dos 20, As 15, del 8 al K 10, y del 3 al 7 5.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'El turno',
      texto: [
        'Cada uno recibe 11 cartas, y una se pone boca arriba para empezar el montón.',
        'En tu turno, primero robas: la carta de arriba del mazo, o todo el montón. Solo puedes llevarte el montón si puedes bajar su carta de arriba ese mismo turno, y lo primero que bajes tiene que llevarla.',
        'Después puedes bajar combinaciones, añadir cartas a las tuyas (o a las de tu pareja) y cambiar comodines. El turno termina al descartar una carta en el montón.',
      ],
    },
    {
      titulo: 'Las combinaciones',
      texto: [
        'Grupo: 3 o más cartas del mismo número, del 3 al As, de cualquier palo (hasta 11).',
        'Escalera: 3 o más cartas seguidas del mismo palo, del 3 al As. El As va solo por arriba.',
        'Cada combinación lleva al menos 2 cartas normales. En una escalera, cada comodín ocupa un puesto concreto.',
        'Si tienes la carta que sustituye un comodín de tus combinaciones, puedes cambiarla: en una escalera la carta ocupa su sitio y el comodín pasa a un extremo; en un grupo la carta se añade. Cada cambio da premio.',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'Fin de la mano y puntos',
      texto: [
        'La mano termina cuando alguien se queda sin cartas (cierra) o se acaba el mazo.',
        'Cada bando suma el valor de sus combinaciones y resta lo que le queda en la mano. Cerrar da 20; si al cerrar no bajas comodines, lo que bajaste ese turno vale el doble; y si cierras bajándolo todo de golpe, sin haber bajado antes, todo lo de tu bando vale el doble (el cuádruple sin comodines).',
        'Algunas combinaciones tienen premio: el Pinacle (11 cartas iguales) vale 3000 bajado de golpe y 1500 poco a poco; la escalera completa del 3 al As, 1000 limpia, 800 o 750 con uno o dos comodines de su palo y 550 sucia; y 8, 7 o 6 Ases o figuras iguales sin comodines también tienen premio.',
      ],
    },
    {
      titulo: 'El barbelé',
      texto: [
        'Si tu bando empieza la mano con 750 puntos o más, está en barbelé: la primera bajada de tu bando en la mano tiene que sumar al menos 70. Si al descartar no llegas, las cartas vuelven a tu mano y tu bando pierde 50 puntos.',
      ],
    },
    {
      titulo: 'En la mesa',
      texto: [
        'Toca el mazo o el montón para robar. Toca cartas de tu mano para elegirlas y pulsa «Bajar» para formar una combinación nueva, o toca una de tus combinaciones para añadirlas. Para cambiar un comodín, elige la carta y toca el comodín.',
        'Para descartar, elige una sola carta y pulsa «Descartar». Puedes ordenar la mano por palo o por número y ver todo el montón.',
      ],
    },
    {
      titulo: 'Consejos',
      texto: [
        'Un montón grande suele compensar: lo que bajas suma y lo que te queda en la mano resta.',
        'No descartes cartas que el rival pueda añadir a sus combinaciones.',
        'Guardar las combinaciones para cerrar de golpe puede doblar la mano, pero si el rival cierra antes, todo lo que tengas en la mano resta.',
      ],
    },
    {
      titulo: 'Un poco de historia',
      plegada: true,
      texto: [
        'Viene del Bezique francés y llegó a Estados Unidos con inmigrantes alemanes y suizos en el siglo XIX, donde se llamó «Pinochle». Se juega con una baraja doble que solo tiene del 9 al As.',
      ],
    },
  ],
  red: [
    {
      titulo: 'El objetivo',
      texto: [
        'Jugar con tus amigos, cada uno desde su móvil o su ordenador, a cualquiera de los juegos con IA. Los asientos que nadie ocupe los juega la máquina.',
      ],
    },
    {
      titulo: 'El servidor',
      texto: [
        'La versión publicada se conecta sola al servidor de salas de internet: no hay que configurar nada.',
        'Si prefieres jugar en tu red local, arranca un servidor en un ordenador con «pnpm servidor» y escribe su dirección en la pantalla de red, por ejemplo ws://192.168.1.20:8787. Esto solo funciona desde el navegador, no desde la app.',
      ],
    },
    {
      titulo: 'Crear y unirse',
      texto: [
        'Quien crea la sala elige el juego, las opciones y el nivel de la IA, y recibe un código de 5 letras. Los demás eligen «Unirse» y escriben ese código y su nombre.',
        'El camino más corto: en las opciones de cualquier juego con IA, escribe tu nombre en red y pulsa «Empezar en red». La sala se crea con esas opciones. También puedes ir a «Jugar en red», pulsar «Crear sala» y elegir el juego por familias o con el buscador.',
        'Para invitar, pulsa «Invitar» en la sala de espera y envía el enlace por WhatsApp o por donde quieras. Quien lo abre entra directamente en la sala (si es la primera vez que juega en red, solo tiene que escribir su nombre). Si tiene la app instalada, el enlace la abre.',
        'En la sala de espera cada uno puede cambiarse a un asiento libre. Cuando estén todos, el anfitrión pulsa «Empezar».',
      ],
    },
    {
      titulo: 'El modo asistido en red',
      texto: [
        'Quien crea la sala decide si se permite el modo asistido, y la sala de espera lo dice a todos antes de empezar. Si está permitido, cada jugador lo activa o lo apaga desde la mesa: le sugiere jugadas, le comenta las suyas y le da consejos, sin que los demás lo vean.',
        'En red no explica por qué juegan los rivales: para eso haría falta ver sus cartas.',
      ],
    },
    {
      titulo: 'Si se corta la conexión',
      texto: [
        'Si alguien recarga la página o pierde la conexión, vuelve solo a su asiento. Si tarda más de 10 segundos, la IA juega por él hasta que vuelva.',
        'Al terminar, el anfitrión puede pedir la revancha con los mismos asientos.',
      ],
    },
  ],
} as const;
