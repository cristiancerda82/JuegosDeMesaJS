import type { Textos } from '../../textos';

/** Un número con separador de miles: «10.000». */
const milesFarkle = (n: number, separador: string) =>
  String(n).replace(/\B(?=(\d{3})+(?!\d))/g, separador);

/** English: menu, options and the common game screen. */
export const INTERFAZ = {
  app: { titulo: 'Card Games', subtitulo: 'Card games to play anywhere' },

  reglas: {
    indiceTitulo: 'Rules of every game',
    indiceDescripcion:
      'How to play more than a hundred card, board and dice games: the full rules, with examples, and a game against the computer in your browser.',
    jugarAhora: 'Play now',
    descargarApp: 'Get it on Google Play',
    verEnLaWeb: 'Read the rules on the web',
    todasLasReglas: 'All the rules',
    otrosDeLaFamilia: 'Other games in this family',
    idiomas: 'Language',
    inicio: 'Home',
  },

  pwa: {
    versionNueva: 'A new version is available',
    actualizar: 'Update',
    instalar: 'Install',
    instalarDesc: 'Install the app to open it from your home screen, even offline.',
    instalarIOS: 'To install it on iPhone or iPad: tap Share and then “Add to Home Screen”.',
  },

  menu: {
    elegir: 'Choose a game',
    klondike: 'Klondike',
    klondikeDesc: 'The classic solitaire with a French deck.',
    freecell: 'FreeCell',
    freecellDesc: 'Solitaire with 4 free cells and every card face up.',
    spider: 'Spider',
    piramide: 'Pyramid',
    golf: 'Golf',
    tripeaks: 'TriPeaks',
    yukon: 'Yukon',
    canfield: 'Canfield',
    cuarentaLadrones: 'Forty Thieves',
    belleLucie: 'La Belle Lucie',
    belleLucieDesc:
      'Solitaire with 18 fans and every card face up: build the suits up from Ace to King with two redeals and a merci.',
    scorpion: 'Scorpion',
    scorpionDesc:
      'One-deck solitaire: move any card, with those on top of it, onto the next card of its suit, and build the four sequences.',
    cuarentaLadronesDesc:
      'Two-deck solitaire: ten columns built down by suit, eight foundations and a single pass through the stock.',
    canfieldDesc:
      'Solitaire with a reserve: the foundations start at a random rank and wrap around.',
    yukonDesc:
      'Solitaire without a stock: move groups even if they are not in order and build up the four suits.',
    tripeaksDesc:
      'Solitaire: clear three peaks by playing a card one higher or lower, and chain streaks.',
    golfDesc:
      'Solitaire: move cards one higher or lower onto the discard pile and empty the 7 columns.',
    piramideDesc: 'Solitaire: remove pairs of cards that add up to 13 until the pyramid is gone.',
    spiderDesc: 'Two-deck solitaire: build sequences from King to Ace in the same suit.',
    brisca: 'Brisca',
    briscaDesc: 'Tricks with the Spanish deck, against the computer.',
    tute: 'Tute',
    tuteDesc: 'Tricks, declarations of 20 and 40 and the tute, with the Spanish deck.',
    escoba: 'Escoba',
    escobaDesc: 'Capture cards from the table that add up to 15 and sweep the table.',
    chinchon: 'Chinchón',
    chinchonDesc: 'Draw, discard and build runs and sets to go out before anyone else.',
    guinote: 'Guiñote',
    guinoteDesc:
      'Tricks, declarations with King and Jack, and following suit, in games to 101. In the arrastrado mode, 3 to 5 players, each on their own.',
    corazones: 'Hearts',
    corazonesDesc: 'Tricks with the French deck: avoid the hearts and the Queen of spades.',
    burro: 'Donkey',
    burroDesc: 'Collect four of a kind by passing cards, and don’t be the last to notice.',
    burroBazas: 'Burro de Bazas',
    manilla: 'Manilla',
    tuteGanaPierde: 'Tute Win-Lose',
    tuteGanaPierdeDesc:
      'Tute for 3 the other way round: score more than anyone or less than anyone; whoever ends up in the middle loses. With the Tute cabrón option, also for 4.',
    cuarentaYTres: 'Forty-Three',
    cuarentaYTresDesc:
      'Tute for 3 without declarations: the turn-up sets trumps and everyone collects whatever they score above 43.',
    manillaDesc:
      'The mother of Butifarra, in partnerships: the dealer’s last card sets trumps, the 9 is the strongest card and the game is to 40.',
    burroBazasDesc:
      'For 3 to 6, no trumps: follow suit or draw until you can, and don’t be the last one holding cards.',
    cinquillo: 'Cinquillo',
    cinquilloDesc: 'Play your cards in sequences starting from the fives and run out of cards.',
    cuatroSeises: 'Four Sixes',
    cuatroSeisesDesc:
      'For 4 to 8: build sequences from the sixes, pay a chip every time you pass and take the pot if you run out of cards first.',
    cirulla: 'Cirulla',
    cirullaDesc:
      'The Escoba of Liguria: also capture by adding up to 15, sweep the table with an Ace, and score sweeps by showing three equal or low cards.',
    rams: 'Rams',
    ramsDesc:
      'For 3 to 6: decide each hand whether to play, remove a chip per trick and don’t end up with none, or you take five.',
    escaleraCuarenta: 'Escalera a Cuarenta',
    boston: 'Boston',
    crapette: 'Crapette',
    crapetteDesc:
      'Solitaire for two: get your cards onto the foundations before your opponent and load yours onto their crapette.',
    cuatroEnRaya: 'Four in a Row',
    cuatroEnRayaDesc:
      'Drop your discs in turn on an upright board and line up four horizontally, vertically or diagonally before your opponent.',
    trenMexicano: 'Mexican Train',
    trenMexicanoDesc:
      'Double-twelve dominoes for 2 to 8 players: grow your train from the station, use the Mexican train and the open trains, and finish with the fewest points.',
    poquerDados: 'Poker dice',
    poquerDadosDesc:
      'Five dice showing 9, 10, J, Q, K and A, for 2 to 6 players: up to three rolls for the best hand, from a pair to five of a kind, and the first to win the rounds takes the game.',
    dudo: 'Dudo',
    dudoDesc:
      'Five dice under each player’s cup, for 2 to 6: bid how many of a number there are on the whole table, with aces wild, or doubt the last bid. Lose all your dice and you’re out.',
    farkle: 'Farkle',
    farkleDesc:
      'Six dice, for 2 to 6 players: set aside the ones that score, roll the rest again or bank before a roll with no points wipes out your turn. The first to 10,000 wins.',
    cerdo: 'Pig',
    cerdoDesc:
      'One or two dice, for 2 to 6 players: roll as often as you like, adding up what comes up, and bank before a 1 wipes out your turn. When someone reaches 100, the rest of the round take their turn and the highest score wins.',
    garrafina: 'Garrafina',
    garrafinaDesc:
      'Cross dominoes for 3 or 4 players: grow your arm from the centre double, use your neighbour’s free arm, and win the hand to score everyone else’s points.',
    matador: 'Matador',
    matadorDesc:
      'Dominoes by addition: each tile must add up to 7 with the end it touches, and the matadors fit anywhere. Go out or block the game and reach 100.',
    domino: 'Dominoes',
    dominoDesc:
      'Double-six dominoes, in pairs or each for themselves: match the numbers, go out or block the game and reach 100.',
    generala: 'Generala',
    generalaDesc:
      'Five dice and three rolls: keep the ones you need and fill your sheet with straights, full houses, four of a kind and generalas.',
    reversi: 'Reversi',
    reversiDesc:
      'Trap your opponent’s discs between two of yours to flip them: whoever ends with more discs of their colour wins.',
    molino: 'Nine Men’s Morris',
    molinoDesc:
      'Place and move your nine pieces to make three in a row: each mill lets you remove one of your opponent’s pieces.',
    damas: 'Draughts',
    damasDesc:
      'Spanish, international, Brazilian or Russian: capture in chains, which is compulsory, and crown your men into flying kings.',
    backgammon: 'Backgammon',
    backgammonDesc:
      'The classic of dice and checkers: bring your 15 checkers home and bear them off before your opponent, with the cube to double the stakes.',
    plakoto: 'Plakoto',
    plakotoDesc:
      'The Greek backgammon: here you don’t hit, you pin. Trap your opponent’s checkers under yours and look after your mother, the last checker on your starting point.',
    fevga: 'Fevga',
    fevgaDesc:
      'The Greek racing game: no hitting and no pinning, a single checker already holds a point. Each player starts from a corner and both race the same way round, one chasing the other.',
    ajedrez: 'Chess',
    ajedrezDesc:
      'The king of board games: castling, en passant and promotion, with an optional clock, undo against the AI and the game written down.',
    continental: 'Continental',
    continentalDesc:
      'The contract rummy: seven hands, each with its required meld, jokers and buying out of turn. With the Carioca option, the Chilean rules.',
    tamalou: 'Tamalou',
    tamalouDesc:
      'A memory game: four face-down cards you only half know, powers to peek, spy and swap, and the lowest total wins.',
    eleusis: 'Eleusis',
    eleusisDesc:
      'A deduction game: the app thinks of a secret rule about which card may follow which, and you find it out by playing. Fewest cards left wins.',
    giley: 'Giley',
    gileyDesc:
      'The betting game of the Spanish cattle fairs, with Spanish cards: three betting rounds between deals, and the most points in one suit wins.',
    bostonDesc:
      'The whist of the American War of Independence: bid 5 tricks, support a proposal or go alone for 8, with the boston above all.',
    escaleraCuarentaDesc:
      'The two-deck Italian rummy: open with 40 points, add to any meld and don’t go over 101.',
    mus: 'Mus',
    musDesc:
      'In partnerships or with 2 or 3: big, small, pairs and game, with bets and all-in órdagos.',
    pocha: 'Pocha',
    pochaDesc: 'Bid how many tricks you will take each hand and hit it exactly.',
    pinacle: 'Pinacle',
    enRed: 'Play online',
    enRedDesc: 'Create a room or join one with a code to play with your friends.',
    volverSala: 'Back to the room',
    volverSalaDesc: (codigo: string) => `You were in room ${codigo}.`,
    pinacleDesc: 'Two-deck rummy with jokers: take the pile and lay down runs and sets.',
    remigio: 'Remigio',
    remigioDesc: 'Two-deck rummy with jokers: lay down, add to the table and go out in one go.',
    julepe: 'Julepe',
    tomate: 'Tomate',
    pokerChino: 'Chinese Poker',
    omaha: 'Omaha',
    tuteSubastado: 'Auction Tute',
    cuatrola: 'Cuatrola',
    mentiroso: 'Cheat',
    mentirosoDesc: 'For 3 to 6: play cards face down saying what they are, and catch whoever lies.',
    ochoLoco: 'Crazy Eights',
    picas: 'Spades',
    blackjack: 'Blackjack',
    ginRummy: 'Gin Rummy',
    rummy500: 'Rummy 500',
    holdem: 'Texas Hold’em',
    pokerCinco: 'Five-Card Draw',
    culo: 'President',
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
      'The Italian capture classic for two or four (Scopone): take cards from the table by their value, make scopas and win the primiera.',
    tressette: 'Tressette',
    tressetteDesc:
      'The great Italian trick-taking game for four in partnerships: no trumps, the 3 and the 2 rule, and Aces and court cards score.',
    schafkopf: 'Schafkopf',
    schafkopfDesc:
      'The Bavarian classic for four: Queens and Jacks are always trumps; call an Ace for a secret partner or play alone against all three.',
    truco: 'Truco',
    trucoDesc:
      'The Argentine bluffing classic, one-on-one or in partnerships: call envido, truco and vale cuatro, and win to 30.',
    twentyNine: 'Twenty-Nine',
    twentyNineDesc:
      'The great trick-taking game of India, in partnerships: the Jack and the nine rule, and trumps are chosen in secret and don’t count until someone asks.',
    briscolaChiamata: 'Briscola Chiamata',
    handAndFoot: 'Hand and Foot',
    handAndFootDesc:
      'American canasta in partnerships: play your hand first and then your foot, draw two cards and make books of 7 to go out.',
    briscolaChiamataDesc:
      'Italian briscola for 5: the auction winner calls a card, and whoever holds it is their secret partner until it is played.',
    treintaYUno: 'Thirty-One',
    treintaYUnoDesc:
      'For 2 to 6 with just 3 cards: draw and discard to make 31 in one suit, knock in time and don’t be left with the worst hand.',
    conquian: 'Conquian',
    conquianDesc:
      'The Mexican rummy for two: you never draw into your hand; the face-up card is either laid down or passed. Lay down 11 cards to win.',
    tresillo: 'Tresillo',
    tresilloDesc:
      'The great Spanish classic for three: bid entrada, vuelta or solo, and play against the other two with the espadilla, the malilla and the basto.',
    bourre: 'Bourré',
    bourreDesc:
      'The Louisiana classic for five: play or pass, exchange cards, take more tricks than anyone and win the pot, or pay the bourré.',
    rentz: 'Rentz',
    polignac: 'Polignac',
    polignacDesc:
      'The French classic for 3 to 6, no trumps: don’t take the Jacks, above all the Jack of spades, or dare the general and take them all.',
    rentzDesc:
      'The German compendium game for four: each player picks their seven contracts, from avoiding tricks, hearts or Queens to dominoes.',
    sheepshead: 'Sheepshead',
    sheepsheadDesc:
      'The Wisconsin classic for five: pick up the blind, play with the secret partner holding the Jack of diamonds, or win the leaster.',
    tysiacha: 'Thousand',
    tysiachaDesc:
      'The Russian classic for three with 24 cards: bid for the prikup, declare marriages that change trumps and reach 1000.',
    ecarte: 'Écarté',
    ecarteDesc:
      'The French classic for two with 32 cards: propose an exchange or play on, announce the King and take 3 of 5 tricks. To 5 points.',
    pishti: 'Pishti',
    casitaRobada: 'Casita Robada',
    casitaRobadaDesc:
      'The children’s capture game, for 2 to 4: take cards matching yours and steal the others’ houses. Most cards at the end wins.',
    pishtiDesc:
      'The Turkish fishing classic for two or four in partnerships: take the pile with a matching card or a Jack, and make pishti. To 151.',
    cuarenta: 'Cuarenta',
    cuarentaDesc:
      'The game of Ecuador, for two or four in partnerships: capture by rank, sum or sequence, score caídas and limpias, and reach 40.',
    preference: 'Preference',
    preferenceDesc:
      'The great Russian game for three: bid tricks, take the widow and decide whether to whist; the pulka, the mountain and the whists settle the score.',
    fiveHundred: 'Five Hundred',
    fiveHundredDesc:
      'The Australian classic for four in partnerships: contract bidding, a kitty, a joker that is the highest trump, and misère. First to 500 wins.',
    barbu: 'Barbu',
    barbuDesc:
      'Seven games in one for four: each hand the dealer chooses the contract, from avoiding tricks, hearts, Queens or the King of hearts, to winning them with trumps, or dominoes.',
    klaverjas: 'Klaverjas',
    klaverjasDesc:
      'The Dutch classic for four in partnerships with 32 cards: you must trump and overtrump, roem is scored on each trick, and whoever plays and loses goes “nat”.',
    jass: 'Jass',
    jassDesc:
      'Swiss Schieber, for four in partnerships with 36 cards: choose trumps or pass the choice to your partner, with Weis, Stöck and a game to 1,000.',
    piquet: 'Piquet',
    piquetDesc:
      'The great French classic for two: exchange with the talon, declare point, sequences and sets, and twelve tricks without trumps.',
    sueca: 'Sueca',
    suecaDesc:
      'Portuguese, for four in partnerships with 40 cards: the Ace and the 7 are worth almost everything and the side that passes 60 wins.',
    tarot: 'French Tarot',
    tarotDesc:
      'For 3 to 5 with 78 cards, 21 trumps and the Excuse: one player bids a contract against the rest and takes the dog.',
    doppelkopf: 'Doppelkopf',
    doppelkopfDesc:
      'For four with 48 cards and secret partnerships: the Queens of clubs play together, with weddings, solos and Re and Contra announcements.',
    bezique: 'Bezique',
    beziqueDesc:
      'For two with 64 cards: tricks, marriages, fours and the bezique of the Queen of spades and the Jack of diamonds, to 1,000 points.',
    kingsCorner: 'Kings in the Corner',
    kingsCornerDesc:
      'For 2 to 4 players: descending sequences in alternating colours laid out in a cross, with the Kings in the corners. First to run out of cards wins.',
    pesca: 'Go Fish',
    pescaDesc:
      'For 2 to 6 players: ask your opponents for cards and collect sets of four. If they don’t have them, go fish!',
    bridge: 'Bridge',
    bridgeDesc:
      'The great partnership game: bid a contract, play with dummy face up and score games and slams in Chicago.',
    spiteMalice: 'Spite and Malice',
    spiteMaliceDesc:
      'A race for two: empty your pile before your opponent by building sequences from Ace to Queen, with Kings as wild cards.',
    ohHell: 'Oh Hell',
    ohHellDesc:
      'For 3 to 7 players: predict exactly how many tricks you will take in hands that shrink to 1 card and grow again.',
    skat: 'Skat',
    skatDesc:
      'The great German game for three: bid, pick up the Skat and play alone against the other two in a suit, a Grand or a Null.',
    sixtySix: 'Sixty-Six',
    sixtySixDesc:
      'The German classic for two with 24 cards, father of Schnapsen: declare 20 and 40, close the stock, exchange the 9 and reach 66.',
    schnapsen: 'Schnapsen',
    schnapsenDesc:
      'The Austrian classic for two with 20 cards: declare, exchange the Jack, close the stock and reach 66 before your opponent.',
    belote: 'Belote',
    beloteDesc:
      'The French partnership classic with 32 cards: take trumps, where the Jack and the 9 rule, and declare belote. To 501.',
    cribbageDesc:
      'The English classic for two: fifteens, pairs and runs in the play and in the show, up to 121.',
    bigTwoDesc:
      'Play singles, pairs, triples and poker hands that beat those on the table; the 2 is highest. To 50 points.',
    euchreDesc:
      'Partnership tricks with 24 cards: order up trumps, go alone and make the most of the Jacks, which rule. To 10 points.',
    durakDesc:
      'The Russian classic of attack and defence, for 2 to 6: the last one left with cards is the fool.',
    casinoDesc: 'Capture by rank and by sum, build piles and take the 10♦ and the 2♠: game to 21.',
    sevensDesc:
      'Card dominoes, for 3 to 6: build sequences by suit from the sevens; whoever can’t play passes.',
    whistDesc:
      'The English partnership trick-taking classic: the last card dealt sets trumps and the game is best of three.',
    canastaDesc:
      'In partnerships with two decks and jokers: make canastas of seven, take the pile and reach 5,000.',
    culoDesc:
      'For 3 to 6: get rid of your cards by playing higher than the last player, and be the president, not the scum.',
    holdemDesc: 'No-limit poker for 2 to 6: bet, raise or fold, and take all the chips.',
    pokerCincoDesc:
      'Classic poker, for 2 to 6: five hidden cards, bet, exchange the ones you don’t want and bet again.',
    rummy500Desc:
      'For 2 to 4: lay down melds, add to everyone’s and take from the open discard pile. To 500.',
    ginRummyDesc: 'A duel of melds: knock with few loose points or go Gin, and reach 100.',
    blackjackDesc: 'For 1 to 4 against the dealer: get to 21 without going over, double and split.',
    picasDesc:
      'In partnerships: bid with your partner how many tricks you will take; spades are always trumps.',
    ochoLocoDesc: 'For 2 to 5: play cards of the same suit or rank; an 8 changes the suit.',
    cuatrolaDesc: 'Tresillo for 4: play alone or call a King, with espadilla, malilla and basto.',
    tuteSubastadoDesc:
      'For 3 or 4: bid how many points you will make, choose trumps and play alone against the rest.',
    julepeDesc:
      'For 3 to 6: decide whether to play the hand and take two tricks, or pay the julepe.',
    omahaDesc:
      'Hold’em’s cousin: four hole cards, of which you use exactly two with three from the board, and pot-limit betting.',
    pokerChinoDesc:
      'No betting: arrange your 13 cards into three poker hands, each better than the one above, and compare them row by row with each rival.',
    tomateDesc:
      'The grandfather of Julepe: three cards, play or pass, and take at least one trick so you don’t get the tomato.',
    truc: 'Truc',
    trucDesc: 'Envit and truc with three cards: bet, bluff and win two of three tricks.',
    butifarra: 'Butifarra',
    butifarraDesc:
      'Partnership tricks with the manilla: choose trumps, delegate or play butifarra.',
    sieteYMedia: 'Seven and a Half',
    sieteYMediaDesc: 'Draw cards against the dealer and get close to 7.5 without going over.',
    jugar: 'Play',
    retomarTitulo: 'You have an unfinished game',
    retomar: (juego: string) => `Unfinished game of ${juego}.`,
    continuar: 'Continue',
    descartar: 'Discard',
    guardadoInvalido:
      'The saved game could not be recovered (it is from another version or it is damaged) and it was discarded.',
    dorso: 'Card back',
    velocidad: 'Speed of the moves',
    verCartas: 'See all the cards',
    privacidad: 'Privacy',
    idioma: 'Language',
    estadisticas: 'Statistics',
    ajustes: 'Settings',
    cartas: 'Cards',
    familias: {
      solitarios: 'Solitaire',
      bazasPuntos: 'Point-trick games',
      bazasContrato: 'Trick games with contracts or bidding',
      bazasEvitar: 'Trick-avoidance games',
      combinaciones: 'Rummy and melds',
      captura: 'Capture',
      descarte: 'Shedding',
      envite: 'Betting',
      tablero: 'Board games',
      dados: 'Dice',
      magia: 'Magic',
    },
    juegosN: (n: number) => (n === 1 ? '1 game' : `${n} games`),
    trucosN: (n: number) => (n === 1 ? '1 trick' : `${n} tricks`),
    volverFamilias: 'Families',
    buscar: 'Search for a game',
    buscarEjemplo: 'Search for a game…',
    borrarBusqueda: 'Clear the search',
    baraja: 'Deck',
    filtros: { todas: 'All', espanola: 'Spanish', francesa: 'French', otros: 'Other' },
    resultados: (n: number) => (n === 1 ? '1 game found' : `${n} games found`),
    sinResultados: (texto: string) => `No game is called “${texto}”.`,
    favoritos: 'Favourites',
    recientes: 'Recently played',
    anadirFavorito: (juego: string) => `Add ${juego} to favourites`,
    quitarFavorito: (juego: string) => `Remove ${juego} from favourites`,
    favoritosVacio: 'You have no favourites yet. Tap the star ☆ on a game to add it.',
    recientesVacio: 'You haven’t started any games yet.',
    cerrarPanel: 'Close',
  },

  opciones: {
    titulo: (juego: string) => `${juego} options`,
    nivelIA: 'AI level',
    nivel: { facil: 'Easy', normal: 'Normal', dificil: 'Hard' },
    nivelDesc: {
      facil: 'makes frequent mistakes',
      normal: 'plays sensibly',
      dificil: 'thinks through every move',
    },
    empezar: 'Start game',
    volver: 'Back',
    robo: 'Draw',
    robo1: 'One at a time',
    robo3: 'Three at a time',
    construccion: 'Building in the columns',
    construccionColores: 'Alternating colours (Yukon)',
    construccionPalo: 'Same suit (Russian Solitaire)',
    vueltas: 'Passes through the stock',
    ilimitadas: 'Unlimited',
    vueltasN: (n: number) => (n === 0 ? 'None' : n === 1 ? '1 pass' : `${n} passes`),
    jugadores: 'Players',
    dosJugadores: '2 players',
    cuatroParejas: '4 in partnerships',
    enParejas: 'In partnerships (your partner sits opposite)',
    manosJulepe: 'Length',
    manosJulepeN: (n: number) => `${n} hands`,
    pasadas: 'Passes through the stock',
    pasadasN: (n: number | null) => (n === null ? 'No limit' : n === 1 ? '1 pass' : `${n} passes`),
    siempreCuatro: 'Always played with 4, each player on their own.',
    subastadoTresDesc:
      'With 3, each player on their own: 12 cards without the twos, bidding starts at 70 and there is no tute.',
    dosCames: 'Two games of 12 (whoever wins two wins)',
    unaCame: 'One game of 12',
    scopone: '4 in partnerships (Scopone)',
    cuatroJugadores: '4 players in partnerships',
    tresJugadores: '3 players, each for themselves',
    tresBrisca: '3 players, each for themselves (without the 2 of coins)',
    cuatroSinParejas: '4 players, each for themselves',
    cambioMuestra: 'Exchanging the turn-up',
    cambioNo: 'Not allowed',
    cambioLibre: 'With the 7 (or the 2) of trumps',
    cambioTrasBaza: 'Only after winning a trick',
    arrastre: 'Strict play when the stock runs out',
    arrastreDesc: 'You must follow suit, beat the trick and trump if you can’t follow.',
    senasBrisca: 'Signals (only with 4 players)',
    senasBriscaDesc:
      'With signals: you see which scoring trumps your partner holds, or whether they have no trumps.',
    briscaAlReves: 'Upside down',
    briscaAlRevesDesc: 'The hand is won by whoever takes the fewest points.',
    briscaCiegas: 'Blind',
    briscaCiegasDesc:
      'Nobody sees their cards: each player plays one face down without knowing which. No trump exchange, no forced play and no signals.',
    manos: 'Game',
    manosN: (n: number) => (n === 1 ? 'One hand' : `Best of ${n} hands`),
    cambioSiete: 'Exchanging the 7 of trumps (only with 2 players)',
    cambioSieteLibre: 'Whenever you hold it',
    cambioSieteTrasBaza: 'After winning a trick',
    montar: 'Beat your partner (4 players)',
    montarDesc: 'You must beat the trick even if your partner is already winning it.',
    cambioSieteGuinote: 'Exchanging the 7 of trumps',
    paseCorazones: 'Passing cards',
    paseCorazonesDesc: 'Pass 3 cards before each hand (every fourth hand there is no pass).',
    palosSpider: 'Difficulty',
    palosN: (n: number) =>
      n === 1 ? '1 suit (easy)' : n === 2 ? '2 suits (medium)' : '4 suits (hard)',
    repartirConVacias: 'Deal with empty columns',
    repartirConVaciasDesc: 'Allow dealing from the stock even if a column is empty.',
    partidaFreeCell: 'Game',
    partidaAzar: 'Random',
    partidaNumero: 'By number',
    numeroPartida: 'Game number (1 to 32,000)',
    celdas: 'Free cells',
    celdasN: (n: number) => (n === 1 ? '1 cell' : `${n} cells`),
    autoFundacion: 'Help',
    autoFundacionDesc: 'Move cards that are no longer needed to the foundations automatically.',
    manosPartida: 'Length',
    manosPartidaN: (n: number) => (n === 1 ? '1 hand' : `${n} hands`),
    rondasGanar: 'Rounds to win',
    rondasGanarN: (n: number) => (n === 1 ? 'One round' : `${n} rounds won`),
    empieza: 'Who starts',
    empiezaYo: 'Me',
    empiezaIA: 'The AI',
    empiezaAzar: 'Random',
    empiezaAsiento: (n: number) => `Seat ${n}`,
    negras: 'Who plays black',
    servidaGana: 'A natural generala wins',
    servidaGanaDesc: 'Five of a kind on the first roll of a turn wins the game outright.',
    reglasGenerala: 'Rules',
    reglasGeneralaN: { generala: 'Generala', yacht: 'Yacht' } as Record<string, string>,
    volar: 'Fly with three pieces',
    volarDesc: 'With only three pieces left, they can move to any free point.',
    variante: 'Variant',
    damasEspanolas: 'Spanish (8 × 8)',
    damasInternacionales: 'International (10 × 10)',
    damasBrasilenas: 'Brazilian (8 × 8)',
    damasRusas: 'Russian (8 × 8)',
    blancas: 'Who plays white',
    puntosMatch: 'Match length',
    puntosMatchN: (n: number) => (n === 1 ? '1 point (single game)' : `${n} points`),
    cubo: 'Doubling cube',
    salidaBackgammon: 'Start',
    salidaBackgammonN: {
      clasica: 'Classic',
      nackgammon: 'Nackgammon (four checkers back)',
    } as Record<string, string>,
    cuboDesc:
      'Before rolling you can double the stakes; your opponent accepts or gives up the game.',
    reloj: 'Clock',
    relojN: (m: number) => (m === 0 ? 'No clock' : `${m} minutes`),
    varianteAjedrez: 'Variant',
    varianteAjedrezN: { clasico: 'Classic', '960': '960 (random position)' } as Record<
      string,
      string
    >,
    reglas: 'Rules',
    reglasContinental: 'Continental (7 hands)',
    reglasCarioca: 'Carioca (8 rounds of 12 cards)',
    reglasGanaPierde: 'Win-or-lose (for 3)',
    reglasCabron: 'Tute cabrón (for 3 or 4)',
    reglasSencillas: 'Simple (8 rules)',
    reglasTodas: 'All (16 rules)',
    igualarDescartes: 'Match discards',
    igualarDescartesDesc: 'After each discard, you can throw a card of the same number',
    recordarVistas: 'Remember seen cards',
    recordarVistasDesc: 'The cards you already know stay visible, only to you',
    fichasIniciales: 'Chips per player',
    fichasN: (n: number) => `${n} chips`,
    apuestaMaxima: 'Maximum bet',
    apuestaN: (n: number) => `Up to ${n} chips`,
    pagoDoble: 'Natural seven and a half',
    pagoDobleDesc: 'A 7 and a court card as your first two cards pay double.',
    dobleCualquieraDesc: 'With any seven and a half: one made with more cards also pays double.',
    tapadasSieteYMedia: 'Draw face down',
    tapadasSieteYMediaDesc:
      'When you draw, you choose whether the card comes face up or face down: the others don’t know your total.',
    subiendoOhHell: 'Start with 1 card',
    subiendoOhHellDesc:
      'The first hand has 1 card and each one goes up by one to the maximum, where the game ends.',
    cambioBanca: 'The dealer',
    bancaRotar: 'Passes to the next player each hand',
    bancaSieteYMedia: 'Passes to whoever beats it with seven and a half',
    montarArrastreDesc:
      'In the strict play, you must beat the trick even if your partner is already winning it.',
    puntosPartida: 'Game',
    puntosN: (n: number) => `To ${n} points`,
    rondas: 'Rounds',
    ciclos: 'Chicago cycles',
    ciclosN: (n: number) => `${n === 1 ? '1 cycle' : `${n} cycles`} (${4 * n} hands)`,
    rondasN: (n: number) => `${n === 1 ? '1 round' : `${n} rounds`} (${3 * n} hands)`,
    capturaObligatoria: 'Capturing is compulsory',
    capturaObligatoriaDesc: 'If the card you play can make 15, you must capture.',
    escobaInicial: 'Dealer’s sweep',
    vueltaGolf: 'King and Ace',
    vueltaGolfDesc: 'Wrapping around: an Ace goes on a King, and a King on an Ace.',
    escobaInicialDesc:
      'If the 4 cards first dealt to the table add up to 15, they are a sweep for the dealer.',
    viudaTreinta: 'With a widow',
    viudaTreintaDesc:
      'Three face-up cards on the table: on your turn you exchange one or all three, pass or knock.',
    premiosEscoba: 'Bonuses for coins and sevens',
    premiosEscobaDesc: 'The 10 coins are worth 2 points and the 4 sevens 3, instead of 1.',
    modalidadTute: 'Variant (with 2 players)',
    tuteClasico: 'Classic',
    tuteHabanero: 'Habanero: trump on trump while there is stock, no tute, with capote',
    tresArrastrado: '3 players: Tute arrastrado',
    modalidadGuinote: 'Mode',
    guinoteClasico: 'Classic: 2 players, or 4 in partnerships',
    guinoteArrastrado: 'Arrastrado: 3 to 5 players, each on their own',
    jugadoresCadaUno: (n: number) => `${n} players`,
    cambioPinte: 'Exchanging the spare trump card for the 7 (or the 2) in the first trick',
    cambioPinteSi: 'Allowed',
    contrafallo: 'Free discard',
    contrafalloDesc:
      'Without the suit led, if you can’t beat the winning trump you may play any card. It is the arrastrado rule in the books.',
    sobrefallo: 'Free undertrumping',
    sobrefalloDesc:
      'Without the suit led, if you can’t beat the winning trump you may play any card instead of a lower trump.',
    colocarSueltas: 'Lay off loose cards',
    colocarSueltasDesc:
      'When someone goes out, the others lay their unmatched cards on the melds on the table and don’t count them.',
    reenganche: 'Re-entry',
    reengancheDesc:
      'Whoever goes over the limit re-enters once, with the points of the highest player.',
    cartasEspeciales: 'Special cards',
    cartasEspecialesDesc:
      'The 10 reverses direction, the Ace makes the next player draw 2, the 6 draw 1, the 7 skips a turn, and after a 9 whoever can’t play draws and passes.',
    jugadoresN: (n: number) => `${n} players`,
    variantesJulepe: 'Variants',
    bailarlaJulepe: 'Play blind',
    defensaJulepe: 'Pot defence',
    dobleCualquiera: 'Double with any',
    masInfo: (opcion: string) => `More information: ${opcion}`,
    variantesRemigio: 'Variant',
    diezCartasRemigioDesc:
      'Ten cards: two French decks; nobody lays down, you go out with all ten matched and difficult finishes multiply.',
    bailarlaJulepeDesc:
      'Bailarla: the dealer may play without looking at their cards; they collect double per trick and, if they don’t take 2, pay a double julepe.',
    defensaJulepeDesc:
      'Defending the pot: if only one player plays, the dealer defends it with 6 cards and doesn’t pay julepe if they lose.',
    apuestasOmaha: 'Betting',
    limiteBote: 'Pot limit: nobody raises more than the pot',
    sinLimite: 'No limit: up to all your chips',
    naturalesPokerChino: 'Naturals',
    naturalesPokerChinoDesc:
      'Dragon, six pairs, three straights or three flushes win without comparing rows.',
    bacetaTomate: 'The stock hand',
    bacetaMesa: 'For the table: whoever takes it neither collects nor pays',
    bacetaPropia: 'For themselves: whoever takes it plays like anyone else',
    dominoElegidoBarbu: 'Dominoes: choose the rank',
    dominoElegidoBarbuDesc:
      'The dealer who chooses dominoes decides which rank opens the rows, instead of the Jacks.',
    fichasDomino: 'Tiles',
    dobleSeis: 'Double six (28 tiles)',
    dobleNueve: 'Double nine, Cuban dominoes (55 tiles)',
    cincoCadaUno: '5 players, each on their own',
    seisCadaUno: '6 players, each on their own',
    matadorDobleSeis: 'Double six (28 tiles): add up to 7',
    matadorDobleNueve: 'Double nine (55 tiles): add up to 10',
    jugadoresTren: (n: number) => `${n} players`,
    manosTren: 'Game',
    manosTrenCompleta: '13 hands, from double 12 to double blank',
    manosTrenCorta: 'Short: 7 hands, from double 12 to double 6',
    asesComodin: 'Aces wild',
    asesComodinDesc: 'Each ace counts as whichever figure suits its owner best.',
    calzar: 'Call it exact',
    calzarDesc:
      'On your turn you can say the bid is exact: if you’re right you win back a die, and if not you lose one.',
    metaFarkle: 'Target',
    metaFarkleN: (m: number) => `To ${milesFarkle(m, ',')} points`,
    robarFarkle: 'Keep the points',
    robarFarkleDesc:
      'After a farkle, the next player keeps the lost points if their first roll scores.',
    metaCerdo: 'Target',
    metaCerdoN: (m: number) => `To ${m} points`,
    dadosCerdo: 'Dice',
    dadosCerdoN: (n: number) => (n === 1 ? 'One die' : 'Two dice: snake eyes wipe out your score'),
    truequeGarrafina: 'Swap',
    truequeGarrafinaDesc:
      'After the lead, once per hand, a player can swap their tiles for the stock; if whoever swaps doesn’t win the hand, it counts double.',
    roboDomino: 'With no tile that matches',
    roboHastaPoder: 'Draw until you can play',
    roboUna: 'Draw one: play it if it matches, otherwise pass',
    sinRobo: 'Pass without drawing',
    capicua: 'Capicúa',
    capicuaDesc:
      'Going out with a tile that matches both ends, when they are different, scores double.',
    puntuacionDomino: 'Scoring',
    puntuacionesDomino: {
      clasica: 'Classic: count at the end of the hand',
      cinco: 'All Fives: the ends add up to a multiple of 5',
      tresCinco: 'Fives and Threes: points for each 3 and each 5',
      bergen: 'Bergen: both ends the same',
      ganaPierde: 'Win-lose: whoever is left with the most points wins',
    },
    blackLady:
      'With 3, 5 or 6 players (Black Lady) some twos are removed to deal evenly and there is no pass.',
    baraja: 'Deck',
    baraja40: 'Spanish, 40 cards',
    baraja48: 'Spanish, 48 cards (with 8 and 9)',
    comodines: 'Jokers',
    comodinesDesc: 'Play with 2 jokers, which stand for any card.',
    limite: 'Elimination',
    limiteN: (n: number) => `Above ${n} points`,
    limitePolignac: 'End of the game',
    limitePolignacN: (n: number) => `On reaching −${n}`,
    generalPolignac: 'General',
    generalPolignacDesc: 'You may announce that you will take every trick.',
    ordenAntiguoPolignac: 'Old ranking',
    ordenAntiguoPolignacDesc:
      'The Ace ranks below the Jack (K, Q, J, A, 10, 9, 8, 7) and, without the suit led, you must play a Jack: the Jack of spades first.',
    sietesPolignac: 'With 3, 5 or 6 players the 7 of spades and the 7 of clubs are removed.',
    limiteBurroBazas: 'End of the game',
    limiteBurroBazasN: (n: number) => `On reaching ${n} penalties`,
    duracionPocha: 'Length',
    duracionCorta: 'Short: from 1 to 5 cards and back (9 hands)',
    duracionCompleta: 'Full: up to dealing the whole deck and back',
    restriccionRepartidor: 'Dealer’s bid',
    restriccionRepartidorDesc:
      'The dealer may not bid the number that would make the bids add up to as many tricks as there are cards.',
    reyesMus: 'Kings',
    ochoReyes: 'Eight Kings (threes are Kings and twos are Aces)',
    cuatroReyes: 'Four Kings',
    puntosJuegoMus: 'Each game',
    piedrasN: (n: number) => `To ${n} stones`,
    juegosMus: 'Match',
    juegosN: (n: number) => (n === 1 ? 'One game' : `Best of ${n} games`),
    cierreMaximo: 'To go out',
    cierreN: (n: number) =>
      n === 0 ? 'Only with everything matched' : `With one loose card of ${n} or less`,
  },

  partida: {
    menu: 'Menu',
    terminar: 'End game',
    terminarTitulo: 'End the game now?',
    terminarExplica:
      'Whoever is ahead after the finished hands wins; the hand in progress does not count. The game is counted separately in your statistics.',
    terminarGana: (quien: string) => `If you end now, the winner is: ${quien}.`,
    terminarEmpate: 'If you end now, it is a draw.',
    terminarConfirmar: 'End',
    terminarSeguir: 'Keep playing',
    proponerTitulo: 'Propose ending the game?',
    proponerExplica:
      'It only ends if every connected player agrees. Whoever is ahead after the finished hands wins.',
    proponer: 'Propose',
    votacionPropone: (quien: string) =>
      quien === 'You' ? 'You proposed ending the game' : `${quien} proposes ending the game`,
    votacionEsperando: 'Waiting for the others…',
    votacionQuedan: (segundos: number) => `${segundos} s`,
    votacionAceptar: 'Accept',
    votacionRechazar: 'Reject',
    votacionRechazada: 'The game was not ended: play goes on.',
    seguir: 'Continue',
    ultimaBaza: 'Last trick',
    vuelta: 'Earlier plays this round',
    jugadaDe: (nombre: string) => `By ${nombre}`,
    volverABaza: 'Back',
    verBaza: 'See trick',
    bazaEnCurso: 'The current trick',
    cerrarBaza: 'Close',
    tocaParaSeguir: 'Tap the table or press “Continue” to gather the trick',
    movimientos: 'Moves',
    tiempo: 'Time',
    deshacer: 'Undo',
    autocompletar: 'Auto-complete',
    abandonar: 'Give up',
    confirmarAbandono: 'Are you sure you want to give up this game?',
    pista: 'Hint',
    sinPista: 'I can’t see any useful move: try undoing.',
    atasco: 'No moves left.',
    pistasUsadas: (n: number) => (n === 1 ? 'Hints used: 1' : `Hints used: ${n}`),
    mazo: 'Stock',
    reciclar: 'Turn the discard pile back into the stock',
    robar: 'Draw from the stock',
    mazoVacio: 'Empty stock',
    vueltasRestantes: (n: number) => (n === 1 ? '1 pass left' : `${n} passes left`),
    columna: (n: number) => `Column ${n}`,
    fundacion: (n: number) => `Foundation ${n}`,
    celda: (n: number) => `Cell ${n}`,
    partidaN: 'Game',
    maxMovible: 'You can move',
    repartos: (n: number) => (n === 1 ? '1 deal left' : `${n} deals left`),
    repartir: 'Deal one card to each column',
    escaleras: 'Sequences',
    cartasN: (n: number) => (n === 1 ? '1 card' : `${n} cards`),
    descarte: 'Discard pile',
  },
} satisfies Pick<Textos, 'app' | 'reglas' | 'pwa' | 'menu' | 'opciones' | 'partida'>;
