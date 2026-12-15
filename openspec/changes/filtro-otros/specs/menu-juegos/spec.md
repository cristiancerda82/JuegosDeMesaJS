## MODIFIED Requirements

### Requirement: Filtro por baraja
El menú MUST ofrecer un filtro por baraja con cuatro valores, en este orden: Todas (por defecto), Española, Francesa y Otros.

Con Española o Francesa, el menú MUST mostrar solo los juegos que se juegan con esa baraja: el número de cada familia se recalcula y las familias que se quedan sin juegos no se muestran. Un juego que admite las dos barajas MUST aparecer con ambos filtros. El Tarot cuenta como francesa.

Con Otros, el menú MUST mostrar solo los juegos que no usan baraja, como los de tablero y los de dados, con el mismo recálculo de familias. Esos juegos MUST aparecer con «Todas» y con «Otros», y no con Española ni con Francesa.

La familia «Magia» sigue su propio requisito y aparece con todos los valores. La búsqueda MUST seguir respetando el filtro. El filtro elegido MUST recordarse en el dispositivo; un valor guardado que no es ninguno de los cuatro MUST leerse como «Todas».

#### Scenario: Solo baraja española
- **WHEN** el jugador elige el filtro «Española»
- **THEN** la familia «Solitarios» no se muestra, y en «Bazas por puntos» aparecen la Brisca, el Tute y el Guiñote pero no el Skat

#### Scenario: Los juegos sin baraja
- **WHEN** el jugador elige el filtro «Francesa»
- **THEN** la familia «Tablero» no se muestra, y vuelve a mostrarse al elegir «Todas»

#### Scenario: Solo los juegos sin baraja
- **WHEN** el jugador elige el filtro «Otros»
- **THEN** el menú muestra las familias «Tablero» y «Dados», con todos sus juegos, y la familia «Magia», y ninguna familia de naipes

#### Scenario: Buscar con «Otros»
- **WHEN** con el filtro «Otros» el jugador escribe «domin»
- **THEN** aparece el Dominó, y al escribir «tute» el menú dice que no hay juegos con ese nombre

#### Scenario: El filtro se recuerda
- **WHEN** el jugador elige «Otros», cierra la aplicación y la vuelve a abrir
- **THEN** el filtro sigue en «Otros»

#### Scenario: Cabe en el móvil
- **WHEN** el menú se muestra a 360 px de ancho
- **THEN** los cuatro botones del filtro caben en una sola fila sin cortar su texto
