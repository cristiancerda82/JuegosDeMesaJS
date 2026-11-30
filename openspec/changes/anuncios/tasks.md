## 1. Alta en la Play Console (empieza ya: la prueba cerrada tiene que correr 14 días)

- [x] 1.1 Crear la app en la Play Console con la cuenta existente:
  - `com.crissdeveloper.juegosdemesa`, nombre en la tienda «Juegos de Cartas: Brisca y más» (en el móvil sigue llamándose «Juegos de mesa»), idioma por defecto español (España), juego, gratis;
  - declarar ya «contiene anuncios» y público objetivo de 18 años o más, para no entrar en Familias.
- [ ] 1.2 Comprobar si aplica la prueba cerrada de 12 testers y 14 días, reunir a los testers y subir a la pista cerrada el AAB actual, todavía sin anuncios, generado por `android.yml`, para que empiece a contar el plazo. Si no aplica, subirlo a la pista interna
  - Aplica (cuenta personal). El AAB 8 (1.0.8), ya con anuncios, se envió a revisión en Alpha el 30-11-2026: 176 países sin Corea del Sur y testers por el grupo de Google `testgamegroup`. Falta reunir a los 12 testers.
- [x] 1.3 Ficha de la tienda:
  - descripción corta y larga, capturas de móvil, icono de 512 px y gráfico de funciones de 1024×500;
  - categoría Cartas y enlace a la política de privacidad;
  - seguridad de los datos y cuestionario IARC provisionales, según `docs/publicar-android.md`; se actualizan en el grupo 8.
- [ ] 1.4 Prueba manual de la versión de la pista en un dispositivo físico: sin conexión contra la IA, botón atrás en cada pantalla, segundo plano y vuelta en local y en red, y sala en red entre la app y la web
- [x] 1.5 Cuenta de AdMob:
  - crear la app como «no publicada todavía» (se vincula con la ficha cuando esté publicada);
  - crear los bloques intersticial y recompensado;
  - guardar el App ID y los dos IDs de bloque como secrets en GitHub (`ADMOB_APP_ID`, `ADMOB_INTERSTICIAL`, `ADMOB_RECOMPENSADO`).
- [x] 1.6 `app-ads.txt`:
  - publicarlo en la raíz de un dominio, que mientras no haya dominio propio es el repositorio `cristiancerda82.github.io`;
  - poner ese sitio como web del desarrollador en la ficha.

## 2. Dependencias y comprobaciones previas

- [x] 2.1 Comprobar que `@capacitor-community/admob` y `@capgo/native-purchases` son compatibles con Capacitor 8.6. Si alguno no lo es, aplicar el plan B del diseño (decisiones 4 y 5) o parar y consultar
- [x] 2.2 Añadir los dos plugins a `packages/movil`, ejecutar `cap sync` y comprobar que la app compila en debug (`movil:apk`)

## 3. Lógica pura y estado

- [x] 3.1 `anuncios/reglas.ts`:
  - `debeIntersticial` con el reloj inyectado: periodo de gracia de 2 partidas, 3 minutos entre anuncios, en red solo al volver al menú, y nada con «sin anuncios»;
  - `pistaNecesitaAnuncio`: 3 pistas gratis por partida.
- [x] 3.2 Tests de Vitest de `reglas.ts`, que cubran todos los escenarios de las specs `anuncios` y `mesa-cliente`
- [x] 3.3 `anuncios/proveedor.ts` (interfaz) y los proveedores `nulo` y `falso`:
  - el falso registra en `window.__anuncios` y en `data-anuncios`;
  - el falso lee `?recompensa=` para su respuesta;
  - leer `?anuncios=` en `ajustes.ts`.
- [x] 3.4 `anuncios/elegir.ts`:
  - orden de elección falso → admob → web → nulo, con `import()` dinámico;
  - interruptor de emergencia `VITE_ANUNCIOS=nulo`.
- [x] 3.5 `anuncios/anuncios.svelte.ts`:
  - estado de la visita: partidas terminadas, último intersticial y `sinAnuncios` (leído y guardado con `leerClave`/`guardarClave`, clave `juegos-de-mesa/sin-anuncios`);
  - `partidaTerminada()`, `antesDeContinuar(enRed, accion)` y `pedirPista()`;
  - tiempo máximo de 5 s por anuncio.

## 4. Integración en el cliente

- [x] 4.1 Avisar de cada partida terminada, local y en red, una sola vez por partida
- [x] 4.2 `revancha()` e `irAlMenu()` en `App.svelte`:
  - esperar a `antesDeContinuar` antes de continuar;
  - deshabilitar los botones del fin mientras tanto.
