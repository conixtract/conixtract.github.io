/* The learner's progress, saved in this browser only.

   localStorage is shared with the CV site (same origin), which uses the keys
   'pk-theme' and 'pk-lang'. Everything here lives under one 'lt-' key. */
import { levels, words, sentences, grammar, sentenceUsesOnly } from './content.js';
import {
  dayOf, newRecord, grade, stateOf, SHARE_TO_MOVE_UP, SHARE_TO_STEP_BACK, DAYS_TO_LEARN,
} from './schedule.js';

const KEY = 'lt-progress';
const FORMAT = 2;
export const LAST_LEVEL = levels.length;

const DEFAULT_SETTINGS = {
  content: 'words',     // vocabulary practice: words | sentences
  answer: 'type',       // type | choice
  direction: 'to-es',   // to-es | from-es
  german: 'hide',       // hide | show: German next to the English
  speak: 'off',         // off | on: the learner can speak aloud right now
  listen: 'on',         // on | off: the learner can listen right now
};
const ALLOWED = {
  content: ['words', 'sentences'],
  answer: ['type', 'choice'],
  direction: ['to-es', 'from-es'],
  german: ['hide', 'show'],
  speak: ['off', 'on'],
  listen: ['on', 'off'],
};
const wordIds = new Set(words.map((w) => w.id));
const wordsOfLevel = (level) => words.filter((w) => w.level === level);

/* Builds a valid state from anything, so damaged or older data cannot break the site. */
function sanitize(raw) {
  const count = (n) => (Number.isInteger(n) && n >= 0 ? n : 0);
  const levelOr = (n, fallback) => (Number.isInteger(n) && n >= 1 && n <= LAST_LEVEL ? n : fallback);
  const level = levelOr(raw?.level, 1);
  const state = {
    format: FORMAT,
    level,
    reached: Math.max(level, levelOr(raw?.reached, 1)),
    stepBack: null,
    finished: raw?.finished === true,
    skippedDays: count(raw?.skippedDays),
    settings: { ...DEFAULT_SETTINGS },
    items: {},
    sentences: {},
    missions: {},
  };
  const from = levelOr(raw?.stepBack?.from, 0);
  if (from > level) state.stepBack = { from, manual: raw.stepBack.manual === true };
  for (const key of Object.keys(ALLOWED)) {
    if (ALLOWED[key].includes(raw?.settings?.[key])) state.settings[key] = raw.settings[key];
  }
  for (const [id, r] of Object.entries(raw?.items ?? {})) {
    if (!wordIds.has(id) || !r || typeof r !== 'object') continue;
    state.items[id] = {
      intro: count(r.intro), step: count(r.step), due: count(r.due), days: count(r.days),
      gradedOn: Number.isInteger(r.gradedOn) ? r.gradedOn : null,
      learned: r.learned === true, seen: count(r.seen), right: count(r.right),
    };
  }
  for (const [id, r] of Object.entries(raw?.sentences ?? {})) {
    if (r && typeof r === 'object') state.sentences[id] = { seen: count(r.seen), right: count(r.right) };
  }
  for (const { id } of levels) if (raw?.missions?.[id] === true) state.missions[id] = true;
  return state;
}

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    return sanitize(raw?.format === FORMAT ? raw : null);
  } catch { return sanitize(null); }
}

let state = load();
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
    if (e.key === KEY || e.key === null) { state = load(); callback(); }
  });
}

// ── Time ───────────────────────────────────────────────────────────────────
/* skippedDays only changes through the debug tools, to test the review timing. */
export const skippedDays = () => state.skippedDays;
export const today = () => dayOf(Date.now()) + state.skippedDays;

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

/* A typed or spoken recall into Spanish. Returns what changed, including a level change. */
export function gradeItem(word, correct) {
  if (!isKnown(word)) return { counted: false };
  const result = grade(state.items[word.id], correct, today());
  const levelChange = result.counted ? adjustLevel() : null;
  save();
  return { ...result, levelChange };
}

export function recordSentence(sentence, correct) {
  const r = state.sentences[sentence.id] ?? { seen: 0, right: 0 };
  state.sentences[sentence.id] = { seen: r.seen + 1, right: r.right + (correct ? 1 : 0) };
  save();
}

/* Items whose review is due and that were not yet graded today. */
export const dueItems = () => knownWords().filter((w) => {
  const r = state.items[w.id];
  return r.due <= today() && r.gradedOn !== today();
});
export const newItems = () => (state.stepBack ? [] : wordsOfLevel(state.level).filter((w) => !isKnown(w)));

