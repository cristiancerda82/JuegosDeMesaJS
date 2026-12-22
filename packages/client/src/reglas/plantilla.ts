import type { Idioma } from '../textos';

/**
 * El documento HTML de una página de reglas o de un índice (spec paginas-reglas; change web-seo,
 * design, decisión 2). Es una función pura de sus datos: los enlaces entre páginas son relativos
 * a la propia página y las direcciones para los buscadores salen de la dirección pública.
 */

/** Una página de la web: su ruta desde la raíz, como `reglas/tute/`, y su nombre. */
export interface Enlace {
  readonly nombre: string;
  readonly ruta: string;
}

export interface Anuncios {
  /** El ID de editor de AdSense, `ca-pub-…`. */
  readonly cliente: string;
  /** El ID de un bloque de anuncios adaptable; sin él, solo el script (anuncios automáticos). */
  readonly bloque?: string | undefined;
}

export interface TextosPagina {
  readonly app: string;
  readonly jugarAhora: string;
  readonly descargarApp: string;
  readonly todasLasReglas: string;
  readonly otrosDeLaFamilia: string;
  readonly idiomas: string;
  readonly inicio: string;
}

export interface DatosPagina {
  readonly idioma: Idioma;
  readonly ruta: string;
  readonly titulo: string;
  /** El título de la pestaña y de los buscadores; por defecto, `titulo · app`. */
  readonly tituloDocumento?: string;
  readonly descripcion: string;
  /** La misma página en cada idioma, con el nombre del idioma (incluida esta). */
  readonly alternas: readonly (Enlace & { readonly idioma: Idioma })[];
  /** Las migas, de la raíz a esta página (sin «Inicio», que se pone siempre). */
  readonly migas: readonly Enlace[];
  /** El contenido, ya pintado; `<div data-anuncio></div>` marca dónde puede ir un anuncio. */
  readonly cuerpo: string;
  /** Lo que el render pone en el `head`: los estilos de los componentes. */
  readonly head: string;
  /** El juego de la página, para «Jugar ahora»; sin él, es un índice. */
  readonly juego?: string | undefined;
  /** Los otros juegos de su familia, al pie. */
  readonly familia?: { readonly nombre: string; readonly juegos: readonly Enlace[] } | undefined;
  readonly indice: Enlace;
  readonly textos: TextosPagina;
  readonly urlPublica: string;
  readonly enlacePlay: string;
  readonly anuncios?: Anuncios | undefined;
}

/** La marca que deja el contenido donde puede ir un anuncio. */
export const MARCA_ANUNCIO = '<div data-anuncio></div>';

const ENTIDADES: Readonly<Record<string, string>> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export const escapar = (texto: string): string => texto.replace(/[&<>"']/g, (c) => ENTIDADES[c]!);

/** El camino de una página a la raíz de la web: `reglas/tute/` → `../../`. */
export const haciaLaRaiz = (ruta: string): string =>
  '../'.repeat(ruta.split('/').filter(Boolean).length);

/** La dirección pública de una ruta. */
export const absoluta = (ruta: string, urlPublica: string): string =>
  new URL(ruta, urlPublica).toString();

/** El idioma del documento, como en la app: el portugués es el de Brasil. */
export const lang = (idioma: Idioma): string => (idioma === 'pt' ? 'pt-BR' : idioma);

/** JSON dentro de `<script>`: sin `<` que pueda cerrar la etiqueta. */
const jsonEnScript = (valor: unknown) => JSON.stringify(valor).replace(/</g, '\\u003c');

/** Los datos estructurados: `Article` en las páginas de juego y `BreadcrumbList` en todas. */
export function datosEstructurados(d: DatosPagina): unknown[] {
  const url = absoluta(d.ruta, d.urlPublica);
  const migas = [{ nombre: d.textos.inicio, ruta: '' }, ...d.migas];
  const lista = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: migas.map((m, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: m.nombre,
      item: absoluta(m.ruta, d.urlPublica),
    })),
  };
  if (d.juego === undefined) return [lista];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: d.titulo,
      description: d.descripcion,
      inLanguage: lang(d.idioma),
      url,
      mainEntityOfPage: url,
      publisher: { '@type': 'Organization', name: d.textos.app, url: d.urlPublica },
    },
    lista,
  ];
}

function anuncio(a: Anuncios): string {
  if (!a.bloque) return '';
  return (
    `<ins class="adsbygoogle anuncio" style="display:block" data-ad-client="${escapar(a.cliente)}"` +
    ` data-ad-slot="${escapar(a.bloque)}" data-ad-format="auto" data-full-width-responsive="true"></ins>` +
    '<script>(adsbygoogle = window.adsbygoogle || []).push({});</script>'
  );
}

