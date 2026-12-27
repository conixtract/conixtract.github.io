/* Vocabulary practice: setup → questions → result. */
import {
  h, icon, fill, choiceGroup,
} from '../dom.js';
import {
  es, speakButton, translationPair, ipaLine, germanControl, progressBar, toast, plural,
} from '../components.js';
import {
  knownWords, knownSentences, settings, setSetting, recordOf, gradeItem, recordSentence,
} from '../progress.js';
import {
  SESSION_LENGTH, pickItems, buildChoices, checkTyped, spanishOf, spokenOf,
} from '../practice.js';

const SPECIAL_LETTERS = ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ'];
const poolOf = (content) => (content === 'words' ? knownWords() : knownSentences());

export function practiceView({ setInSession }) {
  const node = h('div', { class: 'page-narrow practice' });
  const show = (...children) => {
    fill(node, children);
    window.scrollTo(0, 0);
  };

  const { isShown: germanShown, toggle: germanToggle } = germanControl(node);

  // ── Setup ────────────────────────────────────────────────────────────────
  function showSetup() {
    setInSession(false);
    if (knownWords().length === 0) {
      return show(
        h('h1', { tabindex: '-1' }, 'Vocabulary practice'),
        h('p', null, 'There is nothing to practise yet. The daily exercises introduce your first words.'),
        h('p', null, h('a', { href: '#/daily', class: 'button button-primary' }, 'Go to the daily exercises')));
    }
    const chosen = settings();
    const group = (key, legend, options) => choiceGroup({
      legend, options, value: chosen[key], onchange: (value) => setSetting(key, value),
    });
    show(
      h('h1', { tabindex: '-1' }, 'Vocabulary practice'),
      h('form', { class: 'setup', onsubmit: (e) => { e.preventDefault(); start(pickFresh()); } },
        group('content', 'Practise', [
          ['words', `Words and phrases (${knownWords().length})`],
          ['sentences', `Whole sentences (${knownSentences().length})`],
        ]),
        group('answer', 'Answer by', [['type', 'Typing'], ['choice', 'Multiple choice']]),
        group('direction', 'Translate', [['to-es', 'Into Spanish'], ['from-es', 'Into English']]),
        germanToggle(),
        h('button', { type: 'submit', class: 'button button-primary button-wide' }, 'Start practice'),
        h('p', { class: 'muted' }, `Up to ${SESSION_LENGTH} questions, all from what you have met so far. Words you type in Spanish count towards your progress.`)));
  }

  function pickFresh() {
    const { content } = settings();
    return pickItems(poolOf(content), (item) => (content === 'words' ? recordOf(item.id).step : 0));
  }

  // ── Questions ────────────────────────────────────────────────────────────
  function start(items) {
    if (!items.length) return toast('No sentences yet. They appear as you learn more words.');
    // The settings of this session, independent of later changes.
    const { content, answer, direction } = settings();
    const results = [];
    setInSession(true);
    ask();

    function ask() {
      const item = items[results.length];
      const toSpanish = direction === 'to-es';
      const answerArea = h('div', { class: 'answer-area' });
      const feedback = h('div', { class: 'feedback', role: 'status' });

      show(
        h('div', { class: 'session-bar' },
          h('button', { type: 'button', class: 'button button-quiet', onclick: showSetup }, 'Stop'),
          progressBar(results.length, items.length, 'Progress'),
          h('span', { class: 'muted' }, `${results.length + 1} of ${items.length}`)),
        h('div', { class: 'task-row' },
          h('p', { class: 'task' }, toSpanish
            ? 'Translate into Spanish'
            : ['Translate into English', h('span', { class: 'german' }, ' or German')]),
          germanToggle()),
        h('h1', { class: content === 'words' ? 'prompt' : 'prompt prompt-sentence', tabindex: '-1' },
          toSpanish ? translationPair(item) : [es(spanishOf(item)), speakButton(spokenOf(item))]),
        !toSpanish && ipaLine(item),
        answerArea,
        feedback);

      if (answer === 'type') askTyped(); else askChoice();

      function askTyped() {
        const input = h('input', {
          type: 'text', class: 'field answer-input', lang: toSpanish ? 'es' : null, 'aria-label': 'Your answer',
          autocomplete: 'off', autocorrect: 'off', autocapitalize: 'none', spellcheck: 'false', enterkeyhint: 'done',
        });
        const insert = (letter) => {
          input.setRangeText(letter, input.selectionStart, input.selectionEnd, 'end');
          input.focus();
        };
        const buttons = h('div', { class: 'button-row' },
          h('button', { type: 'submit', class: 'button button-primary' }, 'Check'),
          h('button', { type: 'button', class: 'button', onclick: () => finish({ correct: false }) }, 'Show answer'));
        const letters = toSpanish && h('div', { class: 'letters', role: 'group', 'aria-label': 'Spanish letters' },
          SPECIAL_LETTERS.map((letter) => h('button', {
            type: 'button', class: 'letter', lang: 'es', onclick: () => insert(letter),
            onpointerdown: (e) => e.preventDefault(), // keeps the on-screen keyboard open
          }, letter)));
        const finish = (result) => {
          input.readOnly = true;
          buttons.remove();
          if (letters) letters.remove();
          showFeedback(result, { typed: input.value.trim() });
        };
        answerArea.append(h('form', {
          onsubmit: (e) => {
            e.preventDefault();
            if (input.readOnly) return;
            if (!input.value.trim()) return input.focus();
            finish(checkTyped(item, direction, input.value, germanShown() ? ['en', 'de'] : ['en']));
          },
        }, input, letters, buttons));
        input.focus();
      }

      function askChoice() {
        const options = buildChoices(item, poolOf(content), direction);
        const buttons = options.map((option, i) => h('button', {
          type: 'button', class: 'choice',
          onclick: () => {
            buttons.forEach((button, k) => {
              button.disabled = true;
              const mark = (className, iconName, label) => {
                button.classList.add(className);
                button.append(icon(iconName), h('span', { class: 'visually-hidden' }, label));
              };
              if (options[k] === item) mark('choice-right', 'check', '(correct answer)');
              else if (k === i) mark('choice-wrong', 'cross', '(your answer, not correct)');
            });
            showFeedback({ correct: option === item }, {});
          },
        }, toSpanish ? es(spanishOf(option)) : translationPair(option)));
        // The answers stay hidden until asked for, so that the learner recalls first
        // and is not led by what is on offer.
        const reveal = h('button', {
          type: 'button', class: 'button button-primary button-wide',
          onclick: () => {
            hint.remove();
            reveal.replaceWith(h('div', { class: 'choices' }, buttons));
            node.querySelector('h1').focus({ preventScroll: true });
          },
        }, 'Show answers');
        const hint = h('p', { class: 'muted' }, 'Think of the answer first.');
        answerArea.append(hint, reveal);
        reveal.focus({ preventScroll: true });
      }

      function showFeedback({ correct, note }, { typed }) {
        const result = { item, correct };
        results.push(result);
        const verdict = h('p', { class: 'verdict' });
        const setVerdict = () => {
          fill(verdict, icon(result.correct ? 'check' : 'cross'), result.correct ? 'Correct' : 'Not correct');
          feedback.classList.toggle('feedback-right', result.correct);
          feedback.classList.toggle('feedback-wrong', !result.correct);
        };
        setVerdict();

        const hints = {
          accent: 'Watch the accents. This is the exact spelling:',
          article: 'Learn the noun with its article:',
        };
        const solution = h('p', { class: 'solution' },
          toSpanish ? [es(spanishOf(item)), speakButton(spokenOf(item))] : translationPair(item));
        // Several wordings can be right, and the lists of accepted answers are never complete.
        const accept = typed && !correct && h('button', {
          type: 'button', class: 'button',
          onclick: () => { result.correct = true; setVerdict(); accept.remove(); next.focus(); },
        }, 'Count as correct');
        const next = h('button', {
          type: 'button', class: 'button button-primary',
          onkeydown: (e) => { if (e.repeat) e.preventDefault(); }, // a held Enter key must not skip the feedback
          onclick: () => {
            // Saved when moving on, because "Count as correct" can still change the result.
            if (content === 'sentences') recordSentence(item, result.correct);
            else if (answer === 'type' && toSpanish) gradeItem(item, result.correct);
            if (results.length < items.length) ask(); else showResult();
          },
        }, results.length < items.length ? 'Next' : 'See result');

        feedback.append(...[
          verdict,
          note && h('p', null, hints[note]),
          // The choices already show the solution; repeat it only where it can be listened to.
          (answer === 'type' || toSpanish) && solution,
          toSpanish && ipaLine(item),
          h('div', { class: 'button-row' }, next, accept),
        ].filter(Boolean));
        next.focus({ preventScroll: true });
        feedback.scrollIntoView({ block: 'nearest' });
      }
    }

    // ── Result ───────────────────────────────────────────────────────────────
    function showResult() {
      setInSession(false);
      const missed = results.filter((r) => !r.correct).map((r) => r.item);
      show(
        h('h1', { tabindex: '-1' }, `${results.length - missed.length} of ${results.length} correct`),
        missed.length > 0 && h('section', null,
          h('h2', null, 'To repeat'),
          h('ul', { class: 'missed' }, missed.map((item) => h('li', null,
            speakButton(spokenOf(item)),
            h('div', null, h('p', null, es(spanishOf(item))), h('p', { class: 'muted' }, translationPair(item))))))),
        h('div', { class: 'button-row' },
          missed.length > 0 && h('button', { type: 'button', class: 'button button-primary', onclick: () => start(missed) },
            `Repeat ${plural(missed.length, 'mistake')}`),
          h('button', { type: 'button', class: missed.length ? 'button' : 'button button-primary', onclick: () => start(pickFresh()) }, 'New round'),
          h('button', { type: 'button', class: 'button', onclick: showSetup }, 'Change settings')));
      node.querySelector('h1').focus({ preventScroll: true });
    }
  }

  showSetup();
  return { title: 'Vocabulary practice', node };
}
