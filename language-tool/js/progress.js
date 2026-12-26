/* The user's progress, saved in this browser only.

   localStorage is shared with the CV site (same origin), which uses the keys
   'pk-theme' and 'pk-lang'. Everything here lives under one 'lt-' key. */
import { levels, words, sentences, grammar, sentenceUsesOnly } from './content.js';

const KEY = 'lt-progress';
const FORMAT = 1;
export const LAST_LEVEL = levels.length;

const DEFAULT_SETTINGS = {
  content: 'words',     // words | sentences
  answer: 'type',       // type | choice
  direction: 'to-es',   // to-es | from-es
  german: 'hide',       // hide | show: German next to the English in practice
};
const ALLOWED = {
  content: ['words', 'sentences'],
  answer: ['type', 'choice'],
  direction: ['to-es', 'from-es'],
  german: ['hide', 'show'],
};

/* Builds a valid state from anything, so damaged or older data cannot break the site. */
function sanitize(raw) {
  const count = (n) => (Number.isInteger(n) && n >= 0 ? n : 0);
  const level = Math.min(Math.max(count(raw?.level), 1), LAST_LEVEL);
  const settings = { ...DEFAULT_SETTINGS };
  for (const key of Object.keys(ALLOWED)) {
    if (ALLOWED[key].includes(raw?.settings?.[key])) settings[key] = raw.settings[key];
  }
  const stats = {};
  for (const kind of ['words', 'sentences']) {
    stats[kind] = {};
    for (const [id, s] of Object.entries(raw?.stats?.[kind] ?? {})) {
      if (!s || typeof s !== 'object') continue;
      stats[kind][id] = {
        seen: count(s.seen), right: count(s.right), typedRight: count(s.typedRight),
        streak: count(s.streak), last: count(s.last),
      };
    }
  }
  return { format: FORMAT, level, settings, stats };
}

function load() {
  try { return sanitize(JSON.parse(localStorage.getItem(KEY))); } catch { return sanitize(null); }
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

// ── Level ──────────────────────────────────────────────────────────────────
export const currentLevel = () => state.level;
export function setLevel(level) {
  state.level = Math.min(Math.max(level, 1), LAST_LEVEL);
  save();
}

/* The single place that decides what counts as learned. For now a word is
   learned as soon as its level is unlocked. Once the daily exercises introduce
   words one by one, only this function has to change. */
export const isKnown = (word) => word.level <= state.level;

export const knownWords = () => words.filter(isKnown);
export const knownSentences = () => sentences.filter((s) => sentenceUsesOnly(s, isKnown));
export const isTopicUnlocked = (topic) => topic.level <= state.level;
export const unlockedTopics = () => grammar.filter(isTopicUnlocked);

// ── Settings ───────────────────────────────────────────────────────────────
export const settings = () => state.settings;
export function setSetting(key, value) {
  state.settings[key] = value;
  save();
}

// ── Practice results ───────────────────────────────────────────────────────
const EMPTY = { seen: 0, right: 0, typedRight: 0, streak: 0, last: 0 };
export const statsOf = (kind, id) => state.stats[kind][id] ?? EMPTY;

/* Saves one answer. Returns a function that replaces the result afterwards. */
export function record(kind, id, correct, answerMode) {
  const before = statsOf(kind, id);
  const apply = (ok) => {
    state.stats[kind][id] = {
      seen: before.seen + 1,
      right: before.right + (ok ? 1 : 0),
      typedRight: before.typedRight + (ok && answerMode === 'type' ? 1 : 0),
      streak: ok ? before.streak + 1 : 0,
      last: Date.now(),
    };
    save();
  };
  apply(correct);
  return apply;
}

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
