import type { Ejemplos } from '../../magia/ejemplos';

/**
 * Textos de los trucos de magia (change trucos-magia): los pasos de «Hazme magia» y las
 * explicaciones de «Aprende el truco». Redactados con palabras propias; los principios de los
 * trucos son los del libro de Santiago de la Riva.
 */
export const MAGIA = {
  hazmeMagia: 'Hazme magia',
  aprende: 'Aprende el truco',
  ver: 'Ver',
  baraja: 'Baraja',
  barajas: { espanola: 'Española', francesa: 'Francesa' },
  sigue: 'Sigue',
  otraVez: 'Otra vez',
  noEra: 'No era mi carta',
  tocaParaVer: 'Tócala para mirarla',
  tocaParaTapar: 'Tócala para taparla',
  delMago: 'Mía',
  tuya: 'Tuya',
  izquierda: 'Izquierda',
  derecha: 'Derecha',
  cartasN: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
  letrasN: (n: number) => (n === 1 ? '1 letra' : `${n} letras`),
  dondeCortar: 'Dónde cortar',
  cortarAqui: (n: number) => `Cortar aquí (${n})`,
  pasarUna: 'Pasar una carta abajo',
  repartirUna: 'Repartir una carta',
  pasadas: (n: number) => `Cartas pasadas: ${n}`,
  darUna: 'Dar una carta',
  mezclar: 'Mezclar',
  secciones: {
    efecto: 'El efecto',
    necesario: 'Lo que hace falta',
    pasos: 'Paso a paso',
    secreto: 'El secreto',
    consejos: 'Consejos',
  },

  trucos: {
    afinidad: {
      nombre: 'Afinidad de números',
      desc: 'Haces una cuenta sencilla con tu carta y adivino las dos cartas de la mesa.',
      repartir:
        'Mezclo la baraja y reparto dos cartas sin figuras, boca abajo. La de la izquierda es mía; la de la derecha es tuya: tócala para mirarla sin que yo la vea.',
      cuenta: (clave: number) =>
        `Haz esta cuenta con el valor de tu carta (el as vale 1): multiplícalo por 2, súmale 2, multiplica lo que te dé por 5 y réstale ${clave}, un número que se me acaba de ocurrir. Escribe el resultado.`,
      resultado: 'Tu resultado',
      descubre: (numero: number, espectador: number, mago: number) =>
        `Con ${numero} lo veo claro: tu carta es un ${espectador} y la mía, un ${mago}.`,
      noSale: (numero: number) =>
        `Con ${numero} no me sale ninguna carta: algún paso de la cuenta no salió como debía. Prueba otra vez, con calma.`,
      fallo:
        'Repasa la cuenta: el valor de tu carta por 2, más 2, todo por 5 y menos el número que te dije. Si se salta un paso, el resultado ya no lleva tu carta en las decenas.',
      explicacion: {
        efecto:
          'Repartes dos cartas sin figuras, una para ti y otra para un espectador, que mira la suya sin enseñarla. Tras una cuenta sencilla te dice un número, y adivinas las dos cartas a la vez.',
        necesario:
          'Una baraja (las figuras se apartan al repartir) y papel y lápiz o una calculadora para el espectador.',
        pasos: [
          'Mezcla y reparte dos cartas boca abajo. Si sale una figura, apártala y reparte otra. Una es tuya y la otra, del espectador.',
          'Mira tu carta con disimulo, como quien comprueba que no es una figura, y recuerda su valor.',
          'Pide al espectador que mire la suya y que haga, sin decir nada, esta cuenta: el valor de su carta por 2, más 2, y lo que le dé, por 5.',
          'Dile que reste el número clave: 10 menos el valor de tu carta. Preséntalo como un número que se te ocurre en ese momento.',
          'Pide el resultado. La cifra de las decenas es su carta y la de las unidades, la tuya. Anúncialas y dales la vuelta.',
        ],
        secreto: (e: Ejemplos['afinidad']) => [
          'Multiplicar por 2 y después por 5 es multiplicar por 10: el valor de su carta pasa a las decenas. Los 2 que suma, multiplicados por 5, añaden 10; al restar «10 menos tu carta» se quitan esos 10 y en las unidades queda solo tu carta.',
          `Ejemplo: el espectador tiene un ${e.espectador} y tú un ${e.mago}, así que el número clave es ${e.clave}. ${e.espectador} × 2 = ${e.doble}; + 2 = ${e.suma}; × 5 = ${e.por5}; − ${e.clave} = ${e.resultado}. Decenas: ${e.espectador}; unidades: ${e.mago}.`,
        ],
        consejos: [
          'No digas que el número clave depende de tu carta: dilo como si lo eligieras al azar.',
          'Al repetir el truco, cada vez el número clave es distinto, y nadie ve la relación.',
          'Si las unidades del resultado no son tu carta, el espectador se equivocó en la cuenta: pide que la repita con calma.',
        ],
      },
    },

    piano: {
      nombre: 'El piano',
      desc: 'Una carta impar pasa sola de un montón al otro.',
      colocar:
        'Coloco quince cartas como si fueran las teclas de un piano: siete parejas, que son pares, y una carta suelta, que es impar.',
      suelta: 'Suelta',
      elegir:
        'He separado cada pareja, una carta a cada lado: dos montones de siete. ¿En qué montón pongo la carta suelta? Toca uno.',
      pasar: (lado: string, otro: string) =>
        `La carta suelta está en el montón de la ${lado}. Ahora, sin tocarla, la hago pasar al montón de la ${otro}… ¡Ya está!`,
      contar: 'Contar los montones',
      final: (lado: string, otro: string) =>
        `Contadas de dos en dos, en el montón de la ${lado}, donde pusiste la carta suelta, las parejas salen justas. En el de la ${otro} sobra una: la carta suelta ha pasado allí.`,
      sobra: 'Sobra',
      resultado: (parejas: number, sobra: boolean) =>
        sobra ? `${parejas} parejas y sobra una` : `${parejas} parejas justas`,
      explicacion: {
        efecto:
          'Una carta viaja sola de un montón a otro: el espectador decide dónde la pones y, al contar los montones, resulta que está en el otro.',
        necesario: 'Quince cartas cualesquiera.',
        pasos: [
          'Pide al espectador que apoye las manos en la mesa, como si fuera a tocar el piano. Coloca entre sus dedos siete parejas de cartas, diciendo cada vez «dos cartas, par», y en el último hueco una sola: «una carta, impar».',
          'Retira las parejas una a una y separa cada una en dos montones, una carta a cada lado, diciendo «par» cada vez. Quedan dos montones de siete.',
          'Pregunta en qué montón pone la carta suelta y ponla encima de ese.',
          'Haz el pase mágico: un gesto, un soplido… La carta pasa al otro montón.',
          'Cuenta de dos en dos el montón donde puso la carta: salen parejas justas. Cuenta el otro: sobra una. ¡La carta impar está allí!',
        ],
        secreto: (e: Ejemplos['piano']) => [
          'El montón donde se pone la carta suelta no se vuelve impar: tenía siete cartas y, con la suelta, pasa a tener ocho, que es par. El otro sigue con siete, que es impar.',
          `Ejemplo: los dos montones tienen ${e.monton} cartas. Con la suelta, uno pasa a ${e.conSuelta}: ${e.justas} parejas justas. El otro da ${e.otro} parejas y sobra una. Como al separarlas dices «par» con cada pareja, el espectador cree que los dos montones son pares.`,
        ],
        consejos: [
          'Insiste en que cada pareja es «par» y la suelta es «impar»: así el espectador da por hecho que los montones son pares.',
          'Cuenta despacio y en voz alta, «una pareja, dos parejas…», para que la carta que sobra se note al final.',
        ],
      },
    },

    simpaticas: {
      nombre: 'Cartas simpáticas',
      desc: 'Escondes dos cartas con números que solo tú sabes, y acaban juntas.',
      cortar: 'Corta la baraja en dos paquetes: elige dónde con la barra y toca «Cortar aquí».',
      elegir: 'Elige una carta de cada paquete y mírala: tócala para darle la vuelta.',
      paquete: (n: number) => `Paquete ${n}`,
      repartir: (n: number) =>
        `Paquete ${n}: aparto tu carta. Piensa un número del 1 al 12 y reparte en la mesa tantas cartas como tu número, una a una.`,
      ponerEncima: 'Poner encima tu carta y el resto',
      contar: (n: number) =>
        `Tu carta y el resto del paquete ${n} ya están encima. Ahora cuenta todo el paquete, carta a carta, en otro montón.`,
      contarPaquete: 'Contar el paquete',
      pasar: (n: number) =>
        `Para contrarrestar tu número, pasa de arriba abajo del paquete ${n} tantas cartas como el número que pensaste.`,
      echar:
        'Echa cartas del paquete 1 sobre el paquete 2, una a una, hasta donde quieras (una como poco). Las que queden se apartan.',
      echarUna: 'Echar una carta',
      cortes: 'Corta la baraja las veces que quieras.',
      extender: 'Extender la baraja',
      final:
        'Busca tus dos cartas: ¡están juntas! Si una es la primera y la otra la última, también lo están, porque la baraja es un círculo: corta otra vez y lo verás.',
      cortarOtra: 'Cortar otra vez',
      fallo:
        'Lo que suele fallar es pasar abajo un número distinto del que repartiste en ese mismo paquete. En cada paquete tiene que ser el mismo número.',
      explicacion: {
        efecto:
          'El espectador elige dos cartas en dos paquetes y las esconde él mismo, contando con números que solo él sabe. Al final, las dos aparecen juntas.',
        necesario: 'Una baraja completa.',
        pasos: [
          'El espectador corta la baraja en dos paquetes más o menos iguales, elige una carta de cada uno y las mira.',
          'Con el primer paquete: piensa un número del 1 al 12, reparte en la mesa tantas cartas, una a una, pone encima su carta y encima el resto del paquete.',
          'Después cuenta ese paquete entero carta a carta en otro montón y, para «contrarrestar» su número, pasa de arriba abajo tantas cartas como el número que pensó.',
          'Repite lo mismo con el segundo paquete y su carta, con el mismo número o con otro.',
          'Ahora echa cartas del primer paquete sobre el segundo, una a una, hasta donde quiera (una como poco). Las que sobran se apartan.',
          'Corta la baraja las veces que quiera, la extiende boca arriba y busca sus dos cartas: están juntas.',
        ],
        secreto: (e: Ejemplos['simpaticas']) => [
          'Repartir cartas en un montón invierte su orden, y contar el paquete entero lo vuelve a invertir. Así, después de contar, la carta elegida tiene encima tantas cartas como el número pensado, y al pasarlas abajo queda la primera del paquete.',
          `Ejemplo: con el número ${e.numero}, la carta queda debajo de ${e.numero} cartas repartidas; al contar el paquete es la carta número ${e.lugar}, y al pasar ${e.numero} de arriba abajo, queda arriba. Lo mismo pasa con la otra carta en su paquete.`,
          'Con las dos elegidas arriba de sus paquetes, la primera carta que se echa del primero, que es la elegida, cae justo encima de la elegida del segundo. Cortar no separa dos cartas vecinas, salvo que una quede la primera y la otra la última, que también se tocan si se cierra la baraja.',
        ],
        consejos: [
          'Mientras el espectador cuenta, date la vuelta: así queda claro que no ves nada.',
          'Insiste en que puede elegir cualquier número y parar donde quiera: cuanta más libertad crea tener, más sorprende el final.',
          'Si al extender la baraja una carta es la primera y la otra la última, corta una vez más: aparecerán juntas.',
        ],
      },
    },

    frase: {
      nombre: 'La frase mágica',
      desc: 'Deletreas una frase, carta a carta, y la última letra cae en tu carta.',
      repartir:
        'Reparte dos montones con el mismo número de cartas, de 1 a 10: toca el botón las veces que quieras, sin decirme cuántas.',
      unaACada: 'Una carta a cada montón',
      mirar:
        'Guárdate uno de los montones. Mira la carta de arriba de la baraja (tócala) y después toca «Sigue» para poner encima el otro montón.',
      guardado: 'Guardado',
      deArriba: 'La de arriba',
      frase:
        'Escribe una frase de 11 a 30 letras: un refrán, el título de una película, un nombre completo…',
      tuFrase: 'Tu frase',
      ejemploFrase: 'Más vale tarde que nunca',
      corta: (letras: number) =>
        `Tiene ${letras} letras: hace falta una frase más larga (de 11 letras como poco).`,
      larga: (letras: number) =>
        `Tiene ${letras} letras: hace falta una frase más corta (de 30 letras como mucho).`,
      ensenar: (letras: number) =>
        `Te enseño cómo se deletrea: reparto una carta por letra (${letras} cartas) y las vuelvo a poner encima. Ahora toca «Sigue» para poner encima las cartas que guardaste.`,
      deletrear: 'Ahora deletrea tú la frase: una carta por letra.',
      siguienteLetra: 'Siguiente letra',
      final: 'La carta de la última letra es la que miraste.',
      fallo:
        'Lo que suele fallar es repartir montones distintos o no poner encima, al final, todas las cartas guardadas.',
      explicacion: {
        efecto:
          'El espectador mira una carta en secreto y dice una frase. Al deletrearla carta a carta, la última letra cae justo en su carta.',
        necesario:
          'Una baraja completa y una frase de 11 a 30 letras: un refrán, un título, el nombre de alguien.',
        pasos: [
          'De espaldas a ti, el espectador reparte dos montones con el mismo número de cartas, de 1 a 10, una carta a cada montón.',
          'Se guarda uno de los montones en el bolsillo. Mira la carta de arriba del resto de la baraja, la recuerda y pone encima el otro montón.',
          'Pide una frase de 11 a 30 letras. Para «enseñarle cómo se deletrea», reparte tú una carta por letra en un montón y vuelve a poner ese montón encima de la baraja.',
          'Pide que ponga encima las cartas que se guardó en el bolsillo.',
          'Ahora deletrea él la frase, una carta por letra, y da la vuelta a la de la última letra: es la suya.',
        ],
        secreto: (e: Ejemplos['frase']) => [
          'Encima de la carta vista hay tantas cartas como las que guardó el espectador. Al repartir tú una carta por letra, el orden se invierte, y la carta vista queda a esa misma distancia del final del montón. Cuando el espectador pone encima las cartas guardadas, compensan justo esa distancia: la carta vista queda en el lugar del número de letras.',
          `Ejemplo: guarda ${e.apartadas} cartas, así que la carta vista es la número ${e.lugarVista}. Con una frase de ${e.letras} letras, al repartir tú queda la número ${e.tras}, y al poner encima las ${e.apartadas} guardadas, la número ${e.letras}: la de la última letra.`,
          'Por eso la frase tiene que tener más letras que cartas guardadas: con 11 letras como poco y montones de 10 cartas como mucho, siempre sale.',
        ],
        consejos: [
          'No preguntes cuántas cartas guardó: el truco funciona sin saberlo.',
          'Deletrea la frase en voz alta al repartir, como si fuera una fórmula mágica.',
          'Los espacios y los signos no cuentan: solo las letras.',
        ],
      },
    },

    tresPaquetes: {
      nombre: 'Los tres paquetes',
      desc: 'Piensas una carta, la pierdes en la baraja y la encuentro con un solo número.',
      cortar: 'Corta la baraja en tres paquetes. Primer corte: elige dónde y toca «Cortar aquí».',
      cortarOtra: 'Ahora corta el resto para hacer el segundo y el tercer paquete.',
      paquete: (n: number) => `Paquete ${n}`,
      elegir: 'Elige uno de los tres paquetes.',
      pensar: 'Mira las cartas de tu paquete y piensa una, sin tocarla. Después mezcla el paquete.',
      mezclado: 'Paquete mezclado. Toca «Sigue» para repartirlo.',
      tuPaquete: 'Tu paquete',
      repartir:
        'Reparte tu paquete carta a carta: mira cada una y fíjate en qué lugar sale tu carta. Yo solo miro la primera.',
      juntar:
        'He puesto tu montón entre los otros dos paquetes. Corta la baraja las veces que quieras.',
      lugar: '¿En qué lugar salió tu carta?',
      final: (lugar: number) => `Salió en el lugar ${lugar}… Tu carta es esta.`,
      fallo:
        'Lo que suele fallar es contar mal el lugar: la primera carta que sale es la número 1.',
      explicacion: {
        efecto:
          'El espectador piensa una carta de un paquete, lo mezcla y lo pierde en la baraja. Con saber en qué lugar salió su carta, la encuentras.',
        necesario: 'Una baraja completa.',
        pasos: [
          'El espectador corta la baraja en tres paquetes y elige uno.',
          'Mira las cartas de ese paquete, piensa una y lo mezcla bien.',
          'Reparte el paquete carta a carta en un montón boca abajo, mirando cada carta antes de dejarla para ver en qué lugar sale la suya. Tú mira solo la primera carta que sale: es tu carta clave. Después aparta la vista.',
          'Pone su montón entre los otros dos paquetes y corta la baraja las veces que quiera.',
          'Pregunta en qué lugar salió su carta. Extiende la baraja boca arriba y busca tu clave: si salió en el lugar N, su carta está N − 1 cartas por encima de la clave, hacia la parte de arriba de la baraja.',
        ],
        secreto: (e: Ejemplos['tresPaquetes']) => [
          'Al repartir el paquete en un montón, su orden se invierte: la primera carta que sale, la clave, queda debajo de todas, y la que salió en el lugar N queda N − 1 cartas por encima de ella. Meter el montón en la baraja y cortar no cambia el orden de las cartas en círculo, así que siguen a la misma distancia.',
          `Ejemplo: su carta salió en el lugar ${e.lugar}; en la baraja está ${e.encima} cartas por encima de tu carta clave.`,
          'Si al cortar la clave queda arriba de todo, sigue contando desde abajo de la baraja: es como si fuera un círculo.',
        ],
        consejos: [
          'Mira la primera carta con naturalidad, mientras le explicas qué tiene que hacer, y después aparta la vista.',
          'Extiende la baraja boca arriba «para sentir la carta»: así encuentras la clave sin que se note.',
        ],
      },
    },

    siemprePosible: {
      nombre: 'Un truco siempre posible',
      desc: 'Mezclas y cortas a tu gusto, y aun así tu carta aparece arriba o abajo.',
      pensar: 'Ya he mirado mi carta guía. Piensa una carta y sácala de la baraja: tócala.',
      arriba: (n: number) => `Mezcla las ${n} cartas de arriba y déjalas donde estaban.`,
      encima: 'Pon tu carta encima de la baraja.',
      ponerla: 'Poner mi carta encima',
      abajo: (n: number) => `Ahora mezcla las ${n} cartas de abajo y ponlas encima de todo.`,
      mezclarAbajo: 'Mezclarlas y ponerlas encima',
      cortes: 'Corta la baraja las veces que quieras.',
      decir: 'Busco mi carta guía y corto… Ya está. Dime: ¿qué carta pensaste? Tócala.',
      final: (arriba: boolean) =>
        arriba ? 'Tu carta está arriba de la baraja.' : 'Tu carta está abajo de la baraja.',
      noEsta:
        'Tu carta no está ni arriba ni abajo: algún paso no salió como debía. Estas son las dos cartas de los extremos.',
      laDeArriba: 'Arriba',
      laDeAbajo: 'Abajo',
      explicacion: {
        efecto:
          'El espectador piensa una carta, la esconde él mismo, mezcla partes de la baraja y corta. Aun así, encuentras su carta arriba o abajo de la baraja.',
        necesario: 'Una baraja completa, de 40 o de 52 cartas.',
        pasos: [
          'Antes de empezar, mira con disimulo la carta del centro de la baraja, contando desde abajo (la número 20 en la de 40 y la número 26 en la de 52): es tu carta guía.',
          'Extiende la baraja boca arriba; el espectador piensa una carta y la saca.',
          'Que mezcle la cuarta parte de arriba (10 cartas en la de 40, 13 en la de 52), la deje donde estaba y ponga encima su carta.',
          'Que mezcle la cuarta parte de abajo, la ponga encima de todo y corte las veces que quiera.',
          'Busca la guía mirando las cartas y corta de modo que debajo de ella queden tantas cartas como al principio (19 en la de 40, 25 en la de 52).',
          'Pregunta qué carta pensó: es la de arriba o la de abajo. Mira las dos con disimulo y enseña la buena.',
        ],
        secreto: (e: Ejemplos['siemprePosible']) => [
          'Lo que mezcla el espectador está lejos de la guía, así que las cartas que la rodean no se mueven. Pasar el grupo de abajo arriba de todo es como cortar: no cambia el orden de las cartas en círculo. Así, la carta pensada queda justo donde al principio se juntaban la última carta y la primera. Al cortar para que la guía vuelva a tener debajo tantas cartas como al principio, ese punto vuelve a ser la parte de arriba y la de abajo.',
          `Ejemplo: con ${e.cartas} cartas, la guía es la número ${e.lugar} desde abajo, y se mezclan ${e.tercio} cartas arriba y ${e.tercio} abajo. Cortas para dejar ${e.debajo} cartas debajo de la guía: si la carta pensada estaba por encima de la guía, queda arriba; si estaba por debajo, abajo.`,
          'Si el espectador pensó justo tu carta guía, lo sabrás al oírla: búscala y sácala de donde esté.',
        ],
        consejos: [
          'Mira la guía mientras cuadras la baraja, antes de que nadie piense en un truco.',
          'Busca la guía como si buscaras la carta del espectador «por intuición».',
          'Pregunta la carta antes de enseñar nada y mira las dos de los extremos con disimulo.',
        ],
      },
    },

    hazLoMismo: {
      nombre: 'Haz lo mismo que yo',
      desc: 'Dos barajas, una carta elegida en cada una por separado… y son la misma.',
      mezclar:
        'Esta es tu baraja, la de dorso azul, y esta la mía, la roja. Mezcla la tuya; yo ya mezclé la mía.',
      cambiar: 'Ahora cambiamos de baraja: tú te quedas con la roja y yo con la azul.',
      cambiarBarajas: 'Cambiar de baraja',
      tuBaraja: 'Tu baraja',
      miBaraja: 'Mi baraja',
      mirar:
        'Mira una carta del centro de la baraja roja (tócala) y ponla arriba. Yo hago lo mismo con la azul.',
      ponerla: 'Ponerla arriba',
      cortes: 'Corta tu baraja las veces que quieras; yo corto la mía.',
      cambiarOtra: 'Cambiar otra vez',
      laQueTienes: 'La que tienes',
      laQueTengo: 'La que tengo',
      buscar:
        'Ahora tienes otra vez la azul. Busca en ella la carta que miraste y tócala; yo saco una de la roja.',
      iguales: '¡Las dos cartas son iguales! Hicimos lo mismo.',
      distintas: 'Las cartas no son iguales: algún paso no salió como debía.',
      laTuya: 'La tuya',
      laMia: 'La mía',
      fallo:
        'Lo que suele fallar es buscar en la baraja azul una carta distinta de la que miraste en la roja.',
      explicacion: {
        efecto:
          'Cada uno elige una carta de una baraja distinta, sin saber la del otro. Al darles la vuelta, son la misma.',
        necesario: 'Dos barajas iguales con dorsos de distinto color.',
        pasos: [
          'Da una baraja al espectador y quédate con la otra. Cada uno mezcla la suya.',
          'Cambia de baraja con el espectador. Al darle la tuya, mira con disimulo la carta de abajo: es tu carta clave.',
          'Cada uno mira una carta del centro de la baraja que tiene, la pone arriba y corta varias veces. Tú haz lo mismo, aunque no hace falta que recuerdes tu carta.',
          'Vuelve a cambiar de baraja. Pide al espectador que busque en la que ahora tiene la carta que miró y la saque boca abajo.',
          'Busca en la otra tu carta clave: la que viene justo después, debajo de ella, es su carta. Sácala boca abajo.',
          'Dales la vuelta a las dos a la vez: son iguales.',
        ],
        secreto: (e: Ejemplos['hazLoMismo']) => [
          'Al poner su carta arriba, el espectador la deja justo después de la última carta, tu clave, si se piensa la baraja como un círculo. Cortar no rompe ese círculo: su carta sigue pegada a la clave por mucho que corte.',
          `Ejemplo: aunque corte ${e.cortes} veces, al buscar tu clave su carta es la que viene justo después.`,
          'Como las dos barajas tienen las mismas cartas, la que él busca en una es igual que la que tú sacas de la otra.',
        ],
        consejos: [
          'Pídele una carta del centro: ni la de arriba ni la de abajo.',
          'Haz lo mismo que él con la misma seriedad, paso a paso: el título del truco es la mitad del efecto.',
        ],
      },
    },

    transmision: {
      nombre: 'Transmisión mental',
      desc: 'Piensas una carta mientras te las enseño y me paro justo en ella.',
      paquete: '¿Con cuántas cartas lo hacemos?',
      ensenar: 'Te enseño las cartas una a una. Piensa una y recuerda en qué lugar sale.',
      lugarN: (i: number, n: number) => `${i} de ${n}`,
      siguiente: 'Siguiente carta',
      pasar: 'Pasa de arriba abajo tantas cartas como el lugar de tu carta.',
      paqueteN: 'Paquete',
      repartir: 'Ahora reparte las cartas una a una, boca abajo. Yo te digo cuándo parar.',
      final: '¡Para! Esta es tu carta.',
      fallo:
        'Lo que suele fallar es pasar un número de cartas distinto del lugar en que salió tu carta (la primera que te enseñé es la número 1).',
      explicacion: {
        efecto:
          'Enseñas unas cartas una a una y el espectador piensa una y su lugar. Él mismo pasa unas cartas sin que lo veas, y aun así, al repartir, te paras justo en la suya.',
        necesario: 'Un paquete de 15, 20 o 25 cartas.',
        pasos: [
          'Enseña las cartas una a una, pasándolas de una mano a la otra sin cambiar su orden, y pide al espectador que piense una y recuerde en qué lugar sale.',
          'Al llegar a la séptima, la octava o la novena (elígelo tú), deja en la mesa las cartas ya enseñadas, sin cambiar su orden. Sigue enseñando las demás y cuéntalas en secreto: ese número es tu cuenta. Ponlas encima de las de la mesa.',
          'Da el paquete al espectador y pídele que pase, de arriba abajo, tantas cartas como el lugar de su carta, sin que lo veas.',
          'Toma el paquete y reparte las cartas una a una, boca abajo, contando en silencio. Al llegar a tu cuenta, para: esa es su carta.',
        ],
        secreto: (e: Ejemplos['transmision']) => [
          'Dejar abajo las primeras cartas enseñadas es como pasarlas de arriba abajo. Cuando el espectador pasa tantas cartas como el lugar de su carta, esta acaba siempre en el mismo sitio: el de tu cuenta, que es el número de cartas que enseñaste después de dejar las primeras.',
          `Ejemplo: en un paquete de ${e.cartas}, enseñas ${e.antes}, las dejas en la mesa y cuentas las demás: tu cuenta es ${e.cuenta}. Si piensa la carta del lugar ${e.lugar}, después de pasar ${e.lugar} cartas su carta es la número ${e.cuenta}; con cualquier otra, igual.`,
        ],
        consejos: [
          'Cambia cuántas enseñas antes de contar (siete, ocho o nueve) cada vez que repitas el truco: así tu cuenta no es siempre la misma.',
          'Reparte despacio, como si sintieras la carta, y para con decisión.',
        ],
      },
    },
  },
};
