/* The exercises of a session. Each one builds its part of the page and calls
   ctx.done(result) when the learner moves on.

   ctx: { speaking, listening, german: { isShown, toggle }, done(result) } */
import { h, icon, fill } from './dom.js';
import {
  es, speakButton, translationPair, wordByWord, ipaLine, toast, plural, thinkFirst, dictionaryLinks,
} from './components.js';
import { speak } from './speech.js';
import {
  checkTyped, spanishOf, spokenOf, tilesOf, isBuiltRight, shuffle,
} from './practice.js';
import { normalizeAnswer, stripAccents } from './text.js';
import { accentClash, isHeardTheSame } from './accents.js';

const SPECIAL_LETTERS = ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ'];

export function say(text) {
  const problem = speak(text);
  if (problem) toast(problem);
}

const taskRow = (ctx, text) => h('div', { class: 'task-row' }, h('p', { class: 'task' }, text), ctx.german.toggle());

/* The button that ends an exercise. It takes the focus, so Enter moves on. */
export function nextButton(label, onclick) {
  return h('button', {
    type: 'button', class: 'button button-primary', 'data-next': true, onclick,
    onkeydown: (e) => { if (e.repeat) e.preventDefault(); }, // a held Enter key must not skip the feedback
  }, label);
}

function verdictLine(correct) {
  return h('p', { class: 'verdict' }, icon(correct ? 'check' : 'cross'), correct ? 'Correct' : 'Not correct');
}

/* Fills the feedback box. result.correct may still change through "Count as correct".
   about: the word or sentence ({ es }) the task was about, linked to the dictionary. */
export function showFeedback(box, result, { body = [], about, allowOverride = false, onNext }) {
  const draw = () => {
    box.className = `feedback ${result.correct ? 'feedback-right' : 'feedback-wrong'}`;
    const next = nextButton('Next', () => onNext(result));
    const override = allowOverride && !result.correct && h('button', {
      type: 'button', class: 'button', onclick: () => { result.correct = true; draw(); },
    }, 'Count as correct');
    fill(box, verdictLine(result.correct), ...body.filter(Boolean), about && dictionaryLinks(about), h('div', { class: 'button-row' }, next, override));
    next.focus({ preventScroll: true });
    box.scrollIntoView({ block: 'nearest' });
  };
  draw();
}

/* The Spanish of a word or sentence with its audio and phonetic spelling. */
const solutionOf = (item) => h('div', { class: 'solution-block' },
  h('p', { class: 'solution' }, es(spanishOf(item)), speakButton(spokenOf(item))),
  ipaLine(item));

/* A text field with the Spanish letters, a Check button and "Show answer". */
export function typedForm({ spanish, onAnswer, onGiveUp }) {
  const input = h('input', {
    type: 'text', class: 'field answer-input', lang: spanish ? 'es' : null, 'aria-label': 'Your answer', 'data-autofocus': true,
    autocomplete: 'off', autocorrect: 'off', autocapitalize: 'none', spellcheck: 'false', enterkeyhint: 'done',
  });
  const insert = (letter) => {
    input.setRangeText(letter, input.selectionStart, input.selectionEnd, 'end');
    input.focus();
  };
  const letters = spanish && h('div', { class: 'letters', role: 'group', 'aria-label': 'Spanish letters' },
    SPECIAL_LETTERS.map((letter) => h('button', {
      type: 'button', class: 'letter', lang: 'es', onclick: () => insert(letter),
      onpointerdown: (e) => e.preventDefault(), // keeps the on-screen keyboard open
    }, letter)));
  const buttons = h('div', { class: 'button-row' },
    h('button', { type: 'submit', class: 'button button-primary' }, 'Check'),
    onGiveUp && h('button', { type: 'button', class: 'button', onclick: () => { lock(); onGiveUp(); } }, 'Show answer'));
  const lock = () => {
    input.readOnly = true;
    buttons.remove();
    if (letters) letters.remove();
  };
  const form = h('form', {
    onsubmit: (e) => {
      e.preventDefault();
      if (input.readOnly) return;
      if (!input.value.trim()) return input.focus();
      lock();
      onAnswer(input.value.trim());
    },
  }, input, letters, buttons);
  return { form, input };
}

