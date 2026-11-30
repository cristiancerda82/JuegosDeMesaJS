## ADDED Requirements

### Requirement: IA del Boston nivel básico
El Boston MUST ofrecer una IA básica con las mismas garantías que el resto de IAs:
- decide solo con la vista de su asiento;
- juega siempre una acción legal;
- es reproducible con su semilla;
- responde en menos de 500 ms.

Este nivel MUST calcular las bazas que espera hacer con su mano (el boston, los triunfos altos, los triunfos de sobra y los Ases y Reyes acompañados) y:
- declarar independencia si espera 8 o más;
- pedir si espera 5 o más y nadie ha declarado;
- sostener un pido si espera al menos 3 y media;
- si no, pasar;
- al jugar, tratar como compañeros a los de su bando: no quitarles la baza, ganar con la carta más barata que la gane cuando pueda y, si no, echar la más baja.

Este nivel MUST acabar con más fichas que jugadores que eligen acciones legales al azar en claramente más partidas de las que le tocarían.

#### Scenario: Pide con buena mano
- **WHEN** la IA habla la primera con el boston, el As y el Rey de triunfo, dos triunfos más y dos Ases
- **THEN** pide

#### Scenario: Pasa con mano floja
- **WHEN** la IA habla con cartas bajas y sin triunfos altos
- **THEN** pasa

#### Scenario: Partidas completas de Boston
- **WHEN** se juegan partidas de Boston entre IAs con semillas distintas
- **THEN** todas terminan sin ninguna acción ilegal

#### Scenario: Contra el azar en el Boston
- **WHEN** la IA básica juega muchas partidas contra jugadores que eligen acciones legales al azar
- **THEN** gana claramente más partidas de las que le tocarían
