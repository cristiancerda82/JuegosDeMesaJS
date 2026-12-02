## 1. Reglas y base común

- [x] 1.1 Confirmar con las fuentes (pagat.com y la Wikipedia) las variantes de 3 y de 4 sin parejas, y ajustar las specs. Resultado:
  - el Pinacle queda fuera;
  - la Scopa, la Cirulla, la Brisca y el Tute, solo con 3;
  - el Tute a 3 se juega con el pinte;
  - la Brisca a 3, sin el 2 de oros.
- [x] 1.2 `motor/bazas.ts`: `ConfigBandos`, `enParejas`, `numBandos`, `bandoSegun` y `unicoMaximo`, con tests, exportados en el índice del motor.
- [x] 1.3 Pasar el Casino a las funciones comunes, sin cambiar su comportamiento: sus tests siguen verdes.

## 2. Motor de cada juego

- [x] 2.1 Escoba:
  - configuración `2 | 3 | 4` y `parejas`;
  - arrays por bando, puntos con `unicoMaximo` y meta con varios bandos;
  - tests de reparto, puntos, empates y configuración antigua.
- [x] 2.2 Scopa: 3 jugadores, con la primiera, las cartas y los oros con `unicoMaximo`.
- [x] 2.3 Cirulla: 3 jugadores, con los acuses, la mesa inicial y los diez oros por jugador.
- [x] 2.4 Brisca:
  - 3 jugadores sin el 2 de oros y sin señas;
  - resultado y «al mejor de N» con varios bandos.
- [x] 2.5 Tute:
  - 3 jugadores con 13 cartas y el pinte visible, que no juega;
  - obligaciones sin compañero, cantes por jugador;
  - resultado y «al mejor de N».
- [x] 2.6 Pishti: 3 jugadores y 4 sin parejas, puntos de cartas con `unicoMaximo` y meta.
- [x] 2.7 Propiedades del contrato (`describirContrato`) en los seis juegos, con las configuraciones nuevas:
  - se conservan las cartas;
  - las acciones son legales;
  - la partida termina.

## 3. IA

- [x] 3.1 Heurísticas básicas de los seis juegos: el compañero sale de la configuración; sin parejas, todos son rivales.
- [x] 3.2 Reconstrucciones del modo difícil:
  - manos según la vista;
  - descontar el 2 de oros de la Brisca a 3 y el pinte del Tute a 3;
  - valorar frente a la media de los demás.
- [x] 3.3 El modo asistido (consejos y explicaciones) no habla de compañero cuando no hay parejas.

## 4. Cliente

- [x] 4.1 Opciones:
  - 2, 3 o 4 jugadores en los seis juegos;
  - en la Escoba y el Pishti, 4 en parejas o 4 cada uno por su cuenta;
  - ocultar las señas y montar sobre el compañero sin parejas;
  - lo mismo al crear una sala en red.
- [x] 4.2 Mesas de los seis juegos con 3 asientos (y 4 sin parejas en la Escoba y el Pishti); el pinte en la mesa del Tute.
- [x] 4.3 Marcadores, resúmenes de la mano y pantalla final con una columna por jugador sin parejas.
- [x] 4.4 Guías: explicar la variante de 3 en los seis juegos y la de 4 sin parejas en la Escoba y el Pishti.
- [x] 4.5 Textos nuevos en español, inglés y portugués; el test de completitud en verde.

## 5. Red

- [x] 5.1 Comprobar que el servidor acepta salas de 3 asientos y la configuración con `parejas` en estos juegos. Test de sala de 3 jugadores.

## 6. Verificación

- [x] 6.1 E2E:
  - una partida de 3 por juego contra la IA;
  - una Escoba de 4 sin parejas;
  - una sala en red de 3 (Escoba).
- [x] 6.2 Verificación completa: vitest de engine, server y client; Playwright completo; tsc, svelte-check, eslint, prettier y `openspec validate --strict`.
- [x] 6.3 Revisión del usuario: jugar una Escoba de 3 y un Tute de 3.
