/** Un valor de la Siete y media en medios puntos, con coma decimal: 15 → «7,5». */
function formatoValor(medios: number): string {
  return medios % 2 === 0 ? `${medios / 2}` : `${(medios - 1) / 2},5`;
}

/** Un número con el signo menos tipográfico, como en el resto de marcadores. */
const conSigno = (n: number) => (n < 0 ? `−${-n}` : `${n}`);
const fichasConSigno = (n: number) =>
  n === 1 || n === -1 ? `${conSigno(n)} ficha` : `${conSigno(n)} fichas`;

/**
 * Todos los textos visibles del cliente, en español. Centralizados aquí por si hace falta
 * traducir más adelante (design: no hay sistema de traducción todavía).
 */
/** Denominaciones del Bridge: símbolo y nombre. */
/** Valores de la Pesca: en la mano y en plural. */
const VALOR_PESCA = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const VALORES_PESCA_PLURAL = [
  '',
  'ases',
  'doses',
  'treses',
  'cuatros',
  'cincos',
  'seises',
  'sietes',
  'ochos',
  'nueves',
  'dieces',
  'jotas',
  'damas',
  'reyes',
];
const VALORES_PESCA_SINGULAR = [
  '',
  'un as',
  'un dos',
  'un tres',
  'un cuatro',
  'un cinco',
  'un seis',
  'un siete',
  'un ocho',
  'un nueve',
  'un diez',
  'una jota',
  'una dama',
  'un rey',
];

/** Nombres de las combinaciones del Bezique. */
const CANTES_BEZIQUE: Record<string, string> = {
  bezique: 'Bézique',
  dobleBezique: 'Doble bézique',
  cuatroJ: 'Cuatro J',
  cuatroQ: 'Cuatro Q',
  cuatroK: 'Cuatro K',
  cuatroA: 'Cuatro A',
  escalera: 'Escalera',
  siete: 'El 7 de triunfo',
  cambio: 'Cambio del 7',
};
const SIMBOLO_PALO: Record<string, string> = {
  picas: '♠',
  corazones: '♥',
  diamantes: '♦',
  treboles: '♣',
};

const DENOMINACION_BRIDGE: Record<string, string> = {
  treboles: '♣',
  diamantes: '♦',
  corazones: '♥',
  picas: '♠',
  sinTriunfo: 'ST',
};
const DENOMINACION_LARGA_BRIDGE: Record<string, string> = {
  treboles: 'tréboles',
  diamantes: 'diamantes',
  corazones: 'corazones',
  picas: 'picas',
  sinTriunfo: 'sin triunfo',
};

