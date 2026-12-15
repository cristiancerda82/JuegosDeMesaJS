## ADDED Requirements

### Requirement: Brisca al revés y a ciegas en el cliente
Las opciones de la Brisca MUST incluir «Al revés» y «A ciegas», desactivadas por defecto, en local y al crear una sala en red. Con «A ciegas» MUST ocultarse el cambio de la muestra, el arrastre final y las señas.

**Mesa:** a ciegas, la mano propia MUST verse boca abajo, y tocar una carta MUST jugarla. Al revés, la mesa MUST avisar de que gana quien menos tantos se lleva.

**Resumen y fin:** el resumen de cada mano y la pantalla de fin MUST dar el ganador según la opción.

**Guía:** MUST explicar las dos variantes, con un ejemplo de baza al revés comprobado con el motor y con la IA. Textos en español, inglés y portugués.

#### Scenario: Jugar a ciegas
- **WHEN** el jugador empieza una Brisca a ciegas y toca una de sus cartas boca abajo
- **THEN** la carta aparece en la mesa descubierta y le queda una carta menos boca abajo

#### Scenario: Ganar al revés
- **WHEN** termina una Brisca al revés a una mano en la que el jugador se ha llevado menos tantos
- **THEN** la pantalla de fin dice que ha ganado, con sus tantos y los del rival

#### Scenario: A 360 px
- **WHEN** se juega la Brisca a ciegas en una pantalla de 360 × 640
- **THEN** la mesa entra sin scroll horizontal
