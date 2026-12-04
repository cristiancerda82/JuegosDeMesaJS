## Context

- Las mesas fijan el tamaño de sus cartas con variables CSS por mesa (`--ancho-carta`, `--ancho-mesa`, `--ancho-rival`, `--ancho-mini`…). Suelen ser un `min()` de un porcentaje del ancho (`--vw`, el ancho sin las barras del sistema), un porcentaje del alto (`dvh`) y un máximo en px.
- **Con el móvil de lado** (por ejemplo 800 × 360), el término de `dvh` es muy pequeño. Las mesas que lo tienen quedan con cartas de unos 30 px: Escoba, Culo, Brisca y las 46 mesas que usan `MesaBazas`. Las que no lo tienen, como Spider o Klondike, quedan con cartas de 76 px y columnas largas.
- **La zona central** de los juegos de bazas es `bazas/Tapete` (`--carta-mesa`, que sale de `--ancho-carta`). Los rivales son `bazas/AsientoRival` (`--ancho-rival`). Las demás mesas tienen sus propias variables.
- Las páginas ya se desplazan en vertical: las mesas usan `min-height` y el `body` no corta.

## Goals / Non-Goals

**Goals:**

- un tamaño de carta cómodo de lado, con desplazamiento vertical;
- en el móvil, mesa central más grande y reversos de los rivales más pequeños;
- todo con pocas variables globales, sin reescribir cada mesa.

**Non-Goals:**

- el scroll horizontal: sigue prohibido, porque desplaza la mano propia fuera de la pantalla;
- un ajuste de tamaño que elija el jugador;
- cambios en el ordenador.

## Decisions

1. **`--vh` en lugar de `dvh`.** Las mesas cambian cada `Ndvh` de su tamaño de carta por `calc(N * var(--vh))`, con la misma sustitución mecánica que ya se hizo con `vw` y `--vw`. Por defecto, `--vh: 1dvh`, y nada cambia.
2. **De lado,** con `@media (orientation: landscape) and (max-height: 520px)`:
   - `--vh: calc(1dvh * 1.6)`: el alto de referencia es como el de una pantalla 1,6 veces más alta, y la página se desplaza para el resto;
   - `--vw: min(<el de siempre>, var(--vh))`: el ancho de referencia nunca supera al alto de referencia;
   - con 800 × 360, el Spider pasa de 76 px a unos 49 px y la Escoba de unos 32 px a unos 69 px. Los valores exactos se ajustan con capturas.
3. **Escalas de la mesa y de los rivales.**
   - En `:root`, `--escala-mesa: 1` y `--escala-rival: 1`.
   - En el móvil (`max-width: 600px`, más el modo horizontal de arriba), `--escala-mesa: 1.2` y `--escala-rival: 0.7`, a ajustar con capturas.
   - `Tapete` multiplica `--carta-mesa` por `--escala-mesa`, y `AsientoRival` multiplica `--ancho-rival` por `--escala-rival`.
   - Cada mesa propia aplica `--escala-mesa` a su `--ancho-mesa`, y `--escala-rival` a su `--ancho-rival` o `--ancho-mini` cuando son reversos de rivales.
   - Cada fichero se revisa a mano: `--ancho-mini` no siempre son rivales.
4. **Comprobación visual.** Un script del scratchpad saca capturas antes y después de las mesas de cada familia en 390 × 800 y 800 × 360. Se revisan una a una, y donde haga falta se ajusta la mesa.

## Risks / Trade-offs

- **Mesas que hoy caben justo en 360 × 640** podrían dejar de caber al crecer la mesa central. La comprobación sin scroll horizontal sigue en E2E, y si una mesa no cabe, se le limita la escala.
- **Son muchos ficheros.** Las sustituciones son mecánicas, como la de `--vw`. El riesgo está en las mesas atípicas, y por eso hay revisión con capturas.
