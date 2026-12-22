// Construye el cliente para la app (con el servidor de red público) y lo copia al proyecto
// Android con `cap sync`. La dirección se puede cambiar con la variable VITE_SERVIDOR_RED.
import { execSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// Con `||`: en CI una variable del repositorio que no existe llega como cadena vacía.
const SERVIDOR = process.env.VITE_SERVIDOR_RED || 'wss://juegosdemesajs-production.up.railway.app';
if (!SERVIDOR.startsWith('wss://')) {
  throw new Error(`La app solo puede usar un servidor wss:// (VITE_SERVIDOR_RED=${SERVIDOR})`);
}

// Con --publicacion (el workflow de Play), los bloques reales de AdMob son obligatorios: sin
// ellos el cliente usaría los de prueba de Google, que no cobran (change anuncios).
if (process.argv.includes('--publicacion')) {
  const faltan = ['VITE_ADMOB_INTERSTICIAL', 'VITE_ADMOB_RECOMPENSADO'].filter(
    (v) => !process.env[v],
  );
  if (faltan.length > 0) {
    throw new Error(
      `Faltan ${faltan.join(' y ')} para la versión de publicación (ver docs/publicar-android.md)`,
    );
  }
}

const ejecutar = (orden, env = {}) =>
  execSync(orden, { cwd: raiz, stdio: 'inherit', env: { ...process.env, ...env } });

// En CI pnpm está en el PATH (pnpm/action-setup); en local se llega a él con corepack.
const PNPM = process.env.CI ? 'pnpm' : 'corepack pnpm';
// Sin las páginas de reglas, que son solo de la web (change web-seo, design, decisión 8).
ejecutar(`${PNPM} --filter @juegos/client build`, { VITE_SERVIDOR_RED: SERVIDOR, SIN_REGLAS: '1' });
ejecutar('npx cap sync android');
