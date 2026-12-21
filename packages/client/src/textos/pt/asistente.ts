import type { CodigoComentario, CodigoMotivo, IdCarta } from '@juegos/engine';
// Ciclo de imports (dibujo lê `T` de `textos.ts`): só se usa ao chamar, nunca ao carregar.
import { nombreCarta } from '../../cartas/dibujo';
import type { IdJuego } from '../../sesion/juegos';

/** Textos do modo assistido em português (spec modo-asistido); usados como `T.asistente`. */

type Datos = Readonly<Record<string, string | number>>;

/** Nome das ações mais comuns; as demais se escrevem a partir do tipo. */
const ACCIONES: Readonly<Record<string, string>> = {
  jugar: 'jogue',
  pasar: 'passe',
  paso: 'passe',
  robar: 'compre',
  robarMazo: 'compre do monte',
  robarDescarte: 'compre do descarte',
  robarMonton: 'leve o lixo',
  tomarPozo: 'leve o morto',
  descartar: 'descarte',
  descarte: 'descarte',
  pujar: 'dê lance',
  apostar: 'aposte',
  subir: 'aumente',
  igualar: 'pague',
  retirarse: 'desista',
  pedir: 'peça carta',
  plantarse: 'pare',
  doblar: 'dobre',
  separar: 'divida',
  bajar: 'baixe suas combinações',
  anadir: 'acrescente a uma combinação',
  cerrar: 'bata',
  cantar: 'cante',
  cantarTute: 'cante o tute',
  cantarCapote: 'cante capote',
  cambiarSiete: 'troque o sete de trunfo',
  cambiarMuestra: 'troque a vira',
  jugarCiega: 'jogue uma carta sem ver',
  cambiar: 'troque cartas',
  envidar: 'aposte',
  envido: 'cante envido',
  realEnvido: 'cante real envido',
  faltaEnvido: 'cante falta envido',
  truco: 'cante truco',
  trucar: 'cante truc',
  quiero: 'diga «quero»',
  noQuiero: 'diga «não quero»',
  ordago: 'lance um órdago',
  mus: 'peça mus',
  triunfo: 'escolha o trunfo',
  elegir: 'escolha',
  contrato: 'escolha o contrato',
  declarar: 'declare',
  anunciar: 'anuncie',
  aceptar: 'aceite',
  rehusar: 'recuse',
  contro: 'diga contro',
  redoblar: 'redobre',
  recoger: 'capture',
  construir: 'construa',
  atacar: 'ataque',
  defender: 'defenda-se',
  tomar: 'leve as cartas',
  coger: 'pegue',
  devolver: 'devolva cartas',
  desconfiar: 'diga «duvido!»',
  creer: 'acredite na jogada',
  meVoy: 'saia',
  dar: 'dê cartas',
  llamar: 'chame',
  cortar: 'corte o mus',
  desmarcar: 'desmarque',
  go: 'diga «go»',
  gin: 'bata com gin',
  dejar: 'deixe uma carta na mesa',
  echar: 'ponha no crib',
  marcar: 'marque',
  vull: 'diga «vull»',
  noVull: 'diga «no vull»',
  reservar: 'faça uma reserva',
  whist: 'diga «whist»',
};

/** Ações que significam outra coisa num jogo concreto. */
const ACCIONES_JUEGO: Partial<Record<IdJuego, Readonly<Record<string, string>>>> = {
  tomate: {
    tomarMuestra: 'pegue a vira',
    mirar: 'olhe as suas cartas',
    descartar: 'largue a carta destacada',
    jugar: 'jogue a mão',
    tomarBaceta: 'pegue a baceta',
    dejarBaceta: 'deixe a baceta',
  },
  pokerChino: {
    poner: 'ponha a carta destacada na sua fila',
    quitar: 'tire a carta destacada da fila',
    confirmar: 'confirme as suas filas',
  },
  giley: {
    subir: 'aposte',
    igualar: 'pague a aposta',
    retirarse: 'desista',
    cambiar: 'descarte as cartas destacadas',
  },
  eleusis: {
    jugar: 'jogue a carta destacada',
    sinJugada: 'diga «Não tenho jogada»',
    adivinar: 'adivinhe a regra',
  },
  tamalou: {
    robarMazo: 'compre do monte',
    cogerPozo: 'pegue a carta do lixo',
    cantar: 'cante «Tamalou!»',
    cambiar: 'troque a comprada pela carta destacada',
    descartar: 'descarte a comprada',
    mirar: 'espreite a carta destacada',
    espiar: 'espie a carta destacada',
    intercambiar: 'troque as cartas destacadas',
    sinPoder: 'não use o poder',
    igualar: 'iguale com a carta destacada',
    pasar: 'passe',
  },
  continental: {
    robarMazo: 'compre do monte',
    robarPozo: 'leve a carta do lixo',
    comprar: 'compre o descarte fora de vez',
    pasar: 'deixe o descarte',
    bajar: 'baixe o contrato',
    colocar: 'coloque a carta na mesa',
    cambiar: 'troque o curinga da mesa',
    descartar: 'descarte a carta destacada',
  },
  ajedrez: {
    mover: 'jogue o lance sugerido',
    aceptarTablas: 'aceite o empate',
    rechazarTablas: 'recuse o empate',
  },
  backgammon: {
    tirar: 'lance os dados',
    doblar: 'dobre o valor da partida',
    aceptar: 'aceite o dobro',
    rechazar: 'recuse o dobro',
    mover: 'mova as peças destacadas',
  },
  plakoto: { tirar: 'lance os dados', mover: 'mova as peças destacadas' },
  fevga: { tirar: 'lance os dados', mover: 'mova as peças destacadas' },
  damas: { mover: 'jogue a peça destacada' },
  molino: {
    poner: 'coloque no ponto destacado',
    mover: 'mova a peça destacada',
    quitar: 'tire a peça destacada',
  },
  reversi: { poner: 'jogue na casa destacada' },
  poquerDados: { tirar: 'guarde os dados da sua jogada e jogue de novo', plantarse: 'pare' },
  dudo: {
    apostar: 'faça a aposta destacada',
    dudar: 'duvide da aposta',
    calzar: 'diga que a aposta é exata',
  },
  farkle: {
    tirar: 'jogue os seis dados',
    seguir: 'separe o que pontua e continue jogando',
    plantarse: 'separe o que pontua e pare',
  },
  cerdo: { tirar: 'jogue', plantarse: 'pare' },
  generala: { tirar: 'lance de novo', anotar: 'marque na casa destacada' },
  domino: { poner: 'jogue a peça destacada', robar: 'compre do monte' },
  matador: { poner: 'jogue a peça destacada', robar: 'compre do monte' },
  trenMexicano: { poner: 'jogue a peça destacada', robar: 'compre do monte' },
  garrafina: {
    salir: 'saia com o duplo destacado',
    poner: 'jogue a peça destacada',
    cambiar: 'troque suas peças pelo monte',
    quedarse: 'fique com suas peças',
  },
  cuatroEnRaya: { soltar: 'solte sua peça na coluna destacada' },
  euchre: { pedir: 'peça que quem dá pegue a carta de cima' },
  pesca: { pedir: 'peça cartas a outro jogador' },
};

/**
 * Por que costuma convir cada ação, dito ao jogador: é a mão dele, então se pode falar dela. Usadas
 * quando não há um fato medido mais concreto (ou junto com a simulação).
 */
