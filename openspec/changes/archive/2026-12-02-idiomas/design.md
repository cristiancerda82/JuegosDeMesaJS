## Context

- **`packages/client/src/textos.ts`:**
  - Tiene unas 9.000 líneas: un objeto `T` con textos y funciones (plurales, nombres de cartas, `formatoValor` con coma decimal) y algunas constantes auxiliares.
  - Lo importan unos 200 módulos, entre ellos los tests.
  - La guía de reglas es `T.ayuda` (unas 1.100 líneas).
- **`ayuda/ejemplos/*.ts`** (unas 4.200 líneas) mezcla datos de cartas con descripciones en español escritas en el propio fichero.
- **`asistente/textos.ts`** (unas 700 líneas) se usa como `T.asistente`. El worker del asistente solo calcula códigos (`CodigoComentario`, `CodigoMotivo`) y no tiene texto.
- **Módulos que leen `T` al cargarse**, por ejemplo `FAMILIAS` de `menu/catalogo.ts`: guardan el texto del momento de la importación.
- **El motor:**
  - devuelve `Resultado` con `error: string` en español (unos 140 mensajes); el cliente solo lo muestra en `App.svelte` (`aviso = r.error`);
  - exporta `NOMBRES_MANO_POKER` con texto visible.
- **El servidor** ya manda `{ codigo, mensaje }` en sus errores (`protocolo.ts`), y `SalaEspera.svelte` muestra `mensaje`.
- **Otros textos fuera del cliente:** `index.html` (`lang="es"` y el título), `manifest.webmanifest` (`lang: es`), `privacidad.html` y `res/values/strings.xml` de Android.
- **Español de España:** unas 70 apariciones de «coger» y 16 de «vosotros» en los textos.
- **Changes abiertos:** `juego-boston` (sin integrar) también modifica `textos.ts`.

## Goals / Non-Goals

**Goals:**
- Que añadir un idioma consista en escribir un diccionario más, con TypeScript señalando cualquier texto que falte.
- Que el bundle principal no crezca: el español va dentro y los demás idiomas se descargan solo si se usan.
- Que los 200 módulos y los tests que importan `T` no cambien su forma de usarlo.

**Non-Goals:**
- Más idiomas (francés, italiano, alemán). Quedan preparados, pero no entran aquí.
- Variantes regionales del inglés o del portugués, o un español distinto para cada país.
- Páginas web estáticas por idioma con `hreflang`, que son del change `web-seo`. El manifiesto de la PWA sigue en español.
- Traducir los mensajes internos del motor, que no ve el jugador.
- Cambiar el idioma sin recargar la página.

## Decisions

### 1. Un diccionario por idioma con la forma del español
- **Ficheros:**
  - `textos/es.ts` contiene el `T` actual tal cual; se exporta `ES` y `type Textos = typeof ES`;
  - `textos/en.ts` y `textos/pt.ts` exportan `EN` y `PT` declarados `: Textos`;
  - TypeScript exige así las mismas claves y las mismas firmas de función en los tres.
- **Funciones:** el plural, el decimal y el orden de las palabras van dentro de cada función del diccionario. No hay una librería de i18n ni un formato ICU, porque el código ya usa funciones para todo esto.
- **Separaciones:**
  - `T.ayuda` y `T.asistente` se separan en ficheros propios por idioma (`textos/<idioma>/ayuda.ts`, `textos/<idioma>/asistente.ts`) para que cada fichero sea manejable;
  - el diccionario de cada idioma los reúne.
- **Alternativas descartadas:**
  - `i18next` o `svelte-i18n` con JSON: pierden las funciones tipadas, obligarían a reescribir 200 módulos y añaden una dependencia;
  - claves planas con `t('menu.titulo')`: el mismo problema.

### 2. `T` como enlace vivo que se fija antes de montar
- **`textos.ts`** queda como un módulo pequeño:
  ```ts
  export let T: Textos = ES;
  export async function cargarIdioma(id: Idioma): Promise<void>
  ```
  `cargarIdioma` importa con `import()` `en.ts` o `pt.ts` y reasigna `T`. Los ES modules exportan enlaces vivos, así que todos los `import { T }` ven el nuevo valor.
- **`main.ts`:**
  1. decide el idioma (decisión 3);
  2. espera a `cargarIdioma`;
  3. después importa `App.svelte` con `import()`.

  De esta forma, cualquier módulo que lea `T` al cargarse (como `FAMILIAS`) ya lo lee en el idioma correcto.