const HINTS = {
  accent: 'Watch the accents. This is the exact spelling:',
  article: 'Learn the noun with its article:',
  other: 'Your version is right as well. This is the one here:',
  pronoun: 'Right with and without the pronoun. This is the version here:',
};
/* The line that explains a note of checkTyped. clash: the details for 'accentWord' and 'twin'. */
export function hintLine(note, clash) {
  if (!note) return null;
  if (note === 'accentWord') return h('p', null, 'Only the accent is different, but that makes another word: ', es(clash.token), ` is ${clash.meaning}. Here it has to be:`);
  if (note === 'twin') return h('p', null, `Your sentence fits “${clash.typed.en}”. Asked was “${clash.asked.en}”:`);
  return h('p', null, HINTS[note]);
}

// ── New item ───────────────────────────────────────────────────────────────
function present({ item }, ctx) {
  if (ctx.listening) say(spokenOf(item));
  return h('div', { class: 'exercise' },
    taskRow(ctx, 'New'),
    h('h1', { class: 'prompt', tabindex: '-1' }, es(spanishOf(item)), speakButton(spokenOf(item))),
    ipaLine(item),
    h('p', { class: 'present-meaning' }, translationPair(item)),
    wordByWord(item),
    h('p', null, item.note.en),
    h('div', { class: 'button-row' }, nextButton('Next', () => ctx.done({}))));
}

// ── Recall: from the meaning to the Spanish ────────────────────────────────
/* Speaking mode: say it, reveal the answer, rate yourself. */
function spokenAnswer(ctx, task, prompt, item) {
  const spoken = spokenOf(item);
  const area = h('div', { class: 'answer-area' });
  const reveal = () => {
    if (ctx.listening) say(spoken);
    const yes = nextButton('I said it right', () => ctx.done({ correct: true }));
    fill(area,
      solutionOf(item),
      dictionaryLinks(item),
      h('div', { class: 'button-row' }, yes,
        h('button', { type: 'button', class: 'button', onclick: () => ctx.done({ correct: false }) }, 'Not yet')));
    yes.focus({ preventScroll: true });
  };
  area.append(h('div', { class: 'button-row' },
    h('button', { type: 'button', class: 'button button-primary', 'data-autofocus': true, onclick: reveal }, 'Show answer')));
  return h('div', { class: 'exercise' }, taskRow(ctx, task), prompt, area);
}

function recall({ item }, ctx) {
  const prompt = h('h1', { class: 'prompt', tabindex: '-1' }, translationPair(item));
  if (ctx.speaking) return spokenAnswer(ctx, 'Say it in Spanish, aloud', prompt, item);

  const box = h('div', { class: 'feedback', role: 'status' });
  const finish = ({ correct, note, clash }, typed) => showFeedback(box, { correct }, {
    // After a miss, show how the phrase is built: understanding it helps more than repeating it.
    body: [hintLine(note, clash), solutionOf(item), !correct && wordByWord(item)],
    about: item,
    allowOverride: Boolean(typed),
    onNext: ctx.done,
  });
  const { form } = typedForm({
    spanish: true,
    onAnswer: (value) => finish(checkTyped(item, 'to-es', value), value),
    onGiveUp: () => finish({ correct: false }),
  });
  return h('div', { class: 'exercise' }, taskRow(ctx, 'Type it in Spanish'), prompt, h('div', { class: 'answer-area' }, form), box);
}

// ── Listening or reading: what does it mean? ───────────────────────────────
const listenButton = (text) =>
  h('button', { type: 'button', class: 'button', onclick: () => say(text) }, icon('speaker'), 'Listen again');

