import type { Idioma } from '../textos';
import { absoluta, escapar } from './plantilla';

/**
 * `sitemap.xml`, `robots.txt` y `ads.txt` (spec paginas-reglas, «Sitemap y robots» y «Anuncios
 * con ID de editor»), desde la dirección pública.
 */

/** Una página en todos sus idiomas: la ruta de cada uno. */
export type Alternas = Readonly<Partial<Record<Idioma, string>>>;

export function sitemapXml(paginas: readonly Alternas[], urlPublica: string): string {
  const urls = paginas.flatMap((alternas) => {
    const enlaces = Object.entries(alternas).map(
      ([idioma, ruta]) =>
        `    <xhtml:link rel="alternate" hreflang="${idioma}" href="${escapar(absoluta(ruta, urlPublica))}"/>`,
    );
    const porDefecto = alternas.en ?? Object.values(alternas)[0];
    if (porDefecto) {
      enlaces.push(
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapar(absoluta(porDefecto, urlPublica))}"/>`,
      );
    }
    return Object.values(alternas).map(
      (ruta) =>
        `  <url>\n    <loc>${escapar(absoluta(ruta, urlPublica))}</loc>\n${enlaces.join('\n')}\n  </url>`,
    );
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}

export const robotsTxt = (urlPublica: string): string =>
  `User-agent: *\nAllow: /\n\nSitemap: ${absoluta('sitemap.xml', urlPublica)}\n`;

/** `ads.txt` con el editor de AdSense: el ID sin el prefijo `ca-`. */
export const adsTxt = (cliente: string): string =>
  `google.com, ${cliente.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`;
