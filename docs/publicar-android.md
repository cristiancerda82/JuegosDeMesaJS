# Publicar la app Android en Google Play

La app Android (`packages/movil`) es el mismo cliente web empaquetado con Capacitor. Esta guía
sigue el orden de una primera publicación. El servidor de salas tiene su propia guía:
[desplegar-servidor.md](desplegar-servidor.md).

## Datos fijos

| Dato                   | Valor                                                              | Nota                                                                                    |
| ---------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| Identificador (appId)  | `com.crissdeveloper.juegosdemesa`                                  | No se puede cambiar después de la primera subida.                                       |
| Nombre                 | Juegos de mesa / Card Games / Jogos de Cartas                      | Bajo el icono, según el idioma del móvil. En la tienda, los de `docs/ficha-play.md`.    |
| Esquema del WebView    | `https://localhost`                                                | No cambiarlo: se perderían las partidas guardadas, las estadísticas y las preferencias. |
| Servidor de salas      | `wss://juegosdemesajs-production.up.railway.app`                   | Variable del repositorio `SERVIDOR_RED`. El servidor debe aceptar `https://localhost`.  |
| Nivel de API           | `targetSdkVersion 36` (Android 16)                                 | El que exige Google Play desde el 31-08-2026. Revisarlo cada año.                       |
| Política de privacidad | `https://cristiancerda82.github.io/JuegosDeMesaJS/privacidad.html` | Se publica con la web (`packages/client/public/privacidad.html`).                       |
| Anuncios               | Google AdMob: un intersticial y un recompensado                    | IDs en los secrets `ADMOB_*` (sección 3, «Anuncios y compra»).                          |
| Compra                 | `quitar_anuncios`, producto único (no consumible)                  | Se crea en Play Console después de subir el primer AAB con anuncios.                    |

## En local

Hace falta Android Studio (trae el JDK 21 y el SDK de Android).

```sh
pnpm movil:build   # compila el cliente con el servidor público y lo copia al proyecto Android
pnpm movil:apk     # APK de depuración: packages/movil/android/app/build/outputs/apk/debug/
pnpm movil:aab     # AAB de publicación: packages/movil/android/app/build/outputs/bundle/release/
pnpm movil:abrir   # abre el proyecto en Android Studio
```

- Hay que lanzar `pnpm movil:build` después de cada cambio en el cliente.
- Para instalar el APK en un móvil con la depuración USB activada:
  `adb install -r packages/movil/android/app/build/outputs/apk/debug/app-debug.apk`.
- El APK de depuración usa siempre la app y los bloques **de prueba** de Google: los anuncios
  dicen «Test Ad» y no cobran. Para ver el formulario de consentimiento como en Europa, compila
  con `VITE_ADMOB_GEOGRAFIA=eea`.
- `movil:aab` (publicación) se para si falta `ADMOB_APP_ID`. El workflow además exige
  `VITE_ADMOB_INTERSTICIAL` y `VITE_ADMOB_RECOMPENSADO` (`construir.mjs --publicacion`).
