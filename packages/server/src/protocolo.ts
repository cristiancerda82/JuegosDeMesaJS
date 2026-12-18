import {
  IDS_JUEGOS_EN_RED,
  NIVELES_IA,
  type Asiento,
  type Fin,
  type IdJuegoRed,
  type NivelIA,
} from '@juegos/engine';

/**
 * Protocolo entre el cliente y el servidor de salas (spec partidas-en-red; design, decisión 3).
 * Mensajes JSON con un campo `tipo`. Sin dependencias de Node: lo importa también el cliente.
 */

// ── Apps ─────────────────────────────────────────────────────────────────────

/**
 * Las apps que atiende el servidor (change salas-de-realchess3d): cada sala, y cada jugador del
 * vestíbulo, es de una. Los mensajes sin `app` son de `juegos-de-mesa`, como los de los clientes
 * publicados antes.
 */
export const IDS_APPS = ['juegos-de-mesa', 'realchess3d'] as const;
export type IdApp = (typeof IDS_APPS)[number];
export const APP_POR_DEFECTO: IdApp = 'juegos-de-mesa';

/**
 * Los ids de los juegos en red de cada app. Solo los ids: los juegos están en los catálogos del
 * servidor (`catalogos.ts`), para que el cliente de esta suite no cargue los de otras apps.
 */
export const IDS_JUEGOS_DE_APP: Readonly<Record<IdApp, readonly string[]>> = {
  'juegos-de-mesa': IDS_JUEGOS_EN_RED,
  realchess3d: ['cubo', 'plano'],
};

const esApp = (x: unknown): x is IdApp => (IDS_APPS as readonly unknown[]).includes(x);

/** Un juego en red de alguna app; si es de la app del mensaje lo decide el servidor. */
const esJuegoDeAlgunaApp = (x: unknown): x is string =>
  typeof x === 'string' && IDS_APPS.some((app) => IDS_JUEGOS_DE_APP[app].includes(x));

// ── Del cliente al servidor ──────────────────────────────────────────────────

export type MensajeCliente =
  | {
      readonly tipo: 'crear';
      /** Un juego del catálogo de la app; si no lo es, `juego-desconocido`. */
      readonly juego: string;
      /** Si falta, `juegos-de-mesa`. */
      readonly app?: IdApp;
      readonly config: unknown;
      readonly nivel: NivelIA;
      readonly nombre: string;
      /** El anfitrión permite el modo asistido; si falta (clientes anteriores), no. */
      readonly asistido?: boolean;
      /** La sala responde a esta petición de partida aceptada (change jugadores-conectados). */
      readonly peticion?: string;
    }
  | {
      readonly tipo: 'unirse';
      readonly codigo: string;
      readonly nombre: string;
      readonly app?: IdApp;
    }
  | {
      readonly tipo: 'volver';
      readonly codigo: string;
      readonly testigo: string;
      readonly app?: IdApp;
    }
  | { readonly tipo: 'asiento'; readonly asiento: Asiento }
  | { readonly tipo: 'empezar' }
  | { readonly tipo: 'revancha' }
  /** `n`: número de jugadas de la partida que el cliente ha visto al decidir. */
  | { readonly tipo: 'jugar'; readonly accion: unknown; readonly n: number }
  | { readonly tipo: 'pausa'; readonly activa: boolean }
  /** Propone terminar la partida antes, con el marcador de las manos jugadas. */
  | { readonly tipo: 'proponer-fin' }
  /** Acepta o rechaza la propuesta abierta de terminar antes. */
  | { readonly tipo: 'votar-fin'; readonly acepta: boolean }
  | { readonly tipo: 'salir' }
  | { readonly tipo: 'ping' }
  // Vestíbulo (change jugadores-conectados).
  /** Entra o actualiza sus datos en la lista de «Jugar en red». */
  | {
      readonly tipo: 'presencia';
      readonly nombre: string;
      readonly plataforma: Plataforma;
      readonly visible: boolean;
      /** Nombres que ha silenciado: ni los ve ni recibe sus avisos. */
      readonly silenciados: readonly string[];
      /** Solo ve, y solo avisa, a los jugadores de su app. */
      readonly app?: IdApp;
    }
  | { readonly tipo: 'ausencia' }
  /** Desde la web, pide partida a un jugador de la app. */
  | { readonly tipo: 'pedir'; readonly a: string; readonly juego: string }
  /** Desde la sala, invita a un jugador de la lista. */
  | { readonly tipo: 'invitar'; readonly a: string; readonly silenciados?: readonly string[] }
  | { readonly tipo: 'responder'; readonly aviso: string; readonly acepta: boolean };

