/* The learner's progress, saved in this browser only.

   localStorage is shared with the CV site (same origin), which uses the keys
   'pk-theme' and 'pk-lang'. Everything here lives under one 'lt-' key.

   SAVED PROGRESS MUST SURVIVE CHANGES TO THE COURSE AND TO THIS FILE.
   - The save refers to words by id and to levels by key, never by position. Words and
     levels can therefore be added, removed, moved and reordered.
   - Records of words that no longer exist are kept and ignored, in case they return.
   - Fields this version does not know are kept as they are.
   - When the shape of the save changes: raise FORMAT, add a step to MIGRATIONS, add a
     save of the old format to tools/saves/ and run  node language-tool/tools/check-saves.mjs
   Never throw progress away because it is old. */
import {
  levels, words, renamedIds, sentences, grammar, sentenceUsesOnly, askedForms,
} from './content.js';
import {
  dayOf, newRecord, grade, stateOf, daysToLearn, SHARE_TO_MOVE_UP, SHARE_TO_STEP_BACK, MAX_LEARNING,
} from './schedule.js';

const KEY = 'lt-progress';
const APP = 'language-tool';
export const FORMAT = 3;
export const LAST_LEVEL = levels.length;

/* Format 3:
   passed     keys of the levels whose check was passed
   focus      null, or { key, manual }: an earlier level that is being refreshed
   items      word id → record, see schedule.js
   sentences  sentence id → { seen, right }
   missions   level key → true
   work       focused practice: text id → { steps: { step id → { day, mode, right?,
              total? } }, writing }. Records of steps the site no longer has are kept,
              and writing (the learner's own text from an earlier step) is still shown
   sheets     exercise sheets made by Claude: level key → { done: how many are finished,
              open: ids of the exercise types on the one in progress, or null }
   lastDraw   the types that were drawn last, so that the next sheet has others
   settings, skippedDays
   practiceOff keys of the levels that are switched off in vocabulary practice
   practiceRounds { words, sentences }: how many rounds of vocabulary practice were started.
              Its notes sit on the records of words and sentences: again (missed, comes
              back in the next round), asked (the round it was last asked in), and for
              sentences streak (right answers in a row).
              Items with two forms also have version (the form asked last) and retry
              (it was missed), see versionOf.
   log        what was done on which day: day number → { daily, practice, focus, failed: how
              many were finished, questions: how many the finished rounds of vocabulary
              practice had together, passed: keys of the levels passed on that day,
              estimated: true if it was worked out later, see logFromBefore }
   checkFailed null, or { key, day }: the level check that was last failed, and on which
              day. It cannot be taken again on that day.

   A new field that has a default when it is missing needs no new format. */

const DEFAULT_SETTINGS = {
  content: 'words',     // vocabulary practice: words | sentences
  answer: 'type',       // type | choice
  direction: 'to-es',   // to-es | from-es
  german: 'hide',       // hide | show: German next to the English
  speak: 'off',         // off | on: the learner can speak aloud right now
  listen: 'on',         // on | off: the learner can listen right now
  exercise: 'daily',    // daily | practice | focus: the kind of exercise used last
  focusMode: 'type',    // type | paper: how focused practice is answered
  early: 'on',          // on | off: meet the words of the next level before the current one is passed
  questions: 10,        // vocabulary practice: questions in a round, see QUESTIONS
  perDay: 60,           // new words a day at most, see NEW_PER_DAY
};
/* The number of questions in a round of vocabulary practice can be chosen in these steps. */
export const QUESTIONS = { min: 5, max: 50, step: 5 };
/* New words a day. The most is what the limit on words being learned allows anyway,
   because a word that was met today cannot be learned today. */
export const NEW_PER_DAY = { min: 5, max: MAX_LEARNING, step: 5 };
const isOnScale = (n, { min, max, step }) => Number.isInteger(n) && n >= min && n <= max && n % step === 0;
const ALLOWED = {
  content: ['words', 'sentences'],
  answer: ['type', 'choice'],
  direction: ['to-es', 'from-es'],
  german: ['hide', 'show'],
  speak: ['off', 'on'],
  listen: ['on', 'off'],
  exercise: ['daily', 'practice', 'focus'],
  focusMode: ['type', 'paper'],
  early: ['on', 'off'],
};
const wordsOfLevel = (level) => words.filter((w) => w.level === level);
const levelByKey = new Map(levels.map((l) => [l.key, l]));
const isObject = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);