- `VITE_ANUNCIOS=nulo` compila la app sin anuncios ni compra (interruptor de emergencia).
- Sin las variables de la clave de subida, `movil:aab` genera un AAB sin firmar, que Play no
  acepta. Para firmarlo en local, define las mismas variables que usa el workflow
  (`ANDROID_KEYSTORE`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` y
  `ANDROID_KEY_PASSWORD`).
- El icono y la pantalla de inicio salen de `packages/client/public/icono.svg`. Si cambia, regenera
  las imágenes con `node packages/movil/scripts/iconos.mjs` y, desde `packages/movil`,
  `npx @capacitor/assets generate --android --assetPath assets --iconBackgroundColor '#0f5132' --splashBackgroundColor '#0f5132'`.

## 1. La clave de subida (una sola vez)

Con Play App Signing, Google guarda la clave con la que se firma la app para los usuarios, y tú
firmas cada subida con una **clave de subida** propia. Si la pierdes, se puede pedir a Google
que la cambie, pero lleva días. Guárdala fuera del repositorio, con copia de seguridad.

```sh
keytool -genkeypair -v -keystore subida-juegosdemesa.jks -alias subida \
  -keyalg RSA -keysize 2048 -validity 10000
```

`keytool` está en `C:\Program Files\Android\Android Studio\jbr\bin`. Te pedirá dos contraseñas
(la del almacén y la de la clave) y unos datos de nombre que no se publican.

En GitHub, _Settings → Secrets and variables → Actions → Secrets_, crea:

| Secret                      | Valor                                    |
| --------------------------- | ---------------------------------------- |
| `ANDROID_KEYSTORE_BASE64`   | El archivo `.jks` en base64 (ver abajo). |
| `ANDROID_KEYSTORE_PASSWORD` | La contraseña del almacén.               |
| `ANDROID_KEY_ALIAS`         | `subida` (o el alias que usaste).        |
| `ANDROID_KEY_PASSWORD`      | La contraseña de la clave.               |

Para obtener el base64 en PowerShell:
`[Convert]::ToBase64String([IO.File]::ReadAllBytes("subida-juegosdemesa.jks")) | Set-Clipboard`.

## 2. Generar el AAB en GitHub

En _Actions → App Android → Run workflow_ (o al subir una etiqueta `v1.0.0`, `v1.1.0`…):

1. Compila el cliente con `SERVIDOR_RED` y ejecuta `cap sync`.
2. Firma el AAB con la clave de subida.
3. Lo deja como artefacto `juegos-de-mesa-<n>`, que se descarga desde la ejecución.

El `versionCode` es el número de ejecución del workflow, así que siempre sube. El `versionName`
es el nombre de la etiqueta, o `1.0.<n>` si se lanza a mano.

## 3. Crear la app en Play Console

1. _Crear app_: nombre «Juegos de mesa», idioma español, **juego**, **gratis**.
2. _Firma de apps_: acepta Play App Signing (la clave de subida es la del paso 1).
3. Ficha de la tienda:
   - nombre, descripción breve y completa: las de español en [ficha-play.md](ficha-play.md);
   - icono de 512 px (`packages/client/public/icono-512.png`);
   - gráfico de funciones de 1024 × 500 y capturas del móvil en vertical: se generan con el spec
     de las capturas (sección «Fichas en otros idiomas»);
   - categoría **Cartas**.
4. _Política de privacidad_: la dirección de la tabla de arriba. La página tiene las tres versiones
   (`#es`, `#en` y `#pt`); sin ancla se ve la española.

### Fichas en otros idiomas

La app está en español, inglés y portugués de Brasil, y la ficha también:

1. Genera las capturas y el gráfico de funciones de los tres idiomas desde `packages/client`:

   ```sh
   CAPTURAS_TIENDA=../../capturas-tienda npx playwright test e2e/capturas-tienda.spec.ts
   ```

   En `capturas-tienda/es`, `/en` y `/pt` quedan `grafico-1024x500.png` y cuatro capturas de
   1080 × 2160 (menú, Brisca, Escoba y Klondike). La carpeta no se sube al repositorio.

2. En Play Console, _Presencia en Google Play → Ficha de la tienda principal → Gestionar
   traducciones → Añadir tus propias traducciones_: marca **Inglés (Estados Unidos) – en-US** y
   **Portugués (Brasil) – pt-BR**.
3. En cada idioma, pega el nombre y las descripciones de [ficha-play.md](ficha-play.md) y sube el
   gráfico y las capturas de su carpeta. Lo que no se traduzca se muestra en español.
4. Repite las capturas cuando cambie el aspecto de la app, y el número de juegos de las
   descripciones cuando se añada uno.
5. _Contenido de la app_: **contiene anuncios: sí**. En la ficha aparecerá «Contiene anuncios» y,
   cuando exista el producto, «Compras en la aplicación».

### Anuncios y compra

**AdMob** (se puede hacer antes de publicar):

1. En [admob.google.com](https://admob.google.com), con la misma cuenta de Google, _Apps →
   Añadir app_: Android, «¿Está publicada?» **No**. Cuando esté en producción, en la app de
   AdMob, _Configuración de la app → Añadir tienda_ para vincularla con la ficha de Play.
2. Crea dos bloques de anuncios: **Intersticial** («fin de partida») y **Bonificado** («pista»).
3. _Privacidad y mensajes_: crea el mensaje de **RGPD** (Europa) para la app, en español, con el
   enlace a la política de privacidad. Sin él, la app no puede pedir el consentimiento y en
   Europa no se mostrarán anuncios. Publica también el de **regulaciones estatales de EE. UU.**
4. En GitHub, _Secrets_:

   | Secret               | Valor                                                      |
   | -------------------- | ---------------------------------------------------------- |
   | `ADMOB_APP_ID`       | El ID de la app, `ca-app-pub-XXXXXXXXXXXXXXXX~NNNNNNNNNN`. |
   | `ADMOB_INTERSTICIAL` | El ID del bloque intersticial, `ca-app-pub-…/…`.           |
   | `ADMOB_RECOMPENSADO` | El ID del bloque bonificado, `ca-app-pub-…/…`.             |

5. **`app-ads.txt`**: AdMob lo busca en la raíz del sitio web de desarrollador que pongas en la
   ficha de Play. Su contenido es la línea que da AdMob en _Apps → app-ads.txt_
   (`google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`).
   - Con el dominio propio (change `dominio-propio`): guárdalo en
     `packages/client/public/app-ads.txt` y pon `https://juegosdemesa.app` como sitio web.
   - Sin él: en la raíz del repositorio `cristiancerda82.github.io` (el mismo de los App Links,
     sección 5) y pon `https://cristiancerda82.github.io` como sitio web.

**La compra «Quitar anuncios»** (después de subir a una pista de pruebas un AAB con anuncios,
porque Play Console no deja crear productos hasta que hay una versión con la librería de
facturación):

1. _Monetizar con Play → Productos → Productos únicos → Crear_: ID **`quitar_anuncios`** (tiene
   que ser exactamente este), nombre «Quitar anuncios», descripción «Juega sin anuncios y con
   pistas sin límite en los solitarios.», precio (por ejemplo 2,99 €; Play calcula el resto de
   monedas) y **Activar**.
2. _Configuración → Pruebas de licencias_: añade las cuentas de prueba. Compran sin pagar, y la
   compra se puede reembolsar desde _Gestión de pedidos_ para repetir la prueba.

### Seguridad de los datos

Respuestas que coinciden con la política de privacidad:

- **¿Recoge o comparte datos?** Sí: para jugar en red y por el SDK de anuncios de Google AdMob.
- **Datos recogidos por la app** (red): _Actividad en apps → Otras acciones_ (las jugadas de la
  partida en red) y _Información personal → Nombre_ (el nombre que el jugador escribe para la
  sala, que no tiene por qué ser el real). En los dos: se tratan de forma **efímera** (solo en
  memoria mientras dura la sala), son **opcionales** (solo si se juega en red) y su fin es la
  **funcionalidad de la app**.
- **Datos que recoge y comparte el SDK de AdMob** (según la guía de Google para AdMob; revísala
  por si cambia):
  - _Ubicación → Ubicación aproximada_ (derivada de la IP);
  - _Identificadores de dispositivo u otros → ID de publicidad_;
  - _Actividad en apps → Interacciones con la app_ (con los anuncios);
  - _Información y rendimiento de la app → Registros de fallos y Diagnóstico_.

  Fines: **publicidad o marketing**, **analíticas** y **prevención de fraude, seguridad y
  cumplimiento**. Recogidos y **compartidos** (con Google), **no efímeros**, **obligatorios**
  (el jugador no puede desactivarlos salvo con la compra).

- **Compras**: el pago lo gestiona Google Play, la app no recoge datos de pago (no se declara).
- **Cifrado en tránsito**: sí (`wss://` y HTTPS del SDK).
- **Borrado de datos**: no hay cuentas ni datos guardados en el servidor. Las salas desaparecen al
  cerrarse. Los datos de publicidad los gestiona Google.
- **ID de publicidad** (_Contenido de la app → ID de publicidad_): **sí**, para **publicidad o
  marketing**. La app declara el permiso `AD_ID`.

### Clasificación por edades (cuestionario IARC)

- Categoría: **Juego**.
- Juegos de azar: hay **juego de azar simulado** (Texas Hold'em, póker de cinco cartas, Blackjack,
  Siete y media, Bourré…), **sin dinero real** y sin comprar ni ganar nada de valor.
- Sin violencia, sexo, lenguaje malsonante ni drogas.
- Interacción entre usuarios: los jugadores de una sala privada ven el nombre de los demás. No hay
  chat ni se comparte la ubicación.

La clasificación saldrá más alta de lo normal por el azar simulado (por ejemplo, PEGI 12 o más en
algunos países). Es lo esperado.

### Público objetivo

**Solo mayores de 18 años.** **No** marcar el programa Familias: hay juego de azar simulado, y
con niños en el público AdMob solo podría usar redes certificadas para Familias. Ningún texto ni
captura de la ficha debe dirigirse a niños (Casita robada aparece como juego de cartas
tradicional, no infantil).

## 4. Pruebas

1. _Pruebas → Prueba interna_: crea una versión, sube el AAB y añade tu cuenta como tester.
   Instálala desde el enlace de la prueba y haz la prueba manual de abajo.
2. Si Play Console lo pide para las cuentas personales nuevas (fue el caso con Twistlab):
   _Prueba cerrada_ con al menos **12 testers durante 14 días seguidos**. Se pueden reutilizar los
   testers de Twistlab (su lista de correos o su Grupo de Google). Las versiones nuevas se suben a
   la misma prueba sin reiniciar el plazo.
   Conviene empezar la prueba cerrada **cuanto antes**, aunque sea con un AAB sin anuncios: el
   plazo de 14 días corre mientras se terminan los anuncios, y la versión con anuncios se sube
   después a la misma prueba.
3. Con el AAB con anuncios en la prueba: crea el producto `quitar_anuncios` (sección 3) y prueba
   la compra con una cuenta de pruebas de licencias.
4. Después, _Producción → Solicitar acceso_ y crear la versión de producción. Ya publicada,
   vincula la app de AdMob con la ficha.

### Prueba manual en un dispositivo físico

- [ ] Primera apertura en **modo avión**: aparece el menú y se juega una partida entera contra la IA.
- [ ] No aparece «Instalar» ni el aviso de versión nueva.
- [ ] Botón atrás:
  - [ ] cierra la guía y los paneles de favoritos y recientes;
  - [ ] en el menú, vuelve de una familia y borra la búsqueda;
  - [ ] en las opciones, las estadísticas y el muestrario, vuelve al menú;
  - [ ] en una partida local, vuelve al menú y ofrece retomarla;
  - [ ] en red o en la sala de espera, pregunta antes de salir, y si cancelas sigues jugando;
  - [ ] en el menú principal, cierra la app.
- [ ] Segundo plano: deja una partida local a medias, abre otras apps, vuelve y sigue en el mismo
      punto (o el menú ofrece retomarla si el sistema cerró la app).
- [ ] Red: crea una sala en la app y únete desde la web publicada (y al revés). Pasa la app a
      segundo plano unos segundos durante la partida y comprueba que vuelve a su asiento.
- [ ] En horizontal y en vertical, nada queda tapado por la muesca ni por las barras del sistema.
- [ ] El icono, el nombre y la pantalla de inicio se ven bien.
- [ ] Anuncios (con la versión de la pista, o el APK de depuración con anuncios de prueba):
  - [ ] las dos primeras partidas no tienen anuncio; a partir de la tercera, al pulsar «Jugar
        otra vez» o «Volver al menú» sale un intersticial, y no otro antes de 3 minutos;
  - [ ] en Europa (o con `VITE_ADMOB_GEOGRAFIA=eea`), antes del primer anuncio sale el formulario
        de consentimiento, y el menú muestra «Privacidad de los anuncios», que lo vuelve a abrir;
  - [ ] en un solitario, la cuarta pista ofrece un anuncio: viéndolo entero se da la pista y
        cerrándolo antes, no;
  - [ ] en modo avión, «Jugar otra vez» no espera y la cuarta pista se da gratis en 5 s como mucho.
- [ ] Compra (con una cuenta de pruebas de licencias): «Quitar anuncios» muestra el precio, la
      compra quita los intersticiales y el anuncio de las pistas y el menú dice «Sin anuncios ✓».
      Al desinstalar y reinstalar, la compra vuelve sola (o con «Restaurar compra»).

## 5. Enlaces que abren la app (App Links)

Los enlaces de invitación a una sala (`https://cristiancerda82.github.io/JuegosDeMesaJS/?sala=XXXXX`)
abren la app, si está instalada, solo cuando Android puede verificar que el dominio es tuyo. Para
eso busca `https://cristiancerda82.github.io/.well-known/assetlinks.json`, que está en la **raíz**
del dominio. Una página de proyecto como `JuegosDeMesaJS` no puede publicar ese archivo. Hasta
que lo publiques, el enlace abre la web, que también entra en la sala.

1. En Play Console, _Prueba y publica → Integridad de la app → Firma de apps_, copia la huella
   **SHA-256** de la clave de firma de apps. Copia también la de la clave de subida, para que
   funcione con las versiones de la prueba interna. Su huella se obtiene con
   `keytool -list -v -keystore subida-juegosdemesa.jks -alias subida`.
2. En GitHub, crea un repositorio público llamado exactamente `cristiancerda82.github.io`, con
   Pages activado desde la rama `main`.
3. Añade al repositorio:
   - un archivo vacío `.nojekyll`. Sin él, Jekyll no publica las carpetas que empiezan por punto;
   - `.well-known/assetlinks.json`, copiado de `packages/movil/assetlinks.ejemplo.json` con tus
     dos huellas.
4. Comprueba que `https://cristiancerda82.github.io/.well-known/assetlinks.json` responde con el
   JSON. Después, con la app instalada desde Play (o la de la prueba interna), ejecuta:

   ```sh
   adb shell pm verify-app-links --re-verify com.crissdeveloper.juegosdemesa
   adb shell pm get-app-links com.crissdeveloper.juegosdemesa   # debe decir «verified»
   ```

Publicar el repositorio `cristiancerda82.github.io` no cambia la dirección de `JuegosDeMesaJS`.

## Lista de comprobación antes de cada versión de producción

- [ ] `targetSdkVersion` es el que exige Google Play en la fecha de publicación.
- [ ] AAB firmado con la clave de subida y generado por el workflow.
- [ ] Política de privacidad publicada y enlazada en la ficha. Si cambia lo que se envía al
      servidor o lo que recoge el SDK de anuncios, actualizar la política y la seguridad de los datos.
- [ ] Secrets `ADMOB_APP_ID`, `ADMOB_INTERSTICIAL` y `ADMOB_RECOMPENSADO` con los IDs reales;
      `app-ads.txt` publicado en el sitio web de la ficha.
- [ ] «Contiene anuncios», ID de publicidad declarado y público objetivo solo mayores de 18 años.
- [ ] Producto `quitar_anuncios` activo, con la compra probada con una cuenta de pruebas.
- [ ] Formulario de seguridad de los datos y cuestionario de clasificación completos y al día.
- [ ] Todos los tests y los E2E en verde (`pnpm -r test` y `pnpm --filter @juegos/client test:e2e`).
- [ ] Prueba manual en al menos un dispositivo físico, en una pista de pruebas.
- [ ] El servidor de Railway responde en `/salud` y admite el origen `https://localhost`.
