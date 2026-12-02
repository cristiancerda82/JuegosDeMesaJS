/** Guia em português, parte 8: Gin Rummy, Blackjack, Spades, Oito Maluco, Duvido, Cuatrola, La Belle Lucie, Escorpião e Quarenta Ladrões. */
export const PARTE8 = {
  ginRummy: [
    {
      titulo: 'O objetivo',
      texto: [
        'Um duelo para dois com o baralho francês. Cada um tem 10 cartas e quer combiná-las para ficar com poucos pontos soltos.',
        'Ganha a partida quem chegar primeiro a 100 pontos.',
      ],
    },
    {
      titulo: 'As combinações',
      texto: [
        'Trincas de 3 ou 4 cartas do mesmo número, ou sequências de 3 ou mais cartas seguidas do mesmo naipe. O Ás é sempre baixo: A-2-3 vale, D-R-A não.',
        'As cartas soltas contam pontos: o Ás 1, do 2 ao 10 o seu número, e o Valete, a Dama e o Rei 10.',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'O turno',
      texto: [
        'No começo de cada mão, quem não dá pode pegar a carta virada ou passar; se passa, o outro pode pegá-la.',
        'Depois, no seu turno você compra uma carta (do monte ou a de cima do descarte) e descarta outra. Uma carta pegada do descarte não pode ser descartada no mesmo turno, e o adversário a vê.',
      ],
    },
    {
      titulo: 'Bater',
      texto: [
        'Se depois de descartar você tem 10 pontos soltos ou menos, pode bater. Com 0 é Gin.',
        'Quando alguém bate as duas mãos são mostradas. Se não for Gin, o adversário encaixa as suas soltas nas suas combinações (o computador faz isso, da forma que melhor lhe convém).',
      ],
      ejemplo: 'cerrar',
    },
    {
      titulo: 'Os pontos',
      texto: [
        'Se você tem menos pontos soltos que o adversário, ganha a diferença. Se ele tem os mesmos ou menos, é undercut: ele ganha a diferença mais 25. Com Gin você ganha os pontos soltos dele mais 25.',
        'Se restam só 2 cartas no monte e alguém descarta sem bater, a mão se anula.',
        'No final, cada mão ganha soma 25 e quem ganha soma mais 100; se o adversário não ganhou nenhuma mão, o vencedor dobra a sua pontuação.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Livre-se cedo das figuras que não lhe servem: pesam muito se o adversário bater.',
        'Repare no que o adversário pega do descarte, e não descarte cartas que combinem com as dele.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Acredita-se que tenha sido inventado em Nova York, em 1909, por Elwood Baker e o seu filho, a partir do Rummy. Entrou na moda nos anos 1930 e 40 entre as estrelas de Hollywood. O nome seria um trocadilho: o gim depois do rum.',
      ],
    },
  ],

  blackjack: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se com o baralho francês contra a banca, que é o computador. Cada jogador começa com 100 fichas e ganha quem tiver mais quando terminarem as mãos (jogando sozinho, se terminar com mais de 100).',
        'Em cada mão é preciso chegar mais perto de 21 que a banca, sem passar.',
      ],
    },
    {
      titulo: 'Os valores',
      texto: [
        'Do 2 ao 10, o seu número; o Valete, a Dama e o Rei valem 10; o Ás vale 11 ou 1, o que mais lhe convier.',
        'Um Ás e uma carta de valor 10 como as duas primeiras cartas são um blackjack, a melhor mão: paga 3 a cada 2 apostados.',
      ],
      ejemplos: ['valores', 'blanda', 'blackjack'],
    },
    {
      titulo: 'A mão',
      texto: [
        'Primeiro você aposta de 2 a 20 fichas. Recebe duas cartas viradas para cima; a banca, uma virada para cima e uma virada para baixo.',
        'Pode pedir carta quantas vezes quiser ou parar. Com as duas primeiras cartas também pode dobrar (dobra a aposta e recebe só mais uma carta) ou, se têm o mesmo valor, dividi-las em duas mãos.',
      ],
    },
    {
      titulo: 'A banca',
      texto: [
        'Quando todos jogaram, a banca vira a sua carta e pede enquanto tiver 16 ou menos; com 17 ou mais para.',
        'Se você passa de 21 perde mesmo que a banca também passe. Se empata, recupera a sua aposta.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Se a banca mostra de 2 a 6, é provável que estoure: com 12 ou mais, pare.',
        'Dobre com 11, e divida sempre os Ases e os oitos.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Vem do Vinte e Um («Vingt-et-un»), que já se jogava na França no século XVIII. Conta-se que alguns cassinos dos Estados Unidos pagavam um prêmio por ter o Ás e o Valete de espadas, um Valete preto («black jack»): daí o nome. É o jogo de banca mais jogado nos cassinos.',
      ],
    },
  ],

  picas: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se com o baralho francês a 4, em duas duplas: o seu parceiro fica à sua frente. Cada um recebe 13 cartas.',
        'Antes de jogar, cada dupla se compromete a fazer um número de vazas. A primeira dupla a chegar a 500 pontos ganha.',
      ],
    },
    {
      titulo: 'Os pedidos',
      texto: [
        'Por turnos, cada jogador diz quantas vazas vai fazer, de 1 a 13. O contrato da dupla é a soma dos dois pedidos.',
        'Também pode pedir Nil: que não vai fazer nenhuma vaza. Se cumprir, a sua dupla marca 100; se não, perde 100.',
      ],
    },
    {
      titulo: 'As vazas',
      texto: [
        'É obrigatório seguir o naipe que saiu se puder; se não, pode jogar qualquer carta. As espadas são sempre trunfo: ganha a vaza a espada mais alta, e se não há espadas, a carta mais alta do naipe que saiu. O Ás é a carta mais alta.',
        'Não se pode sair com espadas até alguém ter jogado uma espada em outro naipe («espadas quebradas»), a não ser que só lhe restem espadas.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Os pontos',
      texto: [
        'Se a dupla cumpre o contrato, marca 10 por cada vaza pedida e 1 por cada vaza a mais. Se não, perde 10 por cada vaza pedida.',
        'Cada vaza a mais é uma sobra. Quando uma dupla junta 10 sobras, perde 100 pontos: não compensa passar.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Dicas',
      texto: [
        'Conte como vazas os seus Ases, os Reis acompanhados e as espadas altas ou longas.',
        'Se o seu parceiro pede Nil, procure ganhar você as vazas que ele poderia levar.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Nasceu nos Estados Unidos por volta de 1930, da família do Whist e do Bridge, e ficou muito popular entre os soldados durante a Segunda Guerra Mundial. Chama-se assim («espadas») porque as espadas são sempre trunfo.',
      ],
    },
  ],

  ochoLoco: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se com o baralho francês, de 2 a 5 jogadores, cada um por si. Distribuem-se 7 cartas a 2 jogadores e 5 a mais, e vira-se uma para começar o descarte.',
        'Ganha a mão quem ficar sem cartas primeiro. Jogam-se mãos até alguém chegar a 100 pontos.',
      ],
    },
    {
      titulo: 'Jogar',
      texto: [
        'No seu turno você joga uma carta do naipe atual ou do mesmo número que a de cima do descarte. Por exemplo, sobre o 9 de copas vale qualquer copa ou qualquer 9.',
        'Um 8 sempre pode ser jogado, sobre qualquer carta, e você escolhe o naipe seguinte.',
      ],
      ejemplo: 'jugar',
    },
    {
      titulo: 'Comprar',
      texto: [
        'Se você não tem nenhuma carta que sirva, compra uma do monte. Se a carta comprada servir, pode jogá-la; se não, passa.',
        'Quando o monte acaba, o descarte (menos a carta de cima) é embaralhado para formar um novo.',
      ],
    },
    {
      titulo: 'Cartas especiais (opção)',
      texto: [
        'Variante Oito Americano (opção «Cartas especiais»): o 10 inverte o sentido do jogo; o Ás faz o seguinte jogar outro Ás ou comprar 2; o 6, jogar outro 6 ou comprar 1; o 7 faz o seguinte perder a vez.',
        'Depois de um 9, quem não pode jogar nenhuma carta compra uma e perde a vez. Quem compra por um Ás ou um 6 continua jogando normalmente, e a mesa diz o que você tem que fazer.',
      ],
    },
    {
      titulo: 'Os pontos',
      texto: [
        'Quem fica sem cartas marca o que os outros têm na mão: o 8 vale 50, as figuras 10, o Ás 1 e as demais o seu número.',
        'Se ninguém pode jogar nem comprar, a mão fica travada e ganha quem tiver menos pontos na mão.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Dicas',
      texto: [
        'Guarde os oitos para quando não tiver mais nada: livram você de comprar. Mas se alguém está a ponto de ficar sem cartas, um 8 na sua mão são 50 pontos para ele.',
        'Ao escolher naipe com um 8, escolha aquele de que tem mais cartas.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Popularizou-se nos Estados Unidos em meados do século XX, e dele vêm jogos comerciais como o UNO. O nome vem dos oitos, que sempre podem ser jogados e mudam o naipe. Na Europa já existiam jogos parecidos, como o Mau-Mau alemão.',
      ],
    },
  ],

  mentiroso: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se com o baralho francês, de 3 a 6 jogadores, cada um por si. Distribuem-se todas as cartas, e ganha quem ficar sem elas primeiro.',
      ],
    },
    {
      titulo: 'Baixar cartas',
      texto: [
        'Cada turno tem um número, em ordem: Ases, dois, três… até os Reis, e de volta ao começo. Você baixa de 1 a 4 cartas viradas para baixo dizendo que são desse número.',
        'Pode dizer a verdade ou mentir: ninguém vê as cartas. Toque nas cartas para marcá-las e aperte «Baixar».',
      ],
      ejemplo: 'bajar',
    },
    {
      titulo: 'Duvido!',
      texto: [
        'Antes de baixar, você pode dizer «Duvido!» a quem acabou de baixar. As cartas dele são viradas: se alguma não era do número que disse, ele leva o monte inteiro; se era verdade, você leva.',
        'Depois você baixa, com o número seguinte.',
      ],
    },
    {
      titulo: 'Ganhar',
      texto: [
        'Quando alguém baixa as últimas cartas, o seguinte decide: se acreditar, ele ganha. Se disser «Duvido!» e ele estava mentindo, leva o monte e continua jogando.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Olhe as suas cartas: se você tem dois Reis e alguém diz que baixa três, com certeza está mentindo.',
        'Mentir com muitas cartas de uma vez é arriscado se o monte é grande: se o pegarem, você leva tudo.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo de blefe muito difundido, também chamado «Mentiroso» ou «Cheat». As cartas são baixadas viradas e se pode mentir sobre o que são. É um jogo de festa, mais de sangue-frio que de cálculo.',
      ],
    },
  ],

  cuatrola: [
    {
      titulo: 'O objetivo',
      texto: [
        'É o Tresillo para 4 jogadores, com o baralho espanhol de 40 cartas. Cada um recebe 10. Em cada mão, um jogador se compromete a fazer 6 das 10 vazas: sozinho, ou com um parceiro que escolhe chamando um Rei.',
        'Paga-se com fichas. Todos começam em 0 e ganha quem tiver mais quando terminarem as mãos (8 por padrão).',
      ],
    },
    {
      titulo: 'O leilão',
      texto: [
        'Fala primeiro quem vem depois de quem dá. No seu turno você passa, licita «com Rei» ou licita «sozinho», que vale mais. Pode-se subir de «com Rei» a «sozinho», e quem passa não volta a falar.',
        'Ganha quem fez o último lance: é quem joga. Se os quatro passam, distribuem-se as cartas de novo.',
      ],
    },
    {
      titulo: 'O trunfo e o Rei',
      texto: [
        'Quem joga escolhe o naipe de trunfo. Se joga com Rei, nomeia um Rei que não tem: quem o tiver é o seu parceiro, mas ninguém sabe até ele ser jogado. Os outros dois defendem juntos.',
      ],
    },
    {
      titulo: 'Os matadores',
      texto: [
        'Algumas cartas são sempre trunfo, mesmo sendo de outro naipe: a espadilla (Ás de espadas), a malilla (o 7 de trunfo, ou o 2 se o trunfo é espadas ou paus), o basto (Ás de paus) e, se o trunfo é ouros ou copas, o ponto (o seu Ás). São os mais altos, nessa ordem.',
        'Depois vêm o Rei, o Cavalo e o Valete de trunfo, e os seus números. Atenção: em ouros e copas os números vão ao contrário, o 2 ganha do 7, e o Ás fica logo depois do Valete.',
      ],
      ejemplo: 'matadores',
    },
    {
      titulo: 'As vazas',
      texto: [
        'Sai quem vem depois de quem dá. É obrigatório seguir o naipe se puder; se não, joga o que quiser: não há obrigação de cortar nem de superar a vaza. Ganha o trunfo mais alto ou, se não houver, a carta mais alta do naipe que saiu.',
        'Os matadores têm privilégio: se sai trunfo com uma carta menor que o seu matador, você não é obrigado a jogá-lo.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Cobrar',
      texto: [
        'Quem joga (com o seu parceiro) ganha se fizer 6 vazas ou mais. Com Rei, se ganha, cada defensor paga 1 ficha a cada um da dupla; se perde, só quem joga paga: 2 a cada defensor. Sozinho, cobra ou paga 2 a cada um dos outros três.',
        'Se um lado faz as 10 vazas, é bola e o pagamento dobra.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Conte os seus matadores antes de licitar: com dois ou três e alguns trunfos, já pode jogar com Rei.',
        'Chame o Rei do naipe de que tem menos cartas: o seu parceiro ganhará essas vazas por você.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo asturiano de vazas para quatro, descendente do Tresillo, que ainda se joga nos bares e sidrerias das Astúrias. O nome vem de ser jogado a quatro.',
      ],
    },
  ],

  belleLucie: [
    {
      titulo: 'O objetivo',
      texto: [
        'Uma paciência com o baralho francês de 52 cartas. É preciso levar todas as cartas às 4 fundações, uma por naipe, do Ás ao Rei.',
      ],
    },
    {
      titulo: 'Os leques',
      texto: [
        'As cartas se distribuem viradas para cima em 18 leques: 17 de 3 cartas e um de 1. Só se pode mover a carta de cima de cada leque.',
      ],
    },
    {
      titulo: 'Mover',
      texto: [
        'A carta de cima de um leque pode ir à sua fundação se for a seguinte, ou sobre a carta de cima de outro leque se for a carta imediatamente menor do mesmo naipe: o 6 de espadas sobre o 7 de espadas.',
        'Toque na carta e depois no destino; tocando duas vezes ela vai à sua fundação. Os leques vazios não se enchem.',
      ],
      ejemplo: 'mover',
    },
    {
      titulo: 'Redistribuições e merci',
      texto: [
        'Duas vezes por partida você pode redistribuir: as cartas dos leques são recolhidas, embaralhadas e distribuídas de novo de três em três.',
        'Depois da última redistribuição você tem uma merci: toque em «Merci» e depois numa carta embaixo da de cima de um leque para levá-la para cima.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Antes de mover, veja qual carta fica embaixo: o melhor é liberar um Ás ou a seguinte de uma fundação.',
        'Uma carta do mesmo naipe sobre outra menor a bloqueia; redistribua quando já não puder desfazer esses nós.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É uma paciência francesa do século XIX, «La Belle Lucie» («a bela Lúcia»), na qual as cartas se distribuem em leques de três. Por isso também é chamada de «O Leque».',
      ],
    },
  ],

  scorpion: [
    {
      titulo: 'O objetivo',
      texto: [
        'Com um baralho francês, é preciso formar na mesa as quatro sequências, uma por naipe, do Rei ao Ás.',
      ],
    },
    {
      titulo: 'A distribuição',
      texto: [
        'Há 7 colunas de 7 cartas. Nas 4 primeiras, as 3 de baixo estão viradas para baixo. As 3 cartas que sobram formam a reserva.',
      ],
    },
    {
      titulo: 'Mover',
      texto: [
        'Você pode mover qualquer carta virada para cima, junto com todas as que tiver em cima mesmo fora de ordem, sobre a carta seguinte do seu naipe: o 6 de espadas sobre o 7 de espadas.',
        'Numa coluna vazia só pode ir um Rei, com o que tiver em cima. Quando uma carta virada para baixo fica em cima, ela se vira sozinha.',
      ],
      ejemplo: 'mover',
    },
    {
      titulo: 'A reserva',
      texto: [
        'Quando quiser, toque na reserva para distribuí-la: põe uma carta em cima de cada uma das 3 primeiras colunas. Só se distribui uma vez.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'O primeiro é descobrir as cartas viradas para baixo: procure movimentos que as deixem em cima.',
        'Uma coluna vazia é valiosa: guarde-a para um Rei com cartas de que você precisa embaixo.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É uma paciência do século XIX, parente do Spider, na qual também se formam sequências de um naipe, mas com todas as cartas distribuídas desde o começo. Não se sabe bem a origem do nome.',
      ],
    },
  ],

  cuarentaLadrones: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se com dois baralhos franceses. É preciso levar as 104 cartas às 8 fundações: duas por naipe, do Ás ao Rei.',
      ],
    },
    {
      titulo: 'As colunas',
      texto: [
        'No começo há 10 colunas de 4 cartas, todas viradas para cima. Sobre cada carta vai uma um número abaixo e do mesmo naipe: o 7 de espadas sobre o 8 de espadas.',
        'Numa coluna vazia pode ir qualquer carta.',
      ],
      ejemplo: 'mover',
    },
    {
      titulo: 'Mover',
      texto: [
        'Move-se uma carta de cada vez: a última de uma coluna ou a de cima do descarte.',
        'Para poupar passos, você pode mover um grupo ordenado do mesmo naipe se pudesse fazê-lo carta a carta usando as colunas vazias: com uma vazia, duas cartas; com duas, quatro…',
      ],
    },
    {
      titulo: 'O monte',
      texto: [
        'Toque no monte para passar uma carta para o descarte. O monte só passa uma vez: quando acaba, não volta.',
        'Toque duas vezes numa carta para levá-la a uma fundação. Se travar, peça uma dica ou desfaça movimentos.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'As colunas vazias valem ouro: não as encha com qualquer coisa.',
        'Antes de comprar, veja se pode mover algo: cada carta do monte só passa uma vez.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É uma paciência de dois baralhos do século XIX, e uma das mais difíceis de ganhar. O nome lembra o conto de Ali Babá e os Quarenta Ladrões: são as quarenta cartas distribuídas no começo.',
      ],
    },
  ],
} as const;