export const T = {
  app: { titulo: 'Juegos de mesa', subtitulo: 'Naipes para jugar en cualquier parte' },

  pwa: {
    versionNueva: 'Hay una versión nueva',
    actualizar: 'Actualizar',
    instalar: 'Instalar',
    instalarDesc:
      'Instala la aplicación para abrirla desde tu pantalla de inicio, también sin conexión.',
    instalarIOS:
      'Para instalarla en el iPhone o el iPad: pulsa Compartir y después «Añadir a pantalla de inicio».',
  },

  menu: {
    elegir: 'Elige un juego',
    klondike: 'Klondike',
    klondikeDesc: 'El solitario clásico con baraja francesa.',
    freecell: 'FreeCell',
    freecellDesc: 'Solitario con 4 celdas libres y todas las cartas a la vista.',
    spider: 'Spider',
    piramide: 'Pirámide',
    golf: 'Golf',
    tripeaks: 'TriPeaks',
    yukon: 'Yukon',
    canfield: 'Canfield',
    cuarentaLadrones: 'Cuarenta ladrones',
    belleLucie: 'La Belle Lucie',
    belleLucieDesc:
      'Solitario de 18 abanicos con todas las cartas a la vista: sube los palos del As al K con dos rebarajes y una merci.',
    scorpion: 'Scorpion',
    scorpionDesc:
      'Solitario de una baraja: mueve cualquier carta con las de encima sobre la siguiente de su palo, y forma las cuatro escaleras.',
    cuarentaLadronesDesc:
      'Solitario de dos barajas: diez columnas por palo, ocho fundaciones y una sola vuelta al mazo.',
    canfieldDesc:
      'Solitario con reserva: las fundaciones empiezan por una carta al azar y dan la vuelta.',
    yukonDesc:
      'Solitario sin mazo: mueve grupos aunque no estén ordenados y sube los cuatro palos.',
    tripeaksDesc: 'Solitario: despeja tres picos subiendo o bajando una carta y encadena rachas.',
    golfDesc:
      'Solitario: pasa al descarte cartas que valgan una más o una menos y vacía las 7 columnas.',
    piramideDesc: 'Solitario: quita parejas de cartas que sumen 13 hasta deshacer la pirámide.',
    spiderDesc: 'Solitario de dos barajas: ordena escaleras del Rey al As del mismo palo.',
    brisca: 'Brisca',
    briscaDesc: 'Bazas con baraja española, contra la máquina.',
    tute: 'Tute',
    tuteDesc: 'Bazas, cantes de 20 y 40 y el tute, con baraja española.',
    escoba: 'Escoba',
    escobaDesc: 'Recoge cartas de la mesa que sumen 15 y haz escobas.',
    chinchon: 'Chinchón',
    chinchonDesc: 'Roba, descarta y liga escaleras y tríos para cerrar antes que nadie.',
    guinote: 'Guiñote',
    guinoteDesc: 'Bazas, cantes con rey y sota y arrastre, en partidas a 101.',
    corazones: 'Corazones',
    corazonesDesc: 'Bazas con baraja francesa: evita los corazones y la Q de picas.',
    burro: 'Burro',
    burroDesc: 'Junta cuatro iguales pasando cartas y que no te pillen el último en plantarte.',
    burroBazas: 'Burro de bazas',
    manilla: 'Manilla',
    tuteGanaPierde: 'Tute gana-pierde',
    tuteGanaPierdeDesc:
      'El Tute para 3 al revés: haz más tantos que nadie o menos que nadie; quien se queda en medio, pierde.',
    cuarentaYTres: 'Cuarenta y tres',
    cuarentaYTresDesc:
      'El Tute para 3 sin cantes: la muestra marca el triunfo y cada uno cobra lo que pase de 43 tantos.',
    manillaDesc:
      'La madre de la Butifarra, por parejas: la última carta del que reparte marca el triunfo, el 9 es la carta más fuerte y se juega a 40.',
    burroBazasDesc:
      'De 3 a 6 y sin triunfo: sigue el palo o roba hasta tenerlo, y no seas el último con cartas en la mano.',
    cinquillo: 'Cinquillo',
    cinquilloDesc: 'Coloca tus cartas en escalera a partir de los cincos y quédate sin ninguna.',
    cuatroSeises: 'Cuatro seises',
    cuatroSeisesDesc:
      'De 4 a 8: forma escaleras desde los seises, paga una ficha cada vez que pases y llévate el fondo si te quedas antes sin cartas.',
    cirulla: 'Cirulla',
    cirullaDesc:
      'La Escoba de Liguria: captura también sumando 15, barre la mesa con un As y anótate escobas al enseñar tres cartas iguales o bajas.',
    rams: 'Rams',
    ramsDesc:
      'De 3 a 6: decide en cada mano si juegas, quítate una ficha por baza y no te quedes sin ninguna, o te cargas cinco.',
    escaleraCuarenta: 'Escalera a cuarenta',
    boston: 'Boston',
    crapette: 'Crapette',
    crapetteDesc:
      'El solitario para dos: sube tus cartas a las bases antes que el rival y cárgale las tuyas en su crapette.',
    bostonDesc:
      'El whist de la Guerra de la Independencia: pide 5 bazas, sostén un pido o vete solo a por 8, con el boston por encima de todo.',
    escaleraCuarentaDesc:
      'El rummy italiano de dos barajas: tira con 40 puntos, añade a cualquier combinación y no pases de 101.',
    mus: 'Mus',
    musDesc: 'En parejas: grande, chica, pares y juego, con envites y órdagos.',
    pocha: 'Pocha',
    pochaDesc: 'Apuesta cuántas bazas harás en cada mano y acierta exactamente.',
    pinacle: 'Pinacle',
    enRed: 'Jugar en red',
    enRedDesc: 'Crea una sala o únete con un código para jugar con tus amigos.',
    volverSala: 'Volver a la sala',
    volverSalaDesc: (codigo: string) => `Estabas en la sala ${codigo}.`,
    pinacleDesc:
      'El rummy de dos barajas con comodines: llévate el montón y baja escaleras y grupos.',
    remigio: 'Remigio',
    remigioDesc: 'Rummy de dos barajas con comodines: baja, añade a la mesa y cierra de golpe.',
    julepe: 'Julepe',
    tuteSubastado: 'Tute subastado',
    cuatrola: 'Cuatrola',
    mentiroso: 'Mentiroso',
    mentirosoDesc: 'De 3 a 6: baja cartas boca abajo diciendo qué son, y pilla al que miente.',
    ochoLoco: 'Ocho loco',
    picas: 'Picas',
    blackjack: 'Blackjack',
    ginRummy: 'Gin Rummy',
    rummy500: 'Rummy 500',
    holdem: 'Texas Hold’em',
    pokerCinco: 'Póker de cinco cartas',
    culo: 'Culo',
    canasta: 'Canasta',
    whist: 'Whist',
    sevens: 'Sevens',
    casino: 'Casino',
    durak: 'Durak',
    euchre: 'Euchre',
    bigTwo: 'Big Two',
    cribbage: 'Cribbage',
    scopa: 'Scopa',
    scopaDesc:
      'El clásico italiano de capturas para dos o cuatro (Scopone): llévate las cartas de la mesa por su valor, haz scopas y gana la primiera.',
    tressette: 'Tressette',
    tressetteDesc:
      'El gran juego de bazas italiano para cuatro en parejas: sin triunfo, el 3 y el 2 mandan, y los Ases y las figuras dan los puntos.',
    schafkopf: 'Schafkopf',
    schafkopfDesc:
      'El clásico bávaro para cuatro: damas y jotas siempre de triunfo, llama a un As para tener compañero secreto o juega solo contra los tres.',
    truco: 'Truco',
    trucoDesc:
      'El clásico argentino de engaño, mano a mano o por parejas: canta el envido, el truco y el vale cuatro, y gana a 30 en malas y buenas.',
    twentyNine: 'Twenty-Nine',
    twentyNineDesc:
      'El gran juego de bazas de la India, por parejas: la jota y el nueve mandan, y el triunfo se elige en secreto y no cuenta hasta que alguien lo pide.',
    briscolaChiamata: 'Briscola Chiamata',
    handAndFoot: 'Hand and Foot',
    handAndFootDesc:
      'La canasta americana por parejas: juega primero tu mano y luego tu pie, roba dos cartas y forma libros de 7 para cerrar.',
    briscolaChiamataDesc:
      'La brisca italiana para 5: quien gana la subasta llama una carta, y quien la tiene es su compañero en secreto hasta que la juega.',
    treintaYUno: 'Treinta y uno',
    treintaYUnoDesc:
      'De 2 a 6 con solo 3 cartas: roba y descarta para sumar 31 en un palo, plántate a tiempo y no te quedes con la peor mano.',
    conquian: 'Conquián',
    conquianDesc:
      'El rummy mexicano mano a mano: nunca se roba a la mano, la carta descubierta se usa bajándola o se deja. Gana quien baja 11 cartas.',
    tresillo: 'Tresillo',
    tresilloDesc:
      'El gran clásico español para tres: subasta la entrada, la vuelta o el solo, y juega contra los dos con la espadilla, la malilla y el basto.',
    bourre: 'Bourré',
    bourreDesc:
      'El clásico de Luisiana para cinco: juega o pasa, cambia cartas, gana más bazas que nadie y llévate el bote, o paga el bourré.',
    rentz: 'Rentz',
    polignac: 'Polignac',
    polignacDesc:
      'El clásico francés para 3 a 6, sin triunfo: no te lleves las sotas, sobre todo la de picas, o atrévete con el general y gánalas todas.',
    rentzDesc:
      'El clásico alemán de compromisos para cuatro: cada uno elige sus siete contratos, de evitar bazas, corazones o damas al dominó.',
    sheepshead: 'Sheepshead',
    sheepsheadDesc:
      'El clásico de Wisconsin para cinco: coge el blind, juega con el compañero secreto de la J de diamantes o gana el leaster.',
    tysiacha: 'Tysiącha',
    tysiachaDesc:
      'El clásico ruso para tres con 24 cartas: puja por el prikup, canta matrimonios que cambian el triunfo y llega a 1000.',
    ecarte: 'Écarté',
    ecarteDesc:
      'El clásico francés para dos con 32 cartas: propón cambiar cartas o juega de autoridad, anuncia el rey y haz 3 de 5 bazas. A 5 puntos.',
    pishti: 'Pishti',
    casitaRobada: 'Casita robada',
    casitaRobadaDesc:
      'El juego de captura de los niños, de 2 a 4: llévate las cartas de tu número y roba la casita de los demás. Gana quien acaba con más cartas.',
    pishtiDesc:
      'El clásico turco de pesca para dos o cuatro en parejas: llévate el montón con la misma carta o con la J, y haz pishti. A 151.',
    cuarenta: 'Cuarenta',
    cuarentaDesc:
      'El juego de Ecuador, para dos o cuatro en parejas: llévate cartas por número, suma o escalera, haz caídas y limpias, y llega a 40.',
    preference: 'Préférence',
    preferenceDesc:
      'El gran juego ruso para tres: puja bazas, quédate la viuda y decide si haces whist; la pulka, la montaña y los whists cierran las cuentas.',
    fiveHundred: 'Five Hundred',
    fiveHundredDesc:
      'El clásico australiano para cuatro en parejas: subasta de contratos, viuda, un comodín que es el triunfo más alto y misère. Gana quien llega a 500.',
    barbu: 'Barbu',
    barbuDesc:
      'Siete juegos en uno para cuatro: en cada mano quien reparte elige el contrato, de evitar bazas, corazones, damas o el Rey de corazones, de ganarlas con triunfo, o un dominó.',
    klaverjas: 'Klaverjas',
    klaverjasDesc:
      'El clásico neerlandés para cuatro en parejas con 32 cartas: hay que fallar y subir, se anota el roem de cada baza y quien juega y no gana se queda «nat».',
    jass: 'Jass',
    jassDesc:
      'El Schieber suizo, para cuatro en parejas con 36 cartas: elige el triunfo o pásalo a tu compañero, con Weis, Stöck y partida a 1.000.',
    piquet: 'Piquet',
    piquetDesc:
      'El gran clásico francés para dos: cambio con el montón, declaraciones de punto, secuencias y conjuntos, y doce bazas sin triunfo.',
    sueca: 'Sueca',
    suecaDesc:
      'Portuguesa, para cuatro en parejas con 40 cartas: el As y el 7 valen casi todo y gana la pareja que pasa de 60.',
    tarot: 'Tarot',
    tarotDesc:
      'De 3 a 5 con 78 cartas, 21 triunfos y la Excusa: uno apuesta un contrato contra los demás y se queda con el perro.',
    doppelkopf: 'Doppelkopf',
    doppelkopfDesc:
      'Para cuatro con 48 cartas y parejas secretas: las Damas de tréboles juegan juntas, con bodas, solos y anuncios de Re y Contra.',
    bezique: 'Bezique',
    beziqueDesc:
      'Para dos con 64 cartas: bazas, matrimonios, cuartetos y el bézique de la dama de picas y la sota de diamantes, a 1.000 puntos.',
    kingsCorner: 'Kings in the Corner',
    kingsCornerDesc:
      'De 2 a 4 jugadores: escaleras descendentes de colores alternos en cruz, con los reyes en las esquinas. Gana quien se queda antes sin cartas.',
    pesca: 'Pesca',
    pescaDesc:
      'De 2 a 6 jugadores: pide cartas a los rivales y reúne cuartetos. Si no las tienen, ¡a pescar!',
    bridge: 'Bridge',
    bridgeDesc:
      'El gran juego de parejas: subasta un contrato, juega con el muerto a la vista y suma mangas y slams en el Chicago.',
    spiteMalice: 'Spite and Malice',
    spiteMaliceDesc:
      'Carrera para dos: vacía tu montón antes que el rival subiendo escaleras del As a la Q, con los reyes de comodín.',
    ohHell: 'Oh Hell',
    ohHellDesc:
      'De 3 a 7 jugadores: acierta exactamente cuántas bazas harás en manos que menguan hasta 1 carta y vuelven a crecer.',
    skat: 'Skat',
    skatDesc:
      'El gran juego alemán para tres: puja, coge el Skat y juega solo contra los otros dos un palo, un Grand o un Nulo.',
    sixtySix: 'Sixty-six',
    sixtySixDesc:
      'El clásico alemán para dos con 24 cartas, padre del Schnapsen: canta 20 y 40, cierra el mazo, cambia el 9 y llega a 66.',
    schnapsen: 'Schnapsen',
    schnapsenDesc:
      'El clásico austriaco para dos con 20 cartas: canta, cambia la J, cierra el mazo y llega a 66 antes que el rival.',
    belote: 'Belote',
    beloteDesc:
      'El clásico francés por parejas con 32 cartas: toma el triunfo, donde mandan la J y el 9, y canta belote. A 501.',
    cribbageDesc:
      'El clásico inglés para dos: quinces, parejas y escaleras al jugar y al contar, hasta 121.',
    bigTwoDesc:
      'Suelta sueltas, parejas, tríos y jugadas de póker que superen a las de la mesa; el 2 manda. A 50 puntos.',
    euchreDesc:
      'Bazas por parejas con 24 cartas: pide el triunfo, juega solo y aprovecha las jotas, que mandan. A 10 puntos.',
    durakDesc:
      'El clásico ruso de atacar y defender, de 2 a 6: el último que se queda con cartas es el tonto.',
    casinoDesc:
      'Recoge por número y por suma, construye montones y llévate el 10♦ y el 2♠: partida a 21.',
    sevensDesc:
      'El dominó de cartas, de 3 a 6: escaleras por palo desde los sietes; quien no puede, pasa.',
    whistDesc:
      'El clásico inglés de bazas por parejas: el triunfo lo marca la última carta y se juega al mejor de tres.',
    canastaDesc:
      'En parejas con dos barajas y comodines: haz canastas de siete, llévate el pozo y llega a 5.000.',
    culoDesc:
      'De 3 a 6: quítate las cartas jugando más alto que el anterior y sé el presidente, no el culo.',
    holdemDesc:
      'Póker sin límite de 2 a 6: apuesta, sube o retírate, y quédate con todas las fichas.',
    pokerCincoDesc:
      'El póker de siempre, de 2 a 6: cinco cartas tapadas, apuesta, cambia las que no te sirven y vuelve a apostar.',
    rummy500Desc:
      'De 2 a 4: baja combinaciones, añade a las de todos y llévate el descarte abierto. A 500.',
    ginRummyDesc:
      'Duelo de combinaciones: cierra con pocos puntos sueltos o haz Gin, y llega a 100.',
    blackjackDesc: 'De 1 a 4 contra la banca: llega a 21 sin pasarte, dobla y separa.',
    picasDesc: 'En parejas: apuesta cuántas bazas haréis; las picas siempre son triunfo.',
    ochoLocoDesc: 'De 2 a 5: suelta cartas del mismo palo o número; el 8 cambia de palo.',
    cuatrolaDesc: 'El Tresillo de 4: juega solo o llama a un rey, con espadilla, malilla y basto.',
    tuteSubastadoDesc:
      'De 3 o 4: subasta cuántos puntos harás, elige el triunfo y juega tú solo contra los demás.',
    julepeDesc: 'De 3 a 6: decide si juegas la mano y haz dos bazas, o paga el julepe.',
    truc: 'Truc',
    trucDesc: 'Envit y truc con tres cartas: apuesta, farolea y gana dos de tres bazas.',
    butifarra: 'Butifarra',
    butifarraDesc: 'Bazas por parejas con la manilla: elige el triunfo, delega o juega butifarra.',
    sieteYMedia: 'Siete y media',
    sieteYMediaDesc: 'Pide cartas contra la banca y acércate a 7,5 sin pasarte.',
    jugar: 'Jugar',
    retomarTitulo: 'Tienes una partida a medias',
    retomar: (juego: string) => `Partida de ${juego} sin terminar.`,
    continuar: 'Continuar',
    descartar: 'Descartar',
    guardadoInvalido:
      'No se pudo recuperar la partida guardada (es de otra versión o está dañada) y se descartó.',
    dorso: 'Dorso de las cartas',
    velocidad: 'Velocidad de las jugadas',
    verCartas: 'Ver todas las cartas',
    privacidad: 'Privacidad',
    estadisticas: 'Estadísticas',
    familias: {
      solitarios: 'Solitarios',
      bazasPuntos: 'Bazas por puntos',
      bazasContrato: 'Bazas con contrato o subasta',
      bazasEvitar: 'Bazas para evitar',
      combinaciones: 'Combinaciones',
      captura: 'Captura',
      descarte: 'Descarte',
      envite: 'Envite y apuestas',
    },
    juegosN: (n: number) => (n === 1 ? '1 juego' : `${n} juegos`),
    volverFamilias: 'Familias',
    buscar: 'Buscar un juego',
    buscarEjemplo: 'Buscar un juego…',
    borrarBusqueda: 'Borrar la búsqueda',
    baraja: 'Baraja',
    filtros: { todas: 'Todas', espanola: 'Española', francesa: 'Francesa' },
    resultados: (n: number) => (n === 1 ? '1 juego encontrado' : `${n} juegos encontrados`),
    sinResultados: (texto: string) => `No hay ningún juego que se llame «${texto}».`,
    favoritos: 'Favoritos',
    recientes: 'Últimos jugados',
    anadirFavorito: (juego: string) => `Añadir ${juego} a favoritos`,
    quitarFavorito: (juego: string) => `Quitar ${juego} de favoritos`,
    favoritosVacio: 'Aún no tienes favoritos. Pulsa la estrella ☆ de un juego para añadirlo.',
    recientesVacio: 'Todavía no has empezado ninguna partida.',
    cerrarPanel: 'Cerrar',
  },

  opciones: {
    titulo: (juego: string) => `Opciones de ${juego}`,
    nivelIA: 'Nivel de la IA',
    nivel: { facil: 'Fácil', normal: 'Normal', dificil: 'Difícil' },
    nivelDesc: {
      facil: 'se equivoca a menudo',
      normal: 'juega con sentido',
      dificil: 'piensa cada jugada',
    },
    empezar: 'Empezar partida',
    volver: 'Volver',
    robo: 'Robo',
    robo1: 'De 1 en 1',
    robo3: 'De 3 en 3',
    construccion: 'Construir en las columnas',
    construccionColores: 'Colores alternos (Yukon)',
    construccionPalo: 'Mismo palo (Solitario ruso)',
    vueltas: 'Vueltas al mazo',
    ilimitadas: 'Ilimitadas',
    vueltasN: (n: number) => (n === 0 ? 'Ninguna' : n === 1 ? '1 vuelta' : `${n} vueltas`),
    jugadores: 'Jugadores',
    dosJugadores: '2 jugadores',
    cuatroParejas: '4 en parejas',
    enParejas: 'En parejas (tu compañero, enfrente)',
    manosJulepe: 'Duración',
    manosJulepeN: (n: number) => `${n} manos`,
    pasadas: 'Pasadas por el mazo',
    pasadasN: (n: number | null) =>
      n === null ? 'Sin límite' : n === 1 ? '1 pasada' : `${n} pasadas`,
    siempreCuatro: 'Siempre se juega con 4, cada uno por su cuenta.',
    subastadoTresDesc:
      'Con 3, cada uno por su cuenta: 12 cartas sin los doses, la subasta empieza en 70 y no hay tute.',
    dosCames: 'Dos cames de 12 (gana quien gane dos)',
    unaCame: 'Una came de 12',
    scopone: '4 en parejas (Scopone)',
    cuatroJugadores: '4 jugadores en parejas',
    cambioMuestra: 'Cambio de la muestra',
    cambioNo: 'No se permite',
    cambioLibre: 'Con el 7 (o el 2) de triunfo',
    cambioTrasBaza: 'Solo tras ganar una baza',
    arrastre: 'Arrastre al acabarse el mazo',
    arrastreDesc: 'Obliga a seguir el palo, a superar y a fallar con triunfo.',
    senasBrisca: 'Señas (solo con 4 jugadores)',
    senasBriscaDesc:
      'Con señas: ves qué triunfos con puntos tiene tu compañero, o si no tiene triunfo.',
    manos: 'Partida',
    manosN: (n: number) => (n === 1 ? 'Una mano' : `Al mejor de ${n} manos`),
    cambioSiete: 'Cambio del 7 de triunfo (solo con 2 jugadores)',
    cambioSieteLibre: 'Siempre que se tenga',
    cambioSieteTrasBaza: 'Tras ganar una baza',
    montar: 'Montar sobre el compañero (4 jugadores)',
    montarDesc: 'Obliga a superar la baza aunque ya la vaya ganando tu compañero.',
    cambioSieteGuinote: 'Cambio del 7 de triunfo',
    paseCorazones: 'Pase de cartas',
    paseCorazonesDesc: 'Pasar 3 cartas antes de cada mano (una de cada cuatro manos no hay pase).',
    palosSpider: 'Dificultad',
    palosN: (n: number) =>
      n === 1 ? '1 palo (fácil)' : n === 2 ? '2 palos (media)' : '4 palos (difícil)',
    repartirConVacias: 'Repartir con columnas vacías',
    repartirConVaciasDesc: 'Permitir repartir del mazo aunque haya alguna columna vacía.',
    partidaFreeCell: 'Partida',
    partidaAzar: 'Al azar',
    partidaNumero: 'Por número',
    numeroPartida: 'Número de partida (1 a 32.000)',
    celdas: 'Celdas libres',
    celdasN: (n: number) => (n === 1 ? '1 celda' : `${n} celdas`),
    autoFundacion: 'Ayuda',
    autoFundacionDesc: 'Llevar solas a las fundaciones las cartas que ya no hacen falta.',
    manosPartida: 'Duración',
    manosPartidaN: (n: number) => (n === 1 ? '1 mano' : `${n} manos`),
    fichasIniciales: 'Fichas de cada jugador',
    fichasN: (n: number) => `${n} fichas`,
    apuestaMaxima: 'Apuesta máxima',
    apuestaN: (n: number) => `Hasta ${n} fichas`,
    pagoDoble: 'Siete y media natural',
    pagoDobleDesc: 'Un 7 y una figura en las dos primeras cartas cobran el doble.',
    dobleCualquieraDesc:
      'Con cualquier siete y media: también cobra el doble la que se hace con más cartas.',
    tapadasSieteYMedia: 'Pedir tapada',
    tapadasSieteYMediaDesc:
      'Al pedir, eliges si la carta llega boca arriba o boca abajo: los demás no saben cuánto sumas.',
    subiendoOhHell: 'Empezar con 1 carta',
    subiendoOhHellDesc:
      'La primera mano es de 1 carta y cada una sube una hasta el máximo, donde termina la partida.',
    cambioBanca: 'La banca',
    bancaRotar: 'Pasa al siguiente cada mano',
    bancaSieteYMedia: 'Pasa a quien le gana con siete y media',
    montarArrastreDesc:
      'En el arrastre, obliga a superar la baza aunque ya la vaya ganando tu compañero.',
    puntosPartida: 'Partida',
    puntosN: (n: number) => `A ${n} puntos`,
    rondas: 'Rondas',
    ciclos: 'Ciclos de Chicago',
    ciclosN: (n: number) => `${n === 1 ? '1 ciclo' : `${n} ciclos`} (${4 * n} manos)`,
    rondasN: (n: number) => `${n === 1 ? '1 ronda' : `${n} rondas`} (${3 * n} manos)`,
    capturaObligatoria: 'Recoger es obligatorio',
    capturaObligatoriaDesc: 'Si la carta que juegas puede sumar 15, tienes que recoger.',
    escobaInicial: 'Escoba del que reparte',
    vueltaGolf: 'La K y el As',
    vueltaGolfDesc: 'Con vuelta: sobre una K va un As, y sobre un As una K.',
    escobaInicialDesc: 'Si las 4 cartas iniciales de la mesa suman 15, son escoba del que reparte.',
    viudaTreinta: 'Con viuda',
    viudaTreintaDesc:
      'Tres cartas boca arriba en la mesa: en tu turno cambias una o las tres, pasas o te plantas.',
    premiosEscoba: 'Premios de los oros y los sietes',
    premiosEscobaDesc: 'Los 10 oros valen 2 puntos y los 4 sietes 3, en lugar de 1.',
    sobrefallo: 'Sobrefallo libre',
    sobrefalloDesc:
      'Sin el palo de salida, si no puedes superar el triunfo que gana la baza, puedes echar cualquier carta en vez de un triunfo menor.',
    colocarSueltas: 'Colocar las sueltas',
    colocarSueltasDesc:
      'Al cerrar, los demás colocan sus cartas sin ligar en las combinaciones a la vista y no les suman.',
    reenganche: 'Reenganche',
    reengancheDesc:
      'Quien pasa del límite vuelve a entrar una vez, con los puntos del que más tiene.',
    cartasEspeciales: 'Cartas especiales',
    cartasEspecialesDesc:
      'El 10 cambia el sentido, el As hace robar 2, el 6 robar 1, el 7 salta un turno y tras un 9 quien no puede echar roba y pasa.',
    jugadoresN: (n: number) => `${n} jugadores`,
    variantesJulepe: 'Variantes',
    variantesRemigio: 'Variante',
    diezCartasRemigioDesc:
      'Diez cartas: dos barajas francesas; nadie baja, se cierra con las diez ligadas y los cierres difíciles multiplican.',
    bailarlaJulepeDesc:
      'Bailarla: el que reparte puede jugar sin ver sus cartas; cobra el doble por baza y, si no hace 2, paga julepe doble.',
    defensaJulepeDesc:
      'Defensa del bote: si solo juega uno, el que reparte lo defiende con 6 cartas y no paga julepe si pierde.',
    dominoElegidoBarbu: 'Dominó: elige el número',
    dominoElegidoBarbuDesc:
      'Quien reparte y elige el dominó decide con qué número se abren las filas, en lugar de las Jotas.',
    blackLady:
      'Con 3, 5 o 6 jugadores (Black Lady) se quitan algunos doses para repartir igual y no hay pase.',
    baraja: 'Baraja',
    baraja40: 'Española de 40 cartas',
    baraja48: 'Española de 48 cartas (con 8 y 9)',
    comodines: 'Comodines',
    comodinesDesc: 'Jugar con 2 comodines, que sustituyen a cualquier carta.',
    limite: 'Eliminación',
    limiteN: (n: number) => `Al pasar de ${n} puntos`,
    limitePolignac: 'Fin de la partida',
    limitePolignacN: (n: number) => `Al llegar a −${n}`,
    generalPolignac: 'General',
    generalPolignacDesc: 'Se puede anunciar que te llevarás todas las bazas.',
    ordenAntiguoPolignac: 'Orden antiguo',
    ordenAntiguoPolignacDesc:
      'El As va por debajo de la J (K, Q, J, A, 10, 9, 8, 7) y, sin el palo, hay que soltar una J: la de picas primero.',
    sietesPolignac: 'Con 3, 5 o 6 jugadores se quitan el 7 de picas y el de tréboles.',
    limiteBurroBazas: 'Fin de la partida',
    limiteBurroBazasN: (n: number) => `Al llegar a ${n} penalizaciones`,
    duracionPocha: 'Duración',
    duracionCorta: 'Corta: de 1 a 5 cartas y vuelta (9 manos)',
    duracionCompleta: 'Completa: hasta repartir toda la baraja y vuelta',
    restriccionRepartidor: 'Apuesta del que reparte',
    restriccionRepartidorDesc:
      'El que reparte no puede apostar lo que haría que las apuestas sumen tantas bazas como cartas.',
    reyesMus: 'Reyes',
    ochoReyes: 'Ocho reyes (los treses son reyes y los doses ases)',
    cuatroReyes: 'Cuatro reyes',
    puntosJuegoMus: 'Cada juego',
    piedrasN: (n: number) => `A ${n} piedras`,
    juegosMus: 'Partida',
    juegosN: (n: number) => (n === 1 ? 'A un juego' : `Al mejor de ${n} juegos`),
    cierreMaximo: 'Para cerrar',
    cierreN: (n: number) =>
      n === 0 ? 'Solo con todo ligado' : `Con una carta suelta de ${n} o menos`,
  },

  partida: {
    menu: 'Menú',
    seguir: 'Seguir',
    ultimaBaza: 'Última baza',
    vuelta: 'Jugadas anteriores de la vuelta',
    jugadaDe: (nombre: string) => `De ${nombre}`,
    volverABaza: 'Volver',
    verBaza: 'Ver baza',
    bazaEnCurso: 'La baza en curso',
    cerrarBaza: 'Cerrar',
    tocaParaSeguir: 'Toca la mesa o pulsa «Seguir» para recoger la baza',
    movimientos: 'Movimientos',
    tiempo: 'Tiempo',
    deshacer: 'Deshacer',
    autocompletar: 'Autocompletar',
    abandonar: 'Abandonar',
    confirmarAbandono: '¿Seguro que quieres abandonar esta partida?',
    pista: 'Pista',
    sinPista: 'No veo ningún movimiento útil: prueba a deshacer.',
    atasco: 'No quedan movimientos.',
    pistasUsadas: (n: number) => (n === 1 ? 'Pistas usadas: 1' : `Pistas usadas: ${n}`),
    mazo: 'Mazo',
    reciclar: 'Volver a pasar el descarte al mazo',
    robar: 'Robar del mazo',
    mazoVacio: 'Mazo vacío',
    vueltasRestantes: (n: number) => (n === 1 ? 'Queda 1 vuelta' : `Quedan ${n} vueltas`),
    columna: (n: number) => `Columna ${n}`,
    fundacion: (n: number) => `Fundación ${n}`,
    celda: (n: number) => `Celda ${n}`,
    partidaN: 'Partida',
    maxMovible: 'Puedes mover',
    repartos: (n: number) => (n === 1 ? 'Queda 1 reparto' : `Quedan ${n} repartos`),
    repartir: 'Repartir una carta en cada columna',
    escaleras: 'Escaleras',
    cartasN: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    descarte: 'Descarte',
  },

  brisca: {
    tu: 'Tú',
    rival: 'Rival',
    rivalN: (n: number) => `Rival ${n}`,
    companero: 'Compañero',
    triunfo: 'Triunfo',
    muestra: 'Muestra',
    enMazo: (n: number) => (n === 1 ? '1 carta en el mazo' : `${n} cartas en el mazo`),
    tuTurno: 'Tu turno',
    turnoDe: (quien: string) => `Turno de ${quien}`,
    pensando: 'Pensando…',
    bazas: (n: number) => (n === 1 ? '1 baza' : `${n} bazas`),
    ganaBaza: (quien: string) => (quien === 'Tú' ? 'Ganas la baza' : `Gana la baza: ${quien}`),
    cambiarMuestra: (carta: string) => `Cambiar la muestra por tu ${carta}`,
    mesa: 'Mesa',
    manosGanadas: (tuyas: number, suyas: number) => `Manos: ${tuyas} – ${suyas}`,
    finMano: (a: number, b: number) => `Fin de la mano: ${a} a ${b}`,
    nosotros: 'Tu pareja',
    ellos: 'Rivales',
    senas: 'Señas',
    senasNinguna: 'ninguna',
    senasSinTriunfo: 'sin triunfo',
    cartaSena: { 1: 'As', 3: 'Tres', 12: 'Rey', 11: 'Caballo', 10: 'Sota' } as Record<
      number,
      string
    >,
    senasTitulo: 'Lo que tu compañero te dice con señas',
  },

  tute: {
    cantar: (puntos: number, palo: string) => `Cantar las ${puntos} en ${palo}`,
    cantarTute: 'Cantar el tute',
    cambiarSiete: (carta: string) => `Cambiar la muestra por tu ${carta}`,
    canta: (quien: string, puntos: number, palo: string) =>
      quien === 'Tú'
        ? `Cantas las ${puntos} en ${palo}`
        : `${quien} canta las ${puntos} en ${palo}`,
    tuteGana: (quien: string) => `¡Tute! Gana la mano: ${quien}`,
    cantes: 'Cantes',
    cante: (quien: string, puntos: number, palo: string) => `${quien}: ${puntos} en ${palo}`,
    cartaTriunfo: 'Carta de triunfo',
  },

  escoba: {
    mesa: 'Mesa',
    recoger: 'Recoger',
    dejar: 'Dejar en la mesa',
    cancelar: 'Cancelar',
    suma: (n: number) => `${n} / 15`,
    elegirCaptura: '¿Qué quieres hacer con esta carta?',
    recogerCartas: (n: number) => (n === 1 ? 'Recoger 1 carta' : `Recoger ${n} cartas`),
    escobaDe: (quien: string) => (quien === 'Tú' ? '¡Escoba!' : `¡Escoba de ${quien}!`),
    recoge: (quien: string, n: number) =>
      quien === 'Tú' ? `Recoges ${n} cartas` : `${quien} recoge ${n} cartas`,
    montonCartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    montonEscobas: (n: number) => (n === 1 ? '1 escoba' : `${n} escobas`),
    puntos: (tuyos: number, suyos: number, meta: number) =>
      `Puntos: ${tuyos} – ${suyos} (a ${meta})`,
    finMano: 'Fin de la mano',
    siguienteMano: 'Siguiente mano',
    concepto: 'Concepto',
    escobas: 'Escobas',
    cartas: 'Más cartas',
    oros: 'Más oros',
    sieteOros: '7 de oros',
    sietes: 'Más sietes',
    premio: (n: number) => `${n} (premio)`,
    totalMano: 'Total de la mano',
    totalPartida: 'Total de la partida',
  },

  chinchon: {
    mazo: 'Mazo',
    descarte: 'Descarte',
    robarMazo: 'Robar del mazo',
    robarDescarte: (carta: string) => `Robar del descarte: ${carta}`,
    faseRobar: 'Roba una carta del mazo o del descarte',
    faseDescartar: 'Descarta una carta o cierra',
    descartar: 'Descartar',
    cerrar: 'Cerrar',
    ordenar: 'Ordenar',
    porCombinaciones: 'Por combinaciones',
    porPalo: 'Por palo',
    porValor: 'Por valor',
    sueltas: (n: number) => (n === 0 ? 'Todo ligado' : `Sin ligar: ${n} puntos`),
    puntos: (n: number) => `${n} puntos`,
    eliminado: 'Eliminado',
    robaDe: (quien: string, desde: 'mazo' | 'descarte') =>
      `${quien} roba del ${desde === 'mazo' ? 'mazo' : 'descarte'}`,
    descarta: (quien: string, carta: string) => `${quien} descarta ${carta}`,
    finMano: 'Fin de la mano',
    cierra: (quien: string) => (quien === 'Tú' ? 'Has cerrado tú' : `Ha cerrado ${quien}`),
    chinchon: (quien: string) => (quien === 'Tú' ? '¡Chinchón!' : `¡Chinchón de ${quien}!`),
    puntosMano: 'Mano',
    total: 'Total',
    quedaEliminado: 'Queda eliminado',
    colocadas: 'Colocadas',
    seReengancha: (n: number) => `Se reengancha con ${n} puntos`,
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Clasificación',
  },

  guinote: {
    marcador: (nuestros: number, suyos: number, meta: number) =>
      `${nuestros} – ${suyos} (a ${meta})`,
    puntos: 'Puntos',
    arrastre: 'Arrastre',
    arrastreDesc: 'Se acabó el mazo: hay que seguir el palo y superar.',
    canta: (quien: string, puntos: number, palo: string) =>
      quien === 'Tú'
        ? `Cantas las ${puntos} en ${palo}`
        : `${quien} canta las ${puntos} en ${palo}`,
    finMano: (n: number) => (n === 1 ? 'Fin de la primera mano' : `Fin de la mano ${n}`),
    concepto: 'Concepto',
    bazas: 'Bazas',
    cantes: 'Cantes',
    ultimas: '10 de últimas',
    totalMano: 'Total de la mano',
    totalPartida: 'Total de la partida',
    deVueltas: (meta: number) => `Nadie llega a ${meta}: se juega de vueltas.`,
    siguienteMano: 'Siguiente mano',
  },

  remigio: {
    puntos: (n: number) => (n === 1 ? '1 punto' : `${n} puntos`),
    limite: 'Eliminado al pasar de 100',
    mano: (n: number) => `Mano ${n}`,
    detalle: (cartas: number, puntos: number) =>
      `${cartas === 1 ? '1 carta' : `${cartas} cartas`} · ${puntos} pts`,
    robarMazo: 'Robar del mazo',
    robarMonton: (carta: string) => `Robar del montón (${carta})`,
    montonVacio: 'Montón vacío',
    verMonton: (n: number) => `Ver el montón (${n})`,
    montonTitulo: 'Cartas del montón',
    cerrarPanel: 'Cerrar',
    faseRobar: 'Roba del mazo o del montón',
    faseBajar: 'Elige cartas para bajar, o una para descartar',
    faseDescartarDiez: 'Elige la carta que sueltas: descártala o, si las demás ligan, cierra',
    cerrar: 'Cerrar',
    sinLigar: (n: number) => `Sin ligar: ${n}`,
    cierraDiez: (quien: string) => `${quien} cierra`,
    jugadas: {
      normal: 'con las diez ligadas',
      color: 'con color',
      escalera: 'con escalera de diez',
      escaleraColor: 'con escalera de color',
    },
    cierreDiez: (quien: string, jugada: string, conComodines: boolean, multiplicador: number) =>
      `${quien === 'Tú' ? 'Has cerrado' : `Ha cerrado ${quien}`} ${jugada}, ${
        conComodines ? 'con comodines' : 'sin comodines'
      }: ${multiplicador === 1 ? 'los demás pagan lo suyo' : `los demás pagan por ${multiplicador}`}`,
    sinLigarCol: 'Sin ligar',
    bajar: 'Bajar',
    descartar: 'Descartar',
    limpiar: 'Quitar selección',
    cancelar: 'Cancelar',
    eligeForma: '¿Cómo quieres bajarlas?',
    noEncaja: 'Esas cartas no encajan en esa combinación.',
    antesBaja: 'Para añadir a la mesa, primero tienes que bajar una combinación tuya.',
    grupoDe: (numero: string, n: number) => `Grupo de ${numero} (${n} cartas)`,
    escaleraDe: (desde: string, hasta: string, palo: string) =>
      `Escalera de ${palo} del ${desde} al ${hasta}`,
    ordenar: 'Ordenar',
    porPalo: 'Por palo',
    porNumero: 'Por número',
    propias: 'Tus combinaciones',
    de: (quien: string) => `De ${quien}`,
    sinCombinaciones: 'Ninguna todavía',
    roba: (quien: string) => `${quien} roba del mazo`,
    robaMonton: (quien: string, carta: string) => `${quien} roba ${carta} del montón`,
    baja: (quien: string) => `${quien} baja una combinación`,
    anade: (quien: string) => `${quien} añade una carta`,
    cambia: (quien: string) => `${quien} cambia un comodín`,
    descarta: (quien: string, carta: string) => `${quien} descarta ${carta}`,
    finMano: (n: number) => (n === 1 ? 'Fin de la primera mano' : `Fin de la mano ${n}`),
    cierra: (quien: string) => (quien === 'Tú' ? 'Has cerrado tú' : `Ha cerrado ${quien}`),
    remigio: (quien: string) =>
      quien === 'Tú'
        ? '¡Remigio! Has cerrado de golpe: los demás pagan doble'
        : `¡Remigio de ${quien}! Los demás pagan doble`,
    anulada: 'Nadie pudo cerrar: la mano se anula y nadie suma',
    jugador: 'Jugador',
    lesQueda: 'Le quedó',
    manoCol: 'Mano',
    totalCol: 'Total',
    eliminado: 'eliminado',
    clasificacion: 'Puntos',
    siguienteMano: 'Siguiente mano',
  },

  julepe: {
    rivalN: (n: number) => `Rival ${n}`,
    triunfo: 'Triunfo',
    bote: (n: number) => `Bote: ${n}`,
    mano: (n: number, total: number) => `Mano ${n} de ${total}`,
    fichas: (n: number) => (n === 1 ? '1 ficha' : `${n} fichas`),
    juego: 'Juego',
    paso: 'Paso',
    obligado: 'Estás obligado a jugar',
    laBailo: 'La bailo',
    miro: 'Miro mis cartas',
    aCiegas: 'Solo ves la muestra: ¿la bailas?',
    laBaila: (quien: string) => (quien === 'Tú' ? 'La bailas' : `${quien} la baila`),
    mira: (quien: string) => (quien === 'Tú' ? 'Miras tus cartas' : `${quien} mira sus cartas`),
    marcaBailada: (quien: string) =>
      quien === 'Tú' ? 'La bailas (cobras doble)' : `${quien} la baila (cobra doble)`,
    marcaDefiende: (quien: string) =>
      quien === 'Tú' ? 'Defiendes el bote' : `${quien} defiende el bote`,
    defiendeDescarte: 'Defiendes el bote: suelta una carta',
    noRobas: 'Tienes 6 cartas: sueltas una y no robas',
    soltar: 'Soltar esta',
    eligeUna: 'Toca la carta que sueltas',
    decidir: '¿Juegas la mano?',
    marcaCambio: 'Toca las cartas que quieras cambiar',
    cambiar: (n: number) => (n === 0 ? 'No cambio' : n === 1 ? 'Cambiar 1' : `Cambiar ${n}`),
    mazo: (n: number) => (n === 1 ? 'Queda 1 carta en el mazo' : `Quedan ${n} cartas en el mazo`),
    detalle: (
      juega: boolean | null,
      bazas: number,
      fichas: number,
      cambios: number | null,
      eliminado: boolean,
    ) =>
      eliminado
        ? 'eliminado'
        : juega === false
          ? `pasa · ${fichas}`
          : juega === null
            ? `${fichas} fichas`
            : cambios !== null && bazas === 0
              ? `juega · cambió ${cambios} · ${fichas}`
              : `juega · ${bazas === 1 ? '1 baza' : `${bazas} bazas`} · ${fichas}`,
    juega: (quien: string) => (quien === 'Tú' ? 'Juegas la mano' : `${quien} juega`),
    pasa: (quien: string) => (quien === 'Tú' ? 'Pasas' : `${quien} pasa`),
    cambia: (quien: string, n: number) =>
      quien === 'Tú'
        ? n === 0
          ? 'No cambias ninguna carta'
          : `Cambias ${n}`
        : n === 0
          ? `${quien} no cambia`
          : `${quien} cambia ${n}`,
    nadieJuega: (quien: string) => `Nadie juega: el bote es para ${quien}`,
    finMano: (n: number) => (n === 1 ? 'Fin de la primera mano' : `Fin de la mano ${n}`),
    jugador: 'Jugador',
    bazasCol: 'Bazas',
    cobraCol: 'Cobra',
    julepeCol: 'Julepe',
    fichasCol: 'Fichas',
    pasoCelda: 'pasó',
    eliminado: 'eliminado',
    boteMano: (n: number, baza: number) => `Bote de ${n}: cada baza vale ${baza}`,
    clasificacion: 'Fichas',
    siguienteMano: 'Siguiente mano',
  },

  tuteSubastado: {
    rivalN: (n: number) => `Rival ${n}`,
    triunfo: 'Triunfo',
    sinTriunfo: 'por elegir',
    palo: (palo: string) => palo.charAt(0).toUpperCase() + palo.slice(1),
    mano: (n: number, total: number) => `Mano ${n} de ${total}`,
    numero: (n: number) => conSigno(n),
    fichas: (n: number) => fichasConSigno(n),
    puja: (puntos: number, quien: string) => `Puja: ${puntos} (${quien})`,
    sinPuja: 'Sin pujas',
    lleva: (lleva: number, puja: number) => `Pujador: ${lleva} de ${puja}`,
    subasta: 'Subasta',
    tuTurno: (puja: number | null) =>
      puja === null ? 'Nadie ha pujado: ¿cuánto pujas?' : `La puja va en ${puja}: ¿subes?`,
    paso: 'Paso',
    eligeTriunfo: 'Has ganado la subasta: elige el triunfo',
    detalle: (dicho: number | 'paso' | null, fichas: number) => {
      const saldo = fichasConSigno(fichas);
      return dicho === 'paso'
        ? `pasa · ${saldo}`
        : dicho === null
          ? saldo
          : `puja ${dicho} · ${saldo}`;
    },
    detalleBazas: (pujador: boolean, bazas: number, fichas: number) =>
      `${pujador ? 'pujador · ' : ''}${bazas === 1 ? '1 baza' : `${bazas} bazas`} · ${conSigno(fichas)}`,
    pasa: (quien: string) => (quien === 'Tú' ? 'Pasas' : `${quien} pasa`),
    puja2: (quien: string, puntos: number) =>
      quien === 'Tú' ? `Pujas ${puntos}` : `${quien} puja ${puntos}`,
    gana: (quien: string, puntos: number) =>
      quien === 'Tú' ? `Ganas la subasta con ${puntos}` : `${quien} gana la subasta con ${puntos}`,
    eligio: (quien: string, palo: string) =>
      quien === 'Tú' ? `Triunfo: ${palo}` : `${quien} elige ${palo} de triunfo`,
    todosPasaron: 'Pasaron todos: se reparte otra vez',
    finMano: (n: number) => (n === 1 ? 'Fin de la primera mano' : `Fin de la mano ${n}`),
    cumple: (quien: string, puja: number) =>
      quien === 'Tú' ? `Cumples tus ${puja}` : `${quien} cumple sus ${puja}`,
    falla: (quien: string, puja: number) =>
      quien === 'Tú' ? `No llegas a tus ${puja}` : `${quien} no llega a sus ${puja}`,
    tuteDe: (quien: string) => (quien === 'Tú' ? '¡Cantas el tute!' : `¡Tute de ${quien}!`),
    puntosMano: (pujador: number, defensores: number) =>
      `Pujador ${pujador} · defensores ${defensores}`,
    jugador: 'Jugador',
    cambioCol: 'Mano',
    fichasCol: 'Fichas',
    clasificacion: 'Fichas',
    siguienteMano: 'Siguiente mano',
  },

  mentiroso: {
    rivalN: (n: number) => `Rival ${n}`,
    /** Nombre del valor, en singular o plural: «As», «2 doses», «3 reinas»… */
    valor: (v: number, cuantas: number) => {
      const nombres: Record<number, [string, string]> = {
        1: ['As', 'Ases'],
        2: ['dos', 'doses'],
        3: ['tres', 'treses'],
        4: ['cuatro', 'cuatros'],
        5: ['cinco', 'cincos'],
        6: ['seis', 'seises'],
        7: ['siete', 'sietes'],
        8: ['ocho', 'ochos'],
        9: ['nueve', 'nueves'],
        10: ['diez', 'dieces'],
        11: ['jota', 'jotas'],
        12: ['reina', 'reinas'],
        13: ['rey', 'reyes'],
      };
      return nombres[v]![cuantas === 1 ? 0 : 1];
    },
    toca: (valor: string) => `Toca: ${valor}`,
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    monton: (n: number) => (n === 1 ? '1 carta en el montón' : `${n} cartas en el montón`),
    bajada: (quien: string, n: number, valor: string) => `${quien}: ${n} ${valor}`,
    leToca: (quien: string) => `Le toca a ${quien}`,
    tuTurno: (valor: string) => `Tu turno: marca de 1 a 4 cartas y bájalas como ${valor}`,
    ultimaBajada: (quien: string) => `${quien} se ha quedado sin cartas: ¿le crees?`,
    bajar: (n: number) => (n === 0 ? 'Bajar' : `Bajar ${n}`),
    desconfiar: '¡Mentiroso!',
    creer: 'Me lo creo',
    pillado: (quien: string) => (quien === 'Tú' ? '¡Te han pillado!' : `¡${quien} mentía!`),
    eraVerdad: (quien: string) =>
      quien === 'Tú' ? 'Decías la verdad' : `${quien} decía la verdad`,
    seLleva: (quien: string, n: number) =>
      `${quien === 'Tú' ? 'Te llevas' : `${quien} se lleva`} el montón (${n === 1 ? '1 carta' : `${n} cartas`})`,
    sinCartas: (quien: string) =>
      quien === 'Tú' ? 'Te has quedado sin cartas' : `${quien} se ha quedado sin cartas`,
    quedan: 'Cartas que les quedan',
  },

  spite: {
    enMano: (n: number) => (n === 1 ? '1 carta en la mano' : `${n} cartas en la mano`),
    mazo: 'Mazo',
    escalera: (n: number, valor: number) =>
      valor === 0 ? `Escalera ${n}, libre` : `Escalera ${n}, va por el ${valor}`,
    va: (valor: number) => `${valor}`,
    completas: (n: number) =>
      n === 0 ? 'Ninguna escalera completa' : `${n} cartas en escaleras completas`,
    turnoDe: (quien: string) => `Turno de ${quien}`,
    elige: 'Tu turno: toca una carta de tu mano, tu montón o un descarte',
    destino: 'Ahora toca la escalera donde la juegas',
    destinoMano: 'Ahora toca una escalera, o uno de tus descartes para terminar',
    pasar: 'Pasar',
    pasa: (quien: string) => `${quien} pasa`,
    descarta: (quien: string, carta: string) => `${quien} descarta ${carta.toLowerCase()}`,
    juega: (quien: string, carta: string, monton: boolean) =>
      `${quien} juega ${carta.toLowerCase()}${monton ? ' de su montón' : ''}`,
    clasificacion: 'Cartas que quedan en el montón',
  },

  ohHell: {
    rivalN: (n: number) => `Rival ${n}`,
    triunfo: (palo: string) =>
      `Triunfo: ${({ picas: '♠ picas', corazones: '♥ corazones', diamantes: '♦ diamantes', treboles: '♣ tréboles' } as Record<string, string>)[palo]}`,
    mano: (n: number, total: number, cartas: number) =>
      `Mano ${n} de ${total} · ${cartas === 1 ? '1 carta' : `${cartas} cartas`}`,
    detalle: (apuesta: number | null, bazas: number, puntos: number) =>
      apuesta === null ? `${puntos} pts` : `apuesta ${apuesta} · bazas ${bazas} · ${puntos} pts`,
    apuestaTitulo: '¿Cuántas bazas harás?',
    noPuedes: (n: number) => `Repartes tú: no puedes apostar ${n}`,
    apuesta: (quien: string, n: number) => {
      const bazas = n === 1 ? '1 baza' : `${n} bazas`;
      return quien === 'Tú' ? `Apuestas ${bazas}` : `${quien} apuesta ${bazas}`;
    },
    sumaApuestas: (suma: number, cartas: number) => `Apostadas ${suma} de ${cartas}`,
    reparte: (quien: string) => (quien === 'Tú' ? 'Repartes tú' : `Reparte ${quien}`),
    finMano: (n: number, total: number) => `Fin de la mano ${n} de ${total}`,
    jugador: 'Jugador',
    apuestaCol: 'Apuesta',
    bazasCol: 'Bazas',
    puntosCol: 'Mano',
    totalCol: 'Total',
    acierto: 'Acierta',
    fallo: 'Falla',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos',
  },

  skat: {
    solista: 'Solista',
    reparte: 'Reparte',
    puntosPartida: (n: number) => `${n} pts`,
    juego: (juego: string) =>
      (
        ({
          picas: '♠ Picas',
          corazones: '♥ Corazones',
          diamantes: '♦ Diamantes',
          treboles: '♣ Tréboles',
          grand: 'Grand',
          nulo: 'Nulo',
        }) as Record<string, string>
      )[juego]!,
    subasta: (pujador: string, escucha: string, valor: number, tramo: number) =>
      tramo === 3
        ? `Nadie ha pujado: ${pujador === 'Tú' ? 'puedes' : `${pujador} puede`} jugar con 18`
        : `${pujador === 'Tú' ? 'Pujas' : `${pujador} puja`} a ${escucha === 'Tú' ? 'ti' : escucha}${valor > 0 ? ` · van ${valor}` : ''}`,
    eligiendo: (quien: string, puja: number) =>
      `${quien === 'Tú' ? 'Eres el solista' : `${quien} es el solista`} con ${puja}`,
    juegaSolista: (quien: string, juego: string, mano: boolean, anuncio: string, puja: number) => {
      const extras = [
        mano ? 'de mano' : '',
        anuncio === 'ninguno'
          ? ''
          : (
              {
                schneider: 'schneider anunciado',
                schwarz: 'schwarz anunciado',
                ouvert: 'ouvert',
              } as Record<string, string>
            )[anuncio]!,
      ].filter((x) => x !== '');
      return `${quien === 'Tú' ? 'Juegas' : `${quien} juega`} ${juego}${extras.length > 0 ? ` (${extras.join(', ')})` : ''} · puja ${puja}`;
    },
    bandos: (solista: number, defensores: number) =>
      `Solista ${solista} · Defensores ${defensores}`,
    cartasDe: (quien: string) => `Cartas de ${quien}:`,
    tuSkat: 'Tu Skat:',
    elSkat: 'Skat:',
    jugarCon: (n: number) => `Juego con ${n}`,
    si: (valor: number) => `Sí, ${valor}`,
    paso: 'Paso',
    cogerSkat: 'Coger el Skat',
    deMano: 'Jugar de mano',
    anuncio: 'Anuncio',
    nombreAnuncio: (a: string) =>
      (
        ({
          ninguno: 'Sin anuncio',
          schneider: 'Schneider',
          schwarz: 'Schwarz',
          ouvert: 'Ouvert',
        }) as Record<string, string>
      )[a]!,
    nuloOuvert: 'Nulo ouvert',
    descartate: 'Descártate de 2 cartas: toca una y después la mesa',
    puja: (quien: string, valor: number) =>
      `${quien === 'Tú' ? 'Pujas' : `${quien} puja`} ${valor}`,
    acepta: (quien: string, valor: number) =>
      `${quien === 'Tú' ? 'Aceptas' : `${quien} acepta`} ${valor}`,
    pasa: (quien: string) => (quien === 'Tú' ? 'Pasas' : `${quien} pasa`),
    cogeSkat: (quien: string) => (quien === 'Tú' ? 'Coges el Skat' : `${quien} coge el Skat`),
    seDescarta: (quien: string) => (quien === 'Tú' ? 'Te descartas' : `${quien} se descarta`),
    declara: (quien: string, juego: string, mano: boolean, anuncio: string) =>
      `${quien === 'Tú' ? 'Juegas' : `${quien} juega`} ${juego}${mano ? ' de mano' : ''}${anuncio === 'ninguno' ? '' : ` (${anuncio})`}`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    puntosCartas: 'Puntos del solista',
    multiplicador: 'Multiplicador',
    conSin: (con: boolean, n: number) => `${con ? 'con' : 'sin'} ${n}`,
    bazasSolista: 'Bazas del solista',
    valor: 'Valor',
    resultado: (quien: string, gana: boolean, pasado: boolean, delta: number) =>
      `${quien === 'Tú' ? (gana ? 'Ganas' : 'Pierdes') : `${quien} ${gana ? 'gana' : 'pierde'}`}${pasado ? ' (se pasó en la puja)' : ''}: ${delta > 0 ? '+' : ''}${delta}`,
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos de la partida',
  },

  schnapsen: {
    reparte: 'Reparte',
    puntosYBazas: (puntos: number, bazas: number) =>
      `${puntos} puntos · ${bazas === 1 ? '1 baza' : `${bazas} bazas`}`,
    triunfo: (palo: string) =>
      `Triunfo: ${({ picas: '♠ picas', corazones: '♥ corazones', diamantes: '♦ diamantes', treboles: '♣ tréboles' } as Record<string, string>)[palo]}`,
    cerrado: 'Cerrado',
    cerradoPor: (quien: string) =>
      quien === 'Tú' ? 'Has cerrado el mazo' : `${quien} ha cerrado el mazo`,
    marcador: (mios: number, suyos: number) => `Partida: ${mios} a ${suyos} (a 7)`,
    cambiar: 'Cambiar la J',
    cambiarNueve: 'Cambiar el 9',
    cerrar: 'Cerrar',
    cantar: (puntos: number, palo: string) =>
      `Cantar ${puntos} ${({ picas: '♠', corazones: '♥', diamantes: '♦', treboles: '♣' } as Record<string, string>)[palo]}`,
    cambiaNueve: (quien: string) =>
      quien === 'Tú'
        ? 'Cambias el 9 por la carta vuelta'
        : `${quien} cambia el 9 por la carta vuelta`,
    cambia: (quien: string) =>
      quien === 'Tú'
        ? 'Cambias la J por la carta vuelta'
        : `${quien} cambia la J por la carta vuelta`,
    canta: (quien: string, puntos: number, palo: string) =>
      `${quien === 'Tú' ? 'Cantas' : `${quien} canta`} ${puntos} en ${({ picas: '♠ picas', corazones: '♥ corazones', diamantes: '♦ diamantes', treboles: '♣ tréboles' } as Record<string, string>)[palo]}`,
    cierra: (quien: string) => (quien === 'Tú' ? 'Cierras el mazo' : `${quien} cierra el mazo`),
    finMano: (n: number) => `Fin de la mano ${n}`,
    gana: (quien: string, motivo: '66' | 'ultima' | 'cierre', cerro: string | null) => {
      const gana = quien === 'Tú' ? 'Ganas' : `Gana ${quien}`;
      if (motivo === '66') return `${gana}: llega a 66${cerro ? ` con el mazo cerrado` : ''}`;
      if (motivo === 'ultima') return `${gana}: nadie llega a 66 y hace la última baza`;
      return `${gana}: ${cerro === 'Tú' ? 'cerraste' : `${cerro} cerró`} el mazo y no llegó a 66`;
    },
    puntosCol: 'Puntos',
    bazasCol: 'Bazas',
    partidaCol: 'Partida',
    totalCol: 'Total',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos de partida (a 7)',
  },

  belote: {
    reparte: 'Reparte',
    tomo: 'Eligió el triunfo',
    cartaVuelta: 'Carta vuelta',
    sinTriunfo: 'Se elige el triunfo',
    triunfo: (palo: string) =>
      `Triunfo: ${({ picas: '♠ picas', corazones: '♥ corazones', diamantes: '♦ diamantes', treboles: '♣ tréboles' } as Record<string, string>)[palo]}`,
    paloCorto: (palo: string) =>
      (
        ({
          picas: '♠ Picas',
          corazones: '♥ Corazones',
          diamantes: '♦ Diamantes',
          treboles: '♣ Tréboles',
        }) as Record<string, string>
      )[palo]!,
    elige: (quien: string) => (quien === 'Tú' ? 'Eliges tú' : `Elige ${quien}`),
    pareja: (lado: string, bazas: number, puntos: number) =>
      `${lado}: ${bazas} en bazas · ${puntos} de 501`,
    tomar: 'Tomo',
    paso: 'Paso',
    toma: (quien: string) =>
      quien === 'Tú' ? 'Tomas la carta vuelta' : `${quien} toma la carta vuelta`,
    nombra: (quien: string, palo: string) =>
      `${quien === 'Tú' ? 'Nombras' : `${quien} nombra`} ${palo}`,
    pasa: (quien: string) => (quien === 'Tú' ? 'Pasas' : `${quien} pasa`),
    anuncia: (quien: string, tipo: 'belote' | 'rebelote') =>
      `${quien === 'Tú' ? 'Dices' : `${quien} dice`} «${tipo === 'belote' ? 'Belote' : 'Rebelote'}»`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    eligio: (quien: string, palo: string) =>
      `${quien === 'Tú' ? 'Elegiste' : `Eligió ${quien}`}: ${palo}`,
    dentro: '¡Dentro! Quien eligió el triunfo hizo menos puntos y los rivales se apuntan 162',
    capot: (lado: string) => `¡Capot! ${lado} hacen las 8 bazas y se apuntan 252`,
    parejaCol: 'Pareja',
    cartasCol: 'Cartas',
    ultimasCol: 'Últimas',
    beloteCol: 'Belote',
    manoCol: 'Mano',
    totalCol: 'Total',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos (a 501)',
  },

  cribbage: {
    mesa: 'Mesa',
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    reparte: 'Reparte',
    crib: 'Crib',
    cribDe: (quien: string) => (quien === 'Tú' ? 'Tu crib' : `Crib de ${quien}`),
    starter: 'Starter',
    cuenta: (n: number) => `Cuenta: ${n}`,
    alCrib: 'Al crib',
    go: 'Go',
    echa: 'Echa 2 cartas al crib',
    tuTurno: 'Tu turno: juega una carta',
    sinCarta: 'No te cabe ninguna: di «Go»',
    puntos: (n: number) => (n === 1 ? '1 punto' : `${n} puntos`),
    motivos: {
      quince: '15',
      treintaYUno: '31',
      pareja: 'pareja',
      trio: 'trío',
      poker: 'póker',
      escalera: 'escalera',
      go: 'go',
      ultima: 'última carta',
      talones: 'J de starter',
    } as Record<string, string>,
    anota: (quien: string, motivos: string, n: number) =>
      `${quien === 'Tú' ? 'Sumas' : `${quien} suma`} ${n} (${motivos})`,
    juega: (quien: string, carta: string) =>
      quien === 'Tú' ? `Juegas ${carta}` : `${quien} juega ${carta}`,
    dice: (quien: string) => (quien === 'Tú' ? 'Dices go' : `${quien} dice go`),
    echaAviso: (quien: string) => (quien === 'Tú' ? 'Echas al crib' : `${quien} echa al crib`),
    finMano: (n: number) => `Recuento de la mano ${n}`,
    manoDe: (quien: string) => (quien === 'Tú' ? 'Tu mano' : `Mano de ${quien}`),
    quinces: 'Quinces',
    parejas: 'Parejas',
    escaleras: 'Escaleras',
    color: 'Color',
    nobs: 'Nobs',
    total: 'Total',
    juegoCartas: 'Al jugar las cartas',
    totales: 'Totales',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos (a 121)',
  },

  bigTwo: {
    mesa: 'Mesa',
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    puntos: (n: number) => (n === 1 ? '1 punto' : `${n} puntos`),
    pasa: 'Pasa',
    tipos: {
      suelta: 'Suelta',
      pareja: 'Pareja',
      trio: 'Trío',
      escalera: 'Escalera',
      color: 'Color',
      full: 'Full',
      poker: 'Póker',
      escaleraColor: 'Escalera de color',
    } as Record<string, string>,
    deQuien: (tipo: string, quien: string) => `${tipo} de ${quien === 'Tú' ? 'ti' : quien}`,
    mesaVacia: 'Mesa vacía: sale quien tiene la mano',
    jugar: 'Jugar',
    paso: 'Paso',
    tuSalidaTres: 'Sales tú: tu jugada tiene que llevar el 3♦',
    tuSalida: 'Sales tú: juega lo que quieras',
    tuTurno: 'Supera la jugada de la mesa o pasa',
    juega: (quien: string, tipo: string) =>
      quien === 'Tú' ? `Juegas: ${tipo.toLowerCase()}` : `${quien} juega: ${tipo.toLowerCase()}`,
    pasaAviso: (quien: string) => (quien === 'Tú' ? 'Pasas' : `${quien} pasa`),
    finMano: (n: number) => `Fin de la mano ${n}`,
    ganaMano: (quien: string) =>
      quien === 'Tú' ? '¡Te has quedado sin cartas!' : `Gana la mano: ${quien}`,
    quedan: 'Le quedan',
    puntosMano: 'Puntos',
    totalPartida: 'Total',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos (menos es mejor)',
  },

  euchre: {
    reparte: 'Reparte',
    deja: 'Deja la mano',
    cartaVuelta: 'Carta vuelta',
    sinTriunfo: 'Se elige el triunfo',
    triunfo: (palo: string) =>
      `Triunfo: ${({ picas: '♠ picas', corazones: '♥ corazones', diamantes: '♦ diamantes', treboles: '♣ tréboles' } as Record<string, string>)[palo]}`,
    paloCorto: (palo: string) =>
      (
        ({
          picas: '♠ Picas',
          corazones: '♥ Corazones',
          diamantes: '♦ Diamantes',
          treboles: '♣ Tréboles',
        }) as Record<string, string>
      )[palo]!,
    elige: (quien: string, solo: boolean) =>
      `${quien === 'Tú' ? 'Eliges tú' : `Elige ${quien}`}${solo ? ' (solo)' : ''}`,
    pareja: (lado: string, bazas: number, puntos: number) =>
      `${lado}: ${bazas === 1 ? '1 baza' : `${bazas} bazas`} · ${puntos} de 10`,
    bazasDe: (n: number) => (n === 1 ? '1 baza' : `${n} bazas`),
    pedir: 'Pedir',
    pedirSolo: 'Pedir solo',
    soloSufijo: 'solo',
    paso: 'Paso',
    tuPrimera: 'Tu turno: ¿pides la carta vuelta?',
    tuSegunda: 'Tu turno: nombra un palo o pasa',
    tuDescarte: 'Descártate de una carta',
    pide: (quien: string, solo: boolean) =>
      `${quien === 'Tú' ? 'Pides' : `${quien} pide`} el triunfo${solo ? ' y juega solo' : ''}`,
    nombra: (quien: string, palo: string, solo: boolean) =>
      `${quien === 'Tú' ? 'Nombras' : `${quien} nombra`} ${palo}${solo ? ' y juega solo' : ''}`,
    pasa: (quien: string) => (quien === 'Tú' ? 'Pasas' : `${quien} pasa`),
    seDescarta: (quien: string) => (quien === 'Tú' ? 'Te descartas' : `${quien} se descarta`),
    finMano: (n: number) => `Fin de la mano ${n}`,
    eligio: (quien: string, palo: string, solo: boolean) =>
      `${quien === 'Tú' ? 'Elegiste' : `Eligió ${quien}`}: ${palo}${solo ? ', solo' : ''}`,
    euchre: '¡Euchre! Quien eligió el triunfo no llegó a 3 bazas',
    parejaCol: 'Pareja',
    bazasCol: 'Bazas',
    manoCol: 'Mano',
    totalCol: 'Total',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos (a 10)',
  },

  durak: {
    mesa: 'Mesa',
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    ataca: 'Ataca',
    defiende: 'Defiende',
    salido: 'Ha salido',
    triunfo: (palo: string) =>
      `Triunfo: ${({ picas: '♠ picas', corazones: '♥ corazones', diamantes: '♦ diamantes', treboles: '♣ tréboles' } as Record<string, string>)[palo]}`,
    enMazo: (n: number) => (n === 1 ? 'Queda 1 carta en el mazo' : `Quedan ${n} cartas en el mazo`),
    descarte: (n: number) => `Descarte: ${n}`,
    tomar: 'Me las llevo',
    paso: 'Paso',
    tuAtaque: 'Atacas: juega una carta',
    tuDefensa: 'Defiendes: gana la carta o llévatelas',
    echar: 'Puedes echar otra carta del mismo número',
    hasSalido: '¡Has salido! Ya estás a salvo',
    ataque: (quien: string, carta: string) =>
      quien === 'Tú' ? `Atacas con ${carta}` : `${quien} ataca con ${carta}`,
    defensa: (quien: string, carta: string) =>
      quien === 'Tú' ? `Ganas con ${carta}` : `${quien} gana con ${carta}`,
    seLasLleva: (quien: string) => (quien === 'Tú' ? 'Te las llevas' : `${quien} se las lleva`),
    pasa: (quien: string) => (quien === 'Tú' ? 'Pasas' : `${quien} pasa`),
    esDurak: (quien: string) => (quien === 'Tú' ? '¡Eres el durak!' : `${quien} es el durak`),
    sinDurak: 'Empate: nadie es el durak',
    ordenSalida: 'Orden de salida',
  },

  casino: {
    mesa: 'Mesa',
    recogidas: (n: number) => (n === 1 ? '1 carta recogida' : `${n} cartas recogidas`),
    barridas: (n: number) => (n === 1 ? '1 barrida' : `${n} barridas`),
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    puntos: (n: number) => (n === 1 ? '1 punto' : `${n} puntos`),
    construccion: (valor: number) => `Construcción de ${valor}`,
    multiple: 'múltiple',
    de: (quien: string) => (quien === 'Tú' ? 'tuya' : `de ${quien}`),
    tuTurno: 'Tu turno: toca una carta',
    recoger: (n: number) => `Recoger (${n === 1 ? '1 carta' : `${n} cartas`})`,
    construir: (valor: number) => `Construir ${valor}`,
    subir: (valor: number) => `Subir a ${valor}`,
    hacerMultiple: (valor: number) => `Hacer múltiple de ${valor}`,
    dejar: 'Dejar en la mesa',
    recoge: (quien: string, n: number) =>
      `${quien === 'Tú' ? 'Recoges' : `${quien} recoge`} ${n === 1 ? '1 carta' : `${n} cartas`}`,
    barrida: (quien: string) => (quien === 'Tú' ? '¡Barrida!' : `¡Barrida de ${quien}!`),
    construye: (quien: string, valor: number) =>
      quien === 'Tú' ? `Construyes ${valor}` : `${quien} construye ${valor}`,
    deja: (quien: string, carta: string) =>
      quien === 'Tú' ? `Dejas ${carta}` : `${quien} deja ${carta}`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    conceptoCartas: 'Más cartas',
    conceptoPicas: 'Más picas',
    bigCasino: '10♦ (Big Casino)',
    littleCasino: '2♠ (Little Casino)',
    ases: 'Ases',
    barridasConcepto: 'Barridas',
    totalMano: 'Mano',
    totalPartida: 'Total',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos (a 21)',
  },

  sevens: {
    mesa: 'Mesa',
    paso: 'Paso',
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    puntos: (n: number) => (n === 1 ? '1 punto' : `${n} puntos`),
    juega: (quien: string, carta: string) =>
      quien === 'Tú' ? `Juegas ${carta}` : `${quien} juega ${carta}`,
    pasa: (quien: string) => (quien === 'Tú' ? 'Pasas' : `${quien} pasa`),
    tuTurno: 'Tu turno: juega una carta',
    sinJugada: 'No tienes jugada: pasa',
    salida: 'Sale el 7 de diamantes',
    finMano: (n: number) => `Fin de la mano ${n}`,
    ganaMano: (quien: string) =>
      quien === 'Tú' ? '¡Te has quedado sin cartas!' : `Gana la mano: ${quien}`,
    quedan: 'Le quedan',
    totalPartida: 'Total',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos (menos es mejor)',
  },

  tarot: {
    reparte: 'Reparte',
    preneur: 'Preneur',
    pareja: 'Con el preneur',
    bazas: (n: number) => (n === 1 ? '1 baza' : `${n} bazas`),
    contrato: {
      petite: 'Petite',
      garde: 'Garde',
      gardeSans: 'Garde sans',
      gardeContre: 'Garde contre',
    },
    dicho: {
      pasa: 'Pasa',
      petite: 'Petite',
      garde: 'Garde',
      gardeSans: 'Garde sans',
      gardeContre: 'Garde contre',
    },
    pasar: 'Pasar',
    subasta: 'Subasta',
    contratoDe: (contrato: 'petite' | 'garde' | 'gardeSans' | 'gardeContre', quien: string) =>
      `${{ petite: 'Petite', garde: 'Garde', gardeSans: 'Garde sans', gardeContre: 'Garde contre' }[contrato]} · ${quien}`,
    conPareja: (quien: string) => `con ${quien}`,
    llama: (carta: string) => `Llama: ${carta}`,
    llamando: (quien: string) => `${quien} llama a un Rey…`,
    descarta: (n: number) => (n === 1 ? 'Descarta 1 carta' : `Descarta ${n} cartas`),
    descartando: (quien: string) => `${quien} descarta…`,
    perro: 'Perro:',
    poigneeDe: (quien: string, nivel: number, n: number) =>
      `${quien}: poignée ${['simple', 'doble', 'triple'][nivel - 1]} (${n} triunfos)`,
    ensenarPoignee: (nivel: number) =>
      `Enseñar poignée ${['simple', 'doble', 'triple'][nivel - 1]}`,
    manoRonda: (n: number, total: number) => `Mano ${n} de ${total}`,
    tusPuntos: (n: number) => `Tus puntos: ${n > 0 ? '+' : ''}${n}`,
    medios: (m: number) => (m % 2 === 0 ? `${m / 2}` : `${(m - 1) / 2},5`),
    puntosAtaque: (puntos: string, oudlers: number, necesarios: number) =>
      `${puntos} puntos con ${oudlers === 1 ? '1 oudler' : `${oudlers} oudlers`} (necesita ${necesarios})`,
    ganaPor: (n: number) => `El preneur gana por ${n}`,
    pierdePor: (n: number) => `El preneur pierde por ${n}`,
    petitAuBout: (bando: string) =>
      `Petit au bout para ${bando === 'ataque' ? 'el preneur' : 'la defensa'}`,
    poignees: (n: number) => `Poignées: ${n}`,
    nula: 'Todos pasan: mano nula',
    finMano: (n: number) => `Fin de la mano ${n}`,
    jugadorCol: 'Jugador',
    manoCol: 'Mano',
    totalCol: 'Total',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos',
  },

  doppelkopf: {
    reparte: 'Reparte',
    bando: { re: 'Re', contra: 'Contra' },
    bazas: (n: number) => (n === 1 ? '1 baza' : `${n} bazas`),
    reserva: {
      sano: 'Sano',
      boda: 'Boda',
      damas: 'Solo de Damas',
      jotas: 'Solo de Jotas',
      triunfo: 'Solo de triunfo',
    },
    reservas: 'Reservas',
    juegoNormal: 'Juego normal',
    boda: (quien: string) => `Boda de ${quien}`,
    bodaCon: (quien: string, pareja: string) => `Boda: ${quien} con ${pareja}`,
    bodaSola: (quien: string) => `Boda sin pareja: ${quien} juega solo`,
    solo: (tipo: string, quien: string) =>
      `${{ damas: 'Solo de Damas', jotas: 'Solo de Jotas', triunfo: 'Solo de triunfo' }[tipo] ?? tipo} de ${quien}`,
    manoRonda: (n: number, total: number) => `Mano ${n} de ${total}`,
    tuBando: (bando: string) => `Tu bando: ${bando === 're' ? 'Re' : 'Contra'}`,
    tusPuntos: (n: number) => `Tus puntos: ${n > 0 ? '+' : ''}${n}`,
    anuncio: (bando: string, nivel: number) =>
      nivel === 1
        ? bando === 're'
          ? 'Re'
          : 'Contra'
        : ['No 90', 'No 60', 'No 30', 'Negro'][nivel - 2]!,
    anunciar: (anuncio: string) => `Anunciar «${anuncio}»`,
    cartasDe: (bando: string, quienes: string, puntos: number) =>
      `${bando === 're' ? 'Re' : 'Contra'} (${quienes}): ${puntos} puntos`,
    ganaBando: (bando: string | null) =>
      bando === null ? 'Nadie gana la mano' : `Gana ${bando === 're' ? 'Re' : 'Contra'}`,
    concepto: {
      ganado: 'Ganar',
      menos90: 'El rival, menos de 90',
      menos60: 'El rival, menos de 60',
      menos30: 'El rival, menos de 30',
      sinBazas: 'El rival, sin bazas',
      re: 'Anuncio «Re»',
      contra: 'Anuncio «Contra»',
      anunciadoNo90: '«No 90» anunciado',
      anunciadoNo60: '«No 60» anunciado',
      anunciadoNo30: '«No 30» anunciado',
      anunciadoNegro: '«Negro» anunciado',
      contraNo90: '120 contra «no 90»',
      contraNo60: '90 contra «no 60»',
      contraNo30: '60 contra «no 30»',
      contraNegro: '30 contra «negro»',
      contraLosViejos: 'Contra los viejos',
      zorro: 'Zorro',
      doppelkopf: 'Doppelkopf',
      carlitos: 'Carlitos',
    } as Record<string, string>,
    finMano: (n: number) => `Fin de la mano ${n}`,
    jugadorCol: 'Jugador',
    manoCol: 'Mano',
    totalCol: 'Total',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos',
  },

  bezique: {
    reparte: 'Reparte',
    puntosMano: (n: number) => (n === 1 ? '1 punto' : `${n} puntos`),
    triunfo: (palo: string) =>
      `Triunfo: ${SIMBOLO_PALO[palo]!} ${palo === 'treboles' ? 'tréboles' : palo}`,
    marcador: (yo: number, rival: number) => `Partida ${yo} – ${rival}`,
    ultimas: 'Últimas bazas',
    cantadasDe: (quien: string) => `Cantadas de ${quien}:`,
    nombreCante: (cante: string, palo: string | null) =>
      cante === 'matrimonio' ? `Matrimonio de ${SIMBOLO_PALO[palo!]!}` : CANTES_BEZIQUE[cante]!,
    cante: (cante: string, palo: string | null, puntos: number) =>
      `${cante === 'matrimonio' ? `Matrimonio de ${SIMBOLO_PALO[palo!]!}` : CANTES_BEZIQUE[cante]!} · ${puntos}`,
    canta: (quien: string, cante: string, palo: string | null, puntos: number) =>
      `${quien}: ${cante === 'matrimonio' ? `matrimonio de ${SIMBOLO_PALO[palo!]!}` : CANTES_BEZIQUE[cante]!.toLowerCase()} · ${puntos}`,
    cambiar: 'Cambiar el 7 · 10',
    noCantar: 'No cantar',
    finMano: (n: number) => `Fin de la mano ${n}`,
    jugadorCol: 'Jugador',
    cantesCol: 'Cantes',
    brisquesCol: 'Brisques',
    ultimaCol: 'Última',
    manoCol: 'Mano',
    totalCol: 'Total',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos',
  },

  kings: {
    mazo: (n: number) => `Mazo: ${n}`,
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    pasar: 'Pasar',
    tuTurno: 'Tu turno',
    turnoDe: (quien: string) => `Turno de ${quien}`,
    eligeDestino: 'Elige dónde ponerla',
    juega: (quien: string) => (quien === 'Tú' ? 'Juegas una carta' : `${quien} juega una carta`),
    mueve: (quien: string) => (quien === 'Tú' ? 'Mueves una pila' : `${quien} mueve una pila`),
    pasa: (quien: string) => (quien === 'Tú' ? 'Pasas' : `${quien} pasa`),
    pila: (i: number) =>
      [
        'Arriba',
        'Derecha',
        'Abajo',
        'Izquierda',
        'Esquina arriba izquierda',
        'Esquina arriba derecha',
        'Esquina abajo derecha',
        'Esquina abajo izquierda',
      ][i]!,
    clasificacion: 'Cartas en la mano',
  },

  pesca: {
    valor: (v: number) => VALOR_PESCA[v]!,
    valores: (v: number) => VALORES_PESCA_PLURAL[v]!,
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    cuartetos: (n: number) => (n === 1 ? '1 cuarteto' : `${n} cuartetos`),
    mar: (n: number) => `Mar: ${n}`,
    eligeValor: 'Elige un valor de tu mano',
    eligeRival: (v: number) => `¿A quién le pides ${VALORES_PESCA_PLURAL[v]!}?`,
    pide: (quien: string, a: string, v: number) =>
      quien === 'Tú'
        ? `Pides ${VALORES_PESCA_PLURAL[v]!} a ${a}`
        : a === 'Tú'
          ? `${quien} te pide ${VALORES_PESCA_PLURAL[v]!}`
          : `${quien} pide ${VALORES_PESCA_PLURAL[v]!} a ${a}`,
    da: (a: string, n: number, v: number) => {
      const cartas = n === 1 ? VALORES_PESCA_SINGULAR[v]! : `${n} ${VALORES_PESCA_PLURAL[v]!}`;
      return a === 'Tú' ? `das ${cartas}` : `${a} da ${cartas}`;
    },
    aPescar: '¡A pescar!',
    pesca: (quien: string, v: number) =>
      quien === 'Tú'
        ? `pescas ${VALORES_PESCA_SINGULAR[v]!}`
        : `pesca ${VALORES_PESCA_SINGULAR[v]!}`,
    marVacio: 'el mar está vacío',
    cuarteto: (quien: string, v: number) =>
      quien === 'Tú'
        ? `¡Cuarteto de ${VALORES_PESCA_PLURAL[v]!}!`
        : `${quien}: cuarteto de ${VALORES_PESCA_PLURAL[v]!}`,
    roba: (quien: string) =>
      quien === 'Tú' ? 'Sin cartas: robas del mar' : `${quien} se queda sin cartas y roba del mar`,
    tuTurno: 'Tu turno',
    turnoDe: (quien: string) => `Turno de ${quien}`,
    clasificacion: 'Cuartetos',
  },

  bridge: {
    reparte: 'Reparte',
    declara: 'Declara',
    muerto: 'Muerto',
    denominacion: (d: string) => DENOMINACION_BRIDGE[d]!,
    denominacionLarga: (d: string) => DENOMINACION_LARGA_BRIDGE[d]!,
    puja: (nivel: number, d: string) => `${nivel} ${DENOMINACION_BRIDGE[d]!}`,
    pasar: 'Paso',
    doblar: 'Doblo',
    redoblar: 'Redoblo',
    doblado: (n: number) => (n === 2 ? ' XX' : n === 1 ? ' X' : ''),
    contrato: (texto: string, quien: string) => `Contrato: ${texto} · declara ${quien}`,
    subasta: 'Subasta',
    tuPuja: 'Tu declaración',
    vulnerables: (nosotros: boolean, ellos: boolean) =>
      nosotros && ellos
        ? 'Vulnerables: todos'
        : nosotros
          ? 'Vulnerables: nosotros'
          : ellos
            ? 'Vulnerables: ellos'
            : 'Vulnerables: nadie',
    bazasPareja: (lado: string, n: number) => `${lado}: ${n === 1 ? '1 baza' : `${n} bazas`}`,
    marcador: (nosotros: number, ellos: number) => `Puntos ${nosotros} – ${ellos}`,
    mano: (n: number, total: number) => `Mano ${n} de ${total}`,
    jugandoMuerto: 'Juegas por el muerto',
    repartoRepetido: 'Pasan los cuatro: se reparte de nuevo',
    finMano: (n: number) => `Fin de la mano ${n}`,
    manoCol: 'Mano',
    contratoCol: 'Contrato',
    resultadoCol: 'Resultado',
    resultado: (diferencia: number) =>
      diferencia === 0 ? 'Cumplido' : diferencia > 0 ? `+${diferencia}` : `${diferencia}`,
    porQuien: (texto: string, quien: string) => `${texto} · ${quien}`,
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos',
  },

  twentyNine: {
    reparte: 'Reparte',
    pujo: 'Pujó',
    pareja: 'Pareja',
    dicho: (p: number | 'paso') => (p === 'paso' ? 'Paso' : `Puja ${p}`),
    palo: (p: string) =>
      (
        ({
          picas: '♠ Picas',
          corazones: '♥ Corazones',
          diamantes: '♦ Diamantes',
          treboles: '♣ Tréboles',
        }) as Record<string, string>
      )[p] ?? p,
    sinTriunfo: 'Sin triunfo',
    oculto: 'oculto',
    secreto: 'secreto',
    porElegir: 'por elegir',
    triunfo: 'Triunfo',
    sinPuja: 'Subasta',
    puja: (n: number, quien: string, x: number) =>
      `${quien === 'Tú' ? `Tu puja: ${n}` : `Puja ${n} de ${quien}`}${x === 4 ? ' · redoblada' : x === 2 ? ' · doblada' : ''}`,
    puntosMano: (nos: number, ellos: number) => `Mano: ${nos} – ${ellos}`,
    marcador: (nos: number, ellos: number) => `Juego: ${nos} – ${ellos}`,
    subasta: 'Subasta',
    pujando: (quien: string) => `${quien} puja`,
    eligeTriunfo: 'Elige el triunfo en secreto',
    eligiendo: (quien: string) => `${quien} elige el triunfo`,
    doblarTu: '¿Doblas la puja?',
    redoblarTu: 'Te han doblado: ¿redoblas?',
    doblando: (quien: string) => `${quien} decide si dobla`,
    acciones: {
      pasar: 'Paso',
      doblar: 'Doblar',
      noDoblar: 'No',
      redoblar: 'Redoblar',
      noRedoblar: 'No',
      pedirTriunfo: 'Pedir el triunfo',
      cantarPareja: 'Cantar la pareja',
    } as Record<string, string>,
    pasada: 'Pasan todos: se reparte de nuevo',
    cumplida: 'Cumplida',
    fallada: 'Fallada',
    nosotros: 'Vosotros',
    ellos: 'Ellos',
    parejaCol: 'Pareja',
    puntosCol: 'Puntos',
    cambioCol: 'Juego',
    marcadorCol: 'Total',
    finMano: (n: number) => `Fin de la mano ${n}`,
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos de juego',
  },

  handAndFoot: {
    ronda: (n: number, de: number) => `Ronda ${n} de ${de}`,
    robar: 'Robar 2',
    cogerDescarte: 'Coger el descarte',
    acabar: 'Acabar la ronda',
    faseRobar: 'Tu turno: roba 2 del mazo',
    faseRobarDescarte: 'Tu turno: roba 2 o coge el descarte',
    bloqueado: 'Descarte bloqueado',
    sinBajar: 'Para coger el descarte, tu pareja tiene que haber bajado',
    roba: (quien: string) => `${quien} roba 2 del mazo`,
    coge: (quien: string) => `${quien} coge el descarte`,
    comodines: 'comodines',
    libro: {
      limpio: 'libro limpio',
      sucio: 'libro sucio',
      comodines: 'libro de comodines',
    } as Record<string, string>,
    pie: (n: number) => `pie de ${n}`,
    enPie: 'juega el pie',
    juegasMano: (n: number) => `Juegas la mano · pie de ${n}`,
    juegasPie: 'Juegas el pie',
    puedesCerrar: 'Ya podéis cerrar',
    faltan: (limpios: number, sucios: number) =>
      `Para cerrar faltan ${[
        limpios > 0
          ? `${limpios} libro${limpios > 1 ? 's' : ''} limpio${limpios > 1 ? 's' : ''}`
          : '',
        sucios > 0 ? `${sucios} libro${sucios > 1 ? 's' : ''} sucio${sucios > 1 ? 's' : ''}` : '',
      ]
        .filter(Boolean)
        .join(' y ')}`,
    libros: 'Libros',
    enManoYPie: 'En la mano y el pie',
    totalRonda: 'Total de la ronda',
    detalleLibros: (limpios: number, sucios: number, deComodines: number) =>
      [
        limpios > 0 ? `${limpios} limpio${limpios > 1 ? 's' : ''}` : '',
        sucios > 0 ? `${sucios} sucio${sucios > 1 ? 's' : ''}` : '',
        deComodines > 0 ? `${deComodines} de comodines` : '',
      ]
        .filter(Boolean)
        .join(', '),
    finRonda: (n: number) => `Fin de la ronda ${n}`,
    siguienteRonda: 'Siguiente ronda',
    clasificacion: 'Marcador final',
  },

  briscolaChiamata: {
    reparte: 'Reparte',
    llama: 'Llama',
    companero: 'Compañero',
    /** El nombre de una puja: la carta (de 0 a 9) o «2 con N». */
    nombrePuja: (n: number) =>
      n < 10
        ? ['As', '3', 'Rey', 'Caballo', 'Sota', '7', '6', '5', '4', '2'][n]!
        : `2 con ${n + 52}`,
    dicho: (p: number | 'paso') =>
      p === 'paso'
        ? 'Paso'
        : `Puja ${p < 10 ? ['As', '3', 'Rey', 'Caballo', 'Sota', '7', '6', '5', '4', '2'][p] : `2 con ${p + 52}`}`,
    subasta: 'Subasta',
    sinPuja: 'Subasta',
    /** `puntos` solo en las pujas de carta, que no los dicen en su nombre. */
    puja: (puja: string, quien: string, puntos: number | null) =>
      `${quien === 'Tú' ? 'Tu puja' : `Puja de ${quien}`}: ${puja}${puntos === null ? '' : ` (${puntos} puntos)`}`,
    llamada: 'Llamada',
    porLlamar: 'por llamar',
    triunfo: (palo: string) => `triunfo ${palo}`,
    companeroTu: 'Compañero: tú',
    companeroDe: (quien: string) => `Compañero: ${quien}`,
    companeroOculto: 'Compañero: sin descubrir',
    solo: 'Juega solo',
    puntosAsiento: (mano: number, partida: number) =>
      `${mano} pts · ${partida > 0 ? '+' : ''}${partida}`,
    pujando: (quien: string) => `${quien} puja`,
    llamaTu: 'Elige la carta que llamas',
    llamando: (quien: string) => `${quien} llama una carta`,
    puntosMas: 'Más puntos',
    puntosMenos: 'Menos puntos',
    pujarPuntos: (n: number) => `Pujar 2 con ${n}`,
    pasar: 'Paso',
    ganada: 'Ganada',
    perdida: 'Perdida',
    jugadorCol: 'Jugador',
    puntosCol: 'Puntos',
    cambioCol: 'Mano',
    marcadorCol: 'Total',
    resumen: (puja: string, llamada: string, puntos: number, objetivo: number) =>
      `${puja} · ${llamada} · ${puntos} de ${objetivo} puntos`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos de partida',
  },

  treinta: {
    ronda: (n: number) => `Ronda ${n}`,
    tusVidas: (n: number) => (n === 1 ? 'Te queda 1 vida' : `Te quedan ${n} vidas`),
    vidas: (n: number) => (n === 1 ? '1 vida' : `${n} vidas`),
    fuera: 'Fuera',
    plantado: 'Plantado',
    valor: (v: number) => `Tu mano: ${String(v).replace('.', ',')}`,
    faseRobar: 'Roba del mazo o del descarte, o plántate',
    faseDescartar: 'Toca la carta que descartas',
    faseViuda: 'Toca una carta tuya y una de la viuda para cambiarlas',
    marcaMesa: 'Ahora toca la carta de la viuda que quieres',
    marcaMia: 'Ahora toca la carta tuya que dejas',
    viuda: 'Viuda',
    mazo: (n: number) => (n === 1 ? 'Queda 1 en el mazo' : `Quedan ${n} en el mazo`),
    cambiarTodas: 'Cambiar las tres',
    pasar: 'Pasar',
    jugada: (quien: string, tipo: string, deja: string, coge: string) => {
      const tu = quien === 'Tú';
      if (tipo === 'cambiar')
        return tu ? `Cambias ${deja} por ${coge}` : `${quien} cambia ${deja} por ${coge}`;
      if (tipo === 'cambiarTodas') return tu ? 'Cambias las tres' : `${quien} cambia las tres`;
      if (tipo === 'pasar') return tu ? 'Pasas' : `${quien} pasa`;
      return '';
    },
    viudaNueva: 'Han pasado todos: viuda nueva',
    plantarse: 'Plantarse',
    robarMazo: 'Robar del mazo',
    robarDescarte: 'Coger la carta del descarte',
    sePlanta: (quien: string, quedan: number) =>
      `${quien === 'Tú' ? 'Te has plantado' : `${quien} se ha plantado`}: ${quedan === 1 ? 'queda 1 turno' : `quedan ${quedan} turnos`}`,
    sinPlantar: 'Se acabaron las vueltas',
    seHaPlantado: (quien: string) => (quien === 'Tú' ? 'Te plantaste' : `Se plantó ${quien}`),
    pierden: (quienes: string) => `Pierde una vida: ${quienes}`,
    finRonda: (n: number) => `Fin de la ronda ${n}`,
    siguienteRonda: 'Siguiente ronda',
    jugadorCol: 'Jugador',
    manoCol: 'Mano',
    valorCol: 'Valor',
    vidasCol: 'Vidas',
    clasificacion: 'Vidas',
  },

  conquian: {
    mano: (n: number) => `Mano ${n}`,
    ganadas: (tu: number, rival: number) => `Manos: ${tu} – ${rival}`,
    objetivo: (n: number) => `Gana quien gane ${n}`,
    detalle: (cartas: number, bajadas: number) =>
      `${cartas === 1 ? '1 carta' : `${cartas} cartas`} · ${bajadas} bajadas`,
    combinacionesDe: (quien: string) => `Combinaciones de ${quien}`,
    tusCombinaciones: 'Tus combinaciones',
    sinCombinaciones: 'Sin combinaciones',
    bajadas: (n: number) => `${n}/11 bajadas`,
    mazo: (n: number) => `Mazo: ${n}`,
    delMazo: 'Del mazo',
    descarteDe: (quien: string) => (quien === 'Tú' ? 'Tu descarte' : `Descarte de ${quien}`),
    paraTi: 'para ti',
    para: (quien: string) => `para ${quien}`,
    muertas: (n: number) => (n === 1 ? '1 muerta' : `${n} muertas`),
    faseDecidir: 'Elige cartas y baja con la descubierta, toca una combinación tuya o pasa',
    faseDescartar: 'Elige la carta que descartas',
    bajar: 'Bajar',
    pasar: 'Pasar',
    descartar: 'Descartar',
    tablas: 'Tablas: se acabó el mazo',
    gana: (quien: string) => (quien === 'Tú' ? 'Ganas la mano' : `${quien} gana la mano`),
    finMano: (n: number) => `Fin de la mano ${n}`,
    siguienteMano: 'Siguiente mano',
    jugadorCol: 'Jugador',
    bajadasCol: 'Bajadas',
    ganadasCol: 'Manos',
    clasificacion: 'Manos ganadas',
  },

  tresillo: {
    reparte: 'Reparte',
    hombre: 'Hombre',
    puja: (p: string) => (p === 'paso' ? 'Paso' : `${p[0]!.toUpperCase()}${p.slice(1)}`),
    nombreContrato: (c: string) => `${c[0]!.toUpperCase()}${c.slice(1)}`,
    contrato: (c: string, palo: string | null) =>
      `${c[0]!.toUpperCase()}${c.slice(1)}${palo === null ? '' : ` en ${palo}`}`,
    palo: (p: string) => `${p[0]!.toUpperCase()}${p.slice(1)}`,
    cambio: (n: number) => (n === 1 ? 'Cambió 1' : `Cambió ${n}`),
    fichasCortas: (n: number) => `${n} 🪙`,
    mano: (n: number, total: number) => `Mano ${n}/${total}`,
    subasta: 'Subasta',
    monte: (n: number) => `Monte: ${n}`,
    bote: (n: number) => `Bote: ${n}`,
    fichas: (n: number) => `Tus fichas: ${n}`,
    puja_tu: 'Puja un contrato o pasa',
    pujando: (quien: string) => `${quien} puja`,
    eligeTriunfo: 'Elige el triunfo',
    eligiendo: (quien: string) => `${quien} elige el triunfo`,
    cambia: (n: number) =>
      n === 0 ? 'Toca las cartas que cambias' : n === 1 ? 'Cambias 1 carta' : `Cambias ${n} cartas`,
    debeDescartar: 'En la vuelta, descarta al menos una carta',
    cambiando: (quien: string) => `${quien} cambia cartas`,
    paso: 'Paso',
    cambiar: (n: number) => (n === 1 ? 'Cambiar 1' : `Cambiar ${n}`),
    noCambiar: 'No cambiar',
    pasada: (n: number) => `Pasan todos: el bote (${n}) se queda`,
    desenlace: { sacada: 'Sacada', puesta: 'Puesta' } as Record<string, string>,
    codillo: (quien: string) => `Codillo de ${quien}`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    siguienteMano: 'Siguiente mano',
    jugadorCol: 'Jugador',
    bazasCol: 'Bazas',
    cambioCol: 'Fichas',
    fichasCol: 'Total',
    clasificacion: 'Fichas',
  },

  bourre: {
    reparte: 'Reparte',
    juega: 'Juega',
    pasa: 'Pasa',
    fuera: 'Sin fichas',
    cambio: (n: number) => (n === 1 ? 'Cambió 1' : `Cambió ${n}`),
    fichasCortas: (n: number) => `${n} 🪙`,
    mano: (n: number, total: number) => `Mano ${n}/${total}`,
    triunfo: (palo: string) =>
      `Triunfo: ${({ picas: '♠ picas', corazones: '♥ corazones', diamantes: '♦ diamantes', treboles: '♣ tréboles' } as Record<string, string>)[palo]}`,
    bote: (n: number) => `Bote: ${n}`,
    fichas: (n: number) => `Tus fichas: ${n}`,
    decide: '¿Juegas esta mano?',
    decidiendo: (quien: string) => `${quien} decide si juega`,
    cambia: (n: number) =>
      n === 0 ? 'Toca las cartas que cambias' : n === 1 ? 'Cambias 1 carta' : `Cambias ${n} cartas`,
    cambiando: (quien: string) => `${quien} cambia cartas`,
    jugar: 'Jugar',
    pasar: 'Pasar',
    cambiar: (n: number) => (n === 1 ? 'Cambiar 1' : `Cambiar ${n}`),
    noCambiar: 'No cambiar',
    seLleva: (quien: string, n: number) =>
      quien === 'Tú' ? `Te llevas el bote: ${n}` : `${quien} se lleva el bote: ${n}`,
    seQueda: (n: number) => `El bote (${n}) se queda`,
    bourre: (quienes: string) => `Bourré: ${quienes}`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    siguienteMano: 'Siguiente mano',
    jugadorCol: 'Jugador',
    bazasCol: 'Bazas',
    cambioCol: 'Fichas',
    fichasCol: 'Total',
    clasificacion: 'Fichas',
  },

  rentz: {
    reparte: 'Reparte',
    enMano: (n: number) => `${n}`,
    nombreContrato: (c: string) =>
      (
        ({
          bazas: 'Sin bazas',
          corazones: 'Sin corazones',
          damas: 'Sin damas',
          rey: 'Sin el K ♥',
          ultima: 'Sin la última',
          domino: 'Dominó',
          positivo: 'Bazas',
        }) as Record<string, string>
      )[c]!,
    contrato: (c: string) =>
      (
        ({
          bazas: 'Sin bazas',
          corazones: 'Sin corazones',
          damas: 'Sin damas',
          rey: 'Sin el K de corazones',
          ultima: 'Sin la última baza',
          domino: 'Dominó',
          positivo: 'Bazas (+5 cada una)',
        }) as Record<string, string>
      )[c]!,
    eligeContrato: 'Elige tu contrato',
    eligiendo: (quien: string) => `${quien} elige…`,
    eligio: (quien: string, contrato: string) => `${quien}: ${contrato}`,
    manoRonda: (n: number, total: number) => `Mano ${n} de ${total}`,
    tusPuntos: (mano: number, total: number) => `Tú: ${mano} en la mano · ${total}`,
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    acabo: (puesto: number) => `Acabó ${puesto}.º`,
    total: (n: number) => `${n} puntos`,
    mesaDomino: 'Filas del dominó',
    sinJugada: 'No tienes ninguna carta que encaje',
    tuTurnoDomino: 'Tu turno: juega una carta que encaje',
    paso: 'Paso',
    finMano: (n: number) => `Fin de la mano ${n}`,
    jugadorCol: 'Jugador',
    manoCol: 'Mano',
    totalCol: 'Total',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos',
  },

  polignac: {
    reparte: 'Reparte',
    pasa: 'Pasa',
    general: 'General',
    enMano: (n: number) => `${n}`,
    anunciar: 'Anunciar general',
    pasar: 'Pasar',
    decide: '¿Anuncias el general?',
    decidiendo: (quien: string) => `${quien} decide si anuncia el general…`,
    juegaGeneral: (quien: string) =>
      quien === 'Tú' ? 'Juegas el general' : `${quien} juega el general`,
    manoN: (n: number) => `Mano ${n}`,
    tusPuntos: (mano: number, total: number, limite: number) =>
      `Tú: ${mano} en la mano · ${total} (a −${limite})`,
    generalCumplido: (quien: string) =>
      quien === 'Tú' ? '¡Cumples el general!' : `${quien} cumple el general`,
    generalFallido: (quien: string) =>
      quien === 'Tú' ? 'Fallas el general' : `${quien} falla el general`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    jugadorCol: 'Jugador',
    manoCol: 'Mano',
    totalCol: 'Total',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos',
  },

  sheepshead: {
    reparte: 'Reparte',
    pasa: 'Pasa',
    picker: 'Picker',
    companero: 'Compañero',
    coger: 'Coger',
    pasar: 'Pasar',
    leaster: 'Leaster: gana quien hace menos puntos',
    blind: 'Blind:',
    pickerDe: (quien: string) => `Picker: ${quien}`,
    companeroDe: (quien: string) => `Compañero: ${quien}`,
    solo: 'El picker juega solo',
    companeroOculto: 'Compañero: J♦',
    mano: (n: number, total: number) => `Mano ${n}/${total}`,
    marcador: (n: number) => `Tú: ${n}`,
    puntosMano: (n: number) => `${n} pts`,
    tuTurnoCoger: '¿Coges el blind?',
    decidiendo: (quien: string) => `${quien} decide si coge`,
    entierra: (n: number) =>
      n === 1 ? 'Toca 1 carta para enterrar' : `Toca ${n} cartas para enterrar`,
    enterrando: (quien: string) => `${quien} entierra`,
    gana: (puntos: number) => `${puntos} puntos: gana el picker`,
    pierde: (puntos: number) => `${puntos} puntos: pierde el picker`,
    ganaLeaster: (quien: string) => `Leaster: gana ${quien}`,
    leasterSinGanador: 'Leaster sin ganador',
    finMano: (n: number) => `Fin de la mano ${n}`,
    siguienteMano: 'Siguiente mano',
    jugadorCol: 'Jugador',
    puntosCol: 'Puntos',
    anotaCol: 'Anota',
    marcadorCol: 'Total',
    clasificacion: 'Marcador',
  },

  tysiacha: {
    reparte: 'Reparte',
    declara: 'Declara',
    paso: 'Paso',
    pasar: 'Pasar',
    pujar: (n: number) => `Pujar ${n}`,
    puja: (n: number) => `${n}`,
    subasta: (puja: number, quien: string) => `Puja: ${puja} (${quien})`,
    contrato: (quien: string, n: number) => `${quien}: ${n}`,
    prikup: 'Prikup:',
    sinTriunfo: 'Sin triunfo',
    triunfo: (palo: string) =>
      `Triunfo: ${({ picas: '♠ picas', corazones: '♥ corazones', diamantes: '♦ diamantes', treboles: '♣ tréboles' } as Record<string, string>)[palo]}`,
    marcador: (n: number) => `Tú: ${n}`,
    barril: (manos: number) => `en el barril (${manos}/3)`,
    puntosMano: (n: number) => `${n} pts`,
    tuPuja: 'Te toca pujar',
    pujando: (quien: string) => `Puja ${quien}`,
    daA: (quien: string) => `Toca la carta para ${quien}`,
    dando: (quien: string) => `${quien} da una carta a cada rival`,
    fijaContrato: 'Fija tu contrato',
    fijando: (quien: string) => `${quien} fija su contrato`,
    fijar: (n: number) => `Fijar ${n}`,
    contratoCol: 'Contrato',
    canta: (quien: string, palo: string, puntos: number) => {
      const p = (
        { picas: '♠', corazones: '♥', diamantes: '♦', treboles: '♣' } as Record<string, string>
      )[palo];
      return quien === 'Tú' ? `Cantas ${p}: +${puntos}` : `${quien} canta ${p}: +${puntos}`;
    },
    cumple: 'cumple',
    falla: 'falla',
    finMano: (n: number) => `Fin de la mano ${n}`,
    siguienteMano: 'Siguiente mano',
    jugadorCol: 'Jugador',
    cartasCol: 'Cartas',
    matrimoniosCol: 'Matrim.',
    anotaCol: 'Anota',
    marcadorCol: 'Total',
    enBarril: '🛢',
    clasificacion: 'Marcador',
  },

  ecarte: {
    reparte: 'Reparte',
    mano: 'Mano',
    montonVuelta: (n: number) =>
      n === 1 ? 'Vuelta · 1 en el montón' : `Vuelta · ${n} en el montón`,
    marcador: (yo: number, rival: number, meta: number) => `Partida ${yo} – ${rival} (a ${meta})`,
    triunfo: (palo: string) =>
      `Triunfo: ${({ picas: '♠ picas', corazones: '♥ corazones', diamantes: '♦ diamantes', treboles: '♣ tréboles' } as Record<string, string>)[palo]}`,
    reyVuelto: (quien: string) => `Rey vuelto: +1 para ${quien}`,
    rey: (quien: string) => (quien === 'Tú' ? 'Tienes el rey: +1' : `${quien} tiene el rey: +1`),
    autoridad: (quien: string) =>
      quien === 'Tú' ? 'Juegas de autoridad' : `${quien} juega de autoridad`,
    vole: (quien: string) => (quien === 'Tú' ? '¡Vole! +2' : `¡Vole de ${quien}! +2`),
    aMedias: 'La partida terminó antes de acabar las bazas.',
    piensa: (quien: string) => `${quien} piensa…`,
    proponerOJugar: '¿Propones cambiar o juegas?',
    teProponen: (quien: string) => `${quien} propone cambiar`,
    descarta: (n: number, maximo: number, esMano: boolean) =>
      n === 0
        ? esMano
          ? `Toca las que cambias (1 a ${maximo})`
          : `Toca las que cambias (hasta ${maximo})`
        : `Cambias ${n} de ${maximo}`,
    proponer: 'Proponer',
    jugar: 'Jugar',
    aceptar: 'Aceptar',
    rehusar: 'Rehusar',
    cambiar: (n: number) => (n === 1 ? 'Cambiar 1' : `Cambiar ${n}`),
    noCambiar: 'No cambiar',
    finMano: 'Fin de la mano',
    jugadorCol: 'Jugador',
    bazasCol: 'Bazas',
    manoCol: 'Mano',
    totalCol: 'Total',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos',
  },

  pishti: {
    monton: 'Montón',
    tapadas: (n: number) => (n === 1 ? '1 tapada' : `${n} tapadas`),
    enMonton: (n: number) => (n === 1 ? '1 carta en el montón' : `${n} cartas en el montón`),
    pishtiDe: (quien: string, puntos: number) =>
      quien === 'Tú' ? `¡Pishti! +${puntos}` : `¡Pishti de ${quien}! +${puntos}`,
    seLleva: (quien: string, n: number) =>
      quien === 'Tú' ? `Te llevas ${n} cartas` : `${quien} se lleva ${n} cartas`,
    montonCartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    montonPishtis: (n: number) => (n === 1 ? '1 pishti' : `${n} pishtis`),
    puntos: (tuyos: number, suyos: number, meta: number) =>
      `Puntos: ${tuyos} – ${suyos} (a ${meta})`,
    finMano: 'Fin de la mano',
    siguienteMano: 'Siguiente mano',
    concepto: 'Concepto',
    cartas: 'Más cartas',
    asesYJotas: 'Ases y J',
    dosTreboles: '2 de tréboles',
    diezDiamantes: '10 de diamantes',
    pishtis: 'Pishtis',
    totalMano: 'Total de la mano',
    totalPartida: 'Total de la partida',
  },

  cuarenta: {
    mesa: 'Mesa',
    recoger: 'Capturar',
    dejar: 'Dejar en la mesa',
    cancelar: 'Cancelar',
    suma: (n: number, objetivo: number) => `${n} / ${objetivo}`,
    elegirCaptura: '¿Qué te llevas con esta carta?',
    recogerCartas: (n: number) => (n === 1 ? 'Llevarse 1 carta' : `Llevarse ${n} cartas`),
    escalera: (n: number) => (n === 1 ? '+1 en escalera' : `+${n} en escalera`),
    caida: (quien: string) => (quien === 'Tú' ? '¡Caída!' : `¡Caída de ${quien}!`),
    limpia: (quien: string) => (quien === 'Tú' ? '¡Limpia!' : `¡Limpia de ${quien}!`),
    caidaYLimpia: (quien: string) =>
      quien === 'Tú' ? '¡Caída y limpia!' : `¡Caída y limpia de ${quien}!`,
    recoge: (quien: string, n: number) =>
      quien === 'Tú' ? `Capturas ${n} cartas` : `${quien} captura ${n} cartas`,
    montonCartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    puntos: (tuyos: number, suyos: number, meta: number) =>
      `Puntos: ${tuyos} – ${suyos} (a ${meta})`,
    ronda: (quien: string, numero: string) =>
      quien === 'Tú' ? `Tienes ronda de ${numero}` : `${quien}: ronda de ${numero}`,
    numeros: [
      '',
      'Ases',
      'doses',
      'treses',
      'cuatros',
      'cincos',
      'seises',
      'sietes',
      'jotas',
      'reinas',
      'reyes',
    ],
    caible: 'Da caída',
    finMano: 'Fin de la mano',
    siguienteMano: 'Siguiente mano',
    concepto: 'Concepto',
    rondas: 'Rondas',
    caidas: 'Caídas',
    limpias: 'Limpias',
    cartones: 'Cartones',
    totalMano: 'Total de la mano',
    totalPartida: 'Total de la partida',
    aMedias: 'La partida terminó a mitad de la mano: no se cuentan los cartones.',
  },

  preference: {
    reparte: 'Reparte',
    juega: 'Juega',
    haceWhist: 'Whist',
    paso: 'Paso',
    pasar: 'Pasar',
    whist: 'Whist',
    miseria: 'Miseria',
    raspasy: 'Raspasy: cada uno para sí',
    subasta: 'Subasta',
    bazasPuja: 'Bazas de la puja',
    viuda: 'Viuda:',
    pujaCorta: (p: { tipo: string; bazas?: number; palo?: string }) => {
      if (p.tipo === 'miseria') return 'Miseria';
      const simbolos: Record<string, string> = {
        picas: '♠',
        treboles: '♣',
        diamantes: '♦',
        corazones: '♥',
        sin: 'ST',
      };
      return `${p.bazas} ${simbolos[p.palo!]}`;
    },
    pujaLarga: (p: { tipo: string; bazas?: number; palo?: string }) => {
      if (p.tipo === 'miseria') return 'miseria';
      const palos: Record<string, string> = {
        picas: 'de ♠ picas',
        treboles: 'de ♣ tréboles',
        diamantes: 'de ♦ diamantes',
        corazones: 'de ♥ corazones',
        sin: 'sin triunfo',
      };
      return `${p.bazas} ${palos[p.palo!]}`;
    },
    contrato: (quien: string, contrato: string) => `${quien}: ${contrato}`,
    mejor: (quien: string, puja: string) => `Puja más alta: ${puja} (${quien})`,
    cuenta: (pulka: number, montana: number, meta: number) =>
      `Pulka ${pulka}/${meta} · Montaña ${montana}`,
    tuPuja: 'Te toca pujar',
    pujando: (quien: string) => `Puja ${quien}`,
    descarta: (n: number) => (n === 1 ? 'Descarta 1 carta' : `Descarta ${n} cartas`),
    descartando: (quien: string) => `${quien} se descarta`,
    declara: 'Declara tu contrato',
    declarando: (quien: string) => `${quien} declara su contrato`,
    decideWhist: '¿Haces whist?',
    decidiendoWhist: (quien: string) => `${quien} decide si hace whist`,
    cumple: 'cumple',
    falla: 'falla',
    sinWhist: 'nadie hace whist',
    finMano: (n: number) => `Fin de la mano ${n}`,
    siguienteMano: 'Siguiente mano',
    jugadorCol: 'Jugador',
    bazasCol: 'Bazas',
    pulkaCol: 'Pulka',
    montanaCol: 'Montaña',
    whistsCol: 'Whists',
    saldoCol: 'Saldo',
  },

  truco: {
    malasBuenas: (p: number) => (p <= 15 ? `${p} malas` : `${p - 15} buenas`),
    marcador: (nuestros: number, suyos: number) =>
      `Puntos: ${nuestros <= 15 ? `${nuestros} malas` : `${nuestros - 15} buenas`} – ${suyos <= 15 ? `${suyos} malas` : `${suyos - 15} buenas`}`,
    valeMano: (n: number) => (n === 1 ? 'La mano vale 1' : `La mano vale ${n}`),
    pendiente: (que: string) => `${que} sin responder`,
    cantos: { envido: 'Envido', real: 'Real envido', falta: 'Falta envido' } as Record<
      'envido' | 'real' | 'falta',
      string
    >,
    trucos: ['Truco', 'Retruco', 'Vale cuatro'] as readonly string[],
    quiero: 'Quiero',
    noQuiero: 'No quiero',
    meVoy: 'Me voy al mazo',
    parda: 'Baza parda',
    envidoQuerido: (valor: number) => `Envido querido (${valor})`,
    envidoNoQuerido: 'Envido no querido',
    puntosEnvido: (quien: string, puntos: number) => `${quien} ${puntos}`,
    detalleEnvido: (puntos: number) => `envido ${puntos}`,
    /** Lo que canta un jugador. `quien` es «Tú» para el propio. */
    dice: (quien: string, que: string) =>
      quien === 'Tú' ? `Cantas «${que}»` : `${quien}: «${que}»`,
    seVa: (quien: string) => (quien === 'Tú' ? 'Te vas al mazo' : `${quien} se va al mazo`),
    finMano: (n: number) => (n === 1 ? 'Fin de la primera mano' : `Fin de la mano ${n}`),
    concepto: 'Concepto',
    filaEnvido: 'Envido',
    filaTruco: 'Truco',
    totalMano: 'Total de la mano',
    puntosPartida: 'Puntos de la partida',
    sinEnvido: 'Nadie cantó envido.',
    envidoResumen: (cantos: string, querido: boolean, gana: string) =>
      querido
        ? `${cantos}: querido · lo gana: ${gana}`
        : `${cantos}: no querido · lo cobra: ${gana}`,
    trucoResumen: (nivel: string | null, gana: string) =>
      `${nivel ?? 'Sin truco'} · gana la mano: ${gana}`,
    seFueResumen: (quien: string, gana: string) =>
      `${quien === 'Tú' ? 'Te fuiste' : `${quien} se fue`} al mazo · cobra: ${gana}`,
    siguienteMano: 'Siguiente mano',
  },

  schafkopf: {
    reparte: 'Reparte',
    bazas: (n: number) => (n === 1 ? '1 baza' : `${n} bazas`),
    puntos: (n: number) => `${n} pts`,
    anunciando: 'Elección del contrato',
    paso: 'Paso',
    pasar: 'Pasar',
    contrato: (c: { tipo: string; palo?: string }) => {
      const palos: Record<string, string> = {
        treboles: '♣ tréboles',
        picas: '♠ picas',
        corazones: '♥ corazones',
        diamantes: '♦ diamantes',
      };
      if (c.tipo === 'rufspiel') return `Rufspiel con el As de ${palos[c.palo!]}`;
      if (c.tipo === 'wenz') return 'Wenz';
      return `Solo de ${palos[c.palo!]}`;
    },
    boton: (c: { tipo: string; palo?: string }) => {
      const simbolos: Record<string, string> = {
        treboles: '♣',
        picas: '♠',
        corazones: '♥',
        diamantes: '♦',
      };
      if (c.tipo === 'rufspiel') return `As ${simbolos[c.palo!]}`;
      if (c.tipo === 'wenz') return 'Wenz';
      return `Solo ${simbolos[c.palo!]}`;
    },
    juega: (quien: string, contrato: string) => `${quien}: ${contrato}`,
    triunfo: (c: { tipo: string; palo?: string }) => {
      if (c.tipo === 'wenz') return 'Triunfo: las jotas';
      const simbolos: Record<string, string> = {
        treboles: '♣',
        picas: '♠',
        corazones: '♥',
        diamantes: '♦',
      };
      return `Triunfo: damas, jotas y ${simbolos[c.tipo === 'solo' ? c.palo! : 'corazones']}`;
    },
    juegaCorto: 'Juega',
    companeroCorto: 'Compañero',
    companero: (quien: string) => `Compañero: ${quien}`,
    eresCompanero: 'Tienes el As: eres el compañero',
    manoDe: (n: number, total: number) => `Mano ${n} de ${total}`,
    tusFichas: (n: number) => `Tus fichas: ${n > 0 ? '+' : ''}${n}`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    siguienteMano: 'Siguiente mano',
    nadieJuega: 'Todos pasan: nadie juega esta mano',
    puntosLados: (jugador: number, otros: number) => `${jugador} a ${otros}`,
    gana: 'gana el que juega',
    pierde: 'pierde el que juega',
    schneider: 'Schneider',
    schwarz: 'Schwarz',
    laufende: (n: number) => `${n} Laufende`,
    tarifa: (n: number) => `Tarifa: ${n}`,
    jugadorCol: 'Jugador',
    manoCol: 'Mano',
    totalCol: 'Total',
    clasificacion: 'Fichas',
  },

  tressette: {
    reparte: 'Reparte',
    bazasDe: (n: number) => (n === 1 ? '1 baza' : `${n} bazas`),
    puntos: (lado: string, mano: string, partida: number) => `${lado}: ${mano} · total ${partida}`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    parejaCol: 'Pareja',
    cartasCol: 'Cartas',
    anotaCol: 'Anota',
    totalCol: 'Total',
    ultima: (lado: string) => `Última baza: ${lado}`,
    siguienteMano: 'Siguiente mano',
  },

  scopa: {
    mesa: 'Mesa',
    recoger: 'Capturar',
    dejar: 'Dejar en la mesa',
    cancelar: 'Cancelar',
    suma: (n: number, objetivo: number) => `${n} / ${objetivo}`,
    elegirCaptura: '¿Qué te llevas con esta carta?',
    recogerCartas: (n: number) => (n === 1 ? 'Llevarse 1 carta' : `Llevarse ${n} cartas`),
    scopaDe: (quien: string) => (quien === 'Tú' ? '¡Scopa!' : `¡Scopa de ${quien}!`),
    recoge: (quien: string, n: number) =>
      quien === 'Tú' ? `Capturas ${n} cartas` : `${quien} captura ${n} cartas`,
    montonCartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    montonScopas: (n: number) => (n === 1 ? '1 scopa' : `${n} scopas`),
    puntos: (tuyos: number, suyos: number, meta: number) =>
      `Puntos: ${tuyos} – ${suyos} (a ${meta})`,
    finMano: 'Fin de la mano',
    siguienteMano: 'Siguiente mano',
    concepto: 'Concepto',
    scopas: 'Scopas',
    cartas: 'Más cartas',
    oros: 'Más oros',
    settebello: 'Settebello (7 de oros)',
    primiera: 'Primiera',
    totalMano: 'Total de la mano',
    totalPartida: 'Total de la partida',
  },

  cirulla: {
    escobas: 'Escobas',
    escobaDe: (quien: string) => (quien === 'Tú' ? '¡Escoba!' : `¡Escoba de ${quien}!`),
    montonEscobas: (n: number) => (n === 1 ? '1 escoba' : `${n} escobas`),
    suma: (n: number, valor: number) => `${n} / ${valor} o ${15 - valor}`,
    acuse: (quien: string, escobas: number, iguales: boolean) =>
      `${quien}: ${iguales ? 'tres iguales' : 'menos de 10'}, ${escobas} escobas`,
    mesaInicial: (quien: string, suma: number, escobas: number) =>
      `La mesa suma ${suma}: ${escobas === 1 ? '1 escoba' : `${escobas} escobas`} para ${quien === 'Tú' ? 'ti' : quien}`,
    grande: 'Cirulla grande',
    pequena: 'Cirulla pequeña',
    todosLosOros: (lado: string) => `${lado}: los diez oros dan la partida.`,
  },

  rams: {
    triunfo: 'Triunfo',
    pinte: 'Pinte',
    fichas: (n: number) => (n === 1 ? '1 ficha' : `${n} fichas`),
    tusFichas: (n: number) => (n === 1 ? 'Tienes 1 ficha' : `Tienes ${n} fichas`),
    canasta: (n: number) => `Canasta: ${n}`,
    manoN: (n: number) => `Mano ${n}`,
    sinFichas: 'Sin fichas',
    reparte: 'Reparte',
    juega: 'Juega',
    pasa: 'Pasa',
    nina: 'Niña',
    bazas: (n: number) => (n === 1 ? '1 baza' : `${n} bazas`),
    rams: '¡Rams!',
    paso: 'Paso',
    cogerNina: 'Coger la niña',
    habla: 'Tu turno: ¿juegas esta mano?',
    descarta: 'Repartes: deja una carta y quédate el pinte',
    dice: (quien: string, dicho: string) =>
      quien === 'Tú'
        ? dicho === 'nina'
          ? 'Coges la niña'
          : dicho === 'rams'
            ? 'Juegas'
            : 'Pasas'
        : dicho === 'nina'
          ? `${quien} coge la niña`
          : dicho === 'rams'
            ? `${quien} juega`
            : `${quien} pasa`,
    sinJugar: (quien: string) =>
      quien === 'Tú'
        ? 'Todos pasan: ganas la mano sin jugarla'
        : `Todos pasan: ${quien} gana la mano sin jugarla`,
    ramse: (quienes: readonly string[]) =>
      quienes.length === 1 && quienes[0] === 'Tú'
        ? 'Te quedas ramsé: tomas fichas de la canasta'
        : `Ramsé: ${quienes.join(', ')}`,
    retira: (quienes: readonly string[]) => `Sin fichas: ${quienes.join(', ')}`,
    bazasCol: 'Bazas',
    fichasCol: 'Fichas',
    dichoCol: 'Dijo',
    clasificacion: 'Se quedaron sin fichas',
    manoFin: (n: number | null) => (n === null ? 'Pierde' : `En la mano ${n}`),
  },

  crapette: {
    crapette: 'Crapette',
    mazo: 'Mazo',
    pozo: 'Pozo',
    vuelta: 'Vuelta',
    volver: 'Volver una carta del mazo',
    alPozo: 'Al pozo',
    pasar: 'Pasar',
    turnoDe: (quien: string) => `Turno de ${quien}`,
    elige: 'Elige una carta para mover, o vuelve una del mazo',
    destino: 'Elige dónde ponerla',
    colocaVuelta: 'Coloca la carta vuelta o déjala en el pozo',
    casilla: (n: number, cartas: number) =>
      `Casilla ${n}: ${cartas === 1 ? '1 carta' : `${cartas} cartas`}`,
    base: (cartas: number) => (cartas === 0 ? 'Base vacía' : `Base con ${cartas} cartas`),
    destinos: {
      base: 'a una base',
      casilla: 'a una casilla',
      crapetteRival: 'sobre tu crapette',
      pozoRival: 'sobre tu pozo',
    } as Record<string, string>,
    mueve: (quien: string, carta: string, destino: string) => `${quien} pone ${carta} ${destino}`,
    vuelve: (quien: string, carta: string) => `${quien} vuelve ${carta}`,
    alPozoDe: (quien: string, carta: string) => `${quien} deja ${carta} en su pozo`,
    pasa: (quien: string) => `${quien} pasa`,
    quedan: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    bloqueada: 'La partida se ha bloqueado: gana quien tiene menos cartas.',
    clasificacion: 'Cartas que quedan',
  },

  boston: {
    triunfo: 'Triunfo',
    cartaTriunfo: 'Triunfo',
    elBoston: (carta: string) => `Boston: ${carta}`,
    reparte: 'Reparte',
    enBando: 'Contrato',
    bazas: (n: number) => (n === 1 ? '1 baza' : `${n} bazas`),
    dichos: {
      paso: 'Paso',
      pido: 'Pido',
      sostengo: 'Sostengo',
      independencia: 'Independencia',
    } as Record<string, string>,
    sinContrato: 'Hablando…',
    contratoPido: (quien: string) => (quien === 'Tú' ? 'Pides 5 bazas' : `${quien} pide 5 bazas`),
    contratoSosten: (quien: string, sosten: string, bazas: number) =>
      `${quien} y ${sosten}: ${bazas} bazas`,
    contratoIndependencia: (quien: string) =>
      quien === 'Tú' ? 'Independencia: 8 bazas' : `${quien}: independencia, 8 bazas`,
    plato: (n: number) => `Plato: ${n}`,
    tusFichas: (n: number) => `Tus fichas: ${n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0'}`,
    manoDe: (n: number, total: number) => `Mano ${n} de ${total}`,
    todosPasan: 'Todos pasaron: se vuelve a repartir',
    saldo: (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0'),
    cumple: (quien: string, hechas: number, pedidas: number) =>
      `${quien === 'Tú' ? 'Cumples' : `${quien} ${quien.includes(' y ') ? 'cumplen' : 'cumple'}`}: ${hechas} bazas de ${pedidas}`,
    noCumple: (quien: string, hechas: number, pedidas: number) =>
      `${quien === 'Tú' ? 'No cumples' : `${quien} no ${quien.includes(' y ') ? 'cumplen' : 'cumple'}`}: ${hechas} bazas de ${pedidas}`,
    capote: (quien: string) => `¡Capote de ${quien}! Las 13 bazas`,
    bazasCol: 'Bazas',
    manoCol: 'Mano',
    fichasCol: 'Fichas',
    platoTras: (n: number) =>
      n === 0 ? 'El plato queda vacío.' : `En el plato quedan ${n} fichas.`,
    clasificacion: 'Fichas',
  },

  escaleraCuarenta: {
    limite: 'Eliminado al pasar de 101',
    paraTirar: (llevas: number, minimo: number) => `Para tirar: ${llevas} de ${minimo}`,
    haTirado: 'ha tirado',
    faseRobarSinTirar: 'Roba del mazo: el montón, solo si con él tiras',
    faseRobarParaTirar: 'Roba del mazo, o coge el montón para tirar',
    faseTirar: 'Baja 40 puntos para tirar, o elige una carta para descartar',
    debeTirar: 'Has cogido el montón: tira usando esa carta',
    ponObligada: 'Pon en la mesa la carta que has cogido del montón',
    retirar: 'Retirar',
    retira: (quien: string) => `${quien} retira sus combinaciones`,
    antesTira: 'Para añadir a la mesa o cambiar un comodín, primero tienes que tirar.',
    eligePunta: '¿En qué punta la pones?',
    abajo: 'Abajo',
    arriba: 'Arriba',
  },

  fiveHundred: {
    reparte: 'Reparte',
    juega: 'Juega',
    pasar: 'Pasar',
    pujaCorta: (p: { tipo: string; bazas?: number; palo?: string }) =>
      p.tipo === 'misere'
        ? 'Misère'
        : p.tipo === 'misereAbierto'
          ? 'Misère abierto'
          : `${p.bazas}${({ picas: '♠', treboles: '♣', diamantes: '♦', corazones: '♥', sin: 'ST' } as Record<string, string>)[p.palo!]}`,
    puja: (p: { tipo: string; bazas?: number; palo?: string } | 'paso') =>
      p === 'paso'
        ? 'Pasa'
        : p.tipo === 'bazas'
          ? `${p.bazas} ${({ picas: '♠', treboles: '♣', diamantes: '♦', corazones: '♥', sin: 'sin triunfo' } as Record<string, string>)[p.palo!]}`
          : p.tipo === 'misere'
            ? 'Misère'
            : 'Misère abierto',
    contrato: (p: { tipo: string; bazas?: number; palo?: string }, quien: string) =>
      `${p.tipo === 'bazas' ? `${p.bazas} ${({ picas: '♠ picas', treboles: '♣ tréboles', diamantes: '♦ diamantes', corazones: '♥ corazones', sin: 'sin triunfo' } as Record<string, string>)[p.palo!]}` : p.tipo === 'misere' ? 'Misère' : 'Misère abierto'} · juega ${quien.toLowerCase()}`,
    mejor: (p: { tipo: string; bazas?: number; palo?: string }, quien: string) =>
      `Más alta: ${p.tipo === 'bazas' ? `${p.bazas} ${({ picas: '♠', treboles: '♣', diamantes: '♦', corazones: '♥', sin: 'sin triunfo' } as Record<string, string>)[p.palo!]}` : p.tipo === 'misere' ? 'misère' : 'misère abierto'} (${quien})`,
    jugo: (quien: string, p: { tipo: string; bazas?: number; palo?: string }) =>
      `${quien}: ${p.tipo === 'bazas' ? `${p.bazas} ${({ picas: '♠ picas', treboles: '♣ tréboles', diamantes: '♦ diamantes', corazones: '♥ corazones', sin: 'sin triunfo' } as Record<string, string>)[p.palo!]}` : p.tipo === 'misere' ? 'misère' : 'misère abierto'}`,
    palo: (palo: string) =>
      (
        ({
          picas: '♠ Picas',
          corazones: '♥ Corazones',
          diamantes: '♦ Diamantes',
          treboles: '♣ Tréboles',
        }) as Record<string, string>
      )[palo]!,
    puntos: (lado: string, bazas: number, partida: number) =>
      `${lado}: ${bazas === 1 ? '1 baza' : `${bazas} bazas`} · ${partida}`,
    abiertas: (quien: string) => `${quien}:`,
    tuPuja: 'Puja o pasa',
    bazasPuja: 'Bazas de la puja',
    pujando: (quien: string) => `${quien} puja…`,
    descarta: (n: number) => `Toca ${n === 1 ? '1 carta' : `${n} cartas`} para descartarlas`,
    descartando: (quien: string) => `${quien} se descarta…`,
    nombraPalo: 'Nombra el palo que hay que seguir',
    nombrado: (palo: string) =>
      `Comodín: hay que seguir ${({ picas: '♠ picas', corazones: '♥ corazones', diamantes: '♦ diamantes', treboles: '♣ tréboles' } as Record<string, string>)[palo]}`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    sinContrato: 'Pasaron todos: se reparte otra mano',
    parejaCol: 'Pareja',
    bazasCol: 'Bazas',
    sumaCol: 'Suma',
    partidaCol: 'Partida',
    cumple: 'Contrato cumplido',
    noCumple: 'Contrato no cumplido',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos',
  },

  barbu: {
    reparte: 'Reparte',
    enMano: (n: number) => `${n}`,
    nombreContrato: (c: string) =>
      (
        ({
          bazas: 'Sin bazas',
          corazones: 'Sin corazones',
          damas: 'Sin damas',
          rey: 'Sin el Rey ♥',
          ultimas: 'Sin las dos últimas',
          triunfo: 'Triunfo',
          domino: 'Dominó',
        }) as Record<string, string>
      )[c]!,
    contrato: (c: string, triunfo: string | null) =>
      `${({ bazas: 'Sin bazas', corazones: 'Sin corazones', damas: 'Sin damas', rey: 'Sin el Rey de corazones', ultimas: 'Sin las dos últimas', triunfo: 'Triunfo', domino: 'Dominó' } as Record<string, string>)[c]}${triunfo ? ` de ${({ picas: '♠ picas', corazones: '♥ corazones', diamantes: '♦ diamantes', treboles: '♣ tréboles' } as Record<string, string>)[triunfo]}` : ''}`,
    palo: (palo: string) =>
      (
        ({
          picas: '♠ Picas',
          corazones: '♥ Corazones',
          diamantes: '♦ Diamantes',
          treboles: '♣ Tréboles',
        }) as Record<string, string>
      )[palo]!,
    eligeContrato: 'Elige el contrato',
    eligeTriunfo: 'Elige el palo de triunfo',
    eligeInicio: 'Elige el número de salida',
    /** El nombre de un número del dominó: del 2 al 10, J, Q, K y A (el As vale 14). */
    rango: (r: number) =>
      (({ 11: 'J', 12: 'Q', 13: 'K', 14: 'A' }) as Record<number, string>)[r] ?? `${r}`,
    dominoDesde: (r: string) => `Dominó · número de salida: ${r}`,
    eligiendo: (quien: string) => `${quien} elige…`,
    eligio: (quien: string, contrato: string) => `${quien}: ${contrato}`,
    manoRonda: (n: number, total: number) => `Mano ${n} de ${total}`,
    tusPuntos: (mano: number, total: number) => `Tú: ${mano} en la mano · ${total}`,
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    acabo: (puesto: number) => `Acabó ${puesto}.º`,
    total: (n: number) => `${n} puntos`,
    mesaDomino: 'Filas del dominó',
    sinJugada: 'No tienes ninguna carta que encaje',
    tuTurnoDomino: 'Tu turno: juega una carta que encaje',
    paso: 'Paso',
    finMano: (n: number) => `Fin de la mano ${n}`,
    jugadorCol: 'Jugador',
    manoCol: 'Mano',
    totalCol: 'Total',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos',
  },

  klaverjas: {
    reparte: 'Reparte',
    pasa: 'Pasa',
    pasar: 'Pasar',
    jugar: (palo: string) =>
      `Jugar ${({ picas: '♠', corazones: '♥', diamantes: '♦', treboles: '♣' } as Record<string, string>)[palo]}`,
    palo: (palo: string) =>
      (
        ({
          picas: '♠ Picas',
          corazones: '♥ Corazones',
          diamantes: '♦ Diamantes',
          treboles: '♣ Tréboles',
        }) as Record<string, string>
      )[palo]!,
    propuesto: (palo: string) =>
      `Propuesto: ${({ picas: '♠ picas', corazones: '♥ corazones', diamantes: '♦ diamantes', treboles: '♣ tréboles' } as Record<string, string>)[palo]}`,
    triunfo: (palo: string, quien: string) =>
      `Triunfo ${({ picas: '♠ picas', corazones: '♥ corazones', diamantes: '♦ diamantes', treboles: '♣ tréboles' } as Record<string, string>)[palo]} · juega ${quien.toLowerCase()}`,
    manoRonda: (n: number, total: number) => `Mano ${n} de ${total}`,
    puntos: (lado: string, cartas: number, roem: number, partida: number) =>
      `${lado}: ${cartas}${roem > 0 ? ` + ${roem}` : ''} · ${partida}`,
    roem: (quien: string, n: number) => `Roem de ${quien}: ${n}`,
    dices: '¿Juegas con este triunfo?',
    eligeTu: 'Pasaron todos: elige el triunfo',
    diciendo: (quien: string) => `${quien} decide…`,
    eligiendo: (quien: string) => `${quien} elige el triunfo…`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    parejaCol: 'Pareja',
    cartasCol: 'Cartas',
    roemCol: 'Roem',
    anotaCol: 'Anota',
    partidaCol: 'Partida',
    nat: (lado: string) => `¡Nat! ${lado} no ganó: la otra pareja se lo lleva todo`,
    pit: (lado: string) => `¡Pit de ${lado.toLowerCase()}! Las 8 bazas: +100`,
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos',
  },

  jass: {
    reparte: 'Reparte',
    eligio: 'Eligió',
    pasar: 'Schieben',
    modoBoton: (modo: string) =>
      `${({ picas: '♠', corazones: '♥', diamantes: '♦', treboles: '♣', obenabe: 'Obenabe', undenufe: 'Undenufe' } as Record<string, string>)[modo]} ×${({ picas: 2, corazones: 2, diamantes: 1, treboles: 1, obenabe: 3, undenufe: 3 } as Record<string, number>)[modo]}`,
    modo: (modo: string, mult: number) =>
      `${({ picas: 'Triunfo ♠ picas', corazones: 'Triunfo ♥ corazones', diamantes: 'Triunfo ♦ diamantes', treboles: 'Triunfo ♣ tréboles', obenabe: 'Obenabe', undenufe: 'Undenufe' } as Record<string, string>)[modo]} ×${mult}`,
    modoDe: (quien: string, modo: string, mult: number) =>
      `${quien}: ${({ picas: '♠ picas', corazones: '♥ corazones', diamantes: '♦ diamantes', treboles: '♣ tréboles', obenabe: 'Obenabe', undenufe: 'Undenufe' } as Record<string, string>)[modo]} ×${mult}`,
    puntos: (lado: string, mano: number, partida: number, meta: number) =>
      `${lado}: ${mano} · ${partida}/${meta}`,
    eligeTu: 'Elige el modo o pásalo',
    tePasan: 'Tu compañero te pasa: elige',
    eligiendo: (quien: string) => `${quien} elige…`,
    pasa: (quien: string, compa: string) => `${quien} pasa: elige ${compa}`,
    misWeis: (puntos: number) => `Tus Weis: ${puntos}`,
    unWeis: (w: { tipo: string; cartas: readonly unknown[]; puntos: number }) =>
      w.tipo === 'escalera'
        ? `escalera de ${w.cartas.length} (${w.puntos})`
        : `cuatro iguales (${w.puntos})`,
    weis: (lado: string, lista: string) => `Weis de ${lado}: ${lista}`,
    stock: (quien: string) => `Stöck de ${quien}`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    parejaCol: 'Pareja',
    weisCol: 'Weis',
    stockCol: 'Stöck',
    bazasCol: 'Bazas',
    manoCol: 'Mano',
    partidaCol: 'Partida',
    match: (lado: string) => `¡Match de ${lado}! Las 9 bazas`,
    incompleta: 'La partida terminó en mitad de la mano',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos',
  },

  piquet: {
    mayor: 'Mayor',
    puntosMano: (n: number) => (n === 1 ? '1 punto' : `${n} puntos`),
    manoRonda: (n: number, total: number) => `Mano ${n} de ${total}`,
    marcador: (yo: number, rival: number) => `Partida ${yo} – ${rival}`,
    cambiando: (quien: string) => `${quien} cambia…`,
    cambiaMayor: (n: number) => (n === 0 ? 'Descarta de 1 a 5 cartas' : `Descartadas: ${n} de 5`),
    cambiaMenor: (n: number, monton: number) => `Cambia hasta ${monton}: llevas ${n}`,
    robar: (n: number) => `Robar ${n}`,
    noCambiar: 'No cambiar',
    declaracion: (tipo: string, quien: string, largo: number, puntos: number) =>
      tipo === 'punto'
        ? `Punto: ${quien}, ${largo} · ${puntos}`
        : tipo === 'secuencia'
          ? `Secuencia: ${quien}, ${({ 3: 'tercera', 4: 'cuarta', 5: 'quinta', 6: 'sexta', 7: 'séptima', 8: 'octava' } as Record<number, string>)[largo]} · ${puntos}`
          : `Conjunto: ${quien}, ${largo === 4 ? 'catorce' : 'trío'} · ${puntos}`,
    declaracionNadie: (tipo: string) =>
      `${({ punto: 'Punto', secuencia: 'Secuencia', conjunto: 'Conjunto' } as Record<string, string>)[tipo]}: nadie`,
    repique: (quien: string) => `¡Repique de ${quien}! +60`,
    pique: (quien: string) => `¡Pique de ${quien}! +30`,
    capote: '¡Capote! +40',
    finMano: (n: number) => `Fin de la mano ${n}`,
    jugadorCol: 'Jugador',
    declaracionesCol: 'Decl.',
    primasCol: 'Primas',
    bazasCol: 'Bazas',
    cartasCol: 'Cartas',
    manoCol: 'Mano',
    totalCol: 'Total',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos',
    valorPartida: (n: number) => `La partida vale ${n}`,
  },

  sueca: {
    reparte: 'Reparte',
    cartaTriunfo: 'Carta del triunfo',
    bazasDe: (n: number) => (n === 1 ? '1 baza' : `${n} bazas`),
    triunfo: (palo: string) =>
      `Triunfo: ${({ picas: '♠ picas', corazones: '♥ corazones', diamantes: '♦ diamantes', treboles: '♣ tréboles' } as Record<string, string>)[palo]}`,
    puntos: (lado: string, puntos: number, juegos: number) =>
      `${lado}: ${puntos} puntos · ${juegos === 1 ? '1 juego' : `${juegos} juegos`}`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    parejaCol: 'Pareja',
    puntosCol: 'Puntos',
    juegosCol: 'Juegos',
    ganan: (lado: string, n: number) => `${lado}: ${n === 1 ? '1 juego' : `${n} juegos`} más`,
    empate: '60 a 60: nadie gana juegos',
    juegos: (n: number) => (n === 1 ? '1 juego' : `${n} juegos`),
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Juegos ganados',
  },

  whist: {
    reparte: 'Reparte',
    cartaTriunfo: 'Carta del triunfo',
    bazasDe: (n: number) => (n === 1 ? '1 baza' : `${n} bazas`),
    triunfo: (palo: string) =>
      `Triunfo: ${({ picas: '♠ picas', corazones: '♥ corazones', diamantes: '♦ diamantes', treboles: '♣ tréboles' } as Record<string, string>)[palo]}`,
    bazasPareja: (lado: string, n: number) => `${lado}: ${n === 1 ? '1 baza' : `${n} bazas`}`,
    puntos: (lado: string, puntos: number, juegos: number) =>
      `${lado}: ${puntos} de 5 · ${juegos === 1 ? '1 juego' : `${juegos} juegos`}`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    parejaCol: 'Pareja',
    bazasCol: 'Bazas',
    manoCol: 'Mano',
    juegoCol: 'Juego',
    juegosCol: 'Juegos',
    ganaJuego: (lado: string) => `${lado}: ¡ganáis un juego!`,
    juegos: (n: number) => (n === 1 ? '1 juego' : `${n} juegos`),
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Juegos ganados',
  },

  canasta: {
    puntos: (n: number) => (n === 1 ? '1 punto' : `${n} puntos`),
    mano: (n: number) => `Mano ${n} · a 5.000`,
    minimo: (n: number) => `Primera bajada: ${n}`,
    faltaMinimo: (n: number) => `Te faltan ${n} para la primera bajada`,
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    robar: 'Robar',
    cogerPozo: 'Coger el pozo',
    acabar: 'Acabar la mano',
    bajar: 'Bajar',
    descartar: 'Descartar',
    deshacer: 'Deshacer',
    limpiar: 'Quitar selección',
    faseRobar: 'Tu turno: roba del mazo',
    faseRobarPozo: 'Tu turno: roba, o marca las cartas para coger el pozo',
    faseBajar: 'Baja o añade cartas, y descarta',
    tapado: 'Pozo tapado',
    congelado: 'Pozo congelado',
    congeladoParaTi: 'Congelado hasta tu primera bajada',
    treses: (n: number) => (n === 1 ? '1 tres rojo' : `${n} treses rojos`),
    sinCombinaciones: 'Sin combinaciones',
    combinacion: (valor: string, n: number) => `${n} cartas de ${valor}`,
    limpia: 'limpia',
    sucia: 'sucia',
    roba: (quien: string) => `${quien} roba del mazo`,
    seLleva: (quien: string) => `${quien} se lleva el pozo`,
    baja: (quien: string) => `${quien} baja`,
    anade: (quien: string) => `${quien} añade`,
    deshace: (quien: string) => `${quien} deshace su bajada`,
    acaba: (quien: string) => `${quien} acaba la mano`,
    descarta: (quien: string, carta: string) => `${quien} descarta ${carta}`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    mazoAgotado: 'Se acabó el mazo',
    cierra: (quien: string) => (quien === 'Tú' ? 'Has cerrado' : `Cierra ${quien}`),
    enMesa: 'Cartas bajadas',
    canastas: 'Canastas',
    tresesRojos: 'Treses rojos',
    premioCierre: 'Cerrar',
    enMano: 'En la mano',
    totalMano: 'Total de la mano',
    acumulado: 'Marcador',
    detalleCanastas: (limpias: number, sucias: number) =>
      [
        limpias > 0 ? `${limpias} limpia${limpias > 1 ? 's' : ''}` : '',
        sucias > 0 ? `${sucias} sucia${sucias > 1 ? 's' : ''}` : '',
      ]
        .filter(Boolean)
        .join(' y '),
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Marcador final',
  },

  culo: {
    mano: (n: number, de: number) => `Mano ${n} de ${de}`,
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    cargos: {
      presidente: 'Presidente',
      vicepresidente: 'Vicepresidente',
      neutral: 'Neutral',
      viceculo: 'Viceculo',
      culo: 'Culo',
    } as Record<string, string>,
    pasa: 'Pasa',
    puesto: (p: number) => `${p}.º`,
    rondaLimpia: 'Ronda limpia: abre quien jugó el último',
    abre: (quien: string) => (quien === 'Tú' ? 'Abres tú' : `Abre ${quien}`),
    deQuien: (quien: string) => (quien === 'Tú' ? 'Tu jugada' : `De ${quien}`),
    tuTurno: 'Tu turno',
    tuTurnoAbrir: 'Tu turno: abre con cartas iguales',
    tuTurnoSuperar: (n: number) =>
      n === 1
        ? 'Tu turno: supera con una carta más alta'
        : `Tu turno: supera con ${n} cartas iguales más altas`,
    jugar: 'Jugar',
    pasar: 'Pasar',
    devolver: (n: number) => (n === 1 ? 'Devolver 1 carta' : `Devolver ${n} cartas`),
    eligeDevolver: (n: number) =>
      n === 1 ? 'Elige la carta que devuelves' : `Elige las ${n} cartas que devuelves`,
    esperaDevolver: (quien: string) => `${quien} elige qué cartas devolver`,
    hasRecibido: 'Has recibido',
    hasDado: 'Has dado',
    teDevuelven: 'Te han devuelto',
    hasDevuelto: 'Has devuelto',
    accion: (quien: string, tipo: string, cuantas: number, corta: boolean) => {
      if (tipo === 'pasar') return `${quien} pasa`;
      if (tipo === 'devolver') return `${quien} ha devuelto`;
      const que = cuantas === 1 ? 'una carta' : `${cuantas} cartas`;
      return corta ? `${quien} corta con ${que}` : `${quien} juega ${que}`;
    },
    finMano: (n: number) => `Fin de la mano ${n}`,
    puntos: (n: number) => (n === 1 ? '1 punto' : `${n} puntos`),
    masPuntos: (n: number) => `+${n}`,
    colPuesto: 'Puesto',
    colCargo: 'Cargo',
    colMano: 'Mano',
    colTotal: 'Total',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Clasificación',
  },

  holdem: {
    mano: (n: number) => `Mano ${n}`,
    ciegas: (p: number, g: number) => `Ciegas ${p}/${g}`,
    fichas: (n: number) => (n === 1 ? '1 ficha' : `${n} fichas`),
    apuesta: (n: number) => `apuesta ${n}`,
    botonTitulo: 'Botón',
    eliminado: 'Eliminado',
    retirado: 'Retirado',
    allIn: 'All-in',
    bote: (n: number) => `Bote: ${n}`,
    boteN: (i: number, n: number) => `Bote ${i}: ${n}`,
    tuTurno: 'Tu turno',
    retirarse: 'Retirarse',
    pasar: 'Pasar',
    igualar: (n: number) => `Igualar ${n}`,
    apostar: (n: number) => `Apostar ${n}`,
    subir: (n: number) => `Subir a ${n}`,
    cantidad: 'Cantidad',
    minimo: 'Mín.',
    medioBote: '½ bote',
    boteAtajo: 'Bote',
    allInAtajo: 'All-in',
    accion: (quien: string, tipo: string, cantidad: number) => {
      if (tipo === 'retirarse') return `${quien} se retira`;
      if (tipo === 'pasar') return `${quien} pasa`;
      if (tipo === 'igualar') return `${quien} iguala`;
      return `${quien} sube a ${cantidad}`;
    },
    finMano: (n: number) => `Fin de la mano ${n}`,
    sinShowdown: (quien: string, n: number) =>
      quien === 'Tú'
        ? `Te llevas el bote (${n}) sin enseñar`
        : `${quien} se lleva el bote (${n}) sin enseñar`,
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Clasificación',
  },

  pokerCinco: {
    cambia: (n: number) => (n === 0 ? 'Servido' : n === 1 ? 'Cambia 1' : `Cambia ${n}`),
    cambiar: (n: number) =>
      n === 0 ? 'Servido' : n === 1 ? 'Cambiar 1 carta' : `Cambiar ${n} cartas`,
    marca: 'Toca las cartas que quieres cambiar: hasta 3, o 4 si te quedas con un As',
    ensena: 'Enseña su As',
    accion: (quien: string, tipo: string, cantidad: number) => {
      if (tipo === 'cambiar') {
        return cantidad === 0 ? `${quien} va servido` : `${quien} cambia ${cantidad}`;
      }
      if (tipo === 'retirarse') return `${quien} se retira`;
      if (tipo === 'pasar') return `${quien} pasa`;
      if (tipo === 'igualar') return `${quien} iguala`;
      return `${quien} sube a ${cantidad}`;
    },
    fase: (fase: string) =>
      fase === 'antes'
        ? 'Antes del descarte'
        : fase === 'descarte'
          ? 'Descarte'
          : 'Después del descarte',
  },

  casitaRobada: {
    mesa: 'Mesa',
    mazo: (n: number) => (n === 1 ? 'Queda 1 en el mazo' : `Quedan ${n} en el mazo`),
    casita: 'Casita',
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    vacia: 'Vacía',
    tuTurno: 'Tu turno: juega una carta',
    robarA: (quien: string, n: number) => `Robar a ${quien} (${n})`,
    noRobar: 'No robar',
    cancelar: 'Cancelar',
    preguntaRobo: '¿Robas una casita con esta carta?',
    jugada: (quien: string, llevadas: number, robadoA: string | null, robadas: number) => {
      const tu = quien === 'Tú';
      if (robadoA !== null) {
        const a = robadoA === 'Tú' ? 'te roba la casita' : `roba la casita de ${robadoA}`;
        return tu ? `Robas la casita de ${robadoA} (${robadas})` : `${quien} ${a} (${robadas})`;
      }
      if (llevadas > 0) return tu ? `Te llevas ${llevadas}` : `${quien} se lleva ${llevadas}`;
      return tu ? 'Dejas tu carta en la mesa' : `${quien} deja su carta en la mesa`;
    },
    finalMesa: (quien: string, n: number) =>
      quien === 'Tú' ? `Te llevas las ${n} de la mesa` : `${quien} se lleva las ${n} de la mesa`,
    clasificacion: 'Cartas en cada casita',
  },

  rummy500: {
    puntos: (n: number) => (n === 1 || n === -1 ? `${n} punto` : `${n} puntos`),
    objetivo: 'A 500',
    mano: (n: number) => `Mano ${n}`,
    detalle: (cartas: number, puntos: number) =>
      `${cartas === 1 ? '1 carta' : `${cartas} cartas`} · ${puntos} pts`,
    robarMazo: 'Robar del mazo',
    descarte: 'Descarte abierto',
    descarteVacio: 'Descarte vacío',
    cogerDesde: (carta: string, cuantas: number) =>
      cuantas === 1 ? `Coger ${carta}` : `Coger desde ${carta} (${cuantas} cartas)`,
    mesa: 'Combinaciones de la mesa',
    sinCombinaciones: 'Aún no hay combinaciones en la mesa',
    faseRobar: 'Roba del mazo o coge del descarte',
    faseBajar: 'Baja, añade o descarta',
    usaObligada: (carta: string) => `Tienes que bajar o añadir ${carta}`,
    noEncaja: 'Esa carta no encaja en esa combinación',
    dondeAs: '¿Dónde va el As?',
    arriba: 'Arriba (después de la K)',
    abajo: 'Abajo (antes del 2)',
    bajar: 'Bajar',
    descartar: 'Descartar',
    limpiar: 'Quitar selección',
    roba: (quien: string) => `${quien} roba del mazo`,
    coge: (quien: string, n: number) =>
      n === 1 ? `${quien} coge la carta del descarte` : `${quien} coge ${n} cartas del descarte`,
    baja: (quien: string) => `${quien} baja una combinación`,
    anade: (quien: string, carta: string) => `${quien} añade ${carta}`,
    descarta: (quien: string, carta: string) => `${quien} descarta ${carta}`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    sinMazo: 'Se acabó el mazo',
    cierra: (quien: string) => (quien === 'Tú' ? 'Has cerrado tú' : `Ha cerrado ${quien}`),
    bajado: 'Bajado',
    enMano: 'En mano',
    manoCol: 'Mano',
    total: 'Total',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos',
  },

  ginRummy: {
    marcador: (puntos: number, manos: number) =>
      `${puntos} puntos · ${manos === 1 ? '1 mano' : `${manos} manos`}`,
    fasePrimera: 'Coge la carta del descarte o pasa',
    faseRobarMazo: 'Roba una carta del mazo',
    pasar: 'Pasar',
    gin: '¡Gin!',
    pasa: (quien: string) => `${quien} pasa`,
    coge: (quien: string, carta: string) => `${quien} coge ${carta} del descarte`,
    cogidas: 'Cogió del descarte:',
    nula: 'Mano nula: se acabó el mazo y nadie suma',
    titular: (
      tipo: 'gin' | 'cierre' | 'undercut',
      cierra: string,
      gana: string,
      puntos: number,
    ) => {
      if (tipo === 'gin') {
        return cierra === 'Tú'
          ? `¡Gin! Ganas ${puntos} puntos`
          : `¡Gin de ${cierra}! Gana ${puntos} puntos`;
      }
      if (tipo === 'cierre') {
        return cierra === 'Tú'
          ? `Cierras y ganas ${puntos} puntos`
          : `Cierra ${cierra} y gana ${puntos} puntos`;
      }
      return gana === 'Tú'
        ? `¡Undercut! Ganas ${puntos} puntos`
        : `¡Undercut de ${gana}! Gana ${puntos} puntos`;
    },
    sueltos: 'Sueltos',
    colocadas: 'Colocadas en las combinaciones del rival',
    colocaN: (n: number) => (n === 1 ? 'Coloca 1 carta' : `Coloca ${n} cartas`),
    marcadorFinal: 'Marcador final',
    colPuntos: 'Puntos',
    colManos: 'Manos',
    colPartida: 'Partida',
    colTotal: 'Total',
    doble: '(doble)',
  },

  blackjack: {
    banca: 'Banca',
    mano: (n: number, total: number) => `Mano ${n} de ${total}`,
    fichas: (n: number) => (n === 1 ? '1 ficha' : `${n} fichas`),
    apuesta: (n: number) => `apuesta ${n}`,
    blanda: (n: number) => `${n - 10}/${n}`,
    doblada: 'doblada',
    leToca: (quien: string) => `Le toca a ${quien}`,
    tuApuesta: 'Tu turno: ¿cuántas fichas apuestas?',
    tuTurno: 'Tu turno: pide carta o plántate',
    pedir: 'Pedir',
    plantarse: 'Plantarse',
    doblar: 'Doblar',
    separar: 'Separar',
    finMano: (n: number) => `Fin de la mano ${n}`,
    siguienteMano: 'Siguiente mano',
    jugadorCol: 'Jugador',
    manosCol: 'Manos',
    ganaCol: 'Gana',
    fichasCol: 'Fichas',
    resultado: {
      gana: 'gana',
      blackjack: '¡blackjack!',
      empata: 'empata',
      pierde: 'pierde',
      pasa: 'se pasa',
    },
    clasificacion: 'Fichas',
  },

  picas: {
    rivalN: (n: number) => `Rival ${n}`,
    nil: 'Nil',
    detalle: (apuesta: number | null, bazas: number) =>
      apuesta === null
        ? `${bazas} bazas`
        : apuesta === 0
          ? `Nil · ${bazas}`
          : `${apuesta} / ${bazas}`,
    contrato: (lado: string, contrato: number, bazas: number) => `${lado} ${bazas} de ${contrato}`,
    puntos: (lado: string, puntos: number, sacos: number) =>
      `${lado}: ${puntos} (${sacos === 1 ? '1 saco' : `${sacos} sacos`})`,
    rotas: 'Picas rotas',
    apostar: '¿Cuántas bazas harás?',
    apostarNota: 'Nil: no hacer ninguna (±100). Tu pareja suma tu apuesta a la suya.',
    esperando: 'Esperando las apuestas…',
    yaApostaron: 'Apuestas',
    sinApostar: '—',
    apuesta: (n: number) => (n === 0 ? 'Nil' : String(n)),
    finMano: (n: number) => `Fin de la mano ${n}`,
    siguienteMano: 'Siguiente mano',
    jugadorCol: 'Jugador',
    apuestaCol: 'Apuesta',
    bazasCol: 'Bazas',
    parejaCol: 'Pareja',
    contratoCol: 'Contrato',
    manoCol: 'Mano',
    sacosCol: 'Sacos',
    totalCol: 'Total',
    penalizacion: (lado: string) => `${lado}: 10 sacos, −100`,
    finPartida: 'Gana la primera pareja que llega a 500 puntos.',
    clasificacion: 'Puntos',
  },

  ochoLoco: {
    rivalN: (n: number) => `Rival ${n}`,
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    puntos: (n: number) => (n === 1 ? '1 punto' : `${n} puntos`),
    mazo: (n: number) => (n === 1 ? '1 carta en el mazo' : `${n} cartas en el mazo`),
    toca: (palo: string) => `Toca: ${palo}`,
    eligePalo: 'Elige el palo que sigue',
    robar: 'Robar',
    pasar: 'Pasar',
    leToca: (quien: string) => `Le toca a ${quien}`,
    tuTurno: 'Tu turno: juega una carta del mismo palo o número, o un 8',
    tuTurnoRobar: 'No tienes ninguna carta que case: roba una',
    tuRobada: 'Puedes jugar la carta que has robado o pasar',
    robadaNoCasa: 'La carta que has robado no casa: pasa',
    nadaQueRobar: 'No queda nada que robar: pasa',
    jugo: (carta: string, palo: string | null) => (palo === null ? carta : `${carta} → ${palo}`),
    robo: 'Roba',
    roboN: (n: number) => (n === 1 ? 'Roba 1' : `Roba ${n}`),
    paso: 'Pasa',
    castigo: (numero: number, robar: number) =>
      `Echa ${numero === 1 ? 'un As' : `un ${numero}`} o roba ${robar}`,
    trasNueve: 'Tras el 9 no tienes carta que echar: roba una y pierdes el turno',
    sentido: (s: 1 | -1) => (s === 1 ? 'Sentido: ↻ el de siempre' : 'Sentido: ↺ al revés'),
    finMano: (n: number) => `Fin de la mano ${n}`,
    siguienteMano: 'Siguiente mano',
    ganaMano: (quien: string, puntos: number) =>
      `${quien === 'Tú' ? 'Ganas' : `Gana ${quien}`} la mano: ${puntos === 1 ? '1 punto' : `${puntos} puntos`}`,
    bloqueada: 'Mano bloqueada: nadie podía jugar ni robar',
    empate: 'Empate con menos puntos: nadie se apunta nada',
    jugadorCol: 'Jugador',
    enManoCol: 'En la mano',
    ganaCol: 'Gana',
    totalCol: 'Total',
    clasificacion: 'Puntos',
  },

  cuatrola: {
    rivalN: (n: number) => `Rival ${n}`,
    triunfo: 'Triunfo',
    sinTriunfo: 'por elegir',
    palo: (palo: string) => palo.charAt(0).toUpperCase() + palo.slice(1),
    mano: (n: number, total: number) => `Mano ${n} de ${total}`,
    fichas: (n: number) => fichasConSigno(n),
    numero: (n: number) => conSigno(n),
    modalidad: (m: 'rey' | 'solo') => (m === 'rey' ? 'con rey' : 'solo'),
    conRey: 'Con rey',
    solo: 'Solo',
    paso: 'Paso',
    sinPuja: 'Sin pujas',
    juega: (quien: string, m: 'rey' | 'solo') =>
      quien === 'Tú'
        ? `Juegas ${m === 'rey' ? 'con rey' : 'solo'}`
        : `Juega ${quien} ${m === 'rey' ? 'con rey' : 'solo'}`,
    llama: (carta: string) => `Llama al ${carta}`,
    companero: (quien: string) => `Compañero: ${quien}`,
    eresCompanero: 'Eres el compañero',
    bazasBando: (jugador: number, defensores: number) => `Bazas ${jugador} – ${defensores}`,
    subasta: 'Subasta',
    tuTurno: (m: 'rey' | 'solo' | null) =>
      m === null ? 'Nadie ha pujado: ¿juegas?' : 'Ya se juega con rey: ¿subes a solo?',
    eligeTriunfo: 'Has ganado la subasta: elige el triunfo',
    eligeLlamada: 'Elige el rey que llamas',
    detalle: (dicho: 'rey' | 'solo' | 'paso' | null, fichas: number) => {
      const saldo = fichasConSigno(fichas);
      return dicho === 'paso'
        ? `pasa · ${saldo}`
        : dicho === null
          ? saldo
          : `${dicho === 'rey' ? 'con rey' : 'solo'} · ${saldo}`;
    },
    detalleBazas: (papel: string, bazas: number, fichas: number) =>
      `${papel}${bazas === 1 ? '1 baza' : `${bazas} bazas`} · ${conSigno(fichas)}`,
    papelJugador: 'juega · ',
    papelCompanero: 'compañero · ',
    pasa: (quien: string) => (quien === 'Tú' ? 'Pasas' : `${quien} pasa`),
    pujaAviso: (quien: string, m: 'rey' | 'solo') =>
      quien === 'Tú'
        ? `Pujas ${m === 'rey' ? 'con rey' : 'solo'}`
        : `${quien} puja ${m === 'rey' ? 'con rey' : 'solo'}`,
    eligio: (quien: string, palo: string, carta: string | null) =>
      `${quien === 'Tú' ? 'Triunfo' : `${quien}: triunfo`} ${palo}${carta === null ? '' : `, llama al ${carta}`}`,
    descubre: (quien: string) =>
      quien === 'Tú' ? '¡Eres el compañero!' : `${quien} es el compañero`,
    todosPasaron: 'Pasaron todos: se reparte otra vez',
    finMano: (n: number) => (n === 1 ? 'Fin de la primera mano' : `Fin de la mano ${n}`),
    resultado: (quien: string, gana: boolean, bola: boolean) =>
      `${quien === 'Tú' ? (gana ? 'Ganas' : 'Pierdes') : `${quien} ${gana ? 'gana' : 'pierde'}`}${bola ? ' con bola' : ''}`,
    bazasMano: (jugador: number, defensores: number) =>
      `Bazas: jugador ${jugador} · defensores ${defensores}`,
    jugadorCol: 'Jugador',
    cambioCol: 'Mano',
    fichasCol: 'Fichas',
    clasificacion: 'Fichas',
    siguienteMano: 'Siguiente mano',
  },

  piramide: {
    sinLimite: 'Vueltas sin límite',
  },

  truc: {
    piedras: 'Piedras',
    marcador: (nuestras: number, suyas: number) => `${nuestras} – ${suyas} (a 12)`,
    cames: (nuestras: number, suyas: number) => `Cames ${nuestras} – ${suyas}`,
    camesTitulo: 'Cames',
    valeMano: (n: number) => (n === 1 ? 'La mano vale 1' : `La mano vale ${n}`),
    pendiente: (que: string) => `${que} sin responder`,
    envit: 'Envit',
    torne: 'Torne',
    falta: 'Falta',
    trucs: ['Truc', 'Retruc', 'Quatre val', 'Joc fora'] as readonly string[],
    nivelesEnvit: ['', 'Envit', 'Torne', 'Falta'] as readonly string[],
    vull: 'Vull',
    noVull: 'No vull',
    meVoy: "Me'n vaig",
    parda: 'Baza parda',
    envitQuerido: (valor: number) => `Envit querido (${valor})`,
    envitNoQuerido: 'Envit no querido',
    puntosEnvit: (quien: string, puntos: number) => `${quien} ${puntos}`,
    bazas: (nuestras: number, suyas: number, pardas: number) =>
      pardas > 0
        ? `Bazas ${nuestras} – ${suyas} · ${pardas === 1 ? '1 parda' : `${pardas} pardas`}`
        : `Bazas ${nuestras} – ${suyas}`,
    detalleEnvit: (puntos: number) => `envit ${puntos}`,
    /** Lo que dice un jugador. `quien` es «Tú» para el propio. */
    dice: (quien: string, que: string) =>
      quien === 'Tú' ? `Dices «${que}»` : `${quien}: «${que}»`,
    seVa: (quien: string) => (quien === 'Tú' ? 'Te vas de la mano' : `${quien} se va de la mano`),
    finMano: (n: number) => (n === 1 ? 'Fin de la primera mano' : `Fin de la mano ${n}`),
    concepto: 'Concepto',
    filaEnvit: 'Envit',
    filaTruc: 'Truc',
    totalMano: 'Total de la mano',
    piedrasCame: 'Piedras de la came',
    sinEnvit: 'Nadie envidó.',
    envitResumen: (nivel: string, querido: boolean, gana: string) =>
      querido ? `${nivel} querido · lo gana: ${gana}` : `${nivel} no querido · lo cobra: ${gana}`,
    trucResumen: (nivel: string | null, gana: string) =>
      `${nivel ?? 'Sin truc'} · gana la mano: ${gana}`,
    seFueResumen: (quien: string, gana: string) =>
      `${quien === 'Tú' ? 'Te fuiste' : `${quien} se fue`} de la mano · cobra: ${gana}`,
    cameCerrada: (quien: string) => `Came cerrada · la gana: ${quien}`,
    siguienteMano: 'Siguiente mano',
  },

  butifarra: {
    marcador: (nuestros: number, suyos: number, objetivo: number) =>
      `${nuestros} – ${suyos} (a ${objetivo})`,
    puntos: 'Puntos',
    triunfo: 'Triunfo',
    sinTriunfo: 'Butifarra',
    palo: (palo: string) => palo.charAt(0).toUpperCase() + palo.slice(1),
    elige: (quien: string, delegada: boolean) =>
      delegada ? `eligió ${quien} (delegada)` : `eligió ${quien}`,
    eligiendo: (quien: string) => (quien === 'Tú' ? 'Te toca elegir' : `${quien} elige el triunfo`),
    reparte: (quien: string) => (quien === 'Tú' ? 'Repartes tú' : `Reparte ${quien}`),
    multiplicador: (n: number) => `×${n}`,
    eligeTitulo: 'Elige el triunfo',
    butifarra: 'Butifarra',
    delegar: 'Delegar',
    contros: ['Contro', 'Recontro', 'Sant Vicenç'] as readonly string[],
    paso: 'Paso',
    /** Lo que anuncia un jugador. `quien` es «Tú» para el propio. */
    eligio: (quien: string, triunfo: string | null) =>
      triunfo === null
        ? quien === 'Tú'
          ? 'Juegas butifarra'
          : `${quien} juega butifarra`
        : quien === 'Tú'
          ? `Eliges ${triunfo}`
          : `${quien} elige ${triunfo}`,
    delego: (quien: string) => (quien === 'Tú' ? 'Delegas en tu compañero' : `${quien} delega`),
    dijo: (quien: string, contro: string) =>
      quien === 'Tú' ? `Dices ${contro.toLowerCase()}` : `${quien}: «${contro}»`,
    paso_: (quien: string) => (quien === 'Tú' ? 'Pasas' : `${quien} pasa`),
    finMano: (n: number) => (n === 1 ? 'Fin de la primera mano' : `Fin de la mano ${n}`),
    concepto: 'Concepto',
    cartas: 'Puntos de cartas',
    bazas: 'Bazas',
    totalMano: 'Total de la mano',
    anotados: 'Se anota',
    totalPartida: 'Total de la partida',
    empate36: 'Empate a 36: nadie se anota.',
    siguienteMano: 'Siguiente mano',
  },

  mus: {
    nosotros: 'Tu pareja',
    ellos: 'Rivales',
    /** Las parejas dentro de una frase. */
    nosotrosEn: 'tu pareja',
    ellosEn: 'los rivales',
    marcador: (nuestras: number, suyas: number, puntos: number) =>
      `${nuestras} – ${suyas} (a ${puntos})`,
    juegos: (nuestros: number, suyos: number) => `Juegos ${nuestros} – ${suyos}`,
    mano: 'Mano',
    lances: { grande: 'Grande', chica: 'Chica', pares: 'Pares', juego: 'Juego', punto: 'Punto' },
    faseMus: '¿Mus o se corta?',
    faseDescarte: 'Descartes',
    pideMus: 'Mus',
    corta: 'Corta',
    descarta: (n: number) => `Descarta ${n}`,
    paso: 'Paso',
    envida: (n: number) => `Envida ${n}`,
    sube: (n: number) => `Sube ${n}`,
    ordago: '¡Órdago!',
    quiero: 'Quiero',
    noQuiero: 'No quiero',
    botonMus: 'Mus',
    botonCortar: 'Corto',
    botonDescartar: (n: number) => (n === 0 ? 'Elige cartas' : `Descartar ${n}`),
    eligeDescarte: 'Toca las cartas que quieres cambiar',
    botonEnvidar: (n: number) => `Envido ${n}`,
    botonSubir: (n: number) => `Subo ${n}`,
    botonOrdago: 'Órdago',
    botonPaso: 'Paso',
    estadoLance: {
      paso: 'En paso',
      querido: (n: number) => `${n} queridas`,
      noQuerido: (n: number, quien: string) => `No quiso: ${n} para ${quien}`,
      ordago: 'Órdago querido',
      sinApuesta: (quien: string) => `Solo ${quien}`,
      noSeJuega: 'Nadie tiene',
    },
    envite: (quien: string, n: number) => `Envite de ${quien}: ${n}`,
    enviteOrdago: (quien: string) => `Órdago de ${quien}`,
    tienen: (quienes: string) => `Tienen: ${quienes}`,
    nadie: 'nadie',
    dice: (quien: string, que: string) => (quien === 'Tú' ? `Dices: ${que}` : `${quien}: ${que}`),
    conteo: (n: number) => `Conteo de la mano ${n}`,
    porOrdago: (lance: string) => `La mano terminó con un órdago a ${lance}.`,
    lance: 'Lance',
    gana: 'Gana',
    ganaJuego: (quien: string) =>
      quien === 'Tu pareja' ? '¡Tu pareja gana el juego!' : 'Los rivales ganan el juego',
    siguienteMano: 'Siguiente mano',
    total: 'Total',
    clasificacion: 'Juegos ganados',
  },

  pocha: {
    rivalN: (n: number) => `Rival ${n}`,
    mano: (n: number, total: number, cartas: number) =>
      `Mano ${n} de ${total} · ${cartas === 1 ? '1 carta' : `${cartas} cartas`}`,
    detalle: (apuesta: number | null, bazas: number, puntos: number) =>
      apuesta === null ? `${puntos} pts` : `apuesta ${apuesta} · bazas ${bazas} · ${puntos} pts`,
    apuestaTitulo: '¿Cuántas bazas harás?',
    apostar: (n: number) => (n === 1 ? '1 baza' : `${n} bazas`),
    noPuedes: (n: number) => `Repartes tú: no puedes apostar ${n}`,
    apuesta: (quien: string, n: number) => {
      const bazas = n === 1 ? '1 baza' : `${n} bazas`;
      return quien === 'Tú' ? `Apuestas ${bazas}` : `${quien} apuesta ${bazas}`;
    },
    apostando: 'Apuestas',
    sumaApuestas: (suma: number, cartas: number) => `Apostadas ${suma} de ${cartas}`,
    reparte: 'reparte',
    finMano: (n: number, total: number) => `Fin de la mano ${n} de ${total}`,
    jugador: 'Jugador',
    apuestaCol: 'Apuesta',
    bazasCol: 'Bazas',
    puntosCol: 'Mano',
    totalCol: 'Total',
    acierto: 'Acierta',
    fallo: 'Falla',
    puntos: (n: number) => (n > 0 ? `+${n}` : `${n}`),
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos',
    ejemplo: 'Apuesta / bazas hechas → puntos',
  },

  belleLucie: {
    rebarajar: (n: number) => (n === 1 ? 'Rebarajar (1)' : `Rebarajar (${n})`),
    merci: 'Merci',
    eligeMerci: 'Toca una carta de debajo de un abanico para ponerla arriba',
    fundacion: (palo: string) => `Fundación de ${palo}`,
  },

  scorpion: {
    reserva: (n: number) => (n === 0 ? 'Reserva repartida' : `Reserva: ${n} cartas`),
    repartirReserva: 'Repartir la reserva',
  },

  canfield: {
    base: 'Base',
    reserva: (n: number) => (n === 0 ? 'Reserva vacía' : `Reserva: ${n} cartas`),
    reservaRotulo: 'Reserva',
  },

  yukon: {
    porColores: 'Colores alternos',
    porPalo: 'Mismo palo',
  },

  tripeaks: {
    puntos: 'Puntos',
    racha: (n: number) => (n === 0 ? 'Sin racha' : `Racha ×${n}`),
    bocaAbajo: 'Carta boca abajo',
    puntosFin: (n: number) => (n === 1 ? '1 punto' : `${n} puntos`),
  },

  corazones: {
    rivalN: (n: number) => `Rival ${n}`,
    detalle: (mano: number, total: number) => `${mano} pts · total ${total}`,
    mano: (n: number) => `Mano ${n}`,
    pasasA: (quien: string) => `Pasas a ${quien}`,
    sinPase: 'Sin pase',
    rotos: 'Corazones rotos',
    elige: (quien: string) => `Elige 3 cartas para pasar a ${quien}`,
    pasar: (n: number, quien: string) => (n === 3 ? `Pasar a ${quien}` : `Elige ${3 - n} más`),
    esperando: 'Esperando a que pasen los demás…',
    recibes: (quien: string) => `Recibes de ${quien}:`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    jugador: 'Jugador',
    puntosMano: 'Mano',
    total: 'Total',
    luna: (quien: string) =>
      quien === 'Tú'
        ? '¡Has tirado la luna! Los demás suman 26.'
        : `${quien} ha tirado la luna: los demás suman 26.`,
    finPartida: (n: number) => `La partida termina al llegar a ${n} puntos.`,
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos (menos es mejor)',
  },

  red: {
    titulo: 'Jugar en red',
    nombre: 'Tu nombre',
    servidor: 'Servidor',
    servidorDesc: 'La dirección del servidor de salas (por ejemplo ws://192.168.1.20:8787).',
    servidorInseguro:
      'En la app solo se pueden usar servidores seguros, que empiezan por wss://. Para jugar con un servidor de tu red local (ws://), abre el juego en el navegador.',
    crear: 'Crear sala',
    crearDesc: 'Elige el juego y sus opciones; los demás entrarán con el código.',
    unirse: 'Unirse',
    codigo: 'Código de la sala',
    entrar: 'Entrar',
    elegirJuego: 'Elige el juego',
    empezarEnRed: 'Empezar en red',
    nombreEnRed: 'Tu nombre en red',
    permitirAsistido: 'Permitir el modo asistido',
    permitirAsistidoDesc:
      'Cada jugador podrá activarlo en la mesa para que le sugiera jugadas y le explique por qué.',
    conAsistido: 'Modo asistido permitido: cada jugador puede activarlo en la mesa.',
    sinAsistido: 'Sin modo asistido.',
    invitar: 'Invitar',
    invitarTitulo: 'Invitar a la sala',
    invitacion: (juego: string, codigo: string, enlace: string) =>
      `¡Juega conmigo a ${juego}! Entra en la sala ${codigo}: ${enlace}`,
    whatsapp: 'WhatsApp',
    copiarEnlace: 'Copiar enlace',
    enlaceCopiado: 'Enlace copiado',
    cerrar: 'Cerrar',
    volver: '← Volver',
    conectando: 'Conectando…',
    reconectando: 'Se ha perdido la conexión. Reconectando…',
    sinConexion: 'No se puede conectar con el servidor',
    faltaNombre: 'Escribe tu nombre (de 1 a 20 caracteres)',
    faltaCodigo: 'Escribe el código de 5 letras',
    sala: (codigo: string) => `Sala ${codigo}`,
    copiar: 'Copiar código',
    copiado: 'Copiado',
    asiento: (n: number) => `Asiento ${n + 1}`,
    libre: 'IA',
    tu: 'tú',
    anfitrion: 'anfitrión',
    pareja: (n: number) => `Pareja ${n + 1}`,
    sentarse: 'Sentarse aquí',
    empezar: 'Empezar',
    esperandoAnfitrion: 'Esperando a que el anfitrión empiece la partida…',
    libresIA: 'Los asientos libres los jugará la IA.',
    nivel: (nivel: string) => `IA: ${nivel}`,
    conectado: 'conectado',
    desconectado: 'desconectado',
    relevado: 'juega la IA',
    ia: 'IA',
    revancha: 'Revancha',
    esperandoRevancha: 'Esperando a que el anfitrión pida la revancha…',
    salir: 'Salir de la sala',
    confirmarSalir: '¿Seguro que quieres salir de la sala?',
  },

  pinacle: {
    mazo: 'Mazo',
    monton: 'Montón',
    robarMazo: 'Robar del mazo',
    llevarseMonton: (carta: string, n: number) =>
      `Llevarse el montón (${n === 1 ? '1 carta' : `${n} cartas`}, arriba ${carta})`,
    montonVacio: 'Montón vacío',
    verMonton: (n: number) => `Ver el montón (${n})`,
    montonTitulo: 'Cartas del montón',
    cerrarPanel: 'Cerrar',
    noMonton: 'No puedes llevarte el montón: no podrías bajar su carta de arriba.',
    faseRobar: 'Roba del mazo o llévate el montón',
    faseBajar: 'Elige cartas para bajar, o una para descartar',
    debeBajar: (carta: string) => `Lo primero que bajes tiene que llevar ${carta}`,
    bajar: 'Bajar',
    descartar: 'Descartar',
    limpiar: 'Quitar selección',
    eligeForma: '¿Cómo quieres bajarlas?',
    noEncaja: 'Esas cartas no encajan en esa combinación.',
    eligeExtremo: '¿A qué extremo pasa el comodín?',
    abajo: 'Abajo',
    arriba: 'Arriba',
    cancelar: 'Cancelar',
    grupoDe: (numero: string, n: number) => `Grupo de ${numero} (${n} cartas)`,
    escaleraDe: (desde: string, hasta: string, palo: string) =>
      `Escalera de ${palo} del ${desde} al ${hasta}`,
    ordenar: 'Ordenar',
    porPalo: 'Por palo',
    porNumero: 'Por número',
    propias: (parejas: boolean) => (parejas ? 'Vuestras combinaciones' : 'Tus combinaciones'),
    ajenas: (parejas: boolean) => (parejas ? 'Combinaciones rivales' : 'Combinaciones del rival'),
    sinCombinaciones: 'Ninguna todavía',
    conocidas: 'Se llevó del montón:',
    barbele: 'Barbelé',
    barbeleDesc: 'Su primera bajada de la mano tiene que sumar 70 o más.',
    avisoBarbele: (puntos: number) =>
      `Estás en barbelé y tu bajada suma ${puntos}: si descartas ahora, las cartas vuelven a tu mano y perdéis 50 puntos.`,
    descartarIgual: 'Descartar igualmente',
    seguirBajando: 'Seguir bajando',
    objetivo: 'a 1500',
    puntos: (n: number) => `${n} puntos`,
    mano: (n: number) => `Mano ${n}`,
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    roba: (quien: string) => `${quien} roba del mazo`,
    seLleva: (quien: string) => `${quien} se lleva el montón`,
    baja: (quien: string) => `${quien} baja una combinación`,
    anade: (quien: string) => `${quien} añade una carta`,
    cambia: (quien: string) => `${quien} cambia un comodín`,
    descarta: (quien: string, carta: string) => `${quien} descarta ${carta}`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    cierra: (quien: string) => (quien === 'Tú' ? 'Has cerrado tú' : `Ha cerrado ${quien}`),
    mazoAgotado: 'Se acabó el mazo: nadie cierra',
    enMesa: 'En la mesa',
    premioCerrar: 'Por cerrar',
    premioSinComodin: 'Cerrar sin comodín',
    premioDeGolpe: 'Cerrar de golpe',
    premioCambios: 'Cambios de comodín',
    enMano: 'Cartas en la mano',
    penalizacion: 'Barbelé',
    totalMano: 'Total de la mano',
    acumulado: 'Acumulado',
    siguienteMano: 'Siguiente mano',
    premios: {
      'pinacle-golpe': 'Pinacle de golpe',
      pinacle: 'Pinacle',
      'ocho-limpias': '8 limpias',
      'siete-limpias': '7 limpias',
      'seis-limpias': '6 limpias',
      'ocho-iguales': '8 iguales',
      'seis-con-comodin': '6 con un comodín',
      'escalera-limpia': 'Escalera limpia',
      'escalera-un-comodin': 'Escalera con un comodín',
      'escalera-dos-comodines': 'Escalera con dos comodines',
      'escalera-sucia': 'Escalera sucia',
    } as Record<string, string>,
    clasificacion: 'Puntos',
  },

  burro: {
    palabra: 'BURRO',
    /** Las letras que lleva, con puntos en las que faltan: 2 → «BU···». */
    letras: (n: number) => [...'BURRO'].map((l, i) => (i < n ? l : '·')).join(''),
    letrasDe: (n: number) => (n === 0 ? 'sin letras' : n === 1 ? '1 letra' : `${n} letras`),
    mano: (n: number) => `Mano ${n}`,
    pasasA: (quien: string) => `Pasas a ${quien}`,
    eligeCarta: (quien: string) => `Toca una carta para pasársela a ${quien}`,
    esperando: 'Esperando a los demás…',
    mePlanto: '¡Me planto!',
    plantado: 'Plantado',
    teHasPlantado: 'Te has plantado: espera a los demás',
    recibida: 'Recibida',
    finMano: (n: number) => `Fin de la mano ${n}`,
    nula: 'Mano nula: nadie se plantó en 50 intercambios. No hay letras.',
    primero: (quien: string) =>
      quien === 'Tú' ? 'Te plantaste el primero con:' : `${quien} se plantó el primero con:`,
    orden: 'Orden en que se plantaron',
    llevaLetra: (quien: string) =>
      quien === 'Tú' ? 'Eres el último: llevas letra' : `${quien} es el último y lleva letra`,
    letrasCol: 'Letras',
    siguienteMano: 'Siguiente mano',
    librado: '¡Te has librado!',
    eresBurro: '¡Eres el burro!',
    esBurro: (quien: string) => `${quien} es el burro.`,
  },

  manilla: {
    triunfo: 'Triunfo',
    pinte: (carta: string) => `pinte: ${carta}`,
    mano: (nuestros: number, suyos: number) => `Mano: ${nuestros} – ${suyos}`,
    pinteFila: 'Pinte',
    pinteAnotado: (carta: string, valor: number, pareja: string) =>
      `El pinte, ${carta}, vale ${valor} para ${pareja}.`,
    pinteSinValor: (carta: string) => `El pinte, ${carta}, no vale nada.`,
    pinteDecisivo: (carta: string, pareja: string) =>
      `El pinte, ${carta}, no se anota: daría la partida a ${pareja}, que no ha llegado a 36.`,
  },

  tuteGanaPierde: {
    triunfo: 'Triunfo',
    sinTriunfo: 'Sin triunfo',
    tantosCortos: (n: number) => `${n} tantos`,
    cantaCuarenta: (quien: string, palo: string) =>
      quien === 'Tú'
        ? `Cantas las cuarenta en ${palo}: ahora son triunfo`
        : `${quien} canta las cuarenta en ${palo}: ahora son triunfo`,
    cantaVeinte: (quien: string, palo: string) =>
      quien === 'Tú' ? `Cantas las veinte en ${palo}` : `${quien} canta las veinte en ${palo}`,
    penalizados: (quienes: readonly string[]) => {
      if (quienes.length === 0) return 'Empate a tres: nadie se lleva la penalización';
      if (quienes.length === 1) {
        return quienes[0] === 'Tú'
          ? 'Te quedas en medio: te llevas la penalización'
          : `${quienes[0]} se queda en medio: se lleva la penalización`;
      }
      return `${quienes.join(' y ')} no tienen el mínimo: se llevan la penalización`;
    },
    cartasCol: 'Cartas',
    cantesCol: 'Cantes',
    ultimasCol: 'Últimas',
    tantosCol: 'Tantos',
    penasCol: 'Pen.',
  },

  cuarentaYTres: {
    triunfo: 'Triunfo',
    muestra: 'Muestra',
    tantosCortos: (n: number) => `${n} tantos`,
    saldo: (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0'),
    manoDe: (n: number, total: number) => `Mano ${n} de ${total}`,
    saldoCorto: (n: number) => `saldo ${n > 0 ? `+${n}` : `−${-n}`}`,
    manosJugadas: (n: number) => `Se han jugado las ${n} manos de la partida.`,
    tuSaldo: (n: number) => `Tu saldo: ${n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0'}`,
    cambiar: (carta: string) => `Cambiar la muestra por tu ${carta}`,
    cambia: (quien: string, muestra: string, entregada: string) =>
      quien === 'Tú'
        ? `Cambias la muestra: te llevas ${muestra} y dejas ${entregada}`
        : `${quien} cambia la muestra: se lleva ${muestra} y deja ${entregada}`,
    muestraSinCambiar: (carta: string) => `La muestra, ${carta}, se quedó sin cambiar.`,
    muestraCambiada: (carta: string, quien: string) =>
      quien === 'Tú' ? `Cambiaste la muestra, ${carta}.` : `${quien} cambió la muestra, ${carta}.`,
    tantosCol: 'Tantos',
    ultimasCol: 'Últimas',
    cobraCol: '± 43',
    saldoCol: 'Saldo',
    clasificacion: 'Saldo',
  },

  burroBazas: {
    reparte: 'Reparte',
    sinCartas: 'Sin cartas',
    robo: (n: number) => `Robó ${n}`,
    pasa: 'Pasa',
    penalizacionesCortas: (n: number) => `Pen. ${n}`,
    manoN: (n: number) => `Mano ${n}`,
    tusPenalizaciones: (n: number, limite: number) =>
      `Tú: ${n === 1 ? '1 penalización' : `${n} penalizaciones`} (a ${limite})`,
    robar: 'Robar',
    pasar: 'Pasar',
    debesRobar: 'No tienes el palo: roba hasta sacar una carta de ese palo',
    debesPasar: 'No tienes el palo y ya no queda mazo: pasas',
    teHasLibrado: 'Te has quedado sin cartas: espera a que acabe la mano',
    finMano: (n: number) => `Fin de la mano ${n}`,
    esBurro: (quien: string, cartas: number) => {
      const resto = cartas === 1 ? '1 carta' : `${cartas} cartas`;
      return quien === 'Tú'
        ? `Eres el burro: te quedas con ${resto}`
        : `${quien} es el burro: se queda con ${resto}`;
    },
    sinBurro: 'Los últimos se quedan sin cartas a la vez: no hay burro',
    orden: 'Se quedaron sin cartas, por orden',
    jugadorCol: 'Jugador',
    penalizacionesCol: 'Penalizaciones',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Penalizaciones',
  },

  cinquillo: {
    mesa: 'Mesa',
    paso: 'Paso',
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    puntos: (n: number) => (n === 1 ? '1 punto' : `${n} puntos`),
    juega: (quien: string, carta: string) =>
      quien === 'Tú' ? `Juegas ${carta}` : `${quien} juega ${carta}`,
    pasa: (quien: string) => (quien === 'Tú' ? 'Pasas' : `${quien} pasa`),
    tuTurno: 'Tu turno: juega una carta',
    sinJugada: 'No tienes jugada: pasa',
    salidaOros: 'Sale el 5 de oros',
    finMano: (n: number) => `Fin de la mano ${n}`,
    ganaMano: (quien: string) =>
      quien === 'Tú' ? '¡Te has quedado sin cartas!' : `Gana la mano: ${quien}`,
    quedan: 'Le quedan',
    totalPartida: 'Total',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos (menos es mejor)',
  },

  cuatroSeises: {
    salidaOros: 'Sale el 6 de oros',
    pasa: (quien: string) =>
      quien === 'Tú' ? 'Pasas y pones una ficha' : `${quien} pasa y pone una ficha`,
    signo: (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0'),
    fondo: (n: number) => `Fondo: ${n} fichas`,
    manoDe: (n: number, total: number) => `Mano ${n} de ${total}`,
    tusFichas: (n: number) => `Tus fichas: ${n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0'}`,
    fichasDe: (n: number) => `${n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0'} fichas`,
    seLleva: (quien: string, fondo: number) =>
      quien === 'Tú'
        ? `¡Te quedas sin cartas y te llevas el fondo: ${fondo} fichas!`
        : `${quien} se queda sin cartas y se lleva el fondo: ${fondo} fichas`,
    pasesCol: 'Pases',
    manoCol: 'Mano',
    saldoCol: 'Fichas',
    clasificacion: 'Fichas',
    manosJugadas: (n: number) =>
      n === 1
        ? 'Se ha jugado la única mano de la partida.'
        : `Se han jugado las ${n} manos de la partida.`,
  },

  sieteYMedia: {
    banca: 'Banca',
    fichas: (n: number) => (n === 1 ? '1 ficha' : `${n} fichas`),
    apuesta: (n: number) => `apuesta ${n}`,
    valor: (medios: number) => formatoValor(medios),
    tuApuesta: 'Tu apuesta',
    menos: 'Menos',
    mas: 'Más',
    apostar: (n: number) => `Apostar ${n}`,
    pedir: 'Pedir carta',
    pedirDestapada: 'Pedir destapada',
    pedirTapada: 'Pedir tapada',
    tapada: 'Tapada',
    pideTapada: (quien: string) =>
      quien === 'Tú' ? 'Pides una carta tapada' : `${quien} pide una carta tapada`,
    plantarse: 'Plantarse',
    faseApostar: 'Haz tu apuesta',
    faseJugar: 'Pide carta o plántate',
    eresBanca: 'Eres la banca: juegas la última',
    esperaApuestas: 'Los puntos están apostando',
    apuesta1: (quien: string, n: number) =>
      quien === 'Tú' ? `Apuestas ${n}` : `${quien} apuesta ${n}`,
    pide: (quien: string) => (quien === 'Tú' ? 'Pides carta' : `${quien} pide carta`),
    planta: (quien: string) => (quien === 'Tú' ? 'Te plantas' : `${quien} se planta`),
    sePasa: (quien: string) => (quien === 'Tú' ? '¡Te has pasado!' : `${quien} se pasa`),
    pasado: 'Pasado',
    plantado: 'Plantado',
    finMano: (n: number) => `Fin de la mano ${n}`,
    bancaEs: (quien: string) => (quien === 'Tú' ? 'Tú eras la banca' : `Banca: ${quien}`),
    variacion: (n: number) => (n > 0 ? `+${n}` : `${n}`),
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Fichas finales',
    mazo: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
  },

  estadisticas: {
    titulo: 'Estadísticas',
    vacio: 'Aún no has terminado ninguna partida. ¡Juega una y aquí verás cómo te va!',
    total: (jugadas: number, ganadas: number, porcentaje: number) =>
      `${jugadas} ${jugadas === 1 ? 'partida terminada' : 'partidas terminadas'}, ${ganadas} ${ganadas === 1 ? 'ganada' : 'ganadas'} (${porcentaje} %)`,
    jugadas: 'Jugadas',
    ganadas: 'Ganadas',
    empatadas: 'Empatadas',
    perdidas: 'Perdidas',
    victorias: 'Victorias',
    racha: 'Racha',
    mejorRacha: 'Mejor racha',
    mejorTiempo: 'Mejor tiempo',
    menosMovimientos: 'Menos movimientos',
    mejorPuntuacion: 'Mejor puntuación',
    borrar: 'Borrar estadísticas',
    confirmarBorrar: '¿Seguro que quieres borrar todas las estadísticas? No se puede deshacer.',
    rachaEnCurso: (n: number) => `Llevas ${n} victorias seguidas`,
    nuevaMejorRacha: '¡Tu mejor racha!',
    recordTiempo: '¡Nuevo récord de tiempo!',
    recordMovimientos: '¡Nuevo récord de movimientos!',
    recordPuntos: '¡Nuevo récord de puntos!',
  },

  fin: {
    victoria: '¡Has ganado!',
    derrota: 'Has perdido',
    empate: 'Empate',
    abandono: 'Partida abandonada',
    solitarioGanado: '¡Solitario completado!',
    puntos: 'Puntos',
    manos: 'Manos ganadas',
    revancha: 'Jugar otra vez',
    menu: 'Volver al menú',
    resumenKlondike: (movs: number, tiempo: string) => `${movs} movimientos en ${tiempo}`,
    resumenSpider: (escaleras: number, movs: number, tiempo: string) =>
      `${escaleras} de 8 escaleras, ${movs} movimientos en ${tiempo}`,
    resumenGolf: (movs: number, tiempo: string) => `${movs} movimientos en ${tiempo}`,
    resumenPiramide: (movs: number, tiempo: string) => `${movs} movimientos en ${tiempo}`,
    resumenFreeCell: (numero: number, movs: number, tiempo: string) =>
      `Partida nº ${numero}: ${movs} movimientos en ${tiempo}`,
    porTute: (quien: string) =>
      quien === 'Tú' ? 'La mano terminó con tu tute.' : `La mano terminó con el tute de ${quien}.`,
    detallePuntos: 'Incluye los cantes y los 10 de últimas.',
    manosJugadas: (n: number) =>
      n === 1 ? 'Partida resuelta en una mano.' : `Partida resuelta en ${n} manos.`,
    /** En el Guiñote, si nadie llega a la meta se juega «de vueltas». */
    manosJugadasDeVueltas: (n: number) =>
      n === 1 ? 'Partida resuelta en una mano.' : `Partida resuelta en ${n} manos (de vueltas).`,
  },

  anuncios: {
    pista: 'Pista ▶',
    pistaEtiqueta: 'Pista (con un anuncio)',
    pistaPregunta:
      'Ya has usado las pistas gratis de esta partida. ¿Ves un anuncio corto para otra?',
    verAnuncio: 'Ver anuncio',
    cancelar: 'Ahora no',
    quitar: (precio: string | null) => (precio ? `Quitar anuncios (${precio})` : 'Quitar anuncios'),
    sinAnuncios: 'Sin anuncios ✓',
    restaurar: 'Restaurar compra',
    privacidad: 'Privacidad de los anuncios',
    avisos: {
      pendiente: 'El pago está pendiente: los anuncios se quitarán en cuanto se complete.',
      error: 'No se ha podido hablar con Google Play. Inténtalo más tarde.',
      'sin-compra': 'No hay ninguna compra de «Quitar anuncios» en esta cuenta de Google.',
    },
  },

  cartas: {
    diseno: 'Diseño de las cartas',
    temas: {
      minimal: 'Minimal',
      castizo: 'Castizo',
      napolitano: 'Napolitano',
      victoriano: 'Victoriano',
      'esp-tradicional': 'Tradicional',
      'esp-clasica': 'Clásica',
      'esp-egipto': 'Egipcia',
      'esp-espacial': 'Espacial',
      'esp-fantasia': 'Fantasía',
      'esp-horror': 'Terror',
      'esp-mitologia': 'Mitología',
      'esp-muertos': 'Día de Muertos',
      'esp-navidad': 'Navidad',
      'esp-piratas': 'Piratas',
      'esp-samurai': 'Samurái',
      'fr-tradicional': 'Tradicional',
      'fr-antiguos': 'Antigua',
      'fr-clasicos': 'Clásica',
      'fr-egipto': 'Egipcia',
      'fr-espacial': 'Espacial',
      'fr-fantasia': 'Fantasía',
      'fr-gala': 'De gala',
      'fr-horror': 'Terror',
      'fr-mitologia': 'Mitología',
      'fr-muertos': 'Día de Muertos',
      'fr-navidad': 'Navidad',
      'fr-piratas': 'Piratas',
      'fr-samurai': 'Samurái',
    },
    temaDe: (baraja: string) => `Diseño de la ${baraja}`,
    figurasEspanolas: { 10: 'Sota', 11: 'Caballo', 12: 'Rey' } as Record<number, string>,
    figurasFrancesas: { 1: 'As', 11: 'Jota', 12: 'Reina', 13: 'Rey', 14: 'Caballo' } as Record<
      number,
      string
    >,
    as: 'As',
    comodin: 'Comodín',
    triunfo: (n: number) => `Triunfo ${n}`,
    excusa: 'Excusa',
    palos: {
      oros: 'oros',
      copas: 'copas',
      espadas: 'espadas',
      bastos: 'bastos',
      picas: 'picas',
      corazones: 'corazones',
      diamantes: 'diamantes',
      treboles: 'tréboles',
    } as Record<string, string>,
    nombre: (valor: string, palo: string) => `${valor} de ${palo}`,
    dorso: 'Carta boca abajo',
    muestrario: 'Todas las cartas',
    barajaEspanola: 'Baraja española',
    barajaFrancesa: 'Baraja francesa',
    barajaTarot: 'Baraja de Tarot',
    dorsos: 'Dorsos',
  },

  dorsos: { azul: 'Azul', rojo: 'Rojo', verde: 'Verde' } as Record<string, string>,

  velocidades: { rapida: 'Rápida', normal: 'Normal', pausada: 'Pausada' },

  /** Guía para quien no ha jugado nunca. */
  ayuda: {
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
          'Se juega en parejas: tu compañero es el que está sentado enfrente, y vuestros puntos se suman.',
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
          'Se juega con la baraja española de 40 cartas (oros, copas, espadas y bastos), contra la máquina: con 2 jugadores, o con 4 en parejas.',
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
          'Se juega con la baraja española de 40 cartas, contra la máquina: con 2 jugadores, o con 4 en parejas.',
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
          'Se juega con la baraja española de 40 cartas contra la máquina: con 2 jugadores, o con 4 en parejas (tu compañero es el de enfrente y vuestros puntos se suman).',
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
          'La canasta americana para cuatro por parejas (tú y tu compañero, enfrente), con 5 barajas y sus comodines. Cada uno recibe dos montones de 11 cartas: la mano, que juega primero, y el pie, que coge cuando se queda sin mano.',
          'La partida tiene 4 rondas y gana la pareja que más puntos suma.',
        ],
      },
      {
        titulo: 'El turno',
        texto: [
          'Roba 2 cartas del mazo, baja lo que quieras y descarta una. Si tu pareja ya ha bajado y tienes dos cartas del valor de la de arriba del descarte, puedes cogerlo: las tres forman una combinación y te llevas las 6 cartas siguientes.',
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
          'Cuando te quedas sin mano coges el pie: si fue bajando, sigues jugando; si fue al descartar, lo juegas en tu siguiente turno.',
          'Con el pie, solo puedes quedarte sin cartas si tu pareja tiene 2 libros limpios y 2 sucios: es cerrar, vale 100 y acaba la ronda. Si no, guárdate al menos 2 cartas antes de descartar.',
        ],
      },
      {
        titulo: 'Los puntos',
        texto: [
          'Al final de la ronda sumas tus cartas bajadas, los libros, los treses rojos y el cierre, y restas lo que te queda en la mano y en el pie si no lo cogiste. Comodín 50, 2 y As 20, del 8 al K 10, del 4 al 7 y el 3 negro 5.',
        ],
      },
      {
        titulo: 'Consejos',
        texto: [
          'Llegar pronto al pie te da 11 cartas nuevas. Guarda los comodines para terminar libros, y mira cuántos libros os faltan antes de quedarte sin cartas.',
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
          'Toca el mazo o el descarte para robar una carta y después toca la carta de tu mano que descartas (no puedes devolver la que acabas de coger del descarte).',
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
          'Junta cartas altas de un mismo palo y plántate pronto si tienes una buena mano: cuantos más turnos pasan, más mejoran los demás. Fíjate en lo que cogen los rivales del descarte.',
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
        titulo: 'Coger el blind',
        texto: [
          'Cada uno recibe 6 cartas y quedan 2 boca abajo: el blind. Por turno, cada uno lo coge o pasa. Quien lo coge es el picker: se queda las 2 cartas y entierra otras 2, que cuentan para él.',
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
          'Si nadie coge, cada uno juega para sí y gana quien hace menos puntos con al menos una baza: anota +4 y los demás −1. El blind es para quien gana la última baza.',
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
          'El juego de pesca más popular de Turquía, con la baraja francesa de 52 cartas. Se juega entre dos o entre cuatro en parejas.',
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
          'El juego de capturas más popular de Italia, con la baraja española de 40 cartas. Se juega entre dos o entre cuatro en parejas (Scopone).',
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
          'El solista puede coger el Skat y descartarse de 2 cartas, o jugar de mano sin mirarlo. Los puntos del Skat son suyos.',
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
        texto: [
          'Si puedes jugar, tienes que hacerlo. Si no tienes ninguna carta que encaje, pasas.',
        ],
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
          'Con un 3 negro o un comodín arriba no se puede coger: descartar un 3 negro tapa el pozo para el siguiente.',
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
          'El pozo grande vale mucho: guarda parejas para poder llevártelo, y congélalo con un comodín si los rivales lo van a coger.',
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
        texto: [
          'De menor a mayor: 3, 4, 5, 6, 7, sota, caballo, rey, As y 2. Los palos no cuentan.',
        ],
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
          'Roba la carta de arriba del mazo, o coge cualquier carta del descarte (que está abierto) con todas las que tiene encima. Si te llevas más de una, tienes que bajar o añadir enseguida la de más abajo.',
          'Después baja y añade lo que quieras y termina descartando una carta. La que coges sola de arriba del descarte no la puedes soltar en el mismo turno.',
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
          'Después, en tu turno robas una carta (del mazo o la de arriba del descarte) y descartas otra. La que coges del descarte no la puedes soltar en el mismo turno, y el rival la ve.',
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
          'Fíjate en lo que coge el rival del descarte, y no le sueltes cartas que le liguen.',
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
          'Por ejemplo: se juega butifarra con contro (×4) y tu pareja hace 42 puntos. Os anotáis (42 − 36) × 4 = 24.',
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
          'Es la variante de la Escoba típica de Liguria, en Italia. Se juega entre 2 o entre 4 en parejas con la baraja española de 40 cartas: cada carta vale su número, la Sota 8, el Caballo 9 y el Rey 10.',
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
          'Empezando por el siguiente al que reparte, cada uno dice si juega («¡Rams!») o pasa. Quien pasa no juega la mano y se queda con sus fichas. Mientras nadie la haya cogido, puedes cambiar tu mano por la niña, y entonces juegas.',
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
          'Para hablar, usa los botones «¡Rams!», «Paso» o «Coger la niña». Si repartes, toca la carta que dejas por el pinte. Para jugar, arrastra la carta a la mesa, o tócala y toca la mesa.',
        ],
      },
      {
        titulo: 'Consejos',
        texto: [
          'Juega cuando tengas Ases o triunfos altos: con una sola baza ya te quitas una ficha. Con una mano sin nada, pasa o coge la niña.',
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
          'Contra un contrato, los otros tres sois compañeros: no os quitéis las bazas.',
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
          'Mientras no has tirado, solo robas del mazo, salvo que con la carta del montón puedas tirar: entonces la coges y tiras en ese mismo turno, usándola en una de tus combinaciones.',
        ],
        ejemplo: 'tirar',
      },
      {
        titulo: 'Después de tirar',
        texto: [
          'Ya puedes coger la carta del montón siempre que la pongas en la mesa en ese turno, y añadir cartas a cualquier combinación de la mesa, también a las de los demás. Si tienes la carta que sustituye un comodín de la mesa, puedes ponerla en su sitio y quedarte el comodín.',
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
          'Tira cuanto antes: mientras no lo haces, no puedes coger el montón ni añadir a la mesa, y las cartas altas pesan mucho si otro cierra.',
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
          'Se juega con dos barajas francesas y 4 comodines (108 cartas), contra la máquina: con 2 jugadores, o con 4 en parejas (tu compañero es el de enfrente y vuestros puntos se suman).',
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
          'Si tu bando empieza la mano con 750 puntos o más, está en barbelé: vuestra primera bajada de la mano tiene que sumar al menos 70. Si al descartar no llegas, las cartas vuelven a tu mano y perdéis 50 puntos.',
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
          'En la sala de espera cada uno puede cambiarse a un asiento libre. Cuando estéis todos, el anfitrión pulsa «Empezar».',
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
  },
} as const;