const RAZONES: Readonly<Record<string, string>> = {
  pasar: 'com a sua mão não convém ir além',
  paso: 'com a sua mão não convém ir além',
  robarMazo: 'a carta do descarte não serve para nenhuma combinação',
  robarDescarte: 'essa carta serve para formar uma combinação',
  robarMonton: 'as cartas de cima servem para as suas combinações',
  tomarPozo: 'as cartas de cima servem para as suas combinações',
  descartar: 'é a carta que menos serve para formar combinações',
  descarte: 'é a carta que menos serve para formar combinações',
  pujar: 'a sua mão dá para cumprir este lance',
  apostar: 'é o que a sua mão pode cumprir sem arriscar demais',
  subir: 'a sua mão é mais forte que a de um adversário médio',
  igualar: 'a sua mão merece ver a jogada, mas não tanto para aumentar',
  retirarse: 'a sua mão tem poucas chances de ganhar e assim você não perde mais',
  pedir: 'você ainda está longe e é pouco provável estourar',
  plantarse: 'com o que você tem, outra carta arrisca demais estourar',
  doblar: 'a sua jogada é tão boa que vale a pena dobrar a aposta',
  separar: 'duas mãos com essas cartas têm mais chances que uma',
  bajar: 'você tira pontos da mão antes que alguém bata',
  anadir: 'você tira cartas da mão sem esperar formar outra combinação',
  cerrar: 'com o que lhe resta, bater agora dá vantagem',
  cantar: 'você soma os pontos do canto',
  cantarTute: 'você soma o tute, que vale a partida',
  cantarCapote: 'você leva todas as vazas que restam, jogue como jogar o seu rival',
  cambiarSiete: 'você fica com a carta da vira, que vale mais',
  cambiarMuestra: 'você fica com a carta da vira, que vale mais',
  cambiar: 'sem essas cartas você tem mais chances de melhorar a mão',
  envidar: 'a sua jogada é boa para apostar nela',
  envido: 'você tem um bom envido',
  realEnvido: 'você tem um envido muito bom',
  faltaEnvido: 'o seu envido é difícil de superar',
  truco: 'as suas cartas são altas para ganhar as vazas',
  trucar: 'as suas cartas são altas para ganhar as vazas',
  quiero: 'as suas cartas têm boas chances de ganhar',
  noQuiero: 'as suas cartas têm poucas chances e assim você perde pouco',
  vull: 'as suas cartas têm boas chances de ganhar',
  noVull: 'as suas cartas têm poucas chances e assim você perde pouco',
  ordago: 'a sua jogada é quase impossível de superar',
  mus: 'trocando cartas a sua mão pode melhorar muito',
  triunfo: 'é o naipe em que você está mais forte',
  contrato: 'é o que melhor combina com a sua mão',
  aceptar: 'combina com a sua mão',
  rehusar: 'não combina com a sua mão',
  contro: 'é provável que o contrato não se cumpra',
  redoblar: 'é muito provável que você cumpra',
  construir: 'na próxima vez você poderá capturar essas cartas juntas',
  dejar: 'você não pode capturar nem construir nada que valha a pena',
  echar: 'são as cartas que menos servem para a sua mão',
  tomar: 'defender-se custaria cartas melhores',
  desconfiar: 'é pouco provável que tenha as cartas que diz',
  creer: 'é provável que diga a verdade',
  meVoy: 'com a sua mão não compensa continuar',
  go: 'você não pode jogar sem passar de 31',
  gin: 'não lhe resta nenhuma carta solta',
  whist: 'é provável que o contrato não se cumpra',
  marcar: 'é uma das cartas que convém baixar agora',
  desmarcar: 'convém guardá-la para mais adiante',
  cortar: 'a sua mão já é boa, e assim os adversários não podem melhorar a deles',
  atacar: 'obriga o adversário a gastar cartas para se defender',
  robar: 'trocar cartas dá chances de melhorar a mão',
  recoger: 'você soma cartas e pontos para a contagem',
  reservar: 'a sua mão não dá para jogar sozinho',
  anunciar: 'a sua mão é forte e o anúncio soma pontos se você ganhar',
  elegir: 'é a opção em que você está mais forte',
  dar: 'é a carta de que você menos precisa',
  fijar: 'é o que a sua mão pode cumprir',
};

/** Razões que mudam num jogo concreto. */
const RAZONES_JUEGO: Partial<Record<IdJuego, Readonly<Record<string, string>>>> = {
  eleusis: {
    jugar: 'é a que cumpre mais regras possíveis',
    sinJugada: 'nenhuma carta cumpre nenhuma regra possível',
    adivinar: 'restam muito poucas regras possíveis',
  },
  tamalou: {
    robarMazo: 'a carta do lixo não o melhora',
    cogerPozo: 'é baixa e melhora a sua pior carta',
    cantar: 'soma pouco e menos do que os outros',
    cambiar: 'vale menos do que a sua pior carta',
    descartar: 'não lhe melhora nenhuma carta',
    mirar: 'não sabe que carta é',
    espiar: 'é de quem parece ir melhor',
    intercambiar: 'livra-se de uma carta alta',
    sinPoder: 'não ganha nada em usá-lo',
    igualar: 'sabe que é do mesmo número',
    pasar: 'não conhece nenhuma carta sua igual',
  },
  continental: {
    robarMazo: 'o lixo não o aproxima do contrato',
    robarPozo: 'aproxima-o do contrato',
    comprar: 'aproxima-o do contrato',
    pasar: 'não lhe serve e deixava-lhe mais cartas na mão',
    bajar: 'já tem o contrato',
    colocar: 'tira-lhe pontos da mão',
    cambiar: 'fica com um curinga',
    descartar: 'é a que menos lhe serve e mais pesa',
  },
  ajedrez: {
    mover: 'é o que melhor o deixa olhando vários lances à frente',
    aceptarTablas: 'está pior e um empate salva-o',
    rechazarTablas: 'ainda pode ganhar',
  },
  backgammon: {
    tirar: 'ainda não tem vantagem para dobrar',
    doblar: 'vai suficientemente à frente para dobrar',
    aceptar: 'ainda tem hipóteses de ganhar',
    rechazar: 'perderia mais jogando-a dobrada',
    mover: 'é a posição que melhor o deixa frente aos lances do adversário',
  },
  plakoto: { mover: 'é a posição que melhor o deixa frente aos lances do adversário' },
  fevga: { mover: 'é a posição que melhor o deixa frente aos lances do adversário' },
  damas: { mover: 'é a que melhor o deixa olhando várias jogadas à frente' },
  molino: {
    poner: 'é a que melhor o deixa olhando várias jogadas à frente',
    mover: 'é a que melhor o deixa olhando várias jogadas à frente',
    quitar: 'é a peça que mais serve ao adversário',
  },
  reversi: { poner: 'é a que melhor o deixa olhando várias jogadas à frente' },
  poquerDados: {
    tirar: 'você ainda pode melhorar sua jogada',
    plantarse: 'sua jogada já basta',
  },
  dudo: {
    apostar: 'é a aposta mais provável com os seus dados',
    dudar: 'é mais provável que a aposta seja falsa',
    calzar: 'é provável que haja exatamente esses dados',
  },
  farkle: {
    tirar: 'é preciso começar jogando',
    seguir: 'ainda sobram dados para somar mais',
    plantarse: 'com os dados que sobram, o farkle é muito provável',
  },
  cerdo: {
    tirar: 'você ainda tem poucos pontos na vez',
    plantarse: 'você já tem o bastante para não arriscar num 1',
  },
  generala: { tirar: 'ainda dá para melhorar a jogada', anotar: 'é a casa que mais rende agora' },
  domino: { poner: 'você se livra de pontos e fica com números para responder' },
  matador: { poner: 'você se livra de pontos, guarda as matadoras e complica a vida do próximo' },
  trenMexicano: { poner: 'você se livra de pontos e aumenta seu trem enquanto pode' },
  garrafina: {
    salir: 'é o duplo que mais pesa',
    poner: 'você se livra de pontos e fica com peças para seguir seu braço',
    cambiar: 'você não tem com que começar seu braço',
    quedarse: 'você pode começar seu braço com suas peças',
  },
  cuatroEnRaya: { soltar: 'é a que melhor o deixa olhando várias jogadas à frente' },
  euchre: { pedir: 'esse trunfo deixa você com boas vazas', pasar: 'esse trunfo não convém' },
  pesca: { pedir: 'é provável que tenha cartas desse número e você complete um grupo' },
  corazones: { pasar: 'você se livra de uma carta perigosa ou difícil de jogar' },
  burro: { pasar: 'não serve para juntar quatro iguais' },
  burroBazas: {
    robar: 'você não tem o naipe: é preciso comprar até tirar uma carta desse naipe',
    pasar: 'você não tem o naipe e o monte acabou',
  },
  cinquillo: { jugar: 'abre caminho às suas cartas desse naipe antes que às dos adversários' },
  sevens: { jugar: 'abre caminho às suas cartas desse naipe antes que às dos adversários' },
  spiteMalice: { jugar: 'aproxima você de esvaziar seu monte, que é o que ganha a partida' },
};

