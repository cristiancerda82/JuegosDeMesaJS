/** Guia em português, parte 9: Canfield, Yukon, TriPeaks, Golf, Pirâmide, Truc, Butifarra, Sete e Meio e FreeCell. */
export const PARTE9 = {
  canfield: [
    {
      titulo: 'O objetivo',
      texto: [
        'Leve as 52 cartas às quatro fundações, uma por naipe.',
        'As fundações não começam pelo Ás: a primeira carta distribuída vai para uma fundação e o seu número é a base das quatro. Depois do Rei vem o Ás, até completar 13 cartas.',
      ],
      ejemplo: 'fundacion',
    },
    {
      titulo: 'A mesa',
      texto: [
        'Há uma reserva de 13 cartas, da qual você só vê a de cima, quatro colunas de uma carta e o monte.',
        'Quando uma coluna fica vazia, a carta de cima da reserva a ocupa na hora. Se a reserva já está vazia, você pode pôr ali a carta que quiser.',
      ],
    },
    {
      titulo: 'Mover',
      texto: [
        'Nas colunas se desce alternando cores, também dando a volta: um Rei pode ir sobre um Ás. Você pode mover uma carta ou um trecho ordenado.',
        'A carta de cima da reserva e a do descarte podem ser jogadas nas colunas e nas fundações. Toque duas vezes numa carta para subi-la direto.',
      ],
      ejemplo: 'vuelta',
    },
    {
      titulo: 'O monte',
      texto: [
        'Vire de três em três (ou de uma em uma, se escolher nas opções) e volte o descarte para o monte quantas vezes quiser.',
        'Você pode desfazer, pedir uma dica e, quando não restar monte, descarte nem reserva, completar se tudo puder subir.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Esvazie a reserva o quanto antes: é o mais difícil do Canfield.',
        'Uma coluna vazia faz sair uma carta da reserva, então às vezes compensa esvaziar uma.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Leva o nome de Richard Canfield, dono de um cassino famoso em Saratoga, nos Estados Unidos, no fim do século XIX. Conta-se que vendia o baralho por 50 dólares e pagava 5 por cada carta que o jogador levasse às fundações. No Reino Unido é conhecido como «Demon».',
      ],
    },
  ],

  yukon: [
    {
      titulo: 'O objetivo',
      texto: [
        'Leve as 52 cartas às quatro fundações, uma por naipe, do Ás ao Rei.',
        'Não há monte: todas as cartas se distribuem nas 7 colunas desde o começo, muitas viradas para baixo.',
      ],
    },
    {
      titulo: 'Mover',
      texto: [
        'Você pode mover qualquer carta virada para cima junto com todas as que estiverem em cima, mesmo que não estejam em ordem.',
        'A carta que você move tem que ir sobre uma um número acima e de cor contrária (um 9 preto sobre um 10 vermelho). Na Paciência Russa, do mesmo naipe.',
        'Só um Rei, com o que tiver em cima, pode ocupar uma coluna vazia.',
      ],
      ejemplo: 'mover',
    },
    {
      titulo: 'As fundações',
      texto: [
        'Leve a última carta de uma coluna às fundações. Toque duas vezes numa carta para subi-la direto.',
        'Quando a última carta de uma coluna está virada para baixo, ela se vira sozinha.',
      ],
    },
    {
      titulo: 'Ajudas',
      texto: [
        'Você pode desfazer, pedir uma dica e, quando tudo estiver virado e cada coluna em ordem, completar.',
        'O seu melhor tempo e o menor número de movimentos ficam salvos.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Descubra primeiro as colunas com mais cartas viradas para baixo.',
        'Não esvazie uma coluna se não tiver um Rei para pôr nela.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É parente da Paciência (Klondike) e, como ela, leva o nome de uma região do noroeste do Canadá, o Yukon. Diferencia-se por se poderem mover grupos de cartas mesmo fora de ordem. Aparece em livros de paciências do século XX.',
      ],
    },
  ],

  tripeaks: [
    {
      titulo: 'O objetivo',
      texto: [
        'Há três picos de cartas em quatro fileiras. Só a fileira de baixo começa virada para cima. É preciso tirar as 28 cartas dos picos levando-as ao descarte.',
      ],
    },
    {
      titulo: 'Tirar cartas',
      texto: [
        'Você pode tirar uma carta descoberta se ela for uma acima ou uma abaixo da de cima do descarte, seja do naipe que for. O Rei e o Ás são vizinhos: sobre um Rei vai uma Dama ou um Ás.',
        'Quando as duas cartas que cobrem outra são tiradas, ela se vira.',
      ],
    },
    {
      titulo: 'O monte',
      texto: [
        'Se não puder tirar nada, toque no monte para passar uma carta ao descarte. O monte passa uma só vez.',
      ],
    },
    {
      titulo: 'Os pontos',
      texto: [
        'Cada carta de uma sequência marca a sua posição na sequência: a primeira 1, a segunda 2, a terceira 3… Comprar corta a sequência.',
        'Limpar um pico marca 15, e limpar os três, mais 30. A melhor pontuação fica como recorde, mesmo que você não ganhe.',
      ],
      ejemplo: 'racha',
    },
    {
      titulo: 'Dicas',
      texto: [
        'Antes de tirar, veja qual carta deixa você encadear mais: uma sequência longa vale muito mais que várias curtas.',
        'Se puder escolher, tire as cartas que descobrem outras.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Foi inventado por Robert Hogue em 1989 a partir do Golf, e o nome vem da forma que as cartas fazem na mesa («três picos»). Ficou muito popular nos computadores e depois nos celulares.',
      ],
    },
  ],

  golf: [
    {
      titulo: 'O objetivo',
      texto: [
        'É uma paciência com o baralho francês. Há 7 colunas de 5 cartas viradas para cima, e você ganha quando leva todas ao descarte, mesmo que sobrem cartas no monte.',
      ],
    },
    {
      titulo: 'Mover cartas',
      texto: [
        'Toque na última carta de uma coluna para levá-la ao descarte. Só pode fazer isso se ela for exatamente uma acima ou uma abaixo da de cima do descarte, seja do naipe que for: sobre um 7 vai um 6 ou um 8.',
        'O Ás vale 1, o Valete 11, a Dama 12 e o Rei 13. Sobre um Rei não vai nada e sobre um Ás só um 2, a não ser que escolha nas opções que o Rei e o Ás sejam vizinhos.',
      ],
      ejemplo: 'mover',
    },
    {
      titulo: 'O monte',
      texto: [
        'Quando não puder mover, toque no monte: a sua carta de cima passa ao descarte e você pode continuar a partir dela. O monte passa uma só vez.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Antes de mover, veja até onde chega cada sequência: às vezes compensa começar por uma carta que deixa continuar mais.',
        'Não esvazie primeiro as colunas curtas: as cartas das longas são as mais difíceis de tirar.',
        'Se travar, pode desfazer ou pedir uma dica.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É uma paciência inglesa chamada Golf porque, como no golfe, busca-se a pontuação mais baixa: quanto menos cartas sobrarem, melhor. Já aparece em livros de paciências do começo do século XX.',
      ],
    },
  ],

  piramide: [
    {
      titulo: 'O objetivo',
      texto: [
        'É uma paciência com o baralho francês. Há 28 cartas viradas para cima em forma de pirâmide, e você ganha quando tira todas, mesmo que sobrem cartas no monte.',
      ],
    },
    {
      titulo: 'Tirar cartas',
      texto: [
        'Tiram-se pares de cartas que somem 13. O Ás vale 1, os números o seu valor, o Valete 11 e a Dama 12. O Rei vale 13 e sai sozinho.',
        'Só se podem tirar cartas livres: as da pirâmide sem nenhuma carta em cima, e a de cima do descarte. Toque numa carta e depois na outra; o Rei sai com um toque.',
      ],
      ejemplo: 'parejas',
    },
    {
      titulo: 'O monte',
      texto: [
        'Toque no monte para passar a sua carta de cima ao descarte. Quando acabar, toque nele de novo para virar o descarte. Por padrão você pode passar pelo monte 3 vezes.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Antes de usar uma carta do descarte, veja se há outra na pirâmide que forme o par: liberar a pirâmide é o que importa.',
        'Repare em quais cartas cobrem outras: às vezes compensa esperar e tirar um par que libere mais cartas.',
        'Se travar, pode desfazer ou pedir uma dica.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É uma paciência antiga de pares que somam 13, com as cartas dispostas em forma de pirâmide. Já aparece em coleções de paciências do século XIX, e ficou muito popular nos computadores a partir dos anos 1990.',
      ],
    },
  ],

  truc: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se com o baralho espanhol de 40 cartas, a 2 jogadores ou a 4 em duplas (o seu parceiro fica à sua frente). Cada um recebe só 3 cartas.',
        'Cada mão distribui pedras e o primeiro lado a chegar a 12 ganha uma «cama». Quem ganhar duas camas (ou uma, se escolher nas opções) ganha a partida.',
      ],
    },
    {
      titulo: 'As cartas',
      texto: [
        'A ordem não é a mesma de outros jogos. Da mais forte à mais fraca: o Ás de espadas, o Ás de paus, o 7 de espadas, o 7 de ouros, os três, os dois, os Ases de copas e ouros, os Reis, os Cavalos, os Valetes, os 7 de copas e paus, os seis, os cincos e os quatros.',
        'Não há trunfo e você pode jogar qualquer carta: não é obrigatório seguir o naipe.',
      ],
      ejemplo: 'jerarquia',
    },
    {
      titulo: 'As vazas',
      texto: [
        'Quem ganha duas das três vazas ganha a mão. Se duas cartas iguais empatam, a vaza é «parda»: se a primeira é parda, decide a segunda; se alguém ganhou a primeira e depois há parda, ganha esse.',
        'Se as três vazas são pardas, ganha o mão (quem vem depois de quem dá). Sem apostas, a mão vale 1 pedra.',
      ],
    },
    {
      titulo: 'O envit',
      texto: [
        'Na primeira vaza, antes de jogar a sua carta, você pode «envidar»: apostar que tem mais pontos de envit. Duas cartas do mesmo naipe valem 20 mais os seus números (as figuras valem 0); se não tiver duas do mesmo naipe, conta a sua carta mais alta.',
        'O adversário pode dizer «vull» (vale 2), «no vull» (você cobra 1), «torne» (sobe a 4) ou «falta» (o que falta ao lado que vai na frente para fechar a cama). Em caso de empate, ganha quem está mais perto do mão. O envit se cobra ao fim da mão.',
      ],
      ejemplo: 'envit',
    },
    {
      titulo: 'O truc',
      texto: [
        'No seu turno você pode «trucar»: a mão passa a valer 2. O adversário diz «vull», «no vull» (e você cobra 1) ou sobe com «retruc» (3). Depois vêm «quatre val» (4) e «joc fora»: quem ganhar essa mão ganha a cama inteira.',
        'Só quem aceitou a última aposta pode subir. Se lhe trucam na primeira vaza e você ainda não jogou, pode envidar antes de responder: o envit vem primeiro.',
        "Com «me'n vaig» você sai da mão: o adversário cobra o que ela vale nesse momento.",
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Trucar com cartas ruins é um blefe: às vezes o adversário recusa e você leva a mão.',
        'Se já ganhou uma vaza, a sua mão vale mais: com uma carta alta guardada pode subir.',
        'Repare nos pontos de envit que o adversário mostra: dizem quais cartas ele tem.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É o jogo de apostas da Catalunha, de Valência e das Ilhas Baleares, e tem as mesmas raízes que o Truco da Argentina e do Uruguai. Acredita-se que seja um dos jogos de cartas mais antigos da Península Ibérica, e a sua graça está nas apostas, nos sinais e no blefe.',
      ],
    },
  ],

  butifarra: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se com o baralho espanhol de 48 cartas (com oitos e noves), 4 jogadores em duas duplas: o seu parceiro fica à sua frente. Cada um recebe 12 cartas e distribui-se o baralho inteiro.',
        'A primeira dupla a chegar a 101 pontos (ou a 51 ou 151, se mudar nas opções) ganha a partida.',
      ],
    },
    {
      titulo: 'O que vale cada carta',
      texto: [
        'Da mais forte à mais fraca: o 9 (a manilha), o Ás, o Rei, o Cavalo, o Valete, e depois o 8, o 7, o 6, o 5, o 4, o 3 e o 2.',
        'A manilha vale 5 pontos, o Ás 4, o Rei 3, o Cavalo 2 e o Valete 1; as demais não valem nada. Além disso, cada vaza vale 1 ponto: ao todo, cada mão distribui 72 pontos.',
      ],
      ejemplo: 'valoresButifarra',
    },
    {
      titulo: 'Escolher o trunfo',
      texto: [
        'Antes de jogar, quem dá escolhe o naipe de trunfo olhando as suas cartas. Também pode jogar «butifarra»: sem trunfo, e a mão vale o dobro.',
        'Se não tiver uma boa mão, pode «delegar» ao seu parceiro, que então tem que escolher (não pode devolver).',
      ],
    },
    {
      titulo: 'Contro, recontro e Sant Vicenç',
      texto: [
        'Com o trunfo escolhido, os adversários podem dizer «contro» se acharem que vão ganhar a mão: então ela vale o dobro. Se disserem, o lado que escolheu pode responder com «recontro» (×4), e os adversários ainda com «Sant Vicenç» (×8).',
        'Cada lado decide na sua vez e basta que um dos dois diga. Se os dois passam, começa o jogo.',
      ],
    },
    {
      titulo: 'Como se joga uma vaza',
      texto: [
        'Sai quem vem depois de quem dá. Ganha a vaza o trunfo mais alto ou, se não há trunfos, a carta mais forte do naipe que saiu. Quem a ganha sai na seguinte.',
        'É obrigatório seguir o naipe que saiu e, se puder, superar a carta que está ganhando. Se não tiver esse naipe, é preciso cortar (e superar o trunfo mais alto se puder).',
        'Se o seu parceiro está ganhando a vaza, basta seguir o naipe: não é preciso superá-lo nem cortar. A mesa só deixa jogar as cartas permitidas.',
        'Variante (opção «Rebaixar livre»): se um adversário cortou e nenhum dos seus trunfos o supera, você pode jogar qualquer carta em vez de um trunfo menor.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'A pontuação',
      texto: [
        'Depois das 12 vazas, cada lado conta os seus pontos. O lado que passa de 36 marca o excesso, multiplicado pela butifarra e pelos contros; o outro não marca nada. Com 36 a 36 ninguém marca.',
        'Por exemplo: joga-se butifarra com contro (×4) e a sua dupla faz 42 pontos. Vocês marcam (42 − 36) × 4 = 24.',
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
        'Escolha como trunfo o naipe de que tem mais cartas, com a manilha ou o Ás.',
        'Se o seu parceiro está ganhando a vaza e ninguém pode tirá-la dele, jogue pontos nela.',
        'Conte as manilhas que já saíram: quando não resta nenhuma num naipe, o seu Ás manda.',
        'Escolha trunfo quando tiver muitas cartas de um naipe com o Ás ou a manilha. Cante butifarra se tiver Ases e manilhas em vários naipes, porque sem trunfo eles valem mais.',
        'Se a sua mão não está clara para nenhum naipe, delegue: o seu parceiro pode ter a mão que lhe falta.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É o jogo de vazas da Catalunha, popular desde o século XIX, com campeonatos em clubes e festas de cidade. Compartilha o nome com o embutido catalão, embora ninguém saiba bem por quê; «fazer butifarra» é jogar sem trunfo.',
      ],
    },
  ],

  sieteYMedia: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se com o baralho espanhol de 40 cartas, contra o computador, de 2 a 4 jogadores. Um faz de banca e os outros jogam contra ela.',
        'É preciso chegar o mais perto possível de 7 e meio sem passar. Ao fim da partida ganha quem tiver mais fichas.',
      ],
    },
    {
      titulo: 'O que vale cada carta',
      texto: [
        'Do Ás ao 7, cada carta vale o seu número. O Valete, o Cavalo e o Rei valem meio ponto.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'Como se joga uma mão',
      texto: [
        'Primeiro, cada jogador que não é a banca aposta algumas fichas. Depois todos recebem uma carta virada para baixo, que só o dono vê.',
        'Por turnos, cada jogador pede cartas (chegam viradas para cima, todos as veem) ou para. Se passar de 7 e meio, estoura e perde a aposta na hora.',
        'A banca joga por último, vendo as cartas viradas para cima dos outros (mas não a carta escondida).',
        'Variante (opção «Pedir escondida»): ao pedir, você escolhe se a carta vem virada para cima ou para baixo. As escondidas só você vê até o fim da mão, então os outros não sabem quanto você soma. Se passar com uma escondida, perde do mesmo jeito, mas ninguém vê com quê.',
      ],
    },
    {
      titulo: 'Quem ganha',
      texto: [
        'No final as cartas são mostradas. Se você tem mais que a banca, ou a banca passa, a banca lhe paga a aposta. Se tem o mesmo ou menos, a banca a cobra: os empates são da banca.',
        'Se você faz sete e meio com as duas primeiras cartas (um 7 e uma figura), recebe o dobro.',
        'Variante (opção «Com qualquer sete e meio»): como a descreve Núñez Elvira, qualquer sete e meio que ganhe da banca paga o dobro, também com mais cartas, como um 4, um 3 e uma figura. Os empates continuam sendo da banca.',
      ],
      ejemplo: 'natural',
    },
    {
      titulo: 'A banca e o final',
      texto: [
        'A banca passa ao jogador seguinte a cada mão (ou, se escolher nas opções, a quem ganhar dela com sete e meio).',
        'A partida termina quando acabam as mãos escolhidas ou quando alguém fica sem fichas.',
      ],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Escolha a aposta com os botões − e + e aperte «Apostar». No seu turno, aperte «Pedir carta» ou «Parar». Ao lado das suas cartas você verá quanto soma.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Com 5 ou mais, o normal é parar: muitas cartas fariam você passar.',
        'Repare no que os outros mostram: a carta escondida costuma ser alta se param cedo.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo de banca espanhol, parente do Vinte e Um (Blackjack), jogado sobretudo no Natal, em família e a dinheiro pouco. Acredita-se que já se jogava no século XIX. O nome vem da melhor mão: somar sete e meio, porque as figuras valem meio ponto.',
      ],
    },
  ],

  freecell: [
    {
      titulo: 'O objetivo',
      texto: [
        'É uma paciência com o baralho francês de 52 cartas. Você ganha quando leva todas as cartas às 4 fundações do canto superior direito, cada uma de um naipe e em ordem: Ás, 2, 3… até o Rei.',
        'Todas as cartas estão viradas para cima desde o começo, então não depende da sorte: quase todas as partidas têm solução. Cada partida tem um número, caso queira repeti-la ou compartilhá-la.',
      ],
    },
    {
      titulo: 'As colunas',
      texto: [
        'Embaixo há 8 colunas. Só se move a última carta de cada uma. Você pode pô-la sobre outra carta exatamente um número acima e de cor contrária: um 9 preto sobre um 10 vermelho. Numa coluna vazia pode ir qualquer carta.',
      ],
      ejemplo: 'escalera',
    },
    {
      titulo: 'As células livres',
      texto: [
        'No canto superior esquerdo há 4 células. Cada uma guarda uma carta qualquer, para deixá-la de lado um momento. Use-as com cuidado: se se encherem, você fica sem espaço para manobrar.',
      ],
    },
    {
      titulo: 'Mover várias cartas',
      texto: [
        'Se há uma sequência ordenada e de cores alternadas no fim de uma coluna, você pode movê-la inteira de uma vez. Quanto mais células livres e colunas vazias tiver, mais cartas pode mover: a mesa diz quantas.',
      ],
    },
    {
      titulo: 'Na mesa',
      texto: [
        'Arraste uma carta (ou uma sequência) até o destino, ou toque nela e toque no destino: iluminam-se os lugares aonde pode ir. Com um toque duplo, a carta vai à sua fundação ou, se não puder, a uma célula livre.',
        'As cartas que já não fazem falta sobem sozinhas às fundações (pode desativar isso nas opções). Também pode desfazer, e quando tudo estiver em ordem aparece «Completar».',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Procure cedo os Ases e os 2: costumam estar enterrados.',
        'Uma coluna vazia vale mais que uma célula: deixa você mover o dobro de cartas.',
        'Antes de ocupar a última célula, pense se vai conseguir esvaziá-la.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Tem raízes em paciências antigas com espaços livres, mas a versão atual foi popularizada por Paul Alfille em 1978, no computador da sua universidade. Chegou ao mundo inteiro com o Windows nos anos 1990. Quase todas as suas distribuições têm solução: das primeiras 32.000 do Windows, só uma não tem.',
      ],
    },
  ],
} as const;