function meaning({ target, options, audio }, ctx) {
  const spoken = spokenOf(target);
  if (audio) say(spoken);
  const box = h('div', { class: 'feedback', role: 'status' });
  const buttons = options.map((option) => h('button', {
    type: 'button', class: 'choice',
    onclick: () => {
      buttons.forEach((button, k) => {
        button.disabled = true;
        const mark = (className, iconName, label) => {
          button.classList.add(className);
          button.append(icon(iconName), h('span', { class: 'visually-hidden' }, label));
        };
        if (options[k] === target) mark('choice-right', 'check', '(correct answer)');
        else if (options[k] === option) mark('choice-wrong', 'cross', '(your answer, not correct)');
      });
      showFeedback(box, { correct: option === target }, { body: [solutionOf(target)], about: target, onNext: ctx.done });
    },
  }, translationPair(option)));
  const exercise = h('div', { class: 'exercise' },
    taskRow(ctx, audio ? 'Listen. What does it mean?' : 'What does it mean?'),
    audio
      ? h('div', { class: 'listen-prompt' }, h('h1', { class: 'visually-hidden', tabindex: '-1' }, 'Listening exercise'), listenButton(spoken))
      : [h('h1', { class: 'prompt prompt-sentence', tabindex: '-1' }, es(spanishOf(target))), ipaLine(target)],
    thinkFirst(buttons, () => exercise.querySelector('h1')),
    box);
  return exercise;
}

// ── Listening: type what you hear ──────────────────────────────────────────
/* form: for a word with two forms, the one that is read out. */
function dictation({ target, form: oneForm }, ctx) {
  const heard = oneForm ? { es: oneForm } : target;
  const spoken = spokenOf(heard);
  say(spoken);
  const box = h('div', { class: 'feedback', role: 'status' });
  const finish = (typed) => {
    const [given, wanted] = [normalizeAnswer(typed ?? ''), normalizeAnswer(spoken)];
    const same = stripAccents(given) === stripAccents(wanted);
    const clash = same && !isHeardTheSame(given, wanted) ? accentClash(given, wanted) : null;
    const correct = same && !clash;
    showFeedback(box, { correct }, {
      body: [
        same && given !== wanted && hintLine(clash ? 'accentWord' : 'accent', clash),
        solutionOf(heard),
        h('p', { class: 'muted' }, translationPair(target)),
      ],
      about: target,
      onNext: ctx.done,
    });
  };
  const { form } = typedForm({ spanish: true, onAnswer: finish, onGiveUp: () => finish(null) });
  return h('div', { class: 'exercise' },
    taskRow(ctx, 'Listen and type what you hear'),
    h('div', { class: 'listen-prompt' }, h('h1', { class: 'visually-hidden', tabindex: '-1' }, 'Dictation'), listenButton(spoken)),
    h('div', { class: 'answer-area' }, form),
    box);
}

// ── Building a sentence from tiles ─────────────────────────────────────────
function build({ sentence, extra }, ctx) {
  const box = h('div', { class: 'feedback', role: 'status' });
  const answer = h('div', { class: 'tiles tiles-answer', role: 'group', 'aria-label': 'Your sentence' });
  const bank = h('div', { class: 'tiles', role: 'group', 'aria-label': 'Words to choose from' });
  const check = h('button', { type: 'button', class: 'button button-primary', disabled: true, onclick: () => finish(true) }, 'Check');
  const controls = h('div', { class: 'button-row' }, check,
    h('button', { type: 'button', class: 'button', onclick: () => finish(false) }, 'Show answer'));
  let locked = false;

  const tiles = shuffle([...tilesOf(sentence.es), ...extra]).map((text) => {
    const tile = h('button', {
      type: 'button', class: 'tile', lang: 'es',
      onclick: () => {
        if (locked) return;
        const target = tile.parentElement === bank ? answer : bank;
        // Keep the focus near where the tile was, for keyboard use.
        const neighbour = tile.nextElementSibling ?? tile.previousElementSibling;
        target.append(tile);
        check.disabled = !answer.children.length;
        (neighbour ?? tile).focus({ preventScroll: true });
      },
    }, text);
    return tile;
  });
  bank.append(...tiles);

  function finish(checked) {
    locked = true;
    tiles.forEach((tile) => { tile.disabled = true; });
    controls.remove();
    const built = [...answer.children].map((tile) => tile.textContent).join(' ');
    showFeedback(box, { correct: checked && isBuiltRight(built, sentence) }, {
      body: [solutionOf(sentence)], about: sentence, onNext: ctx.done,
    });
  }

  return h('div', { class: 'exercise' },
    taskRow(ctx, 'Build the sentence'),
    h('h1', { class: 'prompt prompt-sentence', tabindex: '-1' }, translationPair(sentence)),
    answer, bank, controls, box);
}

