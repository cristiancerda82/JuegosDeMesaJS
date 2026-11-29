## Context

- La pantalla de fin (`pantallas/Fin.svelte`) llama a `revancha()` e `irAlMenu()` de `App.svelte`.
  - `revancha()` llama a `empezar(...)` en local y envía `{tipo:'revancha'}` en red.
  - El fin se registra una sola vez por partida en `#registrarFin` de `sesion/sesion.svelte.ts`.
- Las pistas de los solitarios pasan por `SesionMesa.pedirPista()`, que suma `this.pistas` (se guarda con la partida), y por `mesas/BotonPista.svelte`.
- `plataforma.ts` solo expone `esNativa()`.
- La persistencia del cliente usa `leerClave`/`guardarClave` de `menu/preferencias.ts`, con try/catch.
- La app Android (`packages/movil`, Capacitor 8.6, API 36) no tiene plugins de anuncios ni de compras.
- Los E2E (Playwright) abren `./?rapido` y recorren fin → revancha en muchos juegos, así que los anuncios no pueden interferir con ellos.
- La spec `app-android` vive aún en el change `red-publica-movil`, sin archivar.

## Goals / Non-Goals

**Goals:**
- Una sola costura (`anuncios/`) para que los changes futuros (web con AdSense, CrazyGames, GameDistribution) solo añadan proveedores.
- Que los E2E existentes no cambien y que haya E2E propios con el proveedor falso.
- Que la lógica de cuándo se pide un anuncio sea pura y se pruebe con Vitest sin navegador.

**Non-Goals:**
- Banners, anuncios en la web publicada (hasta el change `web-seo`), mediación de redes, analítica o atribución de instalaciones.
- Validar las compras en un servidor. Para una compra de pocos euros sin cuentas basta con la verificación en el dispositivo.
- iOS.

## Decisions

### 1. Interfaz de proveedor más un coordinador puro
`anuncios/proveedor.ts` define la interfaz:

```ts
interface ProveedorAnuncios {
  iniciar(): Promise<void>
  necesitaConsentimiento(): Promise<boolean>   // para mostrar el enlace
  consentir(forzar?: boolean): Promise<void>    // UMP
  intersticial(): Promise<void>                 // resuelve siempre, también si falla
  recompensado(): Promise<'visto' | 'cancelado' | 'sin-anuncio'>
}
```

- `anuncios/reglas.ts` es puro, con el reloj inyectado: `debeIntersticial(estado, contexto)` y `pistaNecesitaAnuncio(pistasUsadas, sinAnuncios, hayProveedor)`.
- `anuncios/anuncios.svelte.ts` es el estado de la visita (partidas terminadas, último intersticial, `sinAnuncios`). Elige el proveedor y expone `antesDeContinuar(enRed, accion)` y `pedirPista()`.
- *Alternativa descartada*: llamar al plugin directamente desde `App.svelte`. Mezcla la plataforma con la interfaz y no se puede probar.

### 2. Dónde se engancha
- **Partidas terminadas**: `#registrarFin` (o un `$effect` sobre `sesion.fin` en `App.svelte`) avisa a `anuncios.partidaTerminada()`. Así el conteo es exactamente una vez por partida, también en red.
- **Intersticial**: `revancha()` e `irAlMenu()` hacen `await anuncios.antesDeContinuar(...)` antes de su lógica actual. Mientras tanto, los botones del fin se deshabilitan para evitar dobles pulsaciones.
- **Pistas**: `BotonPista` consulta `pistaNecesitaAnuncio(sesion.pistas, ...)`.
  - Si no hace falta anuncio, llama a `pedirPista()` como hoy.
  - Si hace falta, muestra un panel pequeño, «Ver un anuncio para la pista», con «Ver» y «Cancelar». Con «Ver» llama al recompensado y solo con `'visto'` o `'sin-anuncio'` pide la pista. Se usa el contador `pistas` que ya existe, así que retomar no regala pistas.

### 3. Elección del proveedor
En `anuncios/elegir.ts`:
1. `?anuncios=falso` → `falso`. Se lee en `ajustes.ts` junto a `?rapido`.
2. `esNativa()` → `admob`.
3. `import.meta.env.VITE_ADSENSE_CLIENTE` → `web`.
4. Si no → `nulo`.

Los proveedores `admob` y `web` se cargan con `import()` dinámico, para que el bundle web no arrastre el plugin.

El proveedor falso guarda las llamadas en `window.__anuncios` y en un `data-anuncios` del `<body>`, para que Playwright las lea. El recompensado devuelve lo que diga `?recompensa=visto|cancelado|sin-anuncio` (por defecto `visto`).

### 4. AdMob: `@capacitor-community/admob`
- Es el plugin mantenido para Capacitor e incluye UMP (`requestConsentInfo`, `showConsentForm`, `showPrivacyOptionsForm`).
- Al aplicar el change hay que comprobar que la versión publicada es compatible con Capacitor 8. Si no lo es, se fija la última compatible o se usa la rama que la soporte; si no existe ninguna, se para y se consulta.
- Se precarga el siguiente intersticial y el siguiente recompensado tras mostrar cada uno.
- Las cargas tienen un tiempo máximo de 5 s; si se pasan, el proveedor resuelve como «sin anuncio».
- Los identificadores:
  - en debug, los de prueba de Google;
  - en release, `ADMOB_APP_ID`, `ADMOB_INTERSTICIAL` y `ADMOB_RECOMPENSADO` desde el entorno: un `manifestPlaceholders` en `build.gradle` para el ID de la app, y un `VITE_ADMOB_*` en el build del cliente para los bloques.