export type Plataforma = 'app' | 'web';

/** Una sala que espera jugadores, en «Partidas abiertas». */
export interface SalaAbierta {
  readonly codigo: string;
  readonly juego: IdJuegoRed;
  /** Nombre del anfitrión. */
  readonly anfitrion: string;
  readonly ocupados: number;
  readonly asientos: number;
  /** Milisegundos para que empiece sola. */
  readonly quedanMs: number;
  /** Las opciones de la sala, solo en las de RealChess3d: su web dice qué variante se juega. */
  readonly config?: unknown;
}

/** Un jugador de la lista de «Jugar en red». */
export interface Presente {
  /** Identificador efímero, solo para avisarle. */
  readonly id: string;
  readonly nombre: string;
  readonly plataforma: Plataforma;
  /** `avisando`: tiene un aviso sin responder. */
  readonly estado: 'libre' | 'avisando';
}

// ── Del servidor al cliente ──────────────────────────────────────────────────
//
// Los campos `juego` van tipados como `IdJuegoRed`, que es lo que recibe un cliente de esta
// suite: el servidor solo le manda salas, partidas abiertas y avisos de su app. Un cliente de otra
// app recibe ahí los ids de su catálogo (`IDS_JUEGOS_DE_APP`).

export interface InfoAsiento {
  readonly nombre: string;
  readonly conectado: boolean;
  /** La IA está jugando por él (lleva desconectado más de lo permitido). */
  readonly relevado: boolean;
}

/** Una votación abierta para terminar la partida antes (spec partidas-en-red). */
export interface VotacionFin {
  readonly propone: Asiento;
  /** Los que votan: los humanos conectados al proponer, menos los que se han ido. */
  readonly votantes: readonly Asiento[];
  readonly aceptan: readonly Asiento[];
  /** Milisegundos que quedan para que caduque. */
  readonly quedanMs: number;
  /** El resultado con el que terminaría la partida. */
  readonly marcador: Fin;
}

/** El reloj de una partida en red, tal como lo envía el servidor. */
export interface RelojPartida {
  readonly restante: readonly number[];
  /** El asiento cuyo reloj corre, o `null` si está parado. */
  readonly corre: Asiento | null;
}

export type CodigoError =
  | 'mensaje-invalido'
  | 'juego-desconocido'
  | 'config-invalida'
  | 'sin-sala'
  | 'sala-llena'
  | 'empezada'
  | 'no-empezada'
  | 'no-en-sala'
  | 'ya-en-sala'
  | 'no-anfitrion'
  | 'asiento-ocupado'
  | 'testigo'
  | 'accion-ilegal'
  | 'desfase'
  | 'servidor-lleno'
  | 'demasiadas-salas'
  | 'demasiados-mensajes'
  | 'sin-fin-anticipado'
  | 'votacion-abierta'
  | 'espera-para-proponer'
  | 'sin-votacion'
  | 'vestibulo-lleno'
  | 'no-en-vestibulo'
  | 'jugador-no-disponible'
  | 'demasiados-avisos'
  | 'aviso-pendiente'
  | 'sin-aviso'
  | 'nombre-no-permitido';

