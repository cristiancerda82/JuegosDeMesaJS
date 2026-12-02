/** Guia em português, parte 6: Kings in the Corner, Vai Pescar, Bridge, Skat, Sixty-Six, Schnapsen, Belote, Cribbage e Big Two. */
export const PARTE6 = {
  kingsCorner: [
    {
      titulo: 'O objetivo',
      texto: [
        'De 2 a 4 jogadores, cada um por si, com o baralho francês de 52 cartas. Ganha quem ficar sem cartas primeiro.',
      ],
    },
    {
      titulo: 'A mesa',
      texto: [
        'Cada um recebe 7 cartas. O monte fica no centro e, ao redor, 4 cartas viradas para cima em cruz. Os 4 cantos começam vazios.',
      ],
    },
    {
      titulo: 'As pilhas',
      texto: [
        'Sobre uma carta vai outra um número abaixo e de cor contrária: um 7 vermelho sobre um 8 preto, um 6 preto sobre esse 7… O Ás é a mais baixa e o Rei a mais alta.',
        'Os cantos só se começam com um Rei. Um buraco da cruz aceita qualquer carta.',
      ],
      ejemplo: 'pilas',
    },
    {
      titulo: 'O turno',
      texto: [
        'No começo do seu turno você compra uma carta do monte. Depois joga as cartas que quiser e, quando não quiser jogar mais, passa.',
        'Também pode mover uma pilha inteira da cruz sobre outra pilha se a sua primeira carta encaixar; o seu lugar fica livre para qualquer carta. Toque na pilha e depois no destino.',
      ],
    },
    {
      titulo: 'O final',
      texto: [
        'Ganha quem jogar a última carta. Se o monte acabar e todos passarem seguidos sem jogar, ganha quem tiver menos cartas.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Mova pilhas para abrir buracos: num buraco você pode começar uma sequência com as suas cartas.',
        'Guarde os Reis para os cantos e não deixe buracos que convenham ao adversário.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo americano do século XX, como uma paciência em grupo, no qual os Reis se põem nos cantos e a partir deles se formam sequências descendentes.',
      ],
    },
  ],

  pesca: [
    {
      titulo: 'O objetivo',
      texto: [
        'De 2 a 6 jogadores, cada um por si, com o baralho francês de 52 cartas. É preciso juntar quadras: as quatro cartas do mesmo número.',
        'Ganha quem tiver mais quadras quando as 13 tiverem sido baixadas.',
      ],
    },
    {
      titulo: 'A distribuição',
      texto: [
        'Com 2 ou 3 jogadores distribuem-se 7 cartas a cada um; com 4 a 6, 5. O resto forma o lago, virado para baixo.',
      ],
    },
    {
      titulo: 'Pedir',
      texto: [
        'No seu turno você pede a um adversário todas as cartas de um número do qual tenha pelo menos uma: toque no número da sua mão e depois no adversário.',
        'Se ele tiver, dá todas a você e você pede de novo. Se não, diz «Vai pescar!» e você compra uma carta do lago: se for o número que pediu, mostra-a e continua; se não, é a vez de quem está à sua esquerda.',
      ],
      ejemplo: 'pedir',
    },
    {
      titulo: 'Quadras e cartas',
      texto: [
        'Assim que juntar as quatro cartas de um número, baixe-as na sua frente.',
        'Se ficar sem cartas, compre uma do lago e continue; se o lago estiver vazio, você fica de fora até o final.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Repare no que os outros pedem: quem pede um número tem esse número. Se depois for a sua vez, peça a ele.',
        'Quem disse «Vai pescar!» não tinha esse número; não peça a ele até que volte a comprar.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo infantil muito conhecido no qual se pedem cartas aos outros para juntar quatro iguais. Quando não lhe dão, você «vai pescar» no monte.',
      ],
    },
  ],

  bridge: [
    {
      titulo: 'O objetivo',
      texto: [
        'Quatro jogadores em duas duplas: o seu parceiro fica à sua frente. Joga-se com o baralho francês de 52 cartas e cada um recebe 13 cartas.',
        'Em cada mão, as duplas licitam um contrato e depois jogam-se as 13 vazas. Ganha a dupla com mais pontos ao fim do Chicago (4 mãos por ciclo).',
      ],
    },
    {
      titulo: 'O leilão',
      texto: [
        'Começa quem dá. Cada lance diz quantas vazas acima de 6 a sua dupla se compromete a fazer (de 1 a 7) e em que naipe: ♣, ♦, ♥, ♠ ou ST (sem trunfo), do menor ao maior.',
        'Cada lance tem que ser maior que o anterior: num nível mais alto, ou no mesmo nível com um naipe maior. Também se pode passar, dobrar o lance dos adversários ou redobrar se dobrarem você.',
        'O leilão termina com três passes seguidos depois de um lance. Se os quatro passam, distribuem-se as cartas de novo.',
      ],
    },
    {
      titulo: 'Declarante e morto',
      texto: [
        'Joga o contrato o jogador da dupla vencedora que nomeou primeiro o seu naipe: o declarante. Sai quem está à sua esquerda.',
        'Depois da primeira carta, o parceiro do declarante põe a mão virada para cima: é o morto. O declarante joga as cartas das duas mãos.',
      ],
    },
    {
      titulo: 'As vazas',
      texto: [
        'É obrigatório seguir o naipe que saiu se puder; se não, joga qualquer carta. Ganha o trunfo mais alto ou, se não houver, a carta mais alta do naipe que saiu (o Ás é a mais alta).',
        'Em sem trunfo não há trunfo: ganha sempre a carta mais alta do naipe que saiu.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Os pontos',
      texto: [
        'Se cumpre, cada vaza do contrato vale 20 em ♣ e ♦, 30 em ♥ e ♠, e em sem trunfo 40 a primeira e 30 as demais. Com 100 ou mais é manche: um bônus de 300, ou 500 se for vulnerável; se não, é parcial e vale 50.',
        'Os slams dão mais: 500 ou 750 pelo pequeno slam (nível 6) e 1000 ou 1500 pelo grande slam (nível 7). As vazas a mais somam o que vale uma vaza.',
        'Se fica abaixo, os adversários marcam 50 por cada vaza que faltar, ou 100 se for vulnerável. Dobrar e redobrar multiplicam os pontos e as multas.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Chicago e vulnerabilidade',
      texto: [
        'Cada ciclo tem 4 mãos: na primeira ninguém é vulnerável, na segunda e na terceira a dupla de quem dá, e na quarta as duas.',
        'Ser vulnerável dá bônus maiores por manches e slams, mas as multas também são maiores.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Conte os seus pontos de honras: Ás 4, Rei 3, Dama 2 e Valete 1. Com 12 ou mais pode abrir; com 15–17 e mão equilibrada, 1 ST.',
        'Entre os dois, 25 pontos costumam dar manche (3 ST ou 4 num naipe maior com 8 cartas entre os dois) e 33, pequeno slam.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Vem do Whist. O Bridge de contrato, o que se joga hoje, foi criado por Harold Vanderbilt em 1925 durante uma viagem de barco. É o jogo de cartas com mais competições do mundo, com olimpíadas e campeonatos mundiais.',
      ],
    },
  ],

  skat: [
    {
      titulo: 'O objetivo',
      texto: [
        'Três jogadores com 32 cartas do baralho francês, do 7 ao Ás. Em cada mão, um joga sozinho (o declarante) contra os outros dois.',
        'O declarante soma o valor do seu jogo se ganhar e subtrai o dobro se perder. Depois das rodadas escolhidas, ganha quem tiver mais pontos.',
      ],
    },
    {
      titulo: 'O leilão',
      texto: [
        'Cada um recebe 10 cartas e 2 ficam viradas para baixo: o Skat. Quem está à esquerda de quem dá é Vorhand, o seguinte Mittelhand e quem dá Hinterhand.',
        'Mittelhand licita a Vorhand (18, 20, 22, 23, 24, 27…) e Vorhand responde «sim» ou passa. Quem fica enfrenta Hinterhand. Quem ganha é o declarante.',
        'Se ninguém licita, Vorhand pode jogar por 18 ou passar, e distribuem-se as cartas de novo.',
      ],
    },
    {
      titulo: 'O Skat e o jogo',
      texto: [
        'O declarante pode pegar o Skat e descartar 2 cartas, ou jogar de mão sem olhá-lo. Os pontos do Skat são dele.',
        'Depois escolhe o jogo: um naipe de trunfo, Grand (só os Valetes são trunfo) ou Null (não fazer nenhuma vaza). Jogando de mão pode anunciar schneider, schwarz ou ouvert.',
      ],
    },
    {
      titulo: 'As cartas e as vazas',
      texto: [
        'Os quatro Valetes são os trunfos mais altos: Valete ♣, ♠, ♥ e ♦. Depois vêm o Ás, o 10, o Rei, a Dama, o 9, o 8 e o 7. Os Valetes contam como trunfo, não como o seu naipe.',
        'É obrigatório seguir o naipe que saiu se puder, mas não há obrigação de cortar. As cartas valem Ás 11, 10 10, Rei 4, Dama 3 e Valete 2: 120 ao todo.',
        'Em Null não há trunfo e a ordem é Ás, Rei, Dama, Valete, 10, 9, 8 e 7.',
      ],
      ejemplos: ['jotas', 'baza'],
    },
    {
      titulo: 'Ganhar e o valor do jogo',
      texto: [
        'O declarante ganha com 61 pontos ou mais. Se quem perde faz 30 ou menos é schneider, e se não faz nenhuma vaza, schwarz.',
        'O valor é a base (♦ 9, ♥ 10, ♠ 11, ♣ 12, Grand 24) vezes o multiplicador: os Valetes seguidos que ele tem ou que lhe faltam a partir do Valete de paus, mais 1 pelo jogo e 1 por cada um entre mão, schneider, schwarz e cada anúncio. O Null vale 23, 35 de mão, 46 ouvert ou 59 ouvert de mão.',
        'Se o jogo vale menos que o lance, o declarante perde.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Licite com Valetes e um naipe longo, ou com vários Valetes e Ases para um Grand. Calcule o valor antes de subir mais.',
        'Como defensor, se o seu parceiro está ganhando a vaza e você joga por último, jogue nela as suas cartas que mais pontuam.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Nasceu em Altenburg, na Alemanha, por volta de 1810, e é o jogo nacional alemão; em Altenburg há até uma fonte dedicada a ele. O nome vem do italiano «scartare», descartar, pelas duas cartas que se separam.',
      ],
    },
  ],

  sixtySix: [
    {
      titulo: 'O objetivo',
      texto: [
        'O clássico alemão para dois do qual nasceu o Schnapsen. Joga-se com 24 cartas: Ás, 10, Rei, Dama, Valete e 9 de cada naipe, que valem 11, 10, 4, 3, 2 e 0.',
        'Quem chegar a 66 pontos com as suas vazas e cantos ganha a mão, e quem marcar 7 pontos de jogo ganha a partida.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'A distribuição e as vazas',
      texto: [
        'Cada um recebe 6 cartas e a seguinte se põe virada para cima: o seu naipe é o trunfo. Enquanto houver monte você pode jogar qualquer carta, e depois de cada vaza quem ganha compra primeiro.',
        'Se você tem o 9 de trunfo, ao sair pode trocá-lo pela carta virada.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Cantos e fechar',
      texto: [
        'Ao sair, se você tem o Rei e a Dama de um naipe pode cantá-los: 20 pontos, ou 40 de trunfo, e sai com um dos dois. Os cantos contam assim que você tiver uma vaza.',
        'Também pode fechar o monte: a partir daí é obrigatório seguir o naipe, ganhar se puder e cortar se não tiver o naipe, e você tem que chegar a 66.',
      ],
    },
    {
      titulo: 'Os dez da última',
      texto: [
        'Se o monte acabar sem ter sido fechado, as regras também ficam estritas, e quem ganhar a última vaza marca 10 pontos a mais.',
      ],
    },
    {
      titulo: 'Os pontos de jogo',
      texto: [
        'Quem ganha a mão marca 1 ponto, 2 se o outro não chegou a 33 e 3 se não fez nenhuma vaza. Se quem fechou não chega a 66, o outro marca 2 (ou 3).',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Os noves não valem nada: use-os para perder vazas sem dar pontos.',
        'Guarde os Ases e os dez para quando o monte estiver fechado, e feche quando souber que vai chegar a 66.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo alemão muito antigo; conta-se que nasceu em Paderborn no século XVII. Chama-se assim porque quem chega a 66 pontos ganha a mão, e dele vêm o Schnapsen e outros jogos da Europa central.',
      ],
    },
  ],

  schnapsen: [
    {
      titulo: 'O objetivo',
      texto: [
        'Um jogo de vazas para dois com 20 cartas do baralho francês: Ás, 10, Rei, Dama e Valete de cada naipe. Quem chegar primeiro a 66 pontos ganha a mão.',
        'Cada mão dá 1, 2 ou 3 pontos de jogo, e quem chegar primeiro a 7 ganha a partida.',
      ],
    },
    {
      titulo: 'As cartas',
      texto: [
        'A ordem é Ás (11 pontos), 10 (10), Rei (4), Dama (3) e Valete (2). A carta virada, virada para cima embaixo do monte, marca o trunfo.',
        'Ganha a vaza o trunfo mais alto ou, se não houver, a carta mais alta do naipe que saiu. Depois de cada vaza quem ganha compra primeiro.',
      ],
      ejemplos: ['valores', 'baza'],
    },
    {
      titulo: 'Com o monte aberto',
      texto: [
        'Enquanto houver cartas no monte você pode jogar qualquer carta, sem seguir o naipe.',
        'Ao sair, se você tem o Valete de trunfo pode trocá-lo pela carta virada.',
        'Ao sair, se você tem o Rei e a Dama de um naipe pode cantá-los: 20 pontos, ou 40 de trunfo. Depois sai com um dos dois. Os pontos do canto contam assim que você ganhar uma vaza.',
      ],
      ejemplo: 'cante',
    },
    {
      titulo: 'Fechar o monte',
      texto: [
        'Ao sair você pode fechar o monte: não se compram mais cartas e joga-se como quando o monte acaba, com regras estritas.',
        'Com regras estritas é obrigatório seguir o naipe e ganhar a vaza se puder; sem o naipe, é preciso cortar.',
        'Se fechar, você tem que chegar a 66. Se não chegar, o adversário ganha a mão.',
      ],
    },
    {
      titulo: 'Os pontos de jogo',
      texto: [
        'Quem ganha a mão marca 3 se o adversário não fez nenhuma vaza, 2 se fez menos de 33 pontos e 1 se não.',
        'Se ninguém chega a 66 com o monte esgotado, ganha quem fizer a última vaza. Se quem fechou não consegue, o adversário marca 2, ou 3 se não tinha vazas ao fechar.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Com o monte aberto, saia com cartas baixas e guarde os trunfos e os pares para cantar.',
        'Feche o monte quando os seus 66 forem quase certos, sobretudo se o adversário ainda não tiver vazas.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É o jogo clássico da Áustria e dos países do antigo Império Austro-Húngaro, da família do Sixty-Six. O nome vem de «Schnaps», aguardente: jogava-se por um copo.',
      ],
    },
  ],

  belote: [
    {
      titulo: 'O objetivo',
      texto: [
        'Quatro jogadores em duas duplas: o seu parceiro fica à sua frente. Joga-se com 32 cartas do baralho francês, do 7 ao Ás, e trata-se de fazer com o seu parceiro mais pontos nas vazas que a outra dupla.',
        'Ganha a dupla com mais pontos ao fim de uma mão em que alguma chegue a 501.',
      ],
    },
    {
      titulo: 'Escolher o trunfo',
      texto: [
        'Cada um recebe 5 cartas e uma se põe virada para cima: a carta virada. Por turnos, cada jogador pode pegá-la, e o seu naipe passa a ser trunfo. Se todos passam, há uma segunda volta para nomear qualquer outro naipe; se todos passam de novo, distribuem-se as cartas outra vez.',
        'Quem escolhe o trunfo pega a carta virada e mais 2 cartas, e os outros 3: todos ficam com 8.',
      ],
    },
    {
      titulo: 'As cartas',
      texto: [
        'No trunfo mandam o Valete (20 pontos) e o 9 (14), seguidos do Ás (11), do 10 (10), do Rei (4), da Dama (3), do 8 e do 7.',
        'Nos outros naipes a ordem é Ás (11), 10 (10), Rei (4), Dama (3), Valete (2), 9, 8 e 7. As cartas somam 152 pontos, e a última vaza vale 10 a mais.',
      ],
      ejemplo: 'triunfo',
    },
    {
      titulo: 'Jogar as vazas',
      texto: [
        'É obrigatório seguir o naipe que saiu. Se sai trunfo, é preciso subir: jogar um trunfo mais alto se tiver.',
        'Se não tiver o naipe, é preciso cortar (superando o trunfo se já houver um), a não ser que o seu parceiro esteja ganhando a vaza.',
        'Se você tem o Rei e a Dama de trunfo, ao jogá-los diz «Belote» e «Rebelote» e a sua dupla marca 20.',
      ],
      ejemplos: ['baza', 'belote'],
    },
    {
      titulo: 'Os pontos',
      texto: [
        'A dupla que escolheu o trunfo tem que fazer pelo menos tantos pontos quanto a outra. Se faz, cada dupla marca os seus.',
        'Se não, fica «dentro»: os adversários marcam os 162. Se uma dupla faz as 8 vazas, é capote e marca 252.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Pegue o trunfo com o Valete ou o 9 e pelo menos mais dois trunfos. Os Ases de outros naipes ajudam muito.',
        'Quando a vaza já é do seu parceiro e você joga por último, jogue nela as suas cartas de mais valor.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É o jogo de cartas mais popular da França, conhecido desde o começo do século XX. Vem de jogos de vazas dos Países Baixos, como o Klaverjas, nos quais o Valete e o 9 de trunfo são as cartas mais fortes.',
      ],
    },
  ],

  cribbage: [
    {
      titulo: 'O objetivo',
      texto: [
        'Dois jogadores com o baralho francês. Marcam-se pontos ao jogar as cartas e ao contar a mão, e ganha quem chegar primeiro a 121, mesmo no meio de uma mão.',
        'Cada um recebe 6 cartas e põe 2 no crib, uma mão extra que conta para quem dá. Depois se vira a carta inicial, que conta para todas as mãos; se é um Valete, quem dá marca 2.',
      ],
    },
    {
      titulo: 'Jogar as cartas',
      texto: [
        'Por turnos, cada um joga uma carta e se soma o seu valor (o Ás 1, as figuras 10) sem passar de 31. Você marca 2 se chegar a 15 ou a 31, 2 por um par com a carta anterior (6 por uma trinca, 12 por uma quadra) e 1 por carta se as últimas formam uma sequência de 3 ou mais, mesmo fora de ordem.',
        'Se nenhuma das suas cartas cabe, você diz «go» e o outro continua enquanto puder; o último a jogar marca 1. A conta volta a 0, e a última carta da mão também marca 1.',
      ],
      ejemplo: 'jugar',
    },
    {
      titulo: 'A contagem',
      texto: [
        'No final, as mãos são contadas com a carta inicial: primeiro a mão de quem não dá, depois a de quem dá e por fim o crib dele. Cada combinação que soma 15 vale 2; cada par, 2; cada sequência, 1 por carta; um flush, 4 (5 com a inicial; no crib, só 5), e o Valete do naipe da inicial, 1.',
      ],
      ejemplo: 'recuento',
    },
    {
      titulo: 'Dicas',
      texto: [
        'Guarde cincos e pares, e se o crib é do adversário, não lhe dê cincos nem cartas que façam 15.',
        'Ao jogar, evite deixar a conta em 5 ou em 21: um 10 do adversário lhe dá 15 ou 31.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É atribuído ao poeta inglês John Suckling, por volta de 1630, a partir de um jogo mais antigo chamado «Noddy». A pontuação é marcada com pinos num tabuleiro com furos, e era muito popular entre os marinheiros.',
      ],
    },
  ],

  bigTwo: [
    {
      titulo: 'O objetivo',
      texto: [
        'Quatro jogadores, cada um por si, com o baralho francês inteiro: 13 cartas para cada um. É preciso ficar sem cartas antes de todos.',
        'Ao fim de cada mão, os outros marcam um ponto por cada carta que lhes resta (o dobro com 10 ou mais, o triplo com 13). Quando alguém chega a 50, ganha quem tiver menos pontos.',
      ],
    },
    {
      titulo: 'A ordem',
      texto: [
        'Da menor à maior: 3, 4, 5, 6, 7, 8, 9, 10, Valete, Dama, Rei, Ás e 2. Com números iguais o naipe desempata: ♦, ♣, ♥ e ♠, do menor ao maior.',
      ],
      ejemplo: 'orden',
    },
    {
      titulo: 'As jogadas',
      texto: [
        'Você pode jogar uma carta sozinha, um par, uma trinca ou uma jogada de cinco cartas. As de cinco cartas, da menor à maior: sequência (5 números seguidos, sem dar a volta), flush (5 do mesmo naipe), full house (uma trinca e um par), quadra (quatro iguais mais uma) e straight flush.',
        'Uma jogada só pode ser superada por outra com o mesmo número de cartas e mais alta.',
      ],
      ejemplo: 'jugadas',
    },
    {
      titulo: 'As rodadas',
      texto: [
        'Começa quem tem o 3♦, e a sua primeira jogada tem que incluí-lo. Por turnos, cada um supera a jogada da mesa ou passa; passar não impede jogar depois.',
        'Quando os outros três passam seguidos, quem fez a última jogada sai com o que quiser.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Livre-se cedo das cartas baixas em pares ou jogadas de cinco, e guarde os 2 para recuperar a saída quando precisar.',
        'Se um adversário tem poucas cartas, não o deixe sair com cartas sozinhas: jogue forte.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Nasceu no sul da China em meados do século XX e é muito popular em Hong Kong, Taiwan e no sudeste da Ásia. Chama-se assim porque o 2 é a carta mais alta.',
      ],
    },
  ],
} as const;
