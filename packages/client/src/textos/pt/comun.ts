/** Ajudantes em português do Brasil, comuns aos arquivos do dicionário. */

/** O nome do próprio assento (`T.brisca.tu`): muitas mensagens mudam quando é «você». */
export const TU = 'Você';

/** Um número com o sinal de menos tipográfico, como nos outros placares. */
export const conSigno = (n: number) => (n < 0 ? `−${-n}` : `${n}`);

export const fichasConSigno = (n: number) =>
  n === 1 || n === -1 ? `${conSigno(n)} ficha` : `${conSigno(n)} fichas`;

/** «1 vaza», «3 vazas»… */
export const plural = (n: number, uno: string, varios: string) =>
  n === 1 ? `1 ${uno}` : `${n} ${varios}`;

/**
 * «Você ganha» / «Ana ganha»: com «você» o verbo vai na terceira pessoa, igual aos outros. O
 * segundo argumento existe para as poucas frases que mudam.
 */
export const verbo = (quien: string, accion: string) => `${quien} ${accion}`;

/** Os naipes espanhóis pela sua chave, com maiúscula (para os botões). */
export const PALOS_ESPANOLES: Readonly<Record<string, string>> = {
  oros: 'Ouros',
  copas: 'Copas',
  espadas: 'Espadas',
  bastos: 'Paus',
};

/** Os naipes franceses pela sua chave, em minúsculas e com o símbolo. */
export const PALOS_FRANCESES: Readonly<Record<string, string>> = {
  picas: '♠ espadas',
  corazones: '♥ copas',
  diamantes: '♦ ouros',
  treboles: '♣ paus',
};

/** Os naipes franceses pela sua chave, com o símbolo e maiúscula. */
export const PALOS_FRANCESES_SIMBOLO: Readonly<Record<string, string>> = {
  picas: '♠ Espadas',
  corazones: '♥ Copas',
  diamantes: '♦ Ouros',
  treboles: '♣ Paus',
};

/** 1º, 2º, 3º… */
export const ordinal = (n: number) => `${n}º`;
