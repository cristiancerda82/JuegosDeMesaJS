/** Guia em português, parte 4: Pishti, Cuarenta, Preferans, Truco, Schafkopf, Tressette, Scopa e Five Hundred. */
export const PARTE4 = {
  pishti: [
    {
      titulo: 'O objetivo',
      texto: [
        'O jogo de capturar mais popular da Turquia, com o baralho francês de 52 cartas. Joga-se a dois, a três ou a quatro, em duplas ou cada um por si.',
        'Você leva o monte da mesa e, ao fim de cada mão, distribuem-se pontos. Ganha quem chegar primeiro a 151.',
      ],
    },
    {
      titulo: 'A distribuição',
      texto: [
        'Põem-se 4 cartas no monte: 3 viradas para baixo e a de cima virada para cima. Cada jogador recebe 4 cartas, e quando todos ficam sem elas, outras 4 até o baralho acabar.',
      ],
    },
    {
      titulo: 'Jogar',
      texto: [
        'Você joga uma carta no monte. Se ela tem o mesmo número que a de cima, leva o monte inteiro, viradas incluídas.',
        'Um Valete sempre leva o monte, seja qual for a carta de cima. Se você não leva nada, a sua carta fica em cima.',
      ],
    },
    {
      titulo: 'O pishti',
      texto: [
        'Se o monte tem uma só carta e você a leva com outra do mesmo número, faz pishti: 10 pontos. Se as duas são Valetes, 20.',
        'Levar com um Valete uma carta sozinha que não é Valete não é pishti.',
      ],
      ejemplo: 'pishti',
    },
    {
      titulo: 'Os pontos',
      texto: [
        'Ao fim da mão, o monte vai para o último que levou. 3 pontos por ter mais cartas, 1 por cada Ás e cada Valete, 2 pelo 2 de paus e 3 pelo 10 de ouros, mais os pishtis.',
      ],
    },
    {
      titulo: 'Com 3 ou 4, cada um por si',
      texto: [
        'Com 3 jogadores, ou com 4 se você escolher jogar sem duplas, cada um leva e soma o que é seu. Cada um recebe 4 cartas, como sempre.',
        'Os 3 pontos das cartas são de quem tiver mais que cada um dos outros; se dois empatarem no topo, não são de ninguém.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Guarde os Valetes para quando o monte valer a pena: com muitas cartas, ou com Ases, Valetes, o 2 de paus ou o 10 de ouros.',
        'Com o monte vazio, jogue uma carta de um número que já saiu: assim o próximo não lhe faz pishti.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo de capturar muito popular na Turquia e nos Bálcãs. «Pişti» é a jogada de capturar uma carta sozinha da mesa com outra igual, que dá pontos extras.',
      ],
    },
  ],

  cuarenta: [
    {
      titulo: 'O objetivo',
      texto: [
        'O jogo de cartas do Equador: joga-se a dois ou a quatro em duplas, com o baralho francês sem os 8, 9 e 10.',
        'Capturam-se cartas da mesa e marcam-se pontos durante a mão (rondas, caídas e limpas) e no final (cartões). Ganha quem chegar primeiro a 40, assim que chegar.',
      ],
    },
    {
      titulo: 'A distribuição e a ronda',
      texto: [
        'Cada um recebe 5 cartas e a mesa começa vazia; quando todos ficam sem cartas, distribuem-se outras 5 até o baralho acabar.',
        'Se lhe dão três cartas do mesmo número (ou quatro), você tem ronda: 4 pontos, e os outros veem de que número é.',
      ],
    },
    {
      titulo: 'Capturar',
      texto: [
        'Você joga uma carta e pode levar uma da mesa do mesmo número, ou, com uma carta do Ás ao 7, várias do Ás ao 7 que somem o seu valor. O Valete, a Dama e o Rei não somam.',
        'Depois você leva em sequência a carta seguinte, se estiver na mesa, e a seguinte, enquanto houver: Ás, 2… 7, Valete, Dama, Rei. Capturar não é obrigatório: pode deixar a sua carta na mesa.',
      ],
      ejemplo: 'captura',
    },
    {
      titulo: 'Caída e limpa',
      texto: [
        'Caída: se você leva pelo número a carta que o anterior acabou de jogar, 2 pontos. Uma carta que ficou na mesa de uma distribuição anterior não dá caída.',
        'Limpa: se ao capturar você deixa a mesa vazia, 2 pontos. Caída e limpa juntas valem 4.',
      ],
    },
    {
      titulo: 'Os cartões',
      texto: [
        'Ao fim da mão, as cartas da mesa vão para o último que capturou, e cada lado conta as suas cartas.',
        'Com 20 cartas, 6 pontos, e 1 a mais por cada carta acima de 20, arredondando para o par seguinte: 21 ou 22 cartas, 8; 23 ou 24, 10. Com menos de 20, nada; com 20 cada um, ninguém.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Antes de soltar uma carta, pense se o seguinte pode ter outra igual: marcaria uma caída. As cartas cujas outras três já saíram são as mais seguras.',
        'Não deixe a mesa com uma só carta ou com poucas que somem 7 ou menos: é uma limpa fácil para o adversário.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É o jogo de cartas nacional do Equador, muito popular em Quito e na serra. Joga-se para chegar a 40 pontos, daí o nome («quarenta»), e é parente da Escova.',
      ],
    },
  ],

  preference: [
    {
      titulo: 'O objetivo',
      texto: [
        'O grande jogo da Rússia, para três, com 32 cartas francesas (do 7 ao Ás). Cada um recebe 10 cartas e 2 ficam na viúva.',
        'Em cada mão um jogador se compromete a ganhar um número de vazas e os outros decidem se jogam contra ele. A pontuação se anota em três colunas: a pulka (o bom), a montanha (o ruim) e os whists (o que os outros lhe devem).',
      ],
    },
    {
      titulo: 'O leilão',
      texto: [
        'Começando por quem vem depois de quem dá, cada um licita mais alto ou passa, e quem passa não volta. Os lances vão de 6 a 10 vazas e, em cada número, em espadas, paus, ouros, copas e sem trunfo.',
        'A misère (não ganhar nenhuma vaza) fica entre 8 sem trunfo e 9 espadas, e só se pode licitar como primeiro lance. Se os três passam, joga-se raspasy.',
      ],
    },
    {
      titulo: 'A viúva e o contrato',
      texto: [
        'Quem ganha o leilão mostra a viúva, fica com ela e descarta 2 cartas. Depois declara o seu contrato: igual ou maior que o seu lance.',
        'Cada um dos outros dois diz se joga whist (para tirar-lhe vazas) ou passa. Se os dois passam, o contrato conta como cumprido. Entre eles, os que jogam whist têm que ganhar 4 vazas contra um 6, 2 contra um 7, 1 contra um 8 ou um 9, e nenhuma contra um 10.',
      ],
    },
    {
      titulo: 'As vazas',
      texto: [
        'É obrigatório seguir o naipe; se não puder, é preciso jogar trunfo; e se também não puder, qualquer carta. Ganha o trunfo mais alto, ou a carta mais alta do naipe que saiu.',
        'No raspasy não há trunfo e cada um joga por si: cada vaza que você ganha soma 1 à sua montanha.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'A pontuação',
      texto: [
        'Os contratos valem 2, 4, 6, 8 e 10 (de 6 a 10 vazas) e a misère 10. Se cumpre, soma o valor à sua pulka; se falha, soma o valor à sua montanha por cada vaza que faltar.',
        'Quem joga whist marca whists contra o declarante: o valor por cada vaza que ganhar. Se os que jogam whist não chegam às suas vazas, somam à sua montanha.',
      ],
      ejemplo: 'contratos',
    },
    {
      titulo: 'O acerto de contas',
      texto: [
        'A partida termina quando as três pulkas somam 30. Cada ponto de montanha (menos a sua pulka) acima da média lhe custa 10 whists, e somam-se os whists que os outros lhe devem. Ganha quem terminar com o saldo mais alto.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É o clássico jogo de vazas da Rússia e do leste da Europa, nascido no século XIX. O nome vem do naipe «preferido», que nas primeiras versões valia mais que os outros.',
      ],
    },
  ],

  truco: [
    {
      titulo: 'O objetivo',
      texto: [
        'O jogo de cartas mais popular da Argentina e do Uruguai, com o baralho espanhol de 40 cartas. Joga-se um contra um ou a quatro em duplas, e cada um recebe 3 cartas.',
        'Ganha-se com boas cartas e com blefes: aposta-se no envido e no truco. Ganha a partida o lado que chegar primeiro a 30 pontos; os primeiros 15 são as «más» e os 15 seguintes, as «boas».',
      ],
    },
    {
      titulo: 'As cartas e as mãos',
      texto: [
        'Da mais alta à mais baixa: Ás de espadas, Ás de paus, 7 de espadas, 7 de ouros, os três, os dois, os Ases de copas e ouros, os Reis, os Cavalos, os Valetes, os 7 de copas e paus, os seis, os cincos e os quatros. Não é obrigatório seguir o naipe.',
        'Quem ganha duas das três mãos ganha a rodada. Se uma mão empata, é «parda»: se a primeira é parda, decide a segunda; se a segunda é parda, ganha quem ganhou a primeira; se tudo é pardo, ganha quem é mão.',
      ],
      ejemplo: 'jerarquia',
    },
    {
      titulo: 'O envido',
      texto: [
        'Com duas cartas do mesmo naipe, os seus pontos são 20 mais os seus valores (as figuras valem 0); se não, a sua carta mais alta. Só se canta na primeira mão, antes de jogar a sua carta e antes de aceitar um truco.',
        'Você pode cantar envido (2), real envido (3) ou falta envido (o que falta ao lado que vai na frente para chegar a 30). O adversário aceita, recusa ou sobe: até dois envidos, depois o real e por fim a falta. Se aceita, comparam-se os pontos e ganha o maior; se recusa, quem cantou por último cobra o que se tinha aceitado antes, ou 1.',
      ],
      ejemplo: 'envido',
    },
    {
      titulo: 'O truco',
      texto: [
        'Sem truco a rodada vale 1. Com truco aceito vale 2, com retruco 3 e com vale quatro 4. Só quem aceitou a última aposta pode subir, e quem recusa entrega o valor anterior.',
        'O envido vem primeiro: se lhe cantam truco na primeira mão e você ainda não jogou, pode cantar envido antes de responder.',
      ],
    },
    {
      titulo: 'Ir ao baralho',
      texto: [
        'No seu turno ou ao responder você pode ir ao baralho: o adversário ganha a rodada e cobra o que ela vale. Ao fim da rodada marca-se primeiro o envido e depois o truco.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Com 30 ou mais de envido, cante. Guarde as cartas altas para a segunda mão se já ganhou a primeira.',
        'Um truco com uma mão ruim pode dar certo: o adversário não vê as suas cartas. Mas se ele aceitar, esteja preparado para perder dois pontos.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É o jogo de cartas de apostas mais popular da Argentina, do Uruguai e do sul do Brasil, aonde chegou da Espanha. Os sinais, os versos que se recitam ao cantar e a arte de enganar o adversário fazem parte do jogo.',
      ],
    },
  ],

  schafkopf: [
    {
      titulo: 'O objetivo',
      texto: [
        'O jogo tradicional da Baviera, para quatro. Joga-se com 32 cartas francesas: as Damas fazem de Ober e os Valetes de Unter. As cartas valem Ás 11, 10 10, Rei 4, Dama 3 e Valete 2: 120 ao todo.',
        'Em cada mão um jogador escolhe o contrato e o seu lado tem que fazer 61 pontos ou mais. Cobram-se e pagam-se fichas, e depois de 12 mãos ganha quem tiver mais.',
      ],
    },
    {
      titulo: 'Os contratos',
      texto: [
        'Começando por quem vem depois de quem dá, cada um passa ou anuncia um contrato maior que o anunciado: Rufspiel, Wenz e Solo, do menor ao maior. Joga quem anunciar o maior; se todos passam, distribui-se outra mão.',
        'No Rufspiel você chama um Ás de paus, espadas ou ouros que não tem, de um naipe do qual tem alguma carta: quem o tem é o seu parceiro, mas ninguém sabe até ele ser jogado. No Wenz e no Solo você joga sozinho contra os outros três.',
      ],
    },
    {
      titulo: 'O trunfo',
      texto: [
        'No Rufspiel, os trunfos são, do maior ao menor, as Damas (paus, espadas, copas e ouros), os Valetes na mesma ordem e as copas. No Solo, o mesmo, com o naipe que você escolher em vez de copas.',
        'No Wenz só os quatro Valetes são trunfo, e as Damas ficam no seu naipe, entre o Rei e o 9. Nos outros naipes a ordem é Ás, 10, Rei, 9, 8 e 7.',
      ],
      ejemplo: 'triunfos',
    },
    {
      titulo: 'As vazas',
      texto: [
        'É obrigatório seguir o naipe que saiu, e todos os trunfos contam como um naipe: se sai uma Dama, é preciso jogar trunfo. Se não puder, joga qualquer carta. Ganha o trunfo mais alto, ou a carta mais alta do naipe que saiu.',
        'Quem tem o Ás chamado tem que jogá-lo quando sair o seu naipe, não pode descartá-lo em outro naipe até a última vaza e, se sai por esse naipe, tem que sair com o Ás.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'As fichas',
      texto: [
        'O Rufspiel vale 10 e o Wenz e o Solo 50. Somam-se 10 se os que perdem fazem 30 pontos ou menos (Schneider), outros 10 se não ganham nenhuma vaza (Schwarz) e 10 por cada Laufende: os trunfos mais altos seguidos que um lado tem, a partir de 3 (a partir de 2 no Wenz).',
        'No Rufspiel, cada um que perde paga a tarifa a um dos que ganham. No Wenz e no Solo, os outros três pagam cada um a tarifa a quem joga sozinho, ou a cobram dele se ele perder.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Para um Rufspiel bastam quatro trunfos com duas Damas ou Valetes; chame o Ás do naipe de que tem menos cartas. Para um Solo você precisa de seis trunfos ou mais.',
        'Se é quem joga, puxe trunfo cedo para tirá-los dos adversários. Se defende, saia pelo naipe chamado para que o Ás saia e se descubra o parceiro.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É o jogo tradicional da Baviera, na Alemanha, conhecido desde o século XVIII. O nome quer dizer «cabeça de ovelha»; há quem diga que é porque os pontos eram anotados desenhando uma cabeça de ovelha, mas não é certo.',
      ],
    },
  ],

  tressette: [
    {
      titulo: 'O objetivo',
      texto: [
        'O grande jogo de vazas da Itália. Joga-se a quatro, em duplas: o seu parceiro fica à sua frente. Usa-se o baralho espanhol de 40 cartas e cada um recebe 10.',
        'Em cada mão jogam-se 10 vazas e cada lado soma os pontos das cartas que ganha. O lado que chegar primeiro a 21 ganha a partida.',
      ],
    },
    {
      titulo: 'As vazas',
      texto: [
        'Não há trunfo. É obrigatório seguir o naipe que saiu se puder; se não, pode jogar qualquer carta, mas ela não ganha.',
        'Ganha a carta mais alta do naipe que saiu. A ordem, da maior à menor, é 3, 2, Ás, Rei, Cavalo, Valete, 7, 6, 5 e 4. Quem ganha a vaza sai na seguinte.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Os pontos',
      texto: [
        'O Ás vale 1 ponto; o 3, o 2, o Rei, o Cavalo e o Valete, um terço de ponto cada um; as demais, nada. A última vaza vale 1 ponto a mais.',
        'Ao fim da mão, cada lado marca só os pontos inteiros, sem os terços que sobram: entre os dois sempre somam 11.',
      ],
      ejemplo: 'orden',
    },
    {
      titulo: 'A partida',
      texto: [
        'Joga-se a 21. Se os dois lados passam de 21 na mesma mão, ganha o que tiver mais; se empatam, joga-se outra mão.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Os Ases valem tanto quanto três figuras: não os solte se um adversário puder levá-los com o 3 ou o 2.',
        'Conte os três e os dois que já saíram: quando a sua carta for a mais alta que resta do naipe, a vaza é sua. Se a vaza está garantida para o seu parceiro, carregue-a de pontos.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo italiano de vazas, conhecido desde o século XVIII e muito popular no sul da Itália. Acredita-se que o nome, «três setes», venha de uma jogada antiga que premiava juntar três setes.',
      ],
    },
  ],

  scopa: [
    {
      titulo: 'O objetivo',
      texto: [
        'O jogo de capturar mais popular da Itália, com o baralho espanhol de 40 cartas. Joga-se a dois, a três cada um por si ou a quatro em duplas (Scopone).',
        'Capturam-se cartas da mesa e, ao fim de cada mão, distribuem-se pontos. Ganha quem chegar primeiro a 11.',
      ],
    },
    {
      titulo: 'A distribuição',
      texto: [
        'A dois, cada um recebe 3 cartas e põem-se 4 na mesa; quando os dois ficam sem cartas, distribuem-se outras 3 até o baralho acabar.',
        'A quatro (Scopone), cada um recebe 10 cartas e a mesa começa vazia.',
      ],
    },
    {
      titulo: 'Capturar',
      texto: [
        'As cartas valem o seu número; o Valete 8, o Cavalo 9 e o Rei 10. Você joga uma carta: se há uma do mesmo valor na mesa, leva-a; se não, leva várias que somem o seu valor.',
        'Capturar é obrigatório, e se há uma carta igual é preciso levá-la em vez de uma soma. Se não puder capturar, a sua carta fica na mesa.',
      ],
      ejemplo: 'captura',
    },
    {
      titulo: 'A scopa',
      texto: [
        'Se ao capturar você deixa a mesa vazia, faz scopa: 1 ponto. A última jogada da mão não conta como scopa.',
        'Ao fim da mão, as cartas que restam na mesa vão para o último que capturou.',
      ],
    },
    {
      titulo: 'Os pontos',
      texto: [
        '1 ponto por ter mais de 20 cartas, 1 por mais de 5 ouros, 1 pelo sete de ouros (settebello) e 1 por cada scopa.',
        'E 1 pela primiera: some a melhor carta de cada naipe, com o 7 valendo 21, o 6 18, o Ás 16, o 5 15, o 4 14, o 3 13, o 2 12 e as figuras 10. Ganha a primiera mais alta.',
      ],
    },
    {
      titulo: 'Com 3 jogadores',
      texto: [
        'Cada um joga por si, com as mesmas regras que a 2: 4 cartas na mesa e 3 para cada jogador.',
        'Os pontos das cartas, dos ouros e da primiera são de quem tiver mais que cada um dos outros; com empate no topo, não são de ninguém. A 4 se joga sempre em duplas (Scopone).',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Os setes valem muito para a primiera: leve-os sempre que puder, sobretudo o 7 de ouros.',
        'Não deixe na mesa cartas que somem 10 ou menos: o adversário poderia levá-las todas de uma vez e fazer scopa.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um dos jogos mais populares da Itália, conhecido pelo menos desde o século XVIII. «Scopa» quer dizer vassoura: marca-se um ponto cada vez que se varre a mesa.',
      ],
    },
  ],

  fiveHundred: [
    {
      titulo: 'O objetivo',
      texto: [
        'Para quatro em duplas: o seu parceiro fica à sua frente. Usam-se 43 cartas: do 5 ao Ás de cada naipe, os quatros vermelhos e um curinga.',
        'Ganha o lado que chegar a 500 pontos cumprindo o seu contrato. Perde o lado que cair a −500.',
      ],
    },
    {
      titulo: 'O leilão',
      texto: [
        'Cada um recebe 10 cartas e 3 ficam no kitty. Licita-se por turnos: quantas vazas (de 6 a 10) o seu lado vai ganhar e com que trunfo, ou sem trunfo. Cada lance tem que valer mais que o anterior; quem passa não volta a licitar.',
        'Os valores vão de 40 (6 espadas) a 520 (10 sem trunfo): espadas, paus, ouros, copas e sem trunfo, cada um 20 a mais, e cada vaza a mais, 100.',
        'A misère (250) e a misère aberta (500, com as suas cartas à vista) são contratos de não ganhar nenhuma vaza, jogando sozinho: o seu parceiro não joga.',
      ],
      ejemplo: 'pujas',
    },
    {
      titulo: 'O kitty',
      texto: [
        'Quem ganha o leilão pega as 3 cartas do kitty e descarta 3. Depois sai na primeira vaza.',
      ],
    },
    {
      titulo: 'O trunfo',
      texto: [
        'O curinga é o trunfo mais alto; depois o Valete de trunfo e o outro Valete da mesma cor, que conta como trunfo (não do seu naipe); depois Ás, Rei, Dama, 10…',
        'Em sem trunfo, o curinga ganha qualquer vaza, mas só pode ser jogado se você não tiver o naipe que saiu; se sair com ele, você diz o naipe que se deve seguir.',
      ],
      ejemplo: 'triunfos',
    },
    {
      titulo: 'Os pontos',
      texto: [
        'É obrigatório seguir o naipe. Se o seu lado cumpre o contrato, soma o seu valor; se não, subtrai-o. Com as 10 vazas somam-se pelo menos 250.',
        'Os adversários somam 10 por cada vaza que ganham, mas não podem passar de 490: a partida tem que ser ganha jogando um contrato.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Conte os seus trunfos altos e os seus Ases, e conte com uma ou duas vazas do seu parceiro.',
        'Com o kitty, fique sem um naipe para poder cortar.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Foi criado pela United States Playing Card Company em 1904 a partir do Euchre. Foi o jogo de vazas mais popular dos Estados Unidos até a chegada do Bridge, e hoje se joga sobretudo na Austrália.',
      ],
    },
  ],
} as const;
