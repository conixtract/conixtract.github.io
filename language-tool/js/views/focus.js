/* Focused practice: list of texts → one text with its steps → a step.
   Every step can be answered by typing or on paper. Paper answers are checked with
   the solution, or by Claude with a prompt that this page prepares. */
import {
  h, icon, fill, choiceGroup,
} from '../dom.js';
import {
  es, langTag, speakButton, backLink, germanControl, checkbox, progressBar, ipaLine, toast, plural,
} from '../components.js';
import { levels, texts } from '../content.js';
import {
  settings, setSetting, workOn, recordStep, saveWriting,
} from '../progress.js';
import {
  STEPS, getText, stepsOf, stepsDone, wordsToMeet, isTextOpen, textsToShow, compare, compareAny, versionsOf, clashWith,
  gapOf, markMissing, unknownWords, claudePrompt,
} from '../focus.js';
import {
  say, nextButton, showFeedback, typedForm, hintLine,
} from '../exercises.js';
import { speakAll, stopSpeaking, canListen } from '../speech.js';

const LETTERS = ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'];
const MAX_LINK = 6000; // longer prompts are not put into the link to Claude

const meaning = (item) => h('span', { class: 'translation-pair' },
  h('span', { lang: 'en' }, langTag('en'), item.en),
  h('span', { lang: 'de', class: 'german' }, langTag('de'), item.de));

/* For "Translate it": the meaning, and which form is asked for where the English leaves it open. */
const taskMeaning = (line) => [meaning(line), line.hint && h('span', { class: 'muted' }, ` (${line.hint.en})`)];

/* Buttons that type a Spanish letter into the field that was used last. */
function letterBar(fields) {
  let target = fields[0];
  fields.forEach((field) => field.addEventListener('focus', () => { target = field; }));
  return h('div', { class: 'letters', role: 'group', 'aria-label': 'Spanish letters' },
    LETTERS.map((letter) => h('button', {
      type: 'button', class: 'letter', lang: 'es',
      onpointerdown: (e) => e.preventDefault(), // keeps the on-screen keyboard open
      onclick: () => {
        target.setRangeText(letter, target.selectionStart, target.selectionEnd, 'end');
        target.dispatchEvent(new Event('input'));
        target.focus();
      },
    }, letter)));
}

const spanishField = (props) => h('input', {
  type: 'text', class: 'field', lang: 'es', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'none',
  spellcheck: 'false', ...props,
});

const mark = (ok) => h('span', { class: ok ? 'mark mark-right' : 'mark mark-wrong' },
  icon(ok ? 'check' : 'cross'), h('span', { class: 'visually-hidden' }, ok ? 'correct' : 'not correct'));

/* The prompt for Claude with ways to hand it over. answer: null for a page on paper. */
function claudeBlock(prompt, { paper, primary }) {
  const area = h('textarea', { class: 'field prompt-text', readonly: true, rows: 10, 'aria-label': 'Prompt for Claude' }, prompt);
  const details = h('details', null, h('summary', null, 'Show the prompt'), area);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      toast(paper ? 'Prompt copied. Paste it into a new Claude chat and attach the photo.' : 'Prompt copied. Paste it into a new Claude chat.');
    } catch { // no access to the clipboard: let the learner copy by hand
      details.open = true;
      area.focus();
      area.select();
      toast('Copy the prompt from the box.');
    }
  };
  const link = `https://claude.ai/new?q=${encodeURIComponent(prompt)}`;
  return h('section', { class: 'claude' },
    h('h2', null, 'Check with Claude'),
    h('p', null, paper
      ? 'Take a photo of your page. Start a new Claude chat, paste this prompt and attach the photo. The prompt explains the exercise, so you do not have to.'
      : 'Start a new Claude chat and paste this prompt. It contains the exercise and your answer.'),
    h('div', { class: 'button-row' },
      h('button', { type: 'button', class: primary ? 'button button-primary' : 'button', onclick: copy }, icon('copy'), 'Copy the prompt'),
      h('a', { class: 'button', href: link.length <= MAX_LINK ? link : 'https://claude.ai/new', target: '_blank', rel: 'noopener' }, 'Open Claude'),
      navigator.share && h('button', { type: 'button', class: 'button', onclick: () => navigator.share({ text: prompt }).catch(() => {}) }, 'Share')),
    details);
}

