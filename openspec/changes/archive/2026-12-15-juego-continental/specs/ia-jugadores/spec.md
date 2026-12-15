## ADDED Requirements

### Requirement: IA del Continental nivel básico
La IA básica del Continental MUST planear el contrato de la mano con sus cartas y decidir con ese plan:
- **Qué robar:** se lleva el descarte si encaja en el plan; si no, roba del mazo.
- **Comprar de contra:** solo cuando la carta le completa o le acerca al contrato, le quedan compras y no se ha bajado.
- **Bajarse:** en cuanto tiene el contrato.
- **Colocar:** una vez bajada, todas las cartas que pueda.
- **Descartar:** la carta suelta que más puntos le quitaría de la mano, sin romper el plan.
- **Comodines:** no los descarta mientras le sirvan.

#### Scenario: Se baja con el contrato
- **WHEN** la IA tiene las combinaciones del contrato de la mano
- **THEN** se baja en ese turno

#### Scenario: No compra lo que no le sirve
- **WHEN** el descarte no encaja en ninguna combinación posible de su mano
- **THEN** no lo compra de contra

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 100 partidas contra jugadores aleatorios
- **THEN** gana la gran mayoría