- **Prueba:** un test comprueba que `main.ts` no importa `App` de forma estática.
- **Cambio de idioma:** se guarda la elección y se recarga la página. La partida en curso ya se guarda sola y se ofrece «Continuar».
- **Alternativas descartadas:**
  - un `T` reactivo con `$state`: los ~200 módulos que leen `T` fuera de los componentes o al cargarse no se actualizarían, y Svelte tendría que seguir un objeto de 14.000 textos;
  - cargar los tres idiomas siempre: suma unos 400 KB sin comprimir al bundle para nada.

### 3. Detección y elección
`idioma.ts` es puro y se prueba con Vitest. Su función es:

```ts
elegirIdioma(param: string | null, guardado: string | null, navegador: readonly string[]): Idioma
```

El orden es este:
1. el parámetro `?idioma=` válido;
2. el idioma guardado (`juegos-de-mesa/idioma`, con `leerClave` y `guardarClave`);
3. el primer idioma de `navigator.languages` con prefijo `es`, `en` o `pt`;
4. si no hay ninguno, el inglés.

En la app Android, `navigator.languages` de la WebView ya refleja el idioma del sistema. Tras cargar, se fijan `document.documentElement.lang` y `document.title`.

### 4. Selector en el pie del menú
- Va en el pie del menú, junto a «Privacidad», como un `<select>` nativo con «Español», «English» y «Português».
- Es accesible sin trabajo extra y no ocupa sitio en la cabecera a 360 px.
- Los nombres de los idiomas no se traducen: cada uno aparece en su propio idioma.

### 5. Ejemplos de las guías: datos aparte, textos en el diccionario
- Cada `ayuda/ejemplos/<familia>.ts` conserva las cartas, las tablas y las bazas, pero sus textos (`descripcion`, `nota`, `nombre`, etiquetas) se leen de `T.ayuda.ejemplos.<juego>`.
- La traducción vive así en un solo sitio por idioma, y los datos de cartas, que ya tienen tests (`ejemplos.test.ts`, `comprobar.ts`), no se duplican.
- Se hace en una tarea mecánica previa, todavía solo en español. Así queda separada de la traducción y se comprueba con los tests existentes sin que cambie nada visible.

### 6. Errores
- **Motor:**
  - `Resultado.error` sigue siendo un texto en español solo para depurar y para los tests;
  - `App.svelte` deja de mostrarlo y enseña `T.errores.noSePudoEmpezar`;
  - el detalle va a `console.warn`.
- **Póker:** `NOMBRES_MANO_POKER` se sustituye por las claves de la mano (`escaleraColor`, `poker`…). El nombre visible pasa a `T.manosPoker[clave]`.
- **Servidor:** el cliente muestra `T.red.errores[codigo]` y solo usa `mensaje` si llega un código desconocido (un servidor más nuevo que el cliente). El servidor no cambia.
- **Alternativa descartada:** poner códigos a los 140 mensajes del motor. Exige tocar cada juego y el jugador casi nunca los ve, porque la interfaz no deja hacer jugadas ilegales.

### 7. Criterios de traducción
- **Glosario** fijo por idioma, en `textos/GLOSARIO.md`, que se aplica en todas las tareas de traducción:

  | Español | Inglés | Portugués |
  |---|---|---|
  | baza | trick | vaza |
  | triunfo | trump | trunfo |
  | palo | suit | naipe |
  | mano | hand | mão |
  | ronda | round | rodada |
  | mazo | stock | monte |
  | descarte | discard pile | descarte |
  | robar | draw | comprar |
  | jugador mano | leader | mão |
  | cantar | declare | cantar |

- **Palos:**
  - españoles: coins, cups, swords, clubs / ouros, copas, espadas, paus;
  - franceses: hearts, diamonds, clubs, spades / copas, ouros, paus, espadas.
- **Figuras:**
  - españolas: Jack, Knight, King / Valete, Cavalo, Rei;
  - francesas: Jack, Queen, King / Valete, Dama, Rei.
- **Nombres de los juegos:**
  - una tabla en el glosario con el nombre de cada juego en cada idioma;
  - se usa el nombre establecido si existe; si no, el original.
- **Tono:** de tú en español, «you» en inglés y «você» en portugués de Brasil.