/* Speaking mode instead of tiles. */
function saySentence({ sentence }, ctx) {
  const prompt = h('h1', { class: 'prompt prompt-sentence', tabindex: '-1' }, translationPair(sentence));
  return spokenAnswer(ctx, 'Say it in Spanish, aloud', prompt, sentence);
}

// ── Fluency: a fast round with items the learner knows well ────────────────
function quick({ items }, ctx) {
  const node = h('div', { class: 'exercise' });
  const missed = [];
  let index = 0;
  let startedAt = 0;

  const intro = () => {
    fill(node,
      taskRow(ctx, 'Quick round'),
      h('h1', { tabindex: '-1' }, `${items.length} items you know well`),
      h('p', null, 'Answer as fast as you can. This round does not change your progress.'),
      h('div', { class: 'button-row' },
        h('button', { type: 'button', class: 'button button-primary', 'data-autofocus': true, onclick: () => { startedAt = Date.now(); ask(); } }, 'Go')));
  };
  const ask = () => {
    const item = items[index];
    const { form, input } = typedForm({
      spanish: true,
      onAnswer: (value) => {
        if (!checkTyped(item, 'to-es', value).correct) missed.push(item);
        index += 1;
        if (index < items.length) ask(); else result();
      },
    });
    fill(node,
      taskRow(ctx, `Quick round, ${index + 1} of ${items.length}`),
      h('h1', { class: 'prompt', tabindex: '-1' }, translationPair(item)),
      h('div', { class: 'answer-area' }, form));
    input.focus();
  };
  const result = () => {
    const seconds = Math.round((Date.now() - startedAt) / 1000);
    const next = nextButton('Next', () => ctx.done({}));
    fill(node,
      taskRow(ctx, 'Quick round'),
      h('h1', { tabindex: '-1' }, `${items.length - missed.length} of ${items.length} in ${plural(seconds, 'second')}`),
      missed.length > 0 && h('ul', { class: 'missed' }, missed.map((item) => h('li', null,
        speakButton(spokenOf(item)),
        h('div', null, h('p', null, es(spanishOf(item))), h('p', { class: 'muted' }, translationPair(item)))))),
      h('div', { class: 'button-row' }, next));
    next.focus({ preventScroll: true });
  };
  intro();
  return node;
}

/* Speaking mode: say each sentence along with the voice. */
function shadow({ sentences }, ctx) {
  const node = h('div', { class: 'exercise' });
  let index = 0;
  const show = () => {
    const sentence = sentences[index];
    const spoken = spokenOf(sentence);
    if (ctx.listening) say(spoken);
    const next = nextButton('Next', () => {
      index += 1;
      if (index < sentences.length) show(); else ctx.done({});
    });
    fill(node,
      taskRow(ctx, ctx.listening ? 'Listen, then say it aloud along with the voice' : 'Read it aloud, twice, the second time faster'),
      h('h1', { class: 'prompt prompt-sentence', tabindex: '-1' }, es(sentence.es)),
      ipaLine(sentence),
      h('p', { class: 'present-meaning' }, translationPair(sentence)),
      h('div', { class: 'button-row' }, next, ctx.listening && listenButton(spoken)));
    next.focus({ preventScroll: true });
  };
  show();
  return node;
}

export const EXERCISES = { present, recall, meaning, dictation, build, say: saySentence, quick, shadow };