export function paginaHtml(d: DatosPagina): string {
  const raiz = haciaLaRaiz(d.ruta);
  const rel = (ruta: string) => `${raiz}${ruta}` || './';
  const t = d.textos;
  const alterna = (idioma: Idioma) => d.alternas.find((a) => a.idioma === idioma);
  const porDefecto = alterna('en') ?? d.alternas[0];
  const enlacesIdioma = d.alternas
    .map(
      (a) =>
        `<link rel="alternate" hreflang="${a.idioma}" href="${escapar(absoluta(a.ruta, d.urlPublica))}">`,
    )
    .concat(
      porDefecto
        ? [
            `<link rel="alternate" hreflang="x-default" href="${escapar(absoluta(porDefecto.ruta, d.urlPublica))}">`,
          ]
        : [],
    )
    .join('\n    ');
  const scriptAnuncios = d.anuncios
    ? `\n    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(d.anuncios.cliente)}" crossorigin="anonymous"></script>`
    : '';
  const cuerpo = d.cuerpo.split(MARCA_ANUNCIO).join(d.anuncios ? anuncio(d.anuncios) : '');
  const migas = [{ nombre: t.inicio, ruta: '' }, ...d.migas]
    .map((m, i, todas) =>
      i === todas.length - 1
        ? `<li aria-current="page">${escapar(m.nombre)}</li>`
        : `<li><a href="${escapar(rel(m.ruta))}">${escapar(m.nombre)}</a></li>`,
    )
    .join('');
  const idiomas = d.alternas
    .map((a) =>
      a.idioma === d.idioma
        ? `<span lang="${a.idioma}" aria-current="true">${escapar(a.nombre)}</span>`
        : `<a lang="${a.idioma}" hreflang="${a.idioma}" href="${escapar(rel(a.ruta))}">${escapar(a.nombre)}</a>`,
    )
    .join('');
  const jugar = d.juego
    ? `<p class="acciones"><a class="boton principal" data-testid="jugar-ahora" href="${escapar(
        `${raiz || './'}?juego=${encodeURIComponent(d.juego)}&idioma=${d.idioma}`,
      )}">${escapar(t.jugarAhora)}</a> <a class="boton" data-testid="descargar-app" href="${escapar(d.enlacePlay)}">${escapar(t.descargarApp)}</a></p>`
    : '';
  const familia = d.familia
    ? `<section class="familia"><h2>${escapar(t.otrosDeLaFamilia)}: ${escapar(d.familia.nombre)}</h2><ul>${d.familia.juegos
        .map((j) => `<li><a href="${escapar(rel(j.ruta))}">${escapar(j.nombre)}</a></li>`)
        .join('')}</ul></section>`
    : '';
  const estructurados = datosEstructurados(d)
    .map((v) => `<script type="application/ld+json">${jsonEnScript(v)}</script>`)
    .join('\n    ');
  return `<!doctype html>
<html lang="${lang(d.idioma)}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapar(d.tituloDocumento ?? `${d.titulo} · ${t.app}`)}</title>
    <meta name="description" content="${escapar(d.descripcion)}">
    <link rel="canonical" href="${escapar(absoluta(d.ruta, d.urlPublica))}">
    ${enlacesIdioma}
    <meta property="og:title" content="${escapar(d.titulo)}">
    <meta property="og:description" content="${escapar(d.descripcion)}">
    <meta property="og:url" content="${escapar(absoluta(d.ruta, d.urlPublica))}">
    <meta property="og:type" content="${d.juego ? 'article' : 'website'}">
    <link rel="icon" href="${raiz}icono.svg" type="image/svg+xml">
    <link rel="stylesheet" href="${raiz}reglas/estilos.css">
    ${estructurados}${scriptAnuncios}
    ${d.head}
  </head>
  <body>
    <header class="cabecera">
      <a class="marca" href="${raiz || './'}">${escapar(t.app)}</a>
      <nav class="idiomas" aria-label="${escapar(t.idiomas)}">${idiomas}</nav>
    </header>
    <nav class="migas" aria-label="breadcrumb"><ol>${migas}</ol></nav>
    <main>
      <h1>${escapar(d.titulo)}</h1>
      ${jugar}
      ${cuerpo}
      ${jugar}
    </main>
    <footer class="pie">
      ${familia}
      <p><a href="${escapar(rel(d.indice.ruta))}" data-testid="todas-las-reglas">${escapar(t.todasLasReglas)}</a></p>
    </footer>
  </body>
</html>
`;
}
