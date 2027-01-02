/* Exercise sheets that Claude writes. This site draws the exercises and builds the prompt,
   the learner pastes it into a Claude chat. Logic without DOM.
   The concept is in ../../CURRICULUM.md under "Sheets made by Claude". */
import { levels, words, grammar } from './content.js';
import {
  isKnown, isLevelPassed, sheetOn, lastDraw,
} from './progress.js';
import { shuffle, spanishOf } from './practice.js';

export const SHEET_SIZE = 5;
/* Lines of a text: shorter in the first two levels, where there are few words. */
const lines = (level) => (level <= 2 ? 6 : 8);

/* All types of exercises, short ones first. The ids are part of the saved progress.
   from: first level that has it. free: a longer text of the learner's own, at most one a sheet. */
export const TYPES = [
  {
    id: 'situations', title: 'What do you say?', from: 1,
    task: () => '6 short situations in English. I write what I would say in Spanish.',
  },
  {
    id: 'gaps', title: 'Fill the gaps', from: 1,
    task: (n) => `${lines(n)} connected Spanish lines with one word missing in each. Put the English meaning of the whole line behind it. No list of words to choose from.`,
  },
  {
    id: 'order', title: 'Put it in order', from: 1,
    task: (n) => `A Spanish dialogue of ${lines(n)} lines, mixed up and marked with letters. Only one order makes sense. I write down the order and add one more line of my own.`,
  },
  {
    id: 'question', title: 'Find the question', from: 2,
    task: () => '6 Spanish answers with the asked part in bold. I write the question that fits.',
  },
  {
    id: 'mistakes', title: 'Find the mistakes', from: 1,
    task: (n) => `${lines(n)} Spanish lines. ${lines(n) - (n <= 2 ? 2 : 3)} of them contain exactly one mistake, ${n <= 2 ? 2 : 3} are correct. Tell me these numbers, but not which lines. Only the wrong forms themselves may be outside my word list. A missing accent is only used as a mistake if it makes another word. I write the corrected lines.`,
  },
  {
    id: 'change', title: 'Change it', from: 2,
    task: (n) => `${lines(n)} Spanish sentences, each with its own instruction: ${n < 5 ? 'another person, a question, the opposite' : 'another person, a question, the opposite, several instead of one'}${n < 13 ? '' : ', another time'}. Each instruction must lead to one clear answer.`,
  },
  {
    id: 'mixed', title: 'Mixed grammar', from: 4,
    task: () => '8 single Spanish sentences, each about another grammar topic from my lists below, mixed across the levels. The word that has to be adapted stands in brackets in its basic form. I write the whole sentence.',
  },
  {
    id: 'read', title: 'Read and answer', from: 1,
    task: (n) => (n < 4
      ? `A Spanish dialogue of ${lines(n) + 2} lines and 4 questions about it in English. I answer in English.`
      : 'A Spanish text of 10 to 12 lines and 5 questions about it in Spanish. I answer in full Spanish sentences.'),
  },
  {
    id: 'missing', title: 'My lines are missing', from: 1,
    task: (n) => `A Spanish dialogue of ${n <= 2 ? '6' : '8 to 10'} lines. You write the other person. For each of my lines, tell me in English what I want to say, and I write it in Spanish.`,
  },
  {
    id: 'translate', title: 'Translate it', from: 1,
    task: (n) => `A connected English text of ${lines(n)} lines. I translate it into Spanish.`,
  },
  {
    id: 'words', title: 'Words in use', from: 3,
    task: (n) => `You choose 5 words from my lists, at least 3 of them from level ${n}, and name them. I write one Spanish sentence of my own with each.`,
  },
  {
    id: 'retell', title: 'Retell it', from: 5,
    task: () => 'A Spanish text of 8 lines in which one person talks about themselves (yo). I retell it about that person (él or ella). Write it without phrases that I only know in the yo form.',
  },
  {
    id: 'version', title: 'Your version', from: 3, free: true,
    task: (n) => `A situation in English with 4 points to cover. I write my own Spanish text of ${n < 7 ? '5 to 6' : '8 to 10'} sentences. Do not give an example text.`,
  },
  {
    id: 'journal', title: 'Journal', from: 7, free: true,
    task: () => 'One topic from my own life with 4 points to cover. I write 8 to 10 Spanish sentences. Do not give an example text.',
  },
];
export const typeOf = (id) => TYPES.find((type) => type.id === id);

/* Draws the exercises of a sheet. Types that were not on the sheet before come first. */
export function drawSheet(level, before = lastDraw()) {
  const pool = shuffle(TYPES.filter((type) => type.from <= level));
  const inTurn = [...pool.filter((type) => !before.includes(type.id)), ...pool.filter((type) => before.includes(type.id))];
  const drawn = [];
  for (const type of inTurn) {
    if (drawn.length < SHEET_SIZE && !(type.free && drawn.some((other) => other.free))) drawn.push(type);
  }
  return TYPES.filter((type) => drawn.includes(type)).map((type) => type.id);
}

/* What Claude would otherwise use although the learner does not know it yet: patterns that
   the word list alone does not rule out. [level that teaches it, how the prompt calls it] */
