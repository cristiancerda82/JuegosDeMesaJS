## ADDED Requirements

### Requirement: Familia «Magia»
El menú MUST mostrar, después de las familias de juegos, la familia «Magia» con los ocho trucos de magia (spec trucos-magia), en el orden Afinidad de números, El piano, Cartas simpáticas, La frase mágica, Los tres paquetes, Un truco siempre posible, Haz lo mismo que yo y Transmisión mental. Su tarjeta MUST decir cuántos trucos tiene y cada truco MUST tener su tarjeta con el nombre, la descripción y tres cartas de muestra.

Los trucos se hacen con cualquiera de las dos barajas, así que MUST aparecer con todos los filtros de baraja. El buscador MUST encontrar los trucos por su nombre y por la palabra «magia». Los trucos no cuentan entre los favoritos ni entre los últimos jugados.

#### Scenario: Abrir la familia Magia
- **WHEN** el usuario toca la tarjeta «Magia»
- **THEN** ve las tarjetas de los ocho trucos y, al tocar una, se abre ese truco

#### Scenario: Buscar un truco
- **WHEN** el usuario escribe «piano» en el buscador
- **THEN** aparece el truco «El piano»