export type MensajeServidor =
  | {
      readonly tipo: 'entrada';
      readonly codigo: string;
      readonly asiento: Asiento;
      readonly testigo: string;
    }
  | {
      readonly tipo: 'sala';
      readonly codigo: string;
      readonly juego: IdJuegoRed;
      readonly config: unknown;
      readonly nivel: NivelIA;
      /** Modo asistido permitido por el anfitrión (spec modo-asistido). */
      readonly asistido: boolean;
      readonly anfitrion: Asiento;
      /** `null`: asiento libre (lo juega la IA). */
      readonly asientos: readonly (InfoAsiento | null)[];
      readonly empezada: boolean;
      /** Número de partida en la sala (sube con cada revancha). */
      readonly partida: number;
      /** El juego y la partida admiten terminar antes ahora. Ausente en servidores anteriores. */
      readonly puedeTerminar?: boolean;
      /** La votación para terminar antes que está abierta, o `null`. */
      readonly votacion?: VotacionFin | null;
      /** Quién propuso la última votación que se rechazó o caducó, una sola vez. */
      readonly rechazada?: Asiento | null;
      /** Milisegundos para que empiece sola, o `null` (change salas-abiertas). */
      readonly empiezaEnMs?: number | null;
    }
  | {
      readonly tipo: 'partida';
      readonly partida: number;
      /** Jugadas aplicadas: el cliente lo devuelve al jugar. */
      readonly n: number;
      readonly vista: unknown;
      readonly legales: readonly unknown[];
      readonly fin: Fin | null;
      /** Asiento de la IA que va a jugar, o `null`. */
      readonly piensa: Asiento | null;
      /**
       * El reloj que mide el servidor (change reloj-ajedrez-red): lo que le queda a cada asiento
       * al enviar el mensaje, en milisegundos, y qué asiento corre. `null` sin reloj; ausente en
       * servidores anteriores.
       */
      readonly reloj?: RelojPartida | null;
    }
  // Vestíbulo (change jugadores-conectados).
  | {
      readonly tipo: 'presentes';
      readonly yo: string;
      readonly lista: readonly Presente[];
      /** Salas que esperan jugadores (change salas-abiertas). */
      readonly salas?: readonly SalaAbierta[];
    }
  | {
      readonly tipo: 'aviso';
      readonly id: string;
      /** Nombre de quien invita o pide partida. */
      readonly de: string;
      readonly aviso: 'invitacion' | 'peticion';
      readonly juego: IdJuegoRed;
      /** Código de la sala, en las invitaciones. */
      readonly codigo: string | null;
      readonly quedanMs: number;
    }
  /** El aviso recibido ya no vale: caducó o quien lo mandó se fue. */
  | { readonly tipo: 'aviso-cerrado'; readonly id: string }
  /** Respuesta al aviso que se mandó. */
  | {
      readonly tipo: 'respuesta';
      readonly aviso: string;
      readonly acepta: boolean;
      readonly nombre: string;
    }
  /** La petición de partida se aceptó y la sala está creada: hay que unirse a ella. */
  | { readonly tipo: 'entra'; readonly codigo: string }
  | { readonly tipo: 'error'; readonly codigo: CodigoError; readonly mensaje: string }
  | { readonly tipo: 'pong' };

export const MENSAJES_ERROR: Readonly<Record<CodigoError, string>> = {
  'mensaje-invalido': 'Mensaje no válido',
  'juego-desconocido': 'Ese juego no se puede jugar en red',
  'config-invalida': 'Las opciones del juego no son válidas',
  'sin-sala': 'No hay ninguna sala con ese código',
  'sala-llena': 'La sala está llena',
  empezada: 'La partida ya ha empezado',
  'no-empezada': 'La partida aún no ha empezado',
  'no-en-sala': 'No estás en ninguna sala',
  'ya-en-sala': 'Ya estás en una sala',
  'no-anfitrion': 'Solo el anfitrión puede hacerlo',
  'asiento-ocupado': 'Ese asiento no está libre',
  testigo: 'No se puede volver a esa sala',
  'accion-ilegal': 'Esa jugada no está permitida',
  desfase: 'La partida ha cambiado: vuelve a intentarlo',
  'servidor-lleno': 'El servidor está lleno: inténtalo más tarde',
  'demasiadas-salas': 'Ya tienes demasiadas salas abiertas: cierra alguna antes de crear otra',
  'demasiados-mensajes': 'Demasiados mensajes',
  'sin-fin-anticipado': 'Esta partida no se puede terminar antes',
  'votacion-abierta': 'Ya hay una votación abierta para terminar',
  'espera-para-proponer': 'Espera un poco antes de volver a proponer terminar',
  'sin-votacion': 'No hay ninguna votación abierta',
  'vestibulo-lleno': 'Hay demasiados jugadores en la lista: inténtalo más tarde',
  'no-en-vestibulo': 'No estás en la lista de jugadores',
  'jugador-no-disponible': 'Ese jugador ya no está disponible',
  'demasiados-avisos': 'Has mandado demasiadas invitaciones: espera un minuto',
  'aviso-pendiente': 'Ya le has mandado una invitación: espera su respuesta',
  'sin-aviso': 'Esa invitación ya no vale',
  'nombre-no-permitido': 'Ese nombre no está permitido',
};

// ── Validación ───────────────────────────────────────────────────────────────

export const TAMANO_MAXIMO = 16 * 1024;
export const NOMBRE_MAXIMO = 20;
/** Letras de los códigos: sin I, L, O ni U, que se confunden. */
export const LETRAS_CODIGO = 'ABCDEFGHJKMNPQRSTVWXYZ';
export const LARGO_CODIGO = 5;

const esObjeto = (x: unknown): x is Record<string, unknown> =>
  typeof x === 'object' && x !== null && !Array.isArray(x);

const esNombre = (x: unknown): x is string =>
  typeof x === 'string' && x.trim().length >= 1 && x.trim().length <= NOMBRE_MAXIMO;

