/* Text helpers without any browser dependency (also used by tools/). */

/* 'La casa.' → ['la', 'casa'] */
export const tokenize = (text) => text.toLowerCase().normalize('NFC').match(/\p{L}+/gu) ?? [];

/* The words of a sentence whatever their order, with masculine and feminine endings as one. */
export const wordsKey = (text) => tokenize(text).map((token) => token.replace(/[oa](s?)$/, '$1')).sort().join(' ');

/* Removes accents: 'adiós' → 'adios', 'niño' → 'nino'. */
export const stripAccents = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC');

/* Key for searching and sorting. */
export const searchKey = (text) => stripAccents(text.toLowerCase());

const CONTRACTIONS = [
  [/\bcan't\b/g, 'cannot'], [/\bwon't\b/g, 'will not'], [/n't\b/g, ' not'],
  [/\bi'm\b/g, 'i am'], [/'re\b/g, ' are'], [/'ve\b/g, ' have'], [/'ll\b/g, ' will'],
  [/'s\b/g, ' is'],
];

/* Lower case, no punctuation, single spaces, English short forms written out. */
export function normalizeAnswer(text) {
  let out = text.toLowerCase().normalize('NFC').replace(/[’‘´`]/g, "'");
  for (const [pattern, full] of CONTRACTIONS) out = out.replace(pattern, full);
  return out.replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
}

/* 'groß' → 'gross', 'für' → 'fuer' (for keyboards without umlauts). */
export const foldGerman = (text) =>
  text.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
