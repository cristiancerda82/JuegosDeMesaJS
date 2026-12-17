## 1. Yacht: reglas (engine)

- [x] 1.1 `juegos/generala.ts`:
  - `reglas` en `ConfigGenerala`, `reglasGenerala` y su validación en `crear`;
  - las casillas del Yacht, `CATEGORIAS_YACHT`, `categoriasGenerala` y `HojaGenerala` parcial con `hojaVaciaGenerala(config)`;
  - los puntos del Yacht en `puntosGenerala`, sin servidas, y `ganaServida` solo con la Generala;
  - acciones legales, fin y total con las casillas de las reglas.
- [x] 1.2 Tests:
  - los escenarios nuevos y modificados de `specs/juego-generala`;
  - la suite del contrato también con `{ jugadores: 2, servidaGana: true, reglas: 'yacht' }` y a 4;
  - una propiedad con fast-check: con el Yacht, cada casilla vale lo que dice la tabla de la spec, y «a elegir» siempre la suma;
  - que una partida sin `reglas` sigue igual que antes.

## 2. IA del Yacht (engine)

- [x] 2.1 `VALOR_MEDIO_YACHT` y `valorMedioGenerala`; `rindeGenerala`, `guardarGenerala` y la jugada mayor según las reglas; la valoración de `SIMULABLE_GENERALA`.
- [x] 2.2 Tests de la IA:
  - «Escalera mayor del Yacht»;
  - contra el azar en el Yacht;
  - partidas entre niveles con el Yacht;
  - el Yacht en la tabla de niveles y en las pruebas de reconstrucción;
  - difícil contra normal con `FUERZA=1`, ajustando los valores medios si hace falta.

## 3. Cliente

- [x] 3.1 Opciones: «Reglas» con Generala y Yacht, y la generala servida solo con la Generala; «Yacht» en el buscador del catálogo.
- [x] 3.2 `MesaGenerala.svelte`: la hoja con las casillas de las reglas y «Yacht» en la cabecera.
- [x] 3.3 Textos en español, inglés y portugués:
  - las casillas nuevas y la opción;
  - la sección «El Yacht» de la guía, con su ejemplo comprobado;
  - el modo asistido, si nombra las casillas.

## 4. Verificación

- [x] 4.1 E2E en `generala.spec.ts`:
  - elegir el Yacht oculta la generala servida;
  - la hoja de 12 casillas;
  - apuntar un full del Yacht con lo que muestra la casilla;
  - buscar «yacht»;
  - la guía;
  - una sala en red con el Yacht.
- [x] 4.2 Ejecutar:
  - todos los tests (motor, servidor y cliente);
  - los E2E de la Generala, del menú y de los otros juegos de dados;
  - la comprobación de tipos, svelte-check, el lint y el formato, sin cortar la salida de prettier;
  - `openspec validate --strict`.