const esCodigo = (x: unknown): x is string =>
  typeof x === 'string' &&
  x.length === LARGO_CODIGO &&
  [...x].every((l) => LETRAS_CODIGO.includes(l));

/** Identificador efímero del vestíbulo (de un jugador o de un aviso). */
const esId = (x: unknown): x is string => typeof x === 'string' && /^[0-9a-f]{8,32}$/.test(x);

/** Lista de nombres silenciados: como mucho 100. */
const esNombres = (x: unknown): x is string[] =>
  Array.isArray(x) &&
  x.length <= 100 &&
  x.every((n) => typeof n === 'string' && n.length <= NOMBRE_MAXIMO);

const esEntero = (x: unknown): x is number =>
  typeof x === 'number' && Number.isInteger(x) && x >= 0;

/** Normaliza un código escrito por el jugador: mayúsculas, sin espacios. */
export const normalizarCodigo = (texto: string) => texto.trim().toUpperCase().replace(/\s+/g, '');

/** Lee un mensaje del cliente; `null` si no es válido. */
export function leerMensajeCliente(texto: string): MensajeCliente | null {
  if (texto.length > TAMANO_MAXIMO) return null;
  let m: unknown;
  try {
    m = JSON.parse(texto);
  } catch {
    return null;
  }
  if (!esObjeto(m)) return null;
  if (m.app !== undefined && !esApp(m.app)) return null;
  const app: IdApp = m.app ?? APP_POR_DEFECTO;
  switch (m.tipo) {
    case 'crear':
      if (!esJuegoDeAlgunaApp(m.juego) || !esObjeto(m.config) || !esNombre(m.nombre)) return null;
      if (!NIVELES_IA.includes(m.nivel as NivelIA)) return null;
      if (m.asistido !== undefined && typeof m.asistido !== 'boolean') return null;
      if (m.peticion !== undefined && !esId(m.peticion)) return null;
      return {
        tipo: 'crear',
        juego: m.juego,
        app,
        config: m.config,
        nivel: m.nivel as NivelIA,
        nombre: m.nombre.trim(),
        asistido: m.asistido === true,
        ...(m.peticion !== undefined ? { peticion: m.peticion } : {}),
      };
    case 'presencia':
      if (!esNombre(m.nombre) || (m.plataforma !== 'app' && m.plataforma !== 'web')) return null;
      if (typeof m.visible !== 'boolean' || !esNombres(m.silenciados)) return null;
      return {
        tipo: 'presencia',
        nombre: m.nombre.trim(),
        plataforma: m.plataforma,
        visible: m.visible,
        silenciados: m.silenciados,
        app,
      };
    case 'pedir':
      return esId(m.a) && esJuegoDeAlgunaApp(m.juego)
        ? { tipo: 'pedir', a: m.a, juego: m.juego }
        : null;
    case 'invitar':
      if (!esId(m.a) || (m.silenciados !== undefined && !esNombres(m.silenciados))) return null;
      return { tipo: 'invitar', a: m.a, ...(m.silenciados ? { silenciados: m.silenciados } : {}) };
    case 'responder':
      if (!esId(m.aviso) || typeof m.acepta !== 'boolean') return null;
      return { tipo: 'responder', aviso: m.aviso, acepta: m.acepta };
    case 'ausencia':
      return { tipo: 'ausencia' };
    case 'unirse':
      if (!esCodigo(m.codigo) || !esNombre(m.nombre)) return null;
      return { tipo: 'unirse', codigo: m.codigo, nombre: m.nombre.trim(), app };
    case 'volver':
      if (!esCodigo(m.codigo) || typeof m.testigo !== 'string' || m.testigo.length > 64)
        return null;
      return { tipo: 'volver', codigo: m.codigo, testigo: m.testigo, app };
    case 'asiento':
      return esEntero(m.asiento) ? { tipo: 'asiento', asiento: m.asiento } : null;
    case 'jugar':
      if (!esEntero(m.n) || m.accion === undefined) return null;
      return { tipo: 'jugar', accion: m.accion, n: m.n };
    case 'pausa':
      return typeof m.activa === 'boolean' ? { tipo: 'pausa', activa: m.activa } : null;
    case 'votar-fin':
      return typeof m.acepta === 'boolean' ? { tipo: 'votar-fin', acepta: m.acepta } : null;
    case 'proponer-fin':
    case 'empezar':
    case 'revancha':
    case 'salir':
    case 'ping':
      return { tipo: m.tipo };
    default:
      return null;
  }
}
