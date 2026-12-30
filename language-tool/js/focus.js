/* Focused practice: longer tasks on one text per level. Logic without DOM.
   The concept and its reasons are in ../../CURRICULUM.md. */
import { texts, vocabularyOf, levels } from './content.js';
import { isKnown, knownWords, workOn } from './progress.js';
import {
  normalizeAnswer, stripAccents, tokenize, wordsKey,
} from './text.js';
import { accentClash } from './accents.js';
import { spanishOf, withoutSubject, matchLoosely } from './practice.js';

export const STEPS = [
  { id: 'listen', title: 'Listen and read', about: 'Hear the text while you read it, then without reading.' },
  { id: 'dictation', title: 'Dictation', about: 'Write the text as you hear it, line by line.' },
  { id: 'gaps', title: 'Fill the gaps', about: 'The text with one word missing in each line.' },
  { id: 'translate', title: 'Translate it', about: 'The whole text from English into Spanish.' },
  { id: 'change', title: 'Change it', about: 'Rewrite sentences with a twist.' },
  { id: 'write', title: 'Your version', about: 'Write your own text on the same situation.' },
];

export const getText = (id) => texts.find((t) => t.id === id);
export const stepsOf = (text) =>
  STEPS.filter((s) => (s.id !== 'change' || text.changes) && (s.id !== 'write' || text.writing));
export const stepsDone = (text) => stepsOf(text).filter((s) => workOn(text.id).steps[s.id]).length;

/* Every Spanish sentence a text contains. */
const spanishIn = (text) => [
  ...text.lines.map((l) => l.es),
  ...(text.changes ?? []).flatMap((c) => [c.from, ...c.to]),
  ...(text.writing ? [text.writing.model] : []),
];

/* The words of a text that the learner has not met yet. A text opens when there are none. */
export function wordsToMeet(text) {
  const missing = new Set();
  for (const sentence of spanishIn(text)) {
    for (const part of vocabularyOf(sentence)) {
      if (part.candidates.length && !part.candidates.some(isKnown)) {
        missing.add([...part.candidates].sort((a, b) => a.level - b.level)[0]);
      }
    }
  }
  return [...missing];
}
export const isTextOpen = (text) => wordsToMeet(text).length === 0;
/* The texts to show: those that are open, and the next one that is still closed. */
export function textsToShow() {
  const open = texts.filter(isTextOpen);
  const next = texts.find((t) => !isTextOpen(t));
  return next ? [...open, next] : open;
}

// ── Checking ───────────────────────────────────────────────────────────────
/* 'right', 'accents' (right apart from accent marks) or 'wrong' */
/* 'right', 'accents' (right apart from accents) or 'wrong'. An accent that makes another
   word (trabajo for trabajó) is wrong, see accents.js.
   exact: for dictation and gaps, where the answer is what was heard or what is missing.
   Otherwise a subject pronoun more or less is right as well ("yo me llamo", "me llamo"). */
export function compare(given, wanted, { exact = false } = {}) {
  const [a, b] = [normalizeAnswer(given), normalizeAnswer(wanted)];
  if (a === b) return 'right';
  if (stripAccents(a) === stripAccents(b)) return accentClash(a, b) ? 'wrong' : 'accents';
  const match = exact ? null : matchLoosely(given, wanted);
  if (!match || match.clash) return 'wrong';
  return withoutSubject(given) === withoutSubject(wanted) ? 'right' : 'accents';
}
/* The best result among several right answers. */
export function compareAny(given, wanted) {
  const results = wanted.map((w) => compare(given, w));
  return results.includes('right') ? 'right' : results.includes('accents') ? 'accents' : 'wrong';
}
/* The accent that made an answer wrong, or null. */
export const clashWith = (given, wanted) => wanted.map((w) => accentClash(given, w) ?? matchLoosely(given, w)?.clash).find(Boolean) ?? null;

/* Every right version of a line. line.accept holds other word orders of its sentences.
   Each one stands for the sentence that consists of the same words. */
export function versionsOf(line) {
  const sentences = (text) => text.split(/[.!?]+/).map((part) => part.trim()).filter((part) => tokenize(part).length);
  let versions = [''];
  for (const sentence of sentences(line.es)) {
    const orders = [sentence, ...(line.accept ?? []).filter((other) => wordsKey(other) === wordsKey(sentence))];
    versions = versions.flatMap((start) => orders.map((order) => `${start} ${order}`.trim()));
  }
  return versions;
}

