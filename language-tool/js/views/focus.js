/* Focused practice: levels → one level with its exercise sheets and its texts → one text
   with its steps → a step. Sheets are written and checked by Claude in a chat, this page
   prepares the prompt. The steps of a text can be answered by typing or on paper. */
import {
  h, icon, fill, choiceGroup,
} from '../dom.js';
import {
  es, langTag, speakButton, backLink, germanControl, checkbox, progressBar, ipaLine, toast, plural,
} from '../components.js';
import { levels } from '../content.js';
import {
  settings, setSetting, workOn, recordStep, startSheet, finishSheet,
} from '../progress.js';
import {
  STEPS, getText, textsOf, stepsDone, wordsToMeet, isTextOpen, wordsToOpen, levelsToShow, workOfLevel, compare, claudePrompt,
} from '../focus.js';
import {
  SHEET_SIZE, typeOf, drawSheet, sheetPrompt, sheetState, wordsToSheet,
} from '../sheets.js';
import {
  say, nextButton, showFeedback, typedForm, hintLine,
} from '../exercises.js';
import { accentClash } from '../accents.js';
import { speakAll, stopSpeaking, canListen } from '../speech.js';

const MAX_LINK = 6000; // longer prompts are not put into the link to Claude

const meaning = (item) => h('span', { class: 'translation-pair' },
  h('span', { lang: 'en' }, langTag('en'), item.en),
  h('span', { lang: 'de', class: 'german' }, langTag('de'), item.de));

const opensAfter = (words) => `opens after ${plural(words, 'more word')} from the daily exercises`;
const levelTitle = (level) => `Level ${level}: ${levels[level - 1].title}`;
const levelAddress = (level) => `#/focus/level-${level}`;

/* The prompt in a box that can be opened, and a function that copies it. */
function promptBox(prompt, copied) {
  const area = h('textarea', { class: 'field prompt-text', readonly: true, rows: 10, 'aria-label': 'Prompt for Claude' }, prompt);
  const details = h('details', null, h('summary', null, 'Show the prompt'), area);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      toast(copied);
    } catch { // no access to the clipboard: let the learner copy by hand
      details.open = true;
      area.focus();
      area.select();
      toast('Copy the prompt from the box.');
    }
  };
  return { details, copy };
}

