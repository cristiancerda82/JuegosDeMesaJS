# trucos-magia Specification

## Purpose
Trucos de magia con naipes que funcionan solos: la app los hace con una baraja en pantalla y enseña a hacerlos con una baraja de verdad.

## Requirements

### Requirement: Trucos de magia
La app MUST ofrecer estos ocho trucos, cada uno con su nombre, su descripción y su explicación en español, inglés y portugués, redactados con palabras propias:

| Grupo | Trucos |
| --- | --- |
| Números | Afinidad de números, El piano |
| Se juntan solas | Cartas simpáticas, La frase mágica |
| Carta clave | Los tres paquetes, Un truco siempre posible, Haz lo mismo que yo |
| Transmisión mental | Transmisión mental |

Al abrir un truco, el usuario MUST poder elegir entre sus dos modos, «Hazme magia» y «Aprende el truco», y volver al menú.

#### Scenario: Abrir un truco
- **WHEN** el usuario abre «El piano» desde la familia «Magia»
- **THEN** ve su nombre, su descripción y los botones «Hazme magia» y «Aprende el truco»

### Requirement: La app hace de mago
En «Hazme magia», la app MUST hacer el truco con una baraja en pantalla, española de 40 cartas o francesa de 52, a elección del usuario:
- MUST guiar cada paso con una instrucción, y el usuario MUST poder hacer en pantalla lo que haría el espectador: mirar una carta, pensarla sin tocarla, cortar, mezclar, repartir, contar y pasar cartas, escribir una frase o un número;
- para descubrir la carta o el número, la app MUST usar solo la información que tendría un mago de verdad: lo que el espectador dice en voz alta en el truco y lo que el mago ve o cuenta. MUST NOT usar la carta que el usuario mira o piensa en secreto ni los números que piensa;
- al final MUST descubrir la carta o el número, y MUST poder repetirse el truco desde el principio.

Si el usuario no sigue bien una instrucción (por ejemplo, se equivoca en una cuenta), la app MUST descubrir lo que dicta el método y, si la carta que se ve no es la del usuario, decirle que algún paso no salió como debía.

#### Scenario: La app no mira la carta del usuario
- **WHEN** en «Transmisión mental» el usuario piensa una carta distinta en dos repeticiones con las mismas decisiones visibles
- **THEN** la app se para en la carta que dicta el método, que es la pensada en las dos

#### Scenario: Baraja francesa
- **WHEN** el usuario elige la baraja francesa antes de empezar un truco
- **THEN** el truco se hace con 52 cartas francesas

### Requirement: Aprende el truco
En «Aprende el truco», la app MUST explicar cómo hacerlo con una baraja de verdad, en este orden: el efecto, lo que hace falta, los pasos, el secreto (por qué funciona) y consejos para presentarlo. La explicación MUST bastar para hacer el truco sin la app.

#### Scenario: Leer la explicación
- **WHEN** el usuario abre «Aprende el truco» en «Los tres paquetes»
- **THEN** ve el efecto, lo que hace falta, los pasos, el secreto y los consejos

### Requirement: Afinidad de números
Se reparten dos cartas sin figuras, boca abajo: una es del mago y otra del usuario, que mira la suya. El usuario duplica su valor, suma 2, multiplica por 5, resta el número clave que le dice el mago (10 menos el valor de la carta del mago) y escribe el resultado. La app MUST decir que el resultado tiene en las decenas el valor de la carta del usuario y en las unidades el de la suya, y descubrir las dos cartas.

#### Scenario: Un 4 y un 8
- **WHEN** el usuario tiene un 4, la carta del mago es un 8 y el usuario escribe 48
- **THEN** la app dice que el usuario tiene un 4 y el mago un 8, y las dos cartas lo confirman

### Requirement: El piano
Se colocan quince cartas: siete parejas y una carta suelta. Las parejas se reparten en dos montones de siete, la carta suelta se pone en el montón que elige el usuario y el mago la «pasa» al otro. Al contar cada montón de dos en dos, en el elegido MUST salir parejas justas y en el otro MUST sobrar una carta.

#### Scenario: La carta pasa
- **WHEN** el usuario pone la carta suelta en el montón de la izquierda y cuenta los dos montones por parejas
- **THEN** a la izquierda salen cuatro parejas justas y a la derecha tres parejas y una carta que sobra

