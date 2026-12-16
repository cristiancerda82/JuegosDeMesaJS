import type { IdJuegoRed } from '@juegos/engine';
import {
  APP_POR_DEFECTO,
  IDS_JUEGOS_DE_APP,
  type CodigoError,
  type IdApp,
  type MensajeServidor,
  type Plataforma,
  type Presente,
  type SalaAbierta,
} from './protocolo';
import type { IdConexion } from './sala';

/**
 * El vestíbulo (change jugadores-conectados): los jugadores que están en la pantalla «Jugar en
 * red», las invitaciones que se mandan desde una sala de la app y las peticiones de partida que
 * se hacen desde la web. Es puro, como `Sala`: recibe la hora en cada llamada y envía los
 * mensajes con `enviar`.
 *
 * Cada app tiene su propio vestíbulo dentro de este (change salas-de-realchess3d): un jugador solo
 * ve, y solo avisa, a los de su app, y solo ve las salas abiertas de su app.
 */

/** Un aviso sin respuesta caduca pasado este tiempo. */
export const AVISO_MS = 60_000;
/** Avisos (invitaciones o peticiones) que puede mandar cada conexión por minuto. */
export const AVISOS_POR_MINUTO = 5;
/** Jugadores a la vez en la lista. */
export const MAX_PRESENTES = 200;

export interface DependenciasVestibulo {
  enviar(conexion: IdConexion, mensaje: MensajeServidor): void;
  /** Un identificador nuevo, aleatorio y efímero. */
  id(): string;
  /** Las salas de una app que esperan jugadores, para «Partidas abiertas» (change salas-abiertas). */
  salasAbiertas?(app: IdApp): readonly SalaAbierta[];
}

interface Jugador {
  readonly id: string;
  readonly conexion: IdConexion;
  readonly app: IdApp;
  readonly nombre: string;
  readonly plataforma: Plataforma;
  readonly visible: boolean;
  /** Nombres silenciados, en minúsculas. */
  readonly silenciados: ReadonlySet<string>;
}

interface Aviso {
  readonly id: string;
  readonly tipo: 'invitacion' | 'peticion';
  /** Conexión de quien lo manda: la de su sala (invitación) o la del vestíbulo (petición). */
  readonly origen: IdConexion;
  readonly nombreOrigen: string;
  /** Identificador en la lista de quien lo recibe. */
  readonly destino: string;
  /** Un juego del catálogo de la app de los dos. */
  readonly juego: string;
  /** Código de la sala, en las invitaciones. */
  readonly codigo: string | null;
  readonly desde: number;
  /** Petición aceptada: se espera a que la app cree la sala. */
  aceptado: boolean;
}

export type Respuesta<T = undefined> =
  { readonly ok: true; readonly valor: T } | { readonly ok: false; readonly codigo: CodigoError };

const bien = <T>(valor: T): Respuesta<T> => ({ ok: true, valor });
const mal = (codigo: CodigoError): Respuesta<never> => ({ ok: false, codigo });

const clave = (nombre: string) => nombre.trim().toLowerCase();

export class Vestibulo {
  readonly #deps: DependenciasVestibulo;
  readonly #jugadores = new Map<IdConexion, Jugador>();
  readonly #avisos = new Map<string, Aviso>();
  /** Horas de los últimos avisos de cada conexión, para el límite por minuto. */
  readonly #envios = new Map<IdConexion, number[]>();

  constructor(deps: DependenciasVestibulo) {
    this.#deps = deps;
  }

  get presentes(): number {
    return this.#jugadores.size;
  }