/* Lets Claude check the answers to a text. answer: null for a page on paper. */
function claudeBlock(prompt, { paper, primary }) {
  const { details, copy } = promptBox(prompt, paper
    ? 'Prompt copied. Paste it into a Claude chat and attach the photo.'
    : 'Prompt copied. Paste it into a Claude chat.');
  const link = `https://claude.ai/new?q=${encodeURIComponent(prompt)}`;
  return h('section', { class: 'claude' },
    h('h2', null, 'Check with Claude'),
    h('p', null, paper
      ? 'Take a photo of your page, paste this prompt into a Claude chat and attach the photo. The prompt explains the exercise, so you do not have to.'
      : 'Paste this prompt into a Claude chat. It contains the exercise and your answer.'),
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
  const page = (title) => {
    setInSession(false);
    stopSpeaking();
    view.title = title;
  };

  // ── List of levels ───────────────────────────────────────────────────────
  function showList() {
    page('Focused practice');
    show(
      h('h1', { tabindex: '-1' }, 'Focused practice'),
      h('p', null, 'Longer tasks for when you have time and quiet: exercise sheets that Claude writes for you, and conversations to listen to.'),
      h('ul', { class: 'topic-list' }, levelsToShow().map((level) => {
        const missing = wordsToOpen(level);
        const title = h('span', { class: 'entry-title' }, missing > 0 && icon('lock'), levelTitle(level));
        if (missing) return h('li', null, h('span', { class: 'entry entry-locked' }, title, h('span', { class: 'entry-note' }, opensAfter(missing))));
        const { sheets, steps, allSteps } = workOfLevel(level);
        return h('li', null, h('a', { class: 'entry', href: levelAddress(level) }, title,
          h('span', { class: 'entry-note' }, `${plural(sheets, 'sheet')} · ${steps} of ${allSteps} listening steps done`)));
      })));
  }

  // ── One level ────────────────────────────────────────────────────────────
  function showLevel(level) {
    page(levelTitle(level));
    const sheets = h('section', { class: 'sheets', 'aria-labelledby': 'sheets-title' });
    drawSheets(sheets, level);
    show(
      h('div', null, backLink('#/focus', 'Focused practice'), h('h1', { tabindex: '-1' }, levelTitle(level))),
      sheets,
      h('section', null,
        h('h2', null, 'Listening'),
        h('p', null, 'Conversations to listen to, write down and translate.'),
        h('ul', { class: 'topic-list' }, textsOf(level).map((text) => {
          const title = h('span', { class: 'entry-title' }, !isTextOpen(text) && icon('lock'), text.title);
          return h('li', null, isTextOpen(text)
            ? h('a', { class: 'entry', href: `#/focus/${text.id}` }, title, h('span', { class: 'entry-note' }, `${stepsDone(text)} of ${STEPS.length} steps done`))
            : h('span', { class: 'entry entry-locked' }, title, h('span', { class: 'entry-note' }, opensAfter(wordsToMeet(text).length))));
        }))));
  }

  /* The part with the exercise sheets. It redraws itself: no sheet yet → a sheet in
     progress, which stays until it is marked as done → the next one. Returns the function that
     copies the prompt of the sheet in progress. */
  function drawSheets(box, level) {
    const { done, open } = sheetState(level);
    const missing = wordsToSheet(level).length;
    const claude = h('a', { class: 'button', href: 'https://claude.ai/', target: '_blank', rel: 'noopener' }, 'Open Claude');
    const count = done > 0 && h('p', { class: 'muted' }, `${plural(done, 'sheet')} done in this level.`);
    const title = h('h2', { id: 'sheets-title' }, 'Exercise sheets');
    const draw = () => {
      startSheet(level, drawSheet(level));
      const copy = drawSheets(box, level);
      box.querySelector('.sheet-done').focus({ preventScroll: true });
      copy();
    };

    if (missing) {
      fill(box, title, h('p', { class: 'muted' }, `A sheet uses all words of the level. It ${opensAfter(missing)}.`));
      return null;
    }
    if (!open) {
      fill(box, title,
        h('p', null, `Claude writes you a new sheet with ${SHEET_SIZE} exercises and checks your answers. Copy the prompt and paste it into a Claude chat. Use the same chat for all your sheets, so that nothing repeats.`),
        h('div', { class: 'button-row' },
          h('button', { type: 'button', class: 'button button-primary sheet-new', onclick: draw }, icon('copy'), 'Copy a new prompt'),
          claude),
        count);
      return null;
    }
    const { details, copy } = promptBox(sheetPrompt(level, open), 'Prompt copied. Paste it into your Claude chat.');
    fill(box, title,
      h('p', null, 'The prompt for this sheet is ready. Paste it into your Claude chat and answer there, typed or with a photo of your page.'),
      h('ol', { class: 'numbered' }, open.map((id) => h('li', null, typeOf(id).title))),
      h('div', { class: 'button-row' },
        h('button', {
          type: 'button', class: 'button button-primary sheet-done',
          onclick: () => {
            finishSheet(level);
            drawSheets(box, level);
            box.querySelector('.sheet-new').focus({ preventScroll: true });
            toast('Sheet done.');
          },
        }, 'Sheet done'),
        h('button', { type: 'button', class: 'button', onclick: copy }, icon('copy'), 'Copy again'),
        claude),
      h('div', { class: 'button-row' },
        h('button', { type: 'button', class: 'button', onclick: draw }, 'Draw other exercises')),
      details,
      count);
    return copy;
  }

  // ── One text ─────────────────────────────────────────────────────────────
  function showText(text) {
    page(text.title);
    const work = workOn(text.id);
    const state = (step) => {
      const done = work.steps[step.id];
      if (!done) return null;
      if (done.mode === 'paper') return 'Done on paper';
      return done.total ? `Done · ${done.right} of ${done.total}` : 'Done';
    };
    show(
      h('div', null,
        backLink(levelAddress(text.level), levelTitle(text.level)),
        h('h1', { tabindex: '-1' }, text.title)),
      h('p', null, meaning(text.intro)),
      choiceGroup({
        legend: 'How do you want to answer?',
        options: [['type', 'Typing'], ['paper', 'On paper']],
        value: settings().focusMode,
        onchange: (mode) => setSetting('focusMode', mode),
      }),
      h('ol', { class: 'step-list' }, STEPS.map((step, i) => h('li', null,
        h('button', { type: 'button', class: 'step', onclick: () => start(text, step.id) },
          h('span', { class: 'step-number' }, work.steps[step.id] ? icon('check') : String(i + 1)),
          h('span', { class: 'step-text' },
            h('span', { class: 'step-title' }, step.title),
            h('span', { class: 'entry-note' }, state(step) ?? step.about)))))),
      // Written in a step that the exercise sheets have replaced. It must not get lost.
      work.writing.trim() && h('details', null, h('summary', null, 'The text you wrote here'),
        h('p', { class: 'es own-text', lang: 'es' }, work.writing)),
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
    if (!canListen()) return show(head(text, stepId), h('p', { class: 'notice' }, 'This device has no Spanish voice, so this step is not possible here.'));
    if (paper()) return onPaper(text, stepId);
    return { dictation, understand }[stepId](text);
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
      h('p', null, 'Listen to the whole conversation and read along. Then hide the text and listen again. Tap a line to hear it on its own.'),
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

  /* Goes through a text line by line: the line is read out, ask(line, next) shows the rest.
     next(missed) goes on, missed: true if the line was not right. */
  function lineByLine(text, stepId, task, ask, after = () => null) {
    const missed = [];
    let index = 0;
    const step = () => {
      const line = text.lines[index];
      say(line.es);
      const next = (wasMissed) => {
        if (wasMissed) missed.push(line);
        index += 1;
        if (index < text.lines.length) step(); else result();
      };
      show(
        head(text, stepId, progressBar(index, text.lines.length, 'Progress')),
        h('p', { class: 'task' }, `Line ${index + 1} of ${text.lines.length}. ${task}`),
        h('div', null, h('button', { type: 'button', class: 'button', onclick: () => say(line.es) }, icon('speaker'), 'Listen again')),
        ask(line, next));
    };
    const result = () => {
      const total = text.lines.length;
      const right = total - missed.length;
      recordStep(text.id, stepId, { mode: 'type', right, total });
      show(
        head(text, stepId),
        h('p', { class: 'facts' }, `${right} of ${total} ${stepId === 'understand' ? 'understood' : 'correct'}`),
        missed.length > 0 && h('section', null, h('h2', null, 'To look at again'),
          h('ul', { class: 'missed' }, missed.map((m) => h('li', null, speakButton(m.es), h('div', null,
            h('p', null, es(m.es)), h('p', { class: 'muted' }, meaning(m))))))),
        h('div', { class: 'button-row' },
          h('button', { type: 'button', class: 'button button-primary', 'data-autofocus': true, onclick: () => showText(text) }, 'Done'),
          h('button', { type: 'button', class: 'button', onclick: () => start(text, stepId) }, 'Again')),
        after());
    };
    step();
  }
  const solution = (line) => [h('p', { class: 'solution' }, es(line.es), speakButton(line.es)), ipaLine(line), h('p', { class: 'muted' }, meaning(line))];

  // ── 2 Dictation ──────────────────────────────────────────────────────────
  function dictation(text) {
    lineByLine(text, 'dictation', 'Write what you hear.', (line, next) => {
      const box = h('div', { class: 'feedback', role: 'status' });
      const answered = (value) => {
        const outcome = value === null ? 'wrong' : compare(value, line.es);
        const clash = outcome === 'wrong' && value ? accentClash(value, line.es) : null;
        showFeedback(box, { correct: outcome !== 'wrong' }, {
          body: [hintLine(outcome === 'accents' ? 'accent' : clash && 'accentWord', clash), ...solution(line)],
          about: line,
          onNext: ({ correct }) => next(!correct),
        });
      };
      return [typedForm({ spanish: true, onAnswer: answered, onGiveUp: () => answered(null) }).form, box];
    });
  }

  // ── 3 Listen and translate ───────────────────────────────────────────────
  /* A translation can be right in many ways, so the learner decides, not the site. */
  function understand(text) {
    const given = [];
    lineByLine(text, 'understand', 'Write what it means, in English or German.', (line, next) => {
      const box = h('div', { role: 'status', class: 'work' });
      const answered = (value) => {
        given.push(value ?? '(nothing)');
        fill(box,
          solution(line),
          h('p', null, 'Did you understand it? Your wording can differ.'),
          h('div', { class: 'button-row' },
            nextButton('I understood it', () => next(false)),
            h('button', { type: 'button', class: 'button', onclick: () => next(true) }, 'Not quite')));
        box.querySelector('.button-primary').focus({ preventScroll: true });
        box.scrollIntoView({ block: 'nearest' });
      };
      return [typedForm({ spanish: false, onAnswer: answered, onGiveUp: () => answered(null) }).form, box];
    }, () => claudeBlock(claudePrompt(text, 'understand', text.lines.map((l, i) => `${i + 1}. ${l.who}: ${given[i]}`).join('\n')), { paper: false }));
  }

  // ── On paper ─────────────────────────────────────────────────────────────
  function onPaper(text, stepId) {
    const note = { dictation: 'Write each line as you hear it.', understand: 'Write what each line means, in English or German.' }[stepId];
    let index = 0;
    const ask = () => {
      const line = text.lines[index];
      const last = index === text.lines.length - 1;
      say(line.es);
      show(
        head(text, stepId, progressBar(index, text.lines.length, 'Progress')),
        h('p', { class: 'notice' }, h('strong', null, 'On paper. '), note),
        h('p', { class: 'task' }, `Line ${index + 1} of ${text.lines.length}`),
        h('div', { class: 'button-row' },
          h('button', { type: 'button', class: 'button', onclick: () => say(line.es) }, icon('speaker'), 'Listen again'),
          h('button', {
            type: 'button', class: 'button button-primary', 'data-autofocus': true,
            onclick: () => { index += 1; if (last) checkPaper(text, stepId); else ask(); },
          }, last ? 'I am done' : 'Next line')));
    };
    ask();
  }

  function checkPaper(text, stepId) {
    stopSpeaking();
    show(
      head(text, stepId),
      claudeBlock(claudePrompt(text, stepId, null), { paper: true, primary: true }),
      h('details', { class: 'solution-box' }, h('summary', null, 'Check it yourself: show the solution'),
        dialogue(text, (line) => [
          h('p', { class: 'line es', lang: 'es' }, line.es),
          stepId === 'understand' && h('p', { class: 'muted' }, meaning(line)),
        ], 'dialogue show-meaning')),
      h('div', { class: 'button-row' },
        h('button', { type: 'button', class: 'button', onclick: () => finish(text, stepId, { mode: 'paper' }) }, 'Mark as done')));
  }

  // ── Which screen ─────────────────────────────────────────────────────────
  /* id: a text, 'level-3', or nothing for the list. */
  function open(id) {
    const text = getText(id);
    if (text && isTextOpen(text)) return showText(text);
    const level = text?.level ?? Number(/^level-(\d+)$/.exec(id ?? '')?.[1]);
    if (levels[level - 1] && wordsToOpen(level) === 0) return showLevel(level);
    return showList();
  }
  open(startId);
  return view;
}
