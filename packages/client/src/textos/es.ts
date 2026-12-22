import { AYUDA } from './es/ayuda';
import type { CodigoError } from '@juegos/server/protocolo';
import { ASISTENTE } from './es/asistente';
import { MAGIA } from './es/magia';

/** Un valor de la Siete y media en medios puntos, con coma decimal: 15 → «7,5». */
function formatoValor(medios: number): string {
  return medios % 2 === 0 ? `${medios / 2}` : `${(medios - 1) / 2},5`;
}

/** Un número con el signo menos tipográfico, como en el resto de marcadores. */
const conSigno = (n: number) => (n < 0 ? `−${-n}` : `${n}`);

/** Un número con separador de miles: «10.000». */
const milesFarkle = (n: number, separador: string) =>
  String(n).replace(/\B(?=(\d{3})+(?!\d))/g, separador);
const fichasConSigno = (n: number) =>
  n === 1 || n === -1 ? `${conSigno(n)} ficha` : `${conSigno(n)} fichas`;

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

/** Todos los textos visibles del cliente en español; los demás idiomas tienen la misma forma (`Textos`). */
export const ES = {
  app: { titulo: 'Juegos de mesa', subtitulo: 'Naipes para jugar en cualquier parte' },

  /** Las páginas de reglas de la web (change web-seo). */
  reglas: {
    indiceTitulo: 'Reglas de todos los juegos',
    indiceDescripcion:
      'Cómo se juega a más de cien juegos de naipes, de tablero y de dados: las reglas completas, con ejemplos, y una partida contra la máquina en el navegador.',
    jugarAhora: 'Jugar ahora',
    descargarApp: 'Descárgala en Google Play',
    verEnLaWeb: 'Ver las reglas en la web',
    todasLasReglas: 'Todas las reglas',
    otrosDeLaFamilia: 'Otros juegos de la familia',
    idiomas: 'Idioma',
    inicio: 'Inicio',
  },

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
    guinoteDesc:
      'Bazas, cantes con rey y sota y arrastre, en partidas a 101. Con la modalidad arrastrada, de 3 a 5 cada uno por su cuenta.',
    corazones: 'Corazones',
    corazonesDesc: 'Bazas con baraja francesa: evita los corazones y la Q de picas.',
    burro: 'Burro',
    burroDesc: 'Junta cuatro iguales pasando cartas y que no te pillen el último en plantarte.',
    burroBazas: 'Burro de bazas',
    manilla: 'Manilla',
    tuteGanaPierde: 'Tute gana-pierde',
    tuteGanaPierdeDesc:
      'El Tute para 3 al revés: haz más tantos que nadie o menos que nadie; quien se queda en medio, pierde. Con la opción Tute cabrón, también de 4.',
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
    cuatroEnRaya: '4 en raya',
    cuatroEnRayaDesc:
      'Suelta tus fichas por turnos en un tablero de pie y alinea cuatro en horizontal, vertical o diagonal antes que tu rival.',
    trenMexicano: 'Tren mexicano',
    trenMexicanoDesc:
      'Dominó de doble 12 de 2 a 8 jugadores: alarga tu tren desde la estación, usa el mexicano y los trenes abiertos, y termina con menos puntos.',
    poquerDados: 'Póquer de dados',
    poquerDadosDesc:
      'Cinco dados con 9, 10, J, Q, K y A, de 2 a 6 jugadores: hasta tres tiradas para la mejor jugada, de la pareja al repóquer, y gana quien gana antes las rondas.',
    dudo: 'Dudo',
    dudoDesc:
      'Cinco dados bajo el cubilete por jugador, de 2 a 6: apuesta cuántos hay de un número en toda la mesa, con los ases de comodín, o duda de la apuesta del anterior. Quien pierde todos sus dados queda fuera.',
    farkle: 'Farkle',
    farkleDesc:
      'Seis dados, de 2 a 6 jugadores: aparta los que puntúan, sigue tirando el resto o plántate antes de que una tirada sin puntos te deje el turno a cero. Gana quien llega antes a 10.000.',
    cerdo: 'Cerdo',
    cerdoDesc:
      'Uno o dos dados, de 2 a 6 jugadores: tira las veces que quieras sumando lo que sale y plántate antes de que un 1 te deje el turno a cero. Cuando alguien llega a 100, los que faltan juegan su turno y gana quien tiene más.',
    garrafina: 'Garrafina',
    garrafinaDesc:
      'Dominó en cruz de 3 o 4 jugadores: alarga tu brazo desde el doble central, aprovecha el brazo libre de tu vecino y gana la mano para sumar los puntos de los demás.',
    matador: 'Matador',
    matadorDesc:
      'Dominó de sumar: cada ficha suma 7 con el extremo que toca, y las matadoras entran en cualquier parte. Domina o cierra y llega a 100.',
    domino: 'Dominó',
    dominoDesc:
      'El de doble seis, en parejas o cada uno por su cuenta: pon tus fichas casando los números, domina o cierra y llega a 100.',
    generala: 'Generala',
    generalaDesc:
      'Cinco dados y tres tiradas: guarda los que te sirven y llena tu hoja con escaleras, fulls, póker y generalas.',
    reversi: 'Reversi',
    reversiDesc:
      'Encierra las fichas del rival entre dos tuyas para voltearlas: gana quien acaba con más fichas de su color.',
    molino: 'Molino',
    molinoDesc:
      'Pon y mueve tus nueve fichas para hacer tres en línea: cada molino te deja quitar una ficha al rival.',
    damas: 'Damas',
    damasDesc:
      'Españolas, internacionales, brasileñas o rusas: captura en cadena, que es obligatorio, y corona tus peones en damas que vuelan.',
    backgammon: 'Backgammon',
    backgammonDesc:
      'El clásico de dados y fichas: lleva tus 15 fichas a casa y sácalas antes que el rival, con el cubo para doblar la apuesta.',
    plakoto: 'Plakoto',
    plakotoDesc:
      'El backgammon griego: aquí no se come, se atrapa. Deja las fichas del rival atrapadas bajo las tuyas y cuida tu madre, la última ficha de tu punto de salida.',
    fevga: 'Fevga',
    fevgaDesc:
      'El tablas griego de la carrera: no se come ni se atrapa, una ficha sola ya cierra el punto. Cada jugador sale de una esquina y los dos corren en el mismo sentido, uno detrás del otro.',
    ajedrez: 'Ajedrez',
    ajedrezDesc:
      'El rey de los juegos de tablero: enroque, captura al paso y promoción, con reloj opcional, deshacer contra la IA y la partida anotada.',
    continental: 'Continental',
    continentalDesc:
      'El rummy por contratos: siete manos con su bajada obligatoria, comodines y robar de contra. Con la opción Carioca, las reglas chilenas.',
    tamalou: 'Tamalou',
    tamalouDesc:
      'De memoria: cuatro cartas boca abajo que solo conoces a medias, poderes para mirar, espiar y cambiar, y gana quien suma menos.',
    eleusis: 'Eleusis',
    eleusisDesc:
      'De deducción: la app piensa una regla secreta sobre qué carta puede seguir a cuál, y la descubres jugando. Gana quien se queda con menos cartas.',
    giley: 'Giley',
    gileyDesc:
      'El envite de las ferias de ganado, con baraja española: tres rondas de envites entre reparto y reparto y gana quien suma más puntos de un mismo palo.',
    bostonDesc:
      'El whist de la Guerra de la Independencia: pide 5 bazas, sostén un pido o vete solo a por 8, con el boston por encima de todo.',
    escaleraCuarentaDesc:
      'El rummy italiano de dos barajas: tira con 40 puntos, añade a cualquier combinación y no pases de 101.',
    mus: 'Mus',
    musDesc: 'En parejas o de 2 o 3: grande, chica, pares y juego, con envites y órdagos.',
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
    tomate: 'Tomate',
    pokerChino: 'Póker chino',
    omaha: 'Omaha',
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
      'El clásico de Wisconsin para cinco: toma el blind, juega con el compañero secreto de la J de diamantes o gana el leaster.',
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
      'El gran juego alemán para tres: puja, toma el Skat y juega solo contra los otros dos un palo, un Grand o un Nulo.',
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
    picasDesc:
      'En parejas: apuesta con tu pareja cuántas bazas harán; las picas siempre son triunfo.',
    ochoLocoDesc: 'De 2 a 5: suelta cartas del mismo palo o número; el 8 cambia de palo.',
    cuatrolaDesc: 'El Tresillo de 4: juega solo o llama a un rey, con espadilla, malilla y basto.',
    tuteSubastadoDesc:
      'De 3 o 4: subasta cuántos puntos harás, elige el triunfo y juega tú solo contra los demás.',
    julepeDesc: 'De 3 a 6: decide si juegas la mano y haz dos bazas, o paga el julepe.',
    omahaDesc:
      'El primo del Hold’em: cuatro cartas propias, de las que usas exactamente dos con tres de la mesa, y apuestas con límite del bote.',
    pokerChinoDesc:
      'Sin apuestas: ordena tus 13 cartas en tres manos de póker, cada una mejor que la de encima, y compáralas fila por fila con cada rival.',
    tomateDesc:
      'El abuelo del Julepe: tres cartas, juega o pasa, y haz al menos una baza para que no te den tomate.',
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
    idioma: 'Idioma',
    estadisticas: 'Estadísticas',
    ajustes: 'Ajustes',
    cartas: 'Cartas',
    familias: {
      solitarios: 'Solitarios',
      bazasPuntos: 'Bazas por puntos',
      bazasContrato: 'Bazas con contrato o subasta',
      bazasEvitar: 'Bazas para evitar',
      combinaciones: 'Combinaciones',
      captura: 'Captura',
      descarte: 'Descarte',
      envite: 'Envite y apuestas',
      tablero: 'Tablero',
      dados: 'Dados',
      magia: 'Magia',
    },
    juegosN: (n: number) => (n === 1 ? '1 juego' : `${n} juegos`),
    trucosN: (n: number) => (n === 1 ? '1 truco' : `${n} trucos`),
    volverFamilias: 'Familias',
    buscar: 'Buscar un juego',
    buscarEjemplo: 'Buscar un juego…',
    borrarBusqueda: 'Borrar la búsqueda',
    baraja: 'Baraja',
    filtros: { todas: 'Todas', espanola: 'Española', francesa: 'Francesa', otros: 'Otros' },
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
    tresJugadores: '3 jugadores, cada uno por su cuenta',
    tresBrisca: '3 jugadores, cada uno por su cuenta (sin el 2 de oros)',
    cuatroSinParejas: '4 jugadores, cada uno por su cuenta',
    cambioMuestra: 'Cambio de la muestra',
    cambioNo: 'No se permite',
    cambioLibre: 'Con el 7 (o el 2) de triunfo',
    cambioTrasBaza: 'Solo tras ganar una baza',
    arrastre: 'Arrastre al acabarse el mazo',
    arrastreDesc: 'Obliga a seguir el palo, a superar y a fallar con triunfo.',
    senasBrisca: 'Señas (solo con 4 jugadores)',
    senasBriscaDesc:
      'Con señas: ves qué triunfos con puntos tiene tu compañero, o si no tiene triunfo.',
    briscaAlReves: 'Al revés',
    briscaAlRevesDesc: 'Gana la mano quien menos tantos se lleva.',
    briscaCiegas: 'A ciegas',
    briscaCiegasDesc:
      'Nadie ve sus cartas: cada uno echa una boca abajo, sin saber cuál. Sin cambio de la muestra, arrastre ni señas.',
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
    rondasGanar: 'Rondas para ganar',
    rondasGanarN: (n: number) => (n === 1 ? 'Una ronda' : `${n} rondas ganadas`),
    empieza: 'Empieza',
    empiezaYo: 'Yo',
    empiezaIA: 'La IA',
    empiezaAzar: 'Al azar',
    empiezaAsiento: (n: number) => `El asiento ${n}`,
    negras: 'Llevan las negras',
    servidaGana: 'La generala servida gana',
    servidaGanaDesc: 'Cinco iguales en la primera tirada del turno ganan la partida en el acto.',
    reglasGenerala: 'Reglas',
    reglasGeneralaN: { generala: 'Generala', yacht: 'Yacht' } as Record<string, string>,
    volar: 'Volar con tres fichas',
    volarDesc: 'Con solo tres fichas, se pueden mover a cualquier punto libre.',
    variante: 'Variante',
    damasEspanolas: 'Españolas (8 × 8)',
    damasInternacionales: 'Internacionales (10 × 10)',
    damasBrasilenas: 'Brasileñas (8 × 8)',
    damasRusas: 'Rusas (8 × 8)',
    blancas: 'Llevan las blancas',
    puntosMatch: 'Puntos del match',
    puntosMatchN: (n: number) => (n === 1 ? '1 punto (partida suelta)' : `${n} puntos`),
    cubo: 'Cubo de doblar',
    salidaBackgammon: 'Salida',
    salidaBackgammonN: {
      clasica: 'Clásica',
      nackgammon: 'Nackgammon (cuatro fichas atrás)',
    } as Record<string, string>,
    cuboDesc:
      'Antes de tirar se puede doblar el valor de la partida; el rival acepta o la da por perdida.',
    reloj: 'Reloj',
    relojN: (m: number) => (m === 0 ? 'Sin reloj' : `${m} minutos`),
    varianteAjedrez: 'Variante',
    varianteAjedrezN: { clasico: 'Clásico', '960': '960 (posición al azar)' } as Record<
      string,
      string
    >,
    reglas: 'Reglas',
    reglasContinental: 'Continental (7 manos)',
    reglasCarioca: 'Carioca (8 rondas de 12 cartas)',
    reglasGanaPierde: 'Gana-pierde (de 3)',
    reglasCabron: 'Tute cabrón (de 3 o de 4)',
    reglasSencillas: 'Sencillas (8 reglas)',
    reglasTodas: 'Todas (16 reglas)',
    igualarDescartes: 'Igualar descartes',
    igualarDescartesDesc: 'Tras cada descarte, se puede tirar una carta del mismo número',
    recordarVistas: 'Recordar las cartas vistas',
    recordarVistasDesc: 'Las cartas que ya conoces se quedan a la vista solo para ti',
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
    modalidadTute: 'Modalidad (con 2 jugadores)',
    tuteClasico: 'Clásica',
    tuteHabanero: 'Habanero: triunfo a triunfo con baceta, sin tute y con capote',
    tresArrastrado: '3 jugadores: Tute arrastrado',
    modalidadGuinote: 'Modalidad',
    guinoteClasico: 'Clásico: de 2, o de 4 en parejas',
    guinoteArrastrado: 'Arrastrado: de 3 a 5, cada uno por su cuenta',
    jugadoresCadaUno: (n: number) => `${n} jugadores`,
    cambioPinte: 'Cambio del pinte por el 7 (o el 2) en la primera baza',
    cambioPinteSi: 'Se permite',
    contrafallo: 'Contrafallo',
    contrafalloDesc:
      'Sin el palo de salida, si no puedes pisar el triunfo que gana la baza, puedes echar cualquier carta. Es la regla del arrastrado de los libros.',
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
    bailarlaJulepe: 'Bailarla',
    defensaJulepe: 'Defensa del bote',
    dobleCualquiera: 'Doble con cualquiera',
    /** Botón «i» de un interruptor de las opciones. */
    masInfo: (opcion: string) => `Más información: ${opcion}`,
    variantesRemigio: 'Variante',
    diezCartasRemigioDesc:
      'Diez cartas: dos barajas francesas; nadie baja, se cierra con las diez ligadas y los cierres difíciles multiplican.',
    bailarlaJulepeDesc:
      'Bailarla: el que reparte puede jugar sin ver sus cartas; cobra el doble por baza y, si no hace 2, paga julepe doble.',
    defensaJulepeDesc:
      'Defensa del bote: si solo juega uno, el que reparte lo defiende con 6 cartas y no paga julepe si pierde.',
    apuestasOmaha: 'Apuestas',
    limiteBote: 'Con límite del bote: nadie sube más que el bote',
    sinLimite: 'Sin límite: hasta todas tus fichas',
    naturalesPokerChino: 'Naturales',
    naturalesPokerChinoDesc:
      'Dragón, seis parejas, tres escaleras o tres colores cobran sin comparar filas.',
    bacetaTomate: 'La baceta',
    bacetaMesa: 'Para la mesa: quien la toma no cobra ni paga',
    bacetaPropia: 'Para sí: quien la toma juega como uno más',
    dominoElegidoBarbu: 'Dominó: elige el número',
    dominoElegidoBarbuDesc:
      'Quien reparte y elige el dominó decide con qué número se abren las filas, en lugar de las Jotas.',
    fichasDomino: 'Fichas',
    dobleSeis: 'Doble 6 (28 fichas)',
    dobleNueve: 'Doble 9, dominó cubano (55 fichas)',
    cincoCadaUno: '5 jugadores, cada uno por su cuenta',
    seisCadaUno: '6 jugadores, cada uno por su cuenta',
    matadorDobleSeis: 'Doble 6 (28 fichas): se suma 7',
    matadorDobleNueve: 'Doble 9 (55 fichas): se suma 10',
    jugadoresTren: (n: number) => `${n} jugadores`,
    manosTren: 'Partida',
    manosTrenCompleta: '13 manos, del doble 12 al doble blanco',
    manosTrenCorta: 'Corta: 7 manos, del doble 12 al doble 6',
    asesComodin: 'Ases comodín',
    asesComodinDesc: 'Cada as vale por la figura que más le convenga a quien lo tiene.',
    calzar: 'Calzar',
    calzarDesc:
      'En tu turno puedes decir que la apuesta es exacta: si aciertas recuperas un dado y, si no, pierdes uno.',
    metaFarkle: 'Meta',
    metaFarkleN: (m: number) => `A ${milesFarkle(m, '.')} puntos`,
    robarFarkle: 'Quedarse con los puntos',
    robarFarkleDesc:
      'Tras un farkle, el siguiente se queda con los puntos que se perdieron si su primera tirada puntúa.',
    metaCerdo: 'Meta',
    metaCerdoN: (m: number) => `A ${m} puntos`,
    dadosCerdo: 'Dados',
    dadosCerdoN: (n: number) => (n === 1 ? 'Un dado' : 'Dos dados: dos unos borran el marcador'),
    truequeGarrafina: 'Trueque',
    truequeGarrafinaDesc:
      'Tras la salida, una vez por mano, se pueden cambiar las fichas por el montón; si quien cambia no gana la mano, vale el doble.',
    roboDomino: 'Si no tiene ficha que case',
    roboHastaPoder: 'Roba hasta poder poner',
    roboUna: 'Roba una: si casa, la pone; si no, pasa',
    sinRobo: 'Pasa sin robar',
    capicua: 'Capicúa',
    capicuaDesc:
      'Dominar con una ficha que casa en los dos extremos, si son distintos, vale el doble de puntos.',
    puntuacionDomino: 'Puntuación',
    puntuacionesDomino: {
      clasica: 'Clásica: se cuenta al final de la mano',
      cinco: 'Siempre cinco: los extremos en múltiplo de 5',
      tresCinco: 'Treses y cincos: puntos por cada 3 y cada 5',
      bergen: 'Bergen: los dos extremos iguales',
      ganaPierde: 'Gana-pierde: gana quien se queda con más puntos',
    },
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
    terminar: 'Terminar partida',
    terminarTitulo: '¿Terminar la partida ahora?',
    terminarExplica:
      'Gana quien va mejor con las manos ya terminadas; lo de la mano en curso no cuenta. La partida irá aparte en tus estadísticas.',
    terminarGana: (quien: string) => `Si terminas ahora, gana: ${quien}.`,
    terminarEmpate: 'Si terminas ahora, es empate.',
    terminarConfirmar: 'Terminar',
    terminarSeguir: 'Seguir jugando',
    proponerTitulo: '¿Proponer terminar la partida?',
    proponerExplica:
      'Termina solo si aceptan todos los jugadores conectados. Gana quien va mejor con las manos ya terminadas.',
    proponer: 'Proponer',
    votacionPropone: (quien: string) =>
      quien === 'Tú' ? 'Has propuesto terminar la partida' : `${quien} propone terminar la partida`,
    votacionEsperando: 'Esperando a los demás…',
    votacionQuedan: (segundos: number) => `${segundos} s`,
    votacionAceptar: 'Aceptar',
    votacionRechazar: 'Rechazar',
    votacionRechazada: 'No se terminó: siguen jugando.',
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
    manosGanadas: (manos: readonly number[]) => `Manos: ${manos.join(' – ')}`,
    finMano: (puntos: readonly number[]) => `Fin de la mano: ${puntos.join(' a ')}`,
    /** Brisca al revés y a ciegas. */
    alReves: 'Al revés: gana quien menos se lleva',
    aCiegas: 'A ciegas',
    cartaCiega: (n: number) => `Echar la carta ${n}, sin verla`,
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
    pinte: 'Pinte',
    cambiarPinte: (carta: string) => `Cambiar el pinte por tu ${carta}`,
    cantarCapote: '¡Capote!',
    capoteDe: (quien: string) => (quien === 'Tú' ? 'Has cantado capote' : `${quien} canta capote`),
    capoteHecho: (quien: string) => `¡Capote hecho! Gana la mano: ${quien}`,
    capoteFallido: (quien: string) => `Capote fallido. Gana la mano: ${quien}`,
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
    puntos: (puntos: readonly number[], meta: number) =>
      `Puntos: ${puntos.join(' – ')} (a ${meta})`,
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
    tusTantos: (tantos: number, meta: number) => `Tus tantos: ${tantos} (a ${meta})`,
    tuteGanaPartida: (quien: string) =>
      quien === 'Tú' ? '¡Tute! Ganas la partida' : `¡Tute! Gana la partida: ${quien}`,
    manoCol: 'Mano',
    totalCol: 'Total',
    clasificacion: 'Clasificación por tantos',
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

  tomate: {
    plato: (n: number) => `Plato: ${n}`,
    aCiegas: 'Solo ves la muestra: ¿la tomas?',
    tomoMuestra: 'Tomo la muestra',
    tomaMuestra: (quien: string) =>
      quien === 'Tú' ? 'Tomas la muestra' : `${quien} toma la muestra`,
    marcaMuestra: (quien: string) =>
      quien === 'Tú'
        ? 'Tomaste la muestra: necesitas 2 bazas'
        : `${quien} tomó la muestra: necesita 2 bazas`,
    sueltaUna: 'Has tomado la muestra: toca la carta que sueltas',
    bacetaPregunta: 'Juega uno solo: ¿tomas la baceta?',
    tomoBaceta: 'Tomo la baceta',
    noLaTomo: 'No la tomo',
    tomaBaceta: (quien: string) => (quien === 'Tú' ? 'Tomas la baceta' : `${quien} toma la baceta`),
    dejaBaceta: (quien: string) =>
      quien === 'Tú' ? 'No tomas la baceta' : `${quien} no toma la baceta`,
    marcaBaceta: (quien: string) =>
      quien === 'Tú' ? 'Juegas con la baceta' : `${quien} juega con la baceta`,
    detalle: (
      juega: boolean | null,
      baceta: boolean,
      bazas: number,
      fichas: number,
      eliminado: boolean,
    ) =>
      eliminado
        ? 'eliminado'
        : juega === false
          ? `pasa · ${fichas}`
          : juega === null
            ? `${fichas} fichas`
            : `${baceta ? 'baceta' : 'juega'} · ${bazas === 1 ? '1 baza' : `${bazas} bazas`} · ${fichas}`,
    nadieJuega: 'Nadie juega: el plato sigue para la mano siguiente',
    sinBaceta: (quien: string, n: number) =>
      quien === 'Tú'
        ? `Nadie toma la baceta: te llevas el plato (${n})`
        : `Nadie toma la baceta: ${quien} se lleva el plato (${n})`,
    platoMano: (n: number, baza: number) => `Plato de ${n}: cada baza vale ${baza}`,
    tomateCol: 'Tomate',
    bacetaCelda: 'baceta',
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
    cogerSkat: 'Tomar el Skat',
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
    cogeSkat: (quien: string) => (quien === 'Tú' ? 'Tomas el Skat' : `${quien} toma el Skat`),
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
    nosotros: 'Tu pareja',
    ellos: 'Rivales',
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
    cogerDescarte: 'Tomar el descarte',
    acabar: 'Acabar la ronda',
    faseRobar: 'Tu turno: roba 2 del mazo',
    faseRobarDescarte: 'Tu turno: roba 2 o toma el descarte',
    bloqueado: 'Descarte bloqueado',
    sinBajar: 'Para tomar el descarte, tu pareja tiene que haber bajado',
    roba: (quien: string) => `${quien} roba 2 del mazo`,
    coge: (quien: string) => `${quien} toma el descarte`,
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
    puedesCerrar: 'Ya pueden cerrar',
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
    robarDescarte: 'Tomar la carta del descarte',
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
    coger: 'Tomar',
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
    tuTurnoCoger: '¿Tomas el blind?',
    decidiendo: (quien: string) => `${quien} decide si toma`,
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
    puntos: (puntos: readonly number[], meta: number) =>
      `Puntos: ${puntos.join(' – ')} (a ${meta})`,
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
    puntos: (puntos: readonly number[], meta: number) =>
      `Puntos: ${puntos.join(' – ')} (a ${meta})`,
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
    puntos: (puntos: readonly number[], meta: number) =>
      `Puntos: ${puntos.join(' – ')} (a ${meta})`,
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
    cogerNina: 'Tomar la niña',
    habla: 'Tu turno: ¿juegas esta mano?',
    descarta: 'Repartes: deja una carta y quédate el pinte',
    dice: (quien: string, dicho: string) =>
      quien === 'Tú'
        ? dicho === 'nina'
          ? 'Tomas la niña'
          : dicho === 'rams'
            ? 'Juegas'
            : 'Pasas'
        : dicho === 'nina'
          ? `${quien} toma la niña`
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

  omaha: {
    limiteBote: 'Límite del bote',
  },

  pokerChino: {
    mano: (n: number, total: number) => `Mano ${n} de ${total}`,
    tusPuntos: (n: number) => `Tus puntos: ${n}`,
    puntos: (n: number) => (n === 1 || n === -1 ? `${n} punto` : `${n} puntos`),
    filas: { arriba: 'Arriba', medio: 'En medio', abajo: 'Abajo' },
    listo: 'Listo',
    colocando: 'Colocando…',
    confirmar: 'Confirmar',
    esperando: 'Esperando a los demás',
    tocaCarta: 'Toca una carta y después la fila donde va',
    eligeFila: 'Ahora toca la fila',
    sinColocar: 'Tienes un natural: no hace falta colocar, confirma',
    avisoFalta:
      'Falta: abajo tiene que valer al menos como en medio, y en medio al menos como arriba',
    tienesNatural: (nombre: string) => `Tienes un natural: ${nombre}`,
    falta: 'Falta',
    naturales: {
      dragon: 'Dragón',
      seisParejas: 'Seis parejas',
      tresEscaleras: 'Tres escaleras',
      tresColores: 'Tres colores',
    },
    conTigo: (puntos: string) => `Tú ${puntos}`,
    clasificacion: 'Puntos',
  },

  giley: {
    postura: (n: number) => `Postura: ${n}`,
    da: 'D',
    daTitulo: 'Da las cartas',
    fase: (fase: string) =>
      fase === 'envite1'
        ? 'Primer envite'
        : fase === 'envite2'
          ? 'Segundo envite'
          : fase === 'descarte'
            ? 'Descarte'
            : 'Envite final',
    puntos: (n: number, giley: boolean) =>
      giley ? `${n} puntos: ¡giley!` : n === 1 ? '1 punto' : `${n} puntos`,
    envite: (n: number) => `envite ${n}`,
    cambia: (n: number) => (n === 0 ? 'Se queda con todas' : `Cambia ${n}`),
    descartar: (n: number) =>
      n === 0 ? 'Me quedo con todas' : n === 1 ? 'Descartar 1 carta' : `Descartar ${n} cartas`,
    marca: 'Toca las cartas de las que te descartas',
    tuTurno: 'Tu turno',
    paso: 'Paso',
    noQuiero: 'No quiero',
    acepto: (n: number) => `Acepto ${n}`,
    envido: (n: number) => `Envido ${n}`,
    reenvido: (n: number) => `Reenvido a ${n}`,
    conTodo: 'Con todo',
    fuera: 'No quiso',
    accion: (quien: string, tipo: string, cantidad: number) => {
      if (tipo === 'cambiar') {
        return cantidad === 0 ? `${quien} se queda con todas` : `${quien} cambia ${cantidad}`;
      }
      if (tipo === 'retirarse') return `${quien} no quiere`;
      if (tipo === 'pasar') return `${quien} pasa`;
      if (tipo === 'igualar') return `${quien} acepta`;
      return `${quien} envida hasta ${cantidad}`;
    },
  },

  eleusis: {
    ronda: (n: number, total: number) => `Ronda ${n} de ${total}`,
    regla: 'Regla',
    reglas: {
      alternarColor: 'Alternar rojo y negro',
      mismoColor: 'Mismo color que la anterior',
      mismoPalo: 'Mismo palo que la anterior',
      paloONumero: 'Mismo palo o mismo número que la anterior',
      alternarParidad: 'Alternar par e impar',
      mismaParidad: 'Misma paridad que la anterior',
      alternarAltoBajo: 'Alternar alta (8 a K) y baja (As a 7)',
      siguientePalo: 'El palo siguiente: picas, corazones, diamantes, tréboles',
      cerca: 'De 1 a 3 de diferencia con la anterior, dando la vuelta',
      subir: 'De 1 a 6 por encima de la anterior, dando la vuelta',
      colorDiceParidad: 'Tras una roja, par; tras una negra, impar',
      paridadDiceColor: 'Tras una par, roja; tras una impar, negra',
      colorDicePalo: 'Tras una negra, roja; tras una roja, el mismo palo',
      mismoColorOtroNumero: 'Mismo color y distinto número que la anterior',
      alternarPrimo: 'Alternar primo (2, 3, 5, 7, J, K) y no primo',
      otroPaloMismaParidad: 'Distinto palo y misma paridad que la anterior',
    },
    faseJugar: 'Toca una carta para jugarla, di «No tengo jugada» o adivina la regla',
    sinJugada: 'No tengo jugada',
    adivinar: 'Adivinar la regla',
    eligeRegla: '¿Cuál es la regla?',
    cancelar: 'Cancelar',
    fila: 'La fila',
    rechazadas: (n: number) => (n === 1 ? '1 rechazada' : `${n} rechazadas`),
    descartadas: 'Reglas descartadas',
    mazo: (n: number) => `Mazo: ${n}`,
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    juega: (quien: string, carta: string, correcta: boolean) =>
      correcta ? `${quien} juega ${carta}: correcta` : `${quien} juega ${carta}: no vale, roba`,
    jugaste: (carta: string, correcta: boolean) =>
      correcta ? `${carta}: correcta` : `${carta}: no vale, robas`,
    sinJugadaRazon: (quien: string) => `${quien} no tenía jugada: se queda con 4 cartas menos`,
    sinJugadaError: (quien: string, carta: string) =>
      `${quien} sí tenía jugada (${carta}) y roba 3`,
    adivina: (quien: string, regla: string, acierto: boolean) =>
      acierto ? `${quien} adivina la regla: «${regla}»` : `${quien} dice «${regla}» y no es`,
    finRonda: (n: number) => `Fin de la ronda ${n}`,
    laRegla: (regla: string) => `La regla era: «${regla}»`,
    terminaSinCartas: (quien: string) => `${quien} se quedó sin cartas`,
    terminaAdivino: (quien: string) => `${quien} adivinó la regla`,
    terminaMazo: 'Se acabó el mazo',
    apunta: (n: number) => `Se apunta ${n}`,
    siguienteRonda: 'Siguiente ronda',
  },

  tamalou: {
    ronda: (n: number, total: number) => `Ronda ${n} de ${total}`,
    rondaCorta: 'Ronda',
    faseTurno: 'Roba del mazo, toma la carta del pozo o canta «¡Tamalou!»',
    eligePozo: 'Toca la carta de tu fila que cambias por la del pozo',
    faseRobada: 'Toca una carta de tu fila para cambiarla, o descarta la robada',
    poderMirar: 'Toca una de tus cartas boca abajo para mirarla',
    poderEspiar: 'Toca una carta boca abajo de un rival para espiarla',
    poderCambiar: 'Toca una carta tuya y después una de un rival para cambiarlas',
    faseIgualar: (carta: string) =>
      `¿Igualas ${carta}? Toca una carta de tu fila del mismo número, o pasa`,
    decideIgualar: (quien: string) => `${quien} decide si iguala`,
    cantar: '¡Tamalou!',
    descartar: 'Descartar',
    noUsar: 'No usar el poder',
    pasar: 'Pasar',
    cancelar: 'Cancelar',
    robada: 'Tu carta robada',
    pozo: 'Pozo',
    mazo: 'Mazo',
    carta: (n: number) => `Carta ${n}`,
    vacio: 'Puesto vacío',
    canto: (quien: string, quedan: number) =>
      `${quien} ha cantado «¡Tamalou!»: ${quedan === 1 ? 'queda 1 turno' : `quedan ${quedan} turnos`}`,
    cantoTu: (quedan: number) =>
      `Has cantado «¡Tamalou!»: ${quedan === 1 ? 'queda 1 turno' : `quedan ${quedan} turnos`}`,
    roba: (quien: string) => `${quien} roba del mazo`,
    coge: (quien: string, carta: string) => `${quien} toma la carta del pozo y suelta ${carta}`,
    cambia: (quien: string, carta: string) => `${quien} se queda la robada y suelta ${carta}`,
    descarta: (quien: string, carta: string) => `${quien} descarta ${carta}`,
    mira: (quien: string, n: number) => `${quien} mira su carta ${n}`,
    espia: (quien: string, de: string, n: number) => `${quien} espía la carta ${n} de ${de}`,
    espiaTe: (quien: string, n: number) => `${quien} espía tu carta ${n}`,
    intercambia: (quien: string, de: string) => `${quien} cambia una carta con ${de}`,
    intercambiaTe: (quien: string, n: number, suya: number) =>
      `${quien} cambia su carta ${suya} por tu carta ${n}`,
    sinPoder: (quien: string) => `${quien} no usa el poder`,
    iguala: (quien: string, carta: string) => `${quien} iguala con ${carta}`,
    fallaIgualar: (quien: string, carta: string) =>
      `${quien} falla al igualar con ${carta} y roba una de castigo`,
    finRonda: (n: number) => `Fin de la ronda ${n}`,
    sinCantar: 'Se acabó el mazo sin que nadie cantara',
    cantoQuien: (quien: string) => `Cantó ${quien}`,
    suma: (n: number) => `Suma ${n}`,
    apunta: (n: number) => `Se apunta ${n}`,
    siguienteRonda: 'Siguiente ronda',
  },

  continental: {
    contrato: (codigo: string) => {
      const t = [...codigo].filter((x) => x === 'T').length;
      const e = codigo.length - t;
      const trios = ['', 'un trío', 'dos tríos', 'tres tríos', 'cuatro tríos'][t] ?? '';
      const escaleras = ['', 'una escalera', 'dos escaleras', 'tres escaleras'][e] ?? '';
      return [trios, escaleras].filter(Boolean).join(' y ');
    },
    mano: (n: number, total: number) => `Mano ${n} de ${total}`,
    manoCorta: 'Contrato',
    total: 'Total',
    comprasQuedan: (n: number) => (n === 1 ? 'Te queda 1 compra' : `Te quedan ${n} compras`),
    bajado: 'bajado',
    faseBajarse: 'Elige las cartas de todo el contrato y bájate, o descarta',
    faseColocar: 'Coloca cartas en la mesa, cambia comodines o descarta',
    antesBajate: 'Primero tienes que bajarte con el contrato',
    unaCarta: 'Elige una sola carta para colocarla',
    puedesComprar: 'Puedes comprar el descarte de contra',
    preguntaCompra: (carta: string) => `¿Compras ${carta}? Te llevas también una carta del mazo`,
    comprar: 'Comprar',
    dejar: 'Dejar',
    decideCompra: (quien: string) => `${quien} decide si compra el descarte`,
    compra: (quien: string, carta: string) => `${quien} compra ${carta} de contra`,
    bajarse: 'Bajarse',
    deGolpe: (quien: string) => `${quien} se baja y cierra de golpe: −10`,
  },

  ajedrez: {
    tablero: 'Tablero de ajedrez',
    letras: { R: 'R', D: 'D', T: 'T', A: 'A', C: 'C' },
    pieza: (tipo: number, blanca: boolean) => {
      const nombre = ['', 'peón', 'caballo', 'alfil', 'torre', 'dama', 'rey'][tipo] ?? '';
      const femenina = tipo === 4 || tipo === 5;
      return `${nombre} ${blanca ? (femenina ? 'blanca' : 'blanco') : femenina ? 'negra' : 'negro'}`;
    },
    casilla: (coordenada: string, contenido: string) => `${coordenada}: ${contenido}`,
    vacia: 'vacía',
    decimal: ',',
    tuTurno: 'Tu turno: toca una pieza y después su destino',
    destino: 'Elige el destino',
    promocion: 'Elige la pieza del peón que corona',
    variante960: (n: number) => `Ajedrez 960 · n.º ${n}`,
    dudaEnroque: '¿Enrocas o mueves el rey sin enrocar?',
    enrocar: 'Enrocar',
    moverRey: 'Mover el rey',
    turnoDe: (quien: string) => `Turno de ${quien}`,
    juega: (quien: string, jugada: string) => `${quien} juega ${jugada}`,
    jaque: '¡Jaque!',
    ofrecerTablas: 'Ofrecer tablas',
    ofreceTablas: (quien: string) => `${quien} ofrece tablas`,
    esperaTablas: 'Has ofrecido tablas: esperando la respuesta',
    rechazaTablas: (quien: string) => `${quien} rechaza las tablas`,
    aceptarTablas: 'Aceptar tablas',
    rechazarTablas: 'Rechazar',
    rendirse: 'Rendirse',
    confirmarRendirse: '¿Seguro que te rindes?',
    si: 'Sí, me rindo',
    no: 'No',
    deshacer: 'Deshacer',
    jugadas: 'Jugadas de la partida',
    motivo: (motivo: string) =>
      ({
        mate: 'Jaque mate',
        ahogado: 'Rey ahogado: tablas',
        repeticion: 'Tablas por triple repetición',
        cincuenta: 'Tablas por la regla de los 50 movimientos',
        material: 'Tablas por material insuficiente',
        rendicion: 'Abandono',
        tiempo: 'Fin del tiempo',
        acuerdo: 'Tablas de mutuo acuerdo',
      })[motivo] ?? '',
  },

  backgammon: {
    tablero: 'Tablero del Backgammon',
    nackgammon: 'Nackgammon',
    punto: (p: number, n: number, de: 'tuyas' | 'rival' | null) =>
      `punto ${p}: ${de === null ? 'vacío' : `${n === 1 ? '1 ficha' : `${n} fichas`} ${de === 'tuyas' ? 'tuyas' : 'del rival'}`}`,
    barra: (n: number) => `tu barra: ${n === 1 ? '1 ficha' : `${n} fichas`}`,
    fuera: (n: number) => `fichas sacadas: ${n}`,
    tuTurnoTirar: 'Tu turno: tira los dados o dobla',
    tuTurno: 'Tu turno: toca una ficha marcada y después su destino',
    destino: 'Elige el destino',
    turnoDe: (quien: string) => `Turno de ${quien}`,
    decideDoble: (quien: string, valor: number) => `${quien} dobla a ${valor}: ¿aceptas?`,
    esperaDoble: 'Has doblado: esperando la respuesta',
    tirar: 'Tirar',
    doblar: (valor: number) => `Doblar a ${valor}`,
    aceptar: 'Aceptar',
    rechazar: 'Rechazar',
    deshacer: 'Deshacer',
    mueve: (quien: string, jugada: string) => `${quien} mueve ${jugada}`,
    sinJugada: (quien: string, propio: boolean, a: number, b: number) =>
      `${propio ? 'No puedes' : `${quien} no puede`} mover con ${a} y ${b}`,
    acepta: (quien: string, propio: boolean, valor: number) =>
      `${propio ? 'Aceptas' : `${quien} acepta`}: el cubo vale ${valor}`,
    notaBarra: 'barra',
    notaFuera: 'fuera',
    ganaPartida: (quien: string, propio: boolean, tipo: string, puntos: number) => {
      const p = puntos === 1 ? '1 punto' : `${puntos} puntos`;
      if (tipo === 'rechazo') {
        return propio
          ? `Ganas la partida: el rival rechaza el doble (${p})`
          : `${quien} gana la partida: rechazas el doble (${p})`;
      }
      const como =
        tipo === 'gammon' ? 'un gammon' : tipo === 'backgammon' ? 'un backgammon' : 'la partida';
      return `${propio ? 'Ganas' : `${quien} gana`} ${como}: ${p}`;
    },
    siguientePartida: 'Siguiente partida',
    aPuntos: (n: number) => (n === 1 ? 'Partida a 1 punto' : `Match a ${n} puntos`),
    crawford: 'partida Crawford: no se dobla',
    pips: (n: number) => `${n} pips`,
    puntos: (n: number) => (n === 1 ? '1 punto' : `${n} puntos`),
    clasificacion: 'Puntos del match',
  },

  plakoto: {
    tablero: 'Tablero del Plakoto',
    punto: (
      p: number,
      n: number,
      de: 'tuyas' | 'rival' | null,
      atrapada: 'tuya' | 'rival' | null,
      madre: boolean,
    ) => {
      const fichas = n === 1 ? '1 ficha' : `${n} fichas`;
      let texto = `punto ${p}: ${de === null ? 'vacío' : `${fichas} ${de === 'tuyas' ? 'tuyas' : 'del rival'}`}`;
      if (atrapada !== null)
        texto += `, atrapando una ${atrapada === 'tuya' ? 'tuya' : 'del rival'}`;
      if (madre) texto += ' (la madre)';
      return texto;
    },
    tuTurnoTirar: 'Tu turno: tira los dados',
    atrapa: (quien: string, propio: boolean, n: number) =>
      `${propio ? 'Atrapas' : `${quien} atrapa`} ${n === 1 ? 'una ficha' : `${n} fichas`}`,
    suelta: (quien: string, propio: boolean, n: number) =>
      `${propio ? 'Sueltas' : `${quien} suelta`} ${n === 1 ? 'una ficha' : `${n} fichas`}`,
    ganaPartida: (quien: string, propio: boolean, tipo: string, puntos: number) => {
      const p = puntos === 1 ? '1 punto' : `${puntos} puntos`;
      if (tipo === 'madre') {
        return propio
          ? `Atrapas la madre del rival y ganas la partida: ${p}`
          : `${quien} atrapa tu madre y gana la partida: ${p}`;
      }
      if (tipo === 'doble') {
        return `${propio ? 'Ganas' : `${quien} gana`} doble: ${propio ? 'el rival no ha' : 'no has'} sacado ninguna ficha (${p})`;
      }
      return `${propio ? 'Ganas' : `${quien} gana`} la partida: ${p}`;
    },
  },

  fevga: {
    tablero: 'Tablero del Fevga',
    punto: (p: number, n: number, de: 'tuyas' | 'rival' | null) => {
      const fichas = n === 1 ? '1 ficha' : `${n} fichas`;
      return `punto ${p}: ${de === null ? 'vacío' : `${fichas} ${de === 'tuyas' ? 'tuyas' : 'del rival'}`}`;
    },
    tuTurnoTirar: 'Tu turno: tira los dados',
    ganaPartida: (quien: string, propio: boolean, tipo: string, puntos: number) => {
      const p = puntos === 1 ? '1 punto' : `${puntos} puntos`;
      if (tipo === 'doble') {
        return `${propio ? 'Ganas' : `${quien} gana`} doble: ${propio ? 'el rival no ha' : 'no has'} sacado ninguna ficha (${p})`;
      }
      return `${propio ? 'Ganas' : `${quien} gana`} la partida: ${p}`;
    },
  },

  damas: {
    tablero: 'Tablero de las Damas',
    pieza: (color: string, dama: boolean) =>
      `${dama ? 'dama' : 'peón'} ${color === 'blanca' ? (dama ? 'blanca' : 'blanco') : dama ? 'negra' : 'negro'}`,
    casilla: (coordenada: string, contenido: string) => `${coordenada}: ${contenido}`,
    vacia: 'vacía',
    tuTurno: 'Tu turno: toca una pieza marcada y después su destino',
    debesCapturar: 'Tienes que capturar: toca la pieza y después la casilla final',
    destino: 'Elige el destino',
    turnoDe: (quien: string) => `Turno de ${quien}`,
    juega: (quien: string, desde: string, hasta: string, capturadas: number, corona: boolean) =>
      `${quien} juega ${desde}–${hasta}${capturadas > 0 ? ` y captura ${capturadas === 1 ? '1 pieza' : `${capturadas} piezas`}` : ''}${corona ? ': corona' : ''}`,
    piezas: (n: number) => (n === 1 ? '1 pieza' : `${n} piezas`),
    clasificacion: 'Piezas',
    variantes: {
      internacional: 'Damas internacionales',
      brasilena: 'Damas brasileñas',
      rusa: 'Damas rusas',
    },
    eligeRecorrido: 'Varias capturas acaban en esa casilla: elige por dónde',
    recorrido: (casillas: string, capturadas: number) =>
      `${casillas} (${capturadas === 1 ? '1 pieza' : `${capturadas} piezas`})`,
    cancelar: 'Cancelar',
  },

  molino: {
    tablero: 'Tablero del Molino',
    punto: (n: number, contenido: string) => `Punto ${n}: ${contenido}`,
    vacio: 'libre',
    fichaDe: (quien: string) => `ficha de ${quien}`,
    turnoDe: (quien: string) => `Turno de ${quien}`,
    pon: (n: number) => `Tu turno: pon una ficha (te quedan ${n})`,
    mueve: 'Tu turno: toca una ficha tuya y después dónde la llevas',
    vuela: 'Te quedan tres fichas: puedes llevar una a cualquier punto libre',
    destino: 'Elige a qué punto la llevas',
    quita: '¡Molino! Toca una ficha del rival para quitarla',
    haceMolino: (quien: string, yo: boolean) => (yo ? '¡Haces molino!' : `${quien} hace molino`),
    quitaUna: (quien: string) => `${quien} te quita una ficha`,
    porPoner: (n: number) => `por poner ${n}`,
    quitadas: (n: number) => `quitadas ${n}`,
    fichas: (n: number) => (n === 1 ? '1 ficha' : `${n} fichas`),
    clasificacion: 'Fichas',
  },

  reversi: {
    tablero: 'Tablero del Reversi',
    fichaColor: (color: string) => (color === 'negra' ? 'ficha negra' : 'ficha blanca'),
    casilla: (coordenada: string, contenido: string) => `${coordenada}: ${contenido}`,
    vacia: 'vacía',
    tuTurno: 'Tu turno: toca una casilla marcada',
    debesPasar: 'No puedes poner en ninguna casilla: pasa',
    turnoDe: (quien: string) => `Turno de ${quien}`,
    pasar: 'Pasar',
    pasa: (quien: string) => `${quien} pasa: no tiene jugada`,
    juega: (quien: string, casilla: string, volteadas: number) =>
      `${quien} pone en ${casilla} y voltea ${volteadas === 1 ? '1 ficha' : `${volteadas} fichas`}`,
    fichas: (n: number) => (n === 1 ? '1 ficha' : `${n} fichas`),
    clasificacion: 'Fichas',
  },

  generala: {
    categorias: {
      n1: 'Unos',
      n2: 'Doses',
      n3: 'Treses',
      n4: 'Cuatros',
      n5: 'Cincos',
      n6: 'Seises',
      escalera: 'Escalera',
      full: 'Full',
      poker: 'Póker',
      generala: 'Generala',
      dobleGenerala: 'Doble generala',
      escaleraMenor: 'Escalera menor',
      escaleraMayor: 'Escalera mayor',
      eleccion: 'A elegir',
      yacht: 'Yacht',
    } as Record<string, string>,
    yacht: 'Reglas del Yacht',
    tirarPrimera: 'Tirar los dados',
    quedan: (n: number) => `Tirar (quedan ${n})`,
    turnoDe: (quien: string) => `Turno de ${quien}`,
    tuTurno: 'Tu turno: tira los dados',
    guarda: 'Toca los dados que guardas y vuelve a tirar, o apunta en una casilla',
    apuntaYa: 'Ya no quedan tiradas: apunta en una casilla',
    dado: (valor: number, guardado: boolean) =>
      valor === 0 ? 'Dado sin tirar' : `Dado: ${valor}${guardado ? ', guardado' : ''}`,
    casilla: (categoria: string, puntos: number) => `Apuntar ${puntos} en ${categoria}`,
    gana: '¡Gana!',
    total: 'Total',
    tira: (quien: string) => `${quien} tira los dados`,
    apunta: (quien: string, puntos: number, categoria: string) =>
      puntos === 0 ? `${quien} tacha ${categoria}` : `${quien} apunta ${puntos} en ${categoria}`,
    ganoServida: (quien: string) => `${quien} sacó una generala servida`,
    puntos: (n: number) => (n === 1 ? '1 punto' : `${n} puntos`),
    clasificacion: 'Puntos',
  },

  domino: {
    fichas: (n: number) => (n === 1 ? '1 ficha' : `${n} fichas`),
    puntos: (n: number) => (n === 1 ? '1 punto' : `${n} puntos`),
    aPuntos: (n: number) => `A ${n}`,
    pozo: (n: number) => `Pozo: ${n}`,
    linea: (extremos: readonly number[] | null) =>
      extremos
        ? `Línea de fichas, extremos ${extremos[0]} y ${extremos[1]}`
        : 'Línea de fichas, vacía',
    lineaVacia: 'Aún no hay fichas en la mesa',
    ficha: (f: string) => `Ficha ${f.replace('-', ' y ')}`,
    turnoDe: (quien: string) => `Turno de ${quien}`,
    tuTurno: 'Tu turno: toca una ficha marcada',
    sales: 'Sales tú: toca la ficha con la que sales',
    eligeExtremo: 'Elige en qué extremo la pones',
    debesRobar: 'No tienes ficha que case: roba del pozo',
    debesPasar: 'No tienes ficha que case: pasa',
    junto: (lado: string, n: number) => (lado === 'izq' ? `◀ Junto al ${n}` : `Junto al ${n} ▶`),
    robar: 'Robar',
    pasar: 'Pasar',
    pone: (quien: string, f: string) => `${quien} pone el ${f}`,
    roba: (quien: string) => `${quien} roba del pozo`,
    pasa: (quien: string) => `${quien} pasa`,
    finMano: (n: number) => `Fin de la mano ${n}`,
    ganaDomino: (quien: string, puntos: number) =>
      `Dominó de ${quien}: ${puntos === 1 ? '1 punto' : `${puntos} puntos`}`,
    ganaCierre: (quien: string, puntos: number) =>
      `Cierre: gana ${quien}, con ${puntos === 1 ? '1 punto' : `${puntos} puntos`}`,
    cierreEmpatado: 'Cierre empatado: nadie suma',
    dominoDe: (quien: string) => `Dominó de ${quien}`,
    cierre: 'Cierre',
    ganaPeor: (fin: string, quien: string, puntos: number) =>
      `Gana-pierde (${fin}): gana ${quien}, que se quedó con más puntos, y suma ${puntos === 1 ? '1 punto' : `${puntos} puntos`}`,
    peorEmpatado: (fin: string) => `Gana-pierde (${fin}): empatan los que más tienen y nadie suma`,
    capicua: '¡Capicúa! Los puntos valen el doble',
    debesPonerRobada: 'La ficha que has robado casa: ponla',
    haceN: (n: number) => (n === 1 ? 'Hace 1 punto' : `Hace ${n} puntos`),
    duranteMano: 'Durante la mano',
    alFinal: 'Al final',
    sinFichas: 'Ninguna',
    siguienteMano: 'Siguiente mano',
    clasificacion: 'Puntos',
  },

  matador: {
    tuTurno: (n: number) => `Tu turno: pon una ficha que sume ${n} con un extremo`,
    eligePuesta: 'Elige dónde y cómo la pones',
    debesRobar: (n: number) => `Ninguna ficha suma ${n}: roba del pozo`,
    debesPasar: (n: number) => `Ninguna ficha suma ${n} y no se puede robar: pasa`,
    juntoDeja: (lado: string, extremo: number, abierto: number) =>
      lado === 'izq'
        ? `◀ Junto al ${extremo}, deja el ${abierto}`
        : `Junto al ${extremo}, deja el ${abierto} ▶`,
    poneMatadora: (quien: string, f: string, abierto: number) =>
      `${quien} pone la matadora ${f} y deja el ${abierto}`,
    fichaMatadora: (f: string) => `Ficha ${f.replace('-', ' y ')}, matadora`,
  },

  trenMexicano: {
    mexicano: 'Tren mexicano',
    tuTren: 'Tu tren',
    trenDe: (q: string) => `Tren de ${q}`,
    enMexicano: 'en el tren mexicano',
    enSuTren: 'en su tren',
    enTuTren: 'en tu tren',
    enTrenDe: (q: string) => `en el tren de ${q}`,
    tuTurno: 'Tu turno: pon una ficha en tu tren, en el mexicano o en uno abierto',
    eligeTren: 'Elige en qué tren la pones',
    debesRobar: 'No tienes ficha que case: roba del pozo',
    debesPasar: 'No puedes poner: pasa y tu tren queda abierto',
    cubreTu: (f: string) => `Tu turno: cubre el ${f}`,
    hayQueCubrir: (f: string) => `Hay que cubrir el ${f}`,
    pone: (q: string, f: string, donde: string) => `${q} pone el ${f} ${donde}`,
    pasa: (q: string) => `${q} pasa y deja su tren abierto`,
    estacion: (n: number) => `Estación: el doble ${n}`,
    manoDe: (k: number, t: number) => `Mano ${k} de ${t}`,
    trenes: 'Los trenes',
    filaTren: (t: string, n: number, extremo: number, abierto: boolean) =>
      `${t}: ${n === 1 ? '1 ficha' : `${n} fichas`}, extremo ${extremo}${abierto ? ', abierto' : ''}`,
    abierto: 'Abierto: cualquiera puede poner en él',
    sale: (n: number) => `Sale del ${n}`,
    dominoTuyo: '¡Dominó! Te quedas sin fichas',
    dominoDe: (q: string) => `Dominó de ${q}: se queda sin fichas`,
    cierre: 'Nadie puede poner: se cierra la mano',
    finMano: (k: number, t: number) => `Fin de la mano ${k} de ${t}`,
  },

  garrafina: {
    tuBrazo: 'Tu brazo',
    brazoDe: (q: string) => `Brazo de ${q}`,
    enSuBrazo: 'en su brazo',
    enTuBrazo: 'en tu brazo',
    enBrazoDe: (q: string) => `en el brazo de ${q}`,
    tuTurno: 'Tu turno: pon una ficha en tu brazo',
    tuTurnoVecino: 'Tu turno: pon en tu brazo o en el brazo libre de tu vecino',
    puedesPasar: 'Solo puedes poner en el brazo libre de tu vecino: pon o pasa',
    debesPasar: 'No puedes poner en tu brazo: pasa y tu brazo queda libre',
    sales: 'Sales tú: toca el doble con el que sales',
    eligeBrazo: 'Elige en qué brazo la pones',
    trueque:
      'Puedes cambiar tus fichas por el montón: si cambias y no ganas la mano, vale el doble',
    cambiar: 'Cambiar por el montón',
    quedarse: 'Quedarme',
    sale: (q: string, f: string) => `${q} sale con el ${f}`,
    pone: (q: string, f: string, donde: string) => `${q} pone el ${f} ${donde}`,
    pasa: (q: string) => `${q} pasa y deja su brazo libre`,
    cambia: (q: string) => `${q} cambia sus fichas por el montón`,
    seQueda: (q: string) => `${q} se queda con sus fichas`,
    centro: (n: number) => `Centro: el doble ${n}`,
    sinSalir: 'Aún no ha salido nadie',
    brazos: 'Los brazos',
    filaBrazo: (b: string, n: number, extremo: number, libre: boolean) =>
      `${b}: ${n === 1 ? '1 ficha' : `${n} fichas`}, extremo ${extremo}${libre ? ', libre' : ''}`,
    libre: 'Libre: el jugador de su derecha puede poner en él',
    vacio: (n: number) => `Sale del ${n}`,
    monton: (n: number) => `Montón: ${n}`,
    aPuntos: (p: number) => `A ${p}`,
    dominoTuyo: '¡Dominó! Ganas la mano',
    dominoDe: (q: string) => `Dominó de ${q}: gana la mano`,
    cierreGana: (q: string) => `Cruz cerrada: gana ${q}, con menos puntos`,
    cierreGanas: 'Cruz cerrada: ganas tú, con menos puntos',
    cierreEmpate: 'Cruz cerrada con empate: nadie suma',
    doble: (q: string) => `${q} cambió y no ganó: la mano vale el doble`,
    dobleTuyo: 'Cambiaste y no ganaste: la mano vale el doble',
    puntosMano: (p: number) => `La mano vale ${p === 1 ? '1 punto' : `${p} puntos`}`,
    finMano: (k: number) => `Fin de la mano ${k}`,
  },

  poquerDados: {
    /** La figura de cada cara, del 1 (el 9) al 6 (el as). */
    figuras: ['9', '10', 'J', 'Q', 'K', 'A'],
    jugadas: {
      nada: 'Nada',
      pareja: 'Pareja',
      doblePareja: 'Doble pareja',
      trio: 'Trío',
      full: 'Full',
      escalera: 'Escalera',
      poker: 'Póquer',
      repoker: 'Repóquer',
    } as Record<string, string>,
    /** Una jugada con sus figuras: «Trío de K», «Full de A y 9»… */
    jugada: (j: string, a: string, b: string) =>
      ({
        nada: `Nada, al ${a}`,
        pareja: `Pareja de ${a}`,
        doblePareja: `Doble pareja de ${a} y ${b}`,
        trio: `Trío de ${a}`,
        full: `Full de ${a} y ${b}`,
        escalera: `Escalera al ${a}`,
        poker: `Póquer de ${a}`,
        repoker: `Repóquer de ${a}`,
      })[j] ?? j,
    tuTurno: 'Tu turno: tira los cinco dados',
    guarda: 'Toca los dados que guardas y vuelve a tirar, o plántate',
    tuTurnoDesempate: 'Desempate: tira los cinco dados una vez',
    turnoDe: (q: string) => `Turno de ${q}`,
    tirarPrimera: 'Tirar los dados',
    quedan: (n: number) => `Tirar (${n === 1 ? 'queda 1' : `quedan ${n}`})`,
    plantarse: 'Plantarse',
    abre: (q: string) => `Abre ${q}`,
    abresTu: 'Abres tú',
    limite: (n: number) => (n === 1 ? 'Una tirada' : `Hasta ${n} tiradas`),
    aRondas: (n: number) => `A ${n} rondas`,
    ronda: (k: number) => `Ronda ${k}`,
    desempate: (quienes: string) => `Desempate entre ${quienes}: una tirada cada uno`,
    y: ' y ',
    tira: (q: string) => `${q} tira los dados`,
    sePlanta: (q: string, j: string) => `${q} se planta con ${j}`,
    termina: (q: string, j: string) => `${q} termina con ${j}`,
    tuJugada: (j: string) => `Tienes ${j}`,
    jugadores: 'La ronda',
    sinJugar: 'Sin tirar',
    vaGanando: 'Va ganando',
    dado: (figura: string, guardado: boolean) =>
      `Dado${figura ? `: ${figura}` : ' sin tirar'}${guardado ? ', guardado' : ''}`,
    finRonda: (k: number) => `Fin de la ronda ${k}`,
    ganasRonda: '¡Ganas la ronda!',
    ganaRonda: (q: string) => `${q} gana la ronda`,
    trasDesempate: 'tras el desempate',
    vuelta: 'Ronda',
    vueltaDesempate: (k: number) => (k === 1 ? 'Desempate' : `Desempate ${k}`),
    siguienteRonda: 'Siguiente ronda',
    clasificacion: 'Rondas ganadas',
    rondasN: (n: number) => (n === 1 ? '1 ronda' : `${n} rondas`),
  },

  dudo: {
    /** Cada número en plural y en singular, del 1 (el as) al 6. */
    numeros: ['ases', 'doses', 'treses', 'cuatros', 'cincos', 'seises'],
    numero: ['as', 'dos', 'tres', 'cuatro', 'cinco', 'seis'],
    /** Una apuesta: «5 cuatros», «1 as». */
    apuesta: (cantidad: number, cara: number) =>
      `${cantidad} ${(cantidad === 1 ? ['as', 'dos', 'tres', 'cuatro', 'cinco', 'seis'] : ['ases', 'doses', 'treses', 'cuatros', 'cincos', 'seises'])[cara - 1] ?? ''}`,
    tuTurnoAbres: 'Tu turno: abre la ronda con una apuesta',
    tuTurno: 'Tu turno: sube la apuesta o duda',
    tuTurnoCalzar: 'Tu turno: sube la apuesta, duda o calza',
    turnoDe: (q: string) => `Turno de ${q}`,
    ronda: (k: number) => `Ronda ${k}`,
    enLaMesa: (n: number) => `${n} dados en la mesa`,
    abre: (q: string) => `Abre ${q}`,
    abresTu: 'Abres tú',
    palafico: (q: string) =>
      `Ronda palafico de ${q}: los ases no son comodín y nadie cambia de número`,
    palaficoTuyo:
      'Tu ronda palafico: puedes abrir con ases, no son comodín y nadie cambia de número',
    jugadores: 'Los jugadores',
    dadosN: (n: number) => (n === 1 ? '1 dado' : `${n} dados`),
    fuera: 'Fuera',
    apuestaActual: 'Apuesta en curso',
    sinApuesta: 'Aún no hay apuesta',
    apuestaDe: (a: string, q: string) => `${a}, de ${q}`,
    apuestasRonda: 'Apuestas de la ronda',
    tusDados: 'Tus dados',
    dado: (numero: string) => `Dado: ${numero}`,
    selector: 'Tu apuesta',
    cantidad: 'Cantidad',
    menos: 'Uno menos',
    mas: 'Uno más',
    aNumero: (numeros: string) => `Apostar a ${numeros}`,
    apostar: (a: string) => `Apostar ${a}`,
    dudar: '¡Dudo!',
    calzar: 'Calzo',
    apuestaRival: (q: string, a: string) => `${q} apuesta ${a}`,
    duda: (q: string) => `${q} duda`,
    calza: (q: string) => `${q} calza`,
    finRonda: (k: number) => `Fin de la ronda ${k}`,
    dudaDe: (q: string, a: string, de: string) => `${q} duda de ${a}, la apuesta de ${de}`,
    dudasDe: (a: string, de: string) => `Dudas de ${a}, la apuesta de ${de}`,
    calzaA: (q: string, a: string, de: string) => `${q} calza ${a}, la apuesta de ${de}`,
    calzasA: (a: string, de: string) => `Calzas ${a}, la apuesta de ${de}`,
    hay: (a: string) => `Había ${a}`,
    noHay: 'No había ninguno',
    conAses: 'contando los ases',
    sinAses: 'sin contar los ases',
    pierdeDado: (q: string) => `${q} pierde un dado`,
    pierdesDado: 'Pierdes un dado',
    aciertaCalzar: (q: string) => `${q} acierta y recupera un dado`,
    aciertasCalzar: 'Aciertas y recuperas un dado',
    quedaFuera: (q: string) => `${q} se queda fuera`,
    quedasFuera: 'Te quedas fuera',
    siguienteRonda: 'Siguiente ronda',
    clasificacion: 'Clasificación',
  },

  farkle: {
    numero: (n: number) => milesFarkle(n, '.'),
    puntos: (n: number) => `${milesFarkle(n, '.')} puntos`,
    aMeta: (m: number) => `Partida a ${milesFarkle(m, '.')}`,
    conRobar: 'Con bote',
    marcador: 'Marcador',
    sinEntrar: 'sin entrar',
    farklesN: (n: number) => (n === 1 ? '1 farkle' : `${n} farkles`),
    apartados: 'Apartados en el turno',
    puntosTurno: (n: number) => `Turno: ${milesFarkle(n, '.')}`,
    tirada: 'La tirada',
    dado: (valor: number, elegido: boolean) => `Dado: ${valor}${elegido ? ', elegido' : ''}`,
    tuTurnoTirar: 'Tu turno: tira los seis dados',
    tuTurnoElegir: 'Tu turno: toca los dados que apartas',
    turnoDe: (q: string) => `Turno de ${q}`,
    elige: 'Elige al menos un dado que puntúe',
    noPuntua: 'Algún dado elegido no puntúa',
    eleccion: (n: number) => `Lo elegido vale ${milesFarkle(n, '.')}`,
    faltaEntrada: 'Para plantarte por primera vez necesitas 500 en el turno',
    tirar: (n: number) => (n === 1 ? 'Tirar 1 dado' : `Tirar ${n} dados`),
    plantarse: (n: number) => `Plantarse (+${milesFarkle(n, '.')})`,
    planta: (q: string, n: number) => `${q} se planta y apunta ${milesFarkle(n, '.')}`,
    plantas: (n: number) => `Te plantas y apuntas ${milesFarkle(n, '.')}`,
    farkle: (q: string, n: number) =>
      n > 0
        ? `¡Farkle! ${q} pierde los ${milesFarkle(n, '.')} del turno`
        : `¡Farkle! ${q} no apunta nada`,
    farkleTuyo: (n: number) =>
      n > 0 ? `¡Farkle! Pierdes los ${milesFarkle(n, '.')} del turno` : '¡Farkle! No apuntas nada',
    penalizacion: (q: string) => `Tres farkles seguidos: ${q} pierde 1.000 puntos`,
    penalizacionTuya: 'Tres farkles seguidos: pierdes 1.000 puntos',
    boteDe: (q: string, n: number) =>
      `Si la primera tirada de ${q} puntúa, se queda con esos ${milesFarkle(n, '.')}`,
    boteTuyo: (n: number) =>
      `Si tu primera tirada puntúa, te quedas con esos ${milesFarkle(n, '.')}`,
    cobra: (q: string, n: number) => `${q} se queda con los ${milesFarkle(n, '.')} del bote`,
    cobras: (n: number) => `Te quedas con los ${milesFarkle(n, '.')} del bote`,
    dadosCalientes: '¡Todos los dados puntuaron! Se vuelven a tirar los seis',
    clasificacion: 'Puntos',
  },

  cerdo: {
    aMeta: (m: number) => `Partida a ${m}`,
    conDosDados: 'Con dos dados',
    marcador: 'Marcador',
    enMeta: 'en la meta',
    turnoActual: 'El turno',
    puntosTurno: (n: number) => `Turno: ${n}`,
    tendria: (n: number) => `Plantándose: ${n}`,
    tirada: 'La tirada',
    dado: (valor: number) => `Dado: ${valor}`,
    tuTurnoTirar: 'Tu turno: empieza tirando',
    tuTurnoSeguir: 'Tu turno: sigue tirando o plántate',
    turnoDe: (q: string) => `Turno de ${q}`,
    tirar: 'Tirar',
    plantarse: (n: number) => `Plantarse (+${n})`,
    planta: (q: string, n: number) => `${q} se planta y apunta ${n}`,
    plantas: (n: number) => `Te plantas y apuntas ${n}`,
    uno: (q: string, n: number) =>
      n > 0 ? `¡Un 1! ${q} pierde los ${n} del turno` : `¡Un 1! ${q} no apunta nada`,
    unoTuyo: (n: number) =>
      n > 0 ? `¡Un 1! Pierdes los ${n} del turno` : '¡Un 1! No apuntas nada',
    dosUnos: (q: string) => `¡Dos unos! ${q} se queda a 0`,
    dosUnosTuyo: '¡Dos unos! Te quedas a 0',
    ultimaRonda: (q: string) =>
      `${q} llegó a la meta: los que faltan en la ronda juegan su último turno`,
    ultimaRondaTuya: 'Llegaste a la meta: los que faltan en la ronda juegan su último turno',
    puntos: (n: number) => `${n} puntos`,
    clasificacion: 'Puntos',
  },

  cuatroEnRaya: {
    tablero: 'Tablero del 4 en raya',
    /** El color de las fichas de cada asiento. */
    colores: ['rojas', 'amarillas'],
    fichaColor: (asiento: number) => `ficha ${asiento === 0 ? 'roja' : 'amarilla'}`,
    casilla: (columna: number, fila: number, contenido: string) =>
      `Columna ${columna}, fila ${fila}: ${contenido}`,
    vacia: 'vacía',
    tuTurno: 'Tu turno: toca una columna para soltar tu ficha',
    turnoDe: (quien: string) => `Turno de ${quien}`,
    juega: (quien: string, columna: number) => `${quien} suelta su ficha en la columna ${columna}`,
    rondas: 'Rondas',
    aRondas: (n: number) => (n === 1 ? 'A una ronda' : `A ${n} rondas ganadas`),
    finRonda: (n: number) => `Fin de la ronda ${n}`,
    ganaRonda: (quien: string, yo: boolean) => (yo ? 'Ganas la ronda' : `${quien} gana la ronda`),
    tablas: 'Tablas: el tablero se ha llenado sin ninguna línea.',
    siguienteRonda: 'Siguiente ronda',
    clasificacion: 'Rondas ganadas',
    rondasN: (n: number) => (n === 1 ? '1 ronda' : `${n} rondas`),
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
    /** Los nombres del bando que cumple o no: «Ana y Luis». */
    juntar: (nombres: readonly string[]) => nombres.join(' y '),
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
    faseRobarParaTirar: 'Roba del mazo, o toma el montón para tirar',
    faseTirar: 'Baja 40 puntos para tirar, o elige una carta para descartar',
    debeTirar: 'Has tomado el montón: tira usando esa carta',
    ponObligada: 'Pon en la mesa la carta que has tomado del montón',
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
    ganaJuego: (lado: string) => `${lado}: ¡juego ganado!`,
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
    cogerPozo: 'Tomar el pozo',
    acabar: 'Acabar la mano',
    bajar: 'Bajar',
    descartar: 'Descartar',
    deshacer: 'Deshacer',
    limpiar: 'Quitar selección',
    faseRobar: 'Tu turno: roba del mazo',
    faseRobarPozo: 'Tu turno: roba, o marca las cartas para tomar el pozo',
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
      cuantas === 1 ? `Tomar ${carta}` : `Tomar desde ${carta} (${cuantas} cartas)`,
    mesa: 'Combinaciones de la mesa',
    sinCombinaciones: 'Aún no hay combinaciones en la mesa',
    faseRobar: 'Roba del mazo o toma del descarte',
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
      n === 1 ? `${quien} toma la carta del descarte` : `${quien} toma ${n} cartas del descarte`,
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
    fasePrimera: 'Toma la carta del descarte o pasa',
    faseRobarMazo: 'Roba una carta del mazo',
    pasar: 'Pasar',
    gin: '¡Gin!',
    pasa: (quien: string) => `${quien} pasa`,
    coge: (quien: string, carta: string) => `${quien} toma ${carta} del descarte`,
    cogidas: 'Tomó del descarte:',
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
    /** Los juegos de cada jugador en el Mus de 2 o de 3, empezando por los tuyos. */
    juegosLista: (valores: readonly number[]) => `Juegos ${valores.join(' – ')}`,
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
      noQuerido: (n: number, quien: string) =>
        quien === 'Tú' ? `No quiso: ${n} para ti` : `No quiso: ${n} para ${quien}`,
      ordago: 'Órdago querido',
      sinApuesta: (quien: string) => (quien === 'Tú' ? 'Solo tú' : `Solo ${quien}`),
      noSeJuega: 'Nadie tiene',
    },
    envite: (quien: string, n: number) =>
      quien === 'Tú' ? `Envite tuyo: ${n}` : `Envite de ${quien}: ${n}`,
    enviteOrdago: (quien: string) => (quien === 'Tú' ? 'Órdago tuyo' : `Órdago de ${quien}`),
    /** Quien dijo «no quiero» en el lance del Mus de 2 o de 3 y ya no juega por él. */
    seRetira: 'Se retira',
    tienen: (quienes: string) => `Tienen: ${quienes}`,
    nadie: 'nadie',
    dice: (quien: string, que: string) => (quien === 'Tú' ? `Dices: ${que}` : `${quien}: ${que}`),
    conteo: (n: number) => `Conteo de la mano ${n}`,
    porOrdago: (lance: string) => `La mano terminó con un órdago a ${lance}.`,
    lance: 'Lance',
    gana: 'Gana',
    ganaJuego: (quien: string) =>
      quien === 'Tu pareja' ? '¡Tu pareja gana el juego!' : 'Los rivales ganan el juego',
    ganaJuegoJugador: (quien: string) =>
      quien === 'Tú' ? '¡Ganas el juego!' : `${quien} gana el juego`,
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
    /** Los errores del servidor de salas, por su código (`CodigoError` del protocolo). */
    errores: {
      'mensaje-invalido': 'Mensaje no válido',
      'juego-desconocido': 'Ese juego no se puede jugar en red',
      'config-invalida': 'Las opciones del juego no son válidas',
      'sin-sala': 'No hay ninguna sala con ese código',
      'sala-llena': 'La sala está llena',
      empezada: 'La partida ya ha empezado',
      'no-empezada': 'La partida aún no ha empezado',
      'no-en-sala': 'No estás en ninguna sala',
      'ya-en-sala': 'Ya estás en una sala',
      'no-anfitrion': 'Solo el anfitrión puede hacerlo',
      'asiento-ocupado': 'Ese asiento no está libre',
      testigo: 'No se puede volver a esa sala',
      'accion-ilegal': 'Esa jugada no está permitida',
      desfase: 'La partida ha cambiado: vuelve a intentarlo',
      'servidor-lleno': 'El servidor está lleno: inténtalo más tarde',
      'demasiadas-salas': 'Ya tienes demasiadas salas abiertas: cierra alguna antes de crear otra',
      'demasiados-mensajes': 'Demasiados mensajes',
      'sin-fin-anticipado': 'Esta partida no se puede terminar antes',
      'votacion-abierta': 'Ya hay una votación abierta para terminar',
      'espera-para-proponer': 'Espera un poco antes de volver a proponer terminar',
      'sin-votacion': 'No hay ninguna votación abierta',
      'vestibulo-lleno': 'Hay demasiados jugadores en la lista: inténtalo más tarde',
      'no-en-vestibulo': 'No estás en la lista de jugadores',
      'jugador-no-disponible': 'Ese jugador ya no está disponible',
      'demasiados-avisos': 'Has mandado demasiadas invitaciones: espera un minuto',
      'aviso-pendiente': 'Ya le has mandado una invitación: espera su respuesta',
      'sin-aviso': 'Esa invitación ya no vale',
      'nombre-no-permitido': 'Ese nombre no está permitido: elige otro',
    } satisfies Record<CodigoError, string>,
    titulo: 'Jugar en red',
    /** Aviso en el navegador de un Android: abrir la app, o Google Play si no está instalada. */
    app: {
      aviso: 'Juega mejor con la app de Android.',
      abrir: 'Abrir en la app',
      cerrar: 'Cerrar el aviso',
    },
    nombre: 'Tu nombre',
    servidor: 'Servidor',
    servidorDesc: 'La dirección del servidor de salas (por ejemplo ws://192.168.1.20:8787).',
    servidorInseguro:
      'En la app solo se pueden usar servidores seguros, que empiezan por wss://. Para jugar con un servidor de tu red local (ws://), abre el juego en el navegador.',
    crear: 'Crear sala',
    crearDesc: 'Elige el juego y sus opciones; los demás entrarán con el código.',
    /** En la web no se crean salas: se ofrece la app. */
    crearEnApp: 'Para crear una sala, descarga la app.',
    descargarApp: 'Descarga la app en Google Play',
    unirse: 'Unirse',
    codigo: 'Código de la sala',
    entrar: 'Entrar',
    elegirJuego: 'Elige el juego',
    /** La sala que empieza sola y las partidas abiertas (change salas-abiertas). */
    empiezaEn: 'Empieza en',
    invitarJugadores: 'Invitar jugadores',
    tuSala: {
      titulo: (juego: string, codigo: string) => `Tu sala: ${juego} · ${codigo}`,
      dentro: 'Esperando dentro:',
      faltan: (n: number) => (n === 1 ? 'Falta 1 jugador' : `Faltan ${n} jugadores`),
      volver: 'Volver a la sala',
    },
    abiertas: {
      titulo: 'Partidas abiertas',
      vacio: 'Ahora no hay ninguna partida esperando jugadores.',
      de: (anfitrion: string) => `de ${anfitrion}`,
      faltan: (n: number) => (n === 1 ? 'Falta 1' : `Faltan ${n}`),
      unirme: 'Unirme',
      sinNombre: 'Escribe tu nombre para unirte.',
    },
    /** La lista de jugadores de «Jugar en red» (change jugadores-conectados). */
    conectados: {
      titulo: 'Jugadores conectados',
      vacio: 'Ahora no hay nadie más. Quédate en esta pantalla y aparecerá quien entre.',
      sinNombre: 'Escribe tu nombre para aparecer en la lista y ver a los demás.',
      aparecer: 'Aparecer en la lista',
      aparecerDesc: 'Los demás ven tu nombre y si juegas desde la app o la web.',
      tu: 'tú',
      app: 'App',
      web: 'Web',
      avisando: 'con un aviso',
      invitar: 'Invitar',
      pedir: 'Pedir partida',
      silenciar: (nombre: string) => `Silenciar a ${nombre}`,
      silenciados: (n: number) => `Silenciados (${n})`,
      quitarSilencio: 'Quitar',
      elegirInvitar: (nombre: string) => `¿A qué quieres jugar con ${nombre}?`,
      esperando: (nombre: string, juego: string) => `Esperando a que ${nombre} acepte la ${juego}…`,
      acepto: (nombre: string) => `${nombre} ha aceptado`,
      rechazo: (nombre: string) => `${nombre} no ha aceptado`,
      teInvita: (nombre: string, juego: string) => `${nombre} te invita a jugar a ${juego}`,
      quiereJugar: (nombre: string, juego: string) => `${nombre} quiere jugar a ${juego}`,
      aceptar: 'Aceptar',
      rechazar: 'Rechazar',
      quedan: (s: number) => `${s} s`,
    },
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
    propias: (parejas: boolean) =>
      parejas ? 'Las combinaciones de tu bando' : 'Tus combinaciones',
    ajenas: (parejas: boolean) => (parejas ? 'Combinaciones rivales' : 'Combinaciones del rival'),
    sinCombinaciones: 'Ninguna todavía',
    conocidas: 'Se llevó del montón:',
    barbele: 'Barbelé',
    barbeleDesc: 'Su primera bajada de la mano tiene que sumar 70 o más.',
    avisoBarbele: (puntos: number) =>
      `Estás en barbelé y tu bajada suma ${puntos}: si descartas ahora, las cartas vuelven a tu mano y tu bando pierde 50 puntos.`,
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
    penalizadosCabron: (
      quienes: readonly string[],
      motivo: 'sinBazas' | 'masDeCien' | 'enMedio',
    ) => {
      if (quienes.length === 0) return 'Nadie se lleva la penalización';
      const tu = quienes.length === 1 && quienes[0] === 'Tú';
      const uno = quienes.length === 1;
      const lista = quienes.join(' y ');
      if (motivo === 'sinBazas') {
        if (tu) return 'No has hecho ninguna baza: te llevas la penalización';
        return uno
          ? `${lista} no ha hecho ninguna baza: se lleva la penalización`
          : `${lista} no han hecho ninguna baza: se llevan la penalización`;
      }
      if (motivo === 'masDeCien') {
        if (tu) return 'Pasas de 100 tantos: te llevas la penalización';
        return uno
          ? `${lista} pasa de 100 tantos: se lleva la penalización`
          : `${lista} pasan de 100 tantos: se llevan la penalización`;
      }
      if (tu) return 'Te quedas en medio: te llevas la penalización';
      return uno
        ? `${lista} se queda en medio: se lleva la penalización`
        : `${lista} se quedan en medio: se llevan la penalización`;
    },
    bazasCortas: (n: number) => (n === 1 ? '1 baza' : `${n} bazas`),
    bazasCol: 'Bazas',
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

  errores: {
    noSePudoEmpezar: 'No se pudo empezar la partida con esas opciones.',
  },

  /** Las manos del póker por su categoría en el motor, de menor a mayor. */
  manosPoker: {
    cartaAlta: 'Carta alta',
    pareja: 'Pareja',
    doblePareja: 'Doble pareja',
    trio: 'Trío',
    escalera: 'Escalera',
    color: 'Color',
    full: 'Full',
    poker: 'Póker',
    escaleraColor: 'Escalera de color',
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
    terminadasAntes: 'Terminadas antes',
  },

  fin: {
    victoria: '¡Has ganado!',
    derrota: 'Has perdido',
    empate: 'Empate',
    abandono: 'Partida abandonada',
    anticipada: 'Partida terminada antes de tiempo',
    anticipadaExplica: 'Se decidió con las manos ya terminadas.',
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
  ayuda: AYUDA,

  /** Modo asistido (spec modo-asistido). */
  asistente: ASISTENTE,

  /** Trucos de magia (change trucos-magia). */
  magia: MAGIA,
} as const;

export type TextosEs = typeof ES;