/** La razón de una acción cuando una variante de reglas la cambia (como el Gana-pierde del Dominó). */
const RAZONES_VARIANTE: readonly {
  readonly juego: IdJuego;
  readonly activa: (config: Record<string, unknown>) => boolean;
  readonly razones: Readonly<Record<string, string>>;
}[] = [
  {
    juego: 'domino',
    activa: (c) => c.puntuacion === 'ganaPierde',
    razones: {
      poner: 'você guarda as peças pesadas: no Ganha-perde ganha quem fica com mais pontos',
    },
  },
];

/** La razón de una acción por su tipo, si la hay. */
function razonDe(d: Datos, juego?: IdJuego, config?: unknown): string | null {
  const { tipo } = tipoYDetalle(d);
  const variante =
    juego && typeof config === 'object' && config !== null
      ? RAZONES_VARIANTE.find(
          (v) => v.juego === juego && v.activa(config as Record<string, unknown>),
        )?.razones[tipo]
      : undefined;
  return variante ?? (juego && RAZONES_JUEGO[juego]?.[tipo]) ?? RAZONES[tipo] ?? null;
}

/** A jogada no imperativo; os tipos sem nome se escrevem como estão («noQuiero» → «no quiero»). */
const palabras = (tipo: string) => tipo.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();

const nombreAccion = (tipo: string, juego?: IdJuego) =>
  (juego && ACCIONES_JUEGO[juego]?.[tipo]) ?? ACCIONES[tipo] ?? palabras(tipo);

/** Nos jogos de dois baralhos as cartas levam a cópia («picas-10#1»): não se nomeia. */
const carta = (d: Datos) =>
  typeof d['carta'] === 'string'
    ? `o ${nombreCarta(d['carta'].replace(/#\d+$/, '') as IdCarta)}`
    : '';
const mayuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const puntos = (n: unknown) => `${String(n)} ${Number(n) === 1 ? 'ponto' : 'pontos'}`;
const cartas = (n: unknown) => `${String(n)} ${Number(n) === 1 ? 'carta' : 'cartas'}`;

/** «Comprar» com o lugar de onde se compra no detalhe. */
const ROBAR_DE: Readonly<Record<string, string>> = {
  mazo: 'robarMazo',
  descarte: 'robarDescarte',
  monton: 'robarMonton',
  pozo: 'tomarPozo',
};
/** Ações em que o detalhe (o lance, o naipe…) diz algo; nas outras costuma ser um índice. */
const CON_DETALLE: ReadonlySet<string> = new Set([
  'pujar',
  'apostar',
  'subir',
  'envidar',
  'triunfo',
  'elegir',
  'contrato',
  'cantar',
  'declarar',
  'anunciar',
  'reservar',
]);