/* One step per format: takes a save of format n and returns it in format n + 1.
   The level keys of an old format are written out here, because the list of
   levels may look different by the time an old save is loaded. */
const MIGRATIONS = {
  // Format 1 was the placeholder course. Only its settings carry over.
  1: (old) => ({ settings: old.settings }),
  // Format 2 stored the level as a number.
  2: (old) => {
    const keys = ['hello', 'where-from', 'small-talk'];
    const number = (n, fallback) => (Number.isInteger(n) && n >= 1 && n <= keys.length ? n : fallback);
    const level = number(old.level, 1);
    const reached = Math.max(level, number(old.reached, 1), number(old.stepBack?.from, 1));
    const { level: _l, reached: _r, stepBack, finished, missions, ...rest } = old;
    return {
      ...rest,
      passed: keys.slice(0, finished === true ? keys.length : reached - 1),
      focus: stepBack && level < reached ? { key: keys[level - 1], manual: stepBack.manual === true } : null,
      missions: Object.fromEntries(Object.entries(isObject(missions) ? missions : {}).map(([n, done]) => [keys[n - 1], done])),
    };
  },
};

/* The log came later than the rest. For the days before it, a save still tells on which days
   new words were met (so there was a daily session) and texts were worked on. */
function logFromBefore({ items, work, skippedDays }) {
  const log = {};
  const on = (day) => (log[day - skippedDays] ??= { daily: 0, practice: 0, focus: 0, failed: 0, questions: 0, passed: [], estimated: true });
  for (const { intro } of Object.values(items)) if (intro > skippedDays) on(intro).daily = 1;
  for (const { steps } of Object.values(work)) {
    for (const step of Object.values(steps)) if (Number.isInteger(step?.day) && step.day > skippedDays) on(step.day).focus += 1;
  }
  return log;
}

/* Rounds from before their questions were counted are taken as ten each, the usual length. */
const QUESTIONS_BEFORE = 10;

/* Builds a valid state from a save of any format, or from nothing. Damaged parts
   fall back to their defaults one by one, so the rest is kept. */