### 8. Español neutro
- Antes de traducir, se repasan los textos en español: «coger» pasa a «tomar», «robar» o «llevarse» según el caso, y el «vosotros» pasa a «ustedes» o se reformula de forma impersonal.
- Un test unitario busca esas formas en todos los textos en español para que no vuelvan.
- **Excepción:** las palabras propias de un juego que forman parte de su regla tradicional en España, como los nombres de cantes, se conservan.

### 9. Comprobaciones automáticas
- **Unitarias:**
  - cada diccionario recorre todas sus hojas: ningún texto vacío, y cada función se llama con argumentos de muestra y devuelve texto no vacío;
  - un heurístico avisa de los textos en inglés o portugués idénticos al español, con una lista blanca de nombres propios;
  - `elegirIdioma` tiene su tabla de casos.
- **E2E**, con `?idioma=en` y `?idioma=pt`:
  - el menú, las opciones y una partida de un juego de cada familia;
  - una carta por su nombre accesible;
  - sin scroll horizontal a 360 × 640;
  - una sala en red con un jugador en inglés y otro en español;
  - el selector y la vuelta a la partida guardada.
- Los E2E existentes no cambian: siguen sin parámetro y con el navegador de Playwright en `en-US`. Por eso `playwright.config.ts` fija `locale: 'es-ES'`.

### 10. Android, privacidad y ficha
- **Android:** `res/values-en/strings.xml` («Card Games») y `res/values-pt/strings.xml` («Jogos de Cartas»). `values/` sigue en español. Como el idioma por defecto del sistema es el inglés para cualquier otro idioma, `values/` pasa a inglés y el español va a `values-es/`, para cumplir «con cualquier otro idioma se usa el inglés».
- **Política de privacidad:** `privacidad.html` tiene las tres versiones en la misma página, con un índice arriba y anclas `#es`, `#en` y `#pt`. El enlace del menú lleva al ancla del idioma activo.
- **Ficha de Play:**
  - los textos en-US y pt-BR van a `docs/ficha-play.md`;
  - las capturas se generan con un spec de Playwright que solo corre con `CAPTURAS_TIENDA=<carpeta>` (en cualquier otro caso se salta), para poder repetirlas en cada versión.

## Risks / Trade-offs

- **[La traducción la hace Claude, sin revisión nativa]** → glosario fijo, tests de completitud y revisión del usuario sobre una muestra. Una prueba con testers de habla inglesa y portuguesa de la prueba cerrada antes de producción.
- **[Volumen: unas 14.000 líneas por idioma, y los textos se desfasan si un juego cambia]** → las tareas se dividen por bloques (interfaz, cada familia de juegos, guías, asistente) para revisarlas por partes. TypeScript impide que una clave nueva en español quede sin su traducción.
- **[Conflicto con `juego-boston` y con los juegos futuros]** → este change empieza cuando Boston esté integrado. A partir de aquí, el checklist de juego nuevo exige los tres idiomas.
- **[Recargar al cambiar de idioma corta lo que el jugador estaba haciendo]** → solo ocurre en el menú, donde no hay nada a medias. Las partidas se guardan solas.
- **[Módulos que leen `T` al cargarse antes de `cargarIdioma`]** → `App` se importa de forma dinámica después de cargar el idioma. Un E2E en inglés comprueba los nombres de las familias, que son el caso conocido.
- **[El texto en portugués es más largo y puede desbordar en móvil]** → E2E de scroll horizontal en portugués y ajustes de CSS donde falle.
- **[Los mensajes del servidor en español siguen llegando a clientes antiguos]** → no cambian, así que las versiones anteriores siguen funcionando igual.

## Migration Plan

1. **Integración:** se fusiona cuando `juego-boston` esté en `main`.
2. **Orden de despliegue:**
   1. la infraestructura de idiomas;
   2. el español neutro;
   3. los ejemplos de las guías;
   4. los errores;
   5. el inglés;
   6. el portugués;
   7. Android, privacidad y ficha.

   Hasta que un idioma esté completo no entra en la lista de idiomas disponibles: la detección y el selector solo ofrecen los terminados. Así la app sigue en español para todos y se puede publicar en cualquier punto intermedio.
3. **Publicación:** web con `pages.yml` y nuevo AAB. En la Play Console se añaden las fichas en-US y pt-BR.
4. **Vuelta atrás:** forzar `es` en `elegirIdioma`.
