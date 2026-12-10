import type { Textos } from '../../textos';
import { conSigno, fichasConSigno, PALOS_ESPANOLES, plural, TU } from './comun';

/** «com rei» / «sozinho» para a Cuatrola. */
const modalidad = (m: 'rey' | 'solo') => (m === 'rey' ? 'com rei' : 'sozinho');

/** Português: Rummy 500, Gin Rummy, Blackjack, Spades, Oito Maluco, Cuatrola, Pirâmide, Truc, Butifarra, Mus e Pocha. */
export const JUEGOS7 = {
  rummy500: {
    puntos: (n: number) => (n === 1 || n === -1 ? `${n} ponto` : `${n} pontos`),
    objetivo: 'A 500',
    mano: (n: number) => `Mão ${n}`,
    detalle: (cartas: number, puntos: number) =>
      `${plural(cartas, 'carta', 'cartas')} · ${puntos} pts`,
    robarMazo: 'Comprar do monte',
    descarte: 'Descarte aberto',
    descarteVacio: 'Descarte vazio',
    cogerDesde: (carta: string, cuantas: number) =>
      cuantas === 1 ? `Pegar ${carta}` : `Pegar a partir de ${carta} (${cuantas} cartas)`,
    mesa: 'Combinações da mesa',
    sinCombinaciones: 'Ainda não há combinações na mesa',
    faseRobar: 'Compre do monte ou pegue do descarte',
    faseBajar: 'Baixe, acrescente ou descarte',
    usaObligada: (carta: string) => `Você tem que baixar ou acrescentar ${carta}`,
    noEncaja: 'Essa carta não encaixa nessa combinação',
    dondeAs: 'Onde vai o Ás?',
    arriba: 'Em cima (depois do K)',
    abajo: 'Embaixo (antes do 2)',
    bajar: 'Baixar',
    descartar: 'Descartar',
    limpiar: 'Limpar seleção',
    roba: (quien: string) => `${quien} compra do monte`,
    coge: (quien: string, n: number) =>
      n === 1 ? `${quien} pega a carta do descarte` : `${quien} pega ${n} cartas do descarte`,
    baja: (quien: string) => `${quien} baixa uma combinação`,
    anade: (quien: string, carta: string) => `${quien} acrescenta ${carta}`,
    descarta: (quien: string, carta: string) => `${quien} descarta ${carta}`,
    finMano: (n: number) => `Fim da mão ${n}`,
    sinMazo: 'O monte acabou',
    cierra: (quien: string) => `${quien} bateu`,
    bajado: 'Baixado',
    enMano: 'Na mão',
    manoCol: 'Mão',
    total: 'Total',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos',
  },

  ginRummy: {
    marcador: (puntos: number, manos: number) =>
      `${puntos} pontos · ${plural(manos, 'mão', 'mãos')}`,
    fasePrimera: 'Pegue a carta do descarte ou passe',
    faseRobarMazo: 'Compre uma carta do monte',
    pasar: 'Passar',
    gin: 'Gin!',
    pasa: (quien: string) => `${quien} passa`,
    coge: (quien: string, carta: string) => `${quien} pega ${carta} do descarte`,
    cogidas: 'Pegou do descarte:',
    nula: 'Mão nula: o monte acabou e ninguém soma',
    titular: (
      tipo: 'gin' | 'cierre' | 'undercut',
      cierra: string,
      gana: string,
      puntos: number,
    ) => {
      if (tipo === 'gin') {
        return cierra === TU
          ? `Gin! Você ganha ${puntos} pontos`
          : `Gin de ${cierra}! Ganha ${puntos} pontos`;
      }
      if (tipo === 'cierre') return `${cierra} bate e ganha ${puntos} pontos`;
      return gana === TU
        ? `Undercut! Você ganha ${puntos} pontos`
        : `Undercut de ${gana}! Ganha ${puntos} pontos`;
    },
    sueltos: 'Soltos',
    colocadas: 'Encaixadas nas combinações do adversário',
    colocaN: (n: number) => (n === 1 ? 'Encaixa 1 carta' : `Encaixa ${n} cartas`),
    marcadorFinal: 'Placar final',
    colPuntos: 'Pontos',
    colManos: 'Mãos',
    colPartida: 'Partida',
    colTotal: 'Total',
    doble: '(dobro)',
  },

  blackjack: {
    banca: 'Banca',
    mano: (n: number, total: number) => `Mão ${n} de ${total}`,
    fichas: (n: number) => plural(n, 'ficha', 'fichas'),
    apuesta: (n: number) => `aposta ${n}`,
    blanda: (n: number) => `${n - 10}/${n}`,
    doblada: 'dobrada',
    leToca: (quien: string) => `Vez de ${quien}`,
    tuApuesta: 'Sua vez: quantas fichas você aposta?',
    tuTurno: 'Sua vez: peça carta ou pare',
    pedir: 'Pedir',
    plantarse: 'Parar',
    doblar: 'Dobrar',
    separar: 'Dividir',
    finMano: (n: number) => `Fim da mão ${n}`,
    siguienteMano: 'Próxima mão',
    jugadorCol: 'Jogador',
    manosCol: 'Mãos',
    ganaCol: 'Ganha',
    fichasCol: 'Fichas',
    resultado: {
      gana: 'ganha',
      blackjack: 'blackjack!',
      empata: 'empata',
      pierde: 'perde',
      pasa: 'estoura',
    },
    clasificacion: 'Fichas',
  },

  picas: {
    rivalN: (n: number) => `Adversário ${n}`,
    nil: 'Nil',
    detalle: (apuesta: number | null, bazas: number) =>
      apuesta === null
        ? `${bazas} vazas`
        : apuesta === 0
          ? `Nil · ${bazas}`
          : `${apuesta} / ${bazas}`,
    contrato: (lado: string, contrato: number, bazas: number) => `${lado} ${bazas} de ${contrato}`,
    puntos: (lado: string, puntos: number, sacos: number) =>
      `${lado}: ${puntos} (${plural(sacos, 'saco', 'sacos')})`,
    rotas: 'Espadas quebradas',
    apostar: 'Quantas vazas você fará?',
    apostarNota: 'Nil: não fazer nenhuma (±100). Seu parceiro soma sua aposta à dele.',
    esperando: 'Esperando as apostas…',
    yaApostaron: 'Apostas',
    sinApostar: '—',
    apuesta: (n: number) => (n === 0 ? 'Nil' : String(n)),
    finMano: (n: number) => `Fim da mão ${n}`,
    siguienteMano: 'Próxima mão',
    jugadorCol: 'Jogador',
    apuestaCol: 'Aposta',
    bazasCol: 'Vazas',
    parejaCol: 'Dupla',
    contratoCol: 'Contrato',
    manoCol: 'Mão',
    sacosCol: 'Sacos',
    totalCol: 'Total',
    penalizacion: (lado: string) => `${lado}: 10 sacos, −100`,
    finPartida: 'Ganha a primeira dupla que chegar a 500 pontos.',
    clasificacion: 'Pontos',
  },

  ochoLoco: {
    rivalN: (n: number) => `Adversário ${n}`,
    cartas: (n: number) => plural(n, 'carta', 'cartas'),
    puntos: (n: number) => plural(n, 'ponto', 'pontos'),
    mazo: (n: number) => (n === 1 ? '1 carta no monte' : `${n} cartas no monte`),
    toca: (palo: string) => `Vale: ${palo}`,
    eligePalo: 'Escolha o próximo naipe',
    robar: 'Comprar',
    pasar: 'Passar',
    leToca: (quien: string) => `Vez de ${quien}`,
    tuTurno: 'Sua vez: jogue uma carta do mesmo naipe ou número, ou um 8',
    tuTurnoRobar: 'Você não tem nenhuma carta que combine: compre uma',
    tuRobada: 'Você pode jogar a carta que comprou ou passar',
    robadaNoCasa: 'A carta que você comprou não combina: passe',
    nadaQueRobar: 'Não resta nada para comprar: passe',
    jugo: (carta: string, palo: string | null) => (palo === null ? carta : `${carta} → ${palo}`),
    robo: 'Compra',
    roboN: (n: number) => `Compra ${n}`,
    paso: 'Passa',
    castigo: (numero: number, robar: number) =>
      `Jogue ${numero === 1 ? 'um Ás' : `um ${numero}`} ou compre ${robar}`,
    trasNueve: 'Depois do 9 você não tem carta para jogar: compre uma e perde a vez',
    sentido: (s: 1 | -1) => (s === 1 ? 'Sentido: ↻ o de sempre' : 'Sentido: ↺ ao contrário'),
    finMano: (n: number) => `Fim da mão ${n}`,
    siguienteMano: 'Próxima mão',
    ganaMano: (quien: string, puntos: number) =>
      `${quien} ganha a mão: ${plural(puntos, 'ponto', 'pontos')}`,
    bloqueada: 'Mão travada: ninguém podia jogar nem comprar',
    empate: 'Empate com menos pontos: ninguém marca nada',
    jugadorCol: 'Jogador',
    enManoCol: 'Na mão',
    ganaCol: 'Ganha',
    totalCol: 'Total',
    clasificacion: 'Pontos',
  },

  cuatrola: {
    rivalN: (n: number) => `Adversário ${n}`,
    triunfo: 'Trunfo',
    sinTriunfo: 'a escolher',
    palo: (palo: string) => PALOS_ESPANOLES[palo] ?? palo,
    mano: (n: number, total: number) => `Mão ${n} de ${total}`,
    fichas: (n: number) => fichasConSigno(n),
    numero: (n: number) => conSigno(n),
    modalidad,
    conRey: 'Com rei',
    solo: 'Sozinho',
    paso: 'Passo',
    sinPuja: 'Sem lances',
    juega: (quien: string, m: 'rey' | 'solo') => `${quien} joga ${modalidad(m)}`,
    llama: (carta: string) => `Chama o ${carta}`,
    companero: (quien: string) => `Parceiro: ${quien}`,
    eresCompanero: 'Você é o parceiro',
    bazasBando: (jugador: number, defensores: number) => `Vazas ${jugador} – ${defensores}`,
    subasta: 'Leilão',
    tuTurno: (m: 'rey' | 'solo' | null) =>
      m === null ? 'Ninguém deu lance: você joga?' : 'Já se joga com rei: sobe para sozinho?',
    eligeTriunfo: 'Você ganhou o leilão: escolha o trunfo',
    eligeLlamada: 'Escolha o rei que chama',
    detalle: (dicho: 'rey' | 'solo' | 'paso' | null, fichas: number) => {
      const saldo = fichasConSigno(fichas);
      return dicho === 'paso'
        ? `passa · ${saldo}`
        : dicho === null
          ? saldo
          : `${modalidad(dicho)} · ${saldo}`;
    },
    detalleBazas: (papel: string, bazas: number, fichas: number) =>
      `${papel}${plural(bazas, 'vaza', 'vazas')} · ${conSigno(fichas)}`,
    papelJugador: 'joga · ',
    papelCompanero: 'parceiro · ',
    pasa: (quien: string) => `${quien} passa`,
    pujaAviso: (quien: string, m: 'rey' | 'solo') => `${quien} dá lance ${modalidad(m)}`,
    eligio: (quien: string, palo: string, carta: string | null) =>
      `${quien === TU ? 'Trunfo' : `${quien}: trunfo`} ${palo}${carta === null ? '' : `, chama o ${carta}`}`,
    descubre: (quien: string) => (quien === TU ? 'Você é o parceiro!' : `${quien} é o parceiro`),
    todosPasaron: 'Todos passaram: distribui-se de novo',
    finMano: (n: number) => (n === 1 ? 'Fim da primeira mão' : `Fim da mão ${n}`),
    resultado: (quien: string, gana: boolean, bola: boolean) =>
      `${quien} ${gana ? 'ganha' : 'perde'}${bola ? ' com bola' : ''}`,
    bazasMano: (jugador: number, defensores: number) =>
      `Vazas: jogador ${jugador} · defensores ${defensores}`,
    jugadorCol: 'Jogador',
    cambioCol: 'Mão',
    fichasCol: 'Fichas',
    clasificacion: 'Fichas',
    siguienteMano: 'Próxima mão',
  },

  piramide: {
    sinLimite: 'Passadas sem limite',
  },

  truc: {
    piedras: 'Pedras',
    marcador: (nuestras: number, suyas: number) => `${nuestras} – ${suyas} (a 12)`,
    cames: (nuestras: number, suyas: number) => `Cames ${nuestras} – ${suyas}`,
    camesTitulo: 'Cames',
    valeMano: (n: number) => `A mão vale ${n}`,
    pendiente: (que: string) => `${que} sem resposta`,
    envit: 'Envit',
    torne: 'Torne',
    falta: 'Falta',
    trucs: ['Truc', 'Retruc', 'Quatre val', 'Joc fora'] as readonly string[],
    nivelesEnvit: ['', 'Envit', 'Torne', 'Falta'] as readonly string[],
    vull: 'Vull',
    noVull: 'No vull',
    meVoy: "Me'n vaig",
    parda: 'Vaza empatada',
    envitQuerido: (valor: number) => `Envit aceito (${valor})`,
    envitNoQuerido: 'Envit recusado',
    puntosEnvit: (quien: string, puntos: number) => `${quien} ${puntos}`,
    bazas: (nuestras: number, suyas: number, pardas: number) =>
      pardas > 0
        ? `Vazas ${nuestras} – ${suyas} · ${plural(pardas, 'empatada', 'empatadas')}`
        : `Vazas ${nuestras} – ${suyas}`,
    detalleEnvit: (puntos: number) => `envit ${puntos}`,
    /** O que um jogador diz. `quien` é «Você» para o próprio. */
    dice: (quien: string, que: string) =>
      quien === TU ? `Você diz «${que}»` : `${quien}: «${que}»`,
    seVa: (quien: string) => `${quien} sai da mão`,
    finMano: (n: number) => (n === 1 ? 'Fim da primeira mão' : `Fim da mão ${n}`),
    concepto: 'Item',
    filaEnvit: 'Envit',
    filaTruc: 'Truc',
    totalMano: 'Total da mão',
    piedrasCame: 'Pedras da came',
    sinEnvit: 'Ninguém envidou.',
    envitResumen: (nivel: string, querido: boolean, gana: string) =>
      querido ? `${nivel} aceito · ganha: ${gana}` : `${nivel} recusado · recebe: ${gana}`,
    trucResumen: (nivel: string | null, gana: string) =>
      `${nivel ?? 'Sem truc'} · ganha a mão: ${gana}`,
    seFueResumen: (quien: string, gana: string) => `${quien} saiu da mão · recebe: ${gana}`,
    cameCerrada: (quien: string) => `Came fechada · ganha: ${quien}`,
    siguienteMano: 'Próxima mão',
  },

  butifarra: {
    marcador: (nuestros: number, suyos: number, objetivo: number) =>
      `${nuestros} – ${suyos} (a ${objetivo})`,
    puntos: 'Pontos',
    triunfo: 'Trunfo',
    sinTriunfo: 'Butifarra',
    palo: (palo: string) => PALOS_ESPANOLES[palo] ?? palo,
    elige: (quien: string, delegada: boolean) =>
      delegada ? `escolheu ${quien} (delegada)` : `escolheu ${quien}`,
    eligiendo: (quien: string) =>
      quien === TU ? 'Sua vez de escolher' : `${quien} escolhe o trunfo`,
    reparte: (quien: string) => (quien === TU ? 'Você dá as cartas' : `${quien} dá as cartas`),
    multiplicador: (n: number) => `×${n}`,
    eligeTitulo: 'Escolha o trunfo',
    butifarra: 'Butifarra',
    delegar: 'Delegar',
    contros: ['Contro', 'Recontro', 'Sant Vicenç'] as readonly string[],
    paso: 'Passo',
    /** O que um jogador anuncia. `quien` é «Você» para o próprio. */
    eligio: (quien: string, triunfo: string | null) =>
      triunfo === null ? `${quien} joga butifarra` : `${quien} escolhe ${triunfo}`,
    delego: (quien: string) => (quien === TU ? 'Você delega ao seu parceiro' : `${quien} delega`),
    dijo: (quien: string, contro: string) =>
      quien === TU ? `Você diz ${contro.toLowerCase()}` : `${quien}: «${contro}»`,
    paso_: (quien: string) => `${quien} passa`,
    finMano: (n: number) => (n === 1 ? 'Fim da primeira mão' : `Fim da mão ${n}`),
    concepto: 'Item',
    cartas: 'Pontos de cartas',
    bazas: 'Vazas',
    totalMano: 'Total da mão',
    anotados: 'Marca',
    totalPartida: 'Total da partida',
    empate36: 'Empate em 36: ninguém marca.',
    siguienteMano: 'Próxima mão',
  },

  mus: {
    nosotros: 'Sua dupla',
    ellos: 'Adversários',
    /** As duplas dentro de uma frase. */
    nosotrosEn: 'sua dupla',
    ellosEn: 'os adversários',
    marcador: (nuestras: number, suyas: number, puntos: number) =>
      `${nuestras} – ${suyas} (a ${puntos})`,
    juegos: (nuestros: number, suyos: number) => `Jogos ${nuestros} – ${suyos}`,
    juegosLista: (valores: readonly number[]) => `Jogos ${valores.join(' – ')}`,
    mano: 'Mão',
    lances: { grande: 'Grande', chica: 'Pequena', pares: 'Pares', juego: 'Jogo', punto: 'Ponto' },
    faseMus: 'Mus ou corta?',
    faseDescarte: 'Descartes',
    pideMus: 'Mus',
    corta: 'Corta',
    descarta: (n: number) => `Descarta ${n}`,
    paso: 'Passo',
    envida: (n: number) => `Aposta ${n}`,
    sube: (n: number) => `Sobe ${n}`,
    ordago: 'Órdago!',
    quiero: 'Quero',
    noQuiero: 'Não quero',
    botonMus: 'Mus',
    botonCortar: 'Corto',
    botonDescartar: (n: number) => (n === 0 ? 'Escolha cartas' : `Descartar ${n}`),
    eligeDescarte: 'Toque nas cartas que quer trocar',
    botonEnvidar: (n: number) => `Aposto ${n}`,
    botonSubir: (n: number) => `Subo ${n}`,
    botonOrdago: 'Órdago',
    botonPaso: 'Passo',
    estadoLance: {
      paso: 'Em passe',
      querido: (n: number) => `${n} aceitas`,
      noQuerido: (n: number, quien: string) =>
        quien === TU ? `Não quis: ${n} para você` : `Não quis: ${n} para ${quien}`,
      ordago: 'Órdago aceito',
      sinApuesta: (quien: string) => (quien === TU ? 'Só você' : `Só ${quien}`),
      noSeJuega: 'Ninguém tem',
    },
    envite: (quien: string, n: number) =>
      quien === TU ? `Aposta sua: ${n}` : `Aposta de ${quien}: ${n}`,
    enviteOrdago: (quien: string) => (quien === TU ? 'Órdago seu' : `Órdago de ${quien}`),
    seRetira: 'Desiste',
    tienen: (quienes: string) => `Têm: ${quienes}`,
    nadie: 'ninguém',
    dice: (quien: string, que: string) => (quien === TU ? `Você diz: ${que}` : `${quien}: ${que}`),
    conteo: (n: number) => `Contagem da mão ${n}`,
    porOrdago: (lance: string) => `A mão terminou com um órdago em ${lance}.`,
    lance: 'Lance',
    gana: 'Ganha',
    ganaJuego: (quien: string) =>
      quien === 'Sua dupla' ? 'Sua dupla ganha o jogo!' : 'Os adversários ganham o jogo',
    ganaJuegoJugador: (quien: string) =>
      quien === TU ? 'Você ganha o jogo!' : `${quien} ganha o jogo`,
    siguienteMano: 'Próxima mão',
    total: 'Total',
    clasificacion: 'Jogos ganhos',
  },

  pocha: {
    rivalN: (n: number) => `Adversário ${n}`,
    mano: (n: number, total: number, cartas: number) =>
      `Mão ${n} de ${total} · ${plural(cartas, 'carta', 'cartas')}`,
    detalle: (apuesta: number | null, bazas: number, puntos: number) =>
      apuesta === null ? `${puntos} pts` : `aposta ${apuesta} · vazas ${bazas} · ${puntos} pts`,
    apuestaTitulo: 'Quantas vazas você fará?',
    apostar: (n: number) => plural(n, 'vaza', 'vazas'),
    noPuedes: (n: number) => `Você dá as cartas: não pode apostar ${n}`,
    apuesta: (quien: string, n: number) => `${quien} aposta ${plural(n, 'vaza', 'vazas')}`,
    apostando: 'Apostas',
    sumaApuestas: (suma: number, cartas: number) => `Apostadas ${suma} de ${cartas}`,
    reparte: 'dá as cartas',
    finMano: (n: number, total: number) => `Fim da mão ${n} de ${total}`,
    jugador: 'Jogador',
    apuestaCol: 'Aposta',
    bazasCol: 'Vazas',
    puntosCol: 'Mão',
    totalCol: 'Total',
    acierto: 'Acerta',
    fallo: 'Erra',
    puntos: (n: number) => (n > 0 ? `+${n}` : `${n}`),
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos',
    ejemplo: 'Aposta / vazas feitas → pontos',
  },
} satisfies Pick<
  Textos,
  | 'rummy500'
  | 'ginRummy'
  | 'blackjack'
  | 'picas'
  | 'ochoLoco'
  | 'cuatrola'
  | 'piramide'
  | 'truc'
  | 'butifarra'
  | 'mus'
  | 'pocha'
>;
