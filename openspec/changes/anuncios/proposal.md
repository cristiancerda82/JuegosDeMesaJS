## Why

La app va a salir en Google Play, y el objetivo es que dé ingresos de forma seria para el público de España, Latinoamérica y, más adelante, inglés y portugués. Hoy no tiene ninguna forma de ganar dinero. La prueba cerrada de 14 días es el momento de preparar los anuncios, para lanzar en producción ya con ingresos. Es el primer paso de la hoja de ruta, a la que seguirán los changes de idiomas, web con SEO, portales de juegos y temas de pago.

## What Changes

- Una capa de anuncios en el cliente con proveedores intercambiables:
  - **nulo**: no muestra nada; es el de por defecto en la web y en los tests;
  - **falso**: activado con `?anuncios=falso`, registra lo que se pide, para los E2E;
  - **AdMob**: en la app Android;
  - **web**: Google H5 Games Ads, preparado pero apagado mientras no haya cuenta de AdSense ni dominio propio.
- **Intersticial** al pulsar «Revancha» o «Volver al menú» en el fin de partida, nunca al aparecer el resultado, con estos límites:
  - nada en las dos primeras partidas terminadas de cada visita;
  - como mucho uno cada 3 minutos;
  - en red, solo al volver al menú, nunca entre partidas de una sala.
- **Anuncio recompensado** en el botón «Pista» de los solitarios: las 3 primeras pistas de cada partida son gratis y a partir de la cuarta se ofrece ver un anuncio para obtenerla. El modo asistido sigue siendo gratis.
- **Consentimiento** de anuncios (Google UMP, obligatorio en el EEE y el Reino Unido) antes de pedir el primero, y un enlace en el menú para revisarlo.
- **Compra «Quitar anuncios»**: producto no consumible de Google Play, con su botón en el menú de la app y la opción de restaurar la compra. Quita los intersticiales y deja las pistas sin límite.
- **Alta de la app en la Play Console**, que aún no está hecha, como primer paso: ficha, prueba cerrada de 12 testers durante 14 días (empieza con la versión actual sin anuncios para no perder tiempo), cuenta de AdMob, `app-ads.txt` y, al final, el paso a producción con la versión que ya lleva anuncios.
- Actualizar la política de privacidad y la guía de publicación (seguridad de los datos, «contiene anuncios», público adulto, prueba de la compra). **BREAKING** para la ficha de Play: la política deja de decir «sin anuncios».

## Capabilities

### New Capabilities
- `anuncios`: proveedores de anuncios, reglas de frecuencia del intersticial, anuncio recompensado, consentimiento, compra para quitar anuncios y modo de prueba.

### Modified Capabilities
- `mesa-cliente`: el botón de pista de los solitarios pide un anuncio recompensado a partir de la cuarta pista de la partida.
- `app-android`: los requisitos de publicación en Google Play reflejan los anuncios, el ID de publicidad, el consentimiento y la compra. Esta spec nace en `red-publica-movil`, que debe archivarse antes de archivar este change.

## Impact

- **Cliente**:
  - nueva carpeta `packages/client/src/anuncios/`;
  - cambios en `App.svelte` (revancha y volver al menú), `pantallas/Menu.svelte` (pie), `mesas/BotonPista.svelte`, `sesion/sesion.svelte.ts` (pistas) y `textos.ts`;
  - `public/privacidad.html`.
- **App Android**:
  - nuevas dependencias de Capacitor para AdMob y Google Play Billing en `packages/movil`;
  - el ID de la app de AdMob y el permiso `AD_ID` en el `AndroidManifest.xml`;
  - los IDs reales de los bloques de anuncios, desde variables de entorno en `android.yml`; en debug se usan los de prueba.
- **Documentación**: `docs/publicar-android.md`.
- **Cuentas, que gestiona el usuario**: AdMob (app y dos bloques), el producto `quitar_anuncios` en la Play Console y los secrets en GitHub.
- No cambian el motor ni el servidor.