/** O tipo da ação e o detalhe que vale a pena nomear. */
function tipoYDetalle(d: Datos): { tipo: string; detalle: string } {
  let tipo = typeof d['tipo'] === 'string' ? d['tipo'] : 'jugar';
  let detalle = d['detalle'] !== undefined ? String(d['detalle']) : '';
  const desde = ROBAR_DE[detalle];
  if (tipo === 'robar' && desde) {
    tipo = desde;
    detalle = '';
  }
  if (!CON_DETALLE.has(tipo) && /^\d+$/.test(detalle)) detalle = '';
  // Uma carta com a cópia, que a ação guarda como texto.
  if (/^[a-z]+-\d+#\d+$/.test(detalle))
    detalle = nombreCarta(detalle.replace(/#\d+$/, '') as IdCarta);
  return { tipo, detalle };
}

/** A jogada sugerida, para começar a frase: «Jogue o Ás de copas», «Pare»… */
function jugada(d: Datos, juego?: IdJuego): string {
  const { tipo, detalle } = tipoYDetalle(d);
  const c = carta(d);
  // «Jogar» sem carta é decidir jogar a mão (Julepe, Bourré, Écarté, Klaverjas).
  if (tipo === 'jugar' || tipo === 'jugarCarta') return c ? `Jogue ${c}` : 'Jogue esta mão';
  const accion = mayuscula(nombreAccion(tipo, juego));
  const entre = [c, detalle].filter(Boolean).join(', ');
  return entre ? `${accion} (${entre})` : accion;
}

/** Frase da sugestão: o que jogar e por quê. */
function fraseMotivo(codigo: CodigoMotivo, d: Datos, juego?: IdJuego, config?: unknown): string {
  const c = carta(d);
  switch (codigo) {
    case 'unica':
      return `${jugada(d, juego)}: é a sua única jogada possível.`;
    case 'gana-baza-puntos':
      return `Jogue ${c}: você ganha a vaza e leva ${puntos(d['puntos'])}${
        d['sinTriunfo'] ? ' sem gastar trunfo' : ''
      }.`;
    case 'gana-baza':
      return `Jogue ${c}: você ganha a vaza${d['sinTriunfo'] ? ' sem gastar trunfo' : ''}.`;
    case 'entrega-poco':
      return `Jogue ${c}: esta vaza você não pode ganhar, então entrega a carta que menos dá${
        Number(d['puntos']) > 0 ? ` (a vaza leva ${puntos(d['puntos'])})` : ''
      }.`;
    case 'guarda-carta':
      return `Jogue ${c}: você poderia ganhar a vaza, mas convém guardar a sua carta boa para mais adiante.`;
    case 'opciones-baza':
      return `Jogue ${c}: ninguém tem a vaza garantida, mas é a sua carta com mais chances de ganhá-la (em ${d['porcentaje']} de cada 100 distribuições possíveis das cartas que você não vê).`;
    case 'arriesga-poco':
      return `Jogue ${c}: é difícil ganhar esta vaza, e é a carta com que você arrisca menos pontos${
        Number(d['puntos']) > 0 ? ` (em média, a vaza leva uns ${puntos(d['puntos'])})` : ''
      }.`;
    case 'evita-baza':
      return `Jogue ${c}: assim você não leva a vaza.`;
    case 'evita-baza-probable':
      return `Jogue ${c}: é a sua carta com menos chances de levar a vaza (você escapa em ${d['porcentaje']} de cada 100 distribuições possíveis).`;
    case 'gana-sin-castigo':
      return `Jogue ${c}: você leva a vaza, mas ela não traz nenhum castigo.`;
    case 'escoba':
      return `Jogue ${c}: você leva ${Number(d['n']) === 1 ? 'a carta' : `as ${cartas(d['n'])}`} da mesa e faz escova.`;
    case 'captura-siete-oros':
      return `Jogue ${c}: você leva o 7 de ouros, que vale um ponto sozinho.`;
    case 'captura':
      return `Jogue ${c}: você captura ${cartas(d['n'])} da mesa.`;
    case 'sin-captura':
      return `Jogue ${c}: você não pode capturar nada que valha a pena, e é a carta que menos arrisca na mesa.`;
    case 'mejor-media': {
      const razon = razonDe(d, juego, config);
      return `${jugada(d, juego)}: ${razon ? `${razon}. Além disso, ` : ''}eu a testei em ${d['total']} distribuições possíveis das cartas que você não vê e é a que sai melhor em média.`;
    }
    case 'mejor-simulada': {
      const razon = razonDe(d, juego, config);
      return `${jugada(d, juego)}: ${razon ? `${razon}. Além disso, ` : ''}eu a testei em ${d['total']} distribuições possíveis das cartas que você não vê, e ela sai melhor que as outras em ${d['ganadas']}.`;
    }
    case 'accion':
    case 'jugada': {
      const razon = razonDe(d, juego, config);
      if (razon) return `${jugada(d, juego)}: ${razon}.`;
      return c
        ? `Jogue ${c}: nenhuma carta ganha esta jogada com clareza, e esta é a que melhor deixa você para o resto da mão.`
        : `${jugada(d, juego)}: é o que melhor deixa você para o resto da mão.`;
    }
  }
}

/** Frase do comentário quando a jogada feita custa algo em relação à sugerida. */
function fraseComentario(codigo: CodigoComentario, d: Datos): string {
  const c = carta(d);
  switch (codigo) {
    case 'puntos-regalados':
      return `Você deu ${puntos(d['puntos'])} a mais ao adversário: com ${c} perdia menos.`;
    case 'baza-perdida':
      return `Você perdeu uma vaza que ganhava com ${c}${
        Number(d['puntos']) > 0 ? ` (${puntos(d['puntos'])})` : ''
      }.`;
    case 'triunfo-gastado':
      return `Você gastou um trunfo: com ${c} ganhava a vaza do mesmo jeito e o guardava.`;
    case 'castigo-evitable':
      return `Você levou ${puntos(d['puntos'])} de castigo: com ${c} escapava.`;
    case 'escoba-perdida':
      return `Com ${c} você fazia escova.`;
    case 'captura-menor':
      return `Com ${c} você capturava ${cartas(d['n'])} a mais.`;
    case 'peor-simulada':
      return `Em ${d['peores']} de ${d['total']} distribuições possíveis das cartas que você não vê, a sua jogada sai pior que a que eu sugeria.`;
  }
}

// ── Leitura das jogadas dos adversários ──────────────────────────────────────

/**
 * A jogada de um adversário em terceira pessoa e, quando se pode dizer sem ver as cartas dele, o que
 * costuma querer dizer. Escritas como as leria quem olha a mesa: nunca afirmam que cartas ele tem.
 */
const ACCIONES_RIVAL: Readonly<Record<string, readonly [string, string?]>> = {
  pasar: ['passa', 'não pode ou não lhe convém ir além'],
  paso: ['passa', 'não pode ou não lhe convém ir além'],
  robar: ['compra'],
  robarMazo: ['compra do monte', 'o que está no descarte não lhe serve'],
  robarDescarte: ['compra do descarte', 'essa carta lhe serve para uma combinação'],
  robarMonton: ['leva o lixo', 'as cartas de cima lhe servem'],
  tomarPozo: ['leva o morto', 'as cartas de cima lhe servem'],
  descartar: ['descarta', 'é a carta que menos lhe serve'],
  descarte: ['descarta', 'é a carta que menos lhe serve'],
  pujar: ['dá lance', 'confia na sua mão'],
  apostar: ['aposta', 'confia na sua mão ou quer que pareça'],
  subir: ['aumenta', 'confia na sua mão ou quer que pareça'],
  igualar: ['paga', 'acha que pode ganhar, mas sem arriscar mais'],
  retirarse: ['desiste', 'não lhe compensa continuar com a sua mão'],
  pedir: ['pede carta', 'acha que ainda pode se aproximar mais sem estourar'],
  plantarse: ['para', 'prefere não arriscar estourar'],
  doblar: ['dobra', 'vê a sua jogada como muito boa'],
  separar: ['divide'],
  bajar: ['baixa as combinações', 'assim tira pontos da mão'],
  anadir: ['acrescenta a uma combinação', 'assim tira cartas da mão'],
  cerrar: ['bate', 'acha que já tem a mão ganha'],
  cantar: ['canta', 'soma os pontos do canto'],
  cantarTute: ['canta o tute'],
  cantarCapote: ['canta capote', 'acha que vai levar todas as vazas que restam'],
  cambiarSiete: ['troca o sete de trunfo', 'fica com a carta da vira, que vale mais'],
  cambiarMuestra: ['troca a vira', 'fica com a carta da vira, que vale mais'],
  jugarCiega: ['joga uma carta sem ver'],
  cambiar: ['troca cartas', 'busca melhorar a mão'],
  envidar: ['aposta', 'tem um bom jogo ou está blefando'],
  envido: ['canta envido', 'tem um bom envido ou está blefando'],
  realEnvido: ['canta real envido', 'tem um bom envido ou está blefando'],
  faltaEnvido: ['canta falta envido', 'tem um envido muito bom ou está blefando'],
  truco: ['canta truco', 'tem cartas altas ou está blefando'],
  trucar: ['canta truc', 'tem cartas altas ou está blefando'],
  quiero: ['diz «quero»', 'acha que pode ganhar'],
  noQuiero: ['diz «não quero»', 'não vê claro e prefere perder pouco'],
  ordago: ['lança um órdago', 'vai com tudo: ou tem um jogo muito bom ou é blefe'],
  mus: ['pede mus', 'quer trocar cartas para melhorar'],
  triunfo: ['escolhe o trunfo', 'será o naipe de que tem mais cartas'],
  elegir: ['escolhe'],
  contrato: ['escolhe o contrato', 'é o que melhor combina com a mão dele'],
  declarar: ['declara'],
  anunciar: ['anuncia'],
  aceptar: ['aceita', 'combina com a mão dele'],
  rehusar: ['recusa', 'não combina com a mão dele'],
  contro: ['diz contro', 'acha que o contrato não vai se cumprir'],
  redoblar: ['redobra', 'tem certeza de que vai cumprir'],
  recoger: ['captura'],
  construir: ['constrói', 'prepara-se para capturar na próxima vez'],
  atacar: ['ataca'],
  defender: ['defende-se'],
  tomar: ['leva as cartas', 'não pode ou não lhe compensa defender-se'],
  coger: ['pega'],
  devolver: ['devolve cartas'],
  desconfiar: ['diz «duvido!»', 'não acredita na jogada'],
  creer: ['acredita na jogada'],
  meVoy: ['sai', 'não lhe compensa continuar'],
  dar: ['dá cartas'],
  llamar: ['chama'],
  go: ['diz «go»', 'não pode jogar sem passar de 31'],
  gin: ['bate com gin', 'não lhe resta nenhuma carta solta'],
  dejar: ['deixa uma carta na mesa', 'não pode capturar nem construir nada que valha a pena'],
  echar: ['põe no crib', 'são as cartas que menos lhe servem'],
  marcar: ['marca'],
  vull: ['diz «vull»', 'acha que pode ganhar'],
  noVull: ['diz «no vull»', 'não vê claro e prefere perder pouco'],
  reservar: ['faz uma reserva'],
  whist: ['diz «whist»', 'acha que o contrato não vai se cumprir'],
};

/** Ações dos adversários que significam outra coisa num jogo concreto. */
const ACCIONES_RIVAL_JUEGO: Partial<
  Record<IdJuego, Readonly<Record<string, readonly [string, string?]>>>
> = {
  tomate: {
    tomarMuestra: ['pega a vira', 'é um trunfo alto'],
    jugar: ['joga a mão', 'acha que fará uma vaza'],
    tomarBaceta: ['pega a baceta'],
    dejarBaceta: ['deixa a baceta'],
  },
  pokerChino: {
    poner: ['coloca uma carta'],
    quitar: ['muda uma carta de fila'],
    confirmar: ['confirma as suas filas'],
  },
  giley: {
    subir: ['aposta', 'acha que a sua mão é boa'],
    igualar: ['paga a aposta'],
    retirarse: ['desiste', 'a sua mão não dá para continuar'],
    cambiar: ['descarta'],
  },
  eleusis: {
    jugar: ['joga uma carta'],
    sinJugada: ['diz «Não tenho jogada»', 'acha que nenhuma carta sua vale'],
    adivinar: ['tenta adivinhar a regra', 'restam-lhe poucas regras possíveis'],
  },
  tamalou: {
    cogerPozo: ['pega a carta do lixo', 'melhora a sua fila'],
    cantar: ['canta «Tamalou!»', 'acha que soma menos do que ninguém'],
    cambiar: ['fica com a comprada', 'melhora a sua fila'],
    intercambiar: ['troca uma carta com outro', 'livra-se de uma carta alta'],
    igualar: ['iguala', 'tinha uma carta do mesmo número'],
  },
  continental: {
    robarPozo: ['leva a carta do lixo', 'aproxima-o do contrato'],
    comprar: ['compra fora de vez', 'aproxima-o do contrato'],
    bajar: ['baixa', 'já tem o contrato'],
    colocar: ['coloca uma carta', 'tira pontos'],
    descartar: ['descarta', 'não lhe serve'],
  },
  ajedrez: {
    mover: ['move uma peça', 'procura material, ataque ou segurança para o rei'],
    ofrecerTablas: ['propõe empate'],
    aceptarTablas: ['aceita o empate', 'está pior'],
    rechazarTablas: ['recusa o empate', 'acha que ainda pode ganhar'],
  },
  backgammon: {
    tirar: ['lança os dados'],
    doblar: ['dobra', 'acha que vai à frente'],
    aceptar: ['aceita o dobro', 'acha que ainda pode ganhar'],
    rechazar: ['recusa o dobro', 'vê-se perdido'],
    mover: ['move as suas peças', 'procura fazer pontos e não deixar peças sozinhas'],
  },
  plakoto: {
    tirar: ['lança os dados'],
    mover: ['move as suas peças', 'procura prender as suas e não deixar peças sozinhas'],
  },
  fevga: {
    tirar: ['lança os dados'],
    mover: ['move as suas peças', 'procura fechar-lhe o caminho e adiantar-se na corrida'],
  },
  damas: { mover: ['move uma peça', 'procura capturar ou coroar'] },
  molino: {
    poner: ['coloca uma peça', 'procura um moinho ou fecha-lhe um'],
    mover: ['move uma peça', 'procura um moinho ou fecha-lhe um'],
    quitar: ['tira uma peça sua', 'era a que mais o incomodava'],
  },
  reversi: { poner: ['coloca uma peça', 'procura cantos e deixar-lhe poucas jogadas'] },
  poquerDados: {
    tirar: ['joga os dados', 'busca uma jogada melhor'],
    plantarse: ['para', 'a jogada já basta'],
  },
  dudo: {
    apostar: ['aposta', 'acha que há pelo menos esses'],
    dudar: ['duvida da aposta', 'acha que não há tantos'],
    calzar: ['diz que a aposta é exata', 'acha que há exatamente esses'],
  },
  farkle: {
    tirar: ['joga os dados', 'começa a sua vez'],
    seguir: ['continua jogando', 'acha que pode somar mais'],
    plantarse: ['para', 'não quer arriscar os pontos da vez'],
  },
  cerdo: {
    tirar: ['joga', 'acha que pode somar mais'],
    plantarse: ['para', 'não quer arriscar os pontos da vez'],
  },
  generala: {
    tirar: ['lança de novo', 'procura uma jogada melhor'],
    anotar: ['marca na sua folha', 'é o que mais lhe rende'],
  },
  domino: { poner: ['joga uma peça', 'livra-se de pontos ou fecha-lhe um número'] },
  matador: { poner: ['joga uma peça', 'livra-se de pontos ou deixa-lhe um número difícil'] },
  trenMexicano: { poner: ['joga uma peça', 'livra-se de pontos ou aumenta seu trem'] },
  garrafina: {
    salir: ['sai com um duplo'],
    poner: ['joga uma peça', 'livra-se de pontos ou aumenta seu braço'],
    cambiar: ['troca suas peças pelo monte', 'não podia começar seu braço'],
    quedarse: ['fica com suas peças'],
  },
  cuatroEnRaya: { soltar: ['solta uma peça', 'procura a linha dele ou fecha a sua'] },
  euchre: {
    pedir: ['pede que quem dá pegue a carta de cima', 'esse trunfo lhe convém'],
  },
  pesca: { pedir: ['pede cartas a outro jogador', 'busca completar um grupo'] },
  corazones: { pasar: ['passa', 'livra-se de uma carta perigosa ou difícil de jogar'] },
  burro: { pasar: ['passa', 'não lhe serve para juntar quatro iguais'] },
  burroBazas: {
    robar: ['compra até tirar uma carta do naipe', 'não tinha o naipe'],
    pasar: ['passa', 'não tem o naipe e o monte acabou'],
  },
};

/** «Adversário 1 joga o Ás de copas», «Adversário para (prefere…)». */
function jugadaRival(
  nombre: string,
  d: Datos,
  juego?: IdJuego,
): { frase: string; razon: string | null } {
  const { tipo, detalle } = tipoYDetalle(d);
  const c = carta(d);
  if (tipo === 'jugar' || tipo === 'jugarCarta') {
    return c
      ? { frase: `${nombre} joga ${c}`, razon: null }
      : { frase: `${nombre} decide jogar esta mão`, razon: 'confia nas suas cartas' };
  }
  const [verbo, razon] = (juego && ACCIONES_RIVAL_JUEGO[juego]?.[tipo]) ??
    ACCIONES_RIVAL[tipo] ?? [`faz «${palabras(tipo)}»`];
  // Passar uma carta (Copas, Burro) não é passar a vez.
  if ((tipo === 'pasar' || tipo === 'paso') && c) {
    return { frase: `${nombre} passa ${c}`, razon: razon ?? 'não quer ficar com ela' };
  }
  const entre = [c, detalle].filter(Boolean).join(', ');
  return { frase: `${nombre} ${verbo}${entre ? ` (${entre})` : ''}`, razon: razon ?? null };
}

/** Por que um adversário fez a sua jogada, com o nome visto pelo jogador. */
function fraseLectura(codigo: CodigoMotivo, d: Datos, nombre: string, juego?: IdJuego): string {
  const c = carta(d);
  switch (codigo) {
    case 'gana-baza-puntos':
      return `${nombre} joga ${c} para levar a vaza, que vale ${puntos(d['puntos'])}.`;
    case 'gana-baza':
      return `${nombre} joga ${c} para levar a vaza.`;
    case 'entrega-poco':
      return `${nombre} joga ${c}, que dá pouco: não lhe compensa brigar por esta vaza.`;
    case 'guarda-carta':
      return `${nombre} joga ${c} sem brigar pela vaza: prefere guardar as cartas para mais adiante.`;
    case 'opciones-baza':
      return `${nombre} joga ${c} para tentar levar a vaza.`;
    case 'arriesga-poco':
      return `${nombre} joga ${c}, que arrisca poucos pontos: a vaza está difícil.`;
    case 'evita-baza':
    case 'evita-baza-probable':
      return `${nombre} joga ${c} para não levar a vaza.`;
    case 'gana-sin-castigo':
      return `${nombre} leva a vaza com ${c}: não traz nenhum castigo.`;
    case 'escoba':
      return `${nombre} faz escova com ${c}: leva ${Number(d['n']) === 1 ? 'a carta' : `as ${cartas(d['n'])}`} da mesa.`;
    case 'captura-siete-oros':
      return `${nombre} leva o 7 de ouros com ${c}: vale um ponto sozinho.`;
    case 'captura':
      return `${nombre} captura ${cartas(d['n'])} com ${c}.`;
    case 'sin-captura':
      return `${nombre} deixa ${c} na mesa: não captura nada que valha a pena.`;
    case 'unica':
    case 'mejor-simulada':
    case 'mejor-media':
    case 'accion':
    case 'jugada': {
      const { frase, razon } = jugadaRival(nombre, d, juego);
      return razon ? `${frase}: ${razon}.` : `${frase}.`;
    }
  }
}

/**
 * Dicas das fases que muitos jogos compartilham. A chave é o nome da fase na vista do jogo; a fase
 * principal de cada jogo usa a sua dica própria (`CONSEJOS_JUEGO`).
 */
const CONSEJOS_FASE: Readonly<Record<string, string>> = {
  subasta:
    'Leilão: cada um diz quanto acha que pode ganhar com a sua mão. Conte suas cartas altas e seus trunfos possíveis antes de dar lance, e não peça mais do que pode cumprir: se não chegar, perde o que licitou.',
  pujar:
    'Leilão: cada um diz quanto acha que pode ganhar com a sua mão. Conte suas cartas altas e seus trunfos possíveis antes de dar lance, e não peça mais do que pode cumprir.',
  apuesta:
    'Aposta: diga quantas vazas acha que vai ganhar. Conte as cartas que ganham com certeza (ases, reis acompanhados, trunfos altos) e seja prudente com as duvidosas.',
  triunfo:
    'Escolha do trunfo: escolha o naipe de que você tem mais cartas e mais altas. Com muitos trunfos você controla as vazas.',
  contrato:
    'Contrato: escolha o que melhor combina com a sua mão. Com cartas baixas, os contratos de não levar vazas ou cartas; com cartas altas e longas, os de ganhar vazas.',
  descarte:
    'Descarte: livre-se das cartas que não formam nada nem vão formar, começando pelas que mais pontos lhe custam se ficarem na mão.',
  descartar:
    'Descarte: livre-se das cartas que não formam nada nem vão formar, começando pelas que mais pontos lhe custam se ficarem na mão.',
  cambio:
    'Troca de cartas: solte as cartas que não servem para ficar com um naipe forte ou com combinações. Pense também no que você dá ao adversário.',
  intercambio:
    'Troca: as cartas que você dá e recebe dependem da posição na mão anterior. Se devolver, dê as suas piores cartas.',
  pase: 'Passe: passe as cartas que mais podem prejudicá-lo (as altas do naipe perigoso) e fique com as baixas, que ajudam a não levar vazas.',
  robar:
    'Compra: pegue a carta do descarte só se ela formar ou aproximar você de uma combinação; senão, compre do monte e não dê pistas aos adversários.',
  bajar:
    'Baixar: baixe suas combinações quando elas aproximarem você de bater ou quando arriscar ficar com muitos pontos na mão.',
  enterrar:
    'Enterrar: guarde as cartas com pontos que não poderá defender e livre-se dos naipes curtos para poder cortar com trunfo.',
  eleccion:
    'Escolha: decida se joga a mão ou passa conforme quantas vazas pode ganhar com segurança.',
  decidir:
    'Decisão: entre na mão só se as suas cartas derem vazas garantidas; senão, passar sai mais barato.',
};

/** Dica da jogada principal de cada jogo com IA: o que se decide e o que levar em conta. */
const CONSEJOS_JUEGO: Readonly<Partial<Record<IdJuego, string>>> = {
  brisca:
    'Brisca: ganhe vazas com pontos (ases e três valem muito) e, se não puder ganhar, entregue cartas sem pontos. Guarde os trunfos para caçar as cartas grandes do adversário.',
  tute: 'Tute: ganhe vazas com ases e três e cante os quarenta ou os vinte assim que ganhar uma vaza. Com o monte acabado, siga o naipe e suba se puder.',
  guinote:
    'Guiñote: como na Brisca, busque as vazas com pontos e cante assim que ganhar uma vaza. No final, siga o naipe e suba: conte os trunfos que já saíram.',
  escoba:
    'Escova: some 15 com a sua carta e as da mesa. Busque a escova, os setes e os ouros, e não deixe na mesa somas que o adversário possa completar.',
  chinchon:
    'Chinchón: forme trincas e sequências do mesmo naipe. Descarte as cartas soltas altas e bata assim que lhe restar pouca pontuação solta.',
  sieteYMedia:
    'Sete e Meio: chegue perto de 7,5 sem estourar. As figuras valem meio ponto; pare quando o risco de estourar for maior que o que você ganha pedindo.',
  cinquillo:
    'Cinquillo: siga as sequências a partir dos cincos. Jogue primeiro as cartas que bloqueiam os adversários e guarde as que só você pode continuar.',
  cuatroSeises:
    'Quatro Seis: guarde os seis de que não precisa, porque bloqueiam os outros e cada passe deles é uma ficha a mais no fundo. Solte antes as cartas que abrem caminho para você.',
  pocha:
    'Pocha: acerte exatamente as vazas que pede. Conte as cartas que ganham com certeza e, uma vez cumprido, evite ganhar vazas a mais.',
  mus: 'Mus: cada lance (grande, pequena, pares e jogo) é apostado separadamente. Aposte nos lances em que a sua mão é boa e não tenha medo de passar nos outros.',
  corazones:
    'Copas: evite levar copas e a Dama de espadas. Solte cedo as cartas altas e fique sem um naipe para poder descartar o que lhe sobra.',
  burro:
    'Burro: junte quatro cartas iguais passando as que não servem. Quando alguém parar, pare rápido para não ser o último.',
  pinacle:
    'Pinacle: forme combinações e leve o lixo quando ele lhe formar algo bom. Não descarte cartas que sirvam ao próximo jogador.',
  butifarra:
    'Butifarra: quem escolhe o trunfo pode passá-lo ao parceiro. Nas vazas, os noves e os ases valem muito: garanta-os e jogue com a sua dupla.',
  truc: 'Truc: ganhe duas de três mãos. Aposte com boa mão, blefe às vezes e guarde a sua carta mais forte para a mão decisiva.',
  tomate:
    'Tomate: jogue só se espera fazer pelo menos uma vaza; com o Ás ou o Três de trunfo, jogue. A baceta para a mesa não arrisca nada.',
  julepe:
    'Julepe: jogue só se puder ganhar pelo menos duas vazas. Se entrar, conte os trunfos que saem e não fique com vazas de menos.',
  rummy500:
    'Rummy 500: baixe combinações para somar pontos e pegue do descarte quando puder usar a carta logo. As cartas que ficam na mão descontam.',
  remigio:
    'Remigio: forme combinações para ficar sem cartas. Compre do lixo só se servir e descarte o que menos aproxima você de bater.',
  tuteSubastado:
    'Tute Leiloado: dê lance conforme os seus ases, três e cantos possíveis. Se ganhar o leilão, escolha o trunfo do seu naipe mais longo e cante assim que puder.',
  cuatrola:
    'Cuatrola: quem ganha o leilão chama um parceiro com uma carta. Dê lance com força e, nas vazas, procure a sua dupla secreta.',
  mentiroso:
    'Duvido: diga a verdade quando puder e minta com prudência. Diga «duvido!» quando souber, pelas cartas que já viu, que não pode ser verdade.',
  ochoLoco:
    'Oito Maluco: jogue uma carta do mesmo naipe ou número. Guarde os oitos para quando não tiver outra jogada e mude para o naipe que mais tiver.',
  picas:
    'Spades: aposte as vazas que vai ganhar com o seu parceiro. As espadas são sempre trunfo; não saia com elas até terem sido quebradas.',
  blackjack:
    'Blackjack: chegue perto de 21 sem estourar. Repare na carta visível da banca: com 12 a 16 contra um 7 ou mais, costuma convir pedir.',
  ginRummy:
    'Gin Rummy: forme combinações e bata quando os seus pontos soltos forem poucos. Descarte cedo as cartas altas que não combinam.',
  holdem:
    "Texas Hold'em: jogue poucas mãos e fortes. Pague só quando o que pode ganhar compensar o que lhe custa, e desista sem medo.",
  culo: 'Presidente: livre-se das cartas jogando acima da mesa. Guarde os dois para cortar e abra com as suas cartas baixas.',
  canasta:
    'Canastra: forme canastras de sete cartas e leve o morto quando puder. Cuidado ao descartar cartas que sirvam ao adversário.',
  whist:
    'Whist: ganhe vazas com o seu parceiro. Saia do seu naipe longo, siga sempre o naipe e use os trunfos para cortar os naipes que lhe faltam.',
  sevens:
    'Sevens: siga as sequências a partir dos setes. Jogue as cartas que abrem os naipes que você tem e segure as que deixam os outros travados.',
  casino:
    'Cassino: capture cartas que somem ou igualem a sua. Busque as espadas, os ases e o 10 de ouros, e construa só se puder capturar depois.',
  durak:
    'Durak: defenda-se com cartas mais altas do mesmo naipe ou com trunfo. Ataque com as suas cartas baixas e guarde os trunfos altos para o final.',
  euchre:
    'Euchre: entre você e o seu parceiro é preciso ganhar três de cinco vazas. Os Valetes do trunfo são os mais altos: conte-os antes de pedir o trunfo.',
  bigTwo:
    'Big Two: livre-se das cartas jogando acima da mesa. Abra com as suas jogadas baixas e guarde os dois e as jogadas fortes.',
  escaleraCuarenta:
    'Escalera a Cuarenta: abra assim que somar 40 pontos em combinações, mesmo pegando o descarte. Depois baixe e acrescente à mesa tudo o que puder: quem bate desconta 10 e os outros pagam as suas cartas.',
  cribbage:
    'Cribbage: some 15, pares e sequências ao ir jogando. Guarde para a sua mão as cartas que combinam e não dê quinzes ao adversário.',
  belote:
    'Belote: ganhe vazas com o seu parceiro. O Valete e o nove do trunfo são os mais fortes: não os gaste sem necessidade.',
  schnapsen:
    'Schnapsen: chegue a 66 pontos. Cante o Rei e a Dama quando puder e feche o monte quando estiver perto de ganhar.',
  skat: 'Skat: o declarante joga sozinho contra dois. Dê lance conforme os seus Valetes e o seu naipe longo; os ases e os dez são os pontos.',
  ohHell:
    'Oh Hell: acerte exatamente as suas vazas. Conte o que ganha com certeza e, cumprido o contrato, livre-se das cartas que ganham.',
  spiteMalice:
    'Spite and Malice: esvazie o seu próprio monte. Jogue primeiro dele e use os reis como curinga para não dar passagem ao adversário.',
  bridge:
    'Bridge: com o seu parceiro você contrata um número de vazas. Conte os seus pontos de honras para dar lance e planeje como ganhar as vazas antes de jogar.',
  pesca:
    'Vai Pescar: peça aos adversários as cartas que lhe faltam para completar quadras. Lembre-se do que eles pediram.',
  kingsCorner:
    'Kings in the Corner: baixe em sequências de cores alternadas. Ponha os reis nos cantos e esvazie a mão antes dos outros.',
  bezique:
    'Bezique: declare combinações ao ganhar vazas. Guarde as cartas que formam bezique e os ases e dez para o final.',
  doppelkopf:
    'Doppelkopf: as Damas e os Valetes são trunfo. Descubra cedo quem é o seu parceiro e leve as vazas com raposas e dez.',
  tarot:
    'Tarô Francês: quem toma joga sozinho contra os demais. Os oudlers (o 1, o 21 e a Desculpa) baixam os pontos de que você precisa; proteja-os.',
  sueca: 'Sueca: ganhe vazas com o seu parceiro. Ases e setes valem muito: garanta-os e não os dê.',
  piquet:
    'Piquet: declare os seus pontos, sequências e grupos, e ganhe vazas. Descarte pensando nas combinações que pode formar.',
  jass: 'Jass: o Valete e o nove do trunfo são os mais altos. Ganhe vazas com o seu parceiro e declare as suas combinações.',
  klaverjas:
    'Klaverjas: o Valete e o nove do trunfo mandam. Se você escolhe o trunfo, a sua dupla tem que levar mais da metade dos pontos.',
  barbu:
    'Barbu: cada mão tem um contrato. Nos negativos evite as vazas ou as cartas que castigam; no de trunfo, ganhe todas as que puder.',
  fiveHundred:
    'Five Hundred: dê lance de um número de vazas com um trunfo. O curinga e os Valetes são as cartas mais fortes: conte-os antes de dar lance.',
  scopa:
    'Scopa: capture cartas que somem a sua carta. Busque a scopa, os setes (sobretudo o de ouros) e os ouros.',
  cirulla:
    'Cirulla: além do que soma a sua carta, você pode levar o que somar 15 com ela. Guarde os Ases para varrer uma mesa sem Ases, e não deixe na mesa cartas que somem 15 com algo.',
  tressette:
    'Tressette: os três, os dois e os ases são as cartas mais fortes. Ganhe vazas com o seu parceiro e avise-o dos seus naipes.',
  schafkopf:
    'Schafkopf: as Damas e os Valetes são trunfo. Se jogar, procure o seu parceiro com o Ás chamado e conte os pontos das vazas.',
  truco:
    'Truco: ganhe duas de três mãos. Cante envido com uma boa soma do mesmo naipe e cante truco quando tiver cartas altas ou quiser blefar.',
  preference:
    'Preferans: quem ganha o leilão joga sozinho. Dê lance conforme as suas vazas garantidas e defenda com cuidado se jogar contra.',
  cuarenta:
    'Cuarenta: capture a carta igual ou as que seguem em sequência. Busque as caídas e a limpa, e não deixe cartas fáceis para o adversário.',
  manilla:
    'Manilla: o 9 é a carta mais forte e vale 5. Saia com a manilla de um naipe que não seja trunfo e, quando a vaza já for do seu parceiro, carregue pontos nela. Contra os adversários é preciso superar e cortar; se ganha o seu parceiro, basta seguir o naipe.',
  tuteGanaPierde:
    'Tute Ganha-Perde: faça mais pontos que todos ou menos que todos, nunca no meio. Se for atrás do mínimo, carregue os seus Ases e Três nas vazas dos outros e não saia com um Rei; se tiver muitos pontos, mude e ganhe-as com pontos.',
  cuarentaYTres:
    'Quarenta e Três: troque a vira assim que puder, puxe trunfo se tiver muitos e saia com os Ases dos outros naipes para arranhar pontos. Sendo o último, leve as vazas com pontos.',
  burroBazas:
    'Burro de Bazas: acompanhe o que já saiu e jogue as suas cartas mais altas de cada naipe quando sair. Saia por um naipe que falte aos outros, para que comprem, e não fique sem um naipe do qual ainda restam cartas.',
  casitaRobada:
    'Casita Robada: leve as cartas do mesmo número e, se puder, roube a casinha maior. Cuidado com a carta que deixa em cima: se um adversário tiver outra igual, rouba a sua.',
  pishti:
    'Pishti: leve o monte com uma carta igual ou com um Valete. Se o monte tem uma só carta e você a iguala, faz pishti.',
  ecarte:
    'Écarté: ganhe três de cinco vazas. Troque cartas se a sua mão for fraca e guarde o Rei de trunfo.',
  sixtySix:
    'Sixty-Six: chegue a 66 pontos. Cante o Rei e a Dama quando puder e feche o monte quando estiver perto de ganhar.',
  tysiacha:
    'Mil: chegue a mil pontos. Cante os casamentos (Rei e Dama do mesmo naipe) para mudar o trunfo e somar.',
  sheepshead:
    'Sheepshead: as Damas e os Valetes são trunfo. Se pegar o blind, joga contra os demais com o seu parceiro secreto.',
  rentz:
    'Rentz: cada jogador escolhe contratos por turnos. Nos negativos evite o que castiga; no positivo e no dominó, seja o primeiro.',
  pokerCinco:
    'Pôquer de Cinco Cartas: troque as cartas que não formam a sua jogada e repare em quantas cada adversário troca; quem está servido costuma ter algo bom.',
  polignac:
    'Polignac: não leve os Valetes, sobretudo o de espadas. Sem o naipe, solte-os; anuncie o general só com as cartas mais altas de cada naipe.',
  boston:
    'Boston: peça com umas 5 vazas garantidas (o boston, trunfos altos, Ases) e apoie um pedido se tiver 3 ou 4. A independência, só com 8 quase feitas: falhar custa o prato e 10 fichas a cada um.',
  crapette:
    'Crapette: suba às bases tudo o que puder, jogue primeiro a sua crapette e carregue o adversário na crapette e no lixo dele. Esvazie casas para ter espaço e vire o monte só quando não houver nada melhor.',
  cuatroEnRaya:
    'Quatro em Linha: jogue pelo centro, tape as três em linha do adversário e repare na casa que deixa em cima da sua. A melhor jogada cria duas ameaças ao mesmo tempo.',
  domino:
    'Dominó: livre-se cedo das duplas e das peças pesadas, fique com números variados e repare no que cada um passa para travar o adversário e não o seu parceiro.',
  matador:
    'Matador: livre-se cedo das peças pesadas e guarde as matadoras para quando não tiver outra; um branco numa ponta só se cobre com uma matadora.',
  trenMexicano:
    'Trem mexicano: jogue no seu trem sempre que puder para não ter que abri-lo, livre-se cedo das peças pesadas e dos duplos que puder cobrir, e aproveite os trens abertos dos outros.',
  garrafina:
    'Garrafina: jogue no seu braço sempre que puder, livre-se cedo das peças pesadas e fique com peças que sigam seu braço; se seu vizinho passar, o braço livre dele dá outra saída.',
  poquerDados:
    'Pôquer de dados: guarde seu grupo mais alto e jogue de novo o resto. Se você não abre, pare assim que ganhar da melhor jogada da mesa; se abre, parar cedo com uma boa jogada deixa os outros com menos lances.',
  farkle:
    'Farkle: separe os 1, os 5 e as trincas; com muitos dados para jogar, às vezes vale separar só um 1. Com um ou dois dados, pare se já tiver algumas centenas, e lembre que para entrar são precisos 500 numa vez.',
  cerdo:
    'Porco: pare quando tiver uns 20 na vez (uns 15 com dois dados) e arrisque mais se estiver atrás. Se um rival estiver perto da meta, continue jogando, e na última rodada não pare até passar quem vai na frente.',
  dudo: 'Dudo: conte os seus dados do número e os seus ases, e espere um terço dos dados ocultos; duvide quando a aposta passa muito disso. Ao subir, aposte no número que você mais tem, e repare no que os outros apostam: costumam ter algo do que dizem.',
  generala:
    'General: guarde os dados do número que mais se repete e não risque cedo a general nem a quadra. Se tiver de riscar, comece pelos uns.',
  reversi:
    'Reversi: procure os cantos, evite as casas coladas a um canto livre e, no começo, mais do que peças procure ter muitas jogadas.',
  molino:
    'Trilha: ao colocar, ocupe os cruzamentos e deixe espaço para mover; procure dois moinhos que partilhem peças e tape os que o adversário tem meio feitos.',
  damas:
    'Damas: não deixe peças soltas, lembre-se de que capturar é obrigatório e que, menos nas russas, se escolhe a captura que leva mais peças; guarde os peões da sua última fila para o adversário não coroar.',
  backgammon:
    'Gamão: faça pontos seguidos na sua casa, não deixe peças sozinhas ao alcance do adversário e corra quando for à frente na corrida. Dobre com vantagem clara e aceite se lhe restar uma em cada quatro.',
  plakoto:
    'Plakoto: prenda as peças do adversário perto do ponto de saída dele, não deixe peças sozinhas ao seu alcance e não deixe a sua mãe sozinha no ponto 24 enquanto o adversário lá puder chegar.',
  fevga:
    'Fevga: leve cedo a sua primeira peça até ao quadrante de saída do adversário, ocupe pontos seguidos à frente das peças dele para o travar (sem chegar a seis se ele não tiver nenhuma à frente) e não fique para trás na corrida.',
  ajedrez:
    'Xadrez: ocupe o centro, desenvolva as peças menores e faça o roque cedo. Antes de mover, veja o que o adversário ameaça e não deixe peças sem defesa.',
  continental:
    'Continental: guarde os curingas, compre fora de vez só o que o aproxima do contrato e, quando outro já tiver baixado, livre-se das cartas altas que não lhe sirvam.',
  tamalou:
    'Tamalou: livre-se das cartas altas que conhece, use o 7 e o 8 para conhecer as suas e cante só quando tiver a certeza de somar menos do que ninguém.',
  omaha:
    'Omaha: o seu jogo usa exatamente duas das suas quatro cartas e três da mesa. Jogue cartas que trabalhem juntas e não confie num par: aqui as mãos vencedoras são mais altas.',
  pokerChino:
    'Pôquer Chinês: ponha a sua melhor mão de cinco cartas embaixo, a seguinte no meio e o que sobrar em cima, sem fazer falta: embaixo tem de valer mais que no meio, e no meio mais que em cima.',
  giley:
    'Giley: some os pontos de um mesmo naipe. Aposte com duas cartas do mesmo naipe, fique com o seu melhor naipe ao descartar e repare em quantas cartas troca cada rival.',
  eleusis:
    'Eleusis: repare no que as cartas da fila têm em comum com a anterior, jogue cartas que descartem regras e adivinhe quando lhe restarem poucas.',
  bourre:
    'Bourré: ganhe vazas para ficar com o pote. Se não tiver cartas boas, é melhor não entrar na mão.',
  tresillo:
    'Tresillo: quem ganha o leilão joga sozinho contra dois. As três cartas mais altas (espadilla, malilla e basto) decidem muitas vazas.',
  conquian:
    'Conquian: forme combinações com as cartas da mesa. Pegue uma carta só se puder baixá-la e não dê nada ao próximo.',
  twentyNine:
    'Twenty-Nine: o Valete e o nove são as cartas mais altas e as que mais pontuam. Dê lance pensando no seu parceiro e peça o trunfo quando a vaza tiver pontos.',
  handAndFoot:
    'Hand and Foot: jogue a mão para chegar logo ao pé, e termine livros de 7. Para bater, a sua dupla precisa de 2 livros limpos e 2 sujos.',
  briscolaChiamata:
    'Briscola Chiamata: dê lance com um naipe longo e chame uma carta que você não tem. Até sair a carta chamada ninguém sabe quem joga com quem: carregue pontos só quando souber que a vaza é do seu lado.',
  treintaYUno:
    'Trinta e Um: chegue perto de 31 com cartas do mesmo naipe. Pare quando a sua mão for boa e não espere demais.',
  rams: 'Rams: jogue a mão só se esperar fazer pelo menos uma vaza (um Ás, trunfos altos); senão, passe ou pegue a viúva. Cada vaza tira uma ficha, e jogar sem fazer nenhuma lhe dá cinco.',
};

/** O que se acrescenta à dica de um jogo quando uma variante de regras está ativa. */
const CONSEJOS_VARIANTE: readonly {
  readonly juego: IdJuego;
  readonly activa: (config: Record<string, unknown>) => boolean;
  readonly frase: string;
}[] = [
  {
    juego: 'domino',
    activa: (c) => c.puntuacion === 'ganaPierde',
    frase:
      'No Ganha-perde é ao contrário: livre-se das peças leves, guarde os duplos e as pesadas, e deixe números que você não possa cobrir para passar sem jogar.',
  },
  {
    juego: 'ochoLoco',
    activa: (c) => c.cartasEspeciales === true,
    frase:
      'Com as cartas especiais, guarde um Ás ou um 6 para devolver a obrigação, e use o 7 ou o Ás quando o próximo tiver poucas cartas.',
  },
];

/**
 * Dica de uma fase de um jogo, ou `null` se não houver. Com a configuração, a da jogada principal
 * acrescenta o que muda uma variante ativa.
 */
function consejoDe(juego: IdJuego, clave: string, config?: unknown): string | null {
  if (clave !== 'juego') return CONSEJOS_FASE[clave] ?? null;
  const base = CONSEJOS_JUEGO[juego] ?? null;
  if (base === null || typeof config !== 'object' || config === null) return base;
  const extras = CONSEJOS_VARIANTE.filter(
    (v) => v.juego === juego && v.activa(config as Record<string, unknown>),
  ).map((v) => v.frase);
  return [base, ...extras].join(' ');
}

/** A chave de dica de uma fase: a das fases comuns, ou a jogada principal. */
const claveConsejo = (fase: string) => (fase in CONSEJOS_FASE ? fase : 'juego');

export const ASISTENTE = {
  nombreAccion,
  fraseMotivo,
  fraseComentario,
  fraseLectura,
  consejoDe,
  claveConsejo,
  /** Os jogos com dica própria. */
  juegosConConsejo: Object.keys(CONSEJOS_JUEGO) as IdJuego[],
  opcion: 'Modo assistido',
  opcionDesc: 'Sugere a jogada, explica por quê e comenta as suas, para aprender a jogar.',
  activo: 'Assistido',
  activar: 'Ativar o modo assistido',
  desactivar: 'Desativar o modo assistido',
  pensando: 'Pensando numa sugestão…',
  sugerencia: 'Sugestão',
  verRegla: 'Regra',
  verReglaDe: (mensaje: string) => `Ver a regra: ${mensaje}`,
  guiaCompleta: 'Ver o guia completo',
  comentario: 'Sua jogada',
  lecturas: 'Os adversários',
  consejo: 'Dica',
  cerrar: 'Fechar',
};