  /** Entra (o actualiza sus datos) en la lista. */
  entrar(
    conexion: IdConexion,
    datos: {
      readonly nombre: string;
      readonly plataforma: Plataforma;
      readonly visible: boolean;
      readonly silenciados: readonly string[];
      /** Si falta, `juegos-de-mesa`. */
      readonly app?: IdApp;
    },
    ahora: number,
  ): Respuesta {
    const previo = this.#jugadores.get(conexion);
    if (!previo && this.#jugadores.size >= MAX_PRESENTES) return mal('vestibulo-lleno');
    this.#jugadores.set(conexion, {
      id: previo?.id ?? this.#deps.id(),
      conexion,
      app: datos.app ?? APP_POR_DEFECTO,
      nombre: datos.nombre,
      plataforma: datos.plataforma,
      visible: datos.visible,
      silenciados: new Set(datos.silenciados.map(clave)),
    });
    this.#caducar(ahora);
    this.#difundir();
    return bien(undefined);
  }

  /** Sale de la lista (cambia de pantalla, entra en una sala o se desconecta). */
  salir(conexion: IdConexion, ahora: number): void {
    const j = this.#jugadores.get(conexion);
    if (!j) return;
    this.#jugadores.delete(conexion);
    // Sus avisos pendientes, recibidos o enviados, se dan por rechazados.
    for (const a of [...this.#avisos.values()]) {
      // Una petición ya aceptada sigue: la app sale de la lista al crear la sala.
      if ((a.destino === j.id && !a.aceptado) || a.origen === conexion) this.#cerrar(a, false);
    }
    this.#caducar(ahora);
    this.#difundir();
  }

  /** Desde la web, pide partida a un jugador de la app. */
  pedir(conexion: IdConexion, a: string, juego: string, ahora: number): Respuesta {
    const yo = this.#jugadores.get(conexion);
    if (!yo) return mal('no-en-vestibulo');
    if (!IDS_JUEGOS_DE_APP[yo.app].includes(juego)) return mal('juego-desconocido');
    const destino = this.#porId(a);
    if (!destino || destino.plataforma !== 'app' || !this.#seVen(yo, destino)) {
      return mal('jugador-no-disponible');
    }
    const r = this.#puedeAvisar(conexion, destino.id, ahora);
    if (!r.ok) return r;
    this.#nuevoAviso(
      { tipo: 'peticion', origen: conexion, nombreOrigen: yo.nombre },
      destino,
      juego,
      null,
      ahora,
    );
    return bien(undefined);
  }

  /** Desde una sala creada en la app, invita a un jugador de la lista. */
  invitar(
    origen: {
      readonly conexion: IdConexion;
      /** La app de la sala desde la que invita. */
      readonly app?: IdApp;
      readonly nombre: string;
      readonly silenciados?: readonly string[] | undefined;
    },
    a: string,
    juego: string,
    codigo: string,
    ahora: number,
  ): Respuesta {
    const destino = this.#porId(a);
    const silenciados = new Set((origen.silenciados ?? []).map(clave));
    if (
      !destino ||
      destino.app !== (origen.app ?? APP_POR_DEFECTO) ||
      destino.silenciados.has(clave(origen.nombre)) ||
      silenciados.has(clave(destino.nombre))
    ) {
      return mal('jugador-no-disponible');
    }
    const r = this.#puedeAvisar(origen.conexion, destino.id, ahora);
    if (!r.ok) return r;
    this.#nuevoAviso(
      { tipo: 'invitacion', origen: origen.conexion, nombreOrigen: origen.nombre },
      destino,
      juego,
      codigo,
      ahora,
    );
    return bien(undefined);
  }

  /**
   * Quien recibió un aviso lo acepta o lo rechaza. Una invitación aceptada devuelve el código de
   * la sala, en la que el cliente entra; una petición aceptada espera a que la app cree la sala
   * (`salaParaPeticion`).
   */
  responder(conexion: IdConexion, aviso: string, acepta: boolean, ahora: number): Respuesta {
    this.#caducar(ahora);
    const yo = this.#jugadores.get(conexion);
    const a = this.#avisos.get(aviso);
    if (!yo || !a || a.destino !== yo.id || a.aceptado) return mal('sin-aviso');
    if (acepta && a.tipo === 'peticion') {
      a.aceptado = true;
      return bien(undefined);
    }
    this.#cerrar(a, acepta);
    // Quien estaba avisando vuelve a estar libre en la lista de todos.
    this.#difundir();
    return bien(undefined);
  }

  /** La app creó la sala de una petición que aceptó: quien la pidió entra en ella. */
  salaParaPeticion(aviso: string, codigo: string, ahora: number): Respuesta {
    this.#caducar(ahora);
    const a = this.#avisos.get(aviso);
    if (!a || a.tipo !== 'peticion' || !a.aceptado) return mal('sin-aviso');
    this.#avisos.delete(a.id);
    this.#deps.enviar(a.origen, { tipo: 'entra', codigo });
    this.#difundir();
    return bien(undefined);
  }

  /** Milisegundos hasta el próximo aviso que caduca, o `null`. */
  proximoDespertar(ahora: number): number | null {
    if (this.#avisos.size === 0) return null;
    const primero = Math.min(...[...this.#avisos.values()].map((a) => a.desde + AVISO_MS));
    return Math.max(0, primero - ahora);
  }

  despertar(ahora: number): void {
    if (this.#caducar(ahora)) this.#difundir();
  }

  /** Vuelve a mandar la lista: una sala ha cambiado (se crea, entra alguien, empieza…). */
  refrescar(): void {
    this.#difundir();
  }

  // ── Interno ────────────────────────────────────────────────────────────────

  #porId(id: string): Jugador | undefined {
    return [...this.#jugadores.values()].find((j) => j.id === id);
  }

  /** Dos jugadores se ven si son de la misma app y ninguno ha silenciado al otro. */
  #seVen(a: Jugador, b: Jugador): boolean {
    if (a.app !== b.app) return false;
    return !a.silenciados.has(clave(b.nombre)) && !b.silenciados.has(clave(a.nombre));
  }

  #puedeAvisar(origen: IdConexion, destino: string, ahora: number): Respuesta {
    const recientes = (this.#envios.get(origen) ?? []).filter((t) => ahora - t < 60_000);
    this.#envios.set(origen, recientes);
    if (recientes.length >= AVISOS_POR_MINUTO) return mal('demasiados-avisos');
    for (const a of this.#avisos.values()) {
      if (a.origen === origen && a.destino === destino) return mal('aviso-pendiente');
    }
    return bien(undefined);
  }

  #nuevoAviso(
    de: {
      readonly tipo: Aviso['tipo'];
      readonly origen: IdConexion;
      readonly nombreOrigen: string;
    },
    destino: Jugador,
    juego: string,
    codigo: string | null,
    ahora: number,
  ) {
    const a: Aviso = {
      ...de,
      id: this.#deps.id(),
      destino: destino.id,
      juego,
      codigo,
      desde: ahora,
      aceptado: false,
    };
    this.#avisos.set(a.id, a);
    this.#envios.get(de.origen)!.push(ahora);
    this.#deps.enviar(destino.conexion, {
      tipo: 'aviso',
      id: a.id,
      de: a.nombreOrigen,
      aviso: a.tipo,
      // De la app de quien lo recibe (ver la nota de `protocolo.ts`).
      juego: juego as IdJuegoRed,
      codigo,
      quedanMs: AVISO_MS,
    });
    this.#difundir();
  }

  /** Cierra un aviso y se lo dice a quien lo mandó. */
  #cerrar(a: Aviso, acepta: boolean) {
    this.#avisos.delete(a.id);
    const destino = this.#porId(a.destino);
    this.#deps.enviar(a.origen, {
      tipo: 'respuesta',
      aviso: a.id,
      acepta,
      nombre: destino?.nombre ?? '',
    });
    if (destino) this.#deps.enviar(destino.conexion, { tipo: 'aviso-cerrado', id: a.id });
  }

  /** Cierra los avisos caducados; dice si había alguno. */
  #caducar(ahora: number): boolean {
    let alguno = false;
    for (const a of [...this.#avisos.values()]) {
      if (ahora - a.desde >= AVISO_MS) {
        this.#cerrar(a, false);
        alguno = true;
      }
    }
    return alguno;
  }

  /** Manda a cada jugador la lista que ve: los visibles que no se han silenciado. */
  #difundir() {
    if (this.#jugadores.size === 0) return;
    const avisando = new Set([...this.#avisos.values()].map((a) => a.destino));
    const salasDe = new Map<IdApp, readonly SalaAbierta[]>();
    for (const yo of this.#jugadores.values()) {
      let salas = salasDe.get(yo.app);
      if (salas === undefined) {
        salas = this.#deps.salasAbiertas?.(yo.app) ?? [];
        salasDe.set(yo.app, salas);
      }
      const lista: Presente[] = [...this.#jugadores.values()]
        .filter((j) => j.conexion === yo.conexion || (j.visible && this.#seVen(yo, j)))
        .map((j) => ({
          id: j.id,
          nombre: j.nombre,
          plataforma: j.plataforma,
          estado: avisando.has(j.id) ? 'avisando' : 'libre',
        }));
      this.#deps.enviar(yo.conexion, { tipo: 'presentes', yo: yo.id, lista, salas });
    }
  }
}
