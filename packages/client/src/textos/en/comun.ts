/** English helpers shared by the dictionary files. */

/** The player’s own seat name (`T.brisca.tu`): many messages change when it is “you”. */
export const TU = 'You';

/** A number with the typographic minus sign, as in the other scoreboards. */
export const conSigno = (n: number) => (n < 0 ? `−${-n}` : `${n}`);

export const fichasConSigno = (n: number) =>
  n === 1 || n === -1 ? `${conSigno(n)} chip` : `${conSigno(n)} chips`;

/** “1 trick”, “3 tricks”… */
export const plural = (n: number, uno: string, varios: string) =>
  n === 1 ? `1 ${uno}` : `${n} ${varios}`;

/** “You win” / “Ana wins”: the verb in the second person for the player, the third for the rest. */
export const verbo = (quien: string, tu: string, otro: string) =>
  quien === TU ? `You ${tu}` : `${quien} ${otro}`;

/** The Spanish suits by their key, capitalised (for buttons). */
export const PALOS_ESPANOLES: Readonly<Record<string, string>> = {
  oros: 'Coins',
  copas: 'Cups',
  espadas: 'Swords',
  bastos: 'Clubs',
};

/** The French suits by their key, in lower case. */
export const PALOS_FRANCESES: Readonly<Record<string, string>> = {
  picas: '♠ spades',
  corazones: '♥ hearts',
  diamantes: '♦ diamonds',
  treboles: '♣ clubs',
};

/** The French suits by their key, with their symbol. */
export const PALOS_FRANCESES_SIMBOLO: Readonly<Record<string, string>> = {
  picas: '♠ Spades',
  corazones: '♥ Hearts',
  diamantes: '♦ Diamonds',
  treboles: '♣ Clubs',
};