/* Day of the next review that is not due yet, or null. */
export function nextReviewInDays() {
  const days = knownWords().map((w) => state.items[w.id].due - today()).filter((d) => d > 0);
  return days.length ? Math.min(...days) : null;
}

// ── Levels ─────────────────────────────────────────────────────────────────
export const currentLevel = () => state.level;
export const reachedLevel = () => state.reached;
export const stepBackInfo = () => state.stepBack;
export const isCourseFinished = () => state.finished;

export function levelProgress(level) {
  const all = wordsOfLevel(level);
  const learned = all.filter((w) => state.items[w.id]?.learned).length;
  const met = all.filter(isKnown).length;
  return { total: all.length, met, learned, share: all.length ? learned / all.length : 1 };
}

/* Steps back when an earlier level has faded, and returns when it is solid again.
   Returns { type: 'stepped-back' | 'returned', level } or null. */
function adjustLevel() {
  let change = null;
  if (state.stepBack && !state.stepBack.manual && levelProgress(state.level).share >= SHARE_TO_MOVE_UP) {
    state.level = state.stepBack.from;
    state.stepBack = null;
    change = { type: 'returned', level: state.level };
  }
  for (let level = 1; level < state.level; level++) {
    if (levelProgress(level).share < SHARE_TO_STEP_BACK) {
      state.stepBack = { from: Math.max(state.stepBack?.from ?? 0, state.level), manual: false };
      state.level = level;
      return { type: 'stepped-back', level };
    }
  }
  return change;
}

export const canTakeCheck = () =>
  !state.stepBack && !state.finished && levelProgress(state.level).share >= SHARE_TO_MOVE_UP;

/* The level check was passed: the next level opens. Returns the new level, or null after the last one. */
export function moveUp() {
  if (state.level === LAST_LEVEL) {
    state.finished = true;
    save();
    return null;
  }
  state.level += 1;
  state.reached = Math.max(state.reached, state.level);
  save();
  return state.level;
}

export function stepBackManually() {
  if (state.level === 1) return;
  state.stepBack = { from: Math.max(state.stepBack?.from ?? 0, state.level), manual: true };
  state.level -= 1;
  save();
}
export function returnFromStepBack() {
  if (!state.stepBack) return;
  state.level = state.stepBack.from;
  state.stepBack = null;
  adjustLevel(); // an earlier level that is still weak takes over again
  save();
}

export const isTopicUnlocked = (topic) => topic.level <= state.reached;
export const unlockedTopics = () => grammar.filter(isTopicUnlocked);

export const isMissionDone = (level) => state.missions[level] === true;
export function setMissionDone(level, done) {
  if (done) state.missions[level] = true; else delete state.missions[level];
  save();
}

// ── Settings ───────────────────────────────────────────────────────────────
export const settings = () => state.settings;
export function setSetting(key, value) {
  state.settings[key] = value;
  save();
}

// ── Debug tools, to test the level system without waiting for days ──────────
export const debug = {
  skipDay() { state.skippedDays += 1; save(); },
  /* Marks every item of the current level as learned. */
  learnLevel() {
    for (const word of wordsOfLevel(state.level)) {
      state.items[word.id] = {
        ...newRecord(today()), ...state.items[word.id],
        days: DAYS_TO_LEARN, learned: true, step: 2, due: today() + 7, gradedOn: today(),
      };
    }
    adjustLevel();
    save();
  },
  /* Makes half of the previous level fade, which triggers a step back. */
  forgetPreviousLevel() {
    const previous = wordsOfLevel(state.level - 1);
    for (const word of previous.slice(0, Math.ceil(previous.length / 2))) {
      Object.assign(state.items[word.id], { learned: false, days: 1, step: 0, due: today(), gradedOn: null });
    }
    const change = adjustLevel();
    save();
    return change;
  },
};

// ── Backup ─────────────────────────────────────────────────────────────────
export const exportJson = () => JSON.stringify({ app: 'language-tool', ...state }, null, 2);

/* Returns the state in a backup file, or null if it is not one of ours. */
export function parseBackup(text) {
  try {
    const raw = JSON.parse(text);
    return raw?.app === 'language-tool' && raw.format === FORMAT ? sanitize(raw) : null;
  } catch { return null; }
}
export function replaceState(next) { state = next; save(); }
export function reset() { state = sanitize(null); save(); }
