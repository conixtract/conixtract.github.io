/* Read access to the learning content. Knows nothing about the user. */
import { levels } from '../data/levels.js';
import { words, renamedIds } from '../data/words.js';
import { sentences, names } from '../data/sentences.js';
import { grammar } from '../data/grammar.js';
import { texts } from '../data/texts.js';
import { tokenize } from './text.js';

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
const nameTokens = new Set(names.map((n) => n.toLowerCase()));
const capitalised = new Set([...names, ...words.map((w) => w.es)].filter((t) => /^\p{Lu}/u.test(t)));

/* True for names and other words that are written with a capital letter anywhere. */
export const keepsCapital = (token) => capitalised.has(token);

/* Splits a Spanish text into vocabulary: [{ text, candidates: [word] }].
   Proper names are skipped. No candidates means the dictionary lacks the word. */
export function vocabularyOf(text) {
  const tokens = tokenize(text);
  const parts = [];
  for (let i = 0; i < tokens.length;) {
    let length = Math.min(longestPhrase, tokens.length - i);
    while (length > 1 && !spellings.has(tokens.slice(i, i + length).join(' '))) length--;
    const key = tokens.slice(i, i + length).join(' ');
    if (!nameTokens.has(key)) parts.push({ text: key, candidates: spellings.get(key) ?? [] });
    i += length;
  }
  return parts;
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