export function restore(raw, renamed = renamedIds) {
  let save = isObject(raw) ? { ...raw } : {};
  for (let format = Number.isInteger(save.format) ? save.format : FORMAT; format < FORMAT; format++) {
    save = { ...MIGRATIONS[format]?.(save) };
  }
  const count = (n) => (Number.isInteger(n) && n >= 0 ? n : 0);
  const typeIds = (list) => (Array.isArray(list) ? list : []).filter((id) => typeof id === 'string');
  const state = {
    ...save, // keeps what a newer version may have added
    format: Math.max(FORMAT, Number.isInteger(save.format) ? save.format : 0),
    passed: [...new Set((Array.isArray(save.passed) ? save.passed : []).filter((k) => typeof k === 'string'))],
    focus: null,
    practiceOff: [...new Set((Array.isArray(save.practiceOff) ? save.practiceOff : []).filter((k) => typeof k === 'string'))],
    checkFailed: null,
    practiceRounds: { words: count(save.practiceRounds?.words), sentences: count(save.practiceRounds?.sentences) },
    skippedDays: count(save.skippedDays),
    settings: { ...(isObject(save.settings) ? save.settings : {}) },
    items: {},
    sentences: {},
    missions: {},
    work: {},
    sheets: {},
    lastDraw: typeIds(save.lastDraw),
    log: {},
  };
  if (typeof save.focus?.key === 'string') state.focus = { key: save.focus.key, manual: save.focus.manual === true };
  if (typeof save.checkFailed?.key === 'string' && Number.isInteger(save.checkFailed.day)) {
    state.checkFailed = { key: save.checkFailed.key, day: save.checkFailed.day };
  }
  for (const key of Object.keys(ALLOWED)) {
    if (!ALLOWED[key].includes(state.settings[key])) state.settings[key] = DEFAULT_SETTINGS[key];
  }
  if (!isOnScale(state.settings.questions, QUESTIONS)) state.settings.questions = DEFAULT_SETTINGS.questions;
  if (!isOnScale(state.settings.perDay, NEW_PER_DAY)) state.settings.perDay = DEFAULT_SETTINGS.perDay;
  for (const [id, r] of Object.entries(isObject(save.items) ? save.items : {})) {
    if (!isObject(r)) continue;
    const record = {
      ...r,
      intro: count(r.intro), step: count(r.step), due: count(r.due), days: count(r.days),
      gradedOn: Number.isInteger(r.gradedOn) ? r.gradedOn : null,
      learned: r.learned === true, seen: count(r.seen), right: count(r.right),
    };
    // A renamed word takes its record along, unless the new id already has one.
    const target = Object.hasOwn(renamed, id) && !isObject(save.items[renamed[id]]) ? renamed[id] : id;
    state.items[target] = record;
  }
  for (const [id, r] of Object.entries(isObject(save.sentences) ? save.sentences : {})) {
    if (isObject(r)) state.sentences[id] = { ...r, seen: count(r.seen), right: count(r.right) };
  }
  for (const [id, r] of Object.entries(isObject(save.work) ? save.work : {})) {
    if (isObject(r)) state.work[id] = { ...r, steps: isObject(r.steps) ? r.steps : {}, writing: typeof r.writing === 'string' ? r.writing : '' };
  }
  for (const [key, r] of Object.entries(isObject(save.sheets) ? save.sheets : {})) {
    if (isObject(r)) state.sheets[key] = { ...r, done: count(r.done), open: typeIds(r.open).length ? typeIds(r.open) : null };
  }
  for (const [key, done] of Object.entries(isObject(save.missions) ? save.missions : {})) {
    if (done === true) state.missions[key] = true;
  }
  if (isObject(save.log)) {
    for (const [day, entry] of Object.entries(save.log)) {
      if (!/^\d+$/.test(day) || !isObject(entry)) continue;
      state.log[day] = {
        ...entry, daily: count(entry.daily), practice: count(entry.practice), focus: count(entry.focus), failed: count(entry.failed),
        questions: Number.isInteger(entry.questions) ? count(entry.questions) : count(entry.practice) * QUESTIONS_BEFORE,
        passed: (Array.isArray(entry.passed) ? entry.passed : []).filter((k) => typeof k === 'string'),
      };
    }
  } else state.log = logFromBefore(state);
  return state;
}

function load() {
  try { return restore(JSON.parse(localStorage.getItem(KEY))); } catch { return restore(null); }
}

/* "Learned" follows from the days alone. Working it out again when progress is loaded
   makes a change of the rule apply to what was saved before. */
function settle(loaded) {
  for (const word of words) {
    const record = loaded.items[word.id];
    if (record) record.learned = record.days >= daysToLearn(word.level);
  }
  return loaded;
}

let state = settle(load());
let saveFailed = false;

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    saveFailed = false;
  } catch { saveFailed = true; }
}
export const isSaveFailing = () => saveFailed;

/* Another tab changed the progress: take it over instead of overwriting it later. */
export function onExternalChange(callback) {
  window.addEventListener('storage', (e) => {
    if (e.key === KEY || e.key === null) { state = settle(load()); callback(); }
  });
}

// ── Time ───────────────────────────────────────────────────────────────────
/* skippedDays only changes through the test tools below. Saves made while the home page
   still had its debug box can carry a value, and all their days are counted with it. */
export const skippedDays = () => state.skippedDays;
export const today = () => dayOf(Date.now()) + state.skippedDays;

// ── Track record: what was done on which day ───────────────────────────────
/* The real date, without skipped days. */
export const calendarDay = () => dayOf(Date.now());
const logToday = () => (state.log[calendarDay()] ??= { daily: 0, practice: 0, focus: 0, failed: 0, questions: 0, passed: [] });
/* kind: daily | practice | focus. Called when a session, a round, a step or a sheet is finished.
   questions: how many a round of vocabulary practice had. */
export function logDone(kind, questions = 0) {
  const entry = logToday();
  entry[kind] += 1;
  entry.questions += questions;
  save();
}
/* What was done on a day, or null. */
export const activityOn = (day) => state.log[day] ?? null;
export const firstActiveDay = () => { const days = Object.keys(state.log).map(Number); return days.length ? Math.min(...days) : null; };

// ── Items: words and phrases ───────────────────────────────────────────────
export const recordOf = (id) => state.items[id];
export const stateOfItem = (word) => stateOf(state.items[word.id]);

