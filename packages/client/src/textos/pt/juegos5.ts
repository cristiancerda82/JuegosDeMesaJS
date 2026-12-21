import type { Textos } from '../../textos';
import { PALOS_FRANCESES, plural, TU } from './comun';

/** Un número con separador de miles: «10.000». */
const milesFarkle = (n: number, separador: string) =>
  String(n).replace(/\B(?=(\d{3})+(?!\d))/g, separador);

type Puja = { tipo: string; bazas?: number; palo?: string };

const SIMBOLO_PUJA: Readonly<Record<string, string>> = {
  picas: '♠',
  treboles: '♣',
  diamantes: '♦',
  corazones: '♥',
  sin: 'ST',
};
const SIMBOLO_PUJA_LARGO: Readonly<Record<string, string>> = { ...SIMBOLO_PUJA, sin: 'sem trunfo' };
const PALO_PUJA: Readonly<Record<string, string>> = { ...PALOS_FRANCESES, sin: 'sem trunfo' };
const SIMBOLO: Readonly<Record<string, string>> = {
  treboles: '♣',
  picas: '♠',
  corazones: '♥',
  diamantes: '♦',
};

const malasBuenas = (p: number) => (p <= 15 ? `${p} más` : `${p - 15} boas`);

/** «Misère», «3 ♠», «4 sem trunfo»… para o Five Hundred. */
const puja500 = (
  p: Puja,
  palos: Readonly<Record<string, string>>,
  misere: string,
  abierto: string,
) => (p.tipo === 'bazas' ? `${p.bazas} ${palos[p.palo!]}` : p.tipo === 'misere' ? misere : abierto);

