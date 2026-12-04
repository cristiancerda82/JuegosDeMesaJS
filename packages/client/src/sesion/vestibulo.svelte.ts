import type { IdJuegoRed } from '@juegos/engine';
import type {
  MensajeCliente,
  MensajeServidor,
  Plataforma,
  Presente,
  SalaAbierta,
} from '@juegos/server/protocolo';
import { T } from '../textos';

/**
 * La lista de jugadores de «Jugar en red» (change jugadores-conectados): una conexión aparte con
 * el servidor mientras se está en esa pantalla, con la presencia, la lista en vivo y los avisos
 * de invitación y de petición de partida.
 */

export type Aviso = Extract<MensajeServidor, { tipo: 'aviso' }>;
export type RespuestaAviso = Extract<MensajeServidor, { tipo: 'respuesta' }>;

// ── Lo que se recuerda en el dispositivo ─────────────────────────────────────

const CLAVE_SILENCIADOS = 'juegos-de-mesa/red/silenciados';
const CLAVE_VISIBLE = 'juegos-de-mesa/red/visible';

export function silenciadosGuardados(): string[] {
  try {
    const s = JSON.parse(localStorage.getItem(CLAVE_SILENCIADOS) ?? '[]') as unknown;
    return Array.isArray(s)
      ? s.filter((n): n is string => typeof n === 'string').slice(0, 100)
      : [];
  } catch {
    return [];
  }
}

function guardarSilenciados(nombres: readonly string[]) {
  try {
    localStorage.setItem(CLAVE_SILENCIADOS, JSON.stringify(nombres));
  } catch {
    // Sin almacenamiento: vale solo para esta visita.
  }
}

export function visibleGuardado(): boolean {
  try {
    return localStorage.getItem(CLAVE_VISIBLE) !== 'no';
  } catch {
    return true;
  }
}

function guardarVisible(visible: boolean) {
  try {
    localStorage.setItem(CLAVE_VISIBLE, visible ? 'si' : 'no');
  } catch {
    // Sin almacenamiento: vale solo para esta visita.
  }
}

// ── Conexión ─────────────────────────────────────────────────────────────────

/** El servidor cierra una conexión callada a los 60 s: un ping cada 20 s la mantiene. */
const CADA_PING_MS = 20_000;
const ESPERA_RECONEXION_MS = 3000;

export class VestibuloRed {
  readonly servidor: string;
  readonly plataforma: Plataforma;
  lista = $state.raw<readonly Presente[]>([]);
  /** Salas que esperan jugadores (change salas-abiertas). */
  salas = $state.raw<readonly SalaAbierta[]>([]);
  /** Mi identificador en la lista. */
  yo = $state<string | null>(null);
  /** Avisos recibidos sin responder, el más antiguo primero. */
  avisos = $state.raw<readonly Aviso[]>([]);
  /** La respuesta al último aviso que mandé. */
  respuesta = $state.raw<RespuestaAviso | null>(null);
  /** El aviso que mandé y espera respuesta: a quién y a qué juego. */
  esperando = $state.raw<{ readonly nombre: string; readonly juego: IdJuegoRed } | null>(null);
  /** Código de la sala en la que hay que entrar (petición aceptada). */
  entra = $state<string | null>(null);
  error = $state<string | null>(null);
  silenciados = $state.raw<readonly string[]>(silenciadosGuardados());
  visible = $state(visibleGuardado());

  #socket: WebSocket | null = null;
  #nombre: string | null = null;
  #cerrado = false;
  #ping: ReturnType<typeof setInterval> | null = null;
  #reintento: ReturnType<typeof setTimeout> | null = null;

  constructor(servidor: string, plataforma: Plataforma) {
    this.servidor = servidor;
    this.plataforma = plataforma;
    this.#abrir();
  }

  /** Entra en la lista con este nombre (o lo actualiza). */
  presencia(nombre: string): void {
    this.#nombre = nombre.trim();
    this.#enviarPresencia();
  }

  cambiarVisible(visible: boolean): void {
    this.visible = visible;
    guardarVisible(visible);
    this.#enviarPresencia();
  }

  silenciar(nombre: string): void {
    if (this.silenciados.some((n) => n.toLowerCase() === nombre.toLowerCase())) return;
    this.silenciados = [...this.silenciados, nombre];
    guardarSilenciados(this.silenciados);
    // Sus avisos pendientes se descartan.
    this.avisos = this.avisos.filter((a) => a.de.toLowerCase() !== nombre.toLowerCase());
    this.#enviarPresencia();
  }

  quitarSilencio(nombre: string): void {
    this.silenciados = this.silenciados.filter((n) => n !== nombre);
    guardarSilenciados(this.silenciados);
    this.#enviarPresencia();
  }

  pedir(presente: Presente, juego: IdJuegoRed): void {
    this.respuesta = null;
    this.esperando = { nombre: presente.nombre, juego };
    this.#enviar({ tipo: 'pedir', a: presente.id, juego });
  }

  responder(aviso: Aviso, acepta: boolean): void {
    this.avisos = this.avisos.filter((a) => a.id !== aviso.id);
    this.#enviar({ tipo: 'responder', aviso: aviso.id, acepta });
  }

  cerrar(): void {
    this.#cerrado = true;
    this.#enviar({ tipo: 'ausencia' });
    if (this.#ping !== null) clearInterval(this.#ping);
    if (this.#reintento !== null) clearTimeout(this.#reintento);
    this.#socket?.close();
    this.#socket = null;
  }

  // ── Interno ────────────────────────────────────────────────────────────────

  #enviarPresencia() {
    if (this.#nombre === null || this.#nombre === '') return;
    this.#enviar({
      tipo: 'presencia',
      nombre: this.#nombre,
      plataforma: this.plataforma,
      visible: this.visible,
      silenciados: [...this.silenciados],
    });
  }

  #enviar(m: MensajeCliente) {
    if (this.#socket?.readyState === WebSocket.OPEN) this.#socket.send(JSON.stringify(m));
  }

  #abrir() {
    let socket: WebSocket;
    try {
      socket = new WebSocket(this.servidor);
    } catch {
      return;
    }
    this.#socket = socket;
    socket.addEventListener('open', () => {
      this.#enviarPresencia();
      this.#ping ??= setInterval(() => this.#enviar({ tipo: 'ping' }), CADA_PING_MS);
    });
    socket.addEventListener('message', (ev) => this.#recibir(String(ev.data)));
    socket.addEventListener('close', () => {
      if (this.#cerrado || this.#socket !== socket) return;
      this.lista = [];
      this.#reintento = setTimeout(() => this.#abrir(), ESPERA_RECONEXION_MS);
    });
  }

  #recibir(texto: string) {
    let m: MensajeServidor;
    try {
      m = JSON.parse(texto) as MensajeServidor;
    } catch {
      return;
    }
    switch (m.tipo) {
      case 'presentes':
        this.yo = m.yo;
        this.lista = m.lista;
        this.salas = m.salas ?? [];
        break;
      case 'aviso':
        if (!this.silenciados.some((n) => n.toLowerCase() === m.de.toLowerCase())) {
          this.avisos = [...this.avisos, m];
        }
        break;
      case 'aviso-cerrado':
        this.avisos = this.avisos.filter((a) => a.id !== m.id);
        break;
      case 'respuesta':
        this.esperando = null;
        this.respuesta = m;
        break;
      case 'entra':
        this.esperando = null;
        this.entra = m.codigo;
        break;
      case 'error':
        this.esperando = null;
        this.error = (T.red.errores as Readonly<Record<string, string>>)[m.codigo] ?? m.mensaje;
        break;
    }
  }
}