/* The single place that decides what the learner has met. Dictionary, practice
   and the choice of sentences all follow it. */
export const isKnown = (word) => word.id in state.items;
export const knownWords = () => words.filter(isKnown);
export const knownSentences = () => sentences.filter((s) => sentenceUsesOnly(s, isKnown));

export function introduce(word) {
  if (isKnown(word)) return;
  state.items[word.id] = newRecord(today());
  save();
}

const recordFor = (item) => ('pos' in item ? state.items[item.id] : state.sentences[item.id]);

/* A typed or spoken recall into Spanish. Returns what changed, including a level change. */
export function gradeItem(word, correct) {
  if (!isKnown(word)) return { counted: false };
  const result = grade(state.items[word.id], correct, today(), daysToLearn(word.level));
  const levelChange = result.counted ? adjustLevel() : null;
  noteVersion(word, correct);
  save();
  return { ...result, levelChange };
}

/* Right answers in a row for a sentence. A sentence practised before this was counted
   starts from what its totals suggest. */
export function sentenceStreak(sentence) {
  const r = state.sentences[sentence.id];
  if (!r) return 0;
  return Number.isInteger(r.streak) ? r.streak : (r.seen > 0 && r.right === r.seen ? Math.min(r.right, 3) : 0);
}
export function recordSentence(sentence, correct) {
  const r = state.sentences[sentence.id] ?? { seen: 0, right: 0 };
  state.sentences[sentence.id] = {
    ...r, seen: r.seen + 1, right: r.right + (correct ? 1 : 0), streak: correct ? sentenceStreak(sentence) + 1 : 0,
  };
  noteVersion(sentence, correct);
  save();
}
/* A word or sentence that differs for a man and a woman is asked in one of its two forms,
   in turn, so that neither is favoured. After a miss the same form comes again. */
export function versionOf(item) {
  const forms = askedForms(item);
  if (!forms) return item;
  const r = recordFor(item);
  return forms[r?.version === undefined ? 0 : (r.retry ? r.version : 1 - r.version)];
}
/* Notes which form was asked, and whether it was missed. */
export function noteVersion(item, correct) {
  const record = recordFor(item);
  if (item.version === undefined || !record) return;
  record.version = item.version;
  if (correct) delete record.retry; else record.retry = true;
  save();
}

// ── Vocabulary practice: what was missed, and what was asked last ───────────
/* The number of the last round of this kind ('words' or 'sentences'). */
export const practiceRound = (content) => state.practiceRounds[content];
export function startPracticeRound(content) {
  state.practiceRounds[content] += 1;
  save();
}
/* Notes an answer in vocabulary practice. Does not touch the review schedule. */
export function notePractice(item, correct, content) {
  if (!('pos' in item)) state.sentences[item.id] ??= { seen: 0, right: 0 };
  const record = recordFor(item);
  if (!record) return;
  record.asked = practiceRound(content);
  if (correct) delete record.again; else record.again = true;
  noteVersion(item, correct);
  save();
}
/* Missed in vocabulary practice and not answered right since. */
export const isMissedInPractice = (item) => recordFor(item)?.again === true;
/* Asked in the last round of this kind. */
export const wasAskedLastRound = (item, content) => practiceRound(content) > 0 && recordFor(item)?.asked === practiceRound(content);

/* Items whose review is due and that were not yet graded today. */
export const dueItems = () => knownWords().filter((w) => {
  const r = state.items[w.id];
  return r.due <= today() && r.gradedOn !== today();
});
const unmet = (test) => words.filter((w) => test(w) && !isKnown(w)).sort((a, b) => a.level - b.level);
const learningCount = () => knownWords().filter((w) => !state.items[w.id].learned).length;
/* True while so many words are still being learned that no new ones are offered. */
export const isLearningFull = () => learningCount() >= MAX_LEARNING;

/* The level whose words can be met before the current level is passed, or null.
   It opens once every word up to the current level has been met. */
export function earlyLevel() {
  const next = frontier() + 1;
  if (next > LAST_LEVEL || stepBackInfo() || isCourseFinished()) return null;
  return unmet((w) => w.level < next).length === 0 ? next : null;
}

