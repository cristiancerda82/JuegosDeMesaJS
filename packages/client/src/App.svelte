<script lang="ts">
  import { esJuegoEnRed, JUEGOS_EN_RED, type IdJuegoRed, type NivelIA } from '@juegos/engine';
  import type { MensajeCliente } from '@juegos/server/protocolo';
  import { onMount, untrack } from 'svelte';
  import { anuncios } from './anuncios/anuncios.svelte';
  import { cerrarUltimaCapa } from './interfaz/capas';
  import { navegacion } from './menu/navegacion.svelte';
  import { esNativa, puedeCrearSalas } from './plataforma';
  import { SIMULAR_ATRAS } from './ajustes';
  import Muestrario from './cartas/Muestrario.svelte';
  import Estadisticas from './pantallas/Estadisticas.svelte';
  import Menu from './pantallas/Menu.svelte';
  import PantallaTruco from './magia/PantallaTruco.svelte';
  import type { IdTruco } from './magia/trucos';
  import Opciones from './pantallas/Opciones.svelte';
  import PantallaPartida from './pantallas/PantallaPartida.svelte';
  import PantallaRed from './pantallas/PantallaRed.svelte';
  import SalaEspera from './pantallas/SalaEspera.svelte';
  import {
    ClienteRed,
    nombreGuardado,
    salaGuardada,
    servidorGuardado,
  } from './sesion/red.svelte';
  import { SesionRed } from './sesion/sesion-red.svelte';
  import { leerInvitacion, sinInvitacion, type Invitacion } from './sesion/invitacion';
  import { juegoDeDireccion, sinJuego } from './sesion/juego-en-direccion';
  import { pwa } from './pwa/registro.svelte';
  import { preferencias } from './menu/preferencias.svelte';
  import { borrarGuardado, leerGuardado, type Guardado } from './sesion/guardado';
  import type { IdJuego } from './sesion/juegos';
  import {
    guardadoRepetible,
    nuevaPartida,
    partidaEnRed,
    partidaGuardada,
    type ConfigJuego,
    type Partida,
  } from './sesion/partida';
  import { T } from './textos';
  import AvisoApp from './pantallas/AvisoApp.svelte';
  import AvisoVestibulo from './pantallas/AvisoVestibulo.svelte';
  import { leerNivel } from './pantallas/nivel';
  import { VestibuloRed, type Aviso } from './sesion/vestibulo.svelte';

  // Tres pantallas controladas por un estado simple, sin router (design, decisión 9).
  type Pantalla =
    | { readonly tipo: 'menu' }
    | { readonly tipo: 'opciones'; readonly juego: IdJuego }
    | { readonly tipo: 'partida'; readonly partida: Partida }
    | { readonly tipo: 'muestrario' }
    | { readonly tipo: 'truco'; readonly truco: IdTruco }
    | { readonly tipo: 'estadisticas' }
    | { readonly tipo: 'red' }
    | { readonly tipo: 'opcionesRed'; readonly juego: IdJuegoRed }
    | { readonly tipo: 'espera'; readonly cliente: ClienteRed };

  let pantalla: Pantalla = $state.raw({ tipo: 'menu' });
  let guardado: Guardado | null = $state(null);
  let aviso: string | null = $state(null);
  let dorso = $state(leerDorso());
  /** Aviso de la pantalla de red (conexión), o null. */
  let avisoRed: string | null = $state(null);
  /** Código de la sala en red de la que se viene al recargar. */
  let salaRed: string | null = $state(salaGuardada()?.codigo ?? null);

  /** Comprueba la partida guardada repitiéndola; si no se puede, se descarta con aviso. */
  function revisarGuardado() {
    const lectura = leerGuardado();
    guardado = null;
    if (lectura.tipo === 'nada') return;
    if (lectura.tipo === 'valido' && guardadoRepetible(lectura.guardado)) {
      guardado = lectura.guardado;
      return;
    }
    borrarGuardado();
    aviso = T.menu.guardadoInvalido;
  }

  function cerrarPartida() {
    if (pantalla.tipo === 'partida') pantalla.partida.sesion.cerrar();
  }

  function irAlMenu() {
    cerrarPartida();
    if (pantalla.tipo === 'espera') pantalla.cliente.cerrar();
    salaPropia?.cerrar();
    salaPropia = null;
    salaRed = salaGuardada()?.codigo ?? null;
    revisarGuardado();
    pantalla = { tipo: 'menu' };
  }

  function empezar(juego: IdJuego, config: ConfigJuego, nivel: NivelIA, asistido = false) {
    cerrarPartida();
    const r = nuevaPartida(juego, config, nivel, asistido);
    if (r.ok) {
      aviso = null;
      preferencias.registrarReciente(juego);
      pantalla = { tipo: 'partida', partida: r.valor };
    } else {
      // El texto del motor es para depurar; el jugador ve un aviso en su idioma.
      console.warn(r.error);
      aviso = T.errores.noSePudoEmpezar;
    }
  }

  function continuar() {
    if (guardado === null) return;
    const r = partidaGuardada(guardado);
    if (r.ok) {
      aviso = null;
      preferencias.registrarReciente(guardado.juego);
      pantalla = { tipo: 'partida', partida: r.valor };
    } else {
      borrarGuardado();
      guardado = null;
      aviso = T.menu.guardadoInvalido;
    }
  }

  function descartar() {
    borrarGuardado();
    guardado = null;
  }

  function revancha() {
    if (pantalla.tipo !== 'partida') return;
    const { partida } = pantalla;
    if (partida.sesion instanceof SesionRed) {
      partida.sesion.cliente.enviar({ tipo: 'revancha' });
      return;
    }
    empezar(partida.id, partida.sesion.config, partida.sesion.nivel, partida.sesion.asistido);
  }

  // ── Partidas en red ──────────────────────────────────────────────────────────

  /** La invitación por enlace que se está atendiendo (su código y su servidor), o `null`. */
  let invitacion: Invitacion | null = $state(null);

  /** Conecta con el servidor, envía el primer mensaje y pasa a la sala de espera. */
  async function entrarEnRed(cliente: ClienteRed, mensaje: MensajeCliente) {
    avisoRed = T.red.conectando;
    try {
      await cliente.conectar();
    } catch {
      avisoRed = T.red.sinConexion;
      pantalla = { tipo: 'red' };
      return;
    }
    avisoRed = null;
    cliente.enviar(mensaje);
    pantalla = { tipo: 'espera', cliente };
  }

  function crearSala(
    juego: IdJuegoRed,
    config: ConfigJuego,
    nivel: NivelIA,
    asistido: boolean,
    peticion?: string,
  ) {
    const nombre = nombreGuardado();
    void entrarEnRed(new ClienteRed(servidorGuardado()), {
      tipo: 'crear',
      juego,
      config,
      nivel,
      nombre,
      asistido,
      ...(peticion ? { peticion } : {}),
    });
  }

  // ── Jugadores conectados (change jugadores-conectados) ─────────────────────

  /** La lista de «Jugar en red»: solo mientras se está en esa pantalla o eligiendo el juego. */
  let vestibulo: VestibuloRed | null = $state(null);
  $effect(() => {
    const enRed = pantalla.tipo === 'red' || pantalla.tipo === 'opcionesRed';
    untrack(() => {
      if (enRed && vestibulo === null) {
        // Quien puede crear salas cuenta como de la app (en las pruebas, la web con ?rapido).
        vestibulo = new VestibuloRed(servidorGuardado(), puedeCrearSalas() ? 'app' : 'web');
        if (nombreGuardado() !== '') vestibulo.presencia(nombreGuardado());
      } else if (!enRed && vestibulo !== null) {
        vestibulo.cerrar();
        vestibulo = null;
      }
    });
  });

  // ── La sala propia mientras se invita (change salas-abiertas) ──────────────

  /** La sala de la que el anfitrión salió a «Jugar en red» para invitar; sigue viva. */
  let salaPropia: ClienteRed | null = $state(null);

  function invitarJugadores() {
    if (pantalla.tipo !== 'espera') return;
    salaPropia = pantalla.cliente;
    pantalla = { tipo: 'red' };
  }

  function volverASala() {
    if (salaPropia === null) return;
    const cliente = salaPropia;
    salaPropia = null;
    pantalla = { tipo: 'espera', cliente };
  }

  // Si la partida empieza (sola o al llenarse) mientras el anfitrión invita, pasa a la mesa.
  $effect(() => {
    const cliente = salaPropia;
    if (cliente === null) return;
    const primera = cliente.sala?.empezada ? cliente.ultimaPartida : null;
    if (primera && cliente.entrada) {
      untrack(() => {
        salaPropia = null;
        pantalla = { tipo: 'partida', partida: partidaEnRed(cliente, primera) };
      });
    }
  });

  /** A quién hay que invitar en cuanto la sala que se está creando dé la entrada. */
  let invitarA: string | null = null;
  $effect(() => {
    if (pantalla.tipo !== 'espera' || invitarA === null) return;
    const { cliente } = pantalla;
    if (cliente.entrada === null) return;
    cliente.enviar({ tipo: 'invitar', a: invitarA, silenciados: [...(vestibulo?.silenciados ?? [])] });
    invitarA = null;
  });

  // Una petición de partida aceptada: la sala está creada y hay que unirse.
  $effect(() => {
    const codigo = vestibulo?.entra;
    if (codigo) untrack(() => unirseSala(codigo));
  });

  /** Aceptar una invitación entra en su sala; aceptar una petición crea la sala de ese juego. */
  function aceptarAviso(a: Aviso) {
    if (a.aviso === 'invitacion' && a.codigo) unirseSala(a.codigo);
    else if (a.aviso === 'peticion') {
      crearSala(a.juego, structuredClone(JUEGOS_EN_RED[a.juego].configPorDefecto) as ConfigJuego, leerNivel(a.juego), false, a.id);
    }
  }

  function unirseSala(codigo: string) {
    const nombre = nombreGuardado();
    // El servidor de la invitación vale para su sala, sin guardarlo como preferencia.
    const servidor = (invitacion?.codigo === codigo ? invitacion.servidor : null) ?? servidorGuardado();
    void entrarEnRed(new ClienteRed(servidor), { tipo: 'unirse', codigo, nombre });
  }

  /** Código de la sala en la que se está (sala de espera o partida en red), o `null`. */
  function salaActual(): string | null {
    if (pantalla.tipo === 'espera') return pantalla.cliente.sala?.codigo ?? null;
    if (pantalla.tipo === 'partida' && pantalla.partida.sesion instanceof SesionRed)
      return pantalla.partida.sesion.cliente.sala?.codigo ?? null;
    return null;
  }

  /**
   * Entra en la sala de un enlace de invitación (spec partidas-en-red, «Entrar en la sala desde
   * el enlace»): directamente con el nombre guardado, o en la pantalla de red con el código
   * escrito si falta el nombre. Desde otra sala, pregunta antes de salir.
   */
  function abrirInvitacion(nueva: Invitacion) {
    const actual = salaActual();
    if (actual === nueva.codigo) return;
    if (actual !== null && !confirm(T.red.confirmarSalir)) return;
    // Cierra lo que hubiera: la partida local queda guardada, la sala se abandona.
    if (pantalla.tipo !== 'menu') irAlMenu();
    invitacion = nueva;
    avisoRed = null;
    if (salaGuardada()?.codigo === nueva.codigo) {
      volviendoPorInvitacion = true;
      volverSala();
    } else if (nombreGuardado() !== '') unirseSala(nueva.codigo);
    else pantalla = { tipo: 'red' };
  }

  /**
   * Volver con el testigo falla si el asiento se liberó (antes de empezar, el servidor lo libera
   * al desconectarse): con la invitación, se entra de nuevo en la sala.
   */
  let volviendoPorInvitacion = false;
  $effect(() => {
    if (pantalla.tipo !== 'espera' || !volviendoPorInvitacion) return;
    const { cliente } = pantalla;
    if (cliente.entrada !== null) {
      volviendoPorInvitacion = false;
    } else if (cliente.error?.codigo === 'testigo' && invitacion !== null) {
      volviendoPorInvitacion = false;
      const { codigo } = invitacion;
      cliente.cerrar();
      if (nombreGuardado() !== '') unirseSala(codigo);
      else pantalla = { tipo: 'red' };
    }
  });

  function volverSala() {
    const s = salaGuardada();
    if (!s) return;
    void entrarEnRed(new ClienteRed(s.servidor), { tipo: 'volver', codigo: s.codigo, testigo: s.testigo });
  }

  // Al crear una sala, unirse o volver, el juego de la sala pasa a los últimos jugados: quien
  // se une solo lo sabe cuando llega la sala (design, decisión 3).
  const salasRegistradas = new WeakSet<ClienteRed>();
  $effect(() => {
    if (pantalla.tipo !== 'espera') return;
    const { cliente } = pantalla;
    if (cliente.sala && !salasRegistradas.has(cliente)) {
      salasRegistradas.add(cliente);
      preferencias.registrarReciente(cliente.sala.juego);
    }
  });

  // Cuando el anfitrión empieza (o al volver a una partida en marcha), se pasa a la mesa.
  $effect(() => {
    if (pantalla.tipo !== 'espera') return;
    const { cliente } = pantalla;
    const primera = cliente.sala?.empezada ? cliente.ultimaPartida : null;
    if (primera && cliente.entrada) pantalla = { tipo: 'partida', partida: partidaEnRed(cliente, primera) };
  });

  // ── Anuncios (change anuncios) ───────────────────────────────────────────────

  onMount(() => {
    void anuncios.iniciar();
  });

  // Cada partida terminada cuenta una vez, local o en red: al pasar de en juego a terminada.
  // Una sesión que llega ya terminada (volver a una sala acabada) no cuenta.
  let sesionVigilada: unknown = null;
  let estabaTerminada = false;
  $effect(() => {
    if (pantalla.tipo !== 'partida') {
      sesionVigilada = null;
      return;
    }
    const { sesion } = pantalla.partida;
    const terminada = sesion.fin !== null;
    if (sesion === sesionVigilada && terminada && !estabaTerminada) anuncios.partidaTerminada();
    sesionVigilada = sesion;
    estabaTerminada = terminada;
  });

  // ── Dorso elegido (preferencia local, no imprescindible) ─────────────────────

  const CLAVE_DORSO = 'juegos-de-mesa/dorso';

  function leerDorso(): string {
    try {
      return localStorage.getItem(CLAVE_DORSO) ?? 'azul';
    } catch {
      return 'azul';
    }
  }

  function cambiarDorso(valor: string) {
    dorso = valor;
    try {
      localStorage.setItem(CLAVE_DORSO, valor);
    } catch {
      // Sin almacenamiento: vale solo para esta visita.
    }
  }

  $effect(() => {
    document.documentElement.dataset.dorso = dorso;
  });

  // ── Botón atrás de Android (spec app-android; design, decisión 9) ────────────

  /** Salir de la sala en red, previa confirmación. */
  function salirDeLaSala() {
    if (confirm(T.red.confirmarSalir)) irAlMenu();
  }

  /**
   * Lo que hace el botón atrás: cerrar la última capa abierta (guía, panel…) o, si no hay,
   * retroceder una pantalla. Devuelve `false` en el menú principal, donde la app se cierra.
   */
  function atras(): boolean {
    if (cerrarUltimaCapa()) return true;
    switch (pantalla.tipo) {
      case 'menu':
        if (navegacion.busqueda !== '') navegacion.busqueda = '';
        else if (navegacion.familia !== null) navegacion.familia = null;
        else return false;
        return true;
      case 'partida':
        // La partida local se guarda al cerrarla y el menú ofrece retomarla.
        if (pantalla.partida.sesion instanceof SesionRed) salirDeLaSala();
        else irAlMenu();
        return true;
      case 'espera':
        salirDeLaSala();
        return true;
      case 'opcionesRed':
        pantalla = { tipo: 'red' };
        return true;
      case 'red':
        // Con la sala propia viva, atrás vuelve a ella en lugar de abandonarla.
        if (salaPropia) volverASala();
        else irAlMenu();
        return true;
      default:
        irAlMenu();
        return true;
    }
  }

  // ── Abrir un juego desde la dirección (change web-seo) ─────────────────────────

  // Antes que la invitación: si la dirección trae las dos, la invitación abre después y gana.
  onMount(() => {
    if (!new URL(location.href).searchParams.has('juego')) return;
    const juego = juegoDeDireccion(location.href);
    history.replaceState(history.state, '', sinJuego(location.href));
    if (juego !== null) pantalla = { tipo: 'opciones', juego };
  });

  // ── Enlaces de invitación ──────────────────────────────────────────────────────

  onMount(() => {
    if (esNativa()) return;
    const nueva = leerInvitacion(location.href);
    if (nueva === null) return;
    // Sin `?sala=` en la barra: al recargar ya se vuelve con la sala guardada.
    history.replaceState(history.state, '', sinInvitacion(location.href));
    abrirInvitacion(nueva);
  });

  onMount(() => {
    if (SIMULAR_ATRAS && !esNativa()) {
      const alPulsarAtras = () => {
        if (!atras()) document.documentElement.dataset.appCerrada = '';
      };
      window.addEventListener('atras', alPulsarAtras);
      return () => window.removeEventListener('atras', alPulsarAtras);
    }
    if (!esNativa()) return;
    let quitar: (() => void) | null = null;
    let desmontado = false;
    void import('@capacitor/app').then(async ({ App: Nativa }) => {
      const escucha = await Nativa.addListener('backButton', () => {
        if (!atras()) void Nativa.exitApp();
      });
      // Enlaces de invitación: con la app abierta (appUrlOpen) y al abrirla con uno (en frío).
      const enlaces = await Nativa.addListener('appUrlOpen', ({ url }) => {
        const nueva = leerInvitacion(url);
        if (nueva) abrirInvitacion(nueva);
      });
      const quitarTodo = () => {
        void escucha.remove();
        void enlaces.remove();
      };
      if (desmontado) {
        quitarTodo();
        return;
      }
      quitar = quitarTodo;
      const inicio = await Nativa.getLaunchUrl();
      const nueva = inicio ? leerInvitacion(inicio.url) : null;
      if (nueva) abrirInvitacion(nueva);
    });
    return () => {
      desmontado = true;
      quitar?.();
    };
  });

  // ── Guardar al ocultar o cerrar la página ────────────────────────────────────

  onMount(() => {
    revisarGuardado();
    const guardarAhora = () => {
      if (pantalla.tipo === 'partida') pantalla.partida.sesion.guardarAhora();
    };
    const alCambiarVisibilidad = () => {
      if (document.visibilityState === 'hidden') guardarAhora();
    };
    window.addEventListener('pagehide', guardarAhora);
    document.addEventListener('visibilitychange', alCambiarVisibilidad);
    return () => {
      window.removeEventListener('pagehide', guardarAhora);
      document.removeEventListener('visibilitychange', alCambiarVisibilidad);
    };
  });

  /** La web abierta en el navegador de un Android ofrece la app (AvisoApp). */
  const androidEnNavegador =
    !esNativa() && /Android/i.test(globalThis.navigator?.userAgent ?? '');
