import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

/**
 * La copia del motor del cubo es la de RealChess3d (spec juegos-de-realchess3d, «Las mismas
 * reglas que en RealChess3d»). Solo se comprueba con la carpeta de RealChess3d al lado: en CI y
 * en el despliegue no está, y el test se salta.
 */
const aqui = dirname(fileURLToPath(import.meta.url));
const copia = resolve(aqui, '..', 'src', 'realchess3d', 'board');
const original = resolve(aqui, '..', '..', '..', '..', 'RealChess3d', 'src', 'board');

/** Los saltos de línea no cuentan: la copia los guarda como LF, igual que el repositorio. */
const leer = (ruta: string) => readFileSync(ruta, 'utf8').replace(/\r\n/g, '\n');
const js = (carpeta: string) =>
  readdirSync(carpeta)
    .filter((n) => n.endsWith('.js'))
    .sort();

const AVISO =
  'La copia del motor de RealChess3d no está al día: vuelve a copiar con `pnpm copiar:realchess3d`';

describe.skipIf(!existsSync(original))('copia del motor de RealChess3d', () => {
  it('tiene los mismos archivos que src/board de RealChess3d', () => {
    expect(js(copia), AVISO).toEqual(js(original));
  });

  it('cada archivo es igual al de RealChess3d', () => {
    const distintos = js(original).filter(
      (n) => !existsSync(join(copia, n)) || leer(join(copia, n)) !== leer(join(original, n)),
    );
    expect(distintos, AVISO).toEqual([]);
  });
});