/* The highest level new words can come from right now. */
const highestOpen = () => (state.settings.early === 'off' ? null : earlyLevel()) ?? currentLevel();
/* How many words were met today, for the daily limit. */
export const metToday = () => knownWords().filter((w) => state.items[w.id].intro === today()).length;
/* True when the learner's own daily limit keeps back words that could be met otherwise. */
export const isDailyLimitReached = () => metToday() >= state.settings.perDay && !isLearningFull()
  && unmet((w) => w.level <= highestOpen()).length > 0;
/* How many words of the current level are still to be met. */
export const unmetInLevel = () => unmet((w) => w.level <= currentLevel()).length;

/* The words that can be met now, earlier levels first: everything up to the current
   level (also words added to an earlier level later on), then the level that is open
   early. Never more than fit under the limit of words being learned and the daily limit. */
export function newItems() {
  const room = Math.min(MAX_LEARNING - learningCount(), state.settings.perDay - metToday());
  if (room <= 0) return [];
  return unmet((w) => w.level <= highestOpen()).slice(0, room);
}
/* True when the next level is open early, still has words to meet, and the learner
   has switched them off. */
export const isEarlyPaused = () => state.settings.early === 'off' && earlyLevel() !== null
  && unmet((w) => w.level === earlyLevel()).length > 0;

/* Day of the next review that is not due yet, or null. */
export function nextReviewInDays() {
  const days = knownWords().map((w) => state.items[w.id].due - today()).filter((d) => d > 0);
  return days.length ? Math.min(...days) : null;
}

// ── Levels ─────────────────────────────────────────────────────────────────
/* The first level whose check is not passed yet. After the last check, the last level. */
const frontier = () => levels.find((l) => !state.passed.includes(l.key))?.id ?? LAST_LEVEL;
const focusLevel = () => levelByKey.get(state.focus?.key)?.id ?? null;

export const currentLevel = () => focusLevel() ?? frontier();
export const isCourseFinished = () => levels.every((l) => state.passed.includes(l.key));
/* True once the check of the level was passed. */
export const isLevelPassed = (id) => state.passed.includes(levels[id - 1]?.key);
export const isLevelUnlocked = (id) => id <= frontier() || id === earlyLevel() || state.passed.includes(levels[id - 1]?.key);
/* { from, manual } while an earlier level is being refreshed, otherwise null. */
export const stepBackInfo = () => (focusLevel() ? { from: frontier(), manual: state.focus.manual } : null);

/* share: learned of all items, decides about moving up.
   metShare: learned of the items the learner has met, decides about stepping back.
   The difference matters when words are added to a level later. */
export function levelProgress(level) {
  const all = wordsOfLevel(level);
  const learned = all.filter((w) => state.items[w.id]?.learned).length;
  const met = all.filter(isKnown).length;
  return {
    total: all.length, met, learned,
    share: all.length ? learned / all.length : 1,
    metShare: met ? learned / met : 1,
  };
}

/* Steps back when an earlier level has faded, and returns when it is solid again.
   Returns { type: 'stepped-back' | 'returned', level } or null. */
function adjustLevel() {
  let change = null;
  if (state.focus && (!focusLevel() || (!state.focus.manual && levelProgress(focusLevel()).metShare >= SHARE_TO_MOVE_UP))) {
    state.focus = null;
    change = { type: 'returned', level: frontier() };
  }
  for (const { id, key } of levels) {
    const behind = id < frontier() || state.passed.includes(key);
    if (id < currentLevel() && behind && levelProgress(id).metShare < SHARE_TO_STEP_BACK) {
      state.focus = { key, manual: false };
      return { type: 'stepped-back', level: id };
    }
  }
  return change;
}

const isCheckReady = () =>
  !stepBackInfo() && !isCourseFinished() && levelProgress(frontier()).share >= SHARE_TO_MOVE_UP;
/* True when the check of the current level was failed today. It opens again with the
   next learning day, so that there is a night between two attempts. */
export const isCheckLocked = () => isCheckReady()
  && state.checkFailed?.key === levels[frontier() - 1].key && state.checkFailed.day === today();
export const canTakeCheck = () => isCheckReady() && !isCheckLocked();

/* The level check was not passed. */
export function failCheck() {
  state.checkFailed = { key: levels[frontier() - 1].key, day: today() };
  logToday().failed += 1;
  save();
}

/* The level check was passed. Returns the level that is current now, or null after the last one. */
export function moveUp() {
  logToday().passed.push(levels[frontier() - 1].key);
  state.passed.push(levels[frontier() - 1].key);
  state.checkFailed = null;
  save();
  return isCourseFinished() ? null : frontier();
}

