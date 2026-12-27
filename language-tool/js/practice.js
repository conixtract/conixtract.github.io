/* Practice logic: picking items, building choices, checking answers. No DOM. */
import { withArticle, keepsCapital } from './content.js';
import { normalizeAnswer, stripAccents, foldGerman } from './text.js';

export const SESSION_LENGTH = 10;

export function shuffle(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/* Random selection that prefers items with fewer correct answers in a row. */
export function pickItems(items, streakOf, count = SESSION_LENGTH) {
  return items
    .map((item) => ({ item, key: Math.random() ** (1 + streakOf(item)) }))
    .sort((a, b) => b.key - a.key)
    .slice(0, count)
    .map((entry) => entry.item);
}

const isWord = (item) => 'pos' in item;

/* What the learner reads for an item: Spanish side and translation side. */
/* A word in each of its forms: ['el amigo', 'la amiga']. Most have one. */
export function formsOf(item) {
  if (!isWord(item)) return [item.es];
  const feminine = item.feminine && (item.article ? `la ${item.feminine}` : item.feminine);
  return [withArticle(item), feminine].filter(Boolean);
}
/* What the learner reads: 'el amigo / la amiga' */
export const spanishOf = (item) => formsOf(item).join(' / ');
/* The text to read out: without the gap of a phrase and without quotation marks. */
export const spokenOf = (item) => formsOf(item).join(', ').replace(/…|["“”„]/g, '').trim();

/* A sentence as tiles to put in order: 'Hola, ¿qué tal?' → ['hola', 'qué', 'tal'] */
export function tilesOf(text) {
  return text.split(/\s+/)
    .map((word) => word.replace(/^[¿¡"“„]+|[.,;:?!"”“]+$/g, ''))
    .filter(Boolean)
    .map((word, i) => (i === 0 && !keepsCapital(word) ? word.toLowerCase() : word));
}
export const isSameSentence = (a, b) => normalizeAnswer(a) === normalizeAnswer(b);
export function translationOf(item) {
  // Questions and exclamations read badly with commas between them.
  const separator = (list) => (list.some((t) => /[?!]$/.test(t)) ? ' / ' : ', ');
  const text = (list) => (isWord(item) ? list.join(separator(list)) : list[0]);
  return { en: text(item.en), de: text(item.de), hint: item.hint };
}

/* The item plus up to three wrong ones, similar words first. */
export function buildChoices(item, pool, direction) {
  const label = (x) => {
    if (direction === 'to-es') return spanishOf(x);
    const { en, hint } = translationOf(x);
    return `${en}|${hint?.en ?? ''}`;
  };
  const used = new Set([label(item)]);
  const others = shuffle(pool.filter((x) => x.id !== item.id))
    .sort((a, b) => (b.pos === item.pos) - (a.pos === item.pos));
  const wrong = [];
  for (const other of others) {
    if (wrong.length === 3) break;
    if (used.has(label(other))) continue;
    used.add(label(other));
    wrong.push(other);
  }
  return shuffle([item, ...wrong]);
}

/* Checks a typed answer. langs: the languages in which a translation is accepted.
   note: 'accent' (accents differ) or 'article' (noun without its article). */
export function checkTyped(item, direction, input, langs = ['en']) {
  const given = normalizeAnswer(input);
  return direction === 'to-es' ? checkSpanish(item, given) : checkTranslation(item, given, langs);
}

function checkSpanish(item, given) {
  const forms = formsOf(item); // either form is right, and so are both together
  const both = forms.length > 1 ? [forms.join(' '), [...forms].reverse().join(' ')] : [];
  const others = (item.accept ?? []).map((text) => (item.article ? `${item.article} ${text}` : text));
  const withoutArticle = item.article ? [item.es, item.feminine].filter(Boolean) : [];
  const accepted = [
    ...[...forms, ...both, ...others].map((text) => ({ text, note: null })),
    ...withoutArticle.map((text) => ({ text, note: 'article' })),
  ];
  for (const { text, note } of accepted) {
    if (normalizeAnswer(text) === given) return { correct: true, note };
  }
  for (const { text } of accepted) {
    if (stripAccents(normalizeAnswer(text)) === stripAccents(given)) return { correct: true, note: 'accent' };
  }
  return { correct: false, note: null };
}

function checkTranslation(item, given, langs) {
  const variants = (text) => {
    const full = normalizeAnswer(text);
    // For single words "the house", "to eat" and "das Haus" are as good as the bare word.
    const bare = isWord(item) ? full.replace(/^(the|an?|to|der|die|das|eine?) (?=.)/, '') : full;
    return [foldGerman(bare), stripAccents(bare)];
  };
  const answer = variants(given);
  const correct = langs.flatMap((lang) => item[lang]).some((t) => variants(t).some((v) => answer.includes(v)));
  return { correct, note: null };
}
