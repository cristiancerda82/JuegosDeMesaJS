## Why

Probando la app en el móvil salen dos problemas de tamaño:

- **Con el móvil en horizontal, las cartas no tienen un tamaño cómodo.** En las mesas que se miden por el alto de la pantalla (Escoba, Culo, Brisca…) quedan diminutas, porque el alto es poco. En las que se miden por el ancho (Spider, Klondike…) quedan enormes, y las columnas largas no se ven.
- **En vertical, las cartas boca abajo de los rivales ocupan mucho sitio, y las de la mesa se ven pequeñas.** El reverso de los rivales no aporta nada por ser grande, y lo que importa es la mesa: las cartas jugadas en la baza, la mesa de la Escoba…

## What Changes

- **Horizontal en el móvil** (pantallas de poco alto, hasta 520 px, con el móvil de lado):
  - las cartas se dimensionan con una referencia común, ni el alto real, que es muy poco, ni el ancho entero;
  - las mesas se desplazan arriba y abajo cuando no caben, y el jugador se coloca la parte que quiere ver;
  - las cartas de los solitarios y de las mesas anchas bajan de tamaño para que se vean más columnas y más cartas a la vez, y las de las mesas que quedaban diminutas suben a un tamaño legible.
- **Vertical y horizontal en el móvil** (hasta 600 px de ancho, o el modo horizontal de arriba):
  - **la mesa central se ve más grande:** las cartas jugadas en la baza, la mesa de la Escoba y las demás zonas centrales;
  - **los reversos de los rivales se ven más pequeños:** sus manos boca abajo, sus montones y sus contadores.
- **En el ordenador no cambia nada.**

## Capabilities

### New Capabilities

### Modified Capabilities

- `mesa-cliente`: el diseño adaptable admite desplazamiento vertical con el móvil de lado, con un tamaño de carta común, y en el móvil da prioridad a la mesa central sobre los reversos de los rivales.

## Impact

- **Cliente** (`packages/client/src`):
  - `estilos.css`: variables `--vh`, `--escala-mesa` y `--escala-rival`, y las reglas para el móvil en horizontal y en vertical;
  - las mesas cambian `dvh` por `--vh` en el tamaño de sus cartas;
  - las mesas y los componentes comunes (`bazas/Tapete`, `bazas/AsientoRival`, `MesaBazas`…) aplican las escalas a la mesa central y a los reversos;
  - son decenas de ficheros, casi todo sustituciones mecánicas, y hay que revisar las mesas que no siguen el patrón común.
- **E2E:** capturas comparativas, más pruebas de tamaños en horizontal y vertical; las de 360 × 640 sin scroll horizontal siguen.
- **App Android:** hace falta un AAB nuevo para que llegue a la app.
