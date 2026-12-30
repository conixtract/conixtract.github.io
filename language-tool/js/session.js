/* Plans a session of the daily exercises and the level check. No DOM.
   The method behind it is described in ../../CURRICULUM.md. */
import { words, contentOfLevel } from './content.js';
import {
  dueItems, newItems, knownWords, knownSentences, recordOf, stepBackInfo, currentLevel, isLearningFull,
  today, canTakeCheck, isCheckLocked, isEarlyPaused, isDailyLimitReached, nextReviewInDays, isKnown, versionOf,
} from './progress.js';
import {
  shuffle, tilesOf, translationOf, formsOf,
} from './practice.js';
import { tokenize } from './text.js';

export const LIMITS = {
  reviews: 20,        // at most this many reviews per session
  maxDueForNew: 10,   // new items are only offered while no more reviews than this are due
  newItems: 5,
  refresh: 10,        // extra repetitions of a level that needs a refresh
  listen: 3,
  build: 2,
  quick: 5,
  shadow: 3,
  checkRecalls: 6,
  checkOther: 2,      // of each: meaning and build
  passShare: 0.8,
};

/* Items of a level that is being refreshed and that are not due by themselves. */
function refreshItems() {
  if (!stepBackInfo()) return [];
  return knownWords().filter((w) => {
    const r = recordOf(w.id);
    return w.level === currentLevel() && !r.learned && r.due > today() && r.gradedOn !== today();
  }).slice(0, LIMITS.refresh);
}

function freshItems(dueCount) {
  return dueCount <= LIMITS.maxDueForNew ? newItems().slice(0, LIMITS.newItems) : [];
}

/* What the next session would contain. */
export function outlook() {
  const due = dueItems().length;
  return {
    due,
    reviews: Math.min(due, LIMITS.reviews) + refreshItems().length,
    fresh: freshItems(due).length,
    waiting: newItems().length,
    full: isLearningFull(),
    earlyPaused: isEarlyPaused(),
    limitReached: isDailyLimitReached(),
    known: knownWords().length,
    canCheck: canTakeCheck(),
    checkLocked: isCheckLocked(),
    nextReview: nextReviewInDays(),
    stepBack: stepBackInfo(),
  };
}

export function planSession() {
  const refreshed = currentLevel();
  const weakestFirst = (a, b) => {
    const [ra, rb] = [recordOf(a.id), recordOf(b.id)];
    const focus = stepBackInfo() ? (b.level === refreshed) - (a.level === refreshed) : 0;
    return focus || ra.step - rb.step || ra.due - rb.due;
  };
  const due = dueItems().sort(weakestFirst);
  const fresh = freshItems(due.length);
  const steps = [];
  const recall = (item, phase, graded = true) => steps.push({ type: 'recall', phase, item, graded });

  due.slice(0, LIMITS.reviews).forEach((item) => recall(item, 'Review'));
  refreshItems().forEach((item) => recall(item, 'Refresh'));

  // Each new item is shown, recalled shortly after, and once more at the end.
  fresh.forEach((item, i) => {
    steps.push({ type: 'present', phase: 'New', item });
    if (i > 0) recall(fresh[i - 1], 'New');
  });
  if (fresh.length) {
    recall(fresh.at(-1), 'New');
    shuffle(fresh).forEach((item) => recall(item, 'New', false));
  }

  // What these contain is decided when they come up, so that they can use the new items.
  for (let i = 0; i < LIMITS.listen; i++) steps.push({ type: 'listen', phase: 'Listen', dictation: i === LIMITS.listen - 1 });
  for (let i = 0; i < LIMITS.build; i++) steps.push({ type: 'build', phase: 'Build' });
  steps.push({ type: 'fluency', phase: 'Fluency' });
  return steps;
}

// ── Material for listening, building and fluency ───────────────────────────
const meaningOf = (text) => translationOf(text).en;
const unusedFirst = (list, used) => [...shuffle(list.filter((x) => !used.has(x.id))), ...shuffle(list.filter((x) => used.has(x.id)))];

