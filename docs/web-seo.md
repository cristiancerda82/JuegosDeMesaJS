# Páginas de reglas, buscadores y AdSense

La web publica una página de reglas por juego e idioma, más un índice por idioma:

- en español, `reglas/<juego>/`;
- en inglés, `en/rules/<game>/`;
- en portugués, `pt/regras/<jogo>/`.

También publica `sitemap.xml` y `robots.txt`. Las páginas se generan en cada `vite build`, a partir de las mismas guías de la app (change `web-seo`), y GitHub Pages las publica con el resto de la web en cada push a `main`. La app Android no las lleva.

## La dirección pública

Todas las direcciones para los buscadores salen de `URL_PUBLICA`, en `packages/client/src/sitio.ts`: el `canonical`, los `hreflang`, los datos estructurados, el sitemap y `robots.txt`. Hoy vale `https://cristiancerda82.github.io/JuegosDeMesaJS/`. Se puede cambiar en un build concreto con la variable `VITE_URL_PUBLICA`.

> `robots.txt` solo cuenta en la raíz de un dominio. Mientras la web viva en una carpeta de `github.io`, Google no lo lee; basta con enviar el sitemap desde Search Console. Con el dominio propio, `robots.txt` empieza a contar sin cambiar nada.

## Dar de alta la web en Google Search Console

1. Entra en <https://search.google.com/search-console> y pulsa **Añadir propiedad**.
2. Elige **Prefijo de URL** y escribe la dirección pública completa, con la barra final.
3. Verifica la propiedad con la **etiqueta HTML**: Google te da un `<meta name="google-site-verification" …>`. Pídeme que lo añada al `index.html` del cliente, y publica.
4. En **Sitemaps**, envía `sitemap.xml`. Google lo resuelve desde la propiedad, así que basta con ese nombre.
5. Las páginas tardan días o semanas en aparecer. En **Inspección de URLs** puedes pedir que se rastree una página concreta, por ejemplo la del Tute.

## Pedir AdSense

AdSense revisa la web antes de aprobarla y suele pedir un dominio propio: con una dirección de `github.io` lo normal es que la rechace. Por eso conviene pedirlo después de hacer el change `dominio-propio`.

1. En <https://adsense.google.com>, añade el sitio con el dominio.
2. Copia tu **ID de editor**, que tiene la forma `ca-pub-1234567890123456`.
3. En **Privacidad y mensajes**, crea el mensaje de consentimiento para el EEE y el Reino Unido y publícalo. Es el que pide el consentimiento en las páginas de reglas, así que la web no necesita otro.
4. Si quieres huecos de anuncio dentro de las páginas, crea en **Anuncios → Por bloque de anuncios** un bloque **de display adaptable** y copia su ID, un número de 10 cifras. Sin bloque, solo se usan los anuncios automáticos.

### Encender los anuncios

En GitHub, en _Settings → Secrets and variables → Actions → Variables_, crea:

| Variable          | Valor                                  |
| ----------------- | -------------------------------------- |
| `ADSENSE_CLIENTE` | El ID de editor, `ca-pub-…`.           |
| `ADSENSE_BLOQUE`  | El ID del bloque adaptable (opcional). |

El siguiente despliegue de `pages.yml`:

- añade el script de AdSense a las páginas de reglas;
- con bloque, pone dos huecos en cada página: tras la segunda sección y al final;
- publica `ads.txt`.

La aplicación del juego nunca lleva anuncios de AdSense: sus anuncios son los del change `anuncios`.

Para apagarlos, borra las variables y vuelve a publicar.

## Al pasar a un dominio propio

1. Haz el change `dominio-propio`. Cambia `URL_PUBLICA` a la dirección nueva, y GitHub redirige las direcciones de `github.io`.
2. En Search Console, añade la propiedad del dominio nuevo y envía otra vez `sitemap.xml`.
3. En la propiedad antigua, usa **Cambio de dirección**, si la consola lo ofrece para esa propiedad.

## Los nombres de las direcciones

La dirección de cada juego sale de su nombre en cada idioma, por ejemplo «Póquer de dados» → `poquer-de-dados`. Cambiar un nombre cambia su dirección y pierde lo que tenía en los buscadores. Por eso el test `src/reglas/rutas.test.ts` las compara con la lista guardada en `src/reglas/rutas-guardadas.ts`: si un cambio es a propósito, se actualiza esa lista.
