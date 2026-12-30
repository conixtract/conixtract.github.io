/* Daily exercises: start screen → session → summary, and the level check.
   A session does not belong to a calendar day. Do as many as you like. */
import { h, fill, icon } from '../dom.js';
import {
  es, speakButton, translationPair, germanControl, checkbox, progressBar, toast, plural,
} from '../components.js';
import { levels } from '../content.js';
import {
  settings, setSetting, introduce, gradeItem, recordSentence, currentLevel, levelProgress, moveUp,
  stepBackInfo, isCourseFinished, earlyLevel, failCheck, metToday, noteVersion, logDone,
} from '../progress.js';
import {
  outlook, planSession, planCheck, resolveStep, passMark, LIMITS,
} from '../session.js';
import { EXERCISES } from '../exercises.js';
import { canListen } from '../speech.js';
import { MAX_LEARNING } from '../schedule.js';
import { spanishOf, spokenOf } from '../practice.js';

const REPEATS_OF_A_MISS = 2;
const STEPS_BEFORE_REPEAT = 3;

export const inDays = (n) => (n === 1 ? 'tomorrow' : `in ${n} days`);

export function levelNotice() {
  const back = stepBackInfo();
  if (!back) return null;
  return h('p', { class: 'notice' },
    h('strong', null, `Level ${currentLevel()} needs a refresh. `),
    back.manual
      ? `You stepped back yourself. Return to level ${back.from} in the settings whenever you like.`
      : `New words are paused. Level ${back.from} opens again once this one is solid.`);
}

const CHECK_TOMORROW = 'The level check was not passed today. You can take it again tomorrow.';

/* The level whose words can already be met, with how far that has got. */
export function earlyLevelNote() {
  const early = earlyLevel();
  if (!early) return null;
  const p = levelProgress(early);
  return h('p', { class: 'muted' }, `Level ${early} is open early: ${p.met} of ${p.total} met. It counts once level ${early - 1} is passed.`);
}

export function levelProgressBlock(level = currentLevel()) {
  const p = levelProgress(level);
  return h('div', { class: 'level-progress' },
    progressBar(p.learned, p.total, `Learned in level ${level}`),
    h('p', { class: 'muted' }, `${p.learned} of ${p.total} learned`, p.met < p.total && `, ${p.total - p.met} still new`));
}

const missedList = (items, onOpen) => items.length > 0 && h('section', null,
  h('h2', { class: 'result-head result-wrong' }, icon('cross'), `To repeat (${items.length})`),
  h('ul', { class: 'missed' }, items.map((item) => h('li', null,
    speakButton(spokenOf(item)),
    h('div', null,
      h('p', null, h('a', { href: `#/dictionary/${item.id}`, onclick: onOpen }, es(spanishOf(item)))),
      h('p', { class: 'muted' }, translationPair(item)))))));

/* A compact list of items, each linked to its dictionary entry.
   onOpen: called when a link is followed. */
const itemList = (title, items, mark, onOpen) => items.length > 0 && h('section', null,
  h('h2', { class: mark ? 'result-head result-right' : 'result-head' }, mark && icon(mark), `${title} (${items.length})`),
  h('ul', { class: 'item-list' }, items.map((item) => h('li', null,
    h('a', { href: `#/dictionary/${item.id}`, onclick: onOpen }, es(spanishOf(item))),
    h('span', { class: 'muted' }, translationPair(item))))));