/* A text with three wrong meanings to choose from. */
function meaningTask(targets, pool, used) {
  const chosen = unusedFirst(targets, used)[0];
  if (!chosen) return null;
  const target = versionOf(chosen);
  const options = [target];
  const sameKind = (text) => ('pos' in text) === ('pos' in target); // sentences next to sentences
  for (const other of shuffle(pool).sort((a, b) => sameKind(b) - sameKind(a))) {
    if (options.length === 4) break;
    if (other.id !== target.id && !options.some((o) => meaningOf(o) === meaningOf(other))) options.push(other);
  }
  if (options.length < 4) return null;
  used.add(target.id);
  return { target, options: shuffle(options) };
}

function buildTask(candidates, pool, used) {
  const chosen = unusedFirst(candidates.filter((s) => tilesOf(s.es).length >= 3), used)[0];
  if (!chosen) return null;
  const sentence = versionOf(chosen);
  used.add(sentence.id);
  const own = new Set(tilesOf(sentence.es).map((t) => t.toLowerCase()));
  const notOwn = (t) => !own.has(t.toLowerCase());
  // The form for the other gender is the best wrong tile: cansado next to cansada.
  const ofTwin = tilesOf(sentence.twin?.es ?? '').filter(notOwn).slice(0, 1);
  const others = shuffle([...new Set(pool.flatMap((s) => tilesOf(s.es)))]).filter((t) => notOwn(t) && !ofTwin.includes(t));
  return { sentence, extra: [...ofTwin, ...others].slice(0, 2) };
}

/* Turns a planned step into a concrete exercise, or returns null to skip it.
   used: ids of texts this session has already shown. */
export function resolveStep(step, used, { speaking, listening }) {
  if (!['listen', 'build', 'fluency'].includes(step.type)) return step;
  const known = knownSentences();
  const texts = [...known, ...knownWords()];

  if (step.type === 'listen') {
    if (step.dictation && listening) {
      const chosen = unusedFirst(texts.filter((t) => tokenize(t.es).length <= 5), used)[0];
      if (!chosen) return null;
      const target = versionOf(chosen);
      used.add(target.id);
      // A word with two forms is dictated in one of them: 'el amigo' or 'la amiga'.
      const forms = formsOf(target);
      const form = forms.length > 1 ? forms[Math.floor(Math.random() * forms.length)] : null;
      return { ...step, type: 'dictation', target, form };
    }
    const task = meaningTask(known.length ? known : texts, texts, used);
    return task && { ...step, type: 'meaning', audio: listening, phase: listening ? 'Listen' : 'Read', ...task };
  }
  if (step.type === 'build') {
    const task = buildTask(known, known, used);
    return task && { ...step, ...task, type: speaking ? 'say' : 'build' };
  }
  if (speaking) {
    const chosen = unusedFirst(known, used).slice(0, LIMITS.shadow).map(versionOf);
    return chosen.length ? { ...step, type: 'shadow', sentences: chosen } : null;
  }
  const solid = knownWords().filter((w) => recordOf(w.id).step >= 2);
  return solid.length >= LIMITS.quick ? { ...step, type: 'quick', items: shuffle(solid).slice(0, LIMITS.quick) } : null;
}

// ── Level check ────────────────────────────────────────────────────────────
/* Mixed tasks from the current level. All of them are answered by typing or choosing. */
export function planCheck() {
  const level = currentLevel();
  const own = contentOfLevel(level);
  const known = knownSentences();
  const ownSentences = own.sentences.filter((s) => known.includes(s));
  const used = new Set();
  const steps = shuffle(own.words.filter(isKnown)).slice(0, LIMITS.checkRecalls)
    .map((item) => ({ type: 'recall', phase: 'Check', item, graded: true }));
  for (let i = 0; i < LIMITS.checkOther; i++) {
    const meaning = meaningTask(ownSentences, [...known, ...knownWords()], used);
    if (meaning) steps.push({ type: 'meaning', phase: 'Check', audio: false, ...meaning });
    const build = buildTask(ownSentences, known, used);
    if (build) steps.push({ type: 'build', phase: 'Check', ...build });
  }
  return steps;
}
export const passMark = (total) => Math.ceil(total * LIMITS.passShare);