- [x] 4.3 `BotonPista.svelte`:
  - aviso «Pista ▶» a partir de la cuarta pista;
  - panel «Ver un anuncio para la pista» con «Ver» y «Cancelar»;
  - solo con `visto` o `sin-anuncio` se da la pista.
- [x] 4.4 Pie del menú (solo en la app): «Quitar anuncios (precio)», «Sin anuncios ✓», «Restaurar compra» y «Privacidad de los anuncios» (este solo si hace falta)
- [x] 4.5 Textos en una sección `T.anuncios` de `textos.ts`

## 5. Proveedor AdMob y compras (Android)

- [x] 5.1 Proveedor `admob`:
  - iniciar y consentir con UMP (`canRequestAds`, formulario de opciones de privacidad);
  - precargar intersticial y recompensado, con tiempo máximo y respuesta `sin-anuncio` si falla.
- [x] 5.2 Identificadores:
  - `manifestPlaceholders` para `ADMOB_APP_ID`, meta-data en `AndroidManifest.xml` y permiso `AD_ID`;
  - IDs de prueba de Google en debug;
  - en release, `VITE_ADMOB_INTERSTICIAL` y `VITE_ADMOB_RECOMPENSADO`; el build falla si falta alguno.
- [x] 5.3 Compras:
  - consultar el producto `quitar_anuncios` con su precio;
  - comprar y acusar recibo;
  - restaurar al arrancar y desde «Restaurar compra»;
  - mantener el último valor conocido si falla la conexión.
- [x] 5.4 `android.yml`: pasar los secrets `ADMOB_APP_ID`, `ADMOB_INTERSTICIAL` y `ADMOB_RECOMPENSADO` al build

## 6. Privacidad y documentación

- [x] 6.1 `public/privacidad.html`: anuncios de Google AdMob, identificador de publicidad, consentimiento y cómo cambiarlo, compras con Google Play; y actualizar su E2E
- [x] 6.2 `docs/publicar-android.md`:
  - lo hecho en el grupo 1: alta, testers y ficha;
  - cuenta y bloques de AdMob, `app-ads.txt`, producto `quitar_anuncios` y secrets;
  - seguridad de los datos (ID de publicidad, datos del SDK de anuncios) y «contiene anuncios»;
  - público 18+, prueba de la compra con testers de licencia y solicitud de acceso a producción.

## 7. E2E y prueba en debug

- [x] 7.1 Intersticial con `?anuncios=falso`:
  - nada tras la primera y la segunda partida;
  - se pide tras la tercera al pulsar «Revancha»;
  - no se repite antes de 3 minutos (reloj simulado de Playwright).
- [x] 7.2 Red: la revancha no pide intersticial; volver al menú sí, si toca
- [x] 7.3 Pistas en el Klondike:
  - la cuarta pide anuncio;
  - con `?recompensa=cancelado` no se da;
  - con `sin-anuncio` se da gratis;
  - retomar la partida no devuelve las pistas gratis.
- [x] 7.4 Con `juegos-de-mesa/sin-anuncios` puesto no se pide nada y las pistas no piden anuncio
- [ ] 7.5 Emulador o dispositivo en debug:
  - intersticial y recompensado de prueba;
  - formulario de consentimiento con la geografía de depuración del EEE;
  - modo avión sin bloqueos ni esperas de más de 5 s.

## 8. Versión con anuncios en la pista y paso a producción

- [ ] 8.1 Subir a la pista cerrada el AAB con anuncios y compras (versionCode mayor). Esto hace falta antes de poder crear productos, porque la Play Console exige un AAB con el permiso de facturación
- [ ] 8.2 Crear en la Play Console el producto no consumible `quitar_anuncios`, con su precio y su traducción, y añadir testers de licencia
- [ ] 8.3 En un dispositivo físico con la versión de la pista: consentimiento, intersticial, recompensado, y comprar y restaurar «Quitar anuncios» con un tester de licencia (incluida una reinstalación)
- [ ] 8.4 Actualizar la seguridad de los datos (ID de publicidad y datos del SDK de AdMob) y la ficha, que deben coincidir con la nueva `privacidad.html`
- [ ] 8.5 Ejecutar todos los tests (motor, servidor, cliente y E2E), la comprobación de tipos, el lint, el formato y `openspec validate --strict`
- [ ] 8.6 Cuando hayan pasado los 14 días de la prueba cerrada, solicitar el acceso a producción, publicar y vincular la app de AdMob con la ficha publicada
- [x] 8.7 Archivar `red-publica-movil` antes de archivar este change, porque la spec `app-android` nace en él
