## MODIFIED Requirements

### Requirement: Requisitos de publicación en Google Play
Antes de publicar cada versión en producción, la app MUST:
- apuntar al nivel de API que exige Google Play en la fecha de la publicación (Android 16, API 36, para apps nuevas y actualizaciones desde el 31 de agosto de 2026);
- subirse como Android App Bundle firmado con la clave de subida, con la firma de apps de Google Play;
- tener publicada una política de privacidad y enlazarla en la ficha. La política debe explicar:
  - que el nombre del jugador y las acciones de la partida en red se envían al servidor de salas solo mientras dura la sala, y que no hay cuentas;
  - que la app muestra anuncios de Google AdMob, que pueden usar el identificador de publicidad según el consentimiento;
  - que la compra «Quitar anuncios» la gestiona Google Play;
- declarar en la ficha que la app contiene anuncios y ofrece compras dentro de la aplicación, y fijar el público objetivo en mayores de 18 años, para no entrar en el programa de Familias;
- tener completados el formulario de seguridad de datos y el cuestionario de clasificación por edades:
  - el formulario debe coincidir con la política, incluidos el identificador de publicidad y los datos que recoge el SDK de anuncios;
  - en el cuestionario se declara el juego de azar simulado sin dinero real;
- llevar los identificadores reales de AdMob solo en la versión de publicación; las versiones de depuración usan los identificadores de prueba de Google;
- haber pasado por una pista de pruebas (interna o cerrada) con los e2e verdes y una prueba manual en al menos un dispositivo físico, que incluya ver un intersticial y un recompensado de prueba, el formulario de consentimiento y comprar y restaurar «Quitar anuncios» con un tester de licencia.

#### Scenario: Lista de comprobación de publicación
- **WHEN** se prepara la primera versión para producción
- **THEN** se cumplen todos los puntos de la lista y quedan anotados en la guía de publicación

#### Scenario: Depuración con anuncios de prueba
- **WHEN** se compila la versión de depuración
- **THEN** los anuncios que se muestran son los de prueba de Google y nunca los reales