export function focusView({ setInSession }, startId) {
  const node = h('div', { class: 'page-narrow practice focus' });
  const german = germanControl(node);
  const view = { title: 'Focused practice', node, update: open };
  const show = (...children) => {
    fill(node, children);
    window.scrollTo(0, 0);
    (node.querySelector('[data-autofocus]') ?? node.querySelector('h1'))?.focus({ preventScroll: true });
  };
  const paper = () => settings().focusMode === 'paper';

  // ── List of texts ────────────────────────────────────────────────────────
  function showList() {
    setInSession(false);
    stopSpeaking();
    view.title = 'Focused practice';
    const shown = textsToShow();
    show(
      h('h1', { tabindex: '-1' }, 'Focused practice'),
      h('p', null, 'Longer tasks for when you have time and quiet. Each level has one text that you work through in steps, by typing or on paper.'),
      h('ul', { class: 'topic-list' }, shown.map((text) => {
        const title = h('span', { class: 'entry-title' }, !isTextOpen(text) && icon('lock'), text.title);
        const level = `Level ${text.level}`;
        if (isTextOpen(text)) {
          return h('li', null, h('a', { class: 'entry', href: `#/focus/${text.id}` }, title,
            h('span', { class: 'entry-note' }, `${level} · ${stepsDone(text)} of ${stepsOf(text).length} steps done`)));
        }
        return h('li', null, h('span', { class: 'entry entry-locked' }, title,
          h('span', { class: 'entry-note' }, `${level} · opens after ${plural(wordsToMeet(text).length, 'more word')} from the daily exercises`)));
      })),
      shown.length === texts.length && shown.every(isTextOpen) && h('p', { class: 'muted' }, 'More texts will follow with the next levels.'));
  }

  // ── One text ─────────────────────────────────────────────────────────────
  function showText(text) {
    setInSession(false);
    stopSpeaking();
    view.title = text.title;
    const work = workOn(text.id);
    const state = (step) => {
      const done = work.steps[step.id];
      if (!done) return null;
      if (done.mode === 'paper') return 'Done on paper';
      return done.total ? `Done · ${done.right} of ${done.total}` : 'Done';
    };
    show(
      h('div', null,
        backLink('#/focus', 'Focused practice'),
        h('h1', { tabindex: '-1' }, text.title),
        h('p', { class: 'muted' }, `Level ${text.level}: ${levels[text.level - 1].title}`)),
      h('p', null, meaning(text.intro)),
      choiceGroup({
        legend: 'How do you want to answer?',
        options: [['type', 'Typing'], ['paper', 'On paper']],
        value: settings().focusMode,
        onchange: (mode) => setSetting('focusMode', mode),
      }),
      h('ol', { class: 'step-list' }, stepsOf(text).map((step, i) => h('li', null,
        h('button', { type: 'button', class: 'step', onclick: () => start(text, step.id) },
          h('span', { class: 'step-number' }, work.steps[step.id] ? icon('check') : String(i + 1)),
          h('span', { class: 'step-text' },
            h('span', { class: 'step-title' }, step.title),
            h('span', { class: 'entry-note' }, state(step) ?? step.about)))))),
      german.toggle());
  }

  /* The top of every step: a way back and the name of the step. */
  const head = (text, stepId, extra) => h('div', null,
    h('button', { type: 'button', class: 'back', onclick: () => showText(text) }, icon('back'), text.title),
    h('h1', { tabindex: '-1' }, STEPS.find((s) => s.id === stepId).title),
    extra);

  function start(text, stepId) {
    setInSession(true);
    if (stepId === 'listen') return listen(text);
    if (paper()) return onPaper(text, stepId);
    return { dictation, gaps, translate, change, write }[stepId](text);
  }
  const finish = (text, stepId, result) => {
    recordStep(text.id, stepId, result);
    showText(text);
  };

  /* The text as a dialogue. content(line, index) builds what stands for each line. */
  const dialogue = (text, content, className = 'dialogue') => h('ol', { class: className },
    text.lines.map((line, i) => h('li', null, h('span', { class: 'who' }, line.who), content(line, i))));

  // ── 1 Listen and read ────────────────────────────────────────────────────
  function listen(text) {
    const list = dialogue(text, (line) => [
      h('p', { class: 'line' }, es(line.es, { class: 'es line-text' }), speakButton(line.es)),
      h('p', { class: 'muted line-meaning' }, meaning(line)),
    ]);
    const play = () => {
      const problem = speakAll(text.lines.map((l) => l.es));
      if (problem) toast(problem);
    };
    show(
      head(text, 'listen'),
      h('p', null, 'Listen to the whole text and read along. Then hide the text and listen again. Tap a line to hear it on its own.'),
      h('div', { class: 'button-row' },
        h('button', { type: 'button', class: 'button button-primary', onclick: play }, icon('speaker'), 'Play all'),
        h('button', { type: 'button', class: 'button', onclick: stopSpeaking }, 'Stop')),
      h('div', { class: 'switches' },
        checkbox('Hide the text', false, (on) => list.classList.toggle('hide-text', on)),
        checkbox('Show English', false, (on) => list.classList.toggle('show-meaning', on)),
        german.toggle()),
      list,
      h('div', { class: 'button-row' },
        h('button', { type: 'button', class: 'button', onclick: () => finish(text, 'listen', { mode: 'type' }) }, 'Done')));
  }

  /* The screen after a typed step. */
  function result(text, stepId, { right, total, missed, extra, again }) {
    recordStep(text.id, stepId, { mode: 'type', right, total });
    show(
      head(text, stepId),
      h('p', { class: 'facts' }, `${right} of ${total} correct`),
      missed?.length > 0 && h('section', null, h('h2', null, 'To look at again'),
        h('ul', { class: 'missed' }, missed.map((m) => h('li', null, speakButton(m.es), h('div', null,
          h('p', null, es(m.es)), h('p', { class: 'muted' }, meaning(m))))))),
      extra,
      h('div', { class: 'button-row' },
        h('button', { type: 'button', class: 'button button-primary', 'data-autofocus': true, onclick: () => showText(text) }, 'Done'),
        h('button', { type: 'button', class: 'button', onclick: again }, 'Again')));
  }

  // ── 2 Dictation ──────────────────────────────────────────────────────────
  function dictation(text) {
    if (!canListen()) {
      return show(head(text, 'dictation'), h('p', { class: 'notice' }, 'This device has no Spanish voice, so a dictation is not possible here.'));
    }
    const missed = [];
    let index = 0;
    const ask = () => {
      const line = text.lines[index];
      say(line.es);
      const box = h('div', { class: 'feedback', role: 'status' });
      const answered = (value) => {
        const outcome = value === null ? 'wrong' : compare(value, line.es, { exact: true });
        const clash = outcome === 'wrong' && value ? clashWith(value, [line.es]) : null;
        if (outcome === 'wrong') missed.push(line);
        showFeedback(box, { correct: outcome !== 'wrong' }, {
          body: [
            hintLine(outcome === 'accents' ? 'accent' : clash && 'accentWord', clash),
            h('p', { class: 'solution' }, es(line.es), speakButton(line.es)), ipaLine(line),
            h('p', { class: 'muted' }, meaning(line)),
          ],
          about: line,
          onNext: () => {
            index += 1;
            if (index < text.lines.length) return ask();
            return result(text, 'dictation', { right: text.lines.length - missed.length, total: text.lines.length, missed, again: () => dictation(text) });
          },
        });
      };
      const { form } = typedForm({ spanish: true, onAnswer: answered, onGiveUp: () => answered(null) });
      show(
        head(text, 'dictation', progressBar(index, text.lines.length, 'Progress')),
        h('p', { class: 'task' }, `Line ${index + 1} of ${text.lines.length}. Write what you hear.`),
        h('div', null, h('button', { type: 'button', class: 'button', onclick: () => say(line.es) }, icon('speaker'), 'Listen again')),
        form, box);
    };
    ask();
  }

  // ── 3 Fill the gaps ──────────────────────────────────────────────────────
  function gaps(text) {
    const fields = text.lines.map((line, i) => spanishField({
      class: 'field gap', size: line.gap.length + 2, 'aria-label': `Missing word in line ${i + 1}`,
    }));
    const check = (e) => {
      e.preventDefault();
      let right = 0;
      const missed = [];
      text.lines.forEach((line, i) => {
        const ok = compare(fields[i].value, line.gap, { exact: true }) !== 'wrong';
        if (ok) right += 1; else missed.push(line);
        const given = fields[i].value.trim();
        fields[i].replaceWith(h('span', { class: 'gap-result' },
          !ok && given && h('s', null, given), h('strong', null, line.gap), mark(ok)));
      });
      form.querySelector('.form-end').remove();
      fill(summary,
        h('p', { class: 'facts' }, `${right} of ${text.lines.length} correct`),
        h('div', { class: 'button-row' },
          h('button', { type: 'button', class: 'button button-primary', onclick: () => finish(text, 'gaps', { mode: 'type', right, total: text.lines.length }) }, 'Done'),
          h('button', { type: 'button', class: 'button', onclick: () => gaps(text) }, 'Again')));
      summary.querySelector('button').focus({ preventScroll: true });
      summary.scrollIntoView({ block: 'nearest' });
    };
    const summary = h('div', { role: 'status', class: 'summary' });
    const form = h('form', { class: 'work', onsubmit: check },
      dialogue(text, (line, i) => {
        const { before, after } = gapOf(line);
        return [h('p', { class: 'line es', lang: 'es' }, before, fields[i], after), h('p', { class: 'muted' }, meaning(line))];
      }, 'dialogue show-meaning'),
      h('div', { class: 'form-end' }, letterBar(fields),
        h('div', { class: 'button-row' }, h('button', { type: 'submit', class: 'button button-primary' }, 'Check'))));
    show(head(text, 'gaps'), h('p', null, 'One word is missing in each line. Type it in.'), form, summary);
  }

  // ── 4 Translate it ───────────────────────────────────────────────────────
  function translate(text) {
    const fields = text.lines.map((line, i) => spanishField({ 'aria-label': `Line ${i + 1} in Spanish` }));
    const summary = h('div', { class: 'summary' });
    const check = (e) => {
      e.preventDefault();
      const outcomes = text.lines.map((line, i) => compareAny(fields[i].value, versionsOf(line)) !== 'wrong');
      const count = h('p', { class: 'facts', role: 'status' });
      const updateCount = () => { count.textContent = `${outcomes.filter(Boolean).length} of ${outcomes.length} correct`; };
      text.lines.forEach((line, i) => {
        const given = fields[i].value.trim();
        const verdict = h('span');
        const drawVerdict = () => fill(verdict, mark(outcomes[i]));
        drawVerdict();
        const accept = !outcomes[i] && given && h('button', {
          type: 'button', class: 'button button-small',
          onclick: () => { outcomes[i] = true; drawVerdict(); updateCount(); accept.remove(); },
        }, 'Count as correct');
        fields[i].replaceWith(h('div', { class: 'checked' },
          h('p', { class: 'es', lang: 'es' }, given || '–', verdict),
          !outcomes[i] && h('p', { class: 'model', lang: 'es' }, h('span', { class: 'lang-tag', lang: 'en' }, 'ORIGINAL'),
            markMissing(line.es, given).map((piece) => (piece.missing ? h('u', null, piece.text) : piece.text))),
          accept));
      });
      form.querySelector('.form-end').remove();
      updateCount();
      const answer = text.lines.map((line, i) => `${i + 1}. ${line.who}: ${fields[i].value.trim() || '(nothing)'}`).join('\n');
      fill(summary,
        count,
        h('p', null, 'Underlined words of the original are missing in your line. A different wording can still be right: count those yourself, or let Claude check them.'),
        claudeBlock(claudePrompt(text, 'translate', answer), { paper: false }),
        h('div', { class: 'button-row' },
          h('button', {
            type: 'button', class: 'button button-primary',
            onclick: () => finish(text, 'translate', { mode: 'type', right: outcomes.filter(Boolean).length, total: outcomes.length }),
          }, 'Done'),
          h('button', { type: 'button', class: 'button', onclick: () => translate(text) }, 'Again')));
      summary.scrollIntoView({ block: 'nearest' });
    };
    const form = h('form', { class: 'work', onsubmit: check },
      dialogue(text, (line, i) => [h('p', { class: 'line' }, taskMeaning(line)), fields[i]], 'dialogue show-meaning translate'),
      h('div', { class: 'form-end' }, letterBar(fields),
        h('div', { class: 'button-row' }, h('button', { type: 'submit', class: 'button button-primary' }, 'Check'))));
    show(head(text, 'translate'), h('p', null, 'Write each line in Spanish.'), form, summary);
  }

  // ── 5 Change it ──────────────────────────────────────────────────────────
  function change(text) {
    const missed = [];
    let index = 0;
    const ask = () => {
      const item = text.changes[index];
      const box = h('div', { class: 'feedback', role: 'status' });
      const answered = (value) => {
        const outcome = value === null ? 'wrong' : compareAny(value, item.to);
        const clash = outcome === 'wrong' && value ? clashWith(value, item.to) : null;
        showFeedback(box, { correct: outcome !== 'wrong' }, {
          body: [
            hintLine(outcome === 'accents' ? 'accent' : clash && 'accentWord', clash),
            h('p', { class: 'solution' }, es(item.to[0]), speakButton(item.to[0])), ipaLine({ es: item.to[0] }),
            item.to.length > 1 && h('p', { class: 'muted' }, 'Also right: ', es(item.to.slice(1).join(' · '))),
          ],
          about: { es: item.to[0] },
          allowOverride: value !== null,
          onNext: ({ correct }) => {
            if (!correct) missed.push({ es: item.to[0], en: item.task.en, de: item.task.de });
            index += 1;
            if (index < text.changes.length) return ask();
            return result(text, 'change', { right: text.changes.length - missed.length, total: text.changes.length, missed, again: () => change(text) });
          },
        });
      };
      const { form } = typedForm({ spanish: true, onAnswer: answered, onGiveUp: () => answered(null) });
      show(
        head(text, 'change', progressBar(index, text.changes.length, 'Progress')),
        h('p', { class: 'task-change' }, meaning(item.task)),
        h('p', { class: 'prompt prompt-sentence' }, es(item.from), speakButton(item.from)),
        form, box);
    };
    ask();
  }

  // ── 6 Your version ───────────────────────────────────────────────────────
  const writingTask = (text) => [
    h('p', null, meaning(text.writing.prompt)),
    h('ul', { class: 'points' }, text.writing.points.map((point) => h('li', null, meaning(point)))),
  ];
  const example = (text) => h('section', null,
    h('h2', null, 'An example'),
    h('p', { class: 'es own-text', lang: 'es' }, text.writing.model, speakButton(text.writing.model)),
    h('p', { class: 'muted' }, 'One way to do it. Your text can be quite different and still be right.'));
  const checklist = (text) => h('section', null,
    h('h2', null, 'Checklist'),
    h('div', { class: 'checklist' }, text.writing.checklist.map((point) => checkbox(meaning(point), false, () => {}))));

  function write(text) {
    const area = h('textarea', {
      class: 'field own-text', lang: 'es', rows: 7, 'aria-label': 'Your text', 'data-autofocus': true,
      autocomplete: 'off', autocapitalize: 'sentences', spellcheck: 'false',
      oninput: () => saveWriting(text.id, area.value),
    }, workOn(text.id).writing);
    show(
      head(text, 'write'),
      writingTask(text),
      area, letterBar([area]),
      h('p', { class: 'muted' }, 'Your text is saved as you type.'),
      h('div', { class: 'button-row' },
        h('button', {
          type: 'button', class: 'button button-primary',
          onclick: () => (area.value.trim() ? review(text, area.value.trim()) : area.focus()),
        }, 'I am done')));
  }

  function review(text, written) {
    const unknown = unknownWords(written);
    show(
      head(text, 'write'),
      h('section', null, h('h2', null, 'Your text'), h('p', { class: 'es own-text', lang: 'es' }, written),
        unknown.length > 0 && h('p', { class: 'muted' }, 'The course does not know these words: ',
          es(unknown.join(', ')), '. Check their spelling. They can also be right and simply not part of the course yet.')),
      claudeBlock(claudePrompt(text, 'write', written), { paper: false, primary: true }),
      example(text),
      checklist(text),
      h('div', { class: 'button-row' },
        h('button', { type: 'button', class: 'button', onclick: () => finish(text, 'write', { mode: 'type' }) }, 'Mark as done'),
        h('button', { type: 'button', class: 'button', onclick: () => write(text) }, 'Change my text')));
  }

  // ── On paper ─────────────────────────────────────────────────────────────
  const numbered = (items, content) => h('ol', { class: 'numbered' }, items.map((item, i) => h('li', null, content(item, i))));

  function onPaper(text, stepId) {
    const done = () => checkPaper(text, stepId);
    const doneButton = h('div', { class: 'button-row' },
      h('button', { type: 'button', class: 'button button-primary', onclick: done }, 'I am done'));
    const note = h('p', { class: 'notice' }, h('strong', null, 'On paper. '), {
      dictation: 'Write each line as you hear it.',
      gaps: 'Write out the complete lines, with the missing word.',
      translate: 'Write the whole text in Spanish.',
      change: 'Write the changed sentences.',
      write: 'Write your text.',
    }[stepId]);

    if (stepId === 'dictation') {
      if (!canListen()) return show(head(text, 'dictation'), h('p', { class: 'notice' }, 'This device has no Spanish voice, so a dictation is not possible here.'));
      let index = 0;
      const ask = () => {
        const line = text.lines[index];
        say(line.es);
        const last = index === text.lines.length - 1;
        show(
          head(text, 'dictation', progressBar(index, text.lines.length, 'Progress')),
          note,
          h('p', { class: 'task' }, `Line ${index + 1} of ${text.lines.length}`),
          h('div', { class: 'button-row' },
            h('button', { type: 'button', class: 'button', onclick: () => say(line.es) }, icon('speaker'), 'Listen again'),
            h('button', {
              type: 'button', class: 'button button-primary', 'data-autofocus': true,
              onclick: () => { index += 1; if (last) done(); else ask(); },
            }, last ? 'I am done' : 'Next line')));
      };
      return ask();
    }
    const material = {
      gaps: () => dialogue(text, (line) => {
        const { before, after } = gapOf(line);
        return [h('p', { class: 'line es', lang: 'es' }, before, h('span', { class: 'blank' }, '_____'), after), h('p', { class: 'muted' }, meaning(line))];
      }, 'dialogue show-meaning'),
      translate: () => dialogue(text, (line) => h('p', { class: 'line' }, taskMeaning(line)), 'dialogue show-meaning translate'),
      change: () => numbered(text.changes, (item) => [h('p', { class: 'es', lang: 'es' }, item.from), h('p', { class: 'muted' }, meaning(item.task))]),
      write: () => writingTask(text),
    }[stepId]();
    return show(head(text, stepId), note, material, doneButton);
  }

  function checkPaper(text, stepId) {
    stopSpeaking();
    const solution = {
      dictation: () => dialogue(text, (line) => h('p', { class: 'line es', lang: 'es' }, line.es)),
      gaps: () => dialogue(text, (line) => {
        const { before, word, after } = gapOf(line);
        return h('p', { class: 'line es', lang: 'es' }, before, h('strong', null, word), after);
      }),
      translate: () => dialogue(text, (line) => h('p', { class: 'line es', lang: 'es' }, line.es)),
      change: () => numbered(text.changes, (item) => h('p', { class: 'es', lang: 'es' }, item.to.join(' · '))),
      write: () => [example(text), checklist(text)],
    }[stepId]();
    show(
      head(text, stepId),
      claudeBlock(claudePrompt(text, stepId, null), { paper: true, primary: true }),
      stepId === 'write'
        ? solution
        : h('details', { class: 'solution-box' }, h('summary', null, 'Check it yourself: show the solution'), solution),
      h('div', { class: 'button-row' },
        h('button', { type: 'button', class: 'button', onclick: () => finish(text, stepId, { mode: 'paper' }) }, 'Mark as done')));
  }

  // ── Which screen ─────────────────────────────────────────────────────────
  function open(id) {
    const text = getText(id);
    if (text && isTextOpen(text)) showText(text); else showList();
  }
  open(startId);
  return view;
}