/* A line split around its gap: { before, word, after } */
export function gapOf(line) {
  const at = line.es.indexOf(line.gap);
  return { before: line.es.slice(0, at), word: line.gap, after: line.es.slice(at + line.gap.length) };
}

/* The words of the model, each with a mark whether the answer has it too. */
export function markMissing(model, answer) {
  const has = new Set(tokenize(answer).map(stripAccents));
  return model.split(/(\s+)/).map((piece) => {
    const word = tokenize(piece)[0];
    return { text: piece, missing: Boolean(word) && !has.has(stripAccents(word)) };
  });
}

/* Words in a text of the learner that the course does not contain: often a spelling
   mistake. Names are left out: words with a capital letter inside a sentence. */
export function unknownWords(written) {
  const names = new Set();
  for (const sentence of written.split(/[.!?¿¡\n]+/)) {
    const words = sentence.match(/\p{L}+/gu) ?? [];
    words.slice(1).filter((w) => /^\p{Lu}/u.test(w)).forEach((w) => names.add(w.toLowerCase()));
  }
  const unknown = vocabularyOf(written).filter((p) => !p.candidates.length && !names.has(p.text)).map((p) => p.text);
  return [...new Set(unknown)];
}

// ── The prompt for Claude ──────────────────────────────────────────────────
const TASKS = {
  dictation: 'Dictation. I listened to the Spanish lines below and wrote down what I heard.',
  gaps: 'Fill the gaps. One word is missing in each line, and I wrote the complete lines.',
  translate: 'Translation. I translated the English lines below into Spanish.',
  change: 'Changing sentences. For each Spanish sentence I was told how to change it, and I wrote the new sentence.',
  write: 'Free writing. I wrote my own short text from the instructions below.',
};

/* A prompt that a new chat understands without further explanation.
   answer: the typed answer, or null if it is on paper (then a photo goes along). */
export function claudePrompt(text, step, answer) {
  const level = levels[text.level - 1];
  const lines = (get) => text.lines.map((l, i) => `${i + 1}. ${l.who}: ${get(l)}`).join('\n');
  const material = {
    dictation: () => `The lines that were read out:\n${lines((l) => l.es)}`,
    gaps: () => `The lines with their gaps:\n${lines((l) => { const g = gapOf(l); return `${g.before}_____${g.after}  (${l.en})`; })}\n\nThe complete lines:\n${lines((l) => l.es)}`,
    translate: () => `The English lines:\n${lines((l) => l.en + (l.hint ? ` (${l.hint.en})` : ''))}\n\nThe Spanish original, as one possible solution:\n${lines((l) => l.es)}`,
    change: () => `The sentences, what to do with them, and one right answer each:\n${text.changes.map((c, i) => `${i + 1}. "${c.from}" – ${c.task.en} → ${c.to[0]}`).join('\n')}`,
    write: () => `The instructions: ${text.writing.prompt.en}\n${text.writing.points.map((p) => `- ${p.en}`).join('\n')}\n\nA text of the kind I can write at this level, as an example and not as the solution:\n${text.writing.model}`,
  }[step]();

  return `I am learning Latin American Spanish as a complete beginner. My native language is German, and I learn through English. I am working through a self-made course and would like you to check one of its exercises.

Course level: ${level.id}, "${level.title}". Text: "${text.title}". ${text.intro.en}

The exercise: ${TASKS[step]}

${material}

${answer === null
    ? 'My answer is handwritten. It is in the photo I attached.'
    : `My answer:\n${answer}`}

Please check it like this:
${answer === null ? '1. First write out what you read in the photo, so I can see how you read my handwriting. If a word is not legible, say so and do not guess.\n' : ''}- List every mistake as: what I wrote → the correct form, with one sentence on why (the rule, the gender, the verb form).
- A missing or wrong accent that makes another word is a full mistake (trabajo for trabajó, tu for tú, si for sí). Say what the other word means.
- Count all other missing accent marks and missing ¿ or ¡ as small mistakes and list them separately.
${step === 'translate' || step === 'write' || step === 'change' ? '- A wording or word order that differs from the solution but is correct is not a mistake. Say so when you see one.\n' : ''}- Stay within simple beginner Spanish. The words I have learned so far are listed at the end, so do not suggest words far beyond them.
- Use neutral Latin American Spanish: tú for one person, ustedes for a group, no vosotros.
- Finish with the number of mistakes and the one thing I should pay most attention to next time.
- Answer in English and keep it short.

The words and phrases I know so far: ${knownWords().map(spanishOf).join(', ')}.`;
}