export function stepBackManually() {
  if (currentLevel() === 1) return;
  state.focus = { key: levels[currentLevel() - 2].key, manual: true };
  save();
}
export function returnFromStepBack() {
  state.focus = null;
  adjustLevel(); // an earlier level that is still weak takes over again
  save();
}

export const isTopicUnlocked = (topic) => isLevelUnlocked(topic.level);
export const unlockedTopics = () => grammar.filter(isTopicUnlocked);

export const isMissionDone = (level) => state.missions[levels[level - 1].key] === true;
export function setMissionDone(level, done) {
  const { key } = levels[level - 1];
  if (done) state.missions[key] = true; else delete state.missions[key];
  save();
}

// ── Focused practice ───────────────────────────────────────────────────────
const NO_WORK = { steps: {}, writing: '' };
export const workOn = (textId) => state.work[textId] ?? NO_WORK;

/* result: { mode: 'type' | 'paper', right?, total? } */
export function recordStep(textId, step, result) {
  const work = state.work[textId] ?? { steps: {}, writing: '' };
  work.steps[step] = { ...result, day: today() };
  state.work[textId] = work;
  logDone('focus');
}

/* Exercise sheets made by Claude, see sheets.js. */
export const lastDraw = () => state.lastDraw;
export const sheetOn = (level) => state.sheets[levels[level - 1].key] ?? { done: 0, open: null };
export function startSheet(level, types) {
  state.sheets[levels[level - 1].key] = { ...sheetOn(level), open: types };
  state.lastDraw = types;
  save();
}
export function finishSheet(level) {
  const sheet = sheetOn(level);
  if (!sheet.open) return;
  state.sheets[levels[level - 1].key] = { ...sheet, done: sheet.done + 1, open: null };
  logDone('focus'); // saves
}

// ── Settings ───────────────────────────────────────────────────────────────
/* Vocabulary practice can leave levels out. Stored by key, as the levels that are off,
   so that a new level starts switched on. */
export const isPracticeLevelOn = (level) => !state.practiceOff.includes(levels[level - 1]?.key);
export function setPracticeLevel(level, on) {
  const key = levels[level - 1].key;
  state.practiceOff = state.practiceOff.filter((k) => k !== key);
  if (!on) state.practiceOff.push(key);
  save();
}

export const settings = () => state.settings;
export function setSetting(key, value) {
  state.settings[key] = value;
  save();
}

// ── Test tools: move time and progress without waiting for days ─────────────
// No button in the interface. Used by tools/check-saves.mjs and by browser tests.
export const debug = {
  skipDay() { state.skippedDays += 1; save(); },
  /* Marks every item of the current level as learned. */
  learnLevel() {
    for (const word of wordsOfLevel(currentLevel())) {
      state.items[word.id] = {
        ...newRecord(today()), intro: today() - 7, ...state.items[word.id],
        days: daysToLearn(word.level), learned: true, step: 2, due: today() + 7, gradedOn: today(),
      };
    }
    adjustLevel();
    save();
  },
  /* Makes half of the previous level fade, which triggers a step back. */
  forgetPreviousLevel() {
    const previous = wordsOfLevel(currentLevel() - 1).filter(isKnown);
    for (const word of previous.slice(0, Math.ceil(previous.length / 2))) {
      Object.assign(state.items[word.id], { learned: false, days: 1, step: 0, due: today(), gradedOn: null });
    }
    const change = adjustLevel();
    save();
    return change;
  },
};

// ── Backup ─────────────────────────────────────────────────────────────────
export const exportJson = () => JSON.stringify({ app: APP, ...state }, null, 2);

/* Reads a backup file of this or any older format. Returns { state, level },
   or null if the file is not a backup of this site. */
export function parseBackup(text) {
  try {
    const raw = JSON.parse(text);
    if (raw?.app !== APP || !Number.isInteger(raw.format) || raw.format < 1) return null;
    const restored = restore(raw);
    const before = state;
    state = restored; // to read its level with the functions above
    const level = currentLevel();
    state = before;
    return { state: restored, level };
  } catch { return null; }
}
export function replaceState(next) { state = settle(next); save(); }
export function reset() { state = restore({ settings: state.settings }); save(); }
