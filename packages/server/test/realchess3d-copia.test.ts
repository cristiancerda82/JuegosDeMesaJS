import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

/**
 * Las copias de los motores son las de RealChess3d (spec juegos-de-realchess3d, «Las mismas
 * reglas que en RealChess3d»): la del cubo (`src/board`) y la del tablero plano con sus variantes
 * (`src/plano`). Solo se comprueba con la carpeta de RealChess3d al lado: en CI y en el
 * despliegue no está, y el test se salta.
 */
const aqui = dirname(fileURLToPath(import.meta.url));
const raizRealChess3d = resolve(aqui, '..', '..', '..', '..', 'RealChess3d', 'src');

/** Los saltos de línea no cuentan: la copia los guarda como LF, igual que el repositorio. */
const leer = (ruta: string) => readFileSync(ruta, 'utf8').replace(/\r\n/g, '\n');

/** Los .js de la carpeta y de sus subcarpetas, con la ruta relativa separada por `/`. */
const js = (carpeta: string) =>
  readdirSync(carpeta, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile() && e.name.endsWith('.js'))
    .map((e) => relative(carpeta, join(e.parentPath, e.name)).split(sep).join('/'))
    .sort();

const AVISO =
  'La copia del motor de RealChess3d no está al día: vuelve a copiar con `pnpm copiar:realchess3d`';

for (const carpeta of ['board', 'plano']) {
  const copia = resolve(aqui, '..', 'src', 'realchess3d', carpeta);
  const original = join(raizRealChess3d, carpeta);

  describe.skipIf(!existsSync(original))(`copia de src/${carpeta} de RealChess3d`, () => {
    it('tiene los mismos archivos', () => {
      expect(js(copia), AVISO).toEqual(js(original));
    });

    it('cada archivo es igual al de RealChess3d', () => {
      const distintos = js(original).filter(
        (n) => !existsSync(join(copia, n)) || leer(join(copia, n)) !== leer(join(original, n)),
      );
      expect(distintos, AVISO).toEqual([]);
    });
  });
}
