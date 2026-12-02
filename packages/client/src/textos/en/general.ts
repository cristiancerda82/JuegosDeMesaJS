import type { Textos } from '../../textos';
import { TU } from './comun';

/** English: online play, statistics, end of game, ads, cards and other general texts. */
export const GENERAL = {
  red: {
    /** Room server errors, by code (`CodigoError` in the protocol). */
    errores: {
      'mensaje-invalido': 'Invalid message',
      'juego-desconocido': 'That game can’t be played online',
      'config-invalida': 'The game options are not valid',
      'sin-sala': 'There is no room with that code',
      'sala-llena': 'The room is full',
      empezada: 'The game has already started',
      'no-empezada': 'The game hasn’t started yet',
      'no-en-sala': 'You are not in any room',
      'ya-en-sala': 'You are already in a room',
      'no-anfitrion': 'Only the host can do that',
      'asiento-ocupado': 'That seat is taken',
      testigo: 'You can’t go back to that room',
      'accion-ilegal': 'That move is not allowed',
      desfase: 'The game has changed: try again',
      'servidor-lleno': 'The server is full: try again later',
      'demasiadas-salas': 'You already have too many rooms open: close one before creating another',
      'demasiados-mensajes': 'Too many messages',
    },
    titulo: 'Play online',
    nombre: 'Your name',
    servidor: 'Server',
    servidorDesc: 'The address of the room server (for example ws://192.168.1.20:8787).',
    servidorInseguro:
      'The app can only use secure servers, starting with wss://. To play with a server on your local network (ws://), open the game in your browser.',
    crear: 'Create room',
    crearDesc: 'Choose the game and its options; the others will join with the code.',
    unirse: 'Join',
    codigo: 'Room code',
    entrar: 'Enter',
    elegirJuego: 'Choose the game',
    empezarEnRed: 'Start online',
    nombreEnRed: 'Your name online',
    permitirAsistido: 'Allow assisted mode',
    permitirAsistidoDesc:
      'Each player can turn it on at the table to get suggested moves and an explanation of why.',
    conAsistido: 'Assisted mode allowed: each player can turn it on at the table.',
    sinAsistido: 'No assisted mode.',
    invitar: 'Invite',
    invitarTitulo: 'Invite to the room',
    invitacion: (juego: string, codigo: string, enlace: string) =>
      `Play ${juego} with me! Join room ${codigo}: ${enlace}`,
    whatsapp: 'WhatsApp',
    copiarEnlace: 'Copy link',
    enlaceCopiado: 'Link copied',
    cerrar: 'Close',
    volver: '← Back',
    conectando: 'Connecting…',
    reconectando: 'Connection lost. Reconnecting…',
    sinConexion: 'Can’t connect to the server',
    faltaNombre: 'Type your name (1 to 20 characters)',
    faltaCodigo: 'Type the 5-letter code',
    sala: (codigo: string) => `Room ${codigo}`,
    copiar: 'Copy code',
    copiado: 'Copied',
    asiento: (n: number) => `Seat ${n + 1}`,
    libre: 'AI',
    tu: 'you',
    anfitrion: 'host',
    pareja: (n: number) => `Team ${n + 1}`,
    sentarse: 'Sit here',
    empezar: 'Start',
    esperandoAnfitrion: 'Waiting for the host to start the game…',
    libresIA: 'The AI will play the empty seats.',
    nivel: (nivel: string) => `AI: ${nivel}`,
    conectado: 'connected',
    desconectado: 'disconnected',
    relevado: 'AI playing',
    ia: 'AI',
    revancha: 'Rematch',
    esperandoRevancha: 'Waiting for the host to ask for a rematch…',
    salir: 'Leave the room',
    confirmarSalir: 'Are you sure you want to leave the room?',
  },

  errores: {
    noSePudoEmpezar: 'The game could not be started with those options.',
  },

  /** Poker hands by their category in the engine, from lowest to highest. */
  manosPoker: {
    cartaAlta: 'High card',
    pareja: 'Pair',
    doblePareja: 'Two pair',
    trio: 'Three of a kind',
    escalera: 'Straight',
    color: 'Flush',
    full: 'Full house',
    poker: 'Four of a kind',
    escaleraColor: 'Straight flush',
  },

  estadisticas: {
    titulo: 'Statistics',
    vacio: 'You haven’t finished any games yet. Play one and you’ll see how you’re doing here!',
    total: (jugadas: number, ganadas: number, porcentaje: number) =>
      `${jugadas} ${jugadas === 1 ? 'game finished' : 'games finished'}, ${ganadas} won (${porcentaje}%)`,
    jugadas: 'Played',
    ganadas: 'Won',
    empatadas: 'Drawn',
    perdidas: 'Lost',
    victorias: 'Wins',
    racha: 'Streak',
    mejorRacha: 'Best streak',
    mejorTiempo: 'Best time',
    menosMovimientos: 'Fewest moves',
    mejorPuntuacion: 'Best score',
    borrar: 'Clear statistics',
    confirmarBorrar: 'Are you sure you want to clear all the statistics? This can’t be undone.',
    rachaEnCurso: (n: number) => `${n} wins in a row`,
    nuevaMejorRacha: 'Your best streak!',
    recordTiempo: 'New time record!',
    recordMovimientos: 'New moves record!',
    recordPuntos: 'New points record!',
  },

  fin: {
    victoria: 'You won!',
    derrota: 'You lost',
    empate: 'Draw',
    abandono: 'Game abandoned',
    solitarioGanado: 'Solitaire completed!',
    puntos: 'Points',
    manos: 'Hands won',
    revancha: 'Play again',
    menu: 'Back to the menu',
    resumenKlondike: (movs: number, tiempo: string) => `${movs} moves in ${tiempo}`,
    resumenSpider: (escaleras: number, movs: number, tiempo: string) =>
      `${escaleras} of 8 sequences, ${movs} moves in ${tiempo}`,
    resumenGolf: (movs: number, tiempo: string) => `${movs} moves in ${tiempo}`,
    resumenPiramide: (movs: number, tiempo: string) => `${movs} moves in ${tiempo}`,
    resumenFreeCell: (numero: number, movs: number, tiempo: string) =>
      `Game #${numero}: ${movs} moves in ${tiempo}`,
    porTute: (quien: string) =>
      quien === TU ? 'The hand ended with your tute.' : `The hand ended with ${quien}’s tute.`,
    detallePuntos: 'Includes declarations and the 10 for the last trick.',
    manosJugadas: (n: number) =>
      n === 1 ? 'Game decided in one hand.' : `Game decided in ${n} hands.`,
    /** In Guiñote, if nobody reaches the target another round is played. */
    manosJugadasDeVueltas: (n: number) =>
      n === 1 ? 'Game decided in one hand.' : `Game decided in ${n} hands (with a second round).`,
  },

  anuncios: {
    pista: 'Hint ▶',
    pistaEtiqueta: 'Hint (with an ad)',
    pistaPregunta: 'You have used this game’s free hints. Watch a short ad for another one?',
    verAnuncio: 'Watch ad',
    cancelar: 'Not now',
    quitar: (precio: string | null) => (precio ? `Remove ads (${precio})` : 'Remove ads'),
    sinAnuncios: 'No ads ✓',
    restaurar: 'Restore purchase',
    privacidad: 'Ad privacy',
    avisos: {
      pendiente: 'The payment is pending: the ads will be removed as soon as it completes.',
      error: 'Couldn’t reach Google Play. Try again later.',
      'sin-compra': 'There is no “Remove ads” purchase on this Google account.',
    },
  },

  cartas: {
    diseno: 'Card design',
    temas: {
      minimal: 'Minimal',
      castizo: 'Castizo',
      napolitano: 'Neapolitan',
      victoriano: 'Victorian',
      'esp-tradicional': 'Traditional',
      'esp-clasica': 'Classic',
      'esp-egipto': 'Egyptian',
      'esp-espacial': 'Space',
      'esp-fantasia': 'Fantasy',
      'esp-horror': 'Horror',
      'esp-mitologia': 'Mythology',
      'esp-muertos': 'Day of the Dead',
      'esp-navidad': 'Christmas',
      'esp-piratas': 'Pirates',
      'esp-samurai': 'Samurai',
      'fr-tradicional': 'Traditional',
      'fr-antiguos': 'Antique',
      'fr-clasicos': 'Classic',
      'fr-egipto': 'Egyptian',
      'fr-espacial': 'Space',
      'fr-fantasia': 'Fantasy',
      'fr-gala': 'Gala',
      'fr-horror': 'Horror',
      'fr-mitologia': 'Mythology',
      'fr-muertos': 'Day of the Dead',
      'fr-navidad': 'Christmas',
      'fr-piratas': 'Pirates',
      'fr-samurai': 'Samurai',
    },
    temaDe: (baraja: string) => `${baraja[0]!.toUpperCase()}${baraja.slice(1)} design`,
    figurasEspanolas: { 10: 'Jack', 11: 'Knight', 12: 'King' } as Record<number, string>,
    figurasFrancesas: { 1: 'Ace', 11: 'Jack', 12: 'Queen', 13: 'King', 14: 'Knight' } as Record<
      number,
      string
    >,
    as: 'Ace',
    comodin: 'Joker',
    triunfo: (n: number) => `Trump ${n}`,
    excusa: 'Excuse',
    palos: {
      oros: 'coins',
      copas: 'cups',
      espadas: 'swords',
      bastos: 'clubs',
      picas: 'spades',
      corazones: 'hearts',
      diamantes: 'diamonds',
      treboles: 'clubs',
    } as Record<string, string>,
    nombre: (valor: string, palo: string) => `${valor} of ${palo}`,
    dorso: 'Face-down card',
    muestrario: 'All the cards',
    barajaEspanola: 'Spanish deck',
    barajaFrancesa: 'French deck',
    barajaTarot: 'Tarot deck',
    dorsos: 'Backs',
  },

  dorsos: { azul: 'Blue', rojo: 'Red', verde: 'Green' } as Record<string, string>,

  velocidades: { rapida: 'Fast', normal: 'Normal', pausada: 'Slow' },
} satisfies Pick<
  Textos,
  | 'red'
  | 'errores'
  | 'manosPoker'
  | 'estadisticas'
  | 'fin'
  | 'anuncios'
  | 'cartas'
  | 'dorsos'
  | 'velocidades'
>;