const LATER = [
  [2, 'verbs apart from those in the phrases'],
  [3, 'articles (use amigo and amiga without el and la)'],
  [5, 'the plural of nouns and adjectives'],
  [8, 'al and del'],
  [9, 'commands'],
  [10, 'talking to several people (ustedes)'],
  [11, 'me and te outside the phrases'],
  [12, 'the future with ir a'],
  [13, 'the past'],
  [14, 'the perfect (he bailado)'],
  [17, 'comparisons with que'],
  [17, 'que for who or which'],
];
const NEVER = 'lo, la, los, las, le and les as pronouns; estar with a form on -ndo; the imperfect; the subjunctive and commands with no';
const notYet = (level) => [...LATER.filter(([from]) => from > level).map(([, name]) => name), NEVER].join('; ');

/* The forms of the single words the learner can use. */
function formsKnown(level) {
  if (level < 2) return null;
  const tenses = ['present', level >= 13 && 'the simple past', level >= 14 && 'the perfect'].filter(Boolean);
  return `I know the forms of the single words: verbs in every person of the ${tenses.length > 1 ? `${tenses.slice(0, -1).join(', ')} and ${tenses.at(-1)}` : tenses[0]}, `
    + `${level >= 5 ? 'the feminine and the plural (mis, todas)' : 'and the feminine'}${level >= 9 ? ', and commands to one person (mira, espera)' : ''}.`;
}

/* Topics that a written exercise cannot practise. */
const NOT_WRITTEN = ['vowels', 'letters', 'stress', 'r-sounds', 'casino-calls'];

/* The words of a level that are still to be met before its sheets open. A level that was
   passed stays open, also when the course gets new words later. */
export const wordsToSheet = (level) => (isLevelPassed(level) ? [] : words.filter((word) => word.level === level && !isKnown(word)));

/* The prompt: writes a new sheet, and checks the answers in the same chat. */
export function sheetPrompt(level, types) {
  const { title, summary } = levels[level - 1];
  const list = (test) => words.filter((word) => isKnown(word) && test(word.level)).map(spanishOf).join(', ');
  const topics = (test) => grammar.filter((topic) => test(topic.level) && !NOT_WRITTEN.includes(topic.id)).map((topic) => topic.title.en).join('; ');
  const forms = formsKnown(level);
  const first = level === 1;
  return [
    `I am learning Latin American Spanish with a self-made course. I am a beginner, my native language is German, and I learn through English. Please write me a new exercise sheet for level ${level}, "${title}": ${summary.charAt(0).toLowerCase()}${summary.slice(1)}`,
    `THE ${types.length} EXERCISES (drawn at random for this sheet, keep this order)`,
    ...types.map(typeOf).map((type, i) => `${i + 1}. ${type.title}${/\?$/.test(type.title) ? '' : ':'} ${type.task(level)}`),
    'NOTHING REPEATS',
    '- I use this chat for all my sheets. Look at every earlier sheet here first. Choose another situation, other people and another course of events, and do not reuse a text or a sentence.',
    '- Within this sheet, no sentence may appear in two exercises, so that no exercise gives away the answer to another.',
    '- If I made mistakes on earlier sheets in this chat, build those words and forms in again, in new sentences. If I have not answered an earlier sheet, just write the new one.',
    'WHAT I KNOW',
    '- Use only the Spanish words listed at the end, in all exercises and in every answer you expect from me. Names of people, cities and countries are free. Before you send the sheet, check each Spanish word against the list and rewrite every sentence that contains another one.',
    forms && `- ${forms}`,
    `- I know phrases only as they stand in the list. Do not change them for another person (${level < 7 ? 'me llamo, but not nos llamamos' : 'me levanto, but not se levanta'}).`,
    `- Grammar of this level: ${topics((n) => n === level)}.`,
    !first && `- Grammar from earlier levels: ${topics((n) => n < level)}.`,
    !first && `- At least half of the sentences should practise something from level ${level}.`,
    `- Not learned yet: ${notYet(level)}. Choose sentences that do not need them.`,
    '- Neutral Latin American Spanish: tú for one person, ustedes for a group, no vosotros, no regional slang.',
    'THE SHEET',
    '- Only sentences that Spanish speakers really say in that situation. If a situation needs a word that I do not know, choose another situation. Everyday life first, dancing only now and then.',
    '- Instructions in English. Number everything, so that I can answer by number.',
    '- Where the English does not show whether a man or a woman is speaking or meant, say it in brackets. Use both about equally often.',
    '- Do not show any solutions, hints or word lists. Stop after the last exercise and wait for my answers.',
    'WHEN I ANSWER',
    'I answer in this chat, typed or with a photo of my handwriting, maybe not all exercises at once. Then check it like this:',
    '- With a photo, first write out what you read. If a word is not legible, say so and do not guess.',
    '- List every mistake as: what I wrote → the correct form, with one sentence on why.',
    `- An accent that is missing or wrong and makes another word is a full mistake (tu for tú, si for sí${level >= 13 ? ', trabajo for trabajó' : ''}). List other missing accents and missing ¿ or ¡ separately as small mistakes.`,
    '- A different wording or word order that is correct is not a mistake. Say so when you see one.',
    '- Finish with the number of mistakes per exercise and the one thing I should pay most attention to. Keep it short and in English.',
    '- Do not write another sheet on your own. I will paste the next prompt.',
    first ? 'MY WORDS' : `WORDS OF LEVEL ${level}`,
    list((n) => n === level),
    !first && 'WORDS FROM EARLIER LEVELS',
    !first && list((n) => n < level),
  ].filter(Boolean).join('\n');
}

/* The sheet of a level: { done: how many are finished, open: the types of the one in
   progress, or null }. Types that no longer exist are left out. */
export function sheetState(level) {
  const { done, open } = sheetOn(level);
  const types = open?.filter(typeOf) ?? [];
  return { done, open: types.length ? types : null };
}
