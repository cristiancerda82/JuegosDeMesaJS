/** Guia em português, parte 11: Manilla, Quarenta e Três, Tute Ganha-Perde, Burro de Bazas, Spider, Mus, Pocha, Pinacle e o jogo on-line. */
export const PARTE11 = {
  manilla: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se com o baralho espanhol de 48 cartas (com oitos e noves), 4 jogadores em duas duplas: o seu parceiro fica à sua frente. Cada um recebe 12 cartas e distribui-se o baralho inteiro.',
        'A primeira dupla a chegar a 40 pontos (ou a 20, se mudar nas opções) ganha a partida.',
      ],
    },
    {
      titulo: 'O trunfo: a pinta',
      texto: [
        'Quem dá distribui as cartas de quatro em quatro e vira a última, a sua: é a pinta, e o seu naipe é o trunfo da mão.',
        'A pinta fica na mão de quem dá, à vista de todos, até ser jogada.',
      ],
    },
    {
      titulo: 'O que vale cada carta',
      texto: [
        'Da mais forte à mais fraca: o 9 (a manilha), o Ás, o Rei, o Cavalo, o Valete, e depois o 8, o 7, o 6, o 5, o 4, o 3 e o 2.',
        'A manilha vale 5 pontos, o Ás 4, o Rei 3, o Cavalo 2 e o Valete 1; as demais não valem nada. Além disso, cada vaza vale 1 ponto: ao todo, cada mão distribui 72 pontos.',
      ],
      ejemplo: 'valoresManilla',
    },
    {
      titulo: 'Como se joga uma vaza',
      texto: [
        'Sai quem vem depois de quem dá. Ganha a vaza o trunfo mais alto ou, se não há trunfos, a carta mais forte do naipe que saiu. Quem a ganha sai na seguinte.',
        'Se um adversário está ganhando a vaza, é obrigatório seguir o naipe e superar a carta dele se puder; se não tiver o naipe, cortar, e superar o trunfo mais alto se puder. Se não puder superá-la, pode jogar a carta que quiser.',
        'Se o seu parceiro está ganhando a vaza, basta seguir o naipe: não é preciso superá-lo nem cortar. A mesa só deixa jogar as cartas permitidas.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'A pontuação',
      texto: [
        'Depois das 12 vazas, cada dupla conta os seus pontos de cartas e vazas e marca o que passar de 36. Com 36 a 36 ninguém marca nada pelas cartas.',
        'Além disso, a dupla de quem dá marca o que vale a pinta: 5 se é a manilha, 4 se é o Ás, e assim por diante.',
      ],
      ejemplo: 'puntuacion',
    },
    {
      titulo: 'Quando a pinta ganharia a partida',
      texto: [
        'Se com a pinta a dupla de quem dá chegaria à meta da partida, só a marca se tiver feito pelo menos 36 na mão. Se não, não a marca e a partida continua.',
      ],
    },
    {
      titulo: 'Como jogar uma carta',
      texto: [
        'Arraste a carta até a mesa, ou toque nela e toque na mesa. Com um toque duplo também se joga.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Jogue como no Tute em duplas, menos quando a vaza já é do seu parceiro: então não é preciso superá-la, e é o momento de carregá-la de pontos, como o Ás ou o Rei.',
        'Saia com a manilha de um naipe que não seja trunfo: é ganhadora certa. E acompanhe as manilhas e os Ases que já saíram.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Joga-se sobretudo na Catalunha, na Comunidade Valenciana e no sul da França. Os autores espanhóis dizem que vem da França, e os franceses que vem da Espanha; pela difusão que tem na Espanha, parece mais provável o segundo. Dele saiu a Butifarra, na qual o trunfo já não é marcado pela carta virada, mas escolhido por quem dá. O nome vem da «manilha», o 9, a carta mais forte de cada naipe.',
      ],
    },
  ],

  cuarentaYTres: [
    {
      titulo: 'O objetivo',
      texto: [
        'Jogam 3, cada um por si, com o baralho espanhol de 40 cartas. Distribuem-se 13 cartas a cada um, de uma em uma, e a que sobra, a vira, fica virada para cima na mesa: o seu naipe é o trunfo.',
        'As cartas de uma mão somam, com a última vaza, 129 pontos, e um terço disso é 43: daí o nome. Ao fim de cada mão, cada jogador cobra o que faz acima de 43 pontos e paga o que lhe falta. A partida dura 6 mãos (ou 3, se mudar nas opções) e ganha quem terminar com o saldo mais alto.',
      ],
    },
    {
      titulo: 'O que vale cada carta',
      texto: [
        'Como no Tute: da mais forte à mais fraca, o Ás, o Três, o Rei, o Cavalo, o Valete, e depois o 7, o 6, o 5, o 4 e o 2.',
        'O Ás vale 11 pontos, o Três 10, o Rei 4, o Cavalo 3 e o Valete 2; as demais não valem nada. Quem ganha a última vaza marca 9 a mais, os 9 da última, em vez dos 10 do Tute. Não há cantos.',
      ],
    },
    {
      titulo: 'Como se joga uma vaza',
      texto: [
        'Sai quem vem depois de quem dá, e quem ganha uma vaza sai na seguinte. Ganha o trunfo mais alto ou, se não há trunfos, a carta mais forte do naipe que saiu.',
        'Como no Tute em duplas, é obrigatório seguir o naipe e superar a carta que está ganhando se puder. Sem o naipe, é preciso cortar e superar o trunfo mais alto se puder; se não puder superá-lo, pode jogar a carta que quiser. A mesa só deixa jogar as cartas permitidas.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Trocar a vira',
      texto: [
        'Uma vez por mão, quem tiver o 7 de trunfo pode trocá-lo pela vira se ela for maior que o 7; se a vira é o 7 ou menor, troca-se pelo 2. Não é preciso ter ganhado uma vaza: pode-se fazer em qualquer turno seu, antes de jogar a carta, com o botão que aparece ao lado da sua mão.',
        'A carta que você entrega fica na mesa e não se joga. Se ninguém troca a vira, os seus pontos não são de ninguém.',
      ],
      ejemplo: 'cambio',
    },
    {
      titulo: 'O acerto de cada mão',
      texto: [
        'Cada jogador soma os pontos das suas vazas e, quem ganhou a última, os 9 da última. O que fizer acima de 43 soma ao seu saldo, ou se subtrai o que faltar.',
      ],
      ejemplo: 'liquidacion',
    },
    {
      titulo: 'Como jogar uma carta',
      texto: [
        'Arraste a carta até a mesa, ou toque nela e toque na mesa. Com um toque duplo também se joga.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Sem cantos, não há nada a guardar: jogue os seus Ases no momento certo, porque quase sempre ajudam a arranhar pontos dos outros.',
        'Se tiver muitos trunfos, puxe trunfo o quanto antes para tirá-los dos outros e que não cortem as suas cartas boas.',
        'Com 13 cartas cada um é raro alguém ficar sem um naipe: se você joga por último e pode levar a vaza com pontos, leve-a. E se tiver um Três sem o seu Ás, tente salvá-lo jogando antes uma carta alta do mesmo naipe, melhor o Rei que o Cavalo.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Núñez Elvira o apresenta como uma «variação sobre um tema», o do Tute, como em algumas composições musicais. Joga-se com as cartas e as obrigações do Tute, mas sem cantos, e o nome vem da aritmética: 129 pontos por mão entre três jogadores dá 43 para cada um. Tradicionalmente jogava-se a dinheiro, cobrando e pagando por cada ponto, e a partida durava o que os jogadores combinassem.',
      ],
    },
  ],

  tuteGanaPierde: [
    {
      titulo: 'O objetivo',
      texto: [
        'Jogam 3, cada um por si, com o baralho espanhol de 40 cartas sem os dois: 36 cartas, 12 para cada um.',
        'Ao fim de cada mão é preciso ter feito mais pontos que todos ou menos que todos. Quem fica no meio leva uma penalidade. A partida termina quando alguém chega a 6 penalidades (ou a 3, se mudar nas opções), e ganham os que tiverem menos.',
      ],
    },
    {
      titulo: 'O que vale cada carta',
      texto: [
        'Como no Tute: da mais forte à mais fraca, o Ás, o Três, o Rei, o Cavalo, o Valete, e depois o 7, o 6, o 5 e o 4.',
        'O Ás vale 11 pontos, o Três 10, o Rei 4, o Cavalo 3 e o Valete 2; as demais não valem nada. Quem ganha a última vaza marca 10 a mais, os 10 da última: 130 pontos por mão.',
      ],
    },
    {
      titulo: 'Como se joga uma vaza',
      texto: [
        'Sai quem vem depois de quem dá, e quem ganha uma vaza sai na seguinte. Ganha o trunfo mais alto ou, se não há trunfos, a carta mais forte do naipe que saiu.',
        'É obrigatório seguir o naipe e superar a carta que está ganhando se puder. Sem o naipe, se já há trunfo, é preciso cortar e superar o trunfo mais alto se puder; se não puder superá-lo, pode jogar a carta que quiser. Enquanto não há trunfo, sem o naipe joga-se qualquer coisa. A mesa só deixa jogar as cartas permitidas.',
      ],
    },
    {
      titulo: 'O trunfo e os cantos',
      texto: [
        'A mão começa sem trunfo. Quando o Rei e o Cavalo do mesmo naipe caem numa vaza, quem a ganha é obrigado a cantar quarenta: marca 40 pontos, e esse naipe é trunfo a partir da vaza seguinte.',
        'Depois disso, cada vez que o Rei e o Cavalo de outro naipe caem juntos, quem ganha a vaza canta vinte: mais 20 pontos. A mão pode terminar sem que apareça trunfo.',
      ],
      ejemplo: 'cuarenta',
    },
    {
      titulo: 'Quem leva a penalidade',
      texto: [
        'Se os três têm pontos diferentes, o do meio. Se dois empatam, os que não têm o mínimo: o terceiro se tiver mais que eles, ou os dois se o terceiro tiver menos.',
      ],
      ejemplo: 'penalizacion',
    },
    {
      titulo: 'Variante: o Tute cabrón',
      texto: [
        'Com a opção Tute cabrón joga-se a 3 ou a 4. Com 4 usa-se o baralho de 40 cartas, com os dois, e cada um recebe 10. As vazas, o trunfo e os cantos são como sempre; com 4, se numa vaza caem dois pares, quem a ganha canta os dois.',
        'No fim da mão, leva a penalidade quem não fez nenhuma vaza. Se todos fizeram alguma, quem passa de 100 pontos. Se ninguém passa de 100, os que não têm sozinhos nem o máximo nem o mínimo de pontos: com 4, normalmente dois.',
        'Quando alguém chega ao limite de penalidades, a partida continua enquanto houver empate entre os que têm menos.',
      ],
      ejemplo: 'cabron',
    },
    {
      titulo: 'Como jogar uma carta',
      texto: [
        'Arraste a carta até a mesa, ou toque nela e toque na mesa. Com um toque duplo também se joga.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Com as suas cartas na mão, decida se vai tentar fazer mais pontos que todos ou menos, e mude de ideia se os outros facilitarem.',
        'Se for atrás do menos, nunca saia com um Rei: alguém jogará o Cavalo para que você cante. E carregue os seus Ases e Três nas vazas que os outros levarem.',
        'Repare em quem quer perder: se alguém não para de carregar Ases e Três, obrigue-o a levar uma vaza assim que puder.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É uma variante do Tute, o jogo de vazas com cantos mais popular da Espanha, na qual se ganha ao contrário do normal. Núñez Elvira a descreve, considerando-a um dos poucos passatempos em que, pela rapidez e pelos planos que mudam, se joga rindo. A sua ideia, ganhar fazendo o contrário, é a mesma de outros jogos de «ganha-perde».',
      ],
    },
  ],

  burroBazas: [
    {
      titulo: 'O objetivo',
      texto: [
        'Um jogo de vazas sem trunfo de 3 a 6 jogadores, com o baralho espanhol de 48 cartas (com oitos e noves). É preciso ficar sem cartas: o último que ainda tiver alguma é o burro e leva uma penalidade.',
        'A partida termina quando alguém chega a 3 penalidades (ou a 5, se escolher nas opções), e ganham os que tiverem menos.',
      ],
    },
    {
      titulo: 'A distribuição',
      texto: [
        'Cada um recebe 4 cartas e o resto fica virado para baixo no monte. Sai quem vem depois de quem dá, e a cada mão dá o seguinte.',
      ],
    },
    {
      titulo: 'As vazas',
      texto: [
        'Quem sai joga a carta que quiser. Os demais têm que seguir o naipe, mas não é preciso jogar uma carta mais alta. Ganha a carta mais alta do naipe que saiu, do Rei até o Ás: aqui o Ás é a mais baixa. Quem ganha sai na seguinte.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Sem o naipe',
      texto: [
        'Se você não tem o naipe, compra do monte até tirar uma carta desse naipe e a joga; as outras que comprar ficam na sua mão. Quando o monte acaba, quem não tem o naipe passa sem jogar carta.',
      ],
      ejemplo: 'robar',
    },
    {
      titulo: 'O burro',
      texto: [
        'Quem fica sem cartas deixa de jogar, e os outros continuam até só um ter cartas: esse é o burro. Se os últimos ficam sem cartas na mesma vaza, não há burro.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Acompanhe as cartas que saem para saber quais das suas já são as mais altas do naipe. Quando sair, jogue-as: você ganha a vaza e volta a sair.',
        'Ao sair, escolha um naipe de que os outros tenham poucas cartas: quem não o tiver vai ter que comprar. E procure não ficar sem um naipe do qual ainda restam cartas, ou quem vai comprar é você.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Com o nome de Burro jogam-se vários jogos diferentes na Espanha e na América Latina. Este, de vazas e sem trunfo, joga-se em várias regiões espanholas, embora a sua origem não seja clara. Parece-se com jogos de outros países nos quais também é preciso se livrar das cartas seguindo o naipe, como o inglês «Getaway» ou o indiano «Bhabhi», e como neles quem perde é «o burro».',
      ],
    },
  ],

  spider: [
    {
      titulo: 'O objetivo',
      texto: [
        'É uma paciência com dois baralhos franceses: 104 cartas. Você ganha quando forma 8 sequências do Rei ao Ás, cada uma de um só naipe: completas, elas saem sozinhas da mesa.',
        'Com 1 naipe todas as cartas são de espadas e é bem acessível; com 2 ou 4 naipes é muito mais difícil.',
      ],
    },
    {
      titulo: 'As colunas',
      texto: [
        'Há 10 colunas com cartas viradas para baixo e só a última virada para cima. Você pode pôr uma carta sobre outra exatamente um número acima, seja do naipe que for: um 7 sobre qualquer 8. Numa coluna vazia pode ir qualquer carta.',
        'Quando uma carta virada para baixo fica no fim da sua coluna, ela se vira sozinha.',
      ],
      ejemplo: 'escaleraSpider',
    },
    {
      titulo: 'Mover sequências',
      texto: [
        'Várias cartas só podem ser movidas juntas se formam uma sequência descendente do mesmo naipe, como 9, 8 e 7 de espadas. Se os naipes estiverem misturados, só se move a parte final de um mesmo naipe.',
      ],
    },
    {
      titulo: 'O monte',
      texto: [
        'No alto está o monte com as cartas que sobram. Ao tocá-lo, distribui-se uma carta virada para cima no fim de cada coluna (há 5 distribuições). Não se pode distribuir se alguma coluna estiver vazia, a não ser que permita nas opções.',
      ],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Arraste uma carta (ou uma sequência) até o destino, ou toque nela e toque no destino: iluminam-se os lugares aonde pode ir. Com um toque duplo ela vai ao melhor lugar possível.',
        'Você pode desfazer quantos movimentos quiser, inclusive as distribuições.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Procure esvaziar uma coluna: é o melhor lugar para reorganizar.',
        'Antes de distribuir, coloque tudo o que puder: a distribuição vai cobrir as suas sequências.',
        'Quando puder escolher, ponha as cartas sobre outras do mesmo naipe.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É uma das paciências de dois baralhos mais conhecidas, e já aparece em livros de paciências do começo do século XX. Acredita-se que o nome («aranha») venha das oito sequências completas que é preciso formar, como as oito patas de uma aranha. Ficou muito popular quando chegou ao Windows em 1998.',
      ],
    },
  ],

  mus: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se com o baralho espanhol de 40 cartas, quatro jogadores em duas duplas: o seu parceiro fica à sua frente. Cada um recebe 4 cartas.',
        'As duplas ganham pedras apostando em quatro lances. A primeira a chegar a 40 pedras ganha o jogo, e a partida é a melhor de 3 jogos (pode-se mudar nas opções).',
      ],
    },
    {
      titulo: 'O mão e o mus',
      texto: [
        'O «mão» é quem vem depois de quem dá: sempre fala primeiro e ganha todos os empates.',
        'Antes de apostar, cada um diz «mus» se quer trocar cartas ou «corto» se não. Se os quatro dizem mus, cada um descarta de 1 a 4 cartas e recebe outras tantas, e pergunta-se de novo. Assim que alguém corta, começam os lances.',
      ],
    },
    {
      titulo: 'Os oito reis',
      texto: [
        'Costuma-se jogar com oito reis: os três contam como Reis e os dois como Ases. Da maior à menor: Rei, Cavalo, Valete, 7, 6, 5, 4 e Ás.',
      ],
      ejemplo: 'ochoReyes',
    },
    {
      titulo: 'Os quatro lances',
      texto: [
        'Grande: ganha quem tem as cartas mais altas (compara-se a mais alta, depois a seguinte…). Pequena: ganha quem tem as mais baixas.',
        'Pares: um par (duas iguais), trinca (três iguais) ou duplas (dois pares ou quatro iguais). As duplas ganham da trinca e a trinca do par.',
        'Jogo: somam-se as cartas (as figuras 10, o Ás 1, as demais o seu número). Há jogo com 31 ou mais, e o melhor é 31, depois 32, 40, 37, 36, 35, 34 e 33. Se ninguém tem jogo, joga-se o Ponto: ganha a soma mais alta.',
      ],
      ejemplo: 'jugadas',
    },
    {
      titulo: 'As apostas',
      texto: [
        'Em cada lance, por turnos começando pelo mão, você pode passar, apostar 2 ou 5 pedras ou ir com tudo com um órdago. Diante de uma aposta, responde primeiro o adversário seguinte e, se ele recusa, o seu parceiro: podem aceitar, recusar, subir ou ir com tudo.',
        'Se aceitam, o lado com a melhor jogada cobra no final. Se recusam, o lado que apostou cobra o que já se tinha aceitado, ou 1 pedra. Um órdago aceito se resolve na hora: quem ganha esse lance ganha o jogo inteiro.',
        'Em Pares e Jogo só apostam os que têm a jogada; ao chegar esses lances, mostra-se quem a tem.',
      ],
    },
    {
      titulo: 'A contagem',
      texto: [
        'No final as cartas são mostradas e os lances se contam em ordem. A Grande e a Pequena passadas valem 1 pedra. Em Pares, o lado que ganha cobra também 1 pelo par, 2 pela trinca e 3 pelas duplas de cada jogador; em Jogo, 3 pelo 31 e 2 por qualquer outro jogo; o Ponto vale 1.',
        'Assim que um lado chega a 40 ganha o jogo, mesmo que faltem lances para contar.',
      ],
    },
    {
      titulo: 'Mus de 2 ou de 3',
      texto: [
        'Nas opções se pode jogar com 2 ou 3 jogadores, cada um por conta própria. As cartas, o mus, os lances e a contagem são os mesmos, mas as pedras e os jogos são de cada um, e em Pares e Jogo cada um cobra só pela sua mão.',
        'Com 3, a uma aposta respondem por turno os outros dois. Quem não quer desiste do lance: já não fala nele nem cobra a sua aposta, mesmo com a melhor jogada. Se ninguém quer, quem apostou cobra o que já se tinha aceitado ou 1 pedra; se alguém quer, a aposta fica para o melhor dos que continuam. Um órdago aceito se decide entre quem o lançou e os que o aceitaram.',
      ],
      ejemplo: 'tresJugadores',
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Aperte «Mus» ou «Corto». Para descartar, toque nas cartas que quer trocar e aperte «Descartar». Nos lances, os botões mostram só o que você pode dizer. No centro você verá como vai cada lance e ao lado de cada jogador o último que ele disse.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Ser mão é uma grande vantagem: com jogadas iguais, você ganha.',
        'Não aceite apostas grandes com mãos médias: cada pedra conta.',
        'Um órdago de blefe só funciona se o adversário não tiver uma boa jogada.',
        'Corte o mus quando a sua mão já for boa para algum lance (duplas, trinca ou 31): assim os adversários não podem melhorar com o descarte.',
        'Repare em quantas cartas cada adversário pede: quem pede quatro não tinha nada para guardar; quem pede uma costuma já estar bem servido de pares ou de jogo.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É o jogo de cartas de apostas mais famoso da Espanha, provavelmente nascido no País Basco por volta do século XVIII. Há várias explicações para o nome (do basco «musu», beijo, ou de um jogo francês), e nenhuma é certa. Joga-se em duplas, com sinais permitidos, e há campeonatos no mundo inteiro.',
      ],
    },
  ],

  pocha: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se com o baralho espanhol de 40 cartas, contra o computador, a 3 ou 4 jogadores. Cada um joga por si.',
        'Em cada mão é preciso acertar quantas vazas você vai ganhar, nem uma a mais nem uma a menos. Ao fim da partida ganha quem tiver mais pontos.',
      ],
    },
    {
      titulo: 'As mãos',
      texto: [
        'Na primeira mão distribui-se 1 carta a cada jogador, na segunda 2, e assim até o máximo; depois desce de volta até 1. Na partida curta o máximo é 5 (9 mãos); na completa chega-se a distribuir o baralho inteiro.',
        'A cada mão dá o seguinte.',
      ],
    },
    {
      titulo: 'O trunfo',
      texto: [
        'Depois da distribuição vira-se a carta seguinte do monte: o seu naipe é o trunfo. Se o baralho inteiro é distribuído, o trunfo é marcado pela última carta de quem dá, que todos podem ver.',
      ],
    },
    {
      titulo: 'Os pedidos',
      texto: [
        'Antes de jogar, cada um diz quantas vazas vai fazer, começando por quem vem depois de quem dá. Pode-se pedir de 0 até o número de cartas da mão.',
        'Quem dá pede por último e não pode escolher o número que faria os pedidos somarem tantas vazas quanto cartas: assim alguém sempre falha. Essa regra pode ser desativada nas opções.',
      ],
    },
    {
      titulo: 'Como se joga uma vaza',
      texto: [
        'Sai quem vem depois de quem dá. É obrigatório seguir o naipe que saiu e, se puder, ganhar a vaza. Se não tiver esse naipe, é preciso jogar trunfo e superar o trunfo da mesa se puder. Se não tiver nem o naipe nem trunfos, joga qualquer carta.',
        'Ganha o trunfo mais alto ou, se não houver, a carta mais forte do naipe que saiu. Da mais forte à mais fraca: Ás, 3, Rei, Cavalo, Valete, 7, 6, 5, 4 e 2. Quem ganha sai na seguinte.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Os pontos',
      texto: [
        'Se você faz exatamente as vazas que pediu, marca 10 pontos mais 5 por cada vaza pedida. Se erra, perde 5 pontos por cada vaza de diferença, a mais ou a menos.',
      ],
      ejemplo: 'puntosPocha',
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Para pedir, aperte o botão com o número de vazas. Ao lado de cada jogador você verá o seu pedido, as vazas que tem e os seus pontos.',
        'Para jogar, arraste a carta até a mesa, ou toque nela e toque na mesa; com um toque duplo também se joga. Só se iluminam as cartas que você pode jogar.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Os Ases e os trunfos altos costumam ganhar uma vaza; os demais, quase nunca.',
        'Pedir 0 também vale 10 pontos: com uma mão fraca, procure não ganhar nenhuma.',
        'Depois de fazer as suas vazas, livre-se das cartas altas nas vazas que outro está ganhando.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo espanhol de vazas e pedidos que se jogou muito no século XX, em casas e bares. É da família do Oh Hell inglês, no qual cada jogador diz quantas vazas vai ganhar antes de jogar. A origem do nome não é clara.',
      ],
    },
  ],

  pinacle: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se com dois baralhos franceses e 4 curingas (108 cartas), contra o computador: a 2 jogadores, ou a 4 em duplas (o seu parceiro fica à sua frente e os pontos dos dois se somam).',
        'Jogam-se mãos até alguém chegar a 1500 pontos ao fim de uma mão. Ganha quem tiver mais pontos.',
      ],
    },
    {
      titulo: 'As cartas',
      texto: [
        'Os 4 curingas e os 8 dois são coringas: substituem qualquer carta numa combinação. Um dois nunca conta como carta normal.',
        'Valores: curinga 30, dois 20, Ás 15, do 8 ao Rei 10, e do 3 ao 7 5.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'O turno',
      texto: [
        'Cada um recebe 11 cartas, e uma se põe virada para cima para começar o lixo.',
        'No seu turno, primeiro você compra: a carta de cima do monte, ou o lixo inteiro. Só pode levar o lixo se puder baixar a sua carta de cima nesse mesmo turno, e a primeira coisa que baixar tem que incluí-la.',
        'Depois pode baixar combinações, acrescentar cartas às suas (ou às do seu parceiro) e trocar coringas. O turno termina quando você descarta uma carta no lixo.',
      ],
    },
    {
      titulo: 'As combinações',
      texto: [
        'Trinca: 3 ou mais cartas do mesmo número, do 3 ao Ás, de qualquer naipe (até 11).',
        'Sequência: 3 ou mais cartas seguidas do mesmo naipe, do 3 ao Ás. O Ás só vai em cima.',
        'Cada combinação tem pelo menos 2 cartas normais. Numa sequência, cada coringa ocupa um lugar concreto.',
        'Se você tem a carta que um coringa substitui numa das suas combinações, pode trocá-la: na sequência a carta ocupa o seu lugar e o coringa passa para uma ponta; na trinca a carta se acrescenta. Cada troca dá um bônus.',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'Fim da mão e pontos',
      texto: [
        'A mão termina quando alguém fica sem cartas (bate) ou o monte acaba.',
        'Cada lado soma o valor das suas combinações e subtrai o que resta na mão. Bater dá 20; se bate sem baixar coringas, o que baixou nesse turno vale o dobro; e se bate baixando tudo de uma vez, sem ter baixado antes, tudo do seu lado vale o dobro (o quádruplo sem coringas).',
        'Algumas combinações têm bônus: o Pinacle (11 cartas iguais) vale 3000 baixado de uma vez e 1500 aos poucos; a sequência completa do 3 ao Ás, 1000 natural, 800 ou 750 com um ou dois coringas do seu naipe e 550 mista; e 8, 7 ou 6 Ases ou figuras iguais sem coringas também têm bônus.',
      ],
    },
    {
      titulo: 'O barbelé',
      texto: [
        'Se o seu lado começa a mão com 750 pontos ou mais, está em barbelé: a primeira combinação do seu lado na mão tem que somar pelo menos 70. Se não chegar ao descartar, as cartas voltam à sua mão e o seu lado perde 50 pontos.',
      ],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Toque no monte ou no lixo para comprar. Toque em cartas da mão para escolhê-las e aperte «Baixar» para formar uma combinação nova, ou toque numa das suas combinações para acrescentá-las. Para trocar um coringa, escolha a carta e toque no coringa.',
        'Para descartar, escolha uma só carta e aperte «Descartar». Você pode ordenar a mão por naipe ou por número e ver o lixo inteiro.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Um lixo grande costuma compensar: o que você baixa conta a seu favor e o que fica na mão, contra.',
        'Não descarte cartas que o adversário possa acrescentar às suas combinações.',
        'Guardar as combinações para bater de uma vez pode dobrar a mão, mas se o adversário bater antes, tudo o que estiver na sua mão conta contra você.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Vem do Bezique francês e chegou aos Estados Unidos com os imigrantes alemães e suíços no século XIX, onde foi chamado de «Pinochle». Joga-se com um baralho duplo que só tem do 9 ao Ás.',
      ],
    },
  ],

  red: [
    {
      titulo: 'O objetivo',
      texto: [
        'Jogue com os seus amigos, cada um do seu celular ou computador, qualquer um dos jogos com IA. Os lugares que ninguém ocupar são jogados pelo computador.',
      ],
    },
    {
      titulo: 'O servidor',
      texto: [
        'A versão publicada se conecta sozinha ao servidor de salas on-line: não há nada a configurar.',
        'Se preferir jogar na sua rede local, inicie um servidor num computador com «pnpm servidor» e escreva o endereço dele na tela on-line, por exemplo ws://192.168.1.20:8787. Isso só funciona no navegador, não no aplicativo.',
      ],
    },
    {
      titulo: 'Criar e entrar',
      texto: [
        'Quem cria a sala escolhe o jogo, as opções e o nível da IA, e recebe um código de 5 letras. Os outros escolhem «Entrar» e escrevem esse código e o seu nome.',
        'O mais rápido: nas opções de qualquer jogo com IA, escreva o seu nome on-line e aperte «Começar on-line». A sala é criada com essas opções. Também pode ir a «Jogar on-line», apertar «Criar sala» e escolher o jogo por família ou com o buscador.',
        'Para convidar, aperte «Convidar» na sala de espera e envie o link pelo WhatsApp ou como preferir. Quem o abrir entra direto na sala (se for a primeira vez que joga on-line, só precisa escrever o nome). Se tiver o aplicativo instalado, o link o abre.',
        'Na sala de espera cada um pode mudar para um lugar livre. Quando todos estiverem, o anfitrião aperta «Começar».',
      ],
    },
    {
      titulo: 'O modo assistido on-line',
      texto: [
        'Quem cria a sala decide se o modo assistido é permitido, e a sala de espera avisa todos antes de começar. Se for permitido, cada jogador o ativa ou desativa na mesa: sugere jogadas, comenta as suas e dá dicas, sem que os outros vejam.',
        'On-line ele não explica por que os adversários jogam como jogam: para isso seria preciso ver as cartas deles.',
      ],
    },
    {
      titulo: 'Se a conexão cair',
      texto: [
        'Se alguém recarregar a página ou perder a conexão, volta ao seu lugar sozinho. Se demorar mais de 10 segundos, a IA joga por ele até que volte.',
        'No final, o anfitrião pode pedir a revanche com os mesmos lugares.',
      ],
    },
  ],
  cuatroEnRaya: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se entre dois, cada um com peças de uma cor, num tabuleiro em pé de 7 colunas e 6 linhas. Ganha a rodada quem consegue quatro peças suas seguidas na horizontal, na vertical ou na diagonal.',
      ],
    },
    {
      titulo: 'Soltar uma peça',
      texto: [
        'Por turnos, cada um solta uma peça numa coluna que tenha espaço. A peça cai até a casa livre mais baixa dessa coluna: não pode ficar no ar. Uma coluna cheia não aceita mais peças.',
      ],
    },
    {
      titulo: 'Quatro em linha',
      texto: [
        'Assim que alguém junta quatro peças suas em linha, ganha a rodada. A linha pode ser horizontal, vertical ou diagonal, para qualquer um dos dois lados.',
      ],
      ejemplo: 'linea',
    },
    {
      titulo: 'Empates e rodadas',
      texto: [
        'Se o tabuleiro encher sem que ninguém faça linha, a rodada empata e não conta para ninguém.',
        'Antes de começar você escolhe quantas rodadas ganhas são necessárias: uma, três ou cinco. Cada rodada começa com quem não começou a anterior. Nas partidas a 3 ou 5 rodadas você pode terminar antes, com o placar das rodadas jogadas.',
      ],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Na sua vez, as casas das colunas com espaço se iluminam: toque em qualquer uma e sua peça cai até o lugar. Com o teclado, mova-se com as setas e solte com Enter. Ao terminar uma rodada, a linha vencedora fica destacada; toque em «Próxima rodada» para continuar.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Jogue pelo centro: a coluna do meio faz parte de mais linhas que qualquer outra.',
        'Antes de soltar, veja se o adversário tem três em linha com a quarta casa pronta, e tape-a. Repare também na casa que fica livre em cima da sua: às vezes dá ao adversário justamente a que ele precisa.',
        'A melhor jogada cria duas ameaças ao mesmo tempo: o adversário só consegue tapar uma.',
      ],
      ejemplo: 'bloquear',
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Os jogos de alinhar peças são muito antigos, e o de soltá-las num tabuleiro em pé para que caiam pelo próprio peso ficou popular nos anos setenta do século XX. Em 1988 provou-se com computadores que quem começa ganha sempre se puser a primeira peça no centro e jogar perfeito. A IA deste app não joga perfeito: olha várias jogadas à frente, mais no nível difícil.',
      ],
    },
  ],
  domino: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se com as 28 peças do duplo seis: cada uma tem dois números de 0 a 6, e os seus pontos são a soma. O normal é jogar 4 em duplas, com o parceiro à frente; também se pode jogar de 2 a 4, cada um por si. Ganha a partida a primeira dupla (ou jogador) que chegar a 100 pontos.',
      ],
    },
    {
      titulo: 'A distribuição e a saída',
      texto: [
        'Cada um recebe 7 peças. Com menos de 4 jogadores sobram peças: formam o monte, viradas para baixo.',
        'Na primeira mão sai quem tem a maior peça dupla (com 4, o duplo seis), e sai com ela. Nas seguintes sai quem ganhou a mão anterior, com a peça que quiser.',
      ],
    },
    {
      titulo: 'Jogar, comprar e passar',
      texto: [
        'Por turnos, cada um joga uma peça que encaixe numa das duas pontas da linha: o número que encosta tem de ser igual. As duplas vão atravessadas.',
        'Se não tiver nenhuma peça que encaixe, compra do monte até poder; se não houver monte, passa, e todos sabem que você não tem esses números.',
      ],
    },
    {
      titulo: 'Bater e fechar',
      texto: [
        'A mão termina quando alguém joga a última peça (bate): o seu lado marca os pontos das peças que restam aos adversários.',
        'Se ninguém puder jogar e não houver monte, o jogo fecha: ganha o lado com menos pontos na mão e marca os dos adversários. Se empatarem, ninguém marca.',
      ],
      ejemplos: ['puntos', 'cierre'],
    },
    {
      titulo: 'As opções',
      texto: [
        'Com duplo 9, o dominó cubano, joga-se com 55 peças, do branco ao nove duplo, e de 2 a 6 jogadores: 10 peças para cada um (9 com 6) e o resto vai para o monte. Com 4 dá para jogar em duplas; com 5 e 6, cada um por si.',
        'Se você não tem peça que encaixe, conforme a opção compra até poder jogar (o normal), compra só uma (se encaixar, joga; se não, passa com ela) ou passa sem comprar. Sem comprar, o monte fica de lado, e a mão se fecha assim que ninguém pode jogar.',
        'Com a capicua, se você bate com uma peça que encaixa nas duas pontas da linha, e essas pontas são diferentes, a mão vale o dobro: por exemplo, com as pontas em 3 e 5, bater com o 3-5.',
      ],
    },
    {
      titulo: 'As pontuações',
      texto: [
        'Além da clássica, há três pontuações em que também se marca durante a mão, conforme ficam as pontas depois de cada peça. Cada ponta vale seu número, ou o dobro se for um duplo; a primeira peça conta inteira. A jogada que pontua mostra «+N» e marca na hora.',
        'Sempre cinco (ou Muggins): se a soma das pontas for múltiplo de 5, seu lado marca essa soma. Por exemplo, com o duplo 4 numa ponta e um 2 na outra, 10 pontos. No fim, marca-se o que sobra aos adversários arredondado a 5 (ou, no jogo fechado, a diferença). Com duplo 6, 5 peças para cada um com 3 ou 4 jogadores. Joga-se a 100, 150 ou 200.',
        'Três e cincos: um ponto por cada 3 e outro por cada 5 que cabem na soma: 15 vale 8, 10 vale 2 e 9 vale 3. No fim, um ponto por cada 5 do arredondado. Joga-se a 31, 61 ou 121.',
        'Bergen: deixar as duas pontas no mesmo número vale 2, ou 3 se uma delas for um duplo, e sair com um duplo vale 2. Ganhar a mão vale 1; no jogo fechado ganha quem tem menos duplos e, se empatarem, menos pontos. Recebem-se 6 peças, compra-se uma e na primeira mão sai o duplo mais baixo. Joga-se a 10, 15 ou 21.',
        'Em todas, a partida se decide no fim da mão: mesmo que alguém passe dos pontos no meio da mão, joga-se até o fim. A capicua é só da clássica.',
      ],
    },
    {
      titulo: 'O Ganha-perde',
      texto: [
        'Com a pontuação Ganha-perde, o objetivo se inverte: ganha a mão quem fica com mais pontos na mão, e marca os dos outros. Bater não serve para ganhar: quem joga a última peça fica com 0. Se os que têm mais empatarem, ninguém marca.',
        'Joga-se com duplo 6, de 3 ou 4 jogadores, cada um por si, com 7 peças cada um. Na mão seguinte sai quem ganhou a anterior. Joga-se a 50, 100 ou 200.',
      ],
      ejemplos: ['ganaPierde'],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Na sua vez, as suas peças que encaixam ficam destacadas: toque numa para jogá-la. Se encaixar nas duas pontas, escolha junto a qual a coloca. Se não tiver nenhuma, toque em «Comprar» ou «Passar». A linha dobra em filas quando não cabe.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Livre-se cedo das duplas e das peças de muitos pontos: são as que mais pesam se ficar com elas.',
        'Fique com números variados para ter resposta. Repare no que cada um passa: se o adversário à sua direita passou com um 4, jogue-lhe um 4; e não feche ao seu parceiro os números que ele não tem.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'As peças de dominó vêm da China, onde já se jogava com elas há séculos, e o jogo chegou à Itália no século XVIII; dali espalhou-se pela Europa e, com os emigrantes, pela América. O nome costuma ser relacionado com o «dominó», um capuz preto forrado de branco, pela cor das peças antigas. Hoje é o jogo de bar por excelência em Espanha, Cuba, Porto Rico ou Venezuela, quase sempre em duplas.',
      ],
    },
  ],
  matador: [
    {
      titulo: 'O objetivo',
      texto: [
        'É um dominó de somar, com as 28 peças do duplo seis e de 2 a 4 jogadores, cada um por si. Em vez de casar números iguais, a peça que você joga tem de somar 7 com a ponta que toca. Ganha a partida quem chega primeiro a 100 pontos.',
      ],
    },
    {
      titulo: 'A distribuição e a saída',
      texto: [
        'Com 2 jogadores, cada um recebe 7 peças; com 3 ou 4, 5. As que sobram formam o monte, viradas para baixo.',
        'Na primeira mão sai quem tem a dupla mais alta (sem duplas, a peça com mais pontos), e sai com ela. Nas seguintes sai quem ganhou a mão anterior, com a peça que quiser.',
      ],
    },
    {
      titulo: 'Jogar: somar 7',
      texto: [
        'Na sua vez, cada um joga uma peça junto a uma das duas pontas da linha, com o número que toca somando 7 com ela: junto a um 5 vai um 2, junto a um 6 um 1 e junto a um 3 um 4. Um 0 numa ponta é um branco: nenhum número soma 7 com ele.',
      ],
      ejemplos: ['suma'],
    },
    {
      titulo: 'As matadoras',
      texto: [
        'As matadoras são as peças que já somam 7 (6-1, 5-2 e 4-3) e a dupla branca (0-0). Jogam-se em qualquer ponta sem somar: ficam atravessadas, e quem a joga escolhe qual dos seus dois números deixa aberto. São as únicas que cobrem um branco.',
      ],
    },
    {
      titulo: 'Comprar e passar',
      texto: [
        'Enquanto o monte tiver mais de 2 peças, na sua vez você pode comprar em vez de jogar, mesmo tendo peça: compra uma e continua a ser a sua vez. As 2 últimas do monte não se compram. Se não puder jogar nem comprar, passa.',
      ],
    },
    {
      titulo: 'Batida e jogo fechado',
      texto: [
        'A mão termina quando alguém joga a sua última peça (bate): marca os pontos das peças que restam a todos os outros.',
        'Se ninguém puder jogar nem comprar, o jogo está fechado: ganha quem tem menos pontos na mão e marca o que cada adversário tem a mais. Se dois empatarem com o menor, ninguém marca.',
      ],
      ejemplos: ['cierre'],
    },
    {
      titulo: 'As opções',
      texto: [
        'Com duplo 9 joga-se com 55 peças, de 2 a 6 jogadores e 7 peças para cada um. As peças têm de somar 10, e as matadoras são a 0-0 e as que somam 10 (9-1, 8-2, 7-3, 6-4 e 5-5). Joga-se a 200.',
        'A partida pode jogar-se a 50, 100 ou 200 pontos.',
      ],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Na sua vez, as peças que você pode jogar ficam destacadas, e as matadoras têm uma risca dourada. Toque numa para jogá-la; se puder ser jogada de várias formas, escolha junto a que ponta e, com uma matadora, que número deixa. «Comprar» aparece enquanto houver mais de 2 peças no monte.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Livre-se cedo das peças com muitos pontos e guarde as matadoras para quando não tiver outra.',
        'Um branco numa ponta obriga o próximo a ter uma matadora: se ele já passou diante de um branco, deixe-lhe outro. Repare também no que cada um passa: não tem o número que somava 7.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'O Matador aparece nos livros de jogos ingleses do século XIX entre os dominós de bloqueio, e em inglês também é chamado «All Sevens» (todos setes). O nome costuma explicar-se pelas peças que «matam» qualquer ponta. Não se sabe bem onde nasceu, e hoje é jogado sobretudo pelos apaixonados pelo dominó.',
      ],
    },
  ],
  trenMexicano: [
    {
      titulo: 'O objetivo',
      texto: [
        'É um dominó com as 91 peças do duplo 12, de 2 a 8 jogadores, cada um por si. Cada um aumenta o próprio trem a partir da estação do centro, e há também um trem comum, o mexicano. Jogam-se 13 mãos e ganha quem somar menos pontos no final.',
      ],
    },
    {
      titulo: 'A distribuição e a saída',
      texto: [
        'A primeira mão se joga com o duplo 12 no centro, como estação; a segunda com o duplo 11, e assim até o duplo branco na última. Esse duplo é separado e o resto é embaralhado.',
        'Com 2 a 4 jogadores, cada um recebe 15 peças; com 5 ou 6, 12; e com 7 ou 8, 10. As que sobram formam o monte. Em cada mão começa o jogador seguinte ao que começou a anterior.',
      ],
    },
    {
      titulo: 'Jogar nos trens',
      texto: [
        'Na sua vez, você joga uma peça que encaixe na ponta de um trem: o seu próprio trem, o trem mexicano ou o trem aberto de outro jogador. Um trem vazio sai do número da estação.',
        'Seu trem fica fechado para os outros até você passar: então fica aberto e qualquer um pode jogar nele. Quando você volta a jogar no seu trem, ele se fecha de novo. O trem mexicano está sempre aberto.',
      ],
      ejemplos: ['donde'],
    },
    {
      titulo: 'Os duplos',
      texto: [
        'Quando você joga um duplo, joga de novo para cobri-lo com uma peça desse número no mesmo trem. Se não puder, compra; se continuar sem poder, passa e seu trem fica aberto.',
        'Enquanto o duplo não estiver coberto, ninguém pode jogar em outro trem: o seguinte tem de cobri-lo, ou comprar e passar.',
      ],
      ejemplos: ['doble'],
    },
    {
      titulo: 'Comprar e passar',
      texto: [
        'Se nenhuma peça encaixa em nenhum trem, você compra uma do monte. Se agora puder jogar, joga; se não, passa e seu trem fica aberto. Com o monte vazio, passa direto.',
      ],
    },
    {
      titulo: 'O fim da mão',
      texto: [
        'A mão termina quando alguém joga a última peça, ou quando, com o monte vazio, todos passam seguidos. Cada um soma os pontos das peças que lhe restam; quem ficou sem peças não soma nada.',
      ],
    },
    {
      titulo: 'A partida',
      texto: [
        'Depois da última mão, a do duplo branco, ganha quem tiver menos pontos. Nas opções há uma partida curta de 7 mãos, do duplo 12 ao duplo 6.',
      ],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Em cima está a estação, e embaixo uma fila por trem: o seu, o mexicano e os dos rivais, com as últimas peças e a ponta destacada. Ao lado de cada jogador você vê quantas peças ele tem e seus pontos, e um ponto verde se o trem dele estiver aberto.',
        'Toque numa peça marcada para jogá-la; se encaixar em vários trens, escolha em qual. O trem de um duplo por cobrir fica destacado em dourado.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Jogue no seu trem sempre que puder, para não ter que abri-lo, e deixe o mexicano e os trens abertos para quando não tiver outra.',
        'Livre-se cedo das peças pesadas e dos duplos que puder cobrir: um duplo sem cobrir obriga você a comprar e a deixar seu trem aberto.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'O Trem mexicano é um dominó duplo 12 que ficou popular nos Estados Unidos e no Canadá na segunda metade do século XX. Apesar do nome, não está claro que venha do México, e as regras mudam muito de uma casa para outra: aqui se usam as mais comuns.',
      ],
    },
  ],

  garrafina: [
    {
      titulo: 'O objetivo',
      texto: [
        'É um dominó em cruz com as 28 peças do duplo 6, de 3 ou 4 jogadores, cada um por si. Do duplo do centro sai um braço por jogador, e cada um aumenta o seu. Quem ganha a mão marca os pontos das peças dos outros, e a partida é a 50, 100 ou 200 pontos.',
      ],
    },
    {
      titulo: 'A distribuição e a saída',
      texto: [
        'Cada um recebe 7 peças. Com 3 jogadores sobram 7, que formam o monte: não se compra dele.',
        'Na primeira mão sai quem tem o 6-6 (com 3, se estiver no monte, quem tem o duplo mais alto) e o coloca no centro. Nas seguintes, a saída passa ao jogador seguinte, que sai com o duplo que quiser; se não tiver nenhum, passa ao seguinte. Depois da saída joga quem está à direita de quem saiu, e assim por diante.',
      ],
    },
    {
      titulo: 'Os braços',
      texto: [
        'Seu braço sai do duplo do centro: a primeira peça tem de ter o número dele, e cada peça encaixa na ponta do seu braço.',
        'Se puder jogar no seu braço, você tem de jogar. Também pode jogar no braço do seu vizinho da esquerda (quem joga antes de você) se estiver livre, mas isso é opcional: se só puder jogar ali, também pode passar. Nos outros braços não se joga.',
      ],
      ejemplos: ['donde'],
    },
    {
      titulo: 'Passar e os braços livres',
      texto: [
        'Se não puder jogar no seu braço, você passa, e seu braço fica livre até o fim da mão: a partir daí o jogador à sua direita também pode jogar nele. Mesmo que volte a jogar no seu braço, ele continua livre.',
      ],
    },
    {
      titulo: 'A troca',
      texto: [
        'É uma opção só com 3 jogadores. Quem sai, logo depois de colocar o duplo, pode trocar as peças que lhe restam pelas do monte, ou ficar com as suas. Se não trocar, cada um dos outros pode fazê-lo na sua primeira vez, antes de jogar, enquanto ninguém tiver trocado: só há uma troca por mão.',
        'Quem troca vê o monte, que são as suas peças de antes. Se não ganhar a mão, ela vale o dobro.',
      ],
    },
    {
      titulo: 'O fim da mão',
      texto: [
        'A mão termina quando alguém joga a última peça (dominó), e esse jogador ganha. Também termina quando todos passam seguidos (a cruz está fechada): ganha quem tem menos pontos na mão e, se os que têm menos empatarem, ninguém.',
        'Quem ganha marca os pontos das peças que restam aos outros; o monte não conta.',
      ],
      ejemplos: ['cierre'],
    },
    {
      titulo: 'A partida',
      texto: [
        'A partida termina no fim da mão em que alguém chega aos pontos da partida, e ganha quem tem mais.',
      ],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Em cima está o duplo do centro e, embaixo, uma fila por braço: o seu e os dos rivais, com as últimas peças e a ponta destacada. Um ponto verde marca os braços livres.',
        'Toque numa peça destacada para jogá-la; se encaixar no seu braço e no do seu vizinho, escolha em qual. Quando puder, aparecem os botões «Passar» e, com a troca, «Trocar pelo monte».',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Livre-se cedo das peças pesadas e fique com peças que sigam seu braço: se tiver de passar, seu braço fica livre para quem está à sua direita.',
        'O braço livre do seu vizinho é uma saída a mais: use-o para não ter de passar, ou para guardar as peças que seguem seu braço.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'A Garrafina é uma variante espanhola do dominó em que as peças formam uma cruz em volta do duplo da saída, como a descrevem os manuais de jogos de mesa. As regras, sobretudo as da troca, que na origem tinha apostas, mudam de um lugar para outro: aqui se seguem as da Enciclopedia de los juegos de mesa.',
      ],
    },
  ],

  poquerDados: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se com cinco dados de pôquer, cujas faces são 9, 10, J, Q, K e A, de 2 a 6 jogadores, cada um por si. Cada rodada é de quem consegue a melhor jogada, e ganha a partida quem vencer antes 2, 3 ou 5 rodadas.',
      ],
    },
    {
      titulo: 'A rodada e os lances',
      texto: [
        'Cada rodada é aberta por um jogador, e depois os outros jogam na sua vez. Quem abre muda de uma rodada para outra.',
        'Na sua vez, você joga os cinco dados. Depois pode parar ou jogar de novo: guarda os dados que servem e joga os outros. Também pode jogar de novo um dado que guardou antes.',
        'Quem abre tem até 3 lances, e os que usar são o máximo que os outros têm nessa rodada: se parar no primeiro, todos têm um só lance. Ao chegar ao seu limite, você fica com o que tem.',
      ],
    },
    {
      titulo: 'As jogadas',
      texto: [
        'Da menor para a maior: nada, par, dois pares, trinca, full (uma trinca e um par), sequência (A-K-Q-J-10 ou K-Q-J-10-9), quadra e quina. A sequência ganha do full.',
      ],
      ejemplos: ['jugadas'],
    },
    {
      titulo: 'Os desempates',
      texto: [
        'Com a mesma jogada, ganha a de figura mais alta: uma trinca de K ganha de uma trinca de Q. Se a figura for a mesma, decide a segunda figura (o par menor nos dois pares, o par no full) e depois os dados soltos, do maior para o menor.',
        'Se no fim da rodada dois ou mais tiverem a melhor jogada, iguais em tudo, jogam um desempate: cada um joga os cinco dados uma só vez, e ganha o melhor. Se empatarem de novo, repete-se.',
      ],
      ejemplos: ['desempate'],
    },
    {
      titulo: 'Ases coringa',
      texto: [
        'É uma opção. Cada ás vale pela figura que mais convier, ou como ás: com K, K, K, A e 9 você tem quadra de K. Com coringa dá para formar qualquer jogada, inclusive o full e a sequência.',
      ],
    },
    {
      titulo: 'A partida',
      texto: [
        'Quem ganha uma rodada soma uma rodada ganha. Ganha a partida quem chegar antes ao número de rodadas escolhido: 2, 3 ou 5.',
      ],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Toque num dado para guardá-lo ou soltá-lo; os guardados ficam levantados. "Jogar" joga os outros e mostra quantos lances restam, e "Parar" fica com o que você tem. Na lista da rodada você vê a jogada de cada um e quem está na frente. No fim da rodada aparece um resumo com todas as jogadas.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Guarde seu grupo mais alto e jogue de novo o resto: com mais dois lances, três dados soltos muitas vezes melhoram um par ou uma trinca.',
        'Se você não abre, não arrisque: pare assim que ganhar da melhor jogada da mesa. Se abre, parar cedo com uma boa jogada deixa os outros com menos lances para alcançar você.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Os dados de pôquer, com as figuras do baralho no lugar dos pontos, são usados pelo menos desde o século XIX, e na Espanha são o jogo de copo de dados típico dos bares. As regras mudam de um lugar para outro, sobretudo a ordem da sequência e do full e o valor do ás: aqui seguimos as da Enciclopedia de los juegos de mesa.',
      ],
    },
  ],

  farkle: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se com seis dados, de 2 a 6 jogadores, cada um por si. Na sua vez você joga os dados, separa os que pontuam e decide se continua jogando ou se para. Ganha quem chega antes a 10.000 pontos (ou a 5.000 na partida curta).',
      ],
    },
    {
      titulo: 'A vez',
      texto: [
        'Você começa jogando os seis dados. De cada lance é preciso separar pelo menos um dado que pontue, e você pode separar quantos quiser dos que pontuam. Depois você escolhe: jogar os dados que sobram para somar mais ou parar e marcar os pontos da vez.',
        'Se você separar os seis, joga os seis de novo e continua somando na mesma vez.',
      ],
    },
    {
      titulo: 'A pontuação',
      texto: [
        'Cada 1 vale 100 e cada 5 vale 50. Três dados iguais de um mesmo lance valem 100 vezes o seu número (três 4 são 400), menos três 1, que valem 1.000. A sequência do 1 ao 6 vale 1.000. Os outros dados soltos não pontuam e não podem ser separados.',
        'Só conta o que sai num mesmo lance: dois 2 de um lance e um do seguinte não são uma trinca.',
      ],
      ejemplos: ['puntuacion'],
    },
    {
      titulo: 'O farkle',
      texto: [
        'Se um lance não tem nenhum dado que pontue, é um farkle: você perde os pontos da vez e a vez passa para o seguinte.',
        'Três farkles seguidos tiram também 1.000 pontos do placar, que nunca fica abaixo de 0, e a contagem recomeça. Parar a zera.',
      ],
      ejemplos: ['turno'],
    },
    {
      titulo: 'A entrada',
      texto: [
        'Para marcar pela primeira vez você precisa de pelo menos 500 pontos numa vez. Até lá não pode parar com menos e continua jogando. Depois de entrar, pode parar com qualquer valor.',
      ],
    },
    {
      titulo: 'Ficar com os pontos',
      texto: [
        'É uma opção: depois de um farkle, o seguinte pode ficar com os pontos perdidos. Se o seu primeiro lance pontuar, ele os soma aos da sua vez; se for farkle, eles também se perdem.',
      ],
    },
    {
      titulo: 'O final',
      texto: ['A partida termina assim que alguém chega à meta ao parar, e ganha.'],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'No alto fica o placar de todos, com quem ainda não entrou e os seus farkles seguidos. Toque os dados que quer separar: embaixo você vê quanto valem. “Jogar” separa o escolhido e joga o resto, e “Parar” soma ao placar; os botões só se ativam se o escolhido pontuar. Os dados separados na vez ficam à vista.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Separe só o necessário quando ainda tiver muitos dados: às vezes é melhor separar um 1 e jogar cinco do que separar um 1 e um 5 e jogar quatro.',
        'Com um ou dois dados para jogar, o farkle é muito provável: pare se já tiver algumas centenas de pontos. Com os seis dados de novo, continue jogando.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo de dados de origem incerta que se joga em muitos países com nomes como Dez mil, Zilch ou Hot dice, cada um com a sua pontuação. Aqui segue-se a mais difundida, com a entrada de 500 e a penalidade dos três farkles, e ficar com os pontos como opção.',
      ],
    },
  ],

  cerdo: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se com um dado, de 2 a 6 jogadores, cada um por si. Na sua vez você joga o dado quantas vezes quiser somando o que sai, e para para marcar esses pontos. Ganha quem tem mais quando termina a rodada em que alguém chega a 100 (ou a 50 na partida curta).',
      ],
    },
    {
      titulo: 'A vez',
      texto: [
        'Você começa jogando. Cada lance soma o que sai aos pontos da vez, e depois você escolhe: jogar de novo para somar mais ou parar e marcar os pontos da vez no placar.',
        'Se sair um 1, você perde os pontos da vez e a vez passa ao seguinte. O que você já tinha no placar não se perde.',
      ],
      ejemplos: ['turno'],
    },
    {
      titulo: 'Com dois dados',
      texto: [
        'É uma opção: jogam-se dois dados e somam-se os dois. Se sair um só 1, você perde os pontos da vez; se saírem dois uns, além disso o seu placar volta a 0.',
      ],
    },
    {
      titulo: 'O final',
      texto: [
        'Quando alguém para e chega à meta, os jogadores que vêm depois dele até o último da mesa jogam a sua vez. Depois a partida termina e ganha quem tem mais pontos; se empatarem, quem chegou antes à meta.',
        'Assim o primeiro não ganha só por começar: os que vêm depois têm a chance de passá-lo.',
      ],
      ejemplos: ['final'],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'No alto está o placar de todos, com quem chegou à meta. No meio você vê os pontos da vez e o que teria quem joga se parasse. «Jogar» joga o dado e «Parar» marca os pontos da vez; você só pode parar depois de jogar.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Com um dado, parar com uns 20 na vez é uma boa regra; com dois dados, com uns 15.',
        'Arrisque mais se estiver atrás, e se um rival estiver perto da meta, continue jogando: parar com pouco não vai salvar você. Na última rodada, não pare até passar quem vai na frente.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um dos jogos de dados mais simples. John Scarne foi o primeiro a descrevê-lo por escrito, em 1945, e hoje é usado em aula para explicar a probabilidade e para estudar estratégias ótimas. Aqui se seguem as regras da Enciclopédia dos jogos de mesa espanhola, com a última rodada para os outros, e os dois dados como opção.',
      ],
    },
  ],

  dudo: [
    {
      titulo: 'O objetivo',
      texto: [
        'Cada jogador tem cinco dados sob o seu copo e só vê os seus. Joga-se de 2 a 6, cada um por si. Aposta-se quantos dados de um número há em toda a mesa e quem erra perde um dado. Ganha o último que ainda tiver dados.',
      ],
    },
    {
      titulo: 'A rodada',
      texto: [
        'No começo de cada rodada, todos jogam os dados ao mesmo tempo. Quem abre faz a primeira aposta e depois, na sua vez, cada um sobe a aposta anterior ou duvida dela.',
        'Uma aposta diz uma quantidade e um número: “cinco quatros” quer dizer que, contando os dados de todos, há pelo menos cinco quatros.',
      ],
    },
    {
      titulo: 'As apostas',
      texto: [
        'Para subir é preciso apostar mais dados do mesmo número, ou a mesma quantidade ou mais de um número maior: depois de quatro cincos valem quatro seis ou cinco três, mas não quatro três.',
        'A quantidade nunca passa dos dados que há na mesa.',
      ],
      ejemplos: ['subidas'],
    },
    {
      titulo: 'Os ases',
      texto: [
        'Os ases (os uns) são coringa: contam para o número apostado. Por isso há mais de cada número, e menos ases.',
        'Para passar a apostar ases basta a metade da quantidade, arredondando para cima: depois de cinco quatros valem três ases. Para voltar dos ases para outro número é preciso o dobro mais um: depois de três ases, sete. Quem abre não pode começar com ases.',
      ],
      ejemplos: ['contar'],
    },
    {
      titulo: 'Duvidar e dizer que é exata',
      texto: [
        'Se você acha que a aposta é falsa, diga “Duvido!”: levantam-se os copos e contam-se os dados do número, com os ases. Se houver pelo menos os apostados, quem duvidou perde um dado; se não, quem apostou. Quem perde o dado abre a rodada seguinte.',
        'Dizer que é exata é uma opção: na sua vez você diz que a aposta é exata. Se houver exatamente esses, você recupera um dado (nunca mais de cinco) e, se não, perde um. Nos dois casos você abre a rodada seguinte.',
      ],
      ejemplos: ['dudar'],
    },
    {
      titulo: 'A rodada palafico',
      texto: [
        'Na primeira vez que um jogador fica com um só dado, a rodada seguinte é palafico: ele a abre e pode começar com ases, os ases não são coringa e ninguém pode mudar de número, só subir a quantidade. Cada jogador só tem uma na partida.',
      ],
    },
    {
      titulo: 'O final',
      texto: [
        'Quem perde o último dado fica de fora, e a rodada seguinte é aberta pelo seguinte à sua esquerda. A partida termina quando só um jogador ainda tem dados, e ele ganha.',
      ],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Embaixo você vê os seus dados; de cada adversário, só quantos lhe restam. Escolha a quantidade com “−” e “+” e o número tocando num dado: só se podem escolher apostas válidas. “Apostar” faz a aposta, “Duvido!” duvida e, com a opção, “Exata” diz que é exata. No fim da rodada aparece um resumo com os dados de todos e os que contam marcados.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Conte os seus dados do número e os seus ases, e espere um terço dos dados que você não vê: com 15 dados ocultos, uns cinco de cada número. Duvide quando a aposta passa muito disso.',
        'Ao subir, aposte no número que você mais tem, e repare no que os outros apostam: costumam ter algo do que dizem, embora às vezes blefem.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'O Dudo é um jogo de dados de blefe muito popular no Chile, no Peru e na Bolívia, onde também é chamado de cacho, como o copo. Jogos parecidos, com dados ocultos e apostas sobre o que há na mesa, são conhecidos em muitos lugares como dado mentiroso. Aqui seguem-se as regras da Enciclopedia de los juegos de mesa, com os ases coringa, a palafico e dizer que é exata como opção, como se joga hoje.',
      ],
    },
  ],

  generala: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se com 5 dados, de 2 a 4 jogadores. Cada um tem uma folha com 11 casas e, em cada turno, preenche uma. Quando todos têm a folha cheia, ganha quem somar mais pontos.',
      ],
    },
    {
      titulo: 'O turno',
      texto: [
        'Você lança os 5 dados. Se quiser, guarda os que servem e lança os outros de novo, até 3 lançamentos no total. Depois de qualquer lançamento, e sempre depois do terceiro, marca o resultado numa casa livre da sua folha.',
      ],
    },
    {
      titulo: 'As casas',
      texto: [
        'Do 1 ao 6 marca a soma dos dados desse número: com três quatros, 12 nos quatros. As jogadas valem fixo: sequência (1 a 5 ou 2 a 6) 20, full (três iguais e dois iguais) 30, quadra (quatro iguais) 40 e general (cinco iguais) 50. A general dupla, 100, só se já tiver a general marcada.',
        'Se os dados não servirem para nenhuma casa livre, tem de riscar uma: marca 0 naquela em que perde menos.',
      ],
      ejemplo: 'jugadas',
    },
    {
      titulo: 'Servida',
      texto: [
        'Se a sequência, o full ou a quadra saírem no primeiro lançamento do turno, são «servidos» e valem 5 a mais. Uma general servida ganha a partida na hora (dá para desligar nas opções).',
      ],
      ejemplo: 'servida',
    },
    {
      titulo: 'O Yacht',
      texto: [
        'Nas opções você pode escolher as regras do Yacht: joga-se igual, com 5 dados e até 3 lançamentos, mas a folha tem 12 casas. Do 1 ao 6, como na General. O full vale a soma dos cinco dados e a quadra, a dos quatro iguais. A sequência menor (1 a 5) e a maior (2 a 6) valem 30 cada uma, «à escolha» vale a soma dos dados, sejam quais forem, e o Yacht (cinco iguais) vale 50.',
        'No Yacht não há jogadas servidas nem bônus: o que sai no primeiro lançamento vale o mesmo, e o total é a soma das casas.',
      ],
      ejemplo: 'yacht',
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Toque em «Lançar os dados». Toque nos dados que quer guardar (sobem e ficam marcados) e lance de novo. Na sua coluna da folha, cada casa livre mostra os pontos que lhe daria; toque nela para marcar.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Guarde os dados do número que mais se repete: abrem caminho à quadra e à general e, se não saírem, servem para o seu número.',
        'Não risque cedo a general nem a quadra: são as casas que mais valem. Se tiver de riscar, comece pelos uns.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'A General (Generala) descende dos jogos de dados e copo que chegaram de Espanha, parentes do pôquer de dados, e joga-se na Argentina, no Uruguai e no Chile, onde é costume em reuniões de família. Jogos parecidos, com folhas de casas e três lançamentos, ficaram populares no mundo todo no século XX.',
      ],
    },
  ],
  reversi: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se entre dois, um com peças pretas e outro com brancas, num tabuleiro de 8 × 8. Começa com quatro peças no centro e as pretas jogam primeiro. Ganha quem tiver mais peças da sua cor quando ninguém puder jogar.',
      ],
    },
    {
      titulo: 'Colocar e virar',
      texto: [
        'Na sua vez, coloca uma peça da sua cor de modo que prenda, em linha reta (horizontal, vertical ou diagonal), uma ou mais peças do adversário entre a nova e outra sua. Todas as peças presas, em todas as direções ao mesmo tempo, viram e passam a ser suas.',
      ],
      ejemplo: 'voltear',
    },
    {
      titulo: 'Passar e fim',
      texto: [
        'Se não puder colocar em nenhuma casa, passa e o adversário joga de novo. A partida termina quando nenhum dos dois pode jogar, quase sempre com o tabuleiro cheio: contam-se as peças.',
      ],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Na sua vez, as casas onde pode jogar têm um ponto: toque numa e as peças que prende viram para a sua cor. O número ao lado de cada nome são as suas peças. Se não tiver jogada, toque em «Passar».',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Os cantos valem ouro: uma peça num canto já não pode ser virada. Evite as casas coladas a um canto livre, que o oferecem ao adversário.',
        'No começo não importa ter muitas peças: importa ter muitas jogadas e deixar poucas ao adversário.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'O Reversi foi inventado na Inglaterra no final do século XIX e foi muito popular na época. Nos anos setenta do século XX voltou a ficar famoso com outro nome comercial, com a mesma posição inicial usada aqui. Hoje há torneios e campeonatos do mundo, e foi um dos primeiros jogos de tabuleiro em que os computadores superaram as pessoas.',
      ],
    },
  ],
  molino: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se entre dois, com 9 peças cada um, num tabuleiro de três quadrados unidos por linhas, com 24 pontos. Quem consegue três peças suas em linha faz um moinho e tira uma peça do adversário. Perde quem fica com duas peças ou não pode mover.',
      ],
    },
    {
      titulo: 'Colocar e mover',
      texto: [
        'Primeiro, por turnos, cada um coloca as suas 9 peças em pontos livres. Depois, cada um move uma peça sua por uma linha para um ponto vizinho livre.',
        'Quando a um jogador restam só três peças, ele pode «voar»: levar uma a qualquer ponto livre (dá para desligar nas opções).',
      ],
    },
    {
      titulo: 'O moinho',
      texto: [
        'Três peças suas numa linha do tabuleiro (um lado de um quadrado ou uma das linhas que os unem) formam um moinho. Ao fazê-lo, tira uma peça do adversário que não esteja num moinho; se todas estiverem, pode tirar qualquer uma. Abrir um moinho e fechá-lo de novo vale outra vez.',
      ],
      ejemplo: 'molino',
    },
    {
      titulo: 'Fim',
      texto: [
        'Perde quem fica com duas peças, ou quem não pode mover na sua vez. Se passarem 50 jogadas de mover sem que ninguém faça moinho, a partida empata.',
      ],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Enquanto coloca, toque num ponto marcado. Para mover, toque numa peça sua e depois num dos pontos marcados. Depois de um moinho, as peças do adversário que pode tirar ficam marcadas: toque numa.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Ao colocar, não procure o moinho logo: ocupe os pontos de cruzamento (os meios do quadrado do centro) e deixe as suas peças com espaço para se mover.',
        'O melhor é um «moinho de vai e vem»: dois moinhos que partilham peças, de modo que cada movimento fecha um.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um dos jogos de tabuleiro mais antigos: encontraram-se tabuleiros gravados em pedra da época romana e em templos de várias épocas, e foi muito popular na Europa medieval, onde aparece no Livro dos jogos de Afonso X. No Brasil é conhecido como trilha ou moinho, e em inglês como «nine men’s morris».',
      ],
    },
  ],
  damas: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se entre dois, um com peças brancas e outro com pretas, só nas casas escuras. Nas espanholas, nas brasileiras e nas russas, o tabuleiro é de 8 × 8 com 12 peças cada um; nas internacionais, de 10 × 10 com 20. As brancas começam. Ganha quem deixar o adversário sem peças ou sem jogadas.',
      ],
    },
    {
      titulo: 'Mover',
      texto: [
        'Os peões avançam na diagonal para uma casa vizinha livre, sempre para a frente. As damas voam: movem-se na diagonal quantas casas quiserem, para a frente ou para trás, enquanto o caminho estiver livre.',
      ],
    },
    {
      titulo: 'Capturar',
      texto: [
        'Captura-se saltando uma peça adversária na diagonal até a casa livre de trás. Capturar é obrigatório, e se depois de um salto puder saltar outra peça, continua na mesma jogada. As peças capturadas saem no fim e não se pode saltar duas vezes a mesma.',
        'É preciso escolher a captura que leva mais peças e, nas espanholas, em caso de empate, a que leva mais damas; nas russas pode-se escolher qualquer uma. Nas espanholas os peões capturam só para a frente; nas outras, também para trás. A dama captura à distância e cai em qualquer casa livre de trás, mas se de alguma delas puder continuar capturando, tem de cair numa dessas.',
      ],
      ejemplo: 'mayoria',
    },
    {
      titulo: 'Brasileiras e russas',
      texto: [
        'As brasileiras são as internacionais no tabuleiro de 8 × 8: o peão captura também para trás, a dama voa e é preciso levar o máximo de peças, sem contar se são damas.',
        'As russas jogam-se igual, com duas diferenças: pode-se escolher qualquer captura, mesmo que leve menos peças do que outra, e um peão que chega à última fileira no meio de uma captura coroa na hora e continua saltando como dama. Nas outras variantes, esse peão continua como peão e só coroa se terminar lá.',
      ],
      ejemplo: 'alPaso',
    },
    {
      titulo: 'Coroar e fim',
      texto: [
        'Um peão que termina a jogada na última fila do adversário coroa: passa a ser dama. Perde quem não tiver peças ou não puder mover, e se houver 50 jogadas seguidas sem capturas nem movimentos de peão, a partida empata.',
      ],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Toque numa peça marcada e depois no destino; numa captura longa, toque diretamente na casa onde termina; se várias capturas terminarem nessa casa, a mesa pergunta por onde. A última jogada do adversário fica destacada. As damas levam coroa.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Não deixe peças soltas que o adversário possa capturar de graça, e lembre-se de que capturar é obrigatório: às vezes oferece-se uma peça para levar o adversário aonde convém.',
        'Mantenha os peões da sua última fila enquanto puder: impedem que o adversário coroe. Uma dama vale muito mais do que um peão.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'As Damas nasceram na Idade Média, quando se começou a jogar o alquerque num tabuleiro de xadrez; em Espanha já são descritas no final do século XV. A dama voadora e a captura obrigatória espalharam-se depois, e a variante internacional de 10 × 10 popularizou-se em França e nos Países Baixos e é a dos campeonatos do mundo. As brasileiras levam as suas regras ao tabuleiro de 8 × 8, e as russas, ou shashki, são as da Rússia e dos países à sua volta.',
      ],
    },
  ],
  backgammon: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se entre dois, com 15 peças cada um, num tabuleiro de 24 pontos. Cada jogador move no sentido contrário ao outro, desde o seu ponto 24 até a sua casa (os pontos 1 a 6). Ganha quem tirar primeiro todas as suas peças do tabuleiro.',
        'Para começar, cada um lança um dado: começa quem tirar mais e joga como primeiro lance esses dois dados. Depois, em cada vez lançam-se dois dados.',
      ],
    },
    {
      titulo: 'Mover',
      texto: [
        'Por cada dado move-se uma peça tantos pontos quantos marca; pode ser a mesma peça duas vezes. Com duplos, o número joga-se quatro vezes. Não se pode cair num ponto com duas ou mais peças do adversário.',
        'É preciso usar todos os dados que se puder; se só se puder usar um, o maior. Se não puder mover nada, perde a vez.',
      ],
    },
    {
      titulo: 'Comer e a barra',
      texto: [
        'Se uma peça cair num ponto com uma só peça do adversário, come-a: essa peça vai para a barra. Quem tem peças na barra tem de as entrar na casa do adversário antes de mover qualquer outra: com um 4 entra no ponto 21, com um 1 no 24.',
      ],
    },
    {
      titulo: 'Tirar peças',
      texto: [
        'Quando tiver as 15 peças na sua casa, pode começar a tirá-las: com um 4 tira uma peça do ponto 4. Com um dado maior do que o seu ponto mais alto, tira uma desse ponto. Se lhe comerem uma peça enquanto tira, tem de voltar a ter todas em casa antes de continuar.',
      ],
    },
    {
      titulo: 'Valor da partida, o cubo e o match',
      texto: [
        'A partida vale 1 ponto; 2 (gammon) se o adversário não tiver tirado nenhuma peça, e 3 (backgammon) se além disso ainda tiver alguma na barra ou na sua casa. Esse valor multiplica-se pelo cubo.',
        'Antes de lançar, pode dobrar se o cubo estiver no centro ou for seu. O adversário aceita, e fica com o cubo com o dobro do valor, ou recusa e perde a partida pelo que valia. Jogam-se partidas até alguém chegar aos pontos do match; na partida seguinte a alguém ficar a um ponto (a partida Crawford) não se pode dobrar.',
      ],
      ejemplo: 'valor',
    },
    {
      titulo: 'O Nackgammon',
      texto: [
        'Nas opções você pode escolher a saída do Nackgammon: cada um começa com 2 peças no seu ponto 24, 2 no 23, 4 no 13, 3 no 8 e 4 no 6. Com quatro peças atrás em vez de duas, as partidas são mais longas e há mais luta pelos pontos de trás. Todo o resto se joga igual, e cada partida do match começa com essa saída.',
      ],
      ejemplo: 'salidas',
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Toque numa peça marcada e depois num dos seus destinos: cada movimento usa um dado, e os dados usados ficam esbatidos. «Desfazer» devolve o último movimento. Ao usar todos os dados, a vez joga-se sozinha. Se não puder dobrar, os dados lançam-se sozinhos. Os movimentos do adversário ficam destacados.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Faça pontos (duas peças juntas) na sua casa e à frente dela, sobretudo seguidos: fecham o caminho ao adversário. Evite deixar peças sozinhas onde o adversário as alcance com muitos lances.',
        'Quando for à frente na corrida, corra e deixe de arriscar. Dobre quando tiver uma vantagem clara, e aceite enquanto lhe restar uma em cada quatro hipóteses de ganhar.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Os jogos de corrida com dados estão entre os mais antigos que se conhecem: há quase 5.000 anos já se jogavam na Mesopotâmia. Os romanos jogavam à tabula, e na Idade Média o jogo das tábulas é descrito no livro de jogos de Afonso X. O cubo de dobrar inventou-se em Nova Iorque nos anos vinte do século XX, e com ele chegaram os matches e os torneios.',
      ],
    },
  ],
  plakoto: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se entre dois no tabuleiro do Gamão, com 15 peças cada um. No início, cada jogador tem as suas 15 peças no seu ponto 24 e move-as no sentido contrário ao outro até a sua casa (os pontos 1 a 6). Ganha quem tirar primeiro todas as suas peças do tabuleiro.',
        'Para começar, cada um lança um dado: começa quem tirar mais e joga como primeiro lance esses dois dados. Depois, em cada vez lançam-se dois dados.',
      ],
    },
    {
      titulo: 'Mover',
      texto: [
        'Por cada dado move-se uma peça tantos pontos quantos marca; pode ser a mesma peça duas vezes. Com duplos, o número joga-se quatro vezes. É preciso usar todos os dados que se puder; se só se puder usar um, o maior. Se não puder mover nada, perde a vez.',
        'Não se pode cair num ponto com duas ou mais peças do adversário, nem num ponto onde o adversário tem uma peça prendendo uma sua.',
      ],
    },
    {
      titulo: 'Prender',
      texto: [
        'Aqui não se come. Se cair num ponto com uma só peça do adversário, prende-a: fica debaixo da sua e não pode mover-se, e o ponto é seu. Pode pôr mais peças suas por cima.',
        'Quando a sua última peça sai desse ponto, a do adversário fica livre. Uma peça presa longe da sua casa é um peso: não pode avançar e não deixa o seu dono tirar peças.',
      ],
      ejemplo: 'atrapar',
    },
    {
      titulo: 'A mãe',
      texto: [
        'A mãe é a última peça que lhe resta sozinha no seu ponto 24, o de saída. Se o adversário a prender, perde a partida na hora e vale 2 pontos. Por isso, não convém deixá-la sozinha enquanto as peças do adversário puderem chegar a esse ponto.',
      ],
    },
    {
      titulo: 'Tirar peças',
      texto: [
        'Quando tiver as 15 peças na sua casa, também as presas, pode tirar as livres: com um 4 tira uma peça do ponto 4. Com um dado maior do que o seu ponto mais alto, tira uma desse ponto. Uma peça sua presa fora de casa não o deixa tirar.',
      ],
    },
    {
      titulo: 'Valor da partida e o match',
      texto: [
        'A partida vale 1 ponto, ou 2 se o adversário não tirou nenhuma peça. Prender a mãe do adversário também vale 2. Não há cubo de dobrar. Jogam-se partidas até que alguém chegue aos pontos do match.',
      ],
      ejemplo: 'valor',
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Toque em «Lançar» e depois numa peça marcada e num dos seus destinos: cada movimento usa um dado, e os dados usados ficam esbatidos. «Desfazer» desfaz o último movimento. Ao usar todos os dados, a vez joga-se sozinha. As peças presas veem-se mais pequenas, debaixo da que as prende, e a mãe leva uma marca.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Prender uma peça do adversário perto do seu ponto de saída é o melhor que lhe pode acontecer: fica muito tempo sem avançar. Ao contrário, não deixe peças sozinhas onde o adversário as possa prender.',
        'Tire cedo as peças do seu ponto 24, mas não deixe a mãe sozinha quando o adversário a puder alcançar.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'O Plakoto é um dos três jogos do Tavli, a forma como se joga às tábulas na Grécia, junto com o Portes, que é quase o Gamão, e o Fevga. O nome vem de «plakono», esmagar. Jogos parecidos, em que a peça se prende em vez de ser comida, já se jogavam no Império Bizantino e na Turquia, onde se chama Mahbusa, e não se sabe bem qual é o mais antigo.',
      ],
    },
  ],
  fevga: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se a dois no tabuleiro do Gamão, com 15 peças cada um. No início, cada jogador tem as suas 15 peças no seu ponto 24, em cantos opostos do tabuleiro, e os dois movem-nas no mesmo sentido, um atrás do outro, até à sua casa (os pontos 1 a 6). O ponto 24 de cada um é o 12 do outro. Ganha quem tirar primeiro todas as suas peças.',
        'Para começar, cada um lança um dado: começa quem tirar mais e joga esses dois dados como primeiro lance. Depois, em cada vez lançam-se dois dados.',
      ],
    },
    {
      titulo: 'Mover',
      texto: [
        'Por cada dado move-se uma peça tantos pontos quantos marca; pode ser a mesma peça duas vezes. Com duplos, o número joga-se quatro vezes. É preciso usar todos os dados que se puder; se só se puder usar um, o maior. Se não se puder mover nada, perde-se a vez.',
        'Aqui não se come nem se prende: não se pode cair num ponto onde há peças do adversário, mesmo que seja só uma. Uma peça basta para fechar um ponto.',
      ],
    },
    {
      titulo: 'A primeira peça',
      texto: [
        'No início só pode sair uma peça do seu ponto 24. Até essa primeira peça chegar ao quadrante onde o adversário começa (os seus pontos 7 a 12) ou mais além, não pode mover outra do 24; as suas outras peças que já tinham saído podem.',
      ],
      ejemplo: 'primera',
    },
    {
      titulo: 'Barreiras',
      texto: [
        'Não pode ter seis pontos seguidos no caminho do adversário se ele não tiver nenhuma peça à frente deles: deixá-lo-ia sem poder passar. Com uma peça dele já à frente, a barreira vale. Isto vê-se em cada movimento.',
      ],
      ejemplo: 'barrera',
    },
    {
      titulo: 'Tirar peças',
      texto: [
        'Quando tem as 15 peças na sua casa, pode tirá-las: com um 4 tira uma peça do ponto 4. Com um dado maior do que o seu ponto mais alto, tira uma desse ponto.',
      ],
    },
    {
      titulo: 'Valor da partida e o match',
      texto: [
        'A partida vale 1 ponto, ou 2 se o adversário não tiver tirado nenhuma peça. Não há cubo de dobrar. Jogam-se partidas até alguém chegar aos pontos do match.',
      ],
      ejemplo: 'valor',
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Carregue em «Lançar» e depois toque numa peça marcada e num dos seus destinos: cada movimento usa um dado, e os dados usados ficam atenuados. «Desfazer» volta atrás no último movimento. Ao usar todos os dados, a vez joga-se sozinha.',
      ],
    },
    {
      titulo: 'Conselhos',
      texto: [
        'Leve cedo a sua primeira peça até ao quadrante de saída do adversário, para poder tirar as outras. Depois, ocupe pontos seguidos à frente das peças do adversário: com uma só peça já o trava.',
        'Não fique para trás na corrida: se o adversário lhe fechar o caminho, as suas peças amontoam-se e perde lances.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'O Fevga é um dos três jogos do Tavli, a forma como se joga gamão na Grécia, junto com o Portes e o Plakoto; numa partida de Tavli vão-se alternando. O nome significa «foge» ou «vai-te». Pertence à família de jogos de gamão em que os dois correm no mesmo sentido, como o Narde da Rússia e do Médio Oriente ou o Moultezim turco, com os quais partilha a regra da primeira peça e a das barreiras.',
      ],
    },
  ],
  ajedrez: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se entre dois num tabuleiro de 8 × 8, um com as brancas e outro com as pretas, cada um com um rei, uma dama, duas torres, dois bispos, dois cavalos e oito peões. As brancas começam. Ganha quem der xeque-mate: atacar o rei adversário de forma que não possa escapar.',
      ],
    },
    {
      titulo: 'Como se movem as peças',
      texto: [
        'O rei move-se uma casa em qualquer direção. A dama, quantas quiser em linha reta ou na diagonal; a torre, em linha reta; o bispo, na diagonal. O cavalo salta em «L» (duas casas numa direção e uma para o lado) por cima das outras peças. O peão avança uma casa (duas a partir da casa inicial) e captura na diagonal para a frente.',
        'Exceto o cavalo, nenhuma peça salta por cima de outra. Captura-se ocupando a casa de uma peça adversária.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'Lances especiais',
      texto: [
        'Roque: o rei vai duas casas em direção a uma torre e a torre salta para o outro lado do rei. Só é possível se nenhum dos dois se moveu, não há peças entre eles, o rei não está em xeque e não passa nem cai numa casa atacada.',
        'Captura en passant: se um peão adversário avançar duas casas e ficar ao lado de um seu, no lance seguinte pode capturá-lo como se tivesse avançado uma. Promoção: o peão que chega à última fila transforma-se em dama, torre, bispo ou cavalo.',
      ],
    },
    {
      titulo: 'O Xadrez 960',
      texto: [
        'Nas opções você pode escolher a variante 960: as peças de trás são colocadas ao acaso em cada partida, com os bispos em casas de cores diferentes e o rei entre as duas torres, e as pretas ficam espelhadas. Há 960 posições possíveis e a mesa mostra o número da sua; a clássica é a 518. Todo o resto se joga igual.',
        'O roque deixa o rei e a torre onde ficam no clássico: no pequeno, o rei em g1 e a torre em f1; no grande, o rei em c1 e a torre em d1 (g8, f8, c8 e d8 com as pretas). As casas por onde passam têm de estar livres, e o rei não pode estar em xeque nem passar por uma casa atacada. Para rocar, toque no rei e depois na casa onde ele fica ou na torre; se o rei já está nessa casa, toque na torre. Se a casa também servir para um lance normal do rei, a mesa pergunta o que você quer fazer.',
      ],
      ejemplo: 'enroques960',
    },
    {
      titulo: 'Xeque e xeque-mate',
      texto: [
        'Um rei atacado está em xeque, e nunca pode deixar o seu rei em xeque: é preciso sair movendo o rei, tapando o ataque ou capturando a peça que ataca. Se não houver forma, é xeque-mate e a partida termina.',
      ],
      ejemplo: 'pastor',
    },
    {
      titulo: 'Empates',
      texto: [
        'A partida empata se quem joga não estiver em xeque e não tiver nenhum lance (rei afogado), se a mesma posição se repetir três vezes, se passarem 50 lances de cada um sem capturas nem movimentos de peão, ou se não restar material para dar mate (por exemplo, só os reis).',
      ],
    },
    {
      titulo: 'Relógio, empates e abandonar',
      texto: [
        'Contra a IA e em rede pode jogar com relógio: 5, 10 ou 15 minutos para cada um. O seu corre enquanto for a sua vez, inclusive quando tiver de responder a uma proposta de empate. Se o seu tempo acabar perde, a não ser que o adversário não tenha material para lhe dar mate, e então é empate. Em rede, o tempo é medido pelo servidor.',
        'Na sua vez, antes de mover, pode propor empate: a IA só aceita se estiver claramente pior. Também pode abandonar.',
      ],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Toque numa peça e depois numa das casas marcadas; ao promover, escolha a peça. O último lance fica destacado e o rei em xeque marca-se a vermelho. Por baixo do tabuleiro tem a partida anotada. Contra a IA, «Desfazer» devolve o seu último lance e a resposta da IA.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'No início, ocupe o centro com os peões, desenvolva os cavalos e os bispos, e faça o roque cedo para pôr o rei a salvo. Não mova a dama demasiado cedo.',
        'Antes de cada lance, veja o que o adversário ameaça e não deixe peças sem defesa. Conte o valor do que troca: um cavalo por um peão é um mau negócio.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'O xadrez vem do chaturanga da Índia, por volta do século VI, que passou à Pérsia e ao mundo árabe e chegou à Europa pela Península Ibérica. Afonso X descreveu-o no seu livro de jogos de 1283. No final do século XV a dama e o bispo ganharam os seus movimentos longos, e assim nasceu o xadrez de hoje; o primeiro campeonato do mundo oficial jogou-se em 1886.',
      ],
    },
  ],
  continental: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se de 2 a 6, cada um por si, com dois baralhos franceses e 4 curingas (três baralhos e 6 curingas a partir de 5). A partida tem sete mãos e em cada uma há que fazer um contrato fixo. As cartas que lhe ficam na mão quando outro fecha somam pontos, e ganha quem tiver menos no fim.',
      ],
    },
    {
      titulo: 'Trios, sequências e curingas',
      texto: [
        'Um trio são 3 ou mais cartas do mesmo número, de qualquer naipe. Uma sequência são 4 ou mais cartas seguidas do mesmo naipe; pode dar a volta pelo Ás (Q-K-A-2). O curinga substitui qualquer carta, mas numa sequência não pode haver dois curingas seguidos.',
      ],
    },
    {
      titulo: 'Os contratos',
      texto: [
        'Cada mão tem o seu contrato, do mais fácil ao mais difícil, e dá-se uma carta a mais das que fazem falta.',
      ],
      ejemplo: 'contratos',
    },
    {
      titulo: 'A vez',
      texto: [
        'Na sua vez compra uma carta do monte ou leva a do lixo, e termina descartando uma. Quando tiver o contrato pode baixar: põe essas combinações na mesa. A partir daí, nas suas vezes coloca cartas em qualquer combinação da mesa, sua ou alheia, e pode trocar o curinga de uma sequência pela carta que substitui.',
      ],
    },
    {
      titulo: 'Comprar fora de vez',
      texto: [
        'Se quem joga não levar o descarte, os outros que ainda não baixaram podem comprá-lo por ordem, levando também uma carta do monte como castigo. Cada um pode comprar no máximo três vezes por mão.',
      ],
    },
    {
      titulo: 'Fechar e pontuar',
      texto: [
        'Fecha quem ficar sem cartas, descartando a última ou colocando-as todas. Os outros contam as suas cartas; quem baixa e fecha na mesma vez conta −10.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Carioca',
      texto: [
        'Com a opção Carioca joga-se como no Chile: oito rodadas de 12 cartas, a última com quatro trios, o curinga vale 30 e o Ás não pode ir entre o Rei e o 2. As regras do Carioca mudam de família para família; esta é uma versão comum.',
      ],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Para baixar, escolha as cartas de todo o contrato e toque em «Baixar». Para colocar, escolha uma carta e toque na combinação. Quando puder comprar fora de vez, a mesa mostra-lhe a carta e escolhe entre comprá-la ou deixá-la.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Não se desfaça dos curingas: valem muito e completam qualquer contrato. Compre fora de vez só cartas que o aproximem do contrato, porque cada compra deixa-lhe uma carta a mais na mão.',
        'Quando alguém já baixou, livre-se das cartas altas que não lhe sirvam: se fechar, pesar-lhe-ão menos.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'O Continental pertence à família dos rummies por contratos, que se popularizaram no século XX com nomes como Contract Rummy ou Shanghai. Em Espanha joga-se há décadas com este nome, e no Chile o seu parente, o Carioca, é um dos jogos de cartas mais populares nas reuniões de família.',
      ],
    },
  ],
  tamalou: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se de 2 a 6, cada um por si, com um baralho francês. Cada carta vale o seu número: o Ás 1, o J 11, a Q 12 e o K 13. Tem uma fila de cartas viradas para baixo e quer que somem o menos possível; o difícil é lembrar-se do que tem e onde.',
        'No início de cada rodada recebe 4 cartas em fila e só vê as 2 do centro. A fila não se pode reordenar.',
      ],
    },
    {
      titulo: 'A vez',
      texto: [
        'Na sua vez pode comprar do monte: vê a carta e troca-a por uma da sua fila, que vai virada para cima para o lixo, ou descarta-a. Também pode pegar a carta do lixo e trocá-la por uma da sua fila; essa carta fica virada para cima, à vista de todos.',
        'Ou pode cantar «Tamalou!» se achar que soma menos do que ninguém: os outros jogam uma última vez e as cartas são destapadas.',
      ],
    },
    {
      titulo: 'Os poderes',
      texto: [
        'Se comprar do monte uma carta do 7 à Q e a descartar sem a trocar, pode usar o seu poder: o 7 e o 8 deixam-no espreitar uma carta sua, o 9 e o 10 espiar uma de um rival, e o J e a Q trocar uma carta sua por uma de um rival sem as ver. O que vê só o vê você, mas todos sabem que carta espreitou.',
      ],
      ejemplo: 'poderes',
    },
    {
      titulo: 'Igualar',
      texto: [
        'Depois de cada descarte, por ordem e a começar por quem descartou, cada um pode atirar para o lixo uma carta da sua fila do mesmo número. Se acertar, livra-se da carta. Se falhar, a carta fica virada para cima e compra outra de castigo sem a ver.',
      ],
    },
    {
      titulo: 'Fim da rodada e pontos',
      texto: [
        'A rodada termina quando todos jogaram depois do «Tamalou!» ou quando o monte acaba. Cada um soma as suas cartas. Se quem cantou tiver menos do que ninguém, conta 0; se empatar, ele e os empatados contam 0; e se alguém tiver menos, quem cantou conta a sua soma mais 10, e os que têm menos, 0.',
        'Jogam-se tantas rodadas como jogadores, e ganha quem tiver menos pontos no fim.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Toque no monte para comprar, ou no lixo e depois na sua carta para o pegar. Com a carta comprada, toque na carta da sua fila que troca ou carregue em «Descartar». Para usar um poder, toque nas cartas; o que vê mostra-se um momento e volta a tapar-se, a não ser que ative «Lembrar as cartas vistas».',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Livre-se cedo das cartas altas que conhece e use o 7 e o 8 para conhecer as suas. Repare no que os outros espreitam e trocam: se alguém troca uma carta consigo, provavelmente deu-lhe uma alta.',
        'Cante só quando tiver a certeza: se alguém somar menos, leva 10 de castigo.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'O Tamalou pertence a uma família de jogos de memória com cartas viradas para baixo que se jogam em muitos países com nomes diferentes; em Espanha também se conhece como Cabo. O nome vem do francês «t’as mal où?» («onde te dói?»), o que se diz ao cantar.',
      ],
    },
  ],
  omaha: [
    {
      titulo: 'O objetivo',
      texto: [
        'Um torneio de pôquer de 2 a 6 jogadores, como o Texas Hold’em: cada um começa com 100 fichas, quem fica sem elas é eliminado e ganha o último. As blinds começam em 1/2 e sobem a cada 10 mãos.',
      ],
    },
    {
      titulo: 'Duas próprias e três comunitárias',
      texto: [
        'Cada jogador recebe 4 cartas viradas para baixo, e saem 5 cartas comunitárias: 3 no flop, 1 no turn e 1 no river, com uma ronda de apostas antes e depois de cada uma.',
        'O seu jogo é a melhor mão de pôquer com exatamente duas das suas cartas e exatamente três da mesa. Nem mais nem menos: com quatro copas na mão e só uma na mesa não tem cor.',
      ],
      ejemplo: 'color',
    },
    {
      titulo: 'O limite do pote',
      texto: [
        'Com limite do pote, como mais se joga, ninguém pode aumentar mais que o pote. O aumento mais alto é pagar e somar tudo o que houver na mesa depois de pagar. Também se pode jogar sem limite, nas opções.',
      ],
      ejemplo: 'limite',
    },
    {
      titulo: 'O showdown',
      texto: [
        'Se todos desistem menos um, esse leva o pote. Se não, mostram-se as cartas e ganha o melhor jogo de duas próprias e três comunitárias. No resumo aparecem esbatidas as duas cartas de cada mão que não se usam.',
      ],
    },
    {
      titulo: 'Conselhos',
      texto: [
        'Antes do flop procure cartas que trabalhem juntas: pares altos, cartas seguidas e duas do mesmo naipe. Depois, lembre-se de que com quatro cartas todos têm mais opções: um par ou dois pares ganham menos que no Hold’em, e uma cor sem o Ás pode perder para outra mais alta.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'O Omaha apareceu nos casinos de Las Vegas nos anos oitenta como uma variante do Texas Hold’em com mais cartas, e tornou-se popular sobretudo na Europa com as apostas com limite do pote. Hoje é o segundo pôquer mais jogado do mundo.',
      ],
    },
  ],
  pokerChino: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se de 2 a 4, cada um por si, com o baralho francês e sem apostas. Cada um recebe 13 cartas e arruma-as em três mãos de pôquer. Depois comparam-se com as de cada rival, e ganha quem somar mais pontos no fim das mãos.',
      ],
    },
    {
      titulo: 'As três filas',
      texto: [
        'As cartas vão para três filas: 3 em cima, 5 no meio e 5 embaixo. Todos arrumam ao mesmo tempo, sem turnos, e cada um confirma quando termina.',
        'Embaixo tem de valer pelo menos como no meio, e no meio pelo menos como em cima. Se não, a mão é falta. Em cima, com 3 cartas, só contam o par, a trinca e a carta alta: três cartas seguidas ou do mesmo naipe não são sequência nem cor.',
      ],
      ejemplo: 'filas',
    },
    {
      titulo: 'Os pontos',
      texto: [
        'Cada jogador compara-se com cada rival, fila a fila. Cada fila ganha vale +1 e cada fila perdida −1. Quem ganha as três filas a um rival faz scoop e leva 6 em vez de 3. Quem faz falta paga 6 a cada rival que não a faz.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Os naturais',
      texto: [
        'Com a opção ativada, algumas mãos cobram sem comparar filas: o dragão (do 2 ao Ás, 13 pontos), seis pares (6 pontos), três sequências (4 pontos) e três cores (3 pontos). Com o dragão ou os seis pares nem é preciso arrumar.',
      ],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Toque numa carta da mão e depois na fila onde vai. Para a devolver à mão, toque nela na fila. Cada fila cheia mostra o jogo que forma, e a mesa avisa se as suas filas fazem falta.',
      ],
    },
    {
      titulo: 'Conselhos',
      texto: [
        'Comece por baixo: ponha aí a sua melhor mão de cinco cartas, depois a melhor do resto no meio, e veja o que sobra em cima. Às vezes compensa enfraquecer um pouco embaixo para pôr um par em cima, que ganha muitas vezes.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'O pôquer chinês vem de jogos de cartas do sul da China e do Sudeste Asiático, como o pusoy das Filipinas, em que se arrumam as cartas em várias mãos. Tornou-se popular entre os jogadores de pôquer nos anos noventa porque não tem apostas e a melhor arrumação pode ser calculada.',
      ],
    },
  ],
  giley: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se de 2 a 5, cada um por si, com o baralho espanhol sem oitos, noves, quatros, cincos nem seis: 28 cartas. É um torneio: cada um começa com 100 fichas, quem fica sem elas é eliminado e ganha o último que resta.',
      ],
    },
    {
      titulo: 'Os pontos',
      texto: [
        'O Ás vale 11; o Rei, o Cavalo, o Valete, o Três e o Dois valem 10, e o Sete vale 7. O seu jogo é a soma das suas cartas de um mesmo naipe, o que somar mais: as de outros naipes não contam. Com as quatro do mesmo naipe tem um giley, o melhor jogo.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'A mão',
      texto: [
        'Em cada mão, quem dá põe uma entrada no pote: 2 fichas, que sobem a cada 10 mãos. Dá 2 cartas a cada um e há uma primeira ronda de apostas; os que continuam recebem mais 2 cartas e há uma segunda ronda; depois cada um descarta as cartas que quiser, de 0 a 4, e há uma ronda final.',
        'Fala sempre primeiro o jogador seguinte a quem dá, e a vez de dar passa ao seguinte em cada mão.',
      ],
    },
    {
      titulo: 'As apostas',
      texto: [
        'Na sua vez pode passar se ninguém apostou, apostar, pagar a aposta mais alta, aumentar ou desistir e deixar a mão. Não há limite, mas ninguém pode pôr mais fichas do que tem: quem as põe todas vai com tudo.',
        'Se todos passam, continuam todos. Se alguém aposta e ninguém paga, leva o pote sem mostrar as cartas.',
      ],
    },
    {
      titulo: 'Quem ganha',
      texto: [
        'Depois da ronda final, os que continuam mostram as cartas, mesmo que todos tenham passado, e ganha quem tiver mais pontos. Em caso de empate, ganha o mais próximo do jogador seguinte a quem dá.',
        'Se alguém vai com tudo, o que os outros apostam acima disso vai para um pote à parte que só eles podem ganhar.',
      ],
      ejemplo: 'desempate',
    },
    {
      titulo: 'Conselhos',
      texto: [
        'Com as duas primeiras cartas, aposte com duas do mesmo naipe e pague com um Ás. Ao descartar, fique com as cartas do seu melhor naipe e troque as outras.',
        'Repare em quantas cartas troca cada rival: quem fica com todas costuma ter um giley, e quem troca três não tinha quase nada.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'O giley é um velho jogo de apostas espanhol, muito jogado nas aldeias com grandes feiras de gado. O nome parece vir da germanía, a antiga gíria do submundo espanhol, e pela sua fama jogava-se mais em casinos e casas do que à vista de todos. Parece-se com o golfo e, de longe, com o pôquer: também se aposta entre as distribuições e procura-se juntar cartas de um mesmo naipe.',
      ],
    },
  ],
  eleusis: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se de 2 a 6, cada um por si, com dois baralhos franceses. No início de cada rodada a app pensa numa regra secreta que diz que carta pode seguir a anterior, e ninguém a conhece. Cada um recebe 12 cartas, e ganha quem ficar com menos.',
      ],
    },
    {
      titulo: 'A regra secreta',
      texto: [
        'Uma carta virada para cima começa a fila. Cada carta jogada compara-se com a anterior, que é a última carta certa da fila: se cumpre a regra, vai para a fila; se não, fica debaixo da anterior, à vista de todos. As regras falam da cor, do naipe, do número ou de ser par ou ímpar.',
      ],
      ejemplo: 'jugar',
    },
    {
      titulo: 'A vez',
      texto: [
        'Na sua vez joga uma carta da sua mão. Se não vale, compra 2. Também pode dizer «Não tenho jogada»: se tiver razão, fica com menos 4 cartas; se não, a app joga por si uma carta que valia e compra 3.',
        'Ou pode adivinhar a regra escolhendo-a da lista. Se acertar, a rodada termina; se falhar, compra 3 e essa regra fica descartada.',
      ],
    },
    {
      titulo: 'Deduzir a regra',
      texto: [
        'Cada carta da fila e cada rejeitada dão-lhe pistas: as regras que não as explicam ficam descartadas. Veja o que as certas têm em comum com a anterior, e o que falhou nas rejeitadas.',
      ],
      ejemplo: 'deducir',
    },
    {
      titulo: 'Fim da rodada e pontos',
      texto: [
        'A rodada termina quando alguém fica sem cartas, quando alguém adivinha a regra ou quando o monte acaba, e então a regra é revelada. Cada um conta as cartas que lhe restam; quem ficou sem cartas ou adivinhou conta 0.',
        'Jogam-se tantas rodadas como jogadores, cada uma com uma regra nova, e ganha quem tiver menos pontos no fim.',
      ],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Toque numa carta da sua mão para a jogar. «Adivinhar a regra» abre a lista de regras; as descartadas aparecem riscadas. Com a opção «Todas» entram também as regras que comparam números ou combinam duas condições.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'No início, jogue cartas que lhe ensinem algo: uma carta muito diferente da anterior descarta muitas regras de uma vez. Quando lhe restarem poucas regras possíveis, arrisque adivinhar: acertar deixa-o a 0 e falhar só custa 3 cartas.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'O Eleusis foi inventado por Robert Abbott em 1956 e dado a conhecer por Martin Gardner nas suas colunas de jogos matemáticos. Tem sido usado para explicar como trabalha a ciência: observam-se casos, propõem-se hipóteses e descartam-se as que não encaixam. O nome vem dos mistérios de Elêusis da Grécia antiga.',
      ],
    },
  ],
} as const;
