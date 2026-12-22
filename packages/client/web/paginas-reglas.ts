/// <reference types="node" />
// Este archivo corre en Node, durante el build; el resto del cliente solo ve los tipos del DOM.
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { performance } from 'node:perf_hooks';
import { createServer, loadEnv, type Plugin, type ResolvedConfig, type ViteDevServer } from 'vite';
import type { Generador } from '../src/reglas/generar';
import type { Anuncios } from '../src/reglas/plantilla';
import type * as Sitemap from '../src/reglas/sitemap';
import type { Idioma } from '../src/textos';

/**
 * Las páginas de reglas de la web (spec paginas-reglas; change web-seo, design, decisión 1): al
 * acabar el build, un servidor de Vite por idioma carga la guía en ese idioma y pinta sus páginas
 * en `dist`. Con `SIN_REGLAS=1` (el build de la app Android) no hace nada.
 */
export function paginasReglas(): Plugin {
  let config: ResolvedConfig;
  return {
    name: 'juegos:paginas-reglas',
    apply: 'build',
    configResolved(c) {
      config = c;
    },
    async closeBundle() {
      if (process.env.SIN_REGLAS === '1' || config.build.ssr) return;
      const inicio = performance.now();
      const env = loadEnv(config.mode, config.envDir || config.root, 'VITE_');
      const anuncios: Anuncios | undefined = env.VITE_ADSENSE_CLIENTE
        ? { cliente: env.VITE_ADSENSE_CLIENTE, bloque: env.VITE_ADSENSE_BLOQUE || undefined }
        : undefined;
      const idiomas: Idioma[] = ['es', 'en', 'pt'];
      const servidores: ViteDevServer[] = [];
      try {
        // Un servidor por idioma: cada uno tiene sus módulos, evaluados con los textos de su idioma.
        const generadores = await Promise.all(
          idiomas.map(async (idioma) => {
            const servidor = await createServer({
              root: config.root,
              envDir: config.envDir,
              mode: config.mode,
              configFile: false,
              logLevel: 'error',
              appType: 'custom',
              server: { middlewareMode: true, hmr: false, ws: false, watch: null },
              plugins: [svelte({ compilerOptions: { css: 'injected' } })],
              ssr: { noExternal: ['@juegos/engine', '@juegos/server'] },
              optimizeDeps: { noDiscovery: true, include: [] },
              // Cada servidor con su caché: si no, los tres se pisan al preparar las dependencias.
              cacheDir: join(config.cacheDir, `reglas-${idioma}`),
            });
            servidores.push(servidor);
            const modulo = (await servidor.ssrLoadModule('/src/reglas/generar.ts')) as {
              generar: (idioma: Idioma) => Promise<Generador>;
            };
            return modulo.generar(idioma);
          }),
        );
        const salida = config.build.outDir;
        const escribir = (archivo: string, contenido: string) => {
          const ruta = join(salida, archivo);
          mkdirSync(dirname(ruta), { recursive: true });
          writeFileSync(ruta, contenido);
        };
        let paginas = 0;
        for (const g of generadores) {
          for (const p of g.pintar(generadores, anuncios)) {
            escribir(p.archivo, p.html);
            paginas++;
          }
        }
        // Los estilos de la aplicación y, detrás, los de las páginas de reglas.
        const fuente = (archivo: string) =>
          readFileSync(join(config.root, 'src', archivo), 'utf-8');
        escribir('reglas/estilos.css', `${fuente('estilos.css')}\n${fuente('reglas/reglas.css')}`);
        const urlPublica = generadores[0]!.urlPublica;
        const alternas: Sitemap.Alternas[] = [
          ...Object.keys(generadores[0]!.rutas).map((id) =>
            Object.fromEntries(generadores.map((g) => [g.idioma, g.rutas[id]!])),
          ),
          Object.fromEntries(generadores.map((g) => [g.idioma, g.indice])),
        ];
        // Por el servidor de Vite, como la guía: la configuración solo importa tipos de `src`.
        const { adsTxt, robotsTxt, sitemapXml } = (await servidores[0]!.ssrLoadModule(
          '/src/reglas/sitemap.ts',
        )) as typeof Sitemap;
        escribir('sitemap.xml', sitemapXml(alternas, urlPublica));
        escribir('robots.txt', robotsTxt(urlPublica));
        if (anuncios) escribir('ads.txt', adsTxt(anuncios.cliente));
        config.logger.info(
          `Páginas de reglas: ${paginas} en ${Math.round(performance.now() - inicio)} ms`,
        );
      } finally {
        await Promise.all(servidores.map((s) => s.close()));
      }
    },
  };
}
