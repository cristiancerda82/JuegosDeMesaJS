import type { Ejemplos } from '../../magia/ejemplos';

/** “a 4”, “an 8”: the article before a card value from 1 to 9. */
const unA = (n: number) => `${n === 8 ? 'an' : 'a'} ${n}`;

/** English: the magic tricks, the steps of “Do some magic” and the “Learn the trick” guides. */
export const MAGIA = {
  hazmeMagia: 'Do some magic',
  aprende: 'Learn the trick',
  ver: 'Open',
  baraja: 'Deck',
  barajas: { espanola: 'Spanish', francesa: 'French' },
  sigue: 'Next',
  otraVez: 'Again',
  noEra: 'That wasn’t my card',
  tocaParaVer: 'Tap to look at it',
  tocaParaTapar: 'Tap to cover it',
  delMago: 'Mine',
  tuya: 'Yours',
  izquierda: 'Left',
  derecha: 'Right',
  cartasN: (n: number) => (n === 1 ? '1 card' : `${n} cards`),
  letrasN: (n: number) => (n === 1 ? '1 letter' : `${n} letters`),
  dondeCortar: 'Where to cut',
  cortarAqui: (n: number) => `Cut here (${n})`,
  pasarUna: 'Move one card to the bottom',
  repartirUna: 'Deal a card',
  pasadas: (n: number) => `Cards moved: ${n}`,
  darUna: 'Deal a card',
  mezclar: 'Shuffle',
  secciones: {
    efecto: 'The effect',
    necesario: 'What you need',
    pasos: 'Step by step',
    secreto: 'The secret',
    consejos: 'Tips',
  },

  trucos: {
    afinidad: {
      nombre: 'Number affinity',
      desc: 'You do a simple sum with your card and I name both cards on the table.',
      repartir:
        'I shuffle the deck and deal two cards with no face cards, face down. The one on the left is mine; the one on the right is yours: tap it to look at it without me seeing.',
      cuenta: (clave: number) =>
        `Do this sum with the value of your card (an ace is 1): double it, add 2, multiply the result by 5 and subtract ${clave}, a number that has just come to me. Type the result.`,
      resultado: 'Your result',
      descubre: (numero: number, espectador: number, mago: number) =>
        `With ${numero} it’s clear: your card is ${unA(espectador)} and mine is ${unA(mago)}.`,
      noSale: (numero: number) =>
        `${numero} doesn’t give me any card: some step of the sum didn’t go as it should. Try again, slowly.`,
      fallo:
        'Check the sum: your card’s value times 2, plus 2, all times 5, minus the number I gave you. If a step is skipped, your card is no longer in the tens.',
      explicacion: {
        efecto:
          'You deal two cards with no face cards, one for you and one for a spectator, who looks at theirs without showing it. After a simple sum they tell you a number, and you name both cards at once.',
        necesario:
          'A deck (face cards are set aside as you deal) and pen and paper or a calculator for the spectator.',
        pasos: [
          'Shuffle and deal two cards face down. If a face card turns up, put it aside and deal another. One is yours and the other is the spectator’s.',
          'Glance at your card, as if checking it isn’t a face card, and remember its value.',
          'Ask the spectator to look at theirs and, without saying anything, to do this sum: their card’s value times 2, plus 2, and the result times 5.',
          'Tell them to subtract the key number: 10 minus the value of your card. Present it as a number that just comes to you.',
          'Ask for the result. The tens digit is their card and the units digit is yours. Name them and turn them over.',
        ],
        secreto: (e: Ejemplos['afinidad']) => [
          'Multiplying by 2 and then by 5 is multiplying by 10: the value of their card moves to the tens. The 2 they add, multiplied by 5, adds 10; subtracting “10 minus your card” takes those 10 away and leaves only your card in the units.',
          `Example: the spectator has ${unA(e.espectador)} and you have ${unA(e.mago)}, so the key number is ${e.clave}. ${e.espectador} × 2 = ${e.doble}; + 2 = ${e.suma}; × 5 = ${e.por5}; − ${e.clave} = ${e.resultado}. Tens: ${e.espectador}; units: ${e.mago}.`,
        ],
        consejos: [
          'Don’t say the key number depends on your card: say it as if you chose it at random.',
          'Each time you repeat the trick the key number is different, and nobody sees the link.',
          'If the units of the result aren’t your card, the spectator made a mistake: ask them to redo the sum calmly.',
        ],
      },
    },

    piano: {
      nombre: 'The piano',
      desc: 'An odd card travels by itself from one pile to the other.',
      colocar:
        'I lay out fifteen cards like the keys of a piano: seven pairs, which are even, and one single card, which is odd.',
      suelta: 'Single',
      elegir:
        'I’ve split every pair, one card to each side: two piles of seven. Which pile do I put the single card on? Tap one.',
      pasar: (lado: string, otro: string) =>
        `The single card is on the ${lado} pile. Now, without touching it, I make it travel to the ${otro} pile… Done!`,
      contar: 'Count the piles',
      final: (lado: string, otro: string) =>
        `Counted in twos, the ${lado} pile, where you put the single card, comes out in exact pairs. On the ${otro} pile there’s one left over: the single card has travelled there.`,
      sobra: 'Left over',
      resultado: (parejas: number, sobra: boolean) =>
        sobra ? `${parejas} pairs and one left over` : `${parejas} exact pairs`,
      explicacion: {
        efecto:
          'A card travels by itself from one pile to another: the spectator decides where you put it and, when the piles are counted, it’s in the other one.',
        necesario: 'Any fifteen cards.',
        pasos: [
          'Ask the spectator to rest their hands on the table, as if about to play the piano. Place seven pairs of cards between their fingers, saying each time “two cards, even”, and in the last gap a single one: “one card, odd”.',
          'Take the pairs back one by one and split each into two piles, one card to each side, saying “even” every time. You get two piles of seven.',
          'Ask which pile the single card goes on and put it on top of that one.',
          'Make the magic pass: a gesture, a breath… The card travels to the other pile.',
          'Count the pile with the single card in twos: it comes out in exact pairs. Count the other: one is left over. The odd card is there!',
        ],
        secreto: (e: Ejemplos['piano']) => [
          'The pile that gets the single card doesn’t become odd: it had seven cards and with the single card it has eight, which is even. The other one still has seven, which is odd.',
          `Example: both piles have ${e.monton} cards. With the single card one goes to ${e.conSuelta}: ${e.justas} exact pairs. The other gives ${e.otro} pairs and one left over. Since you say “even” with every pair as you split them, the spectator believes both piles are even.`,
        ],
        consejos: [
          'Keep saying each pair is “even” and the single card is “odd”: the spectator will assume the piles are even.',
          'Count slowly and out loud, “one pair, two pairs…”, so the leftover card stands out at the end.',
        ],
      },
    },

    simpaticas: {
      nombre: 'Sympathetic cards',
      desc: 'You hide two cards with numbers only you know, and they end up together.',
      cortar: 'Cut the deck into two packets: choose where with the slider and tap “Cut here”.',
      elegir: 'Choose a card from each packet and look at it: tap it to turn it over.',
      paquete: (n: number) => `Packet ${n}`,
      repartir: (n: number) =>
        `Packet ${n}: I set your card aside. Think of a number from 1 to 12 and deal that many cards onto the table, one at a time.`,
      ponerEncima: 'Put your card and the rest on top',
      contar: (n: number) =>
        `Your card and the rest of packet ${n} are on top now. Count the whole packet, card by card, into another pile.`,
      contarPaquete: 'Count the packet',
      pasar: (n: number) =>
        `To undo your number, move as many cards from the top to the bottom of packet ${n} as the number you thought of.`,
      echar:
        'Deal cards from packet 1 onto packet 2, one at a time, as many as you like (at least one). The rest are set aside.',
      echarUna: 'Deal a card',
      cortes: 'Cut the deck as many times as you like.',
      extender: 'Spread the deck',
      final:
        'Look for your two cards: they’re together! If one is the first and the other the last, they’re together too, because the deck is a circle: cut again and you’ll see.',
      cortarOtra: 'Cut again',
      fallo:
        'What usually goes wrong is moving to the bottom a different number from the one you dealt in that same packet. In each packet it has to be the same number.',
      explicacion: {
        efecto:
          'The spectator chooses two cards from two packets and hides them themselves, counting with numbers only they know. In the end, both cards turn up together.',
        necesario: 'A full deck.',
        pasos: [
          'The spectator cuts the deck into two roughly equal packets, chooses a card from each and looks at them.',
          'With the first packet: they think of a number from 1 to 12, deal that many cards onto the table one at a time, put their card on top and the rest of the packet on top of that.',
          'Then they count the whole packet card by card into another pile and, to “undo” their number, move as many cards from top to bottom as the number they thought of.',
          'They do the same with the second packet and its card, with the same number or another.',
          'Now they deal cards from the first packet onto the second, one at a time, as many as they like (at least one). The rest are set aside.',
          'They cut the deck as many times as they like, spread it face up and look for their two cards: they’re together.',
        ],
        secreto: (e: Ejemplos['simpaticas']) => [
          'Dealing cards into a pile reverses their order, and counting the whole packet reverses it again. So after counting, the chosen card has as many cards above it as the number thought of, and moving them to the bottom leaves it at the top of the packet.',
          `Example: with the number ${e.numero}, the card ends up under ${e.numero} dealt cards; after counting the packet it is card number ${e.lugar}, and after moving ${e.numero} from top to bottom it is on top. The same happens with the other card in its packet.`,
          'With both chosen cards on top of their packets, the first card dealt from the first packet, the chosen one, lands right on the chosen card of the second. Cutting doesn’t separate two neighbouring cards, unless one ends up first and the other last, which also touch if you close the deck into a circle.',
        ],
        consejos: [
          'Turn your back while the spectator counts: that makes it clear you can’t see anything.',
          'Stress that they can choose any number and stop wherever they like: the freer they feel, the bigger the surprise.',
          'If, when you spread the deck, one card is first and the other last, cut once more: they’ll appear together.',
        ],
      },
    },

    frase: {
      nombre: 'The magic phrase',
      desc: 'You spell out a phrase, card by card, and the last letter lands on your card.',
      repartir:
        'Deal two piles with the same number of cards, from 1 to 10: tap the button as many times as you like, without telling me how many.',
      unaACada: 'One card to each pile',
      mirar:
        'Keep one of the piles. Look at the top card of the deck (tap it) and then tap “Next” to put the other pile on top.',
      guardado: 'Kept',
      deArriba: 'The top one',
      frase: 'Type a phrase of 11 to 30 letters: a proverb, a film title, someone’s full name…',
      tuFrase: 'Your phrase',
      ejemploFrase: 'Better late than never',
      corta: (letras: number) =>
        `It has ${letras} letters: it needs to be longer (at least 11 letters).`,
      larga: (letras: number) =>
        `It has ${letras} letters: it needs to be shorter (at most 30 letters).`,
      ensenar: (letras: number) =>
        `Let me show you how to spell it: I deal one card per letter (${letras} cards) and put them back on top. Now tap “Next” to put the cards you kept on top.`,
      deletrear: 'Now you spell the phrase: one card per letter.',
      siguienteLetra: 'Next letter',
      final: 'The card on the last letter is the one you looked at.',
      fallo:
        'What usually goes wrong is dealing two piles of different sizes, or not putting all the kept cards on top at the end.',
      explicacion: {
        efecto:
          'The spectator secretly looks at a card and says a phrase. When it is spelled out card by card, the last letter lands exactly on their card.',
        necesario:
          'A full deck and a phrase of 11 to 30 letters: a proverb, a title, someone’s name.',
        pasos: [
          'With your back turned, the spectator deals two piles with the same number of cards, from 1 to 10, one card to each pile.',
          'They put one pile in their pocket. They look at the top card of the rest of the deck, remember it and put the other pile on top.',
          'Ask for a phrase of 11 to 30 letters. To “show them how to spell it”, deal one card per letter into a pile and put that pile back on top of the deck.',
          'Ask them to put the cards from their pocket on top.',
          'Now they spell the phrase, one card per letter, and turn over the card on the last letter: it’s theirs.',
        ],
        secreto: (e: Ejemplos['frase']) => [
          'Above the card they saw there are as many cards as they kept. When you deal one card per letter the order is reversed, and the card ends up that same distance from the end of the pile. When the spectator puts the kept cards on top, they make up exactly that distance: the card lands at the position of the number of letters.',
          `Example: they keep ${e.apartadas} cards, so the card they saw is number ${e.lugarVista}. With a phrase of ${e.letras} letters, after your deal it is number ${e.tras}, and after putting the ${e.apartadas} kept cards on top, number ${e.letras}: the one on the last letter.`,
          'That’s why the phrase must have more letters than the cards kept: with at least 11 letters and piles of at most 10 cards, it always works.',
        ],
        consejos: [
          'Don’t ask how many cards they kept: the trick works without knowing.',
          'Spell the phrase out loud as you deal, like a magic formula.',
          'Spaces and punctuation don’t count: only letters.',
        ],
      },
    },

    tresPaquetes: {
      nombre: 'The three packets',
      desc: 'You think of a card, lose it in the deck, and I find it with a single number.',
      cortar: 'Cut the deck into three packets. First cut: choose where and tap “Cut here”.',
      cortarOtra: 'Now cut the rest to make the second and third packets.',
      paquete: (n: number) => `Packet ${n}`,
      elegir: 'Choose one of the three packets.',
      pensar:
        'Look at the cards in your packet and think of one, without touching it. Then shuffle the packet.',
      mezclado: 'Packet shuffled. Tap “Next” to deal it.',
      tuPaquete: 'Your packet',
      repartir:
        'Deal your packet card by card: look at each one and notice where your card comes out. I only look at the first one.',
      juntar:
        'I’ve put your pile between the other two packets. Cut the deck as many times as you like.',
      lugar: 'In which position did your card come out?',
      final: (lugar: number) => `It came out in position ${lugar}… This is your card.`,
      fallo:
        'What usually goes wrong is counting the position wrongly: the first card dealt is number 1.',
      explicacion: {
        efecto:
          'The spectator thinks of a card in a packet, shuffles it and loses it in the deck. Just by knowing in which position their card came out, you find it.',
        necesario: 'A full deck.',
        pasos: [
          'The spectator cuts the deck into three packets and chooses one.',
          'They look at the cards in that packet, think of one and shuffle it well.',
          'They deal the packet card by card into a face-down pile, looking at each card before putting it down to see where theirs comes out. You only look at the first card dealt: it is your key card. Then look away.',
          'They put their pile between the other two packets and cut the deck as many times as they like.',
          'Ask in which position their card came out. Spread the deck face up and find your key: if it came out in position N, their card is N − 1 cards above the key, towards the top of the deck.',
        ],
        secreto: (e: Ejemplos['tresPaquetes']) => [
          'Dealing the packet into a pile reverses its order: the first card dealt, the key, ends up at the bottom, and the one in position N ends up N − 1 cards above it. Putting the pile into the deck and cutting doesn’t change the circular order of the cards, so they stay the same distance apart.',
          `Example: their card came out in position ${e.lugar}; in the deck it is ${e.encima} cards above your key card.`,
          'If after cutting the key is at the very top, keep counting from the bottom of the deck: it’s as if the deck were a circle.',
        ],
        consejos: [
          'Look at the first card naturally, while you explain what they have to do, and then look away.',
          'Spread the deck face up “to feel the card”: that way you find the key without anyone noticing.',
        ],
      },
    },

    siemprePosible: {
      nombre: 'A trick that always works',
      desc: 'You shuffle and cut as you please, and still your card turns up on top or at the bottom.',
      pensar:
        'I’ve already looked at my guide card. Think of a card and take it out of the deck: tap it.',
      arriba: (n: number) => `Shuffle the top ${n} cards and leave them where they were.`,
      encima: 'Put your card on top of the deck.',
      ponerla: 'Put my card on top',
      abajo: (n: number) => `Now shuffle the bottom ${n} cards and put them on top of everything.`,
      mezclarAbajo: 'Shuffle them and put them on top',
      cortes: 'Cut the deck as many times as you like.',
      decir: 'I find my guide card and cut… Done. Tell me: which card did you think of? Tap it.',
      final: (arriba: boolean) =>
        arriba ? 'Your card is on top of the deck.' : 'Your card is at the bottom of the deck.',
      noEsta:
        'Your card is neither on top nor at the bottom: some step didn’t go as it should. These are the two cards at the ends.',
      laDeArriba: 'Top',
      laDeAbajo: 'Bottom',
      explicacion: {
        efecto:
          'The spectator thinks of a card, hides it themselves, shuffles parts of the deck and cuts. Even so, you find their card on top or at the bottom of the deck.',
        necesario: 'A full deck, of 40 or 52 cards.',
        pasos: [
          'Before you start, secretly look at the card in the middle of the deck, counting from the bottom (number 20 in a 40-card deck, number 26 in a 52-card deck): it is your guide card.',
          'Spread the deck face up; the spectator thinks of a card and takes it out.',
          'They shuffle the top quarter (10 cards in a 40-card deck, 13 in a 52-card deck), leave it where it was and put their card on top.',
          'They shuffle the bottom quarter, put it on top of everything and cut as many times as they like.',
          'Find the guide by looking through the cards and cut so that there are as many cards below it as at the start (19 in a 40-card deck, 25 in a 52-card deck).',
          'Ask which card they thought of: it’s the top one or the bottom one. Secretly look at both and show the right one.',
        ],
        secreto: (e: Ejemplos['siemprePosible']) => [
          'What the spectator shuffles is far from the guide, so the cards around it don’t move. Moving the bottom group to the top is like a cut: it doesn’t change the circular order of the cards. So the chosen card ends up exactly where the last card and the first one met at the start. When you cut so that the guide again has as many cards below it as at the start, that point becomes the top and the bottom again.',
          `Example: with ${e.cartas} cards, the guide is number ${e.lugar} from the bottom, and ${e.tercio} cards are shuffled at the top and ${e.tercio} at the bottom. You cut to leave ${e.debajo} cards below the guide: if the chosen card was above the guide, it ends up on top; if it was below, at the bottom.`,
          'If the spectator happened to think of your guide card, you’ll know when you hear it: find it and take it out wherever it is.',
        ],
        consejos: [
          'Look at the guide while you square the deck, before anyone is thinking about a trick.',
          'Look for the guide as if you were finding the spectator’s card “by intuition”.',
          'Ask for the card before showing anything and secretly check both ends.',
        ],
      },
    },

    hazLoMismo: {
      nombre: 'Do as I do',
      desc: 'Two decks, one card chosen separately from each… and they’re the same.',
      mezclar:
        'This is your deck, the blue-backed one, and this is mine, the red one. Shuffle yours; I’ve already shuffled mine.',
      cambiar: 'Now we swap decks: you take the red one and I take the blue one.',
      cambiarBarajas: 'Swap decks',
      tuBaraja: 'Your deck',
      miBaraja: 'My deck',
      mirar:
        'Look at a card from the middle of the red deck (tap it) and put it on top. I do the same with the blue one.',
      ponerla: 'Put it on top',
      cortes: 'Cut your deck as many times as you like; I cut mine.',
      cambiarOtra: 'Swap again',
      laQueTienes: 'The one you have',
      laQueTengo: 'The one I have',
      buscar:
        'Now you have the blue one again. Find the card you looked at and tap it; I take one from the red deck.',
      iguales: 'Both cards are the same! We did the same thing.',
      distintas: 'The cards aren’t the same: some step didn’t go as it should.',
      laTuya: 'Yours',
      laMia: 'Mine',
      fallo:
        'What usually goes wrong is finding in the blue deck a different card from the one you looked at in the red one.',
      explicacion: {
        efecto:
          'Each of you chooses a card from a different deck, without knowing the other’s. When they are turned over, they’re the same.',
        necesario: 'Two identical decks with different coloured backs.',
        pasos: [
          'Give one deck to the spectator and keep the other. Each of you shuffles your own.',
          'Swap decks with the spectator. As you hand yours over, secretly glance at the bottom card: it is your key card.',
          'Each of you looks at a card from the middle of the deck you are holding, puts it on top and cuts several times. Do the same, though you don’t need to remember your card.',
          'Swap decks again. Ask the spectator to find, in the deck they now hold, the card they looked at and take it out face down.',
          'In the other deck, find your key card: the one right after it, below it, is their card. Take it out face down.',
          'Turn both over at the same time: they’re the same.',
        ],
        secreto: (e: Ejemplos['hazLoMismo']) => [
          'By putting their card on top, the spectator places it right after the last card, your key, if you think of the deck as a circle. Cutting doesn’t break that circle: their card stays next to the key however much they cut.',
          `Example: even if they cut ${e.cortes} times, when you find your key their card is the one right after it.`,
          'Since both decks have the same cards, the one they find in one deck matches the one you take from the other.',
        ],
        consejos: [
          'Ask for a card from the middle: neither the top nor the bottom one.',
          'Do the same as them, just as seriously, step by step: the title of the trick is half the effect.',
        ],
      },
    },

    transmision: {
      nombre: 'Mind transmission',
      desc: 'You think of a card while I show them to you, and I stop right on it.',
      paquete: 'How many cards shall we use?',
      ensenar: 'I show you the cards one by one. Think of one and remember its position.',
      lugarN: (i: number, n: number) => `${i} of ${n}`,
      siguiente: 'Next card',
      pasar: 'Move as many cards from the top to the bottom as your card’s position.',
      paqueteN: 'Packet',
      repartir: 'Now deal the cards one by one, face down. I’ll tell you when to stop.',
      final: 'Stop! This is your card.',
      fallo:
        'What usually goes wrong is moving a number of cards different from your card’s position (the first one I showed you is number 1).',
      explicacion: {
        efecto:
          'You show some cards one by one and the spectator thinks of one and its position. They move some cards without you seeing, and even so, when dealing, you stop right on theirs.',
        necesario: 'A packet of 15, 20 or 25 cards.',
        pasos: [
          'Show the cards one by one, passing them from one hand to the other without changing their order, and ask the spectator to think of one and remember its position.',
          'When you reach the seventh, eighth or ninth (your choice), put the cards already shown on the table, without changing their order. Keep showing the rest and count them secretly: that number is your count. Put them on top of the ones on the table.',
          'Give the packet to the spectator and ask them to move as many cards from top to bottom as their card’s position, without you seeing.',
          'Take the packet and deal the cards one by one, face down, counting silently. When you reach your count, stop: that is their card.',
        ],
        secreto: (e: Ejemplos['transmision']) => [
          'Putting the first cards shown at the bottom is like moving them from top to bottom. When the spectator moves as many cards as their card’s position, it always ends up in the same place: your count, which is the number of cards you showed after setting the first ones down.',
          `Example: in a packet of ${e.cartas}, you show ${e.antes}, put them on the table and count the rest: your count is ${e.cuenta}. If they think of the card in position ${e.lugar}, after moving ${e.lugar} cards their card is number ${e.cuenta}; with any other card, the same.`,
        ],
        consejos: [
          'Change how many you show before counting (seven, eight or nine) each time you repeat the trick: that way your count isn’t always the same.',
          'Deal slowly, as if you could feel the card, and stop decisively.',
        ],
      },
    },
  },
};
