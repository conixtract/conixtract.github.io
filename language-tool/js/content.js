/* Read access to the learning content. Knows nothing about the user. */
import { levels } from '../data/levels.js';
import { words, renamedIds } from '../data/words.js';
import { sentences, names } from '../data/sentences.js';
import { grammar } from '../data/grammar.js';
import { texts } from '../data/texts.js';
import { tokenize } from './text.js';
import { pastOf, participleOf, patternOf } from './verbs.js';

export {
  levels, words, renamedIds, sentences, grammar, texts,
};

const wordById = new Map(words.map((w) => [w.id, w]));
const topicById = new Map(grammar.map((g) => [g.id, g]));
export const getWord = (id) => wordById.get(id);
export const getTopic = (id) => topicById.get(id);

export const withArticle = (word) => (word.article ? `${word.article} ${word.es}` : word.es);

/* Every spelling (dictionary form and other forms) → the words it can belong to. */
const spellings = new Map();
let longestPhrase = 1;
for (const word of words) {
  for (const form of [word.es, word.feminine, ...(word.forms ?? [])].filter(Boolean)) {
    const tokens = tokenize(form);
    longestPhrase = Math.max(longestPhrase, tokens.length);
    const key = tokens.join(' ');
    spellings.set(key, [...(spellings.get(key) ?? []), word]);
  }
}

/* Forms of the past → what they are: [{ verb, tense, index, teacher }]. Kept apart from the
   spellings above, because knowing the verb is not enough to know its past. */
const pastForms = new Map();
for (const verb of words) {
  const add = (form, tense, index) => pastForms.set(form, [...(pastForms.get(form) ?? []), { verb, tense, index }]);
  pastOf(verb).forEach((form, index) => add(form, 'past', index));
  if (participleOf(verb)) add(participleOf(verb), 'participle', 0);
}
/* The forms that teach a pattern. The past of trabajar stands for every regular verb on
   -ar, the past of comer for those on -er and -ir, hice and hecho for irregular ones. */
const MODELS = {
  past: { ar: 'trabajar', er: 'comer', irregular: 'hacer' },
  participle: { ar: 'bailar', er: 'comer', irregular: 'hacer' },
};
const formItems = (verbId, tense) => words.filter((w) => w.formOf?.tense === tense && w.formOf.verbs.includes(verbId));
/* The item that has to be met before a form of the past can appear in a sentence: one
   for the same verb (fuimos after fui), else the model in the same person, else the model. */
function findTeacher({ verb, tense, index }, form) {
  const model = getWord(MODELS[tense][patternOf(verb, tense, form)]);
  const samePerson = tense === 'past' ? pastOf(model)[index] : participleOf(model);
  const ofModel = formItems(model.id, tense);
  return (patternOf(verb, tense, form) === 'irregular' && formItems(verb.id, tense)[0])
    || ofModel.find((w) => w.es === samePerson) || ofModel[0];
}
for (const [form, uses] of pastForms) for (const use of uses) use.teacher = findTeacher(use, form);

const nameTokens = new Set(names.map((n) => n.toLowerCase()));
const capitalised = new Set([...names, ...words.map((w) => w.es)].filter((t) => /^\p{Lu}/u.test(t)));

/* True for names and other words that are written with a capital letter anywhere. */
export const keepsCapital = (token) => capitalised.has(token);

/* Splits a Spanish text into vocabulary: [{ text, candidates: [word], implied? }].
   Proper names are skipped. No candidates means the dictionary lacks the word.
   A form of the past gives two parts: bailé is the verb bailar, and it implies the item
   that teaches the form. fui is an item itself, and it implies the verb. */
export function vocabularyOf(text) {
  const tokens = tokenize(text);
  const parts = [];
  for (let i = 0; i < tokens.length;) {
    let length = Math.min(longestPhrase, tokens.length - i);
    while (length > 1 && !spellings.has(tokens.slice(i, i + length).join(' '))) length--;
    const key = tokens.slice(i, i + length).join(' ');
    if (!nameTokens.has(key)) {
      const candidates = spellings.get(key) ?? [];
      const past = pastForms.get(key) ?? [];
      const own = candidates.filter((word) => word.formOf);
      if (own.length) {
        parts.push({ text: key, candidates: own });
        parts.push({ text: key, candidates: past.map((p) => p.verb), implied: true });
      } else if (candidates.length || !past.length) {
        parts.push({ text: key, candidates });
      } else {
        parts.push({ text: key, candidates: past.map((p) => p.verb) });
        parts.push({ text: key, candidates: past.map((p) => p.teacher).filter(Boolean), implied: true });
      }
    }
    i += length;
  }
  return parts;
}

/* True if this exact spelling, accents included, is a word isKnown accepts. */
export function isWordOf(token, isKnown) {
  const parts = vocabularyOf(token);
  return parts.length > 0 && parts.every((part) => part.candidates.some(isKnown));
}

/* The vocabulary of each sentence. Items a sentence "needs" count like a word in it:
   they are what the sentence is built on, although its words do not spell them. */
const sentenceVocabulary = new Map(sentences.map((s) => [s.id, [
  ...vocabularyOf(s.es),
  ...(s.needs ?? []).map((id) => ({ text: id, candidates: [getWord(id)].filter(Boolean) })),
]]));

/* True if every word of the sentence satisfies isKnown. */
export const sentenceUsesOnly = (sentence, isKnown) =>
  sentenceVocabulary.get(sentence.id).every((part) => part.candidates.some(isKnown));

/* What a level adds to the levels before it. */
export function contentOfLevel(id) {
  const upTo = (level) => (word) => word.level <= level;
  return {
    words: words.filter((w) => w.level === id),
    topics: grammar.filter((g) => g.level === id),
    sentences: sentences.filter((s) => sentenceUsesOnly(s, upTo(id)) && !sentenceUsesOnly(s, upTo(id - 1))),
  };
}

/* The level at which a sentence becomes possible: the latest of its words. */
const sentenceLevels = new Map(sentences.map((s) => [s.id,
  Math.max(...sentenceVocabulary.get(s.id).map((part) => Math.min(...part.candidates.map((w) => w.level))))]));
export const levelOfSentence = (sentence) => sentenceLevels.get(sentence.id);

export const sentenceContains = (sentence, word) =>
  sentenceVocabulary.get(sentence.id).some((part) => part.candidates.includes(word));