/** Português: Preferans, Truco, Schafkopf, Tressette, Scopa, Cirulla, Rams, Crapette, Boston, Escalera a Cuarenta e Five Hundred. */
export const JUEGOS5 = {
  preference: {
    reparte: 'Dá as cartas',
    juega: 'Joga',
    haceWhist: 'Whist',
    paso: 'Passo',
    pasar: 'Passar',
    whist: 'Whist',
    miseria: 'Miséria',
    raspasy: 'Raspasy: cada um por si',
    subasta: 'Leilão',
    bazasPuja: 'Vazas do lance',
    viuda: 'Viúva:',
    pujaCorta: (p: Puja) =>
      p.tipo === 'miseria' ? 'Miséria' : `${p.bazas} ${SIMBOLO_PUJA[p.palo!]}`,
    pujaLarga: (p: Puja) => {
      if (p.tipo === 'miseria') return 'miséria';
      const palos: Record<string, string> = {
        picas: 'de ♠ espadas',
        treboles: 'de ♣ paus',
        diamantes: 'de ♦ ouros',
        corazones: 'de ♥ copas',
        sin: 'sem trunfo',
      };
      return `${p.bazas} ${palos[p.palo!]}`;
    },
    contrato: (quien: string, contrato: string) => `${quien}: ${contrato}`,
    mejor: (quien: string, puja: string) => `Lance mais alto: ${puja} (${quien})`,
    cuenta: (pulka: number, montana: number, meta: number) =>
      `Pulka ${pulka}/${meta} · Montanha ${montana}`,
    tuPuja: 'Sua vez de dar lance',
    pujando: (quien: string) => `${quien} dá lance`,
    descarta: (n: number) => (n === 1 ? 'Descarte 1 carta' : `Descarte ${n} cartas`),
    descartando: (quien: string) => `${quien} descarta`,
    declara: 'Declare seu contrato',
    declarando: (quien: string) => `${quien} declara o contrato`,
    decideWhist: 'Você faz whist?',
    decidiendoWhist: (quien: string) => `${quien} decide se faz whist`,
    cumple: 'cumpre',
    falla: 'falha',
    sinWhist: 'ninguém faz whist',
    finMano: (n: number) => `Fim da mão ${n}`,
    siguienteMano: 'Próxima mão',
    jugadorCol: 'Jogador',
    bazasCol: 'Vazas',
    pulkaCol: 'Pulka',
    montanaCol: 'Montanha',
    whistsCol: 'Whists',
    saldoCol: 'Saldo',
  },

  truco: {
    malasBuenas,
    marcador: (nuestros: number, suyos: number) =>
      `Pontos: ${malasBuenas(nuestros)} – ${malasBuenas(suyos)}`,
    valeMano: (n: number) => `A mão vale ${n}`,
    pendiente: (que: string) => `${que} sem resposta`,
    cantos: { envido: 'Envido', real: 'Real envido', falta: 'Falta envido' } as Record<
      'envido' | 'real' | 'falta',
      string
    >,
    trucos: ['Truco', 'Retruco', 'Vale quatro'] as readonly string[],
    quiero: 'Quero',
    noQuiero: 'Não quero',
    meVoy: 'Vou ao baralho',
    parda: 'Vaza empatada',
    envidoQuerido: (valor: number) => `Envido aceito (${valor})`,
    envidoNoQuerido: 'Envido recusado',
    puntosEnvido: (quien: string, puntos: number) => `${quien} ${puntos}`,
    detalleEnvido: (puntos: number) => `envido ${puntos}`,
    /** O que um jogador canta. `quien` é «Você» para o próprio. */
    dice: (quien: string, que: string) =>
      quien === TU ? `Você canta «${que}»` : `${quien}: «${que}»`,
    seVa: (quien: string) => `${quien} vai ao baralho`,
    finMano: (n: number) => (n === 1 ? 'Fim da primeira mão' : `Fim da mão ${n}`),
    concepto: 'Item',
    filaEnvido: 'Envido',
    filaTruco: 'Truco',
    totalMano: 'Total da mão',
    puntosPartida: 'Pontos da partida',
    sinEnvido: 'Ninguém cantou envido.',
    envidoResumen: (cantos: string, querido: boolean, gana: string) =>
      querido ? `${cantos}: aceito · ganha: ${gana}` : `${cantos}: recusado · recebe: ${gana}`,
    trucoResumen: (nivel: string | null, gana: string) =>
      `${nivel ?? 'Sem truco'} · ganha a mão: ${gana}`,
    seFueResumen: (quien: string, gana: string) => `${quien} foi ao baralho · recebe: ${gana}`,
    siguienteMano: 'Próxima mão',
  },

  schafkopf: {
    reparte: 'Dá as cartas',
    bazas: (n: number) => plural(n, 'vaza', 'vazas'),
    puntos: (n: number) => `${n} pts`,
    anunciando: 'Escolha do contrato',
    paso: 'Passo',
    pasar: 'Passar',
    contrato: (c: { tipo: string; palo?: string }) => {
      if (c.tipo === 'rufspiel') return `Rufspiel com o Ás de ${PALOS_FRANCESES[c.palo!]}`;
      if (c.tipo === 'wenz') return 'Wenz';
      return `Solo de ${PALOS_FRANCESES[c.palo!]}`;
    },
    boton: (c: { tipo: string; palo?: string }) => {
      if (c.tipo === 'rufspiel') return `Ás ${SIMBOLO[c.palo!]}`;
      if (c.tipo === 'wenz') return 'Wenz';
      return `Solo ${SIMBOLO[c.palo!]}`;
    },
    juega: (quien: string, contrato: string) => `${quien}: ${contrato}`,
    triunfo: (c: { tipo: string; palo?: string }) => {
      if (c.tipo === 'wenz') return 'Trunfo: os Valetes';
      return `Trunfo: Damas, Valetes e ${SIMBOLO[c.tipo === 'solo' ? c.palo! : 'corazones']}`;
    },
    juegaCorto: 'Joga',
    companeroCorto: 'Parceiro',
    companero: (quien: string) => `Parceiro: ${quien}`,
    eresCompanero: 'Você tem o Ás: é o parceiro',
    manoDe: (n: number, total: number) => `Mão ${n} de ${total}`,
    tusFichas: (n: number) => `Suas fichas: ${n > 0 ? '+' : ''}${n}`,
    finMano: (n: number) => `Fim da mão ${n}`,
    siguienteMano: 'Próxima mão',
    nadieJuega: 'Todos passam: ninguém joga esta mão',
    puntosLados: (jugador: number, otros: number) => `${jugador} a ${otros}`,
    gana: 'ganha quem joga',
    pierde: 'perde quem joga',
    schneider: 'Schneider',
    schwarz: 'Schwarz',
    laufende: (n: number) => `${n} Laufende`,
    tarifa: (n: number) => `Tarifa: ${n}`,
    jugadorCol: 'Jogador',
    manoCol: 'Mão',
    totalCol: 'Total',
    clasificacion: 'Fichas',
  },

  tressette: {
    reparte: 'Dá as cartas',
    bazasDe: (n: number) => plural(n, 'vaza', 'vazas'),
    puntos: (lado: string, mano: string, partida: number) => `${lado}: ${mano} · total ${partida}`,
    finMano: (n: number) => `Fim da mão ${n}`,
    parejaCol: 'Dupla',
    cartasCol: 'Cartas',
    anotaCol: 'Marca',
    totalCol: 'Total',
    ultima: (lado: string) => `Última vaza: ${lado}`,
    siguienteMano: 'Próxima mão',
  },

  scopa: {
    mesa: 'Mesa',
    recoger: 'Capturar',
    dejar: 'Deixar na mesa',
    cancelar: 'Cancelar',
    suma: (n: number, objetivo: number) => `${n} / ${objetivo}`,
    elegirCaptura: 'O que você leva com esta carta?',
    recogerCartas: (n: number) => (n === 1 ? 'Levar 1 carta' : `Levar ${n} cartas`),
    scopaDe: (quien: string) => (quien === TU ? 'Scopa!' : `Scopa de ${quien}!`),
    recoge: (quien: string, n: number) => `${quien} captura ${n} cartas`,
    montonCartas: (n: number) => plural(n, 'carta', 'cartas'),
    montonScopas: (n: number) => plural(n, 'scopa', 'scopas'),
    puntos: (puntos: readonly number[], meta: number) =>
      `Pontos: ${puntos.join(' – ')} (a ${meta})`,
    finMano: 'Fim da mão',
    siguienteMano: 'Próxima mão',
    concepto: 'Item',
    scopas: 'Scopas',
    cartas: 'Mais cartas',
    oros: 'Mais ouros',
    settebello: 'Settebello (7 de ouros)',
    primiera: 'Primiera',
    totalMano: 'Total da mão',
    totalPartida: 'Total da partida',
  },

  cirulla: {
    escobas: 'Escovas',
    escobaDe: (quien: string) => (quien === TU ? 'Escova!' : `Escova de ${quien}!`),
    montonEscobas: (n: number) => plural(n, 'escova', 'escovas'),
    suma: (n: number, valor: number) => `${n} / ${valor} ou ${15 - valor}`,
    acuse: (quien: string, escobas: number, iguales: boolean) =>
      `${quien}: ${iguales ? 'três iguais' : 'menos de 10'}, ${escobas} escovas`,
    mesaInicial: (quien: string, suma: number, escobas: number) =>
      `A mesa soma ${suma}: ${plural(escobas, 'escova', 'escovas')} para ${quien === TU ? 'você' : quien}`,
    grande: 'Cirulla grande',
    pequena: 'Cirulla pequena',
    todosLosOros: (lado: string) => `${lado}: os dez ouros dão a partida.`,
  },

  rams: {
    triunfo: 'Trunfo',
    pinte: 'Pinte',
    fichas: (n: number) => plural(n, 'ficha', 'fichas'),
    tusFichas: (n: number) => (n === 1 ? 'Você tem 1 ficha' : `Você tem ${n} fichas`),
    canasta: (n: number) => `Cesta: ${n}`,
    manoN: (n: number) => `Mão ${n}`,
    sinFichas: 'Sem fichas',
    reparte: 'Dá as cartas',
    juega: 'Joga',
    pasa: 'Passa',
    nina: 'Viúva',
    bazas: (n: number) => plural(n, 'vaza', 'vazas'),
    rams: 'Rams!',
    paso: 'Passo',
    cogerNina: 'Pegar a viúva',
    habla: 'Sua vez: você joga esta mão?',
    descarta: 'Você dá as cartas: deixe uma carta e fique com o pinte',
    dice: (quien: string, dicho: string) =>
      dicho === 'nina'
        ? `${quien} pega a viúva`
        : dicho === 'rams'
          ? `${quien} joga`
          : `${quien} passa`,
    sinJugar: (quien: string) => `Todos passam: ${quien} ganha a mão sem jogá-la`,
    ramse: (quienes: readonly string[]) =>
      quienes.length === 1 && quienes[0] === TU
        ? 'Você fica ramsé: pega fichas da cesta'
        : `Ramsé: ${quienes.join(', ')}`,
    retira: (quienes: readonly string[]) => `Sem fichas: ${quienes.join(', ')}`,
    bazasCol: 'Vazas',
    fichasCol: 'Fichas',
    dichoCol: 'Disse',
    clasificacion: 'Ficaram sem fichas',
    manoFin: (n: number | null) => (n === null ? 'Perde' : `Na mão ${n}`),
  },

  crapette: {
    crapette: 'Crapette',
    mazo: 'Monte',
    pozo: 'Lixo',
    vuelta: 'Virada',
    volver: 'Virar uma carta do monte',
    alPozo: 'Ao lixo',
    pasar: 'Passar',
    turnoDe: (quien: string) => `Vez de ${quien}`,
    elige: 'Escolha uma carta para mover, ou vire uma do monte',
    destino: 'Escolha onde colocá-la',
    colocaVuelta: 'Coloque a carta virada ou deixe-a no lixo',
    casilla: (n: number, cartas: number) => `Casa ${n}: ${plural(cartas, 'carta', 'cartas')}`,
    base: (cartas: number) => (cartas === 0 ? 'Base vazia' : `Base com ${cartas} cartas`),
    destinos: {
      base: 'numa base',
      casilla: 'numa casa',
      crapetteRival: 'na sua crapette',
      pozoRival: 'no seu lixo',
    } as Record<string, string>,
    mueve: (quien: string, carta: string, destino: string) => `${quien} põe ${carta} ${destino}`,
    vuelve: (quien: string, carta: string) => `${quien} vira ${carta}`,
    alPozoDe: (quien: string, carta: string) => `${quien} deixa ${carta} no seu lixo`,
    pasa: (quien: string) => `${quien} passa`,
    quedan: (n: number) => plural(n, 'carta', 'cartas'),
    bloqueada: 'A partida travou: ganha quem tem menos cartas.',
    clasificacion: 'Cartas que restam',
  },

  boston: {
    triunfo: 'Trunfo',
    cartaTriunfo: 'Trunfo',
    elBoston: (carta: string) => `Boston: ${carta}`,
    reparte: 'Dá as cartas',
    enBando: 'Contrato',
    bazas: (n: number) => plural(n, 'vaza', 'vazas'),
    dichos: {
      paso: 'Passo',
      pido: 'Peço',
      sostengo: 'Apoio',
      independencia: 'Independência',
    } as Record<string, string>,
    sinContrato: 'Falando…',
    /** Os nomes do lado que cumpre ou não: «Ana e Luís». */
    juntar: (nombres: readonly string[]) => nombres.join(' e '),
    contratoPido: (quien: string) => `${quien} pede 5 vazas`,
    contratoSosten: (quien: string, sosten: string, bazas: number) =>
      `${quien} e ${sosten}: ${bazas} vazas`,
    contratoIndependencia: (quien: string) =>
      quien === TU ? 'Independência: 8 vazas' : `${quien}: independência, 8 vazas`,
    plato: (n: number) => `Prato: ${n}`,
    tusFichas: (n: number) => `Suas fichas: ${n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0'}`,
    manoDe: (n: number, total: number) => `Mão ${n} de ${total}`,
    todosPasan: 'Todos passaram: distribui-se de novo',
    saldo: (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0'),
    cumple: (quien: string, hechas: number, pedidas: number) =>
      `${quien} ${quien.includes(' e ') ? 'cumprem' : 'cumpre'}: ${hechas} vazas de ${pedidas}`,
    noCumple: (quien: string, hechas: number, pedidas: number) =>
      `${quien} não ${quien.includes(' e ') ? 'cumprem' : 'cumpre'}: ${hechas} vazas de ${pedidas}`,
    capote: (quien: string) => `Capote de ${quien}! As 13 vazas`,
    bazasCol: 'Vazas',
    manoCol: 'Mão',
    fichasCol: 'Fichas',
    platoTras: (n: number) =>
      n === 0 ? 'O prato fica vazio.' : `No prato restam ${plural(n, 'ficha', 'fichas')}.`,
    clasificacion: 'Fichas',
  },

  escaleraCuarenta: {
    limite: 'Eliminado ao passar de 101',
    paraTirar: (llevas: number, minimo: number) => `Para abrir: ${llevas} de ${minimo}`,
    haTirado: 'abriu',
    faseRobarSinTirar: 'Compre do monte: o lixo, só se com ele você abrir',
    faseRobarParaTirar: 'Compre do monte, ou pegue o lixo para abrir',
    faseTirar: 'Baixe 40 pontos para abrir, ou escolha uma carta para descartar',
    debeTirar: 'Você pegou o lixo: abra usando essa carta',
    ponObligada: 'Ponha na mesa a carta que pegou do lixo',
    retirar: 'Retirar',
    retira: (quien: string) => `${quien} retira as combinações`,
    antesTira: 'Para acrescentar à mesa ou trocar um curinga, primeiro você tem que abrir.',
    eligePunta: 'Em que ponta você a põe?',
    abajo: 'Embaixo',
    arriba: 'Em cima',
  },

  fiveHundred: {
    reparte: 'Dá as cartas',
    juega: 'Joga',
    pasar: 'Passar',
    pujaCorta: (p: Puja) =>
      p.tipo === 'misere'
        ? 'Misère'
        : p.tipo === 'misereAbierto'
          ? 'Misère aberto'
          : `${p.bazas}${SIMBOLO_PUJA[p.palo!]}`,
    puja: (p: Puja | 'paso') =>
      p === 'paso' ? 'Passa' : puja500(p, SIMBOLO_PUJA_LARGO, 'Misère', 'Misère aberto'),
    contrato: (p: Puja, quien: string) =>
      `${puja500(p, PALO_PUJA, 'Misère', 'Misère aberto')} · joga ${quien === TU ? 'você' : quien}`,
    mejor: (p: Puja, quien: string) =>
      `Mais alto: ${puja500(p, SIMBOLO_PUJA_LARGO, 'misère', 'misère aberto')} (${quien})`,
    jugo: (quien: string, p: Puja) =>
      `${quien}: ${puja500(p, PALO_PUJA, 'misère', 'misère aberto')}`,
    palo: (palo: string) =>
      (
        ({
          picas: '♠ Espadas',
          corazones: '♥ Copas',
          diamantes: '♦ Ouros',
          treboles: '♣ Paus',
        }) as Record<string, string>
      )[palo]!,
    puntos: (lado: string, bazas: number, partida: number) =>
      `${lado}: ${plural(bazas, 'vaza', 'vazas')} · ${partida}`,
    abiertas: (quien: string) => `${quien}:`,
    tuPuja: 'Dê lance ou passe',
    bazasPuja: 'Vazas do lance',
    pujando: (quien: string) => `${quien} dá lance…`,
    descarta: (n: number) => `Toque em ${plural(n, 'carta', 'cartas')} para descartá-las`,
    descartando: (quien: string) => `${quien} descarta…`,
    nombraPalo: 'Nomeie o naipe que se deve seguir',
    nombrado: (palo: string) => `Curinga: é preciso seguir ${PALOS_FRANCESES[palo]}`,
    finMano: (n: number) => `Fim da mão ${n}`,
    sinContrato: 'Todos passaram: distribui-se outra mão',
    parejaCol: 'Dupla',
    bazasCol: 'Vazas',
    sumaCol: 'Soma',
    partidaCol: 'Partida',
    cumple: 'Contrato cumprido',
    noCumple: 'Contrato não cumprido',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos',
  },
  farkle: {
    numero: (n: number) => milesFarkle(n, '.'),
    puntos: (n: number) => `${milesFarkle(n, '.')} pontos`,
    aMeta: (m: number) => `Partida a ${milesFarkle(m, '.')}`,
    conRobar: 'Com pote',
    marcador: 'Placar',
    sinEntrar: 'sem entrar',
    farklesN: (n: number) => (n === 1 ? '1 farkle' : `${n} farkles`),
    apartados: 'Separados na vez',
    puntosTurno: (n: number) => `Vez: ${milesFarkle(n, '.')}`,
    tirada: 'O lance',
    dado: (valor: number, elegido: boolean) => `Dado: ${valor}${elegido ? ', escolhido' : ''}`,
    tuTurnoTirar: 'Sua vez: jogue os seis dados',
    tuTurnoElegir: 'Sua vez: toque os dados que você separa',
    turnoDe: (q: string) => `Vez de ${q}`,
    elige: 'Escolha pelo menos um dado que pontue',
    noPuntua: 'Algum dado escolhido não pontua',
    eleccion: (n: number) => `O escolhido vale ${milesFarkle(n, '.')}`,
    faltaEntrada: 'Para marcar pela primeira vez você precisa de 500 na vez',
    tirar: (n: number) => (n === 1 ? 'Jogar 1 dado' : `Jogar ${n} dados`),
    plantarse: (n: number) => `Parar (+${milesFarkle(n, '.')})`,
    planta: (q: string, n: number) => `${q} para e marca ${milesFarkle(n, '.')}`,
    plantas: (n: number) => `Você para e marca ${milesFarkle(n, '.')}`,
    farkle: (q: string, n: number) =>
      n > 0 ? `Farkle! ${q} perde os ${milesFarkle(n, '.')} da vez` : `Farkle! ${q} não marca nada`,
    farkleTuyo: (n: number) =>
      n > 0 ? `Farkle! Você perde os ${milesFarkle(n, '.')} da vez` : 'Farkle! Você não marca nada',
    penalizacion: (q: string) => `Três farkles seguidos: ${q} perde 1.000 pontos`,
    penalizacionTuya: 'Três farkles seguidos: você perde 1.000 pontos',
    boteDe: (q: string, n: number) =>
      `Se o primeiro lance de ${q} pontuar, fica com esses ${milesFarkle(n, '.')}`,
    boteTuyo: (n: number) =>
      `Se o seu primeiro lance pontuar, você fica com esses ${milesFarkle(n, '.')}`,
    cobra: (q: string, n: number) => `${q} fica com os ${milesFarkle(n, '.')} do pote`,
    cobras: (n: number) => `Você fica com os ${milesFarkle(n, '.')} do pote`,
    dadosCalientes: 'Todos os dados pontuaram! Os seis são jogados de novo',
    clasificacion: 'Pontos',
  },
  cerdo: {
    aMeta: (m: number) => `Partida a ${m}`,
    conDosDados: 'Com dois dados',
    marcador: 'Placar',
    enMeta: 'na meta',
    turnoActual: 'A vez',
    puntosTurno: (n: number) => `Vez: ${n}`,
    tendria: (n: number) => `Parando: ${n}`,
    tirada: 'O lance',
    dado: (valor: number) => `Dado: ${valor}`,
    tuTurnoTirar: 'Sua vez: comece jogando',
    tuTurnoSeguir: 'Sua vez: jogue de novo ou pare',
    turnoDe: (q: string) => `Vez de ${q}`,
    tirar: 'Jogar',
    plantarse: (n: number) => `Parar (+${n})`,
    planta: (q: string, n: number) => `${q} para e marca ${n}`,
    plantas: (n: number) => `Você para e marca ${n}`,
    uno: (q: string, n: number) =>
      n > 0 ? `Um 1! ${q} perde os ${n} da vez` : `Um 1! ${q} não marca nada`,
    unoTuyo: (n: number) =>
      n > 0 ? `Um 1! Você perde os ${n} da vez` : 'Um 1! Você não marca nada',
    dosUnos: (q: string) => `Dois uns! ${q} volta a 0`,
    dosUnosTuyo: 'Dois uns! Você volta a 0',
    ultimaRonda: (q: string) => `${q} chegou à meta: quem falta na rodada joga a última vez`,
    ultimaRondaTuya: 'Você chegou à meta: quem falta na rodada joga a última vez',
    puntos: (n: number) => `${n} pontos`,
    clasificacion: 'Pontos',
  },
  dudo: {
    numeros: ['ases', 'dois', 'três', 'quatros', 'cincos', 'seis'],
    numero: ['ás', 'dois', 'três', 'quatro', 'cinco', 'seis'],
    apuesta: (cantidad: number, cara: number) =>
      `${cantidad} ${(cantidad === 1 ? ['ás', 'dois', 'três', 'quatro', 'cinco', 'seis'] : ['ases', 'dois', 'três', 'quatros', 'cincos', 'seis'])[cara - 1] ?? ''}`,
    tuTurnoAbres: 'Sua vez: abra a rodada com uma aposta',
    tuTurno: 'Sua vez: suba a aposta ou duvide',
    tuTurnoCalzar: 'Sua vez: suba a aposta, duvide ou diga que é exata',
    turnoDe: (q: string) => `Vez de ${q}`,
    ronda: (k: number) => `Rodada ${k}`,
    enLaMesa: (n: number) => `${n} dados na mesa`,
    abre: (q: string) => `${q} abre`,
    abresTu: 'Você abre',
    palafico: (q: string) =>
      `Rodada palafico de ${q}: os ases não são coringa e ninguém muda de número`,
    palaficoTuyo:
      'Sua rodada palafico: você pode abrir com ases, eles não são coringa e ninguém muda de número',
    jugadores: 'Os jogadores',
    dadosN: (n: number) => (n === 1 ? '1 dado' : `${n} dados`),
    fuera: 'Fora',
    apuestaActual: 'Aposta atual',
    sinApuesta: 'Ainda não há aposta',
    apuestaDe: (a: string, q: string) => `${a}, de ${q}`,
    apuestasRonda: 'Apostas da rodada',
    tusDados: 'Seus dados',
    dado: (numero: string) => `Dado: ${numero}`,
    selector: 'Sua aposta',
    cantidad: 'Quantidade',
    menos: 'Um a menos',
    mas: 'Um a mais',
    aNumero: (numeros: string) => `Apostar em ${numeros}`,
    apostar: (a: string) => `Apostar ${a}`,
    dudar: 'Duvido!',
    calzar: 'Exata',
    apuestaRival: (q: string, a: string) => `${q} aposta ${a}`,
    duda: (q: string) => `${q} duvida`,
    calza: (q: string) => `${q} diz que é exata`,
    finRonda: (k: number) => `Fim da rodada ${k}`,
    dudaDe: (q: string, a: string, de: string) => `${q} duvida de ${a}, a aposta de ${de}`,
    dudasDe: (a: string, de: string) => `Você duvida de ${a}, a aposta de ${de}`,
    calzaA: (q: string, a: string, de: string) => `${q} diz que ${a} é exata, a aposta de ${de}`,
    calzasA: (a: string, de: string) => `Você diz que ${a} é exata, a aposta de ${de}`,
    hay: (a: string) => `Havia ${a}`,
    noHay: 'Não havia nenhum',
    conAses: 'contando os ases',
    sinAses: 'sem contar os ases',
    pierdeDado: (q: string) => `${q} perde um dado`,
    pierdesDado: 'Você perde um dado',
    aciertaCalzar: (q: string) => `${q} acerta e recupera um dado`,
    aciertasCalzar: 'Você acerta e recupera um dado',
    quedaFuera: (q: string) => `${q} fica de fora`,
    quedasFuera: 'Você fica de fora',
    siguienteRonda: 'Próxima rodada',
    clasificacion: 'Classificação',
  },
  cuatroEnRaya: {
    tablero: 'Tabuleiro do Quatro em Linha',
    colores: ['vermelhas', 'amarelas'],
    fichaColor: (asiento: number) => `peça ${asiento === 0 ? 'vermelha' : 'amarela'}`,
    casilla: (columna: number, fila: number, contenido: string) =>
      `Coluna ${columna}, linha ${fila}: ${contenido}`,
    vacia: 'vazia',
    tuTurno: 'Sua vez: toque numa coluna para soltar sua peça',
    turnoDe: (quien: string) => `Vez de ${quien}`,
    juega: (quien: string, columna: number) => `${quien} solta uma peça na coluna ${columna}`,
    rondas: 'Rodadas',
    aRondas: (n: number) => (n === 1 ? 'Uma rodada' : `Quem ganhar ${n} rodadas`),
    finRonda: (n: number) => `Fim da rodada ${n}`,
    ganaRonda: (quien: string, yo: boolean) =>
      yo ? 'Você ganha a rodada' : `${quien} ganha a rodada`,
    tablas: 'Empate: o tabuleiro encheu sem nenhuma linha.',
    siguienteRonda: 'Próxima rodada',
    clasificacion: 'Rodadas ganhas',
    rondasN: (n: number) => (n === 1 ? '1 rodada' : `${n} rodadas`),
  },
  domino: {
    fichas: (n: number) => (n === 1 ? '1 peça' : `${n} peças`),
    puntos: (n: number) => (n === 1 ? '1 ponto' : `${n} pontos`),
    aPuntos: (n: number) => `A ${n}`,
    pozo: (n: number) => `Monte: ${n}`,
    linea: (extremos: readonly number[] | null) =>
      extremos ? `Linha de peças, pontas ${extremos[0]} e ${extremos[1]}` : 'Linha de peças, vazia',
    lineaVacia: 'Ainda não há peças na mesa',
    ficha: (f: string) => `Peça ${f.replace('-', ' e ')}`,
    turnoDe: (quien: string) => `Vez de ${quien}`,
    tuTurno: 'Sua vez: toque numa peça destacada',
    sales: 'Você sai: toque a peça com que vai sair',
    eligeExtremo: 'Escolha em que ponta a coloca',
    debesRobar: 'Nenhuma peça encaixa: compre do monte',
    debesPasar: 'Nenhuma peça encaixa: passe',
    junto: (lado: string, n: number) => (lado === 'izq' ? `◀ Junto ao ${n}` : `Junto ao ${n} ▶`),
    robar: 'Comprar',
    pasar: 'Passar',
    pone: (quien: string, f: string) => `${quien} joga a ${f}`,
    roba: (quien: string) => `${quien} compra do monte`,
    pasa: (quien: string) => `${quien} passa`,
    finMano: (n: number) => `Fim da mão ${n}`,
    ganaDomino: (quien: string, puntos: number) =>
      `${quien} bateu: ${puntos === 1 ? '1 ponto' : `${puntos} pontos`}`,
    ganaCierre: (quien: string, puntos: number) =>
      `Jogo fechado: ganha ${quien}, com ${puntos === 1 ? '1 ponto' : `${puntos} pontos`}`,
    cierreEmpatado: 'Jogo fechado e empatado: ninguém marca',
    dominoDe: (quien: string) => `${quien} bateu`,
    cierre: 'Jogo fechado',
    ganaPeor: (fin: string, quien: string, puntos: number) =>
      `Ganha-perde (${fin}): ganha ${quien}, que ficou com mais pontos, e marca ${puntos === 1 ? '1 ponto' : `${puntos} pontos`}`,
    peorEmpatado: (fin: string) => `Ganha-perde (${fin}): os que têm mais empatam e ninguém marca`,
    capicua: 'Capicua! Os pontos valem o dobro',
    debesPonerRobada: 'A peça que você comprou encaixa: jogue-a',
    haceN: (n: number) => (n === 1 ? 'Faz 1 ponto' : `Faz ${n} pontos`),
    duranteMano: 'Durante a mão',
    alFinal: 'No fim',
    sinFichas: 'Nenhuma',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos',
  },
  matador: {
    tuTurno: (n: number) => `Sua vez: jogue uma peça que some ${n} com uma ponta`,
    eligePuesta: 'Escolha onde e como a coloca',
    debesRobar: (n: number) => `Nenhuma peça soma ${n}: compre do monte`,
    debesPasar: (n: number) => `Nenhuma peça soma ${n} e não pode comprar: passe`,
    juntoDeja: (lado: string, extremo: number, abierto: number) =>
      lado === 'izq'
        ? `◀ Junto ao ${extremo}, deixa o ${abierto}`
        : `Junto ao ${extremo}, deixa o ${abierto} ▶`,
    poneMatadora: (quien: string, f: string, abierto: number) =>
      `${quien} joga a matadora ${f} e deixa o ${abierto}`,
    fichaMatadora: (f: string) => `Peça ${f.replace('-', ' e ')}, matadora`,
  },
  trenMexicano: {
    mexicano: 'Trem mexicano',
    tuTren: 'Seu trem',
    trenDe: (q: string) => `Trem de ${q}`,
    enMexicano: 'no trem mexicano',
    enSuTren: 'no próprio trem',
    enTuTren: 'no seu trem',
    enTrenDe: (q: string) => `no trem de ${q}`,
    tuTurno: 'Sua vez: jogue uma peça no seu trem, no mexicano ou num aberto',
    eligeTren: 'Escolha em qual trem a coloca',
    debesRobar: 'Nenhuma peça encaixa: compre do monte',
    debesPasar: 'Você não pode jogar: passe, e seu trem fica aberto',
    cubreTu: (f: string) => `Sua vez: cubra o ${f}`,
    hayQueCubrir: (f: string) => `É preciso cobrir o ${f}`,
    pone: (q: string, f: string, donde: string) => `${q} joga o ${f} ${donde}`,
    pasa: (q: string) => `${q} passa e deixa seu trem aberto`,
    estacion: (n: number) => `Estação: o duplo ${n}`,
    manoDe: (k: number, t: number) => `Mão ${k} de ${t}`,
    trenes: 'Os trens',
    filaTren: (t: string, n: number, extremo: number, abierto: boolean) =>
      `${t}: ${n === 1 ? '1 peça' : `${n} peças`}, ponta ${extremo}${abierto ? ', aberto' : ''}`,
    abierto: 'Aberto: qualquer um pode jogar nele',
    sale: (n: number) => `Sai do ${n}`,
    dominoTuyo: 'Dominó! Você fica sem peças',
    dominoDe: (q: string) => `Dominó de ${q}: fica sem peças`,
    cierre: 'Ninguém pode jogar: a mão fecha',
    finMano: (k: number, t: number) => `Fim da mão ${k} de ${t}`,
  },
  garrafina: {
    tuBrazo: 'Seu braço',
    brazoDe: (q: string) => `Braço de ${q}`,
    enSuBrazo: 'no próprio braço',
    enTuBrazo: 'no seu braço',
    enBrazoDe: (q: string) => `no braço de ${q}`,
    tuTurno: 'Sua vez: jogue uma peça no seu braço',
    tuTurnoVecino: 'Sua vez: jogue no seu braço ou no braço livre do seu vizinho',
    puedesPasar: 'Você só pode jogar no braço livre do seu vizinho: jogue ou passe',
    debesPasar: 'Você não pode jogar no seu braço: passe, e seu braço fica livre',
    sales: 'Você sai: toque no duplo com que sai',
    eligeBrazo: 'Escolha em qual braço a coloca',
    trueque:
      'Você pode trocar suas peças pelo monte: se trocar e não ganhar a mão, ela vale o dobro',
    cambiar: 'Trocar pelo monte',
    quedarse: 'Ficar com as minhas',
    sale: (q: string, f: string) => `${q} sai com o ${f}`,
    pone: (q: string, f: string, donde: string) => `${q} joga o ${f} ${donde}`,
    pasa: (q: string) => `${q} passa e deixa seu braço livre`,
    cambia: (q: string) => `${q} troca suas peças pelo monte`,
    seQueda: (q: string) => `${q} fica com suas peças`,
    centro: (n: number) => `Centro: o duplo ${n}`,
    sinSalir: 'Ninguém saiu ainda',
    brazos: 'Os braços',
    filaBrazo: (b: string, n: number, extremo: number, libre: boolean) =>
      `${b}: ${n === 1 ? '1 peça' : `${n} peças`}, ponta ${extremo}${libre ? ', livre' : ''}`,
    libre: 'Livre: o jogador à direita pode jogar nele',
    vacio: (n: number) => `Sai do ${n}`,
    monton: (n: number) => `Monte: ${n}`,
    aPuntos: (p: number) => `A ${p}`,
    dominoTuyo: 'Dominó! Você ganha a mão',
    dominoDe: (q: string) => `Dominó de ${q}: ganha a mão`,
    cierreGana: (q: string) => `Cruz fechada: ganha ${q}, com menos pontos`,
    cierreGanas: 'Cruz fechada: você ganha, com menos pontos',
    cierreEmpate: 'Cruz fechada e empatada: ninguém marca',
    doble: (q: string) => `${q} trocou e não ganhou: a mão vale o dobro`,
    dobleTuyo: 'Você trocou e não ganhou: a mão vale o dobro',
    puntosMano: (p: number) => `A mão vale ${p === 1 ? '1 ponto' : `${p} pontos`}`,
    finMano: (k: number) => `Fim da mão ${k}`,
  },
  poquerDados: {
    figuras: ['9', '10', 'J', 'Q', 'K', 'A'],
    jugadas: {
      nada: 'Nada',
      pareja: 'Par',
      doblePareja: 'Dois pares',
      trio: 'Trinca',
      full: 'Full',
      escalera: 'Sequência',
      poker: 'Quadra',
      repoker: 'Quina',
    } as Record<string, string>,
    jugada: (j: string, a: string, b: string) =>
      ({
        nada: `Nada, com ${a} mais alto`,
        pareja: `Par de ${a}`,
        doblePareja: `Dois pares de ${a} e ${b}`,
        trio: `Trinca de ${a}`,
        full: `Full de ${a} e ${b}`,
        escalera: `Sequência até o ${a}`,
        poker: `Quadra de ${a}`,
        repoker: `Quina de ${a}`,
      })[j] ?? j,
    tuTurno: 'Sua vez: jogue os cinco dados',
    guarda: 'Toque nos dados que vai guardar e jogue de novo, ou pare',
    tuTurnoDesempate: 'Desempate: jogue os cinco dados uma vez',
    turnoDe: (q: string) => `Vez de ${q}`,
    tirarPrimera: 'Jogar os dados',
    quedan: (n: number) => `Jogar (${n === 1 ? 'resta 1' : `restam ${n}`})`,
    plantarse: 'Parar',
    abre: (q: string) => `${q} abre`,
    abresTu: 'Você abre',
    limite: (n: number) => (n === 1 ? 'Um lance' : `Até ${n} lances`),
    aRondas: (n: number) => `A ${n} rodadas`,
    ronda: (k: number) => `Rodada ${k}`,
    desempate: (quienes: string) => `Desempate entre ${quienes}: um lance cada um`,
    y: ' e ',
    tira: (q: string) => `${q} joga os dados`,
    sePlanta: (q: string, j: string) => `${q} para com ${j}`,
    termina: (q: string, j: string) => `${q} termina com ${j}`,
    tuJugada: (j: string) => `Você tem ${j}`,
    jugadores: 'A rodada',
    sinJugar: 'Ainda não jogou',
    vaGanando: 'Na frente',
    dado: (figura: string, guardado: boolean) =>
      `Dado${figura ? `: ${figura}` : ' sem jogar'}${guardado ? ', guardado' : ''}`,
    finRonda: (k: number) => `Fim da rodada ${k}`,
    ganasRonda: 'Você ganha a rodada!',
    ganaRonda: (q: string) => `${q} ganha a rodada`,
    trasDesempate: 'depois do desempate',
    vuelta: 'Rodada',
    vueltaDesempate: (k: number) => (k === 1 ? 'Desempate' : `Desempate ${k}`),
    siguienteRonda: 'Próxima rodada',
    clasificacion: 'Rodadas ganhas',
    rondasN: (n: number) => (n === 1 ? '1 rodada' : `${n} rodadas`),
  },
  generala: {
    categorias: {
      n1: 'Uns',
      n2: 'Dois',
      n3: 'Três',
      n4: 'Quatros',
      n5: 'Cincos',
      n6: 'Seis',
      escalera: 'Sequência',
      full: 'Full',
      poker: 'Quadra',
      generala: 'General',
      dobleGenerala: 'General dupla',
      escaleraMenor: 'Sequência menor',
      escaleraMayor: 'Sequência maior',
      eleccion: 'À escolha',
      yacht: 'Yacht',
    } as Record<string, string>,
    yacht: 'Regras do Yacht',
    tirarPrimera: 'Lançar os dados',
    quedan: (n: number) => `Lançar (faltam ${n})`,
    turnoDe: (quien: string) => `Vez de ${quien}`,
    tuTurno: 'Sua vez: lance os dados',
    guarda: 'Toque nos dados que guarda e lance de novo, ou marque numa casa',
    apuntaYa: 'Não há mais lançamentos: marque numa casa',
    dado: (valor: number, guardado: boolean) =>
      valor === 0 ? 'Dado sem lançar' : `Dado: ${valor}${guardado ? ', guardado' : ''}`,
    casilla: (categoria: string, puntos: number) => `Marcar ${puntos} em ${categoria}`,
    gana: 'Ganha!',
    total: 'Total',
    tira: (quien: string) => `${quien} lança os dados`,
    apunta: (quien: string, puntos: number, categoria: string) =>
      puntos === 0 ? `${quien} risca ${categoria}` : `${quien} marca ${puntos} em ${categoria}`,
    ganoServida: (quien: string) => `${quien} tirou uma general servida`,
    puntos: (n: number) => (n === 1 ? '1 ponto' : `${n} pontos`),
    clasificacion: 'Pontos',
  },
  reversi: {
    tablero: 'Tabuleiro do Reversi',
    fichaColor: (color: string) => (color === 'negra' ? 'peça preta' : 'peça branca'),
    casilla: (coordenada: string, contenido: string) => `${coordenada}: ${contenido}`,
    vacia: 'vazia',
    tuTurno: 'Sua vez: toque numa casa marcada',
    debesPasar: 'Não pode jogar em nenhuma casa: passe',
    turnoDe: (quien: string) => `Vez de ${quien}`,
    pasar: 'Passar',
    pasa: (quien: string) => `${quien} passa: não tem jogada`,
    juega: (quien: string, casilla: string, volteadas: number) =>
      `${quien} joga em ${casilla} e vira ${volteadas === 1 ? '1 peça' : `${volteadas} peças`}`,
    fichas: (n: number) => (n === 1 ? '1 peça' : `${n} peças`),
    clasificacion: 'Peças',
  },
  molino: {
    tablero: 'Tabuleiro da Trilha',
    punto: (n: number, contenido: string) => `Ponto ${n}: ${contenido}`,
    vacio: 'livre',
    fichaDe: (quien: string) => `peça de ${quien}`,
    turnoDe: (quien: string) => `Vez de ${quien}`,
    pon: (n: number) => `Sua vez: coloque uma peça (restam ${n})`,
    mueve: 'Sua vez: toque numa peça sua e depois para onde a leva',
    vuela: 'Restam três peças: pode levar uma a qualquer ponto livre',
    destino: 'Escolha para que ponto a leva',
    quita: 'Moinho! Toque numa peça do adversário para tirá-la',
    haceMolino: (quien: string, yo: boolean) => (yo ? 'Você faz moinho!' : `${quien} faz moinho`),
    quitaUna: (quien: string) => `${quien} tira uma peça sua`,
    porPoner: (n: number) => `por colocar ${n}`,
    quitadas: (n: number) => `perdidas ${n}`,
    fichas: (n: number) => (n === 1 ? '1 peça' : `${n} peças`),
    clasificacion: 'Peças',
  },
  damas: {
    tablero: 'Tabuleiro das Damas',
    pieza: (color: string, dama: boolean) =>
      `${dama ? 'dama' : 'peão'} ${color === 'blanca' ? (dama ? 'branca' : 'branco') : dama ? 'preta' : 'preto'}`,
    casilla: (coordenada: string, contenido: string) => `${coordenada}: ${contenido}`,
    vacia: 'vazia',
    tuTurno: 'Sua vez: toque numa peça marcada e depois no destino',
    debesCapturar: 'Tem de capturar: toque na peça e depois na casa final',
    destino: 'Escolha o destino',
    turnoDe: (quien: string) => `Vez de ${quien}`,
    juega: (quien: string, desde: string, hasta: string, capturadas: number, corona: boolean) =>
      `${quien} joga ${desde}–${hasta}${capturadas > 0 ? ` e captura ${capturadas === 1 ? '1 peça' : `${capturadas} peças`}` : ''}${corona ? ': coroa' : ''}`,
    piezas: (n: number) => (n === 1 ? '1 peça' : `${n} peças`),
    clasificacion: 'Peças',
    variantes: {
      internacional: 'Damas internacionais',
      brasilena: 'Damas brasileiras',
      rusa: 'Damas russas',
    },
    eligeRecorrido: 'Várias capturas terminam nessa casa: escolha por onde',
    recorrido: (casillas: string, capturadas: number) =>
      `${casillas} (${capturadas === 1 ? '1 peça' : `${capturadas} peças`})`,
    cancelar: 'Cancelar',
  },
  backgammon: {
    tablero: 'Tabuleiro do Gamão',
    nackgammon: 'Nackgammon',
    punto: (p: number, n: number, de: 'tuyas' | 'rival' | null) =>
      `ponto ${p}: ${de === null ? 'vazio' : `${n === 1 ? '1 peça' : `${n} peças`} ${de === 'tuyas' ? 'suas' : 'do adversário'}`}`,
    barra: (n: number) => `a sua barra: ${n === 1 ? '1 peça' : `${n} peças`}`,
    fuera: (n: number) => `peças tiradas: ${n}`,
    tuTurnoTirar: 'Sua vez: lance os dados ou dobre',
    tuTurno: 'Sua vez: toque numa peça marcada e depois no destino',
    destino: 'Escolha o destino',
    turnoDe: (quien: string) => `Vez de ${quien}`,
    decideDoble: (quien: string, valor: number) => `${quien} dobra para ${valor}: aceita?`,
    esperaDoble: 'Dobrou: à espera da resposta',
    tirar: 'Lançar',
    doblar: (valor: number) => `Dobrar para ${valor}`,
    aceptar: 'Aceitar',
    rechazar: 'Recusar',
    deshacer: 'Desfazer',
    mueve: (quien: string, jugada: string) => `${quien} move ${jugada}`,
    sinJugada: (quien: string, propio: boolean, a: number, b: number) =>
      `${propio ? 'Não pode' : `${quien} não pode`} mover com ${a} e ${b}`,
    acepta: (quien: string, propio: boolean, valor: number) =>
      `${propio ? 'Aceita' : `${quien} aceita`}: o cubo vale ${valor}`,
    notaBarra: 'barra',
    notaFuera: 'fora',
    ganaPartida: (quien: string, propio: boolean, tipo: string, puntos: number) => {
      const p = puntos === 1 ? '1 ponto' : `${puntos} pontos`;
      if (tipo === 'rechazo') {
        return propio
          ? `Ganha a partida: o adversário recusa o dobro (${p})`
          : `${quien} ganha a partida: recusa o dobro (${p})`;
      }
      const como =
        tipo === 'gammon' ? 'um gammon' : tipo === 'backgammon' ? 'um backgammon' : 'a partida';
      return `${propio ? 'Ganha' : `${quien} ganha`} ${como}: ${p}`;
    },
    siguientePartida: 'Partida seguinte',
    aPuntos: (n: number) => (n === 1 ? 'Partida a 1 ponto' : `Match a ${n} pontos`),
    crawford: 'partida Crawford: não se dobra',
    pips: (n: number) => `${n} pips`,
    puntos: (n: number) => (n === 1 ? '1 ponto' : `${n} pontos`),
    clasificacion: 'Pontos do match',
  },
  plakoto: {
    tablero: 'Tabuleiro do Plakoto',
    punto: (
      p: number,
      n: number,
      de: 'tuyas' | 'rival' | null,
      atrapada: 'tuya' | 'rival' | null,
      madre: boolean,
    ) => {
      const pecas = n === 1 ? '1 peça' : `${n} peças`;
      let texto = `ponto ${p}: ${de === null ? 'vazio' : `${pecas} ${de === 'tuyas' ? 'suas' : 'do adversário'}`}`;
      if (atrapada !== null)
        texto += `, prendendo uma ${atrapada === 'tuya' ? 'sua' : 'do adversário'}`;
      if (madre) texto += ' (a mãe)';
      return texto;
    },
    tuTurnoTirar: 'Sua vez: lance os dados',
    atrapa: (quien: string, propio: boolean, n: number) =>
      `${propio ? 'Prende' : `${quien} prende`} ${n === 1 ? 'uma peça' : `${n} peças`}`,
    suelta: (quien: string, propio: boolean, n: number) =>
      `${propio ? 'Solta' : `${quien} solta`} ${n === 1 ? 'uma peça' : `${n} peças`}`,
    ganaPartida: (quien: string, propio: boolean, tipo: string, puntos: number) => {
      const p = puntos === 1 ? '1 ponto' : `${puntos} pontos`;
      if (tipo === 'madre') {
        return propio
          ? `Prende a mãe do adversário e ganha a partida: ${p}`
          : `${quien} prende a sua mãe e ganha a partida: ${p}`;
      }
      if (tipo === 'doble') {
        return `${propio ? 'Ganha' : `${quien} ganha`} a dobrar: ${propio ? 'o adversário não tirou' : 'não tirou'} nenhuma peça (${p})`;
      }
      return `${propio ? 'Ganha' : `${quien} ganha`} a partida: ${p}`;
    },
  },
  fevga: {
    tablero: 'Tabuleiro do Fevga',
    punto: (p: number, n: number, de: 'tuyas' | 'rival' | null) => {
      const pecas = n === 1 ? '1 peça' : `${n} peças`;
      return `ponto ${p}: ${de === null ? 'vazio' : `${pecas} ${de === 'tuyas' ? 'suas' : 'do adversário'}`}`;
    },
    tuTurnoTirar: 'Sua vez: lance os dados',
    ganaPartida: (quien: string, propio: boolean, tipo: string, puntos: number) => {
      const p = puntos === 1 ? '1 ponto' : `${puntos} pontos`;
      if (tipo === 'doble') {
        return `${propio ? 'Ganha' : `${quien} ganha`} a dobrar: ${propio ? 'o adversário não tirou' : 'não tirou'} nenhuma peça (${p})`;
      }
      return `${propio ? 'Ganha' : `${quien} ganha`} a partida: ${p}`;
    },
  },
  ajedrez: {
    tablero: 'Tabuleiro de xadrez',
    letras: { R: 'R', D: 'D', T: 'T', A: 'B', C: 'C' },
    pieza: (tipo: number, blanca: boolean) => {
      const nombre = ['', 'peão', 'cavalo', 'bispo', 'torre', 'dama', 'rei'][tipo] ?? '';
      const femenina = tipo === 4 || tipo === 5;
      return `${nombre} ${blanca ? (femenina ? 'branca' : 'branco') : femenina ? 'preta' : 'preto'}`;
    },
    casilla: (coordenada: string, contenido: string) => `${coordenada}: ${contenido}`,
    vacia: 'vazia',
    decimal: ',',
    tuTurno: 'Sua vez: toque numa peça e depois no destino',
    destino: 'Escolha o destino',
    promocion: 'Escolha a peça do peão que promove',
    variante960: (n: number) => `Xadrez 960 · n.º ${n}`,
    dudaEnroque: 'Você roca ou move o rei sem rocar?',
    enrocar: 'Rocar',
    moverRey: 'Mover o rei',
    turnoDe: (quien: string) => `Vez de ${quien}`,
    juega: (quien: string, jugada: string) => `${quien} joga ${jugada}`,
    jaque: 'Xeque!',
    ofrecerTablas: 'Propor empate',
    ofreceTablas: (quien: string) => `${quien} propõe empate`,
    esperaTablas: 'Propôs empate: à espera da resposta',
    rechazaTablas: (quien: string) => `${quien} recusa o empate`,
    aceptarTablas: 'Aceitar o empate',
    rechazarTablas: 'Recusar',
    rendirse: 'Abandonar',
    confirmarRendirse: 'Tem a certeza de que quer abandonar?',
    si: 'Sim, abandono',
    no: 'Não',
    deshacer: 'Desfazer',
    jugadas: 'Lances da partida',
    motivo: (motivo: string) =>
      ({
        mate: 'Xeque-mate',
        ahogado: 'Rei afogado: empate',
        repeticion: 'Empate por tripla repetição',
        cincuenta: 'Empate pela regra dos 50 lances',
        material: 'Empate por material insuficiente',
        rendicion: 'Abandono',
        tiempo: 'Fim do tempo',
        acuerdo: 'Empate por acordo',
      })[motivo] ?? '',
  },
  continental: {
    contrato: (codigo: string) => {
      const t = [...codigo].filter((x) => x === 'T').length;
      const e = codigo.length - t;
      const trios = ['', 'um trio', 'dois trios', 'três trios', 'quatro trios'][t] ?? '';
      const escadas = ['', 'uma sequência', 'duas sequências', 'três sequências'][e] ?? '';
      return [trios, escadas].filter(Boolean).join(' e ');
    },
    mano: (n: number, total: number) => `Mão ${n} de ${total}`,
    manoCorta: 'Contrato',
    total: 'Total',
    comprasQuedan: (n: number) => (n === 1 ? 'Resta-lhe 1 compra' : `Restam-lhe ${n} compras`),
    bajado: 'baixou',
    faseBajarse: 'Escolha as cartas de todo o contrato e baixe, ou descarte',
    faseColocar: 'Coloque cartas na mesa, troque curingas ou descarte',
    antesBajate: 'Primeiro tem de baixar o contrato',
    unaCarta: 'Escolha uma só carta para a colocar',
    puedesComprar: 'Pode comprar o descarte fora de vez',
    preguntaCompra: (carta: string) => `Compra ${carta}? Leva também uma carta do monte`,
    comprar: 'Comprar',
    dejar: 'Deixar',
    decideCompra: (quien: string) => `${quien} decide se compra o descarte`,
    compra: (quien: string, carta: string) => `${quien} compra ${carta} fora de vez`,
    bajarse: 'Baixar',
    deGolpe: (quien: string) => `${quien} baixa e fecha de uma vez: −10`,
  },
  tamalou: {
    ronda: (n: number, total: number) => `Rodada ${n} de ${total}`,
    rondaCorta: 'Rodada',
    faseTurno: 'Compre do monte, pegue a carta do lixo ou cante «Tamalou!»',
    eligePozo: 'Toque na carta da sua fila que troca pela do lixo',
    faseRobada: 'Toque numa carta da sua fila para a trocar, ou descarte a comprada',
    poderMirar: 'Toque numa das suas cartas viradas para baixo para a espreitar',
    poderEspiar: 'Toque numa carta virada para baixo de um rival para a espiar',
    poderCambiar: 'Toque numa carta sua e depois numa de um rival para as trocar',
    faseIgualar: (carta: string) =>
      `Iguala ${carta}? Toque numa carta da sua fila do mesmo número, ou passe`,
    decideIgualar: (quien: string) => `${quien} decide se iguala`,
    cantar: 'Tamalou!',
    descartar: 'Descartar',
    noUsar: 'Não usar o poder',
    pasar: 'Passar',
    cancelar: 'Cancelar',
    robada: 'A sua carta comprada',
    pozo: 'Lixo',
    mazo: 'Monte',
    carta: (n: number) => `Carta ${n}`,
    vacio: 'Lugar vazio',
    canto: (quien: string, quedan: number) =>
      `${quien} cantou «Tamalou!»: ${quedan === 1 ? 'resta 1 vez' : `restam ${quedan} vezes`}`,
    cantoTu: (quedan: number) =>
      `Cantou «Tamalou!»: ${quedan === 1 ? 'resta 1 vez' : `restam ${quedan} vezes`}`,
    roba: (quien: string) => `${quien} compra do monte`,
    coge: (quien: string, carta: string) => `${quien} pega a carta do lixo e larga ${carta}`,
    cambia: (quien: string, carta: string) => `${quien} fica com a comprada e larga ${carta}`,
    descarta: (quien: string, carta: string) => `${quien} descarta ${carta}`,
    mira: (quien: string, n: number) => `${quien} espreita a sua carta ${n}`,
    espia: (quien: string, de: string, n: number) => `${quien} espia a carta ${n} de ${de}`,
    espiaTe: (quien: string, n: number) => `${quien} espia a sua carta ${n}`,
    intercambia: (quien: string, de: string) => `${quien} troca uma carta com ${de}`,
    intercambiaTe: (quien: string, n: number, suya: number) =>
      `${quien} troca a carta ${suya} dele pela sua carta ${n}`,
    sinPoder: (quien: string) => `${quien} não usa o poder`,
    iguala: (quien: string, carta: string) => `${quien} iguala com ${carta}`,
    fallaIgualar: (quien: string, carta: string) =>
      `${quien} falha ao igualar com ${carta} e compra uma de castigo`,
    finRonda: (n: number) => `Fim da rodada ${n}`,
    sinCantar: 'O monte acabou sem que ninguém cantasse',
    cantoQuien: (quien: string) => `Cantou ${quien}`,
    suma: (n: number) => `Soma ${n}`,
    apunta: (n: number) => `Conta ${n}`,
    siguienteRonda: 'Rodada seguinte',
  },
  omaha: {
    limiteBote: 'Limite do pote',
  },

  pokerChino: {
    mano: (n: number, total: number) => `Mão ${n} de ${total}`,
    tusPuntos: (n: number) => `Seus pontos: ${n}`,
    puntos: (n: number) => (n === 1 || n === -1 ? `${n} ponto` : `${n} pontos`),
    filas: { arriba: 'Em cima', medio: 'No meio', abajo: 'Embaixo' },
    listo: 'Pronto',
    colocando: 'Arrumando…',
    confirmar: 'Confirmar',
    esperando: 'Esperando os outros',
    tocaCarta: 'Toque numa carta e depois na fila onde vai',
    eligeFila: 'Agora toque na fila',
    sinColocar: 'Você tem um natural: não precisa arrumar, confirme',
    avisoFalta:
      'Falta: embaixo tem de valer pelo menos como no meio, e no meio pelo menos como em cima',
    tienesNatural: (nombre: string) => `Você tem um natural: ${nombre}`,
    falta: 'Falta',
    naturales: {
      dragon: 'Dragão',
      seisParejas: 'Seis pares',
      tresEscaleras: 'Três sequências',
      tresColores: 'Três cores',
    },
    conTigo: (puntos: string) => `Você ${puntos}`,
    clasificacion: 'Pontos',
  },

  giley: {
    postura: (n: number) => `Entrada: ${n}`,
    da: 'D',
    daTitulo: 'Dá as cartas',
    fase: (fase: string) =>
      fase === 'envite1'
        ? 'Primeira aposta'
        : fase === 'envite2'
          ? 'Segunda aposta'
          : fase === 'descarte'
            ? 'Descarte'
            : 'Aposta final',
    puntos: (n: number, giley: boolean) =>
      giley ? `${n} pontos: giley!` : plural(n, 'ponto', 'pontos'),
    envite: (n: number) => `aposta ${n}`,
    cambia: (n: number) => (n === 0 ? 'Fica com todas' : `Troca ${n}`),
    descartar: (n: number) =>
      n === 0 ? 'Ficar com todas' : n === 1 ? 'Descartar 1 carta' : `Descartar ${n} cartas`,
    marca: 'Toque nas cartas que quer descartar',
    tuTurno: 'Sua vez',
    paso: 'Passo',
    noQuiero: 'Desisto',
    acepto: (n: number) => `Pago ${n}`,
    envido: (n: number) => `Aposto ${n}`,
    reenvido: (n: number) => `Aumento para ${n}`,
    conTodo: 'Tudo',
    fuera: 'Desistiu',
    accion: (quien: string, tipo: string, cantidad: number) => {
      if (tipo === 'cambiar') {
        return cantidad === 0 ? `${quien} fica com todas` : `${quien} troca ${cantidad}`;
      }
      if (tipo === 'retirarse') return `${quien} desiste`;
      if (tipo === 'pasar') return `${quien} passa`;
      if (tipo === 'igualar') return `${quien} paga`;
      return `${quien} aposta até ${cantidad}`;
    },
  },

  eleusis: {
    ronda: (n: number, total: number) => `Rodada ${n} de ${total}`,
    regla: 'Regra',
    reglas: {
      alternarColor: 'Alternar vermelho e preto',
      mismoColor: 'Mesma cor que a anterior',
      mismoPalo: 'Mesmo naipe que a anterior',
      paloONumero: 'Mesmo naipe ou mesmo número que a anterior',
      alternarParidad: 'Alternar par e ímpar',
      mismaParidad: 'Mesma paridade que a anterior',
      alternarAltoBajo: 'Alternar alta (8 a K) e baixa (Ás a 7)',
      siguientePalo: 'O naipe seguinte: espadas, copas, ouros, paus',
      cerca: 'De 1 a 3 de diferença da anterior, dando a volta',
      subir: 'De 1 a 6 acima da anterior, dando a volta',
      colorDiceParidad: 'Depois de uma vermelha, par; depois de uma preta, ímpar',
      paridadDiceColor: 'Depois de uma par, vermelha; depois de uma ímpar, preta',
      colorDicePalo: 'Depois de uma preta, vermelha; depois de uma vermelha, o mesmo naipe',
      mismoColorOtroNumero: 'Mesma cor e número diferente da anterior',
      alternarPrimo: 'Alternar primo (2, 3, 5, 7, J, K) e não primo',
      otroPaloMismaParidad: 'Naipe diferente e mesma paridade que a anterior',
    },
    faseJugar: 'Toque numa carta para a jogar, diga «Não tenho jogada» ou adivinhe a regra',
    sinJugada: 'Não tenho jogada',
    adivinar: 'Adivinhar a regra',
    eligeRegla: 'Qual é a regra?',
    cancelar: 'Cancelar',
    fila: 'A fila',
    rechazadas: (n: number) => (n === 1 ? '1 rejeitada' : `${n} rejeitadas`),
    descartadas: 'Regras descartadas',
    mazo: (n: number) => `Monte: ${n}`,
    cartas: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
    juega: (quien: string, carta: string, correcta: boolean) =>
      correcta ? `${quien} joga ${carta}: certa` : `${quien} joga ${carta}: não vale, compra`,
    jugaste: (carta: string, correcta: boolean) =>
      correcta ? `${carta}: certa` : `${carta}: não vale, compra`,
    sinJugadaRazon: (quien: string) => `${quien} não tinha jogada: fica com menos 4 cartas`,
    sinJugadaError: (quien: string, carta: string) => `${quien} tinha jogada (${carta}) e compra 3`,
    adivina: (quien: string, regla: string, acierto: boolean) =>
      acierto ? `${quien} adivinha a regra: «${regla}»` : `${quien} diz «${regla}» e não é`,
    finRonda: (n: number) => `Fim da rodada ${n}`,
    laRegla: (regla: string) => `A regra era: «${regla}»`,
    terminaSinCartas: (quien: string) => `${quien} ficou sem cartas`,
    terminaAdivino: (quien: string) => `${quien} adivinhou a regra`,
    terminaMazo: 'O monte acabou',
    apunta: (n: number) => `Conta ${n}`,
    siguienteRonda: 'Rodada seguinte',
  },
} satisfies Pick<
  Textos,
  | 'preference'
  | 'truco'
  | 'schafkopf'
  | 'tressette'
  | 'scopa'
  | 'cirulla'
  | 'rams'
  | 'crapette'
  | 'cuatroEnRaya'
  | 'domino'
  | 'matador'
  | 'trenMexicano'
  | 'garrafina'
  | 'poquerDados'
  | 'dudo'
  | 'farkle'
  | 'cerdo'
  | 'generala'
  | 'reversi'
  | 'molino'
  | 'damas'
  | 'backgammon'
  | 'plakoto'
  | 'fevga'
  | 'ajedrez'
  | 'continental'
  | 'tamalou'
  | 'eleusis'
  | 'giley'
  | 'pokerChino'
  | 'omaha'
  | 'boston'
  | 'escaleraCuarenta'
  | 'fiveHundred'
>;
