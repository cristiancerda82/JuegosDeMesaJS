import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, type Page } from '@playwright/test';
// Primero `textos`: los diccionarios llegan a él por las cartas y si no queda a medio cargar.
import '../src/textos';
import type { Idioma, Textos } from '../src/textos';
import { ES } from '../src/textos/es';
import { EN } from '../src/textos/en';
import { PT } from '../src/textos/pt';
import { conIdioma } from './idioma';
import { abrirJuego } from './menu';

/**
 * Capturas de la ficha de Google Play (spec idiomas, design, decisión 10). Solo corre con
 * `CAPTURAS_TIENDA=<carpeta>`: deja en `<carpeta>/<idioma>/` el gráfico de funciones de
 * 1024 × 500 y 4 capturas del móvil de 1080 × 2160.
 */
const CARPETA = process.env.CAPTURAS_TIENDA;
const DICCIONARIOS: readonly [Idioma, Textos][] = [
  ['es', ES],
  ['en', EN],
  ['pt', PT],
];

test.skip(!CARPETA, 'Solo con CAPTURAS_TIENDA=<carpeta>');
// Una sola pasada: en el proyecto de escritorio (el móvil se emula aquí con su propio contexto).
test.skip(({ isMobile }) => isMobile, 'Solo en el proyecto de escritorio');

/** 360 × 720 con densidad 3: 1080 × 2160, el tamaño de las capturas del móvil. */
const MOVIL = { viewport: { width: 360, height: 720 }, deviceScaleFactor: 3, isMobile: true };

async function empezar(page: Page, juego: 'brisca' | 'klondike' | 'escoba'): Promise<void> {
  await abrirJuego(page, juego);
  await page.getByTestId('empezar').click();
  await expect(page.locator('svg.carta').first()).toBeVisible();
  // Que terminen el reparto y las animaciones.
  await page.waitForTimeout(1500);
}

for (const [idioma, textos] of DICCIONARIOS) {
  test.describe(`capturas de la tienda en ${idioma}`, () => {
    const destino = join(CARPETA ?? '', idioma);

    test.beforeAll(() => mkdirSync(destino, { recursive: true }));

    test('capturas del móvil', async ({ browser }) => {
      const contexto = await browser.newContext({ ...MOVIL, hasTouch: true });
      const page = await contexto.newPage();
      await conIdioma(page, idioma);
      await page.goto('./?rapido');
      await expect(page.getByTestId('buscar')).toBeVisible();
      await page.screenshot({ path: join(destino, '1-menu.png') });

      await empezar(page, 'brisca');
      await page.screenshot({ path: join(destino, '2-brisca.png') });

      await page.goto('./?rapido');
      await empezar(page, 'escoba');
      await page.screenshot({ path: join(destino, '3-escoba.png') });

      await page.goto('./?rapido');
      await empezar(page, 'klondike');
      await page.screenshot({ path: join(destino, '4-klondike.png') });
      await contexto.close();
    });

    test('gráfico de funciones', async ({ browser }) => {
      const contexto = await browser.newContext({ viewport: { width: 1024, height: 500 } });
      const page = await contexto.newPage();
      await conIdioma(page, idioma);
      await page.goto('./?rapido');
      await empezar(page, 'brisca');
      // Sobre la mesa ya cargada (estilos y cartas de la app), se compone el gráfico con el
      // nombre, el lema y las cartas boca arriba que haya.
      await page.evaluate(
        ({ titulo, subtitulo, dorso }) => {
          const cartas = [...document.querySelectorAll('svg.carta')]
            .filter((c) => c.getAttribute('aria-label') !== dorso)
            .slice(0, 4)
            .map((c) => c.outerHTML);
          // Encima de la mesa y no en su lugar: las cartas usan los <defs> de la página.
          const capa = document.createElement('div');
          capa.innerHTML = `
            <div style="position:fixed;inset:0;z-index:2147483647;width:1024px;height:500px;display:flex;align-items:center;gap:48px;
              padding:0 64px;box-sizing:border-box;background:radial-gradient(circle at 30% 40%,
              #1d7a4d,#0f5132 70%);color:#f4f1e6;font-family:system-ui,sans-serif">
              <div style="flex:1">
                <div style="font-size:64px;font-weight:800;line-height:1.05">${titulo}</div>
                <div style="font-size:28px;margin-top:16px;opacity:.9">${subtitulo}</div>
              </div>
              <div style="display:flex">${cartas
                .map(
                  (c, i) =>
                    `<div style="width:120px;margin-left:${i ? -40 : 0}px;transform:rotate(${
                      (i - 1.5) * 8
                    }deg) translateY(${Math.abs(i - 1.5) * 12}px);filter:drop-shadow(0 6px 10px
                    rgba(0,0,0,.4))">${c}</div>`,
                )
                .join('')}</div>
            </div>`;
          document.body.append(capa);
        },
        { titulo: textos.app.titulo, subtitulo: textos.app.subtitulo, dorso: textos.cartas.dorso },
      );
      await page.screenshot({ path: join(destino, 'grafico-1024x500.png') });
      await contexto.close();
    });
  });
}