### Requirement: Cartas simpáticas
Se corta la baraja en dos paquetes y el usuario elige una carta de cada uno. Para cada paquete piensa un número del 1 al 12, reparte tantas cartas, pone encima la elegida y el resto del paquete; cuenta el paquete carta a carta en otro montón y pasa de arriba abajo tantas cartas como su número. Después echa cartas de un paquete sobre el otro, una a una, hasta donde quiera (al menos una), y aparta las que sobran. Tras cortar las veces que quiera, las dos cartas elegidas MUST quedar juntas.

#### Scenario: Las elegidas se juntan
- **WHEN** el usuario hace el truco con cualquier corte, cualesquiera números y cualquier punto de parada
- **THEN** al extender la baraja, sus dos cartas están una al lado de la otra

### Requirement: La frase mágica
El usuario reparte dos montones del mismo número de cartas, de 1 a 10, aparta uno, mira la carta de arriba del resto de la baraja y pone encima el otro montón. Escribe una frase de 11 a 30 letras (así siempre tiene más letras que cartas el montón apartado, sin que el mago sepa cuántas son); el mago reparte una carta por letra, las vuelve a poner encima y añade encima el montón apartado. Al deletrear la frase carta a carta, la carta de la última letra MUST ser la que miró el usuario.

#### Scenario: Deletrear la frase
- **WHEN** el usuario aparta 6 cartas y escribe «Diálogo de carmelitas»
- **THEN** al deletrearla, la carta de la última letra es la que miró

#### Scenario: Frase demasiado corta
- **WHEN** la frase tiene menos de 11 letras, como «Madrid»
- **THEN** la app pide una frase más larga, como haría el mago añadiendo palabras; y si tiene más de 30, una más corta

### Requirement: Los tres paquetes
El usuario corta la baraja en tres paquetes, elige uno, piensa una de sus cartas y lo mezcla. Lo reparte carta a carta para ver en qué lugar sale su carta; el mago ve la primera carta que sale (la carta clave). El usuario mete ese paquete entre los otros dos y corta la baraja las veces que quiera. Cuando el usuario dice en qué lugar salió su carta, la app MUST encontrarla con la carta clave y ese lugar.

#### Scenario: La carta en el lugar quinto
- **WHEN** la carta pensada salió en el quinto lugar y la baraja se ha cortado varias veces
- **THEN** la app descubre la carta pensada

### Requirement: Un truco siempre posible
El mago mira la carta del centro de la baraja (la guía) y su lugar. El usuario piensa una carta, la saca, mezcla el tercio de arriba y lo deja donde estaba, pone su carta encima, mezcla el tercio de abajo, lo pone encima de todo y corta las veces que quiera. El mago busca la guía, cuenta desde ella y corta. Cuando el usuario dice su carta, la app MUST descubrirla arriba o abajo de la baraja.

#### Scenario: La carta pensada aparece arriba o abajo
- **WHEN** el usuario hace el truco con cualquier carta pensada y cualesquiera mezclas y cortes
- **THEN** su carta queda la primera o la última de la baraja, y la app la descubre

### Requirement: Haz lo mismo que yo
Se usan dos barajas de dorso distinto, una del usuario y otra del mago, que se mezclan y se cambian; el mago ve la última carta de la que entrega (la clave). Cada uno mira una carta del centro de su baraja, la pone arriba y corta varias veces; se vuelven a cambiar las barajas, el usuario busca su carta en la del mago y el mago saca una de la del usuario. Las dos cartas MUST ser iguales.

#### Scenario: Las mismas cartas
- **WHEN** el usuario mira cualquier carta y corta cualquier número de veces
- **THEN** la carta que saca el mago es igual a la que mira el usuario

### Requirement: Transmisión mental
El usuario elige un paquete de 15, 20 o 25 cartas. El mago se las enseña una a una y el usuario piensa una y su lugar. El usuario pasa de arriba abajo tantas cartas como el lugar de su carta y reparte cartas una a una. La app MUST pararse en la carta pensada.

#### Scenario: Cualquier carta del paquete
- **WHEN** el usuario piensa cualquier carta de un paquete de 20
- **THEN** la app se para en ella