export function dailyView({ setInSession }) {
  const node = h('div', { class: 'page-narrow practice session' });
  const german = germanControl(node);
  const show = (...children) => {
    fill(node, children);
    window.scrollTo(0, 0);
  };
  const levelTitle = (id) => `Level ${id}: ${levels[id - 1].title}`;

  // ── Start ────────────────────────────────────────────────────────────────
  /* refocus: a selector for the control that keeps the focus when the page is drawn again. */
  function showStart({ refocus = null } = {}) {
    setInSession(false);
    const o = outlook();
    const early = earlyLevel();
    const parts = [o.reviews && plural(o.reviews, 'review'), o.fresh && plural(o.fresh, 'new item')].filter(Boolean);
    const plan = [];
    if (o.known === 0) plan.push(`Your first session introduces ${plural(o.fresh, 'new item')}.`);
    else if (parts.length) plan.push(`This session: ${parts.join(' and ')}, then listening and building.`);
    else {
      plan.push('Nothing is due right now.');
      if (o.nextReview) plan.push(`The next review is ${inDays(o.nextReview)}.`);
      plan.push('You can still do a round of listening and building.');
    }
    if (o.waiting > 0 && o.fresh === 0 && !o.stepBack) plan.push('New items come back once fewer reviews are due.');
    if (o.earlyPaused && !o.full && !o.limitReached) plan.push(`New words from level ${early} are switched off.`);
    if (o.full) plan.push(`No new items for now: ${MAX_LEARNING} are still settling. They become learned over the next days.`);

    const startSession = () => run(planSession(), 'session');
    show(
      h('h1', { tabindex: '-1' }, 'Daily exercises'),
      levelNotice(),
      h('section', null, h('h2', null, levelTitle(currentLevel())), levelProgressBlock(), earlyLevelNote(),
        // The learner decides before each session whether the next level's words come in already.
        early && h('label', { class: 'check' },
          h('input', {
            type: 'checkbox', 'data-early': '', checked: settings().early !== 'off',
            onchange: (e) => { setSetting('early', e.target.checked ? 'on' : 'off'); showStart({ refocus: '[data-early]' }); },
          }),
          `Meet new words from level ${early}`)),
      h('p', null, plan.join(' ')),
      o.limitReached && h('p', null, `No more new words today: you have met ${metToday()}, and your daily limit is ${settings().perDay}. `,
        h('a', { href: '#/settings' }, 'Change the limit')),
      h('fieldset', { class: 'switches' },
        h('legend', null, 'Right now'),
        checkbox('I can speak aloud', settings().speak === 'on', (on) => setSetting('speak', on ? 'on' : 'off')),
        checkbox('I can listen', settings().listen === 'on', (on) => setSetting('listen', on ? 'on' : 'off')),
        german.toggle()),
      o.checkLocked && h('section', { class: 'check-offer' },
        h('h2', null, 'Level check'),
        h('p', null, CHECK_TOMORROW)),
      o.canCheck && h('section', { class: 'check-offer' },
        h('h2', null, 'Level check'),
        h('p', null, `You have learned enough of level ${currentLevel()}. Pass a short check to move up.`),
        h('button', { type: 'button', class: 'button button-primary button-wide', onclick: () => run(planCheck(), 'check') }, 'Take the level check')),
      isCourseFinished() && h('p', { class: 'notice' }, 'You have completed every level that exists so far. More will follow.'),
      h('button', { type: 'button', class: o.canCheck ? 'button button-wide' : 'button button-primary button-wide', onclick: startSession },
        'Start session'));    if (refocus) node.querySelector(refocus)?.focus({ preventScroll: true });
  }

  // ── Session and level check ──────────────────────────────────────────────
  function run(steps, kind) {
    const mode = {
      speaking: kind === 'session' && settings().speak === 'on',
      listening: settings().listen === 'on' && canListen(),
    };
    const used = new Set();
    const repeats = new Map();
    const stats = {
      reviewed: 0, right: 0, fresh: 0, learned: 0, tasks: 0, tasksRight: 0, change: null,
      missed: new Set(), recalled: new Set(), met: [], // the items behind the numbers, for the summary
    };
    let index = 0;
    setInSession(true);
    advance();

    function advance() {
      for (; index < steps.length; index++) {
        const step = resolveStep(steps[index], used, mode);
        if (step) return showStep(step);
      }
      setInSession(false);
      if (kind === 'check') return showCheckResult(stats);
      if (stats.tasks || stats.fresh) logDone('daily');
      showSummary(stats);
    }

    function showStep(step) {
      const done = (result) => { record(step, result); index += 1; advance(); };
      const exercise = EXERCISES[step.type](step, { ...mode, german, done });
      show(
        h('div', { class: 'session-bar' },
          h('button', { type: 'button', class: 'button button-quiet', onclick: () => showStart() }, 'Stop'),
          progressBar(index, steps.length, 'Progress'),
          h('span', { class: 'muted' }, step.phase)),
        exercise);
      (node.querySelector('[data-autofocus]') ?? node.querySelector('[data-next]') ?? node.querySelector('h1'))
        ?.focus({ preventScroll: true });
    }

    function record(step, { correct }) {
      const tally = () => { stats.tasks += 1; if (correct) stats.tasksRight += 1; };
      if (step.type === 'present') {
        introduce(step.item);
        stats.fresh += 1;
        stats.met.push(step.item);
      } else if (step.type === 'recall') {
        tally();
        if (step.graded) {
          const graded = gradeItem(step.item, correct);
          if (graded.counted) {
            stats.reviewed += 1;
            if (correct) stats.right += 1;
            if (graded.becameLearned) stats.learned += 1;
            if (graded.levelChange) stats.change = graded.levelChange;
          }
        }
        if (correct && !stats.missed.has(step.item)) stats.recalled.add(step.item); // right at the first attempt
        if (!correct) {
          stats.recalled.delete(step.item);
          stats.missed.add(step.item);
          const count = repeats.get(step.item.id) ?? 0;
          if (kind === 'session' && count < REPEATS_OF_A_MISS) { // ask again a little later
            repeats.set(step.item.id, count + 1);
            const at = Math.min(index + 1 + STEPS_BEFORE_REPEAT, steps.length);
            steps.splice(at, 0, { type: 'recall', phase: step.phase, item: step.item, graded: false });
          }
        }
      } else if (step.target || step.sentence) {
        tally();
        const text = step.target ?? step.sentence;
        if ('pos' in text) noteVersion(text, correct); else recordSentence(text, correct);
      }
    }
  }

  // ── Results ──────────────────────────────────────────────────────────────
  function changeNotice(change) {
    if (!change) return null;
    return h('p', { class: 'notice' }, change.type === 'returned'
      ? [h('strong', null, `Level ${change.level} is open again. `), 'The earlier level is solid.']
      : [h('strong', null, `Level ${change.level} needs a refresh. `), 'Too much of it has faded, so new words are paused until it is solid again.']);
  }

  function showSummary(stats) {
    // Looking a word up from the lists must not lose this page, so it is kept like a running session.
    const keepForLookup = () => setInSession(true);
    const o = outlook();
    const more = o.reviews > 0 || o.fresh > 0;
    const facts = [
      stats.reviewed > 0 && `${stats.right} of ${stats.reviewed} recalled correctly`,
      stats.fresh > 0 && `${plural(stats.fresh, 'new item')} met`,
      stats.learned > 0 && `${plural(stats.learned, 'item')} now learned`,
    ].filter(Boolean);
    const waiting = [];
    if (o.canCheck) waiting.push(`Level ${currentLevel()} is ready for its check.`);
    else if (o.checkLocked) waiting.push(CHECK_TOMORROW);
    else if (more) waiting.push('More is waiting whenever you like.');
    else if (o.nextReview) waiting.push(`The next review is ${inDays(o.nextReview)}.`);

    show(
      h('h1', { tabindex: '-1' }, stats.tasks || stats.fresh ? 'Session done' : 'Nothing to practise yet'),
      facts.length > 0 && h('ul', { class: 'facts' }, facts.map((fact) => h('li', null, fact))),
      changeNotice(stats.change),
      h('section', null, h('h2', null, levelTitle(currentLevel())), levelProgressBlock()),
      waiting.length > 0 && h('p', null, waiting.join(' ')),
      h('div', { class: 'button-row' },
        o.canCheck && h('button', { type: 'button', class: 'button button-primary', onclick: () => run(planCheck(), 'check') }, 'Take the level check'),
        h('button', { type: 'button', class: !o.canCheck && more ? 'button button-primary' : 'button', onclick: () => run(planSession(), 'session') },
          more ? 'Another session' : 'Extra practice'),
        h('a', { href: '#/', class: !o.canCheck && !more ? 'button button-primary' : 'button', onclick: () => setInSession(false) }, 'Back to home')),
      // What the numbers above are made of. Below the buttons, so that the next session stays one tap away.
      missedList([...stats.missed], keepForLookup),
      itemList('Recalled correctly', [...stats.recalled], 'check', keepForLookup),
      itemList('New in this session', stats.met, null, keepForLookup));
    node.querySelector('h1').focus({ preventScroll: true });
  }

  function showCheckResult(stats) {
    const needed = passMark(stats.tasks);
    const passed = stats.tasks > 0 && stats.tasksRight >= needed;
    const finishedLevel = currentLevel();
    const next = passed ? moveUp() : null;
    if (!passed) failCheck();
    show(
      h('h1', { tabindex: '-1' }, passed ? 'Level check passed' : 'Not yet'),
      h('p', null, `${stats.tasksRight} of ${stats.tasks} correct. You need ${needed}.`),
      passed && h('p', { class: 'notice' }, next
        ? [h('strong', null, `${levelTitle(next)} is open. `), `Try level ${finishedLevel} for real: ${levels[finishedLevel - 1].mission}`]
        : 'You have completed every level that exists so far. More will follow.'),
      !passed && h('p', null, 'Practise a little more. You can take the check again tomorrow.'),
      !passed && missedList([...stats.missed]),
      h('div', { class: 'button-row' },
        h('button', { type: 'button', class: 'button button-primary', onclick: () => showStart() }, passed ? 'Continue' : 'Back')));
    node.querySelector('h1').focus({ preventScroll: true });
    if (passed && next) toast(`${levelTitle(next)} is open.`);
  }

  showStart();
  return { title: 'Daily exercises', node };
}
