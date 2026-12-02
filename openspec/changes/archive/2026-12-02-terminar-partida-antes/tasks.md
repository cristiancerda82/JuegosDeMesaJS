## 1. Motor

- [x] 1.1 Inventario de los 101 juegos.
  - Clasificar cada uno: con marcador de puntos (más o menos es mejor), al mejor de N manos, o sin marcador.
  - Anotar dónde está su marcador de manos terminadas.
  - Dejar la tabla en este fichero.

  | Grupo | Juegos | Marcador |
  |---|---|---|
  | Más es mejor | Barbu, Bezique, Blackjack, Boston, Bourré, Bridge, Briscola chiamata, Butifarra, Canasta, Casino, Cirulla, Conquián, Cribbage, Cuarenta, Cuarenta y tres, Cuatrola, Cuatro seises, Culo, Doppelkopf, Écarté, Euchre, Five Hundred, Gin Rummy, Guiñote, Hold'em, Jass, Julepe, Klaverjas, Manilla, Ocho loco, Oh Hell, Picas, Piquet, Pishti, Pocha, Póker de cinco, Polignac, Rams, Rentz, Rummy 500, Schafkopf, Scopa, Sheepshead, Siete y media, Sueca, Tarot, Tresillo, Tressette, Truco, Tute subastado, Twenty-Nine, Tysiacha | El acumulado del último resultado de mano (`puntosTras`, `totalesTras`, `fichasTras`, `saldosTras`, `marcadorTras`…) |
  | Más es mejor, en dos niveles | Mus, Truc, Whist | Juegos (o cames) y, dentro, piedras o puntos |
  | Más es mejor, en el estado | Belote, Hand and Foot, Schnapsen, Skat, Pinacle (`puntosInicioMano`), Escoba (suma de las manos), Treinta y uno (vidas) | Los puntos de partida, que solo cambian al cerrar la mano |
  | Menos es mejor | Big Two, Burro de bazas, Chinchón, Cinquillo, Corazones, Escalera a cuarenta, Remigio, Sevens, Tute gana-pierde | Penalizaciones o puntos en contra |
  | Al mejor de N | Brisca, Tute | Manos ganadas; sin opción a una mano |
  | Preference | Preference | Los saldos de pulka, montaña y whists |
  | Sin marcador | Solitarios, Burro, Casita robada, Crapette, Durak, Kings Corner, Mentiroso, Pesca, Spite and Malice | — |
- [x] 1.2 `contrato.ts`: añadir `finAnticipado?(estado): Fin | null` y `Fin.anticipado?: true`.
- [x] 1.3 Crear la utilidad `finPorMarcador(marcador, sentido, bandoDe)` con tests:
  - más es mejor y menos es mejor;
  - empate en lo mejor;
  - sin manos terminadas.
- [x] 1.4 Implementar `finAnticipado` en los juegos con marcador de puntos, por familias (captura, bazas, combinaciones, descarte…), con un test por juego:
  - un estado a mitad de partida da el ganador esperado;
  - la mano en curso no cuenta.
- [x] 1.5 Implementar `finAnticipado` en los juegos al mejor de N (Brisca, Tute y los demás del inventario): `null` con una sola mano.
- [x] 1.6 Test que recorre el registro de juegos. Con el estado inicial y tras jugar una mano con la IA, `finAnticipado` debe dar `null` o un `Fin` válido, y no cambiar el estado.

## 2. Servidor

- [x] 2.1 `protocolo.ts`:
  - mensajes `proponer-fin` y `votar-fin`, con su validación;
  - campos `votacion`, `puedeTerminar` y `rechazada` en `sala`;
  - códigos de error nuevos.
- [x] 2.2 `sala.ts`:
  - votación con votantes, unanimidad, rechazo, caducidad a 60 s y bloqueo de un minuto;
  - la IA en pausa mientras dura;
  - `finForzado`, que la revancha limpia.
- [x] 2.3 Tests de la sala:
  - todos aceptan;
  - uno rechaza;
  - caduca;
  - un votante se desconecta;
  - solo hay un humano;
  - juego sin marcador;
  - propuesta repetida;
  - no se aceptan jugadas tras terminar;
  - revancha.

## 3. Cliente

- [x] 3.1 Sesión local: guardar el `Fin` anticipado, usarlo como resultado y borrar la partida guardada.
- [x] 3.2 Menú de la partida: «Terminar partida» cuando se puede, con confirmación y el marcador actual.
- [x] 3.3 Red:
  - proponer;
  - el aviso de votación con «Aceptar», «Rechazar» y la cuenta atrás;
  - «Esperando a los demás…»;
  - el aviso de rechazo o caducidad;
  - los errores traducidos.
- [x] 3.4 Pantalla final: la nota «Partida terminada antes de tiempo» y el marcador.
- [x] 3.5 Estadísticas: contador `terminadasAntes` por juego (0 en las estadísticas guardadas antes), sin tocar jugadas, rachas ni récords; mostrarlo en la pantalla de estadísticas.
- [x] 3.6 Textos en español, inglés y portugués; el test de completitud en verde.

## 4. Verificación

- [x] 4.1 E2E:
  - Escoba contra la IA: terminar, cancelar y confirmar;
  - un solitario no ofrece la opción;
  - sala en red con dos jugadores: proponer y rechazar, y luego proponer y aceptar.
- [x] 4.2 Verificación completa: vitest de engine, server y client; Playwright completo; tsc, svelte-check, eslint, prettier y `openspec validate --strict`.
- [x] 4.3 Desplegar el servidor en Railway antes de publicar el cliente.
- [x] 4.4 Revisión del usuario: terminar una partida contra la IA y otra en red.
