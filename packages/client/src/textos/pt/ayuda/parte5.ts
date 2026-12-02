/** Guia em português, parte 5: Barbu, Klaverjas, Jass, Piquet, Sueca, Tarô Francês, Doppelkopf e Bezique. */
export const PARTE5 = {
  barbu: [
    {
      titulo: 'O objetivo',
      texto: [
        'Para quatro jogadores, cada um contra todos, com 52 cartas. Cada um recebe 13.',
        'Em cada mão, quem dá escolhe um contrato entre os que ainda não se jogaram. Depois de 7 mãos jogaram-se os sete e ganha quem tiver mais pontos.',
      ],
    },
    {
      titulo: 'Os contratos de vazas',
      texto: [
        'Sai quem dá e é obrigatório seguir o naipe. Ganha a vaza a carta mais alta do naipe que saiu (o Ás é a mais alta).',
        'Sem vazas: −2 por vaza. Sem copas: −2 por copa e −6 pelo Ás de copas. Sem Damas: −6 por Dama. Sem Rei de copas: −20 para quem o levar. Sem as duas últimas: −10 pela penúltima vaza e −20 pela última.',
        'Em sem copas e sem Rei de copas não se pode sair com copas tendo outros naipes, e no do Rei, se você não pode seguir o naipe e o tem, é obrigatório jogá-lo. A mão termina assim que não restam cartas que castigam.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'O trunfo',
      texto: [
        'Quem dá escolhe o naipe de trunfo e cada vaza vale +5. Se você não tem o naipe que saiu, é obrigatório cortar e, se já há um trunfo na vaza, superá-lo se puder.',
      ],
    },
    {
      titulo: 'O dominó',
      texto: [
        'Joga-se a partir dos Valetes. Um Valete abre a fileira do seu naipe; depois encaixam a carta seguinte e a anterior de cada fileira (do 2 ao Ás).',
        'Se você não tem nenhuma carta que encaixe, passa. O primeiro a ficar sem cartas marca +45, o segundo +20, o terceiro +5 e o último −5.',
        'Variante (opção «Dominó: escolher o número»): quem dá, ao escolher o dominó, decide qual número abre as fileiras, do 2 ao Ás, em vez dos Valetes. As fileiras crescem do mesmo jeito, e se começam pelo Ás ou pelo 2 só crescem num sentido. Escolha o número de que tem mais cartas, de preferência com cartas seguidas.',
      ],
      ejemplo: 'domino',
    },
    {
      titulo: 'Dicas',
      texto: [
        'Escolha primeiro os contratos que mais lhe convêm: o de trunfo com um naipe longo e Ases, o dominó com Valetes e cartas seguidas.',
        'Nos contratos negativos, livre-se cedo das cartas altas e das que castigam quando não puder seguir o naipe.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo francês de vazas do século XX, com sete contratos diferentes em cada rodada. O nome, «o barbudo», vem do Rei de copas, que é desenhado com barba.',
      ],
    },
  ],

  klaverjas: [
    {
      titulo: 'O objetivo',
      texto: [
        'O jogo de cartas dos Países Baixos. Joga-se a quatro, em duplas: o seu parceiro fica à sua frente. Usam-se 32 cartas, do 7 ao Ás de cada naipe.',
        'Jogam-se 8 mãos e ganha a dupla com mais pontos no final.',
      ],
    },
    {
      titulo: 'O trunfo',
      texto: [
        'Cada um recebe 8 cartas e propõe-se um naipe ao acaso. Por turnos, cada um diz se joga com esse trunfo ou passa. O primeiro que joga faz do seu lado o que joga a mão.',
        'Se os quatro passam, quem vem depois de quem dá tem que jogar e escolhe o naipe que quiser. Quem vem depois de quem dá sempre sai.',
      ],
    },
    {
      titulo: 'As cartas',
      texto: [
        'No trunfo, o Valete (20 pontos) é o mais alto e o 9 (14) o segundo; depois vêm Ás 11, 10 10, Rei 4, Dama 3, 8 e 7.',
        'Nos outros naipes: Ás 11, 10 10, Rei 4, Dama 3, Valete 2, 9, 8 e 7. A última vaza vale 10 a mais: 162 por mão.',
      ],
    },
    {
      titulo: 'As vazas',
      texto: [
        'É obrigatório seguir o naipe. Se não puder, é preciso cortar, mesmo que a vaza seja do seu parceiro.',
        'Se já há um trunfo na vaza, é preciso jogar um mais alto se puder; se não puder, não se joga um mais baixo a não ser que só lhe restem trunfos. Se sai trunfo, também é preciso subir.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'O roem',
      texto: [
        'Quem ganha uma vaza marca o roem das suas cartas: uma sequência de 3 do mesmo naipe 20, de 4 50; quatro iguais 100 (quatro Valetes 200); o Rei e a Dama de trunfo juntos (stuk) 20.',
        'Ganhar as 8 vazas (pit) vale 100 de roem a mais.',
      ],
      ejemplo: 'roem',
    },
    {
      titulo: 'O nat',
      texto: [
        'O lado que joga tem que fazer mais pontos (cartas e roem) que o outro. Se não, é «nat»: o outro lado leva os 162 e todo o roem da mão.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Jogue com o trunfo proposto se tiver o Valete ou o 9 e mais um ou dois trunfos.',
        'Se a vaza é do seu parceiro, carregue-a com um 10 ou um Ás. Cuidado para não dar roem aos adversários.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É o jogo de vazas mais popular dos Países Baixos, conhecido desde o século XVIII, e parente do Belote e do Jass. «Klaver» quer dizer trevo (paus).',
      ],
    },
  ],

  jass: [
    {
      titulo: 'O objetivo',
      texto: [
        'O Schieber é o Jass mais jogado na Suíça. Joga-se a quatro, em duplas: o seu parceiro fica à sua frente. Usam-se 36 cartas, do 6 ao Ás de cada naipe.',
        'Ganha a dupla que chegar primeiro a 1.000 pontos, no momento em que chegar, mesmo no meio de uma mão.',
      ],
    },
    {
      titulo: 'Escolher a modalidade',
      texto: [
        'Cada um recebe 9 cartas. Quem vem depois de quem dá escolhe a modalidade: um naipe de trunfo, Obenabe (sem trunfo, o Ás é o mais alto) ou Undenufe (sem trunfo, o 6 é o mais alto).',
        'Se não gostar da mão, pode passar a escolha ao parceiro (Schieben), que tem que escolher. Sempre sai quem tinha a escolha.',
        'Os pontos se multiplicam: ouros e paus ×1, copas e espadas ×2, Obenabe e Undenufe ×3.',
      ],
    },
    {
      titulo: 'As cartas',
      texto: [
        'No trunfo, o Valete (Buur, 20 pontos) é o mais alto e o 9 (Nell, 14) o segundo; depois vêm Ás, Rei, Dama, 10, 8, 7 e 6.',
        'Nos outros naipes a ordem é a normal: Ás 11, Rei 4, Dama 3, Valete 2 e 10 10. Em Obenabe e Undenufe o 8 vale 8, e em Undenufe o 6 vale 11 e o Ás nada.',
        'Cada mão distribui 157 pontos com os 5 da última. Quem faz as 9 vazas (Match) marca 257.',
      ],
      ejemplo: 'triunfo',
    },
    {
      titulo: 'As vazas',
      texto: [
        'É obrigatório seguir o naipe que saiu, mas sempre se pode jogar trunfo mesmo tendo o naipe. Se não o tiver, qualquer carta.',
        'Se sai trunfo, é preciso jogar trunfo, a não ser que o único que tenha seja o Valete: o Buur nunca é obrigatório.',
        'Não se pode jogar um trunfo mais baixo que um que já esteja na vaza, a não ser que só lhe restem trunfos.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Weis e Stöck',
      texto: [
        'As declarações se comparam sozinhas ao terminar a primeira vaza: sequências do mesmo naipe (3 cartas 20, 4 cartas 50, 5 cartas 100…) e quatro iguais (Valetes 200, noves 150, Ases, Reis, Damas ou dez 100).',
        'Só marca o lado com a melhor declaração, e marca todas as suas. O Rei e a Dama de trunfo na mesma mão (Stöck) valem 20 ao jogar o segundo.',
      ],
      ejemplo: 'weis',
    },
    {
      titulo: 'Dicas',
      texto: [
        'Escolha trunfo com o Valete e o 9 do naipe; se nada estiver claro, passe ao seu parceiro.',
        'Se a vaza é do seu parceiro, carregue-a com um 10 ou um Ás. Guarde o Buur: nenhuma carta o bate.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É o jogo nacional da Suíça. Acredita-se que tenha chegado dos Países Baixos no fim do século XVIII, e o seu nome era o do Valete de trunfo, a carta mais forte.',
      ],
    },
  ],

  piquet: [
    {
      titulo: 'O objetivo',
      texto: [
        'Para dois jogadores, com 32 cartas: do 7 ao Ás de cada naipe. A ordem é Ás, Rei, Dama, Valete, 10, 9, 8 e 7.',
        'Joga-se uma partida de 6 mãos. Em cada uma marcam-se pontos pelas combinações da mão e pelas vazas. Ganha quem marcar mais.',
      ],
    },
    {
      titulo: 'A troca',
      texto: [
        'Cada um recebe 12 cartas e 8 ficam no talão. Quem não dá é o mão: descarta de 1 a 5 cartas e compra outras tantas.',
        'Depois o segundo pode trocar no máximo as que restarem, ou nenhuma. Toque nas cartas que quer descartar e depois em «Comprar».',
      ],
    },
    {
      titulo: 'As declarações',
      texto: [
        'O ponto: ganha o naipe mais longo (se empatar, o que mais soma: Ás 11, figuras 10). Vale tantos pontos quanto cartas.',
        'A sequência: ganha a sequência mais longa de um naipe, de 3 ou mais. Vale 3, 4, ou 10 a mais que o seu comprimento com 5 ou mais; quem ganha marca também as suas outras sequências.',
        'O grupo: três ou quatro cartas iguais do 10 ao Ás. Ganha a quadra (vale 14) e, se não, o mais alto (vale 3); quem ganha marca também os seus outros grupos.',
      ],
      ejemplo: 'declaraciones',
    },
    {
      titulo: 'As vazas',
      texto: [
        'Sai o mão. É obrigatório seguir o naipe; não há trunfo. Sair numa vaza vale 1, ganhar uma vaza em que o outro saiu vale 1 e a última vaza vale 1 a mais.',
        'Quem ganha mais vazas marca 10; quem ganha todas (capote), 40.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Repique e pique',
      texto: [
        'Repique: se você chega a 30 só com declarações e o outro não ganhou nenhuma, marca 60 a mais.',
        'Pique: se é o mão e chega a 30 antes que o outro marque algo na mão, marca 30 a mais.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Ao trocar, fique com o naipe mais longo, as sequências e os Ases, Reis e Damas. Sendo mão, quase sempre troque as 5.',
        'Ganhe as vazas com a carta justa e saia pelo seu naipe mais longo.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um dos jogos de cartas mais antigos que ainda se jogam, conhecido na França desde o século XVI. Para ele se usava o baralho curto de 32 cartas, do 7 ao Ás.',
      ],
    },
  ],

  sueca: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se a quatro, em duplas: o seu parceiro fica à sua frente. Usam-se 40 cartas francesas, sem oitos, noves nem dez.',
        'Em cada mão jogam-se 10 vazas e a dupla que faz mais de 60 pontos ganha jogos. A dupla que chegar primeiro a 4 jogos ganha a partida.',
      ],
    },
    {
      titulo: 'As cartas',
      texto: [
        'A ordem, da maior à menor, é Ás, 7, Rei, Valete, Dama, 6, 5, 4, 3 e 2: o 7 ganha do Rei.',
        'Dão pontos o Ás (11), o 7 (10), o Rei (4), o Valete (3) e a Dama (2). Ao todo há 120.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'O trunfo',
      texto: [
        'Cada um recebe 10 cartas. A última carta de quem dá é mostrada: o seu naipe é o trunfo, e a carta continua sendo dele até jogá-la.',
      ],
    },
    {
      titulo: 'As vazas',
      texto: [
        'Sai quem vem depois de quem dá. É obrigatório seguir o naipe que saiu; se não puder, pode jogar qualquer carta, inclusive trunfo.',
        'Ganha a vaza o trunfo mais alto ou, se não houver, a carta mais alta do naipe que saiu. Quem a ganha sai na seguinte.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Os jogos',
      texto: [
        'Ao fim da mão, a dupla com 61 a 90 pontos ganha 1 jogo; com 91 a 119, 2 jogos; e com os 120, 4 jogos. Com 60 a 60 ninguém ganha.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Se a vaza é do seu parceiro, carregue-a com um Ás ou um 7. Se é de um adversário, não dê pontos.',
        'Guarde os trunfos para caçar os Ases e os setes dos adversários.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É o jogo de vazas mais popular de Portugal, e joga-se em duplas com 40 cartas. O nome quer dizer «sueca», embora ninguém saiba bem por quê.',
      ],
    },
  ],

  tarot: [
    {
      titulo: 'O objetivo',
      texto: [
        'Joga-se a 3, 4 ou 5 com o baralho de Tarô: os quatro naipes com Valete, Cavaleiro, Dama e Rei, 21 trunfos e a Desculpa.',
        'Em cada mão, um jogador (quem toma) licita um contrato contra os demais. A partida dura uma rodada em que cada um dá duas vezes, e ganha quem tiver mais pontos.',
      ],
    },
    {
      titulo: 'O leilão',
      texto: [
        'Cada um, por ordem e uma só vez, passa ou licita mais alto: Petite (×1), Garde (×2), Garde sans le chien (×4) ou Garde contre le chien (×6). Quem licita mais alto é quem toma; se todos passam, a mão se anula.',
        'A 5 jogadores, quem toma chama um Rei que não tem: quem o tiver joga com ele, em segredo, até ele ser jogado.',
      ],
    },
    {
      titulo: 'O cachorro',
      texto: [
        'Em Petite e Garde, o cachorro é mostrado e quem toma fica com ele, descartando outras tantas cartas (nem Reis nem o 1, o 21 ou a Desculpa; trunfos só se não tiver outra coisa).',
        'Em Garde sans, o cachorro conta para quem toma sem ser visto; em Garde contre, conta para a defesa.',
      ],
    },
    {
      titulo: 'As vazas',
      texto: [
        'É obrigatório seguir o naipe que saiu. Se não puder, é preciso jogar trunfo, mais alto que os da vaza se puder. Sem o naipe nem trunfos, joga o que quiser.',
        'A Desculpa sempre pode ser jogada: nunca ganha e volta para o seu lado, que entrega meio ponto em troca.',
        'Com muitos trunfos você pode mostrar uma poignée no seu primeiro turno: vale 20, 30 ou 40 para o lado que ganhar a mão.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Os pontos',
      texto: [
        'Os Reis e os oudlers (o 1, o 21 e a Desculpa) valem 4,5; as Damas 3,5; os Cavaleiros 2,5; os Valetes 1,5; o resto 0,5. Ao todo 91.',
        'Quem toma precisa de 56 sem oudlers, 51 com um, 41 com dois e 36 com três. A mão vale (25 + a diferença) vezes o multiplicador do contrato; cobra-se de ou paga-se a cada defensor.',
        'Petit au bout: quem ganha a última vaza com o 1 de trunfo marca 10 vezes o multiplicador.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Dicas',
      texto: [
        'Licite com trunfos altos e oudlers: o 21 e a Desculpa nunca se perdem. Proteja o Petit: se o pegarem, você o perde.',
        'Se o seu lado está ganhando a vaza, carregue-a com um Rei ou uma Dama.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'As cartas de Tarô nasceram na Itália no século XV para jogar, não para ler a sorte: o uso esotérico veio muito depois. O Tarô francês, com os seus 21 trunfos e a Desculpa, é muito popular na França.',
      ],
    },
  ],

  doppelkopf: [
    {
      titulo: 'O objetivo',
      texto: [
        'Para quatro jogadores, com 48 cartas: o Ás, o 10, o Rei, a Dama, o Valete e o 9 de cada naipe, duas cópias de cada. Valem Ás 11, 10 10, Rei 4, Dama 3, Valete 2 e 9 nada: 240 pontos ao todo.',
        'Jogam-se 8 mãos e ganha quem marcar mais. Em cada mão, um lado ganha ou perde conforme os pontos de cartas que leva nas vazas.',
      ],
    },
    {
      titulo: 'O trunfo',
      texto: [
        'Os trunfos, do maior ao menor: o 10 de copas, as Damas (♣, ♠, ♥, ♦), os Valetes (na mesma ordem) e o Ás, o 10, o Rei e o 9 de ouros.',
        'Os outros naipes são paus e espadas (Ás, 10, Rei e 9) e copas (Ás, Rei e 9). É obrigatório seguir o naipe que saiu (os trunfos são um naipe); se não puder, joga o que quiser. Com duas cartas iguais, ganha a primeira.',
      ],
      ejemplos: ['triunfos', 'baza'],
    },
    {
      titulo: 'As duplas secretas',
      texto: [
        'Os dois que têm as Damas de paus formam o lado Re, e os outros dois o lado Contra. Você sabe o seu lado, mas não quem é o seu parceiro até sair uma Dama de paus ou alguém anunciar.',
      ],
    },
    {
      titulo: 'Reservas: casamento e solos',
      texto: [
        'Antes de jogar, cada um diz «saudável» ou pede um jogo especial. Se você tem as duas Damas de paus, tem que pedir casamento ou um solo.',
        'Casamento: o seu parceiro é o primeiro que ganhar uma das três primeiras vazas; se você ganhar todas, joga sozinho.',
        'Solo de Damas (só as Damas são trunfo), solo de Valetes (só os Valetes) ou solo de trunfo (os trunfos normais): você joga sozinho contra os outros três e cobra ou paga o triplo. Um solo ganha de um casamento.',
      ],
    },
    {
      titulo: 'Os anúncios',
      texto: [
        'No seu turno, antes de jogar, você pode anunciar «Re» ou «Contra» pelo seu lado enquanto lhe restarem 11 cartas ou mais. Cada anúncio vale 2 pontos para quem ganhar e revela o seu lado.',
        'Depois vêm os anúncios menores: «sem 90» (10 cartas), «sem 60» (9), «sem 30» (8) e «negro» (7). Prometem que os adversários não chegarão a esses pontos ou não ganharão nenhuma vaza; se falharem, você perde a mão.',
      ],
    },
    {
      titulo: 'Os pontos',
      texto: [
        'Re ganha com 121 ou mais; com 120 a 120 ganha Contra. Quem ganha marca 1 por ganhar, 1 por cada limite a que os adversários não chegam (90, 60, 30, sem vazas), os anúncios e os anúncios menores feitos. Se ganha Contra, marca um a mais, «contra as Damas».',
        'Pontos especiais: a raposa (ganhar o Ás de ouros dos adversários), o doppelkopf (uma vaza de 40 pontos ou mais) e o Charlie (ganhar a última vaza com o Valete de paus).',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Se o seu parceiro está ganhando a vaza, carregue-a de pontos: um Ás ou um 10. Guarde os trunfos altos para as vazas que importam.',
        'Anuncie só com muitos trunfos altos: o anúncio dobra o que está em jogo.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo alemão de vazas da família do Schafkopf, com baralho duplo; o nome quer dizer «cabeça dupla». Joga-se sobretudo no norte da Alemanha.',
      ],
    },
  ],

  bezique: [
    {
      titulo: 'O objetivo',
      texto: [
        'Para dois jogadores, com dois baralhos de piquet: 64 cartas, do 7 ao Ás de cada naipe, duas cópias de cada. A ordem é Ás, 10, Rei, Dama, Valete, 9, 8 e 7.',
        'Marcam-se pontos declarando combinações e ganhando Ases e dez nas vazas. Ganha quem chegar primeiro a 1.000 pontos.',
      ],
    },
    {
      titulo: 'A distribuição e o trunfo',
      texto: [
        'Cada um recebe 8 cartas e se vira a seguinte: o seu naipe é o trunfo. Se é um 7, quem dá marca 10. O resto forma o monte.',
      ],
    },
    {
      titulo: 'Vazas com monte',
      texto: [
        'Enquanto houver monte você pode jogar qualquer carta: não é obrigatório seguir o naipe. Ganha o trunfo mais alto ou a carta mais alta do naipe que saiu; se forem iguais, ganha a primeira.',
        'Depois de cada vaza quem ganha compra primeiro e depois o outro. A última carta do monte vai para quem ganha e a carta virada para o outro.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'As declarações',
      texto: [
        'Quem ganha uma vaza pode declarar uma combinação: casamento (Rei e Dama do mesmo naipe) 20, ou 40 de trunfo; bezique (Dama de espadas e Valete de ouros) 40; bezique duplo 500; quatro Valetes 40, quatro Damas 60, quatro Reis 80 e quatro Ases 100; sequência de trunfo (Ás, 10, Rei, Dama e Valete) 250.',
        'As cartas declaradas ficam viradas para cima, mas continuam na sua mão. Cada declaração precisa de pelo menos uma carta nova, e uma carta não pode contar duas vezes para o mesmo tipo de combinação.',
        'Em vez de declarar, você pode declarar o 7 de trunfo (10) ou trocá-lo pela carta virada (10).',
      ],
      ejemplo: 'cantes',
    },
    {
      titulo: 'As últimas vazas',
      texto: [
        'Quando o monte acaba jogam-se as últimas 8 vazas, sem declarações: é obrigatório seguir o naipe e ganhar se puder; se não tiver o naipe, cortar. A última vaza vale 10.',
        'Ao fim da mão, cada Ás e cada 10 ganhos nas vazas valem 10 (as brisques).',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Guarde os Reis, as Damas, a Dama de espadas e o Valete de ouros: formam as declarações. Ganhe vazas para poder declarar.',
        'Não dê Ases nem dez enquanto houver monte: guarde-os para as últimas vazas.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo francês do século XIX que entrou na moda na Inglaterra por volta de 1860; conta-se que Winston Churchill gostava muito dele. Joga-se com dois baralhos curtos e é o antepassado do Pinochle.',
      ],
    },
  ],
} as const;
