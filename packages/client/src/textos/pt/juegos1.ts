import type { Textos } from '../../textos';
import { conSigno, fichasConSigno, PALOS_ESPANOLES, plural, TU } from './comun';

/** Português: Brisca, Tute, Escova, Chinchón, Guiñote, Remigio, Julepe, Tute Leiloado, Duvido, Spite and Malice e Oh Hell. */
export const JUEGOS1 = {
  brisca: {
    tu: TU,
    rival: 'Adversário',
    rivalN: (n: number) => `Adversário ${n}`,
    companero: 'Parceiro',
    triunfo: 'Trunfo',
    muestra: 'Vira',
    enMazo: (n: number) => (n === 1 ? '1 carta no monte' : `${n} cartas no monte`),
    tuTurno: 'Sua vez',
    turnoDe: (quien: string) => `Vez de ${quien}`,
    pensando: 'Pensando…',
    bazas: (n: number) => plural(n, 'vaza', 'vazas'),
    ganaBaza: (quien: string) => `${quien} ganha a vaza`,
    cambiarMuestra: (carta: string) => `Trocar a vira pelo seu ${carta}`,
    mesa: 'Mesa',
    manosGanadas: (manos: readonly number[]) => `Mãos: ${manos.join(' – ')}`,
    finMano: (puntos: readonly number[]) => `Fim da mão: ${puntos.join(' a ')}`,
    alReves: 'Ao contrário: ganha quem leva menos',
    aCiegas: 'Às cegas',
    cartaCiega: (n: number) => `Jogar a carta ${n} sem ver`,
    nosotros: 'Sua dupla',
    ellos: 'Adversários',
    senas: 'Sinais',
    senasNinguna: 'nenhum',
    senasSinTriunfo: 'sem trunfo',
    cartaSena: { 1: 'Ás', 3: 'Três', 12: 'Rei', 11: 'Cavalo', 10: 'Valete' } as Record<
      number,
      string
    >,
    senasTitulo: 'O que seu parceiro diz com sinais',
  },

  tute: {
    cantar: (puntos: number, palo: string) => `Cantar ${puntos} em ${palo}`,
    cantarTute: 'Cantar o tute',
    cambiarSiete: (carta: string) => `Trocar a vira pelo seu ${carta}`,
    canta: (quien: string, puntos: number, palo: string) => `${quien} canta ${puntos} em ${palo}`,
    tuteGana: (quien: string) => `Tute! ${quien} ganha a mão`,
    cantes: 'Cantos',
    cante: (quien: string, puntos: number, palo: string) => `${quien}: ${puntos} em ${palo}`,
    cartaTriunfo: 'Carta de trunfo',
    pinte: 'Carta de trunfo da mesa',
    cambiarPinte: (carta: string) => `Trocar a carta de trunfo da mesa pelo seu ${carta}`,
    cantarCapote: 'Capote!',
    capoteDe: (quien: string) => `${quien} canta capote`,
    capoteHecho: (quien: string) => `Capote feito! ${quien} ganha a mão`,
    capoteFallido: (quien: string) => `Capote falhado. ${quien} ganha a mão`,
  },

  escoba: {
    mesa: 'Mesa',
    recoger: 'Capturar',
    dejar: 'Deixar na mesa',
    cancelar: 'Cancelar',
    suma: (n: number) => `${n} / 15`,
    elegirCaptura: 'O que você quer fazer com esta carta?',
    recogerCartas: (n: number) => (n === 1 ? 'Capturar 1 carta' : `Capturar ${n} cartas`),
    escobaDe: (quien: string) => (quien === TU ? 'Escova!' : `Escova de ${quien}!`),
    recoge: (quien: string, n: number) => `${quien} captura ${n} cartas`,
    montonCartas: (n: number) => plural(n, 'carta', 'cartas'),
    montonEscobas: (n: number) => plural(n, 'escova', 'escovas'),
    puntos: (puntos: readonly number[], meta: number) =>
      `Pontos: ${puntos.join(' – ')} (a ${meta})`,
    finMano: 'Fim da mão',
    siguienteMano: 'Próxima mão',
    concepto: 'Item',
    escobas: 'Escovas',
    cartas: 'Mais cartas',
    oros: 'Mais ouros',
    sieteOros: '7 de ouros',
    sietes: 'Mais setes',
    premio: (n: number) => `${n} (prêmio)`,
    totalMano: 'Total da mão',
    totalPartida: 'Total da partida',
  },

  chinchon: {
    mazo: 'Monte',
    descarte: 'Descarte',
    robarMazo: 'Comprar do monte',
    robarDescarte: (carta: string) => `Comprar do descarte: ${carta}`,
    faseRobar: 'Compre uma carta do monte ou do descarte',
    faseDescartar: 'Descarte uma carta ou bata',
    descartar: 'Descartar',
    cerrar: 'Bater',
    ordenar: 'Ordenar',
    porCombinaciones: 'Por combinações',
    porPalo: 'Por naipe',
    porValor: 'Por valor',
    sueltas: (n: number) => (n === 0 ? 'Tudo combinado' : `Soltas: ${n} pontos`),
    puntos: (n: number) => `${n} pontos`,
    eliminado: 'Eliminado',
    robaDe: (quien: string, desde: 'mazo' | 'descarte') =>
      `${quien} compra do ${desde === 'mazo' ? 'monte' : 'descarte'}`,
    descarta: (quien: string, carta: string) => `${quien} descarta ${carta}`,
    finMano: 'Fim da mão',
    cierra: (quien: string) => `${quien} bateu`,
    chinchon: (quien: string) => (quien === TU ? 'Chinchón!' : `Chinchón de ${quien}!`),
    puntosMano: 'Mão',
    total: 'Total',
    quedaEliminado: 'Fica eliminado',
    colocadas: 'Encaixadas',
    seReengancha: (n: number) => `Reentra com ${n} pontos`,
    siguienteMano: 'Próxima mão',
    clasificacion: 'Classificação',
  },

  guinote: {
    marcador: (nuestros: number, suyos: number, meta: number) =>
      `${nuestros} – ${suyos} (a ${meta})`,
    puntos: 'Pontos',
    arrastre: 'Arrastre',
    arrastreDesc: 'O monte acabou: é preciso seguir o naipe e superar.',
    canta: (quien: string, puntos: number, palo: string) => `${quien} canta ${puntos} em ${palo}`,
    finMano: (n: number) => (n === 1 ? 'Fim da primeira mão' : `Fim da mão ${n}`),
    concepto: 'Item',
    bazas: 'Vazas',
    cantes: 'Cantos',
    ultimas: '10 da última',
    totalMano: 'Total da mão',
    totalPartida: 'Total da partida',
    deVueltas: (meta: number) => `Ninguém chega a ${meta}: joga-se outra rodada.`,
    siguienteMano: 'Próxima mão',
    tusTantos: (tantos: number, meta: number) => `Seus pontos: ${tantos} (a ${meta})`,
    tuteGanaPartida: (quien: string) =>
      quien === TU ? 'Tute! Você ganha a partida' : `Tute! ${quien} ganha a partida`,
    manoCol: 'Mão',
    totalCol: 'Total',
    clasificacion: 'Classificação por pontos',
  },

  remigio: {
    puntos: (n: number) => plural(n, 'ponto', 'pontos'),
    limite: 'Eliminado ao passar de 100',
    mano: (n: number) => `Mão ${n}`,
    detalle: (cartas: number, puntos: number) =>
      `${plural(cartas, 'carta', 'cartas')} · ${puntos} pts`,
    robarMazo: 'Comprar do monte',
    robarMonton: (carta: string) => `Comprar do lixo (${carta})`,
    montonVacio: 'Lixo vazio',
    verMonton: (n: number) => `Ver o lixo (${n})`,
    montonTitulo: 'Cartas do lixo',
    cerrarPanel: 'Fechar',
    faseRobar: 'Compre do monte ou do lixo',
    faseBajar: 'Escolha cartas para baixar, ou uma para descartar',
    faseDescartarDiez: 'Escolha a carta que solta: descarte-a ou, se as outras combinam, bata',
    cerrar: 'Bater',
    sinLigar: (n: number) => `Soltas: ${n}`,
    cierraDiez: (quien: string) => `${quien} bate`,
    jugadas: {
      normal: 'com as dez combinadas',
      color: 'com cor',
      escalera: 'com sequência de dez',
      escaleraColor: 'com sequência de cor',
    },
    cierreDiez: (quien: string, jugada: string, conComodines: boolean, multiplicador: number) =>
      `${quien} bateu ${jugada}, ${conComodines ? 'com curingas' : 'sem curingas'}: ${
        multiplicador === 1 ? 'os outros pagam o seu' : `os outros pagam ×${multiplicador}`
      }`,
    sinLigarCol: 'Soltas',
    bajar: 'Baixar',
    descartar: 'Descartar',
    limpiar: 'Limpar seleção',
    cancelar: 'Cancelar',
    eligeForma: 'Como você quer baixá-las?',
    noEncaja: 'Essas cartas não encaixam nessa combinação.',
    antesBaja: 'Para acrescentar à mesa, primeiro você tem que baixar uma combinação sua.',
    grupoDe: (numero: string, n: number) => `Grupo de ${numero} (${n} cartas)`,
    escaleraDe: (desde: string, hasta: string, palo: string) =>
      `Sequência de ${palo} do ${desde} ao ${hasta}`,
    ordenar: 'Ordenar',
    porPalo: 'Por naipe',
    porNumero: 'Por número',
    propias: 'Suas combinações',
    de: (quien: string) => `De ${quien}`,
    sinCombinaciones: 'Nenhuma ainda',
    roba: (quien: string) => `${quien} compra do monte`,
    robaMonton: (quien: string, carta: string) => `${quien} compra ${carta} do lixo`,
    baja: (quien: string) => `${quien} baixa uma combinação`,
    anade: (quien: string) => `${quien} acrescenta uma carta`,
    cambia: (quien: string) => `${quien} troca um curinga`,
    descarta: (quien: string, carta: string) => `${quien} descarta ${carta}`,
    finMano: (n: number) => (n === 1 ? 'Fim da primeira mão' : `Fim da mão ${n}`),
    cierra: (quien: string) => `${quien} bateu`,
    remigio: (quien: string) =>
      quien === TU
        ? 'Remigio! Você bateu de uma vez: os outros pagam o dobro'
        : `Remigio de ${quien}! Os outros pagam o dobro`,
    anulada: 'Ninguém conseguiu bater: a mão é anulada e ninguém soma',
    jugador: 'Jogador',
    lesQueda: 'Sobrou',
    manoCol: 'Mão',
    totalCol: 'Total',
    eliminado: 'eliminado',
    clasificacion: 'Pontos',
    siguienteMano: 'Próxima mão',
  },

  tomate: {
    plato: (n: number) => `Pote: ${n}`,
    aCiegas: 'Você só vê a vira: vai pegá-la?',
    tomoMuestra: 'Pego a vira',
    tomaMuestra: (quien: string) => (quien === TU ? 'Você pega a vira' : `${quien} pega a vira`),
    marcaMuestra: (quien: string) =>
      quien === TU
        ? 'Você pegou a vira: precisa de 2 vazas'
        : `${quien} pegou a vira: precisa de 2 vazas`,
    sueltaUna: 'Você pegou a vira: toque na carta que larga',
    bacetaPregunta: 'Só um joga: vai pegar a baceta?',
    tomoBaceta: 'Pego a baceta',
    noLaTomo: 'Não pego',
    tomaBaceta: (quien: string) => (quien === TU ? 'Você pega a baceta' : `${quien} pega a baceta`),
    dejaBaceta: (quien: string) =>
      quien === TU ? 'Você não pega a baceta' : `${quien} não pega a baceta`,
    marcaBaceta: (quien: string) =>
      quien === TU ? 'Você joga com a baceta' : `${quien} joga com a baceta`,
    detalle: (
      juega: boolean | null,
      baceta: boolean,
      bazas: number,
      fichas: number,
      eliminado: boolean,
    ) =>
      eliminado
        ? 'eliminado'
        : juega === false
          ? `passa · ${fichas}`
          : juega === null
            ? `${fichas} fichas`
            : `${baceta ? 'baceta' : 'joga'} · ${bazas === 1 ? '1 vaza' : `${bazas} vazas`} · ${fichas}`,
    nadieJuega: 'Ninguém joga: o pote fica para a mão seguinte',
    sinBaceta: (quien: string, n: number) =>
      quien === TU
        ? `Ninguém pega a baceta: você leva o pote (${n})`
        : `Ninguém pega a baceta: ${quien} leva o pote (${n})`,
    platoMano: (n: number, baza: number) => `Pote de ${n}: cada vaza vale ${baza}`,
    tomateCol: 'Tomate',
    bacetaCelda: 'baceta',
  },

  julepe: {
    rivalN: (n: number) => `Adversário ${n}`,
    triunfo: 'Trunfo',
    bote: (n: number) => `Pote: ${n}`,
    mano: (n: number, total: number) => `Mão ${n} de ${total}`,
    fichas: (n: number) => plural(n, 'ficha', 'fichas'),
    juego: 'Jogo',
    paso: 'Passo',
    obligado: 'Você é obrigado a jogar',
    laBailo: 'Eu danço',
    miro: 'Olho minhas cartas',
    aCiegas: 'Você só vê a vira: vai dançar?',
    laBaila: (quien: string) => `${quien} dança`,
    mira: (quien: string) => (quien === TU ? 'Você olha suas cartas' : `${quien} olha suas cartas`),
    marcaBailada: (quien: string) => `${quien} dança (recebe o dobro)`,
    marcaDefiende: (quien: string) => `${quien} defende o pote`,
    defiendeDescarte: 'Você defende o pote: solte uma carta',
    noRobas: 'Você tem 6 cartas: solte uma e não compre',
    soltar: 'Soltar esta',
    eligeUna: 'Toque na carta que solta',
    decidir: 'Você joga a mão?',
    marcaCambio: 'Toque nas cartas que quer trocar',
    cambiar: (n: number) => (n === 0 ? 'Não troco' : `Trocar ${n}`),
    mazo: (n: number) => (n === 1 ? 'Resta 1 carta no monte' : `Restam ${n} cartas no monte`),
    detalle: (
      juega: boolean | null,
      bazas: number,
      fichas: number,
      cambios: number | null,
      eliminado: boolean,
    ) =>
      eliminado
        ? 'eliminado'
        : juega === false
          ? `passa · ${fichas}`
          : juega === null
            ? `${fichas} fichas`
            : cambios !== null && bazas === 0
              ? `joga · trocou ${cambios} · ${fichas}`
              : `joga · ${plural(bazas, 'vaza', 'vazas')} · ${fichas}`,
    juega: (quien: string) => (quien === TU ? 'Você joga a mão' : `${quien} joga`),
    pasa: (quien: string) => `${quien} passa`,
    cambia: (quien: string, n: number) =>
      n === 0
        ? quien === TU
          ? 'Você não troca nenhuma carta'
          : `${quien} não troca`
        : `${quien} troca ${n}`,
    nadieJuega: (quien: string) => `Ninguém joga: o pote é de ${quien}`,
    finMano: (n: number) => (n === 1 ? 'Fim da primeira mão' : `Fim da mão ${n}`),
    jugador: 'Jogador',
    bazasCol: 'Vazas',
    cobraCol: 'Recebe',
    julepeCol: 'Julepe',
    fichasCol: 'Fichas',
    pasoCelda: 'passou',
    eliminado: 'eliminado',
    boteMano: (n: number, baza: number) => `Pote de ${n}: cada vaza vale ${baza}`,
    clasificacion: 'Fichas',
    siguienteMano: 'Próxima mão',
  },

  tuteSubastado: {
    rivalN: (n: number) => `Adversário ${n}`,
    triunfo: 'Trunfo',
    sinTriunfo: 'a escolher',
    palo: (palo: string) => PALOS_ESPANOLES[palo] ?? palo,
    mano: (n: number, total: number) => `Mão ${n} de ${total}`,
    numero: (n: number) => conSigno(n),
    fichas: (n: number) => fichasConSigno(n),
    puja: (puntos: number, quien: string) => `Lance: ${puntos} (${quien})`,
    sinPuja: 'Sem lances',
    lleva: (lleva: number, puja: number) => `Licitante: ${lleva} de ${puja}`,
    subasta: 'Leilão',
    tuTurno: (puja: number | null) =>
      puja === null ? 'Ninguém deu lance: quanto você dá?' : `O lance está em ${puja}: você sobe?`,
    paso: 'Passo',
    eligeTriunfo: 'Você ganhou o leilão: escolha o trunfo',
    detalle: (dicho: number | 'paso' | null, fichas: number) => {
      const saldo = fichasConSigno(fichas);
      return dicho === 'paso'
        ? `passa · ${saldo}`
        : dicho === null
          ? saldo
          : `lance ${dicho} · ${saldo}`;
    },
    detalleBazas: (pujador: boolean, bazas: number, fichas: number) =>
      `${pujador ? 'licitante · ' : ''}${plural(bazas, 'vaza', 'vazas')} · ${conSigno(fichas)}`,
    pasa: (quien: string) => `${quien} passa`,
    puja2: (quien: string, puntos: number) => `${quien} dá ${puntos}`,
    gana: (quien: string, puntos: number) => `${quien} ganha o leilão com ${puntos}`,
    eligio: (quien: string, palo: string) =>
      quien === TU ? `Trunfo: ${palo}` : `${quien} escolhe ${palo} de trunfo`,
    todosPasaron: 'Todos passaram: distribui-se de novo',
    finMano: (n: number) => (n === 1 ? 'Fim da primeira mão' : `Fim da mão ${n}`),
    cumple: (quien: string, puja: number) => `${quien} cumpre os ${puja}`,
    falla: (quien: string, puja: number) => `${quien} não chega aos ${puja}`,
    tuteDe: (quien: string) => (quien === TU ? 'Você canta o tute!' : `Tute de ${quien}!`),
    puntosMano: (pujador: number, defensores: number) =>
      `Licitante ${pujador} · defensores ${defensores}`,
    jugador: 'Jogador',
    cambioCol: 'Mão',
    fichasCol: 'Fichas',
    clasificacion: 'Fichas',
    siguienteMano: 'Próxima mão',
  },

  mentiroso: {
    rivalN: (n: number) => `Adversário ${n}`,
    /** O nome do valor, no singular ou plural: «Ás», «2 dois», «3 damas»… */
    valor: (v: number, cuantas: number) => {
      const nombres: Record<number, [string, string]> = {
        1: ['Ás', 'Ases'],
        2: ['dois', 'dois'],
        3: ['três', 'três'],
        4: ['quatro', 'quatros'],
        5: ['cinco', 'cincos'],
        6: ['seis', 'seis'],
        7: ['sete', 'setes'],
        8: ['oito', 'oitos'],
        9: ['nove', 'noves'],
        10: ['dez', 'dez'],
        11: ['valete', 'valetes'],
        12: ['dama', 'damas'],
        13: ['rei', 'reis'],
      };
      return nombres[v]![cuantas === 1 ? 0 : 1];
    },
    toca: (valor: string) => `Agora: ${valor}`,
    cartas: (n: number) => plural(n, 'carta', 'cartas'),
    monton: (n: number) => (n === 1 ? '1 carta no monte' : `${n} cartas no monte`),
    bajada: (quien: string, n: number, valor: string) => `${quien}: ${n} ${valor}`,
    leToca: (quien: string) => `Vez de ${quien}`,
    tuTurno: (valor: string) => `Sua vez: marque de 1 a 4 cartas e baixe-as como ${valor}`,
    ultimaBajada: (quien: string) => `${quien} ficou sem cartas: você acredita?`,
    bajar: (n: number) => (n === 0 ? 'Baixar' : `Baixar ${n}`),
    desconfiar: 'Duvido!',
    creer: 'Acredito',
    pillado: (quien: string) => (quien === TU ? 'Pegaram você!' : `${quien} mentia!`),
    eraVerdad: (quien: string) => `${quien} dizia a verdade`,
    seLleva: (quien: string, n: number) =>
      `${quien} leva o monte (${plural(n, 'carta', 'cartas')})`,
    sinCartas: (quien: string) => `${quien} ficou sem cartas`,
    quedan: 'Cartas que restam',
  },

  spite: {
    enMano: (n: number) => (n === 1 ? '1 carta na mão' : `${n} cartas na mão`),
    mazo: 'Monte',
    escalera: (n: number, valor: number) =>
      valor === 0 ? `Pilha ${n}, livre` : `Pilha ${n}, vai no ${valor}`,
    va: (valor: number) => `${valor}`,
    completas: (n: number) =>
      n === 0 ? 'Nenhuma pilha completa' : `${n} cartas em pilhas completas`,
    turnoDe: (quien: string) => `Vez de ${quien}`,
    elige: 'Sua vez: toque numa carta da mão, do seu monte ou de um descarte',
    destino: 'Agora toque na pilha onde a joga',
    destinoMano: 'Agora toque numa pilha, ou num dos seus descartes para terminar',
    pasar: 'Passar',
    pasa: (quien: string) => `${quien} passa`,
    descarta: (quien: string, carta: string) => `${quien} descarta ${carta.toLowerCase()}`,
    juega: (quien: string, carta: string, monton: boolean) =>
      `${quien} joga ${carta.toLowerCase()}${monton ? ' do seu monte' : ''}`,
    clasificacion: 'Cartas que restam no monte',
  },

  ohHell: {
    rivalN: (n: number) => `Adversário ${n}`,
    triunfo: (palo: string) =>
      `Trunfo: ${({ picas: '♠ espadas', corazones: '♥ copas', diamantes: '♦ ouros', treboles: '♣ paus' } as Record<string, string>)[palo]}`,
    mano: (n: number, total: number, cartas: number) =>
      `Mão ${n} de ${total} · ${plural(cartas, 'carta', 'cartas')}`,
    detalle: (apuesta: number | null, bazas: number, puntos: number) =>
      apuesta === null ? `${puntos} pts` : `aposta ${apuesta} · vazas ${bazas} · ${puntos} pts`,
    apuestaTitulo: 'Quantas vazas você fará?',
    noPuedes: (n: number) => `Você dá as cartas: não pode apostar ${n}`,
    apuesta: (quien: string, n: number) => `${quien} aposta ${plural(n, 'vaza', 'vazas')}`,
    sumaApuestas: (suma: number, cartas: number) => `Apostadas ${suma} de ${cartas}`,
    reparte: (quien: string) => (quien === TU ? 'Você dá as cartas' : `${quien} dá as cartas`),
    finMano: (n: number, total: number) => `Fim da mão ${n} de ${total}`,
    jugador: 'Jogador',
    apuestaCol: 'Aposta',
    bazasCol: 'Vazas',
    puntosCol: 'Mão',
    totalCol: 'Total',
    acierto: 'Acerta',
    fallo: 'Erra',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos',
  },
} satisfies Pick<
  Textos,
  | 'brisca'
  | 'tute'
  | 'escoba'
  | 'chinchon'
  | 'guinote'
  | 'remigio'
  | 'julepe'
  | 'tomate'
  | 'tuteSubastado'
  | 'mentiroso'
  | 'spite'
  | 'ohHell'
>;
