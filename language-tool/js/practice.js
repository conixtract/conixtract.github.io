/* Practice logic: picking items, building choices, checking answers. No DOM. */
import {
  withArticle, keepsCapital, words, askedForms,
} from './content.js';
import { accentClash } from './accents.js';
import { pastOf } from './verbs.js';
import { normalizeAnswer, stripAccents, foldGerman } from './text.js';

export const SESSION_LENGTH = 10; // questions in a round, unless the learner chose another number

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

/* A round of vocabulary practice:
   - items that were missed come back first, at most half the round, so it stays mixed
   - then items that were not asked in the last round, weaker ones more likely
   - items from the last round only fill up when there is nothing else. */
export function pickRound(pool, { streakOf, isMissed, wasJustAsked }, count = SESSION_LENGTH) {
  const allMissed = shuffle(pool.filter(isMissed));
  const missed = allMissed.slice(0, Math.ceil(count / 2));
  const others = pool.filter((item) => !allMissed.includes(item)); // the missed ones beyond the limit wait a round
  const chosen = [...missed, ...pickItems(others.filter((item) => !wasJustAsked(item)), streakOf, count - missed.length)];
  if (chosen.length < count) chosen.push(...pickItems(others.filter(wasJustAsked), streakOf, count - chosen.length));
  if (chosen.length < count) chosen.push(...allMissed.slice(missed.length, missed.length + count - chosen.length));
  return shuffle(chosen);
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
/* What tells a form from its twin: 'sister' for sister and brother, otherwise its hint. */
export const formLabel = (item, twin) => (item.en[0] !== twin.en[0] ? item.en[0] : item.hint?.en ?? '');
/* The text to read out: without the gap of a phrase and without quotation marks. */
export const spokenOf = (item) => formsOf(item).join(', ').replace(/…|["“”„]/g, '').trim();

/* A sentence as tiles to put in order: 'Hola, ¿qué tal?' → ['hola', 'qué', 'tal'] */
export function tilesOf(text) {
  return text.split(/\s+/)
    .map((word) => word.replace(/^[¿¡"“„]+|[.,;:?!"”“]+$/g, ''))
    .filter(Boolean)
    .map((word, i) => (i === 0 && !keepsCapital(word) ? word.toLowerCase() : word));
}
const isSameSentence = (a, b) => normalizeAnswer(a) === normalizeAnswer(b);
/* A sentence built from tiles is right in any order the sentence accepts. */
export const isBuiltRight = (built, sentence) => [sentence.es, ...(sentence.accept ?? [])].some((text) => isSameSentence(built, text));
export function translationOf(item) {
  // Questions and exclamations read badly with commas between them.
  const separator = (list) => (list.some((t) => /[?!]$/.test(t)) ? ' / ' : ', ');
  const text = (list) => (isWord(item) ? list.join(separator(list)) : list[0]);
  return { en: text(item.en), de: text(item.de), hint: item.hint };
}

/* An item with two forms as one of them, at random. For wrong answers, where a pair would stand out. */
export const oneFormOf = (item) => { const forms = askedForms(item); return forms ? forms[Math.floor(Math.random() * 2)] : item; };

/* The item plus up to three wrong ones, similar words first. */
export function buildChoices(item, pool, direction) {
  const label = (x) => {
    if (direction === 'to-es') return spanishOf(x);
    const { en, hint } = translationOf(x);
    return `${en}|${hint?.en ?? ''}`;
  };
  // The version for the other gender is always on offer: the hint in the question decides.
  const twin = direction === 'to-es' && item.twin && spanishOf(item.twin) !== spanishOf(item) ? [item.twin] : [];
  const used = new Set([item, ...twin].map(label));
  const others = shuffle(pool.filter((x) => x.id !== item.id)).map(oneFormOf)
    .sort((a, b) => (b.pos === item.pos) - (a.pos === item.pos));
  const wrong = [...twin];
  for (const other of others) {
    if (wrong.length === 3) break;
    if (used.has(label(other))) continue;
    used.add(label(other));
    wrong.push(other);
  }
  return shuffle([item, ...wrong]);
}

/* Spanish leaves the subject pronoun out or keeps it: "me llamo Ana" and "yo me llamo Ana"
   are both right. To compare two answers, the pronoun is taken out of both. */
const PERSONS = [['yo'], ['tú'], ['él', 'ella', 'usted'], ['nosotros', 'nosotras'], ['ellos', 'ellas', 'ustedes']];
const SUBJECTS = new Set(PERSONS.flat());
const SPEAKERS = new Set(['yo', 'tú', 'nosotros', 'nosotras']); // their verb form cannot mean anyone else
const BEFORE_VERB = new Set(['no', 'me', 'te', 'se', 'nos', 'lo', 'la', 'ya', 'también', 'tampoco', 'siempre', 'nunca', 'todavía']);
/* Verb form → the pronouns that can be its subject. From the verbs (five forms in the
   order of PERSONS, or two for él and ellos) and from the verb forms inside phrases. */
const SUBJECTS_OF = new Map();
const allow = (form, pronouns) => SUBJECTS_OF.set(form, [...(SUBJECTS_OF.get(form) ?? []), ...pronouns]);
for (const word of words) {
  for (const forms of word.pos === 'verb' ? [word.forms ?? [], pastOf(word)] : []) {
    forms.forEach((form, i) => allow(form, PERSONS[forms.length === 2 ? [2, 4][i] : i] ?? []));
  }
  for (const part of word.parts ?? []) {
    const said = /^(yo|tú|él\/ella|nosotros|ellos) form/.exec(part.form?.en ?? '')?.[1];
    if (said) allow(part.es, PERSONS.find((group) => group.includes(said.split('/')[0])));
  }
}
const fits = (pronoun, form) => SUBJECTS_OF.get(form)?.includes(pronoun) ?? false;

/* The text without subject pronouns that could be left out: one that stands before
   its verb, or yo, tú or nosotros right after it ("hoy invito yo"). A pronoun that
   stands alone ("¿y tú?"), follows a preposition ("con ella") or does not match the
   verb ("yo vamos") stays. */
export function withoutSubject(text) {
  const tokens = normalizeAnswer(text).split(' ');
  return tokens.filter((token, i) => {
    if (!SUBJECTS.has(token)) return true;
    let next = i + 1;
    while (next < tokens.length && next - i <= 3 && BEFORE_VERB.has(tokens[next])) next += 1;
    if (fits(token, tokens[next])) return false;
    return !(SPEAKERS.has(token) && fits(token, tokens[i - 1]));
  }).join(' ');
}

/* Compares two texts that may differ in accents and in subject pronouns. Returns null if
   they differ in anything else, otherwise { clash }: an accent that made another word. */
export function matchLoosely(given, wanted) {
  const right = withoutSubject(wanted).split(' ');
  const typed = normalizeAnswer(given).split(' ');
  const corrected = []; // what was typed, with the accents of the right answer
  let next = 0;
  for (const token of typed) {
    if (next < right.length && stripAccents(token) === stripAccents(right[next])) corrected.push(right[next++]);
    else if (SUBJECTS.has(token)) corrected.push(token);
    else return null;
  }
  // The pronouns have to belong to the verbs: "ella trabajó", but not "ella trabajo".
  if (next < right.length || withoutSubject(corrected.join(' ')) !== right.join(' ')) return null;
  return { clash: accentClash(typed.join(' '), corrected.join(' ')) };
}

/* Checks a typed answer. langs: the languages in which a translation is accepted.
   note: why an answer is right although it is not the one shown, or nearly right:
   'accent'      right, an accent is missing or too many
   'article'     right, a noun without its article
   'other'       right, another version of the sentence, such as another word order
   'pronoun'     right, with a subject pronoun more or less
   'accentWord'  wrong, the accent made another word of it. clash says which one.
   'twin'        wrong, right for the other gender. clash says what each form is for. */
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
    ...[...forms, ...both].map((text) => ({ text, note: null })),
    ...others.map((text) => ({ text, note: 'other' })),
    ...withoutArticle.map((text) => ({ text, note: 'article' })),
  ];
  for (const { text, note } of accepted) {
    if (normalizeAnswer(text) === given) return { correct: true, note };
  }
  // From here on the answer differs in accents, or in a subject pronoun, or in both.
  let clash = null;
  const isAccentOnly = ({ text }) => stripAccents(normalizeAnswer(text)) === stripAccents(given);
  for (const { text } of [...accepted.filter(isAccentOnly), ...accepted.filter((other) => !isAccentOnly(other))]) {
    const match = isAccentOnly({ text }) ? { clash: accentClash(given, text) } : matchLoosely(given, text);
    if (match && !match.clash) return { correct: true, note: isAccentOnly({ text }) ? 'accent' : 'pronoun' };
    clash ??= match?.clash ?? null;
  }
  if (clash) return { correct: false, note: 'accentWord', clash };
  if (item.twin && checkSpanish(item.twin, given).correct) return { correct: false, note: 'twin', clash: { typed: formLabel(item.twin, item), asked: formLabel(item, item.twin) } };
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
