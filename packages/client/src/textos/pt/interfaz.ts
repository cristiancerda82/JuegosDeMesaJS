import type { Textos } from '../../textos';

/** Português: menu, opções e a tela comum da partida. */
export const INTERFAZ = {
  app: { titulo: 'Jogos de Cartas', subtitulo: 'Jogos de cartas para jogar em qualquer lugar' },

  pwa: {
    versionNueva: 'Há uma versão nova',
    actualizar: 'Atualizar',
    instalar: 'Instalar',
    instalarDesc: 'Instale o aplicativo para abri-lo pela tela inicial, também sem internet.',
    instalarIOS:
      'Para instalar no iPhone ou no iPad: toque em Compartilhar e depois em «Adicionar à Tela de Início».',
  },

  menu: {
    elegir: 'Escolha um jogo',
    klondike: 'Paciência',
    klondikeDesc: 'A paciência clássica com baralho francês.',
    freecell: 'FreeCell',
    freecellDesc: 'Paciência com 4 células livres e todas as cartas à vista.',
    spider: 'Spider',
    piramide: 'Pirâmide',
    golf: 'Golf',
    tripeaks: 'TriPeaks',
    yukon: 'Yukon',
    canfield: 'Canfield',
    cuarentaLadrones: 'Quarenta Ladrões',
    belleLucie: 'La Belle Lucie',
    belleLucieDesc:
      'Paciência de 18 leques com todas as cartas à vista: suba os naipes do Ás ao Rei com duas reembaralhadas e uma merci.',
    scorpion: 'Escorpião',
    scorpionDesc:
      'Paciência de um baralho: mova qualquer carta, com as que estão em cima, sobre a seguinte do seu naipe, e forme as quatro sequências.',
    cuarentaLadronesDesc:
      'Paciência de dois baralhos: dez colunas por naipe, oito fundações e uma só passada pelo monte.',
    canfieldDesc:
      'Paciência com reserva: as fundações começam por uma carta ao acaso e dão a volta.',
    yukonDesc: 'Paciência sem monte: mova grupos mesmo fora de ordem e suba os quatro naipes.',
    tripeaksDesc:
      'Paciência: limpe três picos subindo ou descendo uma carta e encadeie sequências.',
    golfDesc:
      'Paciência: passe ao descarte cartas que valham uma a mais ou uma a menos e esvazie as 7 colunas.',
    piramideDesc: 'Paciência: tire pares de cartas que somem 13 até desmontar a pirâmide.',
    spiderDesc: 'Paciência de dois baralhos: ordene sequências do Rei ao Ás do mesmo naipe.',
    brisca: 'Brisca',
    briscaDesc: 'Vazas com baralho espanhol, contra o computador.',
    tute: 'Tute',
    tuteDesc: 'Vazas, cantos de 20 e 40 e o tute, com baralho espanhol.',
    escoba: 'Escova',
    escobaDesc: 'Pegue cartas da mesa que somem 15 e faça escovas.',
    chinchon: 'Chinchón',
    chinchonDesc: 'Compre, descarte e forme sequências e trincas para bater antes de todos.',
    guinote: 'Guiñote',
    guinoteDesc: 'Vazas, cantos com Rei e Valete e arrastre, em partidas a 101.',
    corazones: 'Copas',
    corazonesDesc: 'Vazas com baralho francês: evite as copas e a Dama de espadas.',
    burro: 'Burro',
    burroDesc: 'Junte quatro iguais passando cartas e não seja o último a perceber.',
    burroBazas: 'Burro de Bazas',
    manilla: 'Manilla',
    tuteGanaPierde: 'Tute Ganha-Perde',
    tuteGanaPierdeDesc:
      'O Tute para 3 ao contrário: faça mais pontos que todos ou menos que todos; quem fica no meio perde.',
    cuarentaYTres: 'Quarenta e Três',
    cuarentaYTresDesc:
      'O Tute para 3 sem cantos: a vira marca o trunfo e cada um recebe o que passar de 43 pontos.',
    manillaDesc:
      'A mãe da Butifarra, em duplas: a última carta de quem dá marca o trunfo, o 9 é a carta mais forte e se joga a 40.',
    burroBazasDesc:
      'De 3 a 6 e sem trunfo: siga o naipe ou compre até tê-lo, e não seja o último com cartas na mão.',
    cinquillo: 'Cinquillo',
    cinquilloDesc: 'Coloque suas cartas em sequência a partir dos cincos e fique sem nenhuma.',
    cuatroSeises: 'Quatro Seis',
    cuatroSeisesDesc:
      'De 4 a 8: forme sequências a partir dos seis, pague uma ficha cada vez que passar e leve o fundo se ficar antes sem cartas.',
    cirulla: 'Cirulla',
    cirullaDesc:
      'A Escova da Ligúria: capture também somando 15, varra a mesa com um Ás e marque escovas ao mostrar três cartas iguais ou baixas.',
    rams: 'Rams',
    ramsDesc:
      'De 3 a 6: decida em cada mão se joga, tire uma ficha por vaza e não fique sem nenhuma, ou receba cinco.',
    escaleraCuarenta: 'Escalera a Cuarenta',
    boston: 'Boston',
    crapette: 'Crapette',
    crapetteDesc:
      'A paciência para dois: suba suas cartas às bases antes do adversário e carregue as suas na crapette dele.',
    bostonDesc:
      'O whist da Guerra de Independência dos EUA: peça 5 vazas, apoie um pedido ou vá sozinho atrás de 8, com o boston acima de tudo.',
    escaleraCuarentaDesc:
      'O rummy italiano de dois baralhos: abra com 40 pontos, acrescente a qualquer combinação e não passe de 101.',
    mus: 'Mus',
    musDesc: 'Em duplas: grande, pequena, pares e jogo, com apostas e órdagos.',
    pocha: 'Pocha',
    pochaDesc: 'Aposte quantas vazas fará em cada mão e acerte exatamente.',
    pinacle: 'Pinacle',
    enRed: 'Jogar on-line',
    enRedDesc: 'Crie uma sala ou entre com um código para jogar com seus amigos.',
    volverSala: 'Voltar à sala',
    volverSalaDesc: (codigo: string) => `Você estava na sala ${codigo}.`,
    pinacleDesc: 'O rummy de dois baralhos com curingas: leve o monte e baixe sequências e grupos.',
    remigio: 'Remigio',
    remigioDesc: 'Rummy de dois baralhos com curingas: baixe, acrescente à mesa e bata de uma vez.',
    julepe: 'Julepe',
    tuteSubastado: 'Tute Leiloado',
    cuatrola: 'Cuatrola',
    mentiroso: 'Duvido',
    mentirosoDesc: 'De 3 a 6: baixe cartas viradas dizendo o que são, e pegue quem mente.',
    ochoLoco: 'Oito Maluco',
    picas: 'Spades',
    blackjack: 'Blackjack',
    ginRummy: 'Gin Rummy',
    rummy500: 'Rummy 500',
    holdem: 'Texas Hold’em',
    pokerCinco: 'Pôquer de Cinco Cartas',
    culo: 'Presidente',
    canasta: 'Canastra',
    whist: 'Whist',
    sevens: 'Sevens',
    casino: 'Cassino',
    durak: 'Durak',
    euchre: 'Euchre',
    bigTwo: 'Big Two',
    cribbage: 'Cribbage',
    scopa: 'Scopa',
    scopaDesc:
      'O clássico italiano de capturas para dois ou quatro (Scopone): leve as cartas da mesa pelo valor, faça scopas e ganhe a primiera.',
    tressette: 'Tressette',
    tressetteDesc:
      'O grande jogo de vazas italiano para quatro em duplas: sem trunfo, o 3 e o 2 mandam, e os Ases e as figuras dão os pontos.',
    schafkopf: 'Schafkopf',
    schafkopfDesc:
      'O clássico bávaro para quatro: Damas e Valetes sempre são trunfo; chame um Ás para ter um parceiro secreto ou jogue sozinho contra os três.',
    truco: 'Truco',
    trucoDesc:
      'O clássico argentino de blefe, mano a mano ou em duplas: cante o envido, o truco e o vale quatro, e ganhe a 30.',
    twentyNine: 'Twenty-Nine',
    twentyNineDesc:
      'O grande jogo de vazas da Índia, em duplas: o Valete e o nove mandam, e o trunfo é escolhido em segredo e só conta quando alguém o pede.',
    briscolaChiamata: 'Briscola Chiamata',
    handAndFoot: 'Hand and Foot',
    handAndFootDesc:
      'A canastra americana em duplas: jogue primeiro a mão e depois o pé, compre duas cartas e forme livros de 7 para bater.',
    briscolaChiamataDesc:
      'A brisca italiana para 5: quem ganha o leilão chama uma carta, e quem a tem é seu parceiro secreto até jogá-la.',
    treintaYUno: 'Trinta e Um',
    treintaYUnoDesc:
      'De 2 a 6 com só 3 cartas: compre e descarte para somar 31 num naipe, pare a tempo e não fique com a pior mão.',
    conquian: 'Conquian',
    conquianDesc:
      'O rummy mexicano mano a mano: nunca se compra para a mão; a carta virada é baixada ou deixada. Ganha quem baixar 11 cartas.',
    tresillo: 'Tresillo',
    tresilloDesc:
      'O grande clássico espanhol para três: leiloe a entrada, a volta ou o solo, e jogue contra os dois com a espadilla, a malilla e o basto.',
    bourre: 'Bourré',
    bourreDesc:
      'O clássico da Luisiana para cinco: jogue ou passe, troque cartas, ganhe mais vazas que todos e leve o pote, ou pague o bourré.',
    rentz: 'Rentz',
    polignac: 'Polignac',
    polignacDesc:
      'O clássico francês para 3 a 6, sem trunfo: não leve os Valetes, sobretudo o de espadas, ou arrisque o general e ganhe todas.',
    rentzDesc:
      'O clássico alemão de contratos para quatro: cada um escolhe seus sete contratos, de evitar vazas, copas ou Damas até o dominó.',
    sheepshead: 'Sheepshead',
    sheepsheadDesc:
      'O clássico de Wisconsin para cinco: pegue o blind, jogue com o parceiro secreto do Valete de ouros ou ganhe o leaster.',
    tysiacha: 'Mil',
    tysiachaDesc:
      'O clássico russo para três com 24 cartas: dispute o prikup, cante casamentos que mudam o trunfo e chegue a 1000.',
    ecarte: 'Écarté',
    ecarteDesc:
      'O clássico francês para dois com 32 cartas: proponha trocar ou jogue direto, anuncie o Rei e faça 3 de 5 vazas. A 5 pontos.',
    pishti: 'Pishti',
    casitaRobada: 'Casita Robada',
    casitaRobadaDesc:
      'O jogo de captura das crianças, de 2 a 4: leve as cartas do seu número e roube a casinha dos outros. Ganha quem terminar com mais cartas.',
    pishtiDesc:
      'O clássico turco de pescaria para dois ou quatro em duplas: leve o monte com a mesma carta ou com o Valete, e faça pishti. A 151.',
    cuarenta: 'Cuarenta',
    cuarentaDesc:
      'O jogo do Equador, para dois ou quatro em duplas: capture por número, soma ou sequência, faça caídas e limpas, e chegue a 40.',
    preference: 'Preferans',
    preferenceDesc:
      'O grande jogo russo para três: dispute vazas, fique com a viúva e decida se faz whist; a pulka, a montanha e os whists fecham as contas.',
    fiveHundred: 'Five Hundred',
    fiveHundredDesc:
      'O clássico australiano para quatro em duplas: leilão de contratos, viúva, um curinga que é o trunfo mais alto e misère. Ganha quem chegar a 500.',
    barbu: 'Barbu',
    barbuDesc:
      'Sete jogos em um para quatro: em cada mão quem dá escolhe o contrato, de evitar vazas, copas, Damas ou o Rei de copas, de ganhá-las com trunfo, ou um dominó.',
    klaverjas: 'Klaverjas',
    klaverjasDesc:
      'O clássico holandês para quatro em duplas com 32 cartas: é preciso cortar e subir, marca-se o roem de cada vaza e quem joga e não ganha fica «nat».',
    jass: 'Jass',
    jassDesc:
      'O Schieber suíço, para quatro em duplas com 36 cartas: escolha o trunfo ou passe a escolha ao parceiro, com Weis, Stöck e partida a 1.000.',
    piquet: 'Piquet',
    piquetDesc:
      'O grande clássico francês para dois: troca com o talão, declarações de ponto, sequências e conjuntos, e doze vazas sem trunfo.',
    sueca: 'Sueca',
    suecaDesc:
      'Portuguesa, para quatro em duplas com 40 cartas: o Ás e o 7 valem quase tudo e ganha a dupla que passar de 60.',
    tarot: 'Tarô Francês',
    tarotDesc:
      'De 3 a 5 com 78 cartas, 21 trunfos e a Desculpa: um aposta um contrato contra os demais e fica com o cão.',
    doppelkopf: 'Doppelkopf',
    doppelkopfDesc:
      'Para quatro com 48 cartas e duplas secretas: as Damas de paus jogam juntas, com casamentos, solos e anúncios de Re e Contra.',
    bezique: 'Bezique',
    beziqueDesc:
      'Para dois com 64 cartas: vazas, casamentos, quadras e o bezique da Dama de espadas e do Valete de ouros, a 1.000 pontos.',
    kingsCorner: 'Kings in the Corner',
    kingsCornerDesc:
      'De 2 a 4 jogadores: sequências descendentes de cores alternadas em cruz, com os Reis nos cantos. Ganha quem ficar antes sem cartas.',
    pesca: 'Vai Pescar',
    pescaDesc:
      'De 2 a 6 jogadores: peça cartas aos adversários e junte quadras. Se não tiverem, vai pescar!',
    bridge: 'Bridge',
    bridgeDesc:
      'O grande jogo de duplas: leiloe um contrato, jogue com o morto à vista e some partidas e slams no Chicago.',
    spiteMalice: 'Spite and Malice',
    spiteMaliceDesc:
      'Corrida para dois: esvazie seu monte antes do adversário subindo sequências do Ás à Dama, com os Reis como curinga.',
    ohHell: 'Oh Hell',
    ohHellDesc:
      'De 3 a 7 jogadores: acerte exatamente quantas vazas fará em mãos que diminuem até 1 carta e voltam a crescer.',
    skat: 'Skat',
    skatDesc:
      'O grande jogo alemão para três: dispute, pegue o Skat e jogue sozinho contra os outros dois um naipe, um Grand ou um Nulo.',
    sixtySix: 'Sixty-Six',
    sixtySixDesc:
      'O clássico alemão para dois com 24 cartas, pai do Schnapsen: cante 20 e 40, feche o monte, troque o 9 e chegue a 66.',
    schnapsen: 'Schnapsen',
    schnapsenDesc:
      'O clássico austríaco para dois com 20 cartas: cante, troque o Valete, feche o monte e chegue a 66 antes do adversário.',
    belote: 'Belote',
    beloteDesc:
      'O clássico francês em duplas com 32 cartas: escolha o trunfo, onde mandam o Valete e o 9, e cante belote. A 501.',
    cribbageDesc:
      'O clássico inglês para dois: quinzes, pares e sequências ao jogar e ao contar, até 121.',
    bigTwoDesc:
      'Solte cartas avulsas, pares, trincas e jogadas de pôquer que superem as da mesa; o 2 manda. A 50 pontos.',
    euchreDesc:
      'Vazas em duplas com 24 cartas: peça o trunfo, jogue sozinho e aproveite os Valetes, que mandam. A 10 pontos.',
    durakDesc:
      'O clássico russo de atacar e defender, de 2 a 6: o último que fica com cartas é o bobo.',
    casinoDesc: 'Capture por número e por soma, construa montes e leve o 10♦ e o 2♠: partida a 21.',
    sevensDesc:
      'O dominó de cartas, de 3 a 6: sequências por naipe a partir dos setes; quem não pode, passa.',
    whistDesc:
      'O clássico inglês de vazas em duplas: o trunfo é marcado pela última carta e se joga em melhor de três.',
    canastaDesc:
      'Em duplas com dois baralhos e curingas: faça canastras de sete, leve o morto e chegue a 5.000.',
    culoDesc:
      'De 3 a 6: livre-se das cartas jogando mais alto que o anterior e seja o presidente, não o último.',
    holdemDesc:
      'Pôquer sem limite de 2 a 6: aposte, aumente ou desista, e fique com todas as fichas.',
    pokerCincoDesc:
      'O pôquer de sempre, de 2 a 6: cinco cartas fechadas, aposte, troque as que não servem e aposte de novo.',
    rummy500Desc:
      'De 2 a 4: baixe combinações, acrescente às de todos e leve do descarte aberto. A 500.',
    ginRummyDesc:
      'Duelo de combinações: bata com poucos pontos soltos ou faça Gin, e chegue a 100.',
    blackjackDesc: 'De 1 a 4 contra a banca: chegue a 21 sem estourar, dobre e divida.',
    picasDesc:
      'Em duplas: aposte com seu parceiro quantas vazas farão; as espadas são sempre trunfo.',
    ochoLocoDesc: 'De 2 a 5: solte cartas do mesmo naipe ou número; o 8 muda o naipe.',
    cuatrolaDesc: 'O Tresillo de 4: jogue sozinho ou chame um Rei, com espadilla, malilla e basto.',
    tuteSubastadoDesc:
      'De 3 ou 4: leiloe quantos pontos fará, escolha o trunfo e jogue sozinho contra os demais.',
    julepeDesc: 'De 3 a 6: decida se joga a mão e faça duas vazas, ou pague o julepe.',
    truc: 'Truc',
    trucDesc: 'Envit e truc com três cartas: aposte, blefe e ganhe duas de três vazas.',
    butifarra: 'Butifarra',
    butifarraDesc: 'Vazas em duplas com a manilla: escolha o trunfo, delegue ou jogue butifarra.',
    sieteYMedia: 'Sete e Meio',
    sieteYMediaDesc: 'Peça cartas contra a banca e chegue perto de 7,5 sem estourar.',
    jugar: 'Jogar',
    retomarTitulo: 'Você tem uma partida pela metade',
    retomar: (juego: string) => `Partida de ${juego} não terminada.`,
    continuar: 'Continuar',
    descartar: 'Descartar',
    guardadoInvalido:
      'Não foi possível recuperar a partida salva (é de outra versão ou está danificada) e ela foi descartada.',
    dorso: 'Verso das cartas',
    velocidad: 'Velocidade das jogadas',
    verCartas: 'Ver todas as cartas',
    privacidad: 'Privacidade',
    idioma: 'Idioma',
    estadisticas: 'Estatísticas',
    familias: {
      solitarios: 'Paciências',
      bazasPuntos: 'Vazas por pontos',
      bazasContrato: 'Vazas com contrato ou leilão',
      bazasEvitar: 'Vazas para evitar',
      combinaciones: 'Combinações',
      captura: 'Captura',
      descarte: 'Descarte',
      envite: 'Apostas',
    },
    juegosN: (n: number) => (n === 1 ? '1 jogo' : `${n} jogos`),
    volverFamilias: 'Famílias',
    buscar: 'Procurar um jogo',
    buscarEjemplo: 'Procurar um jogo…',
    borrarBusqueda: 'Apagar a busca',
    baraja: 'Baralho',
    filtros: { todas: 'Todos', espanola: 'Espanhol', francesa: 'Francês' },
    resultados: (n: number) => (n === 1 ? '1 jogo encontrado' : `${n} jogos encontrados`),
    sinResultados: (texto: string) => `Nenhum jogo se chama «${texto}».`,
    favoritos: 'Favoritos',
    recientes: 'Jogados recentemente',
    anadirFavorito: (juego: string) => `Adicionar ${juego} aos favoritos`,
    quitarFavorito: (juego: string) => `Tirar ${juego} dos favoritos`,
    favoritosVacio: 'Você ainda não tem favoritos. Toque na estrela ☆ de um jogo para adicioná-lo.',
    recientesVacio: 'Você ainda não começou nenhuma partida.',
    cerrarPanel: 'Fechar',
  },

  opciones: {
    titulo: (juego: string) => `Opções de ${juego}`,
    nivelIA: 'Nível da IA',
    nivel: { facil: 'Fácil', normal: 'Normal', dificil: 'Difícil' },
    nivelDesc: {
      facil: 'erra com frequência',
      normal: 'joga com sentido',
      dificil: 'pensa cada jogada',
    },
    empezar: 'Começar partida',
    volver: 'Voltar',
    robo: 'Compra',
    robo1: 'De 1 em 1',
    robo3: 'De 3 em 3',
    construccion: 'Construir nas colunas',
    construccionColores: 'Cores alternadas (Yukon)',
    construccionPalo: 'Mesmo naipe (Paciência russa)',
    vueltas: 'Passadas pelo monte',
    ilimitadas: 'Ilimitadas',
    vueltasN: (n: number) => (n === 0 ? 'Nenhuma' : n === 1 ? '1 passada' : `${n} passadas`),
    jugadores: 'Jogadores',
    dosJugadores: '2 jogadores',
    cuatroParejas: '4 em duplas',
    enParejas: 'Em duplas (seu parceiro, à frente)',
    manosJulepe: 'Duração',
    manosJulepeN: (n: number) => `${n} mãos`,
    pasadas: 'Passadas pelo monte',
    pasadasN: (n: number | null) =>
      n === null ? 'Sem limite' : n === 1 ? '1 passada' : `${n} passadas`,
    siempreCuatro: 'Sempre se joga com 4, cada um por si.',
    subastadoTresDesc:
      'Com 3, cada um por si: 12 cartas sem os dois, o leilão começa em 70 e não há tute.',
    dosCames: 'Duas cames de 12 (ganha quem ganhar duas)',
    unaCame: 'Uma came de 12',
    scopone: '4 em duplas (Scopone)',
    cuatroJugadores: '4 jogadores em duplas',
    tresJugadores: '3 jogadores, cada um por si',
    tresBrisca: '3 jogadores, cada um por si (sem o 2 de ouros)',
    cuatroSinParejas: '4 jogadores, cada um por si',
    cambioMuestra: 'Troca da vira',
    cambioNo: 'Não é permitida',
    cambioLibre: 'Com o 7 (ou o 2) de trunfo',
    cambioTrasBaza: 'Só depois de ganhar uma vaza',
    arrastre: 'Arrastre quando o monte acaba',
    arrastreDesc: 'Obriga a seguir o naipe, a superar e a cortar com trunfo.',
    senasBrisca: 'Sinais (só com 4 jogadores)',
    senasBriscaDesc:
      'Com sinais: você vê quais trunfos com pontos seu parceiro tem, ou se não tem trunfo.',
    manos: 'Partida',
    manosN: (n: number) => (n === 1 ? 'Uma mão' : `Melhor de ${n} mãos`),
    cambioSiete: 'Troca do 7 de trunfo (só com 2 jogadores)',
    cambioSieteLibre: 'Sempre que o tiver',
    cambioSieteTrasBaza: 'Depois de ganhar uma vaza',
    montar: 'Superar o parceiro (4 jogadores)',
    montarDesc: 'Obriga a superar a vaza mesmo que seu parceiro já a esteja ganhando.',
    cambioSieteGuinote: 'Troca do 7 de trunfo',
    paseCorazones: 'Passe de cartas',
    paseCorazonesDesc: 'Passar 3 cartas antes de cada mão (uma de cada quatro mãos não há passe).',
    palosSpider: 'Dificuldade',
    palosN: (n: number) =>
      n === 1 ? '1 naipe (fácil)' : n === 2 ? '2 naipes (média)' : '4 naipes (difícil)',
    repartirConVacias: 'Distribuir com colunas vazias',
    repartirConVaciasDesc: 'Permitir distribuir do monte mesmo havendo alguma coluna vazia.',
    partidaFreeCell: 'Partida',
    partidaAzar: 'Ao acaso',
    partidaNumero: 'Por número',
    numeroPartida: 'Número da partida (1 a 32.000)',
    celdas: 'Células livres',
    celdasN: (n: number) => (n === 1 ? '1 célula' : `${n} células`),
    autoFundacion: 'Ajuda',
    autoFundacionDesc: 'Levar sozinhas às fundações as cartas que já não fazem falta.',
    manosPartida: 'Duração',
    manosPartidaN: (n: number) => (n === 1 ? '1 mão' : `${n} mãos`),
    fichasIniciales: 'Fichas de cada jogador',
    fichasN: (n: number) => `${n} fichas`,
    apuestaMaxima: 'Aposta máxima',
    apuestaN: (n: number) => `Até ${n} fichas`,
    pagoDoble: 'Sete e meio natural',
    pagoDobleDesc: 'Um 7 e uma figura nas duas primeiras cartas recebem o dobro.',
    dobleCualquieraDesc:
      'Com qualquer sete e meio: também recebe o dobro o que se faz com mais cartas.',
    tapadasSieteYMedia: 'Pedir fechada',
    tapadasSieteYMediaDesc:
      'Ao pedir, você escolhe se a carta vem virada para cima ou para baixo: os outros não sabem quanto você soma.',
    subiendoOhHell: 'Começar com 1 carta',
    subiendoOhHellDesc:
      'A primeira mão é de 1 carta e cada uma sobe uma até o máximo, onde a partida termina.',
    cambioBanca: 'A banca',
    bancaRotar: 'Passa ao seguinte a cada mão',
    bancaSieteYMedia: 'Passa a quem a vence com sete e meio',
    montarArrastreDesc:
      'No arrastre, obriga a superar a vaza mesmo que seu parceiro já a esteja ganhando.',
    puntosPartida: 'Partida',
    puntosN: (n: number) => `A ${n} pontos`,
    rondas: 'Rodadas',
    ciclos: 'Ciclos de Chicago',
    ciclosN: (n: number) => `${n === 1 ? '1 ciclo' : `${n} ciclos`} (${4 * n} mãos)`,
    rondasN: (n: number) => `${n === 1 ? '1 rodada' : `${n} rodadas`} (${3 * n} mãos)`,
    capturaObligatoria: 'Capturar é obrigatório',
    capturaObligatoriaDesc: 'Se a carta que você joga pode somar 15, tem que capturar.',
    escobaInicial: 'Escova de quem dá',
    vueltaGolf: 'O Rei e o Ás',
    vueltaGolfDesc: 'Com volta: sobre um Rei vai um Ás, e sobre um Ás um Rei.',
    escobaInicialDesc: 'Se as 4 cartas iniciais da mesa somam 15, são escova de quem dá.',
    viudaTreinta: 'Com viúva',
    viudaTreintaDesc:
      'Três cartas viradas para cima na mesa: na sua vez você troca uma ou as três, passa ou para.',
    premiosEscoba: 'Prêmios dos ouros e dos setes',
    premiosEscobaDesc: 'Os 10 ouros valem 2 pontos e os 4 setes 3, em vez de 1.',
    sobrefallo: 'Sobrecorte livre',
    sobrefalloDesc:
      'Sem o naipe de saída, se não puder superar o trunfo que ganha a vaza, você pode jogar qualquer carta em vez de um trunfo menor.',
    colocarSueltas: 'Encaixar as soltas',
    colocarSueltasDesc:
      'Ao bater, os outros encaixam suas cartas soltas nas combinações à vista e elas não contam.',
    reenganche: 'Reentrada',
    reengancheDesc: 'Quem passa do limite volta a entrar uma vez, com os pontos de quem tem mais.',
    cartasEspeciales: 'Cartas especiais',
    cartasEspecialesDesc:
      'O 10 muda o sentido, o Ás faz comprar 2, o 6 comprar 1, o 7 pula uma vez e depois de um 9 quem não pode jogar compra e passa.',
    jugadoresN: (n: number) => `${n} jogadores`,
    variantesJulepe: 'Variantes',
    variantesRemigio: 'Variante',
    diezCartasRemigioDesc:
      'Dez cartas: dois baralhos franceses; ninguém baixa, bate-se com as dez combinadas e as batidas difíceis multiplicam.',
    bailarlaJulepeDesc:
      'Bailarla: quem dá pode jogar sem ver suas cartas; recebe o dobro por vaza e, se não fizer 2, paga julepe dobrado.',
    defensaJulepeDesc:
      'Defesa do pote: se só um joga, quem dá o defende com 6 cartas e não paga julepe se perder.',
    dominoElegidoBarbu: 'Dominó: escolha o número',
    dominoElegidoBarbuDesc:
      'Quem dá e escolhe o dominó decide com que número as filas se abrem, em vez dos Valetes.',
    blackLady:
      'Com 3, 5 ou 6 jogadores (Black Lady) tiram-se alguns dois para distribuir por igual e não há passe.',
    baraja: 'Baralho',
    baraja40: 'Espanhol de 40 cartas',
    baraja48: 'Espanhol de 48 cartas (com 8 e 9)',
    comodines: 'Curingas',
    comodinesDesc: 'Jogar com 2 curingas, que substituem qualquer carta.',
    limite: 'Eliminação',
    limiteN: (n: number) => `Ao passar de ${n} pontos`,
    limitePolignac: 'Fim da partida',
    limitePolignacN: (n: number) => `Ao chegar a −${n}`,
    generalPolignac: 'General',
    generalPolignacDesc: 'Pode-se anunciar que você levará todas as vazas.',
    ordenAntiguoPolignac: 'Ordem antiga',
    ordenAntiguoPolignacDesc:
      'O Ás fica abaixo do Valete (K, Q, J, A, 10, 9, 8, 7) e, sem o naipe, é preciso soltar um Valete: o de espadas primeiro.',
    sietesPolignac: 'Com 3, 5 ou 6 jogadores tiram-se o 7 de espadas e o de paus.',
    limiteBurroBazas: 'Fim da partida',
    limiteBurroBazasN: (n: number) => `Ao chegar a ${n} penalizações`,
    duracionPocha: 'Duração',
    duracionCorta: 'Curta: de 1 a 5 cartas e volta (9 mãos)',
    duracionCompleta: 'Completa: até distribuir o baralho todo e volta',
    restriccionRepartidor: 'Aposta de quem dá',
    restriccionRepartidorDesc:
      'Quem dá não pode apostar o número que faria as apostas somarem tantas vazas quanto cartas.',
    reyesMus: 'Reis',
    ochoReyes: 'Oito reis (os três são reis e os dois são ases)',
    cuatroReyes: 'Quatro reis',
    puntosJuegoMus: 'Cada jogo',
    piedrasN: (n: number) => `A ${n} pedras`,
    juegosMus: 'Partida',
    juegosN: (n: number) => (n === 1 ? 'A um jogo' : `Melhor de ${n} jogos`),
    cierreMaximo: 'Para bater',
    cierreN: (n: number) =>
      n === 0 ? 'Só com tudo combinado' : `Com uma carta solta de ${n} ou menos`,
  },

  partida: {
    menu: 'Menu',
    terminar: 'Encerrar partida',
    terminarTitulo: 'Encerrar a partida agora?',
    terminarExplica:
      'Ganha quem estiver melhor nas mãos já terminadas; a mão em andamento não conta. A partida fica à parte nas suas estatísticas.',
    terminarGana: (quien: string) => `Se você encerrar agora, ganha: ${quien}.`,
    terminarEmpate: 'Se você encerrar agora, é empate.',
    terminarConfirmar: 'Encerrar',
    terminarSeguir: 'Continuar jogando',
    proponerTitulo: 'Propor encerrar a partida?',
    proponerExplica:
      'Só termina se todos os jogadores conectados aceitarem. Ganha quem estiver melhor nas mãos já terminadas.',
    proponer: 'Propor',
    votacionPropone: (quien: string) =>
      quien === 'Você' ? 'Você propôs encerrar a partida' : `${quien} propõe encerrar a partida`,
    votacionEsperando: 'Esperando os outros…',
    votacionQuedan: (segundos: number) => `${segundos} s`,
    votacionAceptar: 'Aceitar',
    votacionRechazar: 'Recusar',
    votacionRechazada: 'A partida não foi encerrada: o jogo continua.',
    seguir: 'Seguir',
    ultimaBaza: 'Última vaza',
    vuelta: 'Jogadas anteriores da rodada',
    jugadaDe: (nombre: string) => `De ${nombre}`,
    volverABaza: 'Voltar',
    verBaza: 'Ver vaza',
    bazaEnCurso: 'A vaza em curso',
    cerrarBaza: 'Fechar',
    tocaParaSeguir: 'Toque na mesa ou em «Seguir» para recolher a vaza',
    movimientos: 'Movimentos',
    tiempo: 'Tempo',
    deshacer: 'Desfazer',
    autocompletar: 'Completar',
    abandonar: 'Abandonar',
    confirmarAbandono: 'Tem certeza de que quer abandonar esta partida?',
    pista: 'Dica',
    sinPista: 'Não vejo nenhum movimento útil: tente desfazer.',
    atasco: 'Não restam movimentos.',
    pistasUsadas: (n: number) => (n === 1 ? 'Dicas usadas: 1' : `Dicas usadas: ${n}`),
    mazo: 'Monte',
    reciclar: 'Voltar o descarte para o monte',
    robar: 'Comprar do monte',
    mazoVacio: 'Monte vazio',
    vueltasRestantes: (n: number) => (n === 1 ? 'Resta 1 passada' : `Restam ${n} passadas`),
    columna: (n: number) => `Coluna ${n}`,
    fundacion: (n: number) => `Fundação ${n}`,
    celda: (n: number) => `Célula ${n}`,
    partidaN: 'Partida',
    maxMovible: 'Você pode mover',
    repartos: (n: number) => (n === 1 ? 'Resta 1 distribuição' : `Restam ${n} distribuições`),
    repartir: 'Distribuir uma carta em cada coluna',
    escaleras: 'Sequências',
    cartasN: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    descarte: 'Descarte',
  },
} satisfies Pick<Textos, 'app' | 'pwa' | 'menu' | 'opciones' | 'partida'>;