</script>

{#if androidEnNavegador && ['menu', 'red', 'espera'].includes(pantalla.tipo)}
  <AvisoApp sala={invitacion?.codigo ?? null} />
{/if}

{#if pantalla.tipo === 'menu'}
  <Menu
    {guardado}
    {aviso}
    {dorso}
    elegir={(juego) => (pantalla = { tipo: 'opciones', juego })}
    abrirTruco={(truco) => (pantalla = { tipo: 'truco', truco })}
    {continuar}
    {descartar}
    {cambiarDorso}
    verCartas={() => (pantalla = { tipo: 'muestrario' })}
    verEstadisticas={() => (pantalla = { tipo: 'estadisticas' })}
    jugarEnRed={() => (pantalla = { tipo: 'red' })}
    {salaRed}
    {volverSala}
  />
{:else if pantalla.tipo === 'red'}
  <PantallaRed
    aviso={avisoRed}
    codigoInicial={invitacion?.codigo ?? ''}
    {vestibulo}
    crear={(juego, invitado) => {
      invitarA = invitado ?? null;
      pantalla = { tipo: 'opcionesRed', juego };
    }}
    {salaPropia}
    {volverASala}
    unirse={unirseSala}
    volver={salaPropia ? volverASala : irAlMenu}
  />
{:else if pantalla.tipo === 'opcionesRed'}
  {@const juego = pantalla.juego}
  <Opciones
    {juego}
    red
    empezar={(config, nivel, asistido) => crearSala(juego, config, nivel, asistido)}
    volver={() => (pantalla = { tipo: 'red' })}
  />
{:else if pantalla.tipo === 'espera'}
  <SalaEspera cliente={pantalla.cliente} salir={irAlMenu} {invitarJugadores} />
{:else if pantalla.tipo === 'opciones'}
  {@const juego = pantalla.juego}
  <Opciones
    {juego}
    empezar={(config, nivel, asistido) => empezar(juego, config, nivel, asistido)}
    descargarApp={esJuegoEnRed(juego) && !puedeCrearSalas()}
    empezarEnRed={esJuegoEnRed(juego) && puedeCrearSalas()
      ? (config, nivel, asistido) => crearSala(juego, config, nivel, asistido)
      : undefined}
    volver={irAlMenu}
  />
{:else if pantalla.tipo === 'partida'}
  {#key pantalla.partida}
    <PantallaPartida partida={pantalla.partida} menu={irAlMenu} {revancha} />
  {/key}
{:else if pantalla.tipo === 'truco'}
  <!-- Al volver, el menú sigue en la familia «Magia» (navegacion). -->
  {#key pantalla.truco}
    <PantallaTruco truco={pantalla.truco} volver={irAlMenu} />
  {/key}
{:else if pantalla.tipo === 'estadisticas'}
  <Estadisticas volver={irAlMenu} />
{:else}
  <Muestrario volver={irAlMenu} />
{/if}

{#if vestibulo && pantalla.tipo !== 'partida'}
  <AvisoVestibulo {vestibulo} aceptar={aceptarAviso} />
{/if}

{#if pwa.hayActualizacion}
  <div class="actualizacion" role="status" data-testid="actualizacion">
    <span>{T.pwa.versionNueva}</span>
    <button
      class="principal"
      data-testid="actualizar"
      onclick={() => {
        // La partida en curso se guarda antes de recargar con la versión nueva.
        if (pantalla.tipo === 'partida') pantalla.partida.sesion.guardarAhora();
        pwa.actualizar();
      }}>{T.pwa.actualizar}</button
    >
  </div>
{/if}

<style>
  .actualizacion {
    position: fixed;
    left: 50%;
    bottom: calc(12px + env(safe-area-inset-bottom));
    translate: -50% 0;
    z-index: 3000;
    display: flex;
    align-items: center;
    gap: 12px;
    width: max-content;
    max-width: calc(calc(100 * var(--vw)) - 32px);
    padding: 8px 8px 8px 16px;
    border-radius: 14px;
    background: var(--tapete-oscuro);
    border: 1px solid rgb(255 255 255 / 0.25);
    box-shadow: var(--sombra-alta);
  }
</style>
