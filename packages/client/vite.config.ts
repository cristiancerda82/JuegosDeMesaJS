import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';
import { serviceWorker } from './pwa/service-worker';
import { paginasReglas } from './web/paginas-reglas';

export default defineConfig({
  plugins: [svelte(), serviceWorker(), paginasReglas()],
  // Rutas relativas: el build se sirve tal cual desde Capacitor, Tauri o cualquier carpeta.
  base: './',
  // El worker del asistente se crea como módulo y llega a `textos.ts`, que carga cada idioma
  // aparte: necesita trozos, y eso solo lo admite el formato de módulos.
  worker: { format: 'es' },
});
