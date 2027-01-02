/* Focused practice: exercise sheets made by Claude (sheets.js) and texts to listen to.
   Logic without DOM. The concept and its reasons are in ../../CURRICULUM.md. */
import { texts, vocabularyOf, levels } from './content.js';
import { isKnown, knownWords, workOn } from './progress.js';
import { normalizeAnswer, stripAccents } from './text.js';
import { accentClash } from './accents.js';
import { spanishOf } from './practice.js';
import { sheetState, wordsToSheet } from './sheets.js';

/* The ids are part of the saved progress. 'gaps', 'translate', 'change' and 'write' were
   steps until the sheets took their place: do not use these names for something else. */
export const STEPS = [
  { id: 'listen', title: 'Listen and read', about: 'Hear the conversation while you read it, then without reading.' },
  { id: 'dictation', title: 'Dictation', about: 'Write the Spanish as you hear it, line by line.' },
  { id: 'understand', title: 'Listen and translate', about: 'Hear each line and write what it means.' },
];

export const getText = (id) => texts.find((t) => t.id === id);
export const textsOf = (level) => texts.filter((t) => t.level === level);
export const stepsDone = (text) => STEPS.filter((s) => workOn(text.id).steps[s.id]).length;

/* The words of a text that the learner has not met yet. A text opens when there are none. */
export function wordsToMeet(text) {
  const missing = new Set();
  for (const line of text.lines) {
    for (const part of vocabularyOf(line.es)) {
      if (part.candidates.length && !part.candidates.some(isKnown)) {
        missing.add([...part.candidates].sort((a, b) => a.level - b.level)[0]);
      }
    }
  }
  return [...missing];
}
export const isTextOpen = (text) => wordsToMeet(text).length === 0;

/* How many words are missing until the first thing of a level opens. 0: something is open. */
export const wordsToOpen = (level) => Math.min(wordsToSheet(level).length, ...textsOf(level).map((t) => wordsToMeet(t).length));
/* The levels to show: those with something open, and the next one that is still closed. */
export function levelsToShow() {
  const open = levels.filter(({ id }) => wordsToOpen(id) === 0).map(({ id }) => id);
  const next = levels.find(({ id }) => wordsToOpen(id) > 0);
  return next ? [...open, next.id].sort((a, b) => a - b) : open;
}
/* What was done in a level: sheets, and steps of its texts. */
export const workOfLevel = (level) => ({
  sheets: sheetState(level).done,
  steps: textsOf(level).reduce((sum, text) => sum + stepsDone(text), 0),
  allSteps: textsOf(level).length * STEPS.length,
});

// ── Checking ───────────────────────────────────────────────────────────────
/* A line of a dictation: 'right', 'accents' (right apart from accents) or 'wrong'. An accent
   that makes another word (trabajo for trabajó) is wrong, see accents.js. */
export function compare(given, wanted) {
  const [a, b] = [normalizeAnswer(given), normalizeAnswer(wanted)];
  if (a === b) return 'right';
  return stripAccents(a) === stripAccents(b) && !accentClash(a, b) ? 'accents' : 'wrong';
}

// ── The prompt for Claude ──────────────────────────────────────────────────
const TASKS = {
  dictation: 'Dictation. I listened to the Spanish lines below and wrote down what I heard.',
  understand: 'Listening and translating. I listened to the Spanish lines below without seeing them, and wrote down what they mean.',
};
const RULES = {
  dictation: `- List every mistake as: what I wrote → the correct form, with one sentence on why (the rule, the gender, the verb form).
- A missing or wrong accent that makes another word is a full mistake (trabajo for trabajó, tu for tú, si for sí). Say what the other word means.
- Count all other missing accent marks and missing ¿ or ¡ as small mistakes and list them separately.
- Stay within simple beginner Spanish. The words I have learned so far are listed at the end, so do not suggest words far beyond them.`,
  understand: `- Judge only whether I understood the line. I may answer in English or German, and a free translation is fine. Do not correct my style.
- List every line that I misunderstood as: the Spanish line → what it means, with one sentence on the word or form that I probably missed.
- If a line can be understood in two ways, accept both.`,
};

/* A prompt that a new chat understands without further explanation.
   answer: the typed answer, or null if it is on paper (then a photo goes along). */
export function claudePrompt(text, step, answer) {
  const level = levels[text.level - 1];
  const lines = (get) => text.lines.map((l, i) => `${i + 1}. ${l.who}: ${get(l)}`).join('\n');
  return `I am learning Latin American Spanish as a complete beginner. My native language is German, and I learn through English. I am working through a self-made course and would like you to check one of its exercises.

Course level: ${level.id}, "${level.title}". Text: "${text.title}". ${text.intro.en}

The exercise: ${TASKS[step]}

The lines that were read out:
${lines((l) => (step === 'understand' ? `${l.es} (${l.en})` : l.es))}

${answer === null
    ? 'My answer is handwritten. It is in the photo I attached.'
    : `My answer:\n${answer}`}

Please check it like this:
${answer === null ? '- First write out what you read in the photo, so I can see how you read my handwriting. If a word is not legible, say so and do not guess.\n' : ''}${RULES[step]}
- Finish with the number of mistakes and the one thing I should pay most attention to next time.
- Answer in English and keep it short.

The words and phrases I know so far: ${knownWords().map(spanishOf).join(', ')}.`;
}