- Si en release falta alguno, el build falla, para no publicar con IDs de prueba.

### 5. Compras: `@capgo/native-purchases`
- Soporta Capacitor 8 y Google Play Billing 7+, y tiene una API sencilla para productos no consumibles: `getProducts`, `purchaseProduct`, `restorePurchases`, y acusa recibo de la compra (*acknowledge*).
- *Alternativa*: `cordova-plugin-purchase`, más pesado y con API de Cordova. *Alternativa*: RevenueCat, que añade un servicio de terceros, cuenta y política.
- Al arrancar se llama en segundo plano a `restorePurchases()`. Si encuentra `quitar_anuncios`, guarda `juegos-de-mesa/sin-anuncios = true`; si responde sin la compra, la quita (por un reembolso, por ejemplo). Si falla, se mantiene el valor guardado.
- Plan B si el plugin no encaja con Capacitor 8: un plugin Kotlin propio y mínimo dentro de `packages/movil/android`, con Billing Library.

### 6. Interfaz del menú
En el pie de `Menu.svelte`, junto a «Privacidad», y solo en la app:
- «Quitar anuncios (precio)» o «Sin anuncios ✓»;
- «Restaurar compra»;
- «Privacidad de los anuncios», solo si `necesitaConsentimiento()`.

Los textos van en una sección nueva, `T.anuncios`.

### 7. Consentimiento al primer anuncio, no al arrancar
- `consentir()` se llama la primera vez que `antesDeContinuar` o una pista decide pedir un anuncio. Así la primera experiencia es jugar, no un formulario.
- Mientras no haya consentimiento, UMP decide si se pueden pedir anuncios (`canRequestAds`). Si no se puede, el anuncio se trata como «sin anuncio».

## Risks / Trade-offs

- [Los plugins aún no soportan Capacitor 8] → comprobarlo en la tarea 1. Los planes B están en las decisiones 4 y 5, y la interfaz no cambia con ellos.
- [Intersticiales que espantan a los jugadores mayores, el público natural] → periodo de gracia de 2 partidas, 3 minutos entre anuncios y nada a mitad de partida. Los números son constantes en `reglas.ts` para ajustarlos con datos.
- [Política de Familias si Play cree que la app es para niños (Casita robada)] → público 18+ en la ficha y ningún texto de la ficha dirigido a niños.
- [Los E2E se vuelven inestables] → el proveedor por defecto en la web es `nulo`, así que los tests actuales no ven nada. Solo los E2E nuevos usan `?anuncios=falso`.
- [Una compra que se pierde por un error de red] → se usa el último valor conocido y se ofrece «Restaurar compra».
- [El indicador en `localStorage` se puede editar] → se acepta: solo afecta a quien lo edita en su propio dispositivo.
- [La spec `app-android` aún no está archivada] → archivar `red-publica-movil` antes de archivar este change.

## Migration Plan

La app aún no está en la Play Console, así que este change incluye el alta.

```
día 0   alta + ficha + AAB actual (sin anuncios) en la pista cerrada ──┐ 14 días
        AdMob (app no publicada, bloques) + app-ads.txt                │ de prueba
        implementar anuncios y compras, probar en debug                │
        AAB con anuncios en la pista → crear quitar_anuncios           │
        probar compra con tester de licencia, actualizar la ficha      │
día 14+ solicitar producción → publicar → vincular AdMob ◄─────────────┘
```

1. Alta en la Play Console y AAB actual en la pista cerrada desde el primer día. Las tareas 5.4 y 5.5 de `red-publica-movil` (alta y prueba manual) se hacen aquí, en el grupo 1.
2. AdMob: crear la app sin publicar y los bloques, y publicar `app-ads.txt`.
3. Implementar y probar en debug con los IDs de prueba.
4. Subir a la pista cerrada el AAB con anuncios. Solo entonces deja la Play Console crear el producto `quitar_anuncios`. Probar la compra con un tester de licencia.
5. Actualizar la seguridad de los datos y la ficha. Al cumplirse los 14 días, solicitar el acceso a producción, publicar y vincular AdMob con la ficha.
6. Archivar `red-publica-movil` antes de archivar este change.

**Vuelta atrás**: compilar sin los `ADMOB_*` no es posible en release, así que la forma de apagarlo es subir una versión con el proveedor `nulo` forzado (`VITE_ANUNCIOS=nulo`). Este interruptor de emergencia también se implementa.

## Open Questions

- El precio de «Quitar anuncios» (se sugieren 2,99 € con precios locales de Play) lo decide el usuario en la Play Console. No afecta al código.
- Cuál es el AdMob App ID real: lo pone el usuario en los secrets.
