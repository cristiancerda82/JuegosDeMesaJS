import type { Textos } from '../../textos';
import { PALOS_FRANCESES, PALOS_FRANCESES_SIMBOLO, plural, TU } from './comun';

const SIMBOLO: Readonly<Record<string, string>> = {
  picas: '♠',
  corazones: '♥',
  diamantes: '♦',
  treboles: '♣',
};

/** Português: Skat, Schnapsen, Belote, Cribbage, Big Two, Euchre, Durak, Cassino e Sevens. */
export const JUEGOS2 = {
  skat: {
    solista: 'Solista',
    reparte: 'Dá as cartas',
    puntosPartida: (n: number) => `${n} pts`,
    juego: (juego: string) =>
      (({ ...PALOS_FRANCESES_SIMBOLO, grand: 'Grand', nulo: 'Nulo' }) as Record<string, string>)[
        juego
      ]!,
    subasta: (pujador: string, escucha: string, valor: number, tramo: number) =>
      tramo === 3
        ? `Ninguém deu lance: ${pujador} pode jogar com 18`
        : `${pujador} dá lance a ${escucha === TU ? 'você' : escucha}${valor > 0 ? ` · vai em ${valor}` : ''}`,
    eligiendo: (quien: string, puja: number) =>
      `${quien === TU ? 'Você é o solista' : `${quien} é o solista`} com ${puja}`,
    juegaSolista: (quien: string, juego: string, mano: boolean, anuncio: string, puja: number) => {
      const extras = [
        mano ? 'de mão' : '',
        anuncio === 'ninguno'
          ? ''
          : (
              {
                schneider: 'schneider anunciado',
                schwarz: 'schwarz anunciado',
                ouvert: 'ouvert',
              } as Record<string, string>
            )[anuncio]!,
      ].filter((x) => x !== '');
      return `${quien} joga ${juego}${extras.length > 0 ? ` (${extras.join(', ')})` : ''} · lance ${puja}`;
    },
    bandos: (solista: number, defensores: number) =>
      `Solista ${solista} · Defensores ${defensores}`,
    cartasDe: (quien: string) => `Cartas de ${quien}:`,
    tuSkat: 'Seu Skat:',
    elSkat: 'Skat:',
    jugarCon: (n: number) => `Jogo com ${n}`,
    si: (valor: number) => `Sim, ${valor}`,
    paso: 'Passo',
    cogerSkat: 'Pegar o Skat',
    deMano: 'Jogar de mão',
    anuncio: 'Anúncio',
    nombreAnuncio: (a: string) =>
      (
        ({
          ninguno: 'Sem anúncio',
          schneider: 'Schneider',
          schwarz: 'Schwarz',
          ouvert: 'Ouvert',
        }) as Record<string, string>
      )[a]!,
    nuloOuvert: 'Nulo ouvert',
    descartate: 'Descarte 2 cartas: toque numa e depois na mesa',
    puja: (quien: string, valor: number) => `${quien} dá ${valor}`,
    acepta: (quien: string, valor: number) => `${quien} aceita ${valor}`,
    pasa: (quien: string) => `${quien} passa`,
    cogeSkat: (quien: string) => `${quien} pega o Skat`,
    seDescarta: (quien: string) => `${quien} descarta`,
    declara: (quien: string, juego: string, mano: boolean, anuncio: string) =>
      `${quien} joga ${juego}${mano ? ' de mão' : ''}${anuncio === 'ninguno' ? '' : ` (${anuncio})`}`,
    finMano: (n: number) => `Fim da mão ${n}`,
    puntosCartas: 'Pontos do solista',
    multiplicador: 'Multiplicador',
    conSin: (con: boolean, n: number) => `${con ? 'com' : 'sem'} ${n}`,
    bazasSolista: 'Vazas do solista',
    valor: 'Valor',
    resultado: (quien: string, gana: boolean, pasado: boolean, delta: number) =>
      `${quien} ${gana ? 'ganha' : 'perde'}${pasado ? ' (passou do lance)' : ''}: ${delta > 0 ? '+' : ''}${delta}`,
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos da partida',
  },

  schnapsen: {
    reparte: 'Dá as cartas',
    puntosYBazas: (puntos: number, bazas: number) =>
      `${puntos} pontos · ${plural(bazas, 'vaza', 'vazas')}`,
    triunfo: (palo: string) => `Trunfo: ${PALOS_FRANCESES[palo]}`,
    cerrado: 'Fechado',
    cerradoPor: (quien: string) => `${quien} fechou o monte`,
    marcador: (mios: number, suyos: number) => `Partida: ${mios} a ${suyos} (a 7)`,
    cambiar: 'Trocar o Valete',
    cambiarNueve: 'Trocar o 9',
    cerrar: 'Fechar',
    cantar: (puntos: number, palo: string) => `Cantar ${puntos} ${SIMBOLO[palo]}`,
    cambiaNueve: (quien: string) => `${quien} troca o 9 pela carta virada`,
    cambia: (quien: string) => `${quien} troca o Valete pela carta virada`,
    canta: (quien: string, puntos: number, palo: string) =>
      `${quien} canta ${puntos} em ${PALOS_FRANCESES[palo]}`,
    cierra: (quien: string) => `${quien} fecha o monte`,
    finMano: (n: number) => `Fim da mão ${n}`,
    gana: (quien: string, motivo: '66' | 'ultima' | 'cierre', cerro: string | null) => {
      const gana = `${quien} ganha`;
      if (motivo === '66') return `${gana}: chegou a 66${cerro ? ' com o monte fechado' : ''}`;
      if (motivo === 'ultima') return `${gana}: ninguém chegou a 66 e fez a última vaza`;
      return `${gana}: ${cerro} fechou o monte e não chegou a 66`;
    },
    puntosCol: 'Pontos',
    bazasCol: 'Vazas',
    partidaCol: 'Partida',
    totalCol: 'Total',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos de partida (a 7)',
  },

  belote: {
    reparte: 'Dá as cartas',
    tomo: 'Escolheu o trunfo',
    cartaVuelta: 'Carta virada',
    sinTriunfo: 'Escolhendo o trunfo',
    triunfo: (palo: string) => `Trunfo: ${PALOS_FRANCESES[palo]}`,
    paloCorto: (palo: string) => PALOS_FRANCESES_SIMBOLO[palo]!,
    elige: (quien: string) => `${quien} escolhe`,
    pareja: (lado: string, bazas: number, puntos: number) =>
      `${lado}: ${bazas} em vazas · ${puntos} de 501`,
    tomar: 'Pego',
    paso: 'Passo',
    toma: (quien: string) => `${quien} pega a carta virada`,
    nombra: (quien: string, palo: string) => `${quien} nomeia ${palo}`,
    pasa: (quien: string) => `${quien} passa`,
    anuncia: (quien: string, tipo: 'belote' | 'rebelote') =>
      `${quien} diz «${tipo === 'belote' ? 'Belote' : 'Rebelote'}»`,
    finMano: (n: number) => `Fim da mão ${n}`,
    eligio: (quien: string, palo: string) => `${quien} escolheu: ${palo}`,
    dentro: 'Dentro! Quem escolheu o trunfo fez menos pontos e os adversários marcam 162',
    capot: (lado: string) => `Capot! ${lado} fazem as 8 vazas e marcam 252`,
    parejaCol: 'Dupla',
    cartasCol: 'Cartas',
    ultimasCol: 'Última',
    beloteCol: 'Belote',
    manoCol: 'Mão',
    totalCol: 'Total',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos (a 501)',
  },

  cribbage: {
    mesa: 'Mesa',
    cartas: (n: number) => plural(n, 'carta', 'cartas'),
    reparte: 'Dá as cartas',
    crib: 'Crib',
    cribDe: (quien: string) => (quien === TU ? 'Seu crib' : `Crib de ${quien}`),
    starter: 'Starter',
    cuenta: (n: number) => `Conta: ${n}`,
    alCrib: 'Ao crib',
    go: 'Go',
    echa: 'Ponha 2 cartas no crib',
    tuTurno: 'Sua vez: jogue uma carta',
    sinCarta: 'Nenhuma cabe: diga «Go»',
    puntos: (n: number) => plural(n, 'ponto', 'pontos'),
    motivos: {
      quince: '15',
      treintaYUno: '31',
      pareja: 'par',
      trio: 'trinca',
      poker: 'quadra',
      escalera: 'sequência',
      go: 'go',
      ultima: 'última carta',
      talones: 'Valete do starter',
    } as Record<string, string>,
    anota: (quien: string, motivos: string, n: number) => `${quien} soma ${n} (${motivos})`,
    juega: (quien: string, carta: string) => `${quien} joga ${carta}`,
    dice: (quien: string) => `${quien} diz go`,
    echaAviso: (quien: string) => `${quien} põe no crib`,
    finMano: (n: number) => `Contagem da mão ${n}`,
    manoDe: (quien: string) => (quien === TU ? 'Sua mão' : `Mão de ${quien}`),
    quinces: 'Quinzes',
    parejas: 'Pares',
    escaleras: 'Sequências',
    color: 'Cor',
    nobs: 'Nobs',
    total: 'Total',
    juegoCartas: 'Ao jogar as cartas',
    totales: 'Totais',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos (a 121)',
  },

  bigTwo: {
    mesa: 'Mesa',
    cartas: (n: number) => plural(n, 'carta', 'cartas'),
    puntos: (n: number) => plural(n, 'ponto', 'pontos'),
    pasa: 'Passa',
    tipos: {
      suelta: 'Avulsa',
      pareja: 'Par',
      trio: 'Trinca',
      escalera: 'Sequência',
      color: 'Flush',
      full: 'Full house',
      poker: 'Quadra',
      escaleraColor: 'Straight flush',
    } as Record<string, string>,
    deQuien: (tipo: string, quien: string) => `${tipo} de ${quien === TU ? 'você' : quien}`,
    mesaVacia: 'Mesa vazia: sai quem tem a vez',
    jugar: 'Jogar',
    paso: 'Passo',
    tuSalidaTres: 'Você sai: sua jogada tem que levar o 3♦',
    tuSalida: 'Você sai: jogue o que quiser',
    tuTurno: 'Supere a jogada da mesa ou passe',
    juega: (quien: string, tipo: string) => `${quien} joga: ${tipo.toLowerCase()}`,
    pasaAviso: (quien: string) => `${quien} passa`,
    finMano: (n: number) => `Fim da mão ${n}`,
    ganaMano: (quien: string) => (quien === TU ? 'Você ficou sem cartas!' : `${quien} ganha a mão`),
    quedan: 'Restam',
    puntosMano: 'Pontos',
    totalPartida: 'Total',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos (menos é melhor)',
  },

  euchre: {
    reparte: 'Dá as cartas',
    deja: 'Fica de fora',
    cartaVuelta: 'Carta virada',
    sinTriunfo: 'Escolhendo o trunfo',
    triunfo: (palo: string) => `Trunfo: ${PALOS_FRANCESES[palo]}`,
    paloCorto: (palo: string) => PALOS_FRANCESES_SIMBOLO[palo]!,
    elige: (quien: string, solo: boolean) => `${quien} escolhe${solo ? ' (sozinho)' : ''}`,
    pareja: (lado: string, bazas: number, puntos: number) =>
      `${lado}: ${plural(bazas, 'vaza', 'vazas')} · ${puntos} de 10`,
    bazasDe: (n: number) => plural(n, 'vaza', 'vazas'),
    pedir: 'Pedir',
    pedirSolo: 'Pedir sozinho',
    soloSufijo: 'sozinho',
    paso: 'Passo',
    tuPrimera: 'Sua vez: você pede a carta virada?',
    tuSegunda: 'Sua vez: nomeie um naipe ou passe',
    tuDescarte: 'Descarte uma carta',
    pide: (quien: string, solo: boolean) =>
      `${quien} pede o trunfo${solo ? ' e joga sozinho' : ''}`,
    nombra: (quien: string, palo: string, solo: boolean) =>
      `${quien} nomeia ${palo}${solo ? ' e joga sozinho' : ''}`,
    pasa: (quien: string) => `${quien} passa`,
    seDescarta: (quien: string) => `${quien} descarta`,
    finMano: (n: number) => `Fim da mão ${n}`,
    eligio: (quien: string, palo: string, solo: boolean) =>
      `${quien} escolheu: ${palo}${solo ? ', sozinho' : ''}`,
    euchre: 'Euchre! Quem escolheu o trunfo não chegou a 3 vazas',
    parejaCol: 'Dupla',
    bazasCol: 'Vazas',
    manoCol: 'Mão',
    totalCol: 'Total',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos (a 10)',
  },

  durak: {
    mesa: 'Mesa',
    cartas: (n: number) => plural(n, 'carta', 'cartas'),
    ataca: 'Ataca',
    defiende: 'Defende',
    salido: 'Saiu',
    triunfo: (palo: string) => `Trunfo: ${PALOS_FRANCESES[palo]}`,
    enMazo: (n: number) => (n === 1 ? 'Resta 1 carta no monte' : `Restam ${n} cartas no monte`),
    descarte: (n: number) => `Descarte: ${n}`,
    tomar: 'Eu levo',
    paso: 'Passo',
    tuAtaque: 'Você ataca: jogue uma carta',
    tuDefensa: 'Você defende: vença a carta ou leve-as',
    echar: 'Você pode jogar outra carta do mesmo número',
    hasSalido: 'Você saiu! Já está a salvo',
    ataque: (quien: string, carta: string) => `${quien} ataca com ${carta}`,
    defensa: (quien: string, carta: string) => `${quien} vence com ${carta}`,
    seLasLleva: (quien: string) => `${quien} leva as cartas`,
    pasa: (quien: string) => `${quien} passa`,
    esDurak: (quien: string) => (quien === TU ? 'Você é o durak!' : `${quien} é o durak`),
    sinDurak: 'Empate: ninguém é o durak',
    ordenSalida: 'Ordem de saída',
  },

  casino: {
    mesa: 'Mesa',
    recogidas: (n: number) => (n === 1 ? '1 carta capturada' : `${n} cartas capturadas`),
    barridas: (n: number) => plural(n, 'varrida', 'varridas'),
    cartas: (n: number) => plural(n, 'carta', 'cartas'),
    puntos: (n: number) => plural(n, 'ponto', 'pontos'),
    construccion: (valor: number) => `Construção de ${valor}`,
    multiple: 'múltipla',
    de: (quien: string) => (quien === TU ? 'sua' : `de ${quien}`),
    tuTurno: 'Sua vez: toque numa carta',
    recoger: (n: number) => `Capturar (${plural(n, 'carta', 'cartas')})`,
    construir: (valor: number) => `Construir ${valor}`,
    subir: (valor: number) => `Subir para ${valor}`,
    hacerMultiple: (valor: number) => `Fazer múltipla de ${valor}`,
    dejar: 'Deixar na mesa',
    recoge: (quien: string, n: number) => `${quien} captura ${plural(n, 'carta', 'cartas')}`,
    barrida: (quien: string) => (quien === TU ? 'Varrida!' : `Varrida de ${quien}!`),
    construye: (quien: string, valor: number) => `${quien} constrói ${valor}`,
    deja: (quien: string, carta: string) => `${quien} deixa ${carta}`,
    finMano: (n: number) => `Fim da mão ${n}`,
    conceptoCartas: 'Mais cartas',
    conceptoPicas: 'Mais espadas',
    bigCasino: '10♦ (Big Casino)',
    littleCasino: '2♠ (Little Casino)',
    ases: 'Ases',
    barridasConcepto: 'Varridas',
    totalMano: 'Mão',
    totalPartida: 'Total',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos (a 21)',
  },

  sevens: {
    mesa: 'Mesa',
    paso: 'Passo',
    cartas: (n: number) => plural(n, 'carta', 'cartas'),
    puntos: (n: number) => plural(n, 'ponto', 'pontos'),
    juega: (quien: string, carta: string) => `${quien} joga ${carta}`,
    pasa: (quien: string) => `${quien} passa`,
    tuTurno: 'Sua vez: jogue uma carta',
    sinJugada: 'Você não tem jogada: passe',
    salida: 'Sai o 7 de ouros',
    finMano: (n: number) => `Fim da mão ${n}`,
    ganaMano: (quien: string) => (quien === TU ? 'Você ficou sem cartas!' : `${quien} ganha a mão`),
    quedan: 'Restam',
    totalPartida: 'Total',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos (menos é melhor)',
  },
} satisfies Pick<
  Textos,
  'skat' | 'schnapsen' | 'belote' | 'cribbage' | 'bigTwo' | 'euchre' | 'durak' | 'casino' | 'sevens'
>;
